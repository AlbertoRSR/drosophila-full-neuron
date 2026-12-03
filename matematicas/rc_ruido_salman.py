#!/usr/bin/env python3
"""matematicas/rc_ruido_salman.py — P2-36: ¿por qué puntuacion_salman.py mide en V7 una R y una τ distintas de las puestas?
Juguete RC PURO (se sabe a mano: R y τ exactas), protocolo de Salman (mantenimiento −60 pA, escalones de 500 ms), medido con la puntuación C.
Ruido de corriente OU como banco/m2/v7_banco.js (σ_I para que la sd de V sea la pedida; τ_I 20 ms; un valor por ms). Ligero (numpy, sin red).
Uso: python3 -I matematicas/rc_ruido_salman.py [semillas]"""
import os, sys, json
import numpy as np
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); sys.path.insert(0, os.path.join(EQ, 'banco', 'f3'))
import puntuacion_salman as PS
DT = 0.05; N = int(1000 / DT); T0, T1 = 65.6, 565.6


def barridos(R, tau, sdV, ns, EL=-62.0, tI=20.0, hold=-60.0):
    sigI = sdV / (R / 1000) / np.sqrt(tI / (tI + tau)) if sdV > 0 else 0.0
    e = np.exp(-1 / tI); k = sigI * np.sqrt(1 - e * e); out = []
    for s in range(ns):
        rng = np.random.default_rng(1000 + s)
        for dI in range(-100, 351, 50):
            # ruido OU, un valor por ms, 1 s de asentamiento + 1 s de barrido
            x = 0.0; nois = np.empty(2000)
            for q in range(2000): x = x * e + k * rng.standard_normal(); nois[q] = x
            t = np.arange(N) * DT; I = hold + nois[1000 + (t).astype(int)] + np.where((t >= T0) & (t < T1), dI, 0.0)
            V = EL + R * (hold + nois[:1000].mean()) / 1000; v = np.empty(N); a = np.exp(-DT / tau)
            for q in range(N): V = EL + R * I[q] / 1000 + (V - EL - R * I[q] / 1000) * a; v[q] = V
            out.append({'semilla': s, 'dI_pA': dI, 'I_mantenimiento_pA': hold, 't_ini_ms': T0, 't_fin_ms': T1, 'v': v})
    return {'dt_ms': DT, 'barridos': out}


ns = int(sys.argv[1]) if len(sys.argv) > 1 else 3
res = {}
for R, tau in ((116, 66), (46, 28)):
    for sdV in (0.0, 0.4, 1.71):
        M = barridos(R, tau, sdV, ns); bs = PS.barridos_modelo(M, True); s = PS.S.resumen_celula(bs)
        Rs = [b['R_MOhm'] for b in bs if b.get('R_MOhm') is not None]; ts = [b['tau1_ms'] for b in bs if b.get('tau1_ms') is not None]
        res[f'R{R}_tau{tau}_sd{sdV}'] = {'R_medida': s.get('R_MOhm'), 'R_por_escalon': [round(x, 1) for x in Rs], 'tau1_medida': s.get('tau1_ms'), 'tau_por_escalon': [round(x, 1) for x in ts], 'V_base_sd': round(float(np.mean([b['V_base_sd_mV'] for b in bs])), 3)}
        print(f'RC R {R} τ {tau} · ruido sd {sdV} mV · {ns} semillas → R {s.get("R_MOhm")} (por escalón {min(Rs):.0f}–{max(Rs):.0f}) · τ {s.get("tau1_ms")} (por escalón {min(ts):.0f}–{max(ts):.0f}) · sd de la base {res[f"R{R}_tau{tau}_sd{sdV}"]["V_base_sd"]}', flush=True)
json.dump(res, open(os.path.join(EQ, 'banco', 'registros', 'm2', f'p2-36_rc_ruido_n{ns}.json'), 'w'), indent=1)
