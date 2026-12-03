#!/usr/bin/env python3
"""V9 (PLAN-2 P2-70): prueba sin simular entre A (inactivación del sodio acumulada) y B (SK/bomba).
En los escalones de Salman (N5, N8 y, como tercera, 2024-N2), disparo a disparo dentro del escalón:
umbral (10 V/s y 5 V/s), altura (pico − umbral), valle tras cada disparo (mínimo hasta el siguiente
disparo o, para el último, en los 60 ms siguientes) y poso tras el escalón (media de 800–1000 ms del
barrido − base de 5–65 ms). Detector de disparos: P2-11 (el de figuras/salman_abf_leer.py).

Uso: systemd-run --user --wait --pipe -q -p MemoryMax=300M -p Nice=19 \
       ~/jarvis-hud/fly/atlas/venv/bin/python -I figuras/v9_abf.py <equipo>
Escribe banco/v9_abf.json. Un .abf cada vez. Investigador, 27/11/2026.
"""
import glob
import importlib.util
import json
import os
import sys

import numpy as np
import pyabf

EQ = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
_sa = sys.argv
sys.argv = [_sa[0], EQ]
spec = importlib.util.spec_from_file_location('L', os.path.join(EQ, 'figuras/salman_abf_leer.py'))
L = importlib.util.module_from_spec(spec)
spec.loader.exec_module(L)
sys.argv = _sa

CEL = {'2023-N5': 'descargas/salman-abf/extraido/ABAF/N5',
       '2023-N8': 'descargas/salman-abf/extraido/ABAF/N8',
       '2024-N2': 'descargas/salman-abf-5ht/extraido/ILN2fs ABAFS 5HT/N2/Pre 5hT'}
VALLE_ULT_MS = 60.0
POSO = (0.800, 1.000)


def r(x, n=3):
    return None if x is None or not np.isfinite(x) else round(float(x), n)


def pend(y):
    y = np.array([np.nan if v is None else v for v in y], float)
    k = np.flatnonzero(np.isfinite(y))
    if len(k) < 3:
        return None
    return float(np.polyfit(k + 1, y[k], 1)[0])


