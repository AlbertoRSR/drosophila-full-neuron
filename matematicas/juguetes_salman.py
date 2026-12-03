#!/usr/bin/env python3
"""matematicas/juguetes_salman.py — juguetes para probar banco/f3/puntuacion_salman.py (C). Matemático, 26/11/2026. Ligero.
Escribe modelos con el formato de entrada de la puntuación C (voltajes VERDADEROS, ya 13 mV por debajo de lo registrado; protocolo de Salman: −60 pA de mantenimiento, escalones de 500 ms,
ΔI −100…+350 de 50 en 50, 3 semillas = 3 repeticiones). Uso: python3 -I juguetes_salman.py <carpeta>
  callado_R60:   RC pasivo R 60 MΩ, τ 25 ms, sin disparos                                  → C dentro (como 5 de 7)
  pasivo_BM:     RC pasivo R 600 MΩ, τ 66 ms (la Full heredada de la 3C)                     → C fuera (R)
  dispara_bien:  integrador con umbral −27 mV (verdadero) que sube 1 mV por disparo, R 110, τ 30, disparos de 30 mV en ≈ 1,5 ms → dentro
  hiperexcitable: igual pero umbral −48 mV fijo y R 120: ≈ 49 disparos a +350             → fuera (F–I, umbral, adaptación)
  N5_real:       las trazas reales de N5 (archivo de la hoja), registradas (se marcan «sin corregir»: la puntuación les resta 13 mV), con --sin-filtro → dentro
"""
import json, os, sys
import numpy as np
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
DT = 0.05; T = np.arange(0, 1000, DT); I0, I1 = 65.6, 565.6
DI = list(range(-100, 351, 50))


def corre(R, tau, EL, umbral=None, salto=0.0, ruido=0.3, semilla=1):
    rng = np.random.default_rng(semilla); out = []
    for dI in DI:
        v = np.empty_like(T); V = EL + R * (-60) / 1000; th = umbral; k = 0; forma = None
        while k < len(T):
            t = T[k]; I = -60 + (dI if I0 <= t < I1 else 0)
            V += DT / tau * (EL - V + R * I / 1000) + ruido * np.sqrt(DT / tau) * rng.normal()
            if umbral is not None and V >= th:
                # disparo: sube 30 mV en 1,5 ms y vuelve a V − 5 en 3 ms
                sube = np.linspace(V, V + 30, int(1.5 / DT)); baja = np.linspace(V + 30, V - 5, int(3 / DT))
                f = np.concatenate([sube, baja]); n = min(len(f), len(T) - k); v[k:k + n] = f[:n]; k += n; V = V - 5; th += salto; continue
            if umbral is not None and th > umbral: th -= (th - umbral) * DT / 300   # el umbral vuelve con τ 300 ms
            v[k] = V; k += 1
        out.append({'semilla': semilla, 'dI_pA': dI, 'I_mantenimiento_pA': -60, 't_ini_ms': I0, 't_fin_ms': I1, 'v': [round(x, 3) for x in v]})
    return out


def guarda(nom, bars, calibrado=False, dt=DT, sin_corregir=False):
    json.dump({'modelo': nom, 'dt_ms': dt, 'pasivo_calibrado_con_salman': calibrado, 'voltaje_sin_corregir_union': sin_corregir, 'barridos': bars}, open(os.path.join(OUT, nom + '.json'), 'w'))


guarda('callado_R60', sum((corre(60, 25, -61.4, semilla=s) for s in (1, 2, 3)), []))
guarda('pasivo_BM', sum((corre(600, 66, -29, semilla=s) for s in (1, 2, 3)), []))
guarda('dispara_bien', sum((corre(110, 30, -57, umbral=-27, salto=1.0, semilla=s) for s in (1, 2, 3)), []))
guarda('hiperexcitable', sum((corre(120, 30, -58, umbral=-48, semilla=s) for s in (1, 2, 3)), []))
# N5 real (archivo de la hoja), sin filtrar otra vez
sys.path.insert(0, os.path.join(EQ, 'figuras')); import pyabf
a = pyabf.ABF(os.path.join(EQ, 'descargas/salman-abf/extraido/ABAF/N5/23n09017.abf')); bars = []
for s in range(a.sweepCount):
    a.setSweep(s); c = a.sweepC; hold = float(c[0]); cam = np.flatnonzero(np.diff(c) != 0) + 1
    dI = float(c[cam[0]]) - hold if len(cam) else 0.0
    bars.append({'semilla': 1, 'dI_pA': dI, 'I_mantenimiento_pA': hold, 't_ini_ms': 65.6, 't_fin_ms': 565.6, 'v': [float(x) for x in a.sweepY]})
guarda('N5_real', bars, dt=1000.0 / a.sampleRate, sin_corregir=True)
print('juguetes C en', OUT)
