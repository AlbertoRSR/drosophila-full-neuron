# ingenieria/m3_f1_acotado.py — F1, paso 1 (ingeniero, 28/11/2026). Como m3_f1_pasivo.py, pero con la Rm del RESTO del árbol dentro del margen biológico
# 8–50 kΩ·cm² (PN de mosca 8,3–20,8 🟢, Gouwens y Wilson 2009 Tabla 1; 50 = lo que ellos probaron en soma y cuello). Ajuste de T y S a R, τ lenta y % rápida.
# Uso: nice -n 19 timeout 600 ~/jarvis-hud/fly/atlas/venv/bin/python3 -u -I ingenieria/m3_f1_acotado.py ~/jarvis-hud/fly/fusion/ln/equipo
import json, os, sys
import numpy as np
from scipy.optimize import least_squares
EQ = os.path.abspath(sys.argv[1]); sys.argv = ['x', EQ]
src = open(os.path.join(EQ, 'ingenieria', 'm3_f1_pasivo.py')).read().split('out = {')[0]
g = {'__name__': 'f1'}; exec(compile(src, 'm3_f1_pasivo', 'exec'), g)
out = {}
for var in ('T', 'S'):
    def res(lp):
        m = g['medir'](g['gL_var'](var, list(np.exp(lp)))); zz = g['z'](m); return [zz['R'], zz['tau_lenta'], zz['frac_rapida']]
    best = None
    for a0 in np.geomspace(0.1, 30, 7):
        for b0 in (8, 15, 25, 50):
            c = float(np.sum(np.square(res(np.log([a0, b0])))))
            if best is None or c < best[0]: best = (c, a0, b0)
    r = least_squares(res, np.log([best[1], best[2]]), bounds=(np.log([0.05, 8]), np.log([500, 50])), diff_step=0.02, max_nfev=25)
    p = list(np.exp(r.x)); gL = g['gL_var'](var, p); m = g['medir'](gL)
    out[var] = {'Rm_kOhmcm2': [round(x, 3) for x in p], 'medidas': {k: (round(v, 3) if isinstance(v, float) else v) for k, v in m.items()}, 'z': g['z'](m),
                'transferencia_MOhm': {k: round(v, 1) for k, v in g['transf'](gL).items()}, 'subida3C_K05': g['subida3C'](gL, 0.5)}
    print(var, json.dumps(out[var], ensure_ascii=False), flush=True)
json.dump(out, open(os.path.join(EQ, 'ingenieria', 'm3_f1_acotado.json'), 'w'), ensure_ascii=False, indent=1)
