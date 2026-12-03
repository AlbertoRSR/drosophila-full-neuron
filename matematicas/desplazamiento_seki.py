# Matemático, 22/11/2026. ¿La adaptación tardía de Seki 2010 Fig. 2 (paneles 4) es DIVISIVA (late = r·inicial)
# o SUSTRACTIVA (late(V) = inicial(V − Δ))? Solo lee figuras/seki2_panel4.json (🟡). No simula nada.
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I matematicas/desplazamiento_seki.py
import json, sys, numpy as np
base = '~/jarvis-hud/fly/fusion/ln/equipo/'
P = json.load(open(base + 'figuras/seki2_panel4.json'))['paneles']
rng = np.random.default_rng(20261122)
def serie(p, k):
    s = P[p][k]; return np.array([round(x['V_mV']) for x in s]), np.array([x['f_Hz'] for x in s]), np.array([x.get('SE_Hz', 0) or 0 for x in s])
def desplaz(V, fi, fl):
    # Δ tal que inicial(V − Δ) = tardía(V); inicial creciente (se fuerza monótona); sin extrapolar → nan
    fi = np.maximum.accumulate(fi); out = []
    for v, y in zip(V, fl):
        if y <= fi[0] or y >= fi[-1] or y <= 0: out.append(np.nan); continue
        j = np.searchsorted(fi, y); x = V[j-1] + (y - fi[j-1]) * (V[j] - V[j-1]) / max(1e-9, fi[j] - fi[j-1]); out.append(v - x)
    return np.array(out)
for p in ['D4', 'A4', 'B4', 'C4']:
    V, fi, si = serie(p, 'lleno'); _, fl, sl = serie(p, 'hueco')
    d = desplaz(V, fi, fl)
    sims = np.array([desplaz(V, np.maximum(0, fi + si * rng.standard_normal(len(V))), np.maximum(0, fl + sl * rng.standard_normal(len(V)))) for _ in range(4000)])
    print(f"\n{p} ({P[p]['clase']})")
    print(" V    inicial  tardía  cociente  Δ(mV)  Δ p16–p84 (SE de la figura)")
    for k in range(len(V)):
        r = fl[k] / fi[k] if fi[k] > 0 else np.nan
        col = sims[:, k]; col = col[~np.isnan(col)]
        q = (np.percentile(col, 16), np.percentile(col, 84)) if len(col) > 400 else (np.nan, np.nan)
        print(f"{V[k]:4d}  {fi[k]:6.2f}  {fl[k]:6.2f}  {r:7.3f}  {d[k]:6.1f}  {q[0]:5.1f}–{q[1]:5.1f}  (válidas {len(col)})")

# Mismo cálculo con el MODELO (banco/resultados/pob_eval.json, población v6d, motor 2a173a72), A 2 y 3.
E = json.load(open(base + 'banco/resultados/pob_eval.json'))['res']
Vg = np.arange(-50, -14, 5)
print("\nMODELO: Δ(mV) en −25 · −20 · −15 (real D4: 14,3 · 13,1 · 12,7)")
for var, r in E.items():
    for f in r['filas']:
        if f['A'] in (2, 3):
            d = desplaz(Vg, np.array(f['ci']), np.array(f['ct']))
            print(f"{var:28s} A {f['A']}: inicial {np.round(f['ci'][5:],1)} tardía {np.round(f['ct'][5:],1)}  Δ {np.round(d[5:],1)}")
