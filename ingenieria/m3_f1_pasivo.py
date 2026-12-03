# ingenieria/m3_f1_pasivo.py — F1 (Fase 2B, paso 1; ingeniero, 28/11/2026; informes/m3-plan-2B.md §1). SIN COLA, sin canales: cálculo LINEAL del árbol
# de la 7178 (283 compartimentos, ingenieria/m3_f1_arbol.json) con tres membranas:
#   U  Rm uniforme (1 parámetro: τ_m = Rm·Cm);
#   T  Rm distinta en la zona de disparo (clase 'siz', 20–150 µm) y en el resto (cuerpo + ramas) (2 parámetros);
#   S  Rm distinta en soma, cuello y tronco (≤ 66 µm: 'cuerpo' + 'siz' con dist < 66) y en el resto (2 parámetros).
# Respuesta exacta a un escalón en el soma (autovalores de C^-1/2 G C^-1/2), filtro Bessel de 4 polos a 1 kHz (Axopatch), muestreo 5 kHz, ventana
# 0,4–450 ms de un escalón de 500 ms, y EL MISMO AJUSTE de 1 y 2 exponenciales que figuras/m3_salman_pasivo.py (ajustar) sobre ΔV/ΔI (MΩ).
# Objetivo y σ: banco/m3/tolerancias.json bloque F1 (firmado por el matemático). Reparto célula a célula: banco/salman_pasivo.json.
# Uso: nice -n 19 timeout 600 ~/jarvis-hud/fly/atlas/venv/bin/python3 -I ingenieria/m3_f1_pasivo.py ~/jarvis-hud/fly/fusion/ln/equipo
import json, os, sys, math
import numpy as np
from scipy import signal
from scipy.optimize import least_squares

EQ = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
sys.path.insert(0, os.path.join(EQ, 'figuras'))
import m3_salman_pasivo as SP  # noqa: E402  (mismo ajuste que las células reales)

A = json.load(open(os.path.join(EQ, 'ingenieria', 'm3_f1_arbol.json')))
TOL = json.load(open(os.path.join(EQ, 'banco', 'm3', 'tolerancias.json')))['F1']
C0 = np.array(A['C_pF']); gax0 = np.array(A['gax_nS']); par = np.array(A['padre']); cl = np.array(A['clase']); dist = np.array(A['dist_um'])
wS = np.array(A['wSin']); n = len(C0)
CT = C0.sum()
prox = (cl == 'cuerpo') | ((cl == 'siz') & (dist < 66))
zona = cl == 'siz'
lejos = zona & (dist >= 100)


def G_de(gL, gax):
    G = np.diag(gL.astype(float))
    for i in range(1, n):
        p = par[i]; g = gax[i]
        G[i, i] += g; G[p, p] += g; G[i, p] -= g; G[p, i] -= g
    return G


def respuesta(gL, C=C0, gax=gax0, t_ms=None):
    """ΔV en el soma (MΩ = mV/nA) para un escalón de corriente en el soma; nS, pF → ms."""
    G = G_de(gL, gax); s = 1 / np.sqrt(C)
    D = (G * s[:, None]) * s[None, :]
    lam, Q = np.linalg.eigh(D)               # 1/ms
    b = Q[0, :] * s[0]                       # proyección del soma
    amp = b * b / lam                        # GΩ·… → con nS: 1/nS = GΩ; ×1000 = MΩ
    v = (amp[None, :] * (1 - np.exp(-np.outer(t_ms, lam)))).sum(1) * 1000.0
    return v, 1 / lam, amp * 1000


def medir(gL, C=C0, gax=gax0):
    fs = 20.0  # kHz de la traza fina (filtro de 1 kHz: sobra)
    t = np.arange(0, 460, 1 / fs)
    v, taus, amps = respuesta(gL, C, gax, t)
    b, a = signal.bessel(4, 1.0, btype='low', fs=fs, norm='mag')   # 1 kHz, 4 polos (Axopatch 200B)
    vf = signal.lfilter(b, a, v)
    k = np.arange(0, len(t), int(fs / 5))   # 5 kHz
    ts, vs = t[k], vf[k]
    sel = (ts >= SP.SALTO_MS) & (ts < SP.VENT_ON_MS)
    aj = SP.ajustar(ts[sel], vs[sel])
    R = float(np.linalg.solve(G_de(gL, gax), np.eye(n)[0])[0] * 1000)
    return {'R': R, 'tau_lenta': aj['dos']['tau_lenta_ms'], 'tau_rapida': aj['dos']['tau_rapida_ms'], 'frac_rapida': aj['dos']['frac_rapida'],
            'dAIC': aj['dAIC_1menos2'], 'tau_1exp': aj['una']['tau_ms'], 'tau0_modelo': float(taus.max()), 'misma_senal': aj['dos']['misma_senal']}


