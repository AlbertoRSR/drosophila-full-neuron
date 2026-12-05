#!/usr/bin/env python3
"""Autovalores del modelo full-A en su estado estacionario (plan-A §5 paso 2). Lee el JSON de jacobiano.js por la entrada estándar."""
import json, sys, numpy as np
d = json.load(sys.stdin); J = np.array(d['J']); w = np.linalg.eigvals(J)
i = np.argmax(w.real)
print(json.dumps({'cambios': d['cambios'], 'Iel': d['Iel'], 'gSello': d['gSello'], 'V_soma': round(d['x0'][0], 3), 'residuo': d['residuo_max'],
                  'max_real_por_ms': round(float(w[i].real), 5), 'imag': round(float(abs(w[i].imag)), 5), 'estable': bool(w.real.max() < 0)}, ensure_ascii=False))
