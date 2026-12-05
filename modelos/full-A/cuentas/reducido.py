#!/usr/bin/env python3
"""Familia A, Fase 2, paso 1: reducido de 5 compartimentos a partir del árbol real (regla de plan-A §6, fijada antes de mirar disparos).

Grupos (Full 7178, árbol de FlyWire, área de malla), por distancia de camino al soma y por área acumulada:
  0 soma (esfera) · 1 neurita primaria (hasta el 2 % del área) · 2 tronco/entrada al neuropilo (2–10 %) · 3 árbol proximal (10–50 %) · 4 árbol distal (50–100 %).
Las áreas de cada compartimento son las de su grupo (no son libres). Se ajustan los 4 acoplamientos axiales (cadena 0-1-2-3-4) para que el reducido
dé la MISMA respuesta del árbol en el soma (escalón de 0,5 s, 5 kHz) y la misma atenuación soma→tronco, A LA VEZ en Rm·Cm = 20, 30 y 40 ms
(Cm = 1, Ri = 200). Criterio de la regla: R, τ de 1 exponencial, τ1, peso y τ2 (misma función que el dato) a ±5 %.
Solo geometría: ningún dato de la Full. 0 corridas. Uso: nice -n 10 ~/jarvis-hud/fly/atlas/venv/bin/python -I modelos/full-A/cuentas/reducido.py
"""
import json, os, socket, sys, time
import numpy as np
import scipy.sparse as sp, scipy.sparse.linalg as spl
from scipy.optimize import least_squares
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pasivo_arbol as PA

NC = None
RMS = (20, 30, 40); RI = 200.0; CM = 1.0
CORTES = tuple(float(x) for x in os.environ.get('CORTES', '0.02,0.10,0.50').split(','))   # fracciones de área acumulada (sin el soma) que separan neurita | tronco | proximal | distal

def grupos_arbol():
    malla = PA.area_malla(); rid = PA.FULL[7178]
    xyz, r, par, root, rs = PA.leer_swc(rid)
    PA.acumA = np.zeros(len(par))
    area, ar = PA.compartimentos(xyz, r, par, root, rs)
    esc = malla[7178] / area.sum()
    n = len(area)
    # distancia de camino de cada compartimento al soma, con las aristas (R geométrica ~ longitud no; uso Rgeo solo para el orden) → BFS por longitudes
    vec = [[] for _ in range(n)]
    for i, j, Rg in ar:
        vec[i].append(j); vec[j].append(i)
    # longitud de arista aproximada: no se guarda; uso el orden de BFS por número de saltos ponderado por área (monótono con la distancia)
    d = -np.ones(n); d[0] = 0; cola = [0]; k = 0
    while k < len(cola):
        u = cola[k]; k += 1
        for v in vec[u]:
            if d[v] < 0:
                d[v] = d[u] + 1; cola.append(v)
    orden = np.argsort(d[1:], kind='stable') + 1
    acum = np.cumsum(area[orden]) / area[1:].sum()
    g = np.zeros(n, int)
    g[orden] = 1 + np.searchsorted(np.array(CORTES), acum, side='left')
    g[0] = 0
    return area, ar, esc, g, d

def respuesta_arbol(area, ar, esc, g, Rm):
    G, cm = PA.matrices(area, ar, Rm, CM, RI, 0.0, esc)
    t, v, Rin = PA.carga_soma(G, cm)
    n = G.shape[0]; b = np.zeros(n); b[0] = -10.0
    Vss = spl.spsolve(G, b)
    w = area * esc
    vg = [float(np.sum(Vss[g == k] * w[g == k]) / np.sum(w[g == k])) for k in range(len(CORTES) + 2)]
    return t, v, Rin, [x / Vss[0] for x in vg]

def reducido(Ag, gax, Rm, gS=0.0):
    """Ag: áreas (µm²) de los 5; gax: 4 acoplamientos (nS). Devuelve G (nS) y c (pF)."""
    A = np.array(Ag) * 1e-8
    gm = A / (Rm * 1e3) * 1e9; c = A * CM * 1e-6 * 1e12
    G = np.diag(gm); G[0, 0] += gS
    for k, ga in enumerate(gax):
        G[k, k] += ga; G[k + 1, k + 1] += ga; G[k, k + 1] -= ga; G[k + 1, k] -= ga
    return G, c

def carga_red(G, c, I=-10.0):
    """Respuesta exacta del reducido (autovalores) en la rejilla de 5 kHz."""
    Ci = np.diag(1 / c); M = -Ci @ G
    w, V = np.linalg.eig(M); b = np.zeros(len(c)); b[0] = I
    xss = np.linalg.solve(G, b)
    coef = np.linalg.solve(V, -xss)
    t = np.arange(1, int(PA.T_ESC * PA.FS)) / PA.FS
    x = np.real((V[0] * coef) @ np.exp(np.outer(w, t * 1000)))
    return t, xss[0] + x, xss[0] / I * 1e3, xss / xss[0]

