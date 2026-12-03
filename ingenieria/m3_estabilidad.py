# ingenieria/m3_estabilidad.py — autovalores del jacobiano escrito por m3_estabilidad.js (ingeniero, 28/11/2026). Parte real máxima (1/ms): > 0 = el punto
# fijo es inestable (si el autovalor tiene parte imaginaria, nace una oscilación: disparo seguido, frecuencia = Im/2π). Sin simular.
# Uso: nice -n 19 timeout 300 ~/jarvis-hud/fly/atlas/venv/bin/python3 -I ingenieria/m3_estabilidad.py <jacobiano.json> [...]
import json, sys
import numpy as np
for f in sys.argv[1:]:
    d = json.load(open(f)); n = d['ns']; J = np.array(d['J']).reshape(n, n)
    ev = np.linalg.eigvals(J); i = np.argsort(-ev.real)[:4]
    top = [(round(float(ev[k].real), 5), round(float(abs(ev[k].imag)) / (2 * np.pi) * 1000, 1)) for k in i]
    print(json.dumps({'archivo': f.split('/')[-1], 'V_soma': round(d['V_soma'], 2), 'manera': d.get('manera', 'b'), 'sello_nS': d.get('sello_nS'), 'I_pA': d['I_pA'], 'estable': bool(ev.real.max() < 0),
                      'max_real_1_ms': top[0][0], 'frecuencia_Hz_del_max': top[0][1], 'cuatro_mayores': top}, ensure_ascii=False))
