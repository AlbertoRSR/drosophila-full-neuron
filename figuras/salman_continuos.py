#!/usr/bin/env python3
"""Registros continuos «Opto_odor_stim_new» de Salman 2026 (Full, in vivo).

Uso (un archivo por proceso, con límite de memoria):
  systemd-run --user --wait --pipe -q -p MemoryMax=600M -p Nice=19 \
    ~/jarvis-hud/fly/atlas/venv/bin/python -I figuras/salman_continuos.py <equipo> <celula> <archivo.abf>
Escribe banco/salman_continuos/<celula>__<archivo>.json (tiempos de disparo, voltaje, tasa).
El resumen lo junta figuras/salman_continuos_juntar.py.

Canales (50 kHz): 0 «Im_scaled» (en current clamp la salida «scaled» del Axopatch 200B da el
VOLTAJE, no la corriente: aquí es ≈ 0,93 × 10_Vm en todos los archivos), 1 «10_Vm» (voltaje, mV),
2–3 «IN 4/IN 5» (planos en todos los archivos con célula: no hay marca del olor ni de la luz).
Investigador, misión 2, tanda 1b (27/11/2026).
"""
import json
import os
import sys

import numpy as np
import pyabf

EQ, CEL, F = os.path.abspath(sys.argv[1]), sys.argv[2], sys.argv[3]
DS = 5                 # 50 kHz → 10 kHz (media de 5 muestras; el disparo dura ≥ 1 ms)
PROM_MIN = 10.0        # P2-11: prominencia sobre el valle de los 10 ms anteriores
VALLE_MS = 10.0
SUBIDA_MIN = 5.0       # V/s
SUBIDA_MS = 6.0
REPOL_MS, REPOL_MIN = 10.0, 5.0
DVDT_UMBRAL = 10.0     # umbral (solo para medirlo)
V_VALIDO = (-150.0, 80.0)  # fuera de esto: saturado (−1000) o sin célula


def main():
    a = pyabf.ABF(F)
    a.setSweep(0, channel=1)
    v50 = a.sweepY.astype(np.float32)
    fs50 = a.sampleRate
    n = len(v50) // DS * DS
    v = v50[:n].reshape(-1, DS).mean(1).astype(np.float64)
    del v50
    fs = fs50 / DS
    a.setSweep(0, channel=0)
    im = a.sweepY[:n].reshape(-1, DS).mean(1)
    ok = (v > V_VALIDO[0]) & (v < V_VALIDO[1])
    dvdt = np.diff(v) * fs / 1000.0
    nv, ns, nr = int(VALLE_MS * fs / 1000), int(SUBIDA_MS * fs / 1000), int(REPOL_MS * fs / 1000)
    # candidatos: cruces de subida de 5 V/s (pocos), luego se busca el pico y se aplica la forma
    cru = np.flatnonzero((dvdt[1:] >= SUBIDA_MIN) & (dvdt[:-1] < SUBIDA_MIN)) + 1
    sp = []
    ult = -10 ** 9
    for c in cru:
        if c < nv or c + nr + 2 >= len(v) or not ok[max(c - nv, 0):c + nr].all():
            continue
        k = c + int(np.argmax(v[c:c + ns]))
        if k <= ult:
            continue
        if not (v[k] >= v[k - 1] and v[k] >= v[k + 1]):
            continue
        valle = float(v[max(k - nv, ult if ult > 0 else 0):k + 1].min())
        repol = float(v[k] - v[k:k + nr + 1].min())
        a0 = max(k - ns, 0)
        dmax = float(dvdt[a0:k].max())
        if v[k] - valle < PROM_MIN or repol < REPOL_MIN or dmax < SUBIDA_MIN:
            continue
        j = a0 + int(np.argmax(dvdt[a0:k]))
        m = j
        while m - 1 >= a0 and dvdt[m - 1] >= DVDT_UMBRAL:
            m -= 1
        thr = float(v[m]) if dvdt[j] >= DVDT_UMBRAL else None
        sp.append((k / fs, float(v[k]), thr, float(v[k] - valle), dmax))
        ult = k
    t = np.array([s[0] for s in sp])
    dur = n / fs50
    # tasa por segundo (para ver dónde hay olor)
    nb = int(np.ceil(dur))
    hist = np.histogram(t, bins=np.arange(nb + 1))[0].tolist() if len(t) else [0] * nb
    # voltaje por segundo (mediana) y fracción válida
    vps = [float(np.median(v[int(i * fs):int((i + 1) * fs)][ok[int(i * fs):int((i + 1) * fs)]]))
           if ok[int(i * fs):int((i + 1) * fs)].any() else None for i in range(nb)]
    okps = [float(ok[int(i * fs):int((i + 1) * fs)].mean()) for i in range(nb)]
    k100 = int(0.1 * fs)
    nb100 = len(v) // k100
    m100 = v[:nb100 * k100].reshape(nb100, k100)
    ok100 = ok[:nb100 * k100].reshape(nb100, k100).all(1)
    med100 = [round(float(x), 2) if o else None for x, o in zip(np.median(m100, 1), ok100)]
    out = {'celula': CEL, 'archivo': os.path.relpath(F, EQ), 'fecha': str(a.abfDateTime), 'protocolo': a.protocol,
           'fs_Hz': fs50, 'analizado_a_Hz': fs, 'duracion_s': round(dur, 3),
           'canales': [f'{x} ({u})' for x, u in zip(a.adcNames, a.adcUnits)],
           'dac_mantenimiento': a.holdingCommand[:4], 'dac_unidades': a.dacUnits[:4],
           'cociente_Imscaled_Vm': round(float(np.median(im[ok] / v[ok])), 4) if ok.any() else None,
           'IN4_rango_V': [round(float(np.percentile(a.data[2], 1)), 3), round(float(np.percentile(a.data[2], 99.9)), 3)],
           'IN5_rango_V': [round(float(np.percentile(a.data[3], 1)), 3), round(float(np.percentile(a.data[3], 99.9)), 3)],
           'fraccion_valida': round(float(ok.mean()), 4),
           'n_disparos': len(sp),
           't_disparos_s': [round(s[0], 5) for s in sp], 'pico_mV': [round(s[1], 2) for s in sp],
           'umbral_mV': [None if s[2] is None else round(s[2], 2) for s in sp],
           'prominencia_mV': [round(s[3], 2) for s in sp], 'dvdt_max_Vs': [round(s[4], 1) for s in sp],
           'disparos_por_s': hist, 'V_mediana_por_s': [None if x is None else round(x, 2) for x in vps],
           'fraccion_valida_por_s': [round(x, 3) for x in okps],
           'V_mediana_100ms': med100}
    od = os.path.join(EQ, sys.argv[4] if len(sys.argv) > 4 else 'banco/salman_continuos')
    os.makedirs(od, exist_ok=True)
    with open(os.path.join(od, f"{CEL}__{os.path.basename(F).replace(' ', '_')}.json"), 'w') as fh:
        json.dump(out, fh, ensure_ascii=False)
    print(CEL, os.path.basename(F), 'dur', round(dur, 1), 'n', len(sp), 'valido', round(float(ok.mean()), 3))


if __name__ == '__main__':
    main()
