#!/usr/bin/env python3
"""Familia A, Fase 0.7 (plan-A): cálculo pasivo con el árbol real de FlyWire, SIN simular por la cola.

Qué hace (modelador A, 04/12/2026):
  1. Lee los esqueletos SWC de las 4 Full (lLN2F_b) de FlyWire (descargas/geometria/<root_id>.swc, nm).
  2. Construye un árbol de compartimentos (cable pasivo uniforme: Rm, Cm, Ri) agrupando tramos sin ramas de <= LMAX µm.
  3. Para cada combinación (Rm, Cm, Ri, g_reg en el soma) calcula, inyectando en el soma:
       - R de entrada (estado estacionario),
       - la carga a un escalón de 0,5 s muestreada a 5 kHz, normalizada y ajustada con LA MISMA función
         que usa el documentalista con los ABF de Salman (ajusta_2exp, copiada de datos/3b/guiones/extraer_salman.py),
       - la τ más lenta del sistema (autovalor).
  4. Escribe modelos/full-A/cuentas/salida/pasivo_arbol.json con huellas (sha256 de entradas y de este guion) y máquina.

Solo usa: geometría (FlyWire), literatura de membrana (Gouwens y Wilson 2009, Tabla 1) como rejilla, y para comparar,
datos de AJUSTE J1 (forma de la carga de Salman) y J2 (3C). Ningún dato de comprobación.
Uso:  nice -n 10 ~/jarvis-hud/fly/atlas/venv/bin/python -I modelos/full-A/cuentas/pasivo_arbol.py
"""
import gzip, hashlib, json, os, platform, socket, sys, time
import numpy as np
import scipy.sparse as sp
import scipy.sparse.linalg as spl
from scipy.optimize import least_squares

EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
GEO = os.path.join(EQ, 'descargas', 'geometria')   # SWC originales de FlyWire (nm), ruta indicada por el técnico
FULL = {7178: '720575940609282825', 58146: '720575940623000858', 110077: '720575940632795532', 115447: '720575940634545890'}
LMAX = 2.0          # µm, longitud máxima de un compartimento (λ ≳ 100 µm en toda la rejilla)
RFLOOR = 0.05       # µm, radio mínimo (≈ 2 000 nodos por célula vienen con radio 0 en el SWC)
FS = 5000.0         # Hz, muestreo de los escalones de Salman
T_ESC = 0.5         # s, escalón de Salman

def sha(p):
    return hashlib.sha256(open(p, 'rb').read()).hexdigest()[:16]

def area_malla():
    import csv, io
    out = {}
    with gzip.open(os.path.join(EQ, 'motor2', 'datos_red', 'neuronas_fusion.csv.gz'), 'rt') as f:
        for row in csv.DictReader(f):
            if row['tipo'] == 'lLN2F_b':
                out[int(row['indice'])] = float(row['superficie_um2'])
    return out

def leer_swc(rid, rfloor=RFLOOR):
    a = np.loadtxt(os.path.join(GEO, rid + '.swc'), comments='#')
    ids = a[:, 0].astype(int); idx = {v: i for i, v in enumerate(ids)}
    par = np.array([idx.get(int(q), -1) for q in a[:, 6]])
    xyz = a[:, 2:5] / 1000.0; r = a[:, 5] / 1000.0
    root = int(np.where(par < 0)[0][0])
    r_soma = r[root]
    r = np.maximum(r, rfloor)
    return xyz, r, par, root, r_soma

acumA = None

def compartimentos(xyz, r, par, root, r_soma):
    """Agrupa nodos en compartimentos. Devuelve (area µm², lista de aristas (i,j,R_axial en unidades de Ri·µm/µm²)).
    Arista: suma de L/(π r²) de los tramos en serie (cada tramo con su radio medio). El soma es una esfera."""
    n = len(par)
    hijos = [[] for _ in range(n)]
    for i in range(n):
        if par[i] >= 0:
            hijos[par[i]].append(i)
    # orden: del soma hacia fuera
    orden = [root]; k = 0
    while k < len(orden):
        orden.extend(hijos[orden[k]]); k += 1
    comp = -np.ones(n, int); area = []; aristas = []
    comp[root] = 0; area.append(4 * np.pi * r_soma ** 2)
    acum_L = np.zeros(n); acum_R = np.zeros(n)   # desde el último compartimento guardado
    ancla = np.zeros(n, int)                      # compartimento del que cuelga el tramo en curso
    for i in orden[1:]:
        p = par[i]
        L = float(np.linalg.norm(xyz[i] - xyz[p]))
        rp = r[p] if p != root else r[i]          # el primer tramo desde el soma lleva el radio del hijo
        rm = 0.5 * (r[i] + rp)
        a_tramo = np.pi * (r[i] + rp) * np.sqrt(L ** 2 + (r[i] - rp) ** 2)
        Rax = L / (np.pi * rm ** 2) if L > 0 else 0.0
        if comp[p] >= 0:
            base_L, base_R, anc = 0.0, 0.0, comp[p]
        else:
            base_L, base_R, anc = acum_L[p], acum_R[p], ancla[p]
        Lc, Rc = base_L + L, base_R + Rax
        guardar = (len(hijos[i]) != 1) or (Lc >= LMAX)
        if guardar:
            c = len(area); comp[i] = c; area.append(0.0)
            aristas.append((anc, c, max(Rc, 1e-9)))
            # área del tramo acumulado: mitad a cada extremo (aprox.)
            area[anc] += 0.5 * a_tramo; area[c] += 0.5 * a_tramo
            # el área de los nodos intermedios se reparte al cerrar: se lleva en acum_A
            if comp[p] < 0:
                area[anc] += 0.5 * acumA[p]; area[c] += 0.5 * acumA[p]
        else:
            acum_L[i], acum_R[i], ancla[i] = Lc, Rc, anc
            acumA[i] = (acumA[p] if comp[p] < 0 else 0.0) + a_tramo
            continue
    return np.array(area), aristas