def main():
    out = {'que': __doc__.split('\n')[0], 'celulas': {}}
    for cid, carpeta in CEL.items():
        barr = []
        for f in sorted(glob.glob(os.path.join(EQ, carpeta, '*.abf'))):
            if pyabf.ABF(f, loadData=False).protocol != 'STEPS Stims':
                continue
            a = pyabf.ABF(f)
            if a.sweepCount != 10:
                continue
            fs = a.sampleRate
            for s in range(a.sweepCount):
                a.setSweep(s)
                v = a.sweepY.astype(float)
                c = a.sweepC
                cam = np.flatnonzero(np.diff(c) != 0) + 1
                if len(cam) < 2:
                    continue
                i0, i1 = int(cam[0]), int(cam[1])
                dI = float(c[i0] - c[0])
                vb = float(v[int(0.005 * fs):int(0.065 * fs)].mean())
                poso = float(v[int(POSO[0] * fs):int(POSO[1] * fs)].mean()) - vb
                ig = i0 + int(L.SALTO_INI_MS * fs / 1000)
                sp = [x for x in L.disparos_forma(v, fs, i0 + 1, i1) if x['i'] >= ig]
                d = []
                for k, x in enumerate(sp):
                    fin = sp[k + 1]['i'] if k + 1 < len(sp) else min(x['ipico'] + int(VALLE_ULT_MS * fs / 1000), i1)
                    valle = float(v[x['ipico']:fin + 1].min()) if fin > x['ipico'] else None
                    d.append({'t_ms': r((x['ipico'] - i0) / fs * 1000, 1),
                              'umbral10': r(x['umbral'], 2), 'umbral5': r(x['umbral5'], 2),
                              'pico': r(x['pico'], 2),
                              'altura10': r(x['pico'] - x['umbral'], 2) if x['umbral'] is not None else None,
                              'altura5': r(x['pico'] - x['umbral5'], 2),
                              'valle': r(valle, 2), 'dvdt_max': r(x['dvdt_max'], 1)})
                vss = float(v[i1 - int(0.1 * fs):i1].mean())
                barr.append({'archivo': os.path.relpath(f, EQ), 'barrido': s, 'dI_pA': dI, 'V_base': r(vb, 2),
                             'V_final_escalon': r(vss, 2), 'poso_mV': r(poso, 3), 'n': len(sp), 'disparos': d})
            del a
        # tendencias por barrido con ≥ 3 disparos
        tren = [b for b in barr if b['n'] >= 3]
        for b in tren:
            ds = b['disparos']
            b['pend_umbral5_mV_por_disparo'] = r(pend([x['umbral5'] for x in ds]), 3)
            b['pend_altura5_mV_por_disparo'] = r(pend([x['altura5'] for x in ds]), 3)
            b['pend_valle_mV_por_disparo'] = r(pend([x['valle'] for x in ds[:-1]] if len(ds) > 3 else [x['valle'] for x in ds]), 3)
            b['dif_umbral5_ult_menos_1'] = r(ds[-1]['umbral5'] - ds[0]['umbral5'], 2)
            b['dif_altura5_ult_menos_1'] = r(ds[-1]['altura5'] - ds[0]['altura5'], 2)
            vs = [x['valle'] for x in ds[:-1] if x['valle'] is not None]
            b['dif_valle_ult_menos_1'] = r(vs[-1] - vs[0], 2) if len(vs) >= 2 else None
        def resumen(key):
            xs = [b[key] for b in tren if b.get(key) is not None]
            if not xs:
                return None
            xs = np.array(xs)
            return {'n_barridos': len(xs), 'media': r(xs.mean(), 3), 'ee': r(xs.std(ddof=1) / np.sqrt(len(xs)), 3) if len(xs) > 1 else None,
                    'fraccion_positiva': r((xs > 0).mean(), 2)}
        # por posición de disparo (1.º, 2.º, ...) en todos los trenes
        pos = {}
        for b in tren:
            for k, x in enumerate(b['disparos']):
                pos.setdefault(k + 1, []).append(x)
        porpos = [{'disparo': k, 'n': len(v),
                   'umbral5': r(np.mean([x['umbral5'] for x in v]), 2),
                   'umbral10': r(np.nanmean([np.nan if x['umbral10'] is None else x['umbral10'] for x in v]), 2),
                   'altura5': r(np.mean([x['altura5'] for x in v]), 2),
                   'pico': r(np.mean([x['pico'] for x in v]), 2),
                   'valle': r(np.nanmean([np.nan if x['valle'] is None else x['valle'] for x in v]), 2)}
                  for k, v in sorted(pos.items()) if len(v) >= 3]
        # poso: regresión poso ~ a + b·ΔI + c·n, solo con ΔI > 0
        pos_b = [b for b in barr if b['dI_pA'] > 0 and b['poso_mV'] is not None]
        reg = None
        if len(pos_b) >= 5:
            X = np.column_stack([np.ones(len(pos_b)), [b['dI_pA'] for b in pos_b], [b['n'] for b in pos_b]])
            y = np.array([b['poso_mV'] for b in pos_b])
            cf, res, *_ = np.linalg.lstsq(X, y, rcond=None)
            e = y - X @ cf
            s2 = float(e @ e) / max(len(y) - 3, 1)
            cov = s2 * np.linalg.inv(X.T @ X)
            reg = {'n_barridos': len(y), 'a_mV': r(cf[0], 3), 'b_mV_por_pA': r(cf[1], 5), 'c_mV_por_disparo': r(cf[2], 4),
                   'ee_c': r(np.sqrt(cov[2, 2]), 4)}
        sin = [b['poso_mV'] for b in pos_b if b['n'] == 0]
        con = [b['poso_mV'] for b in pos_b if b['n'] >= 3]
        out['celulas'][cid] = {
            'n_barridos': len(barr), 'n_trenes_3_o_mas': len(tren),
            'tendencias_por_tren': {k: resumen(k) for k in ['pend_umbral5_mV_por_disparo', 'pend_altura5_mV_por_disparo', 'pend_valle_mV_por_disparo',
                                                           'dif_umbral5_ult_menos_1', 'dif_altura5_ult_menos_1', 'dif_valle_ult_menos_1']},
            'por_posicion': porpos,
            'poso': {'regresion': reg, 'sin_disparos_dI_pos_media': r(np.mean(sin), 3) if sin else None, 'n_sin': len(sin),
                     'con_3_o_mas_media': r(np.mean(con), 3) if con else None, 'n_con': len(con)},
            'barridos': barr}
        print(cid, json.dumps({k: v for k, v in out['celulas'][cid].items() if k != 'barridos'}, ensure_ascii=False), flush=True)
    json.dump(out, open(os.path.join(EQ, 'banco/v9_abf.json'), 'w'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
