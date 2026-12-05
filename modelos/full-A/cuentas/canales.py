#!/usr/bin/env python3
"""Familia A, Fase 2: cinética del sodio Para y del Kdr a partir de J5 (datos/3b/ajuste/J5_canales.json) y de Peng y Wu 2007. 0 corridas.

1. Variante (regla de plan-A §2.2, fijada antes): de las 9 de Wang 2013 Tabla 1, la que minimiza |ΔV½| + |Δk| de la inactivación rápida
   frente a O'Dowd y Aldrich 1988 (neuronas de mosca: −40 mV, k = 25,4/4,2 = 6,05 mV). Se informa también la versión normalizada por EEM.
2. τ_h(V) de la compuerta h (HH): τ_h = c + d / (exp((V−Vp)/k1) + exp(−(V−Vp)/k2)), ajustada a la entrada (Fig. 5B) y la recuperación (Fig. 5D)
   de DmNav9-1 (las únicas cinéticas medidas; se prestan a la variante elegida: ⚪ de origen 🟢). Comprueba si UNA compuerta cumple las dos a la vez.
3. Inactivación lenta s: s∞ de la Tabla 1 (variante); τ_s sigmoide entre 0,23 s (recuperación a −120 mV, Tabla 2, componente del 81 %) y
   3,58 s (entrada a −10 mV, Tabla S1). Se comprueba contra las dos.
Escribe modelos/full-A/cuentas/salida/canales.json (parámetros y residuos). Uso: nice -n 10 …/venv/bin/python -I modelos/full-A/cuentas/canales.py
"""
import json, os, socket, hashlib
import numpy as np
from scipy.optimize import least_squares
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
J5 = json.load(open(os.path.join(EQ, 'datos', '3b', 'ajuste', 'J5_canales.json')))
OD = J5['ODowd1988_inactivacion_rapida']['inactivacion_estado_estacionario_silvestre']
V_OD, K_OD = OD['V12_mV'], 25.4 / OD['z_carga']
T = J5['Wang2013_Para']['tabla']
out = {'guion': 'modelos/full-A/cuentas/canales.py', 'sha_guion': hashlib.sha256(open(__file__, 'rb').read()).hexdigest()[:16],
       'sha_J5': hashlib.sha256(open(os.path.join(EQ, 'datos', '3b', 'ajuste', 'J5_canales.json'), 'rb').read()).hexdigest()[:16], 'maquina': socket.gethostname()}

# 1. variante
dist = {}
for k, v in T.items():
    ir = v['inactivacion_rapida']
    dist[k] = {'suma': round(abs(ir['V12_mV'] - V_OD) + abs(ir['k_mV'] - K_OD), 3),
               'normalizada_EEM': round(abs(ir['V12_mV'] - V_OD) / OD['V12_EEM'] + abs(ir['k_mV'] - K_OD) / (K_OD * OD['z_EEM'] / OD['z_carga']), 3)}
var = min(dist, key=lambda k: dist[k]['suma'])
out['variante'] = {'regla': '|ΔV½|+|Δk| de la inactivación rápida frente a O\'Dowd 1988', 'ODowd': [V_OD, round(K_OD, 3)], 'distancias': dist,
                   'elegida': var, 'elegida_si_normalizada': min(dist, key=lambda k: dist[k]['normalizada_EEM']), 'curvas': T[var]}
print('variante', var, dist[var])

# 2. τ_h
W = J5['Wang2013_cineticas']
ent = [(p['V_mV'], p['tau_ms']) for p in W['Fig5B_entrada_inactivacion_rapida']['puntos'] if p['serie'] == 'DmNav9-1']
rec = [(p['V_mV'], p['tau_ms']) for p in W['Fig5D_recuperacion_inactivacion_rapida']['puntos'] if p['serie'] == 'DmNav9-1']
pts = np.array(ent + rec)
def tauh(V, q):
    c, d, Vp, k1, k2 = q
    return c + d / (np.exp((V - Vp) / k1) + np.exp(-(V - Vp) / k2))
q0 = [0.3, 20, -50, 8, 15]
s = least_squares(lambda q: np.log(tauh(pts[:, 0], q)) - np.log(pts[:, 1]), q0,
                  bounds=([0.05, 0.1, -80, 1, 1], [1.0, 200, -20, 60, 60]))
q = s.x
res = [{'V': float(v), 'medido_ms': float(t), 'modelo_ms': round(float(tauh(v, q)), 3), 'error_rel': round(float(tauh(v, q) / t - 1), 3),
        'tipo': 'entrada' if (v, t) in ent else 'recuperacion'} for v, t in pts]
out['tau_h'] = {'forma': 'c + d/(exp((V−Vp)/k1)+exp(−(V−Vp)/k2)) ms', 'c': round(q[0], 4), 'd': round(q[1], 4), 'Vp': round(q[2], 3), 'k1': round(q[3], 3), 'k2': round(q[4], 3),
                'residuos': res, 'max_error_rel': round(max(abs(r['error_rel']) for r in res), 3),
                'conflicto_a_-50mV': 'entrada 11,5 ms y recuperación 5,46 ms al mismo voltaje: una sola compuerta HH no puede dar las dos (necesitaría Markov con estados cerrados-inactivados)',
                'ODowd_recuperacion_-70': {'medido_ms': 4.6, 'modelo_ms': round(float(tauh(-70, q)), 3)}}
print('tau_h', out['tau_h']['max_error_rel'], [(r['V'], r['medido_ms'], r['modelo_ms']) for r in res])

# 3. inactivación lenta
sl = T[var]['inactivacion_lenta']
tau_hip, tau_dep = W['Tabla2_recuperacion_inactivacion_lenta']['filas']['DmNav9-1']['tau1'][0] * 1000, W['TablaS1_entrada_inactivacion_lenta']['filas']['DmNav9-1']['tau'][0] * 1000
out['lenta'] = {'s_inf': {'V12': sl['V12_mV'], 'k': sl['k_mV']}, 'tau_s': f'{tau_hip} + ({tau_dep} − {tau_hip}) / (1 + exp(−(V − V12_s)/k_s)) ms',
                'tau_hip_ms': tau_hip, 'tau_dep_ms': tau_dep,
                'cumple': {'recuperacion_-120': tau_hip, 'entrada_-10': round(tau_hip + (tau_dep - tau_hip) / (1 + np.exp(-(-10 - sl['V12_mV']) / sl['k_mV'])), 1)},
                'fuera': 'componente lenta de la recuperación (5,1 s, 19 %, Tabla 2): a la sensibilidad'}
# 4. persistente
out['persistente'] = {'valor': 0.10, 'margen': [0.0, 0.14], 'dato': 'Wang 2013 Fig. 2A (10 %) y Fig. 3B suelo DmNav9-1 0,096'}
# 5. Kdr
out['Kdr'] = {'V12_act_mV': -15.0, 'k_mV': 9.0, 'potencia': 4, 'dato': 'Peng y Wu 2007 Tabla 2, IP silvestre T1–T4: −13, −17, −17, −10 mV (k sin dato: ⚪)',
              'tau_n_ms': '1 + 4·exp(−((V+20)/25)²) ⚪ (sin dato)'}
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'salida', 'canales.json'), 'w') as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