def matrices(area_um2, aristas, Rm, Cm, Ri, g_reg_nS, escala_area=1.0):
    """Unidades: nS, pF, ms, mV, pA.  Rm kΩ·cm², Cm µF/cm², Ri Ω·cm."""
    A_cm2 = area_um2 * escala_area * 1e-8
    gm = A_cm2 / (Rm * 1e3) * 1e9          # nS
    cm = A_cm2 * Cm * 1e-6 * 1e12           # pF
    n = len(area_um2)
    I = []; J = []; V = []
    for (i, j, Rgeo) in aristas:             # Rgeo en µm/µm² = 1/µm → Ri·Rgeo = Ω·cm/µm = 1e4 Ω
        ga = 1.0 / (Ri * Rgeo * 1e4) * 1e9   # nS
        I += [i, j, i, j]; J += [j, i, i, j]; V += [-ga, -ga, ga, ga]
    G = sp.csc_matrix((V, (I, J)), shape=(n, n)) + sp.diags(gm)
    G = G + sp.csc_matrix(([g_reg_nS], ([0], [0])), shape=(n, n))
    return G.tocsc(), cm

def carga_soma(G, cm, I_pA=-10.0):
    """Escalón de corriente en el soma (compartimento 0). Euler implícito: dt 0,01 ms hasta 2 ms, 0,05 ms hasta 20 ms, 0,2 ms después.
    Devuelve V(t) del soma en la rejilla de 5 kHz (t = 1/FS … T_ESC) y R de entrada (MΩ)."""
    n = G.shape[0]
    b = np.zeros(n); b[0] = I_pA
    Vss = spl.spsolve(G, b)
    Rin = Vss[0] / I_pA * 1e3                # mV/pA = GΩ → MΩ
    tramos = [(0.01, 2.0), (0.05, 20.0), (0.2, T_ESC * 1000)]
    v = np.zeros(n); t = 0.0; ts = [0.0]; vs = [0.0]
    for dt, tfin in tramos:
        M = (sp.diags(cm / dt) + G).tocsc()
        lu = spl.splu(M)
        while t < tfin - 1e-9:
            v = lu.solve(cm / dt * v + b); t += dt
            ts.append(t); vs.append(v[0])
    ts = np.array(ts); vs = np.array(vs)
    tq = np.arange(1, int(T_ESC * FS)) / FS * 1000
    return tq / 1000, np.interp(tq, ts, vs), Rin

def tau_lenta(G, cm):
    Cinv = sp.diags(1.0 / cm)
    w = spl.eigs((Cinv @ G).tocsc(), k=2, sigma=0, which='LM', return_eigenvectors=False)
    w = np.sort(np.real(w))
    return [round(float(1.0 / x), 3) for x in w]    # ms

# --- copia literal de datos/3b/guiones/extraer_salman.py (ajusta_2exp), para medir el modelo como el dato ---
def ajusta_2exp(t, r):
    def f(q):
        a, l1, l2 = q
        t1, t2 = np.exp(l1), np.exp(l2)
        return 1 - a * np.exp(-t / t1) - (1 - a) * np.exp(-t / t2) - r
    best = None
    for t1 in (0.0005, 0.002, 0.005):
        for t2 in (0.01, 0.03, 0.1):
            s = least_squares(f, [0.3, np.log(t1), np.log(t2)], bounds=([-1, np.log(1e-4), np.log(1e-4)], [2, np.log(2), np.log(2)]))
            if best is None or s.cost < best.cost:
                best = s
    a, l1, l2 = best.x; t1, t2 = np.exp(l1), np.exp(l2)
    if t1 > t2:
        t1, t2, a = t2, t1, 1 - a
    g = lambda q: 1 - np.exp(-t / np.exp(q[0])) - r
    s1 = least_squares(g, [np.log(0.01)])
    return {'tau1_ms': round(float(t1) * 1000, 3), 'tau2_ms': round(float(t2) * 1000, 2), 'peso_tau1': round(float(a), 3),
            'tau_1exp_ms': round(float(np.exp(s1.x[0])) * 1000, 2)}