def z(m):
    zs = {'R': (m['R'] - TOL['R_MOhm']['real']) / TOL['R_MOhm']['sigma_dato'],
          'tau_lenta': (m['tau_lenta'] - TOL['tau_lenta_ms']['real']) / TOL['tau_lenta_ms']['sigma_dato'],
          'frac_rapida': (m['frac_rapida'] - TOL['frac_rapida']['real']) / TOL['frac_rapida']['sigma_dato'],
          'tau_rapida_log': (math.log(m['tau_rapida']) - TOL['tau_rapida_ms_log']['real_ln']) / TOL['tau_rapida_ms_log']['sigma_dato_ln']}
    return {k: round(v, 2) for k, v in zs.items()}


def gL_var(var, p):
    """p: τ en ms (= Rm en kΩ·cm² con Cm 1). gL = C/τ."""
    if var == 'U':
        tau = np.full(n, p[0])
    elif var == 'T':
        tau = np.where(zona, p[0], p[1])
    elif var == 'S':
        tau = np.where(prox, p[0], p[1])
    return C0 / tau


def transf(gL):
    G = G_de(gL, gax0); Gi = np.linalg.inv(G) * 1000  # MΩ
    return {'R_soma': float(Gi[0, 0]), 'soma_a_lejos': float(Gi[lejos, 0].mean()), 'ramas_a_lejos': float((Gi[lejos, :] @ wS).mean()),
            'ramas_a_soma': float(Gi[0, :] @ wS)}


def subida3C(gL, K=0.5):
    t = np.array([30, 50, 100]) * K
    v, _, _ = respuesta(gL, t_ms=np.concatenate([t, [3000]]))
    return [round(float(x / v[-1]), 3) for x in v[:-1]]


out = {'guion': 'ingenieria/m3_f1_pasivo.py', 'C_total_pF': round(float(CT), 1), 'C_prox_pF': round(float(C0[prox].sum()), 1),
       'C_zona_pF': round(float(C0[zona].sum()), 1), 'variantes': {}}
# ---- ajustes: U a la R media; T y S a R, τ lenta y % rápida (3 datos, 2 parámetros; τ rápida queda de comprobación)
cache = {}


def M(var, p):
    key = (var, tuple(round(x, 6) for x in p))
    if key not in cache:
        cache[key] = medir(gL_var(var, p))
    return cache[key]


# U: τ uniforme para R = 67,1 (bisección en log τ)
lo, hi = 0.5, 200.0
for _ in range(40):
    m_ = math.sqrt(lo * hi); R = float(np.linalg.solve(G_de(gL_var('U', [m_]), gax0), np.eye(n)[0])[0] * 1000)
    if R < TOL['R_MOhm']['real']: lo = m_
    else: hi = m_
pU = [math.sqrt(lo * hi)]
fits = {'U': pU}
for var in ('T', 'S'):
    def res(lp):
        m = M(var, list(np.exp(lp))); zz = z(m)
        return [zz['R'], zz['tau_lenta'], zz['frac_rapida']]
    # rejilla gruesa (log τ_cerca × log τ_resto) y refinado local
    best = None
    for a0 in np.geomspace(0.2, 60, 7):
        for b0 in np.geomspace(15, 300, 6):
            c = float(np.sum(np.square(res(np.log([a0, b0])))))
            if best is None or c < best[0]: best = (c, a0, b0)
    print('rejilla', var, best, flush=True)
    r = least_squares(res, np.log([best[1], best[2]]), bounds=(np.log([0.05, 2]), np.log([500, 2000])), diff_step=0.02, max_nfev=25)
    fits[var] = list(np.exp(r.x))
    print('ajuste', var, fits[var], r.cost, flush=True)