if __name__ == '__main__':
    t0 = time.time()
    area, ar, esc, g, d = grupos_arbol()
    NC = len(CORTES) + 2
    Ag = [float(np.sum(area[g == k]) * esc) for k in range(NC)]
    print('áreas de los grupos (µm²):', [round(a) for a in Ag], 'n compartimentos:', [int(np.sum(g == k)) for k in range(NC)])
    arb = {}
    for Rm in RMS:
        t, v, Rin, att = respuesta_arbol(area, ar, esc, g, Rm)
        arb[Rm] = (v, Rin, att, PA.medir(*PA.matrices(area, ar, Rm, CM, RI, 0.0, esc)))
        print('árbol', Rm, arb[Rm][3], 'aten', np.round(att, 3), flush=True)

    def resid(lg):
        gax = np.exp(lg); out = []
        for Rm in RMS:
            v, Rin, att, _ = arb[Rm]
            G, c = reducido(Ag, gax, Rm)
            t, vr, Rr, ar_ = carga_red(G, c)
            out.extend(((vr - v) / abs(v[-1]))[::10])          # curva en el soma (cada 2 ms)
            out.append(5 * (Rr / Rin - 1))                     # R
            out.extend([3 * (ar_[k] - att[k]) for k in range(2, NC)])   # atenuación soma→tronco, árbol proximal y distal
        return np.array(out)
    best = None
    for x0 in ([3, 2, 1, 0, -1, -1][:NC - 1], [4, 3, 2, 1, 0, 0][:NC - 1], [2] * (NC - 1), [5, 4, 2, 0, -1, -2][:NC - 1]):
        s = least_squares(resid, np.array(x0, float))
        if best is None or s.cost < best.cost:
            best = s
    gax = np.exp(best.x)
    res = {'guion': 'modelos/full-A/cuentas/reducido.py', 'sha_guion': PA.sha(__file__), 'maquina': socket.gethostname(), 'celula': 7178,
           'cortes_area': CORTES, 'areas_um2': [round(a, 1) for a in Ag], 'g_axial_nS': [round(float(x), 3) for x in gax], 'Ri_ohm_cm': RI, 'Cm': CM,
           'comparacion': []}
    for Rm in RMS + (25, 60):
        if Rm not in arb:
            t, v, Rin, att = respuesta_arbol(area, ar, esc, g, Rm); m = PA.medir(*PA.matrices(area, ar, Rm, CM, RI, 0.0, esc)); arb[Rm] = (v, Rin, att, m)
        v, Rin, att, m = arb[Rm]
        G, c = reducido(Ag, gax, Rm); t, vr, Rr, ar_ = carga_red(G, c)
        mr = PA.ajusta_2exp(t, vr / np.median(vr[-500:]))
        fila = {'Rm': Rm, 'arbol': {'R': m['Rin_MOhm'], 'tau_1exp': m['tau_1exp_ms'], 'tau1': m['tau1_ms'], 'peso': m['peso_tau1'], 'tau2': m['tau2_ms'], 'aten_tronco': round(float(att[2]), 3), 'aten_prox': round(float(att[3]), 3), 'aten_dist': round(float(att[-1]), 3), 'aten_todas': [round(float(x), 3) for x in att]},
                'reducido': {'R': round(float(Rr), 2), 'tau_1exp': mr['tau_1exp_ms'], 'tau1': mr['tau1_ms'], 'peso': mr['peso_tau1'], 'tau2': mr['tau2_ms'], 'aten_tronco': round(float(ar_[2]), 3), 'aten_prox': round(float(ar_[3]), 3), 'aten_dist': round(float(ar_[-1]), 3), 'aten_todas': [round(float(x), 3) for x in ar_]}}
        fila['err_rel'] = {k: round(fila['reducido'][k] / fila['arbol'][k] - 1, 3) for k in ('R', 'tau_1exp', 'tau1', 'tau2', 'aten_prox', 'aten_dist')}
        fila['err_rel']['peso_abs'] = round(fila['reducido']['peso'] - fila['arbol']['peso'], 3)
        res['comparacion'].append(fila); print(fila, flush=True)
    res['segundos'] = round(time.time() - t0, 1)
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'salida', 'reducido_%dc.json' % NC), 'w') as f:
        json.dump(res, f, ensure_ascii=False, indent=1)
    print('hecho en', res['segundos'], 's')
