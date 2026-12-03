#!/usr/bin/env python3
"""Salman 2026, Full: (1) salto instantáneo al inicio del escalón (resistencia en serie sin
compensar) y (2) deriva de la R de entrada con el tiempo de registro. PLAN-2 §P2-27.

Uso: systemd-run --user --wait --pipe -q -p MemoryMax=600M -p Nice=19 \
       ~/jarvis-hud/fly/atlas/venv/bin/python -I figuras/salman_salto_deriva.py <equipo>
Lee los .abf «STEPS Stims» de uno en uno (los de banco/salman_7full.json) y escribe
banco/salman_salto_deriva.json; añade el resumen a banco/salman_7full.json («salto_y_deriva»).

(1) Modelo del inicio del escalón: V(t) = J·H(t) + A1·(1−e^(−t/τ1)) + A2·(1−e^(−t/τ2)), pasado por
    el filtro del amplificador (Bessel de 4 polos a 1 kHz, cabecera fTelegraphFilter = 1000 Hz;
    Axopatch 200B) y muestreado cada 0,2 ms. J es el salto instantáneo (I·Rs sin compensar);
    J/ΔI = Rs aparente. Ajuste de 0 a 100 ms con J, A1, A2 lineales y τ1, τ2 y el desfase del
    muestreo (0–0,15 ms) en rejilla. Se dan también los ΔV crudos a 0,2, 0,4 y 0,6 ms, y lo que
    añadiría un salto de 15 o 30 MΩ en esos instantes.
(2) R de cada escalón negativo (−150…−20 pA) con su hora absoluta (fecha del archivo + inicio
    del barrido); pendiente lineal en MΩ/min, primer archivo frente al último.
Investigador, 27/11/2026.
"""
import json
import os
import sys
from datetime import datetime, timedelta

import numpy as np
import pyabf
from scipy import signal

EQ = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
DT = 1e-5                    # rejilla fina 10 µs
T_AJ = 0.100                 # ventana del ajuste
FC = 1000.0                  # filtro
NEG = (-150.0, -20.0)
TAU1 = np.logspace(np.log10(0.3e-3), np.log10(30e-3), 18)
TAU2 = np.logspace(np.log10(5e-3), np.log10(500e-3), 18)
DESFASES = [0.0, 0.05e-3, 0.10e-3, 0.15e-3]

b, a = signal.bessel(4, 2 * np.pi * FC, analog=True, norm='mag')
TF = np.arange(0, T_AJ + 0.001, DT)


def filtrar(x):
    _, y, _ = signal.lsim((b, a), x, TF)
    return y


S_H = filtrar(np.ones_like(TF))
S_E = {}


def s_exp(tau):
    if tau not in S_E:
        S_E[tau] = filtrar(1 - np.exp(-TF / tau))
    return S_E[tau]


def muestrear(curva, desf, fs, n):
    t = np.arange(n) / fs + desf
    return np.interp(t, TF, curva)


def ajustar(d, fs):
    n = len(d)
    mejor = None
    for de in DESFASES:
        h = muestrear(S_H, de, fs, n)
        for t1 in TAU1:
            e1 = muestrear(s_exp(t1), de, fs, n)
            for t2 in TAU2:
                if t2 <= t1 * 1.5:
                    continue
                e2 = muestrear(s_exp(t2), de, fs, n)
                X = np.column_stack([h, e1, e2])
                c, *_ = np.linalg.lstsq(X, d, rcond=None)
                res = d - X @ c
                s = float(res @ res)
                if mejor is None or s < mejor[0]:
                    mejor = (s, de, t1, t2, c)
    s, de, t1, t2, c = mejor
    # sin salto (J = 0) con los mismos τ: ¿empeora?
    h = muestrear(S_H, de, fs, n)
    X0 = np.column_stack([muestrear(s_exp(t1), de, fs, n), muestrear(s_exp(t2), de, fs, n)])
    c0, *_ = np.linalg.lstsq(X0, d, rcond=None)
    s0 = float(((d - X0 @ c0) ** 2).sum())
    return {'J_mV': float(c[0]), 'A1_mV': float(c[1]), 'A2_mV': float(c[2]), 'tau1_ms': t1 * 1e3, 'tau2_ms': t2 * 1e3,
            'desfase_ms': de * 1e3, 'rms_mV': (s / n) ** 0.5, 'rms_sin_salto_mV': (s0 / n) ** 0.5}


def r(x, n=3):
    return None if x is None or not np.isfinite(x) else round(float(x), n)