fits['v2'] = None
for var, p in fits.items():
    if var == 'v2':
        gL = np.array(A['gL_v2_nS']); p = [26.5047]; m = medir(gL)
    else:
        gL = gL_var(var, p); m = M(var, p)
    out['variantes'][var] = {'tau_ms_parametros': [round(x, 3) for x in p], 'Rm_kOhmcm2_con_Cm1': [round(x, 3) for x in p],
                             'medidas': {k: (round(v, 3) if isinstance(v, float) else v) for k, v in m.items()}, 'z': z(m),
                             'transferencia_MOhm': {k: round(v, 1) for k, v in transf(gL).items()},
                             'subida3C_fraccion_K05': subida3C(gL, 0.5), 'subida3C_fraccion_K1': subida3C(gL, 1.0)}
    print(var, json.dumps(out['variantes'][var], ensure_ascii=False))

# ---- reparto célula a célula: misma geometría; una sola pieza por célula (U: τ uniforme; T/S: τ de la parte cercana, el resto fijo en su ajuste medio)
SPJ = json.load(open(os.path.join(EQ, 'banco', 'salman_pasivo.json')))
celdas = {}
for c in (SPJ.get('celulas') or SPJ.get('células') or []):
    if c.get('conjunto') == 'hoja7':
        celdas[c['id'].split('-')[-1]] = c
rep = {}
for var in ('U', 'T', 'S'):
    filas = {}
    for cid, c in celdas.items():
        Rr = c['R_MOhm']['media'] if isinstance(c['R_MOhm'], dict) else c['R_MOhm']
        lo, hi = 0.01, 5000.0
        def Rde(x):
            p = [x] if var == 'U' else [x, fits[var][1]]
            return float(np.linalg.solve(G_de(gL_var(var, p), gax0), np.eye(n)[0])[0] * 1000)
        if not (Rde(lo) <= Rr <= Rde(hi)):
            filas[cid] = {'R_real': Rr, 'sin_solucion': True}; continue
        for _ in range(40):
            m_ = math.sqrt(lo * hi)
            if Rde(m_) < Rr: lo = m_
            else: hi = m_
        p = [math.sqrt(lo * hi)] if var == 'U' else [math.sqrt(lo * hi), fits[var][1]]
        m = medir(gL_var(var, p))
        tl = c['traza_media_subida']['dos']['tau_lenta_ms']
        filas[cid] = {'R_real': round(Rr, 1), 'tau_lenta_real': tl, 'cociente_real_383_498': [round(Rr * 383 / tl / 1000, 2), round(Rr * 498 / tl / 1000, 2)],
                      'param_ms': round(p[0], 3), 'tau_lenta_modelo': m['tau_lenta'], 'cociente_modelo_383_498': [round(Rr * 383 / m['tau_lenta'] / 1000, 2), round(Rr * 498 / m['tau_lenta'] / 1000, 2)]}
    # criterio de signo (con C = 383 y 498 pF, como el investigador): N6, N8 > 1; N7, n10 < 1
    ok = {}
    for cid, lado in (('N6', 1), ('N8', 1), ('N7', -1), ('n10', -1)):
        f = filas.get(cid)
        if not f or f.get('sin_solucion'): ok[cid] = None; continue
        ok[cid] = all((q - 1) * lado > 0 for q in f['cociente_modelo_383_498'])
    rep[var] = {'celulas': filas, 'signo_correcto': ok, 'cumple': all(v for v in ok.values())}
    print('reparto', var, json.dumps(rep[var]['signo_correcto']), json.dumps({k: (v.get('cociente_modelo_383_498'), v.get('param_ms')) for k, v in filas.items()}))
out['reparto'] = rep
# ---- sensibilidad Cm 0,77 y Ri 103 / 266 sobre los ajustes
sens = {}
for var in ('U', 'T', 'S'):
    gL = gL_var(var, fits[var])
    sens[var] = {'Cm077': medir(gL * 0.77, C=C0 * 0.77), 'Ri103': medir(gL, gax=gax0 * A['Ri_Ohm_cm'] / 103), 'Ri266': medir(gL, gax=gax0 * A['Ri_Ohm_cm'] / 266)}
    sens[var] = {k: {kk: (round(vv, 3) if isinstance(vv, float) else vv) for kk, vv in v.items() if kk in ('R', 'tau_lenta', 'tau_rapida', 'frac_rapida')} for k, v in sens[var].items()}
    print('sens', var, json.dumps(sens[var]))
out['sensibilidad'] = sens
json.dump(out, open(os.path.join(EQ, 'ingenieria', 'm3_f1_pasivo.json'), 'w'), ensure_ascii=False, indent=1)