def medir(G, cm):
    t, v, Rin = carga_soma(G, cm)
    vss = np.median(v[-500:])                 # como el dato: mediana de los últimos 100 ms del escalón
    r = v / vss
    out = ajusta_2exp(t, r)
    out['Rin_MOhm'] = round(float(Rin), 2)
    out['C_total_pF'] = round(float(cm.sum()), 1)
    out['frac_vss_a_0_5s'] = round(float(vss / (Rin * -10.0 / 1e3)), 3)   # cuánto del estacionario se alcanza en 0,5 s
    return out

if __name__ == '__main__':
    t0 = time.time()
    malla = area_malla()
    res = {'guion': os.path.relpath(__file__, EQ), 'sha_guion': sha(__file__), 'maquina': socket.gethostname(),
           'python': platform.python_version(), 'numpy': np.__version__, 'LMAX_um': LMAX, 'RFLOOR_um': RFLOOR,
           'entradas': {}, 'celulas': {}, 'rejilla': [], 'sensibilidad': []}
    arboles = {}
    for idx, rid in FULL.items():
        p = os.path.join(GEO, rid + '.swc'); res['entradas'][rid] = sha(p)
        xyz, r, par, root, rs = leer_swc(rid)
        globals()['acumA'] = np.zeros(len(par))
        area, ar = compartimentos(xyz, r, par, root, rs)
        # distancia de camino máxima al soma
        dist = np.zeros(len(par)); hijos = [[] for _ in par]
        for i in range(len(par)):
            if par[i] >= 0: hijos[par[i]].append(i)
        pila = [root]
        while pila:
            u = pila.pop()
            for h in hijos[u]:
                dist[h] = dist[u] + np.linalg.norm(xyz[h] - xyz[u]); pila.append(h)
        arboles[idx] = (area, ar)
        res['celulas'][idx] = {'root_id': rid, 'n_nodos': int(len(par)), 'n_comp': int(len(area)),
                               'area_esqueleto_um2': round(float(area.sum()), 0), 'area_malla_um2': malla.get(idx),
                               'r_soma_um': round(float(rs), 2), 'camino_max_um': round(float(dist.max()), 1),
                               'camino_p50_hojas_um': round(float(np.median(dist[[i for i in range(len(par)) if not hijos[i]]])), 1)}
        print(idx, res['celulas'][idx], flush=True)
    # Rejilla principal en la Full 7178 (la célula de la tabla de la red por defecto), área = malla (escala_area)
    area, ar = arboles[7178]
    esc = malla[7178] / area.sum()
    res['celulas'][7178]['escala_area_a_malla'] = round(float(esc), 3)
    for Rm in (5, 10, 20, 40, 80, 160):
        for Ri in (100, 200, 300):
            for g in (0.0, 2.0, 10.0, 30.0, 100.0):
                G, cm = matrices(area, ar, Rm, 1.0, Ri, g, esc)
                m = medir(G, cm); m.update({'Rm': Rm, 'Cm': 1.0, 'Ri': Ri, 'g_reg_nS': g, 'area': 'malla'})
                if g == 0.0: m['tau_lentas_ms'] = tau_lenta(G, cm)
                res['rejilla'].append(m); print(m, flush=True)
    # Sensibilidad: Cm, área del esqueleto sin escalar, otras células, radio mínimo
    for Cm in (0.8, 1.5, 2.6):
        G, cm = matrices(area, ar, 20, Cm, 200, 0.0, esc)
        m = medir(G, cm); m.update({'Rm': 20, 'Cm': Cm, 'Ri': 200, 'g_reg_nS': 0.0, 'area': 'malla', 'que': 'Cm'}); res['sensibilidad'].append(m)
    G, cm = matrices(area, ar, 20, 1.0, 200, 0.0, 1.0)
    m = medir(G, cm); m.update({'Rm': 20, 'Cm': 1.0, 'Ri': 200, 'g_reg_nS': 0.0, 'area': 'esqueleto', 'que': 'area'}); res['sensibilidad'].append(m)
    for idx in (58146, 110077, 115447):
        a2, ar2 = arboles[idx]; e2 = malla[idx] / a2.sum()
        for g in (0.0, 30.0):
            G, cm = matrices(a2, ar2, 20, 1.0, 200, g, e2)
            m = medir(G, cm); m.update({'celula': idx, 'Rm': 20, 'Cm': 1.0, 'Ri': 200, 'g_reg_nS': g, 'area': 'malla', 'que': 'otra celula'}); res['sensibilidad'].append(m)
    res['segundos'] = round(time.time() - t0, 1)
    os.makedirs(os.path.join(os.path.dirname(__file__), 'salida'), exist_ok=True)
    with open(os.path.join(os.path.dirname(__file__), 'salida', 'pasivo_arbol.json'), 'w') as f:
        json.dump(res, f, ensure_ascii=False, indent=1)
    print('hecho en', res['segundos'], 's')
