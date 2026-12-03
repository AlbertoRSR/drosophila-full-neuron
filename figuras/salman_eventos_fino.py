#!/usr/bin/env python3
"""Forma fina (10 ms) de los transitorios «olor probable» de banco/salman_continuos.json.

Uso (un .abf por proceso):
  systemd-run --user --wait --pipe -q -p MemoryMax=600M -p Nice=19 \
    ~/jarvis-hud/fly/atlas/venv/bin/python -I figuras/salman_eventos_fino.py <equipo> <celula> <archivo.abf relativo a equipo>
Añade a cada evento el campo «fino» y reescribe banco/salman_continuos.json.
Medidas de voltaje (ΔV sobre la base de los 3 s previos; medias de 10 ms):
  pico, tiempo al pico, tiempo de subida 10–90 %, ΔV medio a 0,30 y 0,55 s desde el arranque
  (arranque = primer tramo de 10 ms con ΔV ≥ 2 mV), ΔV al final del evento, y cociente final/pico.
Investigador, tanda 1b (27/11/2026).
"""
import json
import os
import sys

import numpy as np
import pyabf

EQ, CEL, REL = os.path.abspath(sys.argv[1]), sys.argv[2], sys.argv[3]


def r(x, n=3):
    return None if x is None or not np.isfinite(x) else round(float(x), n)


def main():
    jp = os.path.join(EQ, 'banco/salman_continuos.json')
    d = json.load(open(jp))
    a = pyabf.ABF(os.path.join(EQ, REL))
    a.setSweep(0, channel=1)
    v = a.sweepY
    fs = a.sampleRate
    k = int(0.01 * fs)
    for c in d['celulas']:
        if c['id'] != CEL:
            continue
        for f in c['archivos']:
            if f['archivo'] != REL:
                continue
            for e in f['eventos']:
                if not e.get('olor_probable'):
                    continue
                t0 = e['t_ini_s'] - 0.3
                i0, i1 = int(t0 * fs), int((e['t_ini_s'] + e['dur_s'] + 1.0) * fs)
                seg = v[i0:i1]
                n = len(seg) // k
                m = seg[:n * k].reshape(n, k).mean(1) - e['V_base_mV']
                t = np.arange(n) * 0.01 + t0 - e['t_ini_s']
                ar = np.flatnonzero((m >= 2.0) & (t >= -0.3))
                if not len(ar):
                    continue
                ta = t[ar[0]]
                fin = (t >= ta) & (t <= e['dur_s'])
                kp = np.flatnonzero(fin)[np.argmax(m[fin])]
                pico, tp = m[kp], t[kp] - ta
                sub = np.flatnonzero((t >= ta - 0.05) & (t <= t[kp]))
                t10 = next((t[j] for j in sub if m[j] >= 0.1 * pico), None)
                t90 = next((t[j] for j in sub if m[j] >= 0.9 * pico), None)

                def en(x):
                    j = int(round((ta + x - t[0]) / 0.01))
                    return float(m[j]) if 0 <= j < len(m) else None
                ult = (t >= e['dur_s'] - 0.2) & (t <= e['dur_s'])
                vfin = float(m[ult].mean()) if ult.any() else None
                e['fino'] = {'arranque_s': r(ta, 3), 'pico_dV_mV': r(pico, 2), 't_pico_desde_arranque_s': r(tp, 3),
                             'subida_10_90_ms': r((t90 - t10) * 1000, 0) if t10 is not None and t90 is not None else None,
                             'dV_a_0_30_mV': r(en(0.30), 2), 'dV_a_0_55_mV': r(en(0.55), 2),
                             'dV_final_mV': r(vfin, 2), 'cociente_final_pico': r(vfin / pico, 3) if vfin is not None and pico > 0 else None,
                             'V_pico_mV': r(pico + e['V_base_mV'], 2),
                             'traza_10ms_dV': [round(float(x), 2) for x in m]}
                print(CEL, os.path.basename(REL), e['t_ini_s'], {kk: vv for kk, vv in e['fino'].items() if kk != 'traza_10ms_dV'})
    with open(jp, 'w') as fh:
        json.dump(d, fh, ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