def main():
    J7 = json.load(open(os.path.join(EQ, 'banco/salman_7full.json')))
    hS = S_H  # respuesta del filtro a un salto unidad
    frac_salto = {f'{t:.1f}ms': r(np.interp(t * 1e-3, TF, hS), 3) for t in (0.2, 0.4, 0.6)}
    out = {'que': __doc__.split('\n')[0], 'filtro': 'Bessel 4 polos 1 kHz (scipy.signal.bessel, norm=mag)',
           'fraccion_de_un_salto_visible_a': frac_salto, 'celulas': []}
    for c in J7['celulas']:
        filas = []
        for arch in c['archivos']:
            ruta = os.path.join(EQ, arch['archivo'])
            ab = pyabf.ABF(ruta)
            if ab.sweepCount != 10:
                continue
            fs = ab.sampleRate
            t0 = ab.abfDateTime
            for s in range(ab.sweepCount):
                ab.setSweep(s)
                v = ab.sweepY.astype(float)
                cmd = ab.sweepC
                cam = np.flatnonzero(np.diff(cmd) != 0) + 1
                if len(cam) < 2:
                    continue
                i0, i1 = int(cam[0]), int(cam[1])
                dI = float(cmd[i0] - cmd[0])
                if not (NEG[0] <= dI <= NEG[1]) or (i1 - i0) < int(0.2 * fs):
                    continue
                vb = float(v[int(0.005 * fs):int(0.065 * fs)].mean())
                vss = float(v[i1 - int(0.1 * fs):i1].mean())
                d = v[i0:i0 + int(T_AJ * fs)] - vb
                aj = ajustar(d, fs)
                hora = t0 + timedelta(seconds=float(ab.sweepTimesSec[s]))
                filas.append({'archivo': os.path.relpath(ruta, EQ), 'barrido': s, 'hora': hora.isoformat(timespec='seconds'),
                              'dI_pA': dI, 'V_base_mV': r(vb, 2), 'R_MOhm': r((vss - vb) / dI * 1e3, 2),
                              'dV_0_2ms': r(d[1], 3), 'dV_0_4ms': r(d[2], 3), 'dV_0_6ms': r(d[3], 3),
                              'J_mV': r(aj['J_mV'], 3), 'Rs_aparente_MOhm': r(aj['J_mV'] / dI * 1e3, 2),
                              'tau1_ms': r(aj['tau1_ms'], 2), 'tau2_ms': r(aj['tau2_ms'], 1), 'desfase_ms': r(aj['desfase_ms'], 2),
                              'rms_mV': r(aj['rms_mV'], 4), 'rms_sin_salto_mV': r(aj['rms_sin_salto_mV'], 4)})
            del ab
        if not filas:
            continue
        h0 = min(datetime.fromisoformat(f['hora']) for f in filas)
        for f in filas:
            f['min_desde_primero'] = r((datetime.fromisoformat(f['hora']) - h0).total_seconds() / 60, 2)
        rs = np.array([f['Rs_aparente_MOhm'] for f in filas], float)
        R = np.array([f['R_MOhm'] for f in filas], float)
        tm = np.array([f['min_desde_primero'] for f in filas], float)
        pend = float(np.polyfit(tm, R, 1)[0]) if tm.max() > 0.5 else None
        corr = float(np.corrcoef(tm, R)[0, 1]) if tm.max() > 0.5 else None
        # por archivo
        porarch = {}
        for f in filas:
            porarch.setdefault(f['archivo'], []).append(f)
        arch = [{'archivo': k, 'min': r(np.mean([x['min_desde_primero'] for x in v]), 2),
                 'R_MOhm': r(np.mean([x['R_MOhm'] for x in v]), 1), 'V_base_mV': r(np.mean([x['V_base_mV'] for x in v]), 2),
                 'Rs_aparente_MOhm': r(np.mean([x['Rs_aparente_MOhm'] for x in v]), 2)} for k, v in porarch.items()]
        arch.sort(key=lambda x: x['min'])
        n3 = max(1, len(arch) // 3)
        dm1 = [f for f in filas if f['dI_pA'] == -100.0]
        ent = {'id': c['id'], 'en_hoja7': c['conjunto'] == 'hoja7', 'n_escalones': len(filas),
               'duracion_registro_min': r(tm.max(), 2),
               'salto': {'Rs_aparente_MOhm_mediana': r(np.median(rs), 2), 'Rs_aparente_MOhm_p10_p90': [r(np.percentile(rs, 10), 2), r(np.percentile(rs, 90), 2)],
                         'J_mV_mediana_a_-100pA': r(np.median([f['J_mV'] for f in dm1]), 3) if dm1 else None,
                         'dV_0_2_0_4_0_6ms_mediana_a_-100pA': [r(np.median([f[k] for f in dm1]), 3) for k in ('dV_0_2ms', 'dV_0_4ms', 'dV_0_6ms')] if dm1 else None,
                         'mejora_rms_con_salto': r(np.median([1 - f['rms_mV'] / f['rms_sin_salto_mV'] for f in filas if f['rms_sin_salto_mV']]), 3)},
               'deriva': {'R_primer_tercio_MOhm': r(np.mean([x['R_MOhm'] for x in arch[:n3]]), 1),
                          'R_ultimo_tercio_MOhm': r(np.mean([x['R_MOhm'] for x in arch[-n3:]]), 1),
                          'pendiente_MOhm_por_min': r(pend, 2), 'correlacion_R_tiempo': r(corr, 3),
                          'Rs_primer_tercio_MOhm': r(np.mean([x['Rs_aparente_MOhm'] for x in arch[:n3]]), 2),
                          'Rs_ultimo_tercio_MOhm': r(np.mean([x['Rs_aparente_MOhm'] for x in arch[-n3:]]), 2)},
               'por_archivo': arch, 'escalones': filas}
        out['celulas'].append(ent)
        print(c['id'], 'n', len(filas), 'dur', ent['duracion_registro_min'], 'min', ent['salto'], ent['deriva'], flush=True)
    with open(os.path.join(EQ, 'banco/salman_salto_deriva.json'), 'w') as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1)
    J7['salto_y_deriva'] = {'origen': 'banco/salman_salto_deriva.json (figuras/salman_salto_deriva.py; PLAN-2 §P2-27)',
                            'fraccion_de_un_salto_visible_a': frac_salto,
                            'celulas': {e['id']: {'salto': e['salto'], 'deriva': e['deriva'], 'por_archivo': e['por_archivo'],
                                                  'duracion_registro_min': e['duracion_registro_min']} for e in out['celulas']}}
    with open(os.path.join(EQ, 'banco/salman_7full.json'), 'w') as fh:
        json.dump(J7, fh, ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
