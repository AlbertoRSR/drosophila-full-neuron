#!/usr/bin/env python3
"""Familia A, plan-A v2: forma pasiva de la 3C con el margen del examen (gSello 0–2 nS, REPARTO §4), solo datos de AJUSTE.

Dato (abierto, banco/m3b/examen/reales_ajuste.json): J2-salto = +17,9 mV a ±40 ms del inicio; J2-meseta = −24,17 mV
(0,2–0,7 s) con J2-V0 = −45,3 → ΔV de la meseta = 21,13 mV. Cociente salto/meseta = 0,847 (forma; no depende de la corriente).
Para cada membrana (Rm·Cm, Ri) y gSello ∈ {0, 1, 2} nS calcula, en la Full 7178 (árbol de FlyWire, área de malla):
  - fracción de la meseta alcanzada a 27, 40 y 53 ms (40 ± 13 ms, la anchura de la pluma),
  - R de entrada y la corriente que daría la meseta (I_escalon = 21,13 mV / R), que solo informa.
Además, J1-tau (1 exponencial; real 6,75 ms, σ_log 1,09) con la misma función que el dato, para g_fuga de Salman 0–100 nS.
Uso: nice -n 10 ~/jarvis-hud/fly/atlas/venv/bin/python -I modelos/full-A/cuentas/pasivo_3c.py
"""
import json, os, socket, sys, time
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pasivo_arbol as PA

if __name__ == '__main__':
    t0 = time.time()
    malla = PA.area_malla()
    rid = PA.FULL[7178]
    xyz, r, par, root, rs = PA.leer_swc(rid)
    PA.acumA = np.zeros(len(par))
    area, ar = PA.compartimentos(xyz, r, par, root, rs)
    esc = malla[7178] / area.sum()
    out = {'guion': 'modelos/full-A/cuentas/pasivo_3c.py', 'sha_guion': PA.sha(__file__), 'sha_pasivo_arbol': PA.sha(PA.__file__),
           'maquina': socket.gethostname(), 'celula': 7178, 'dato': {'J2_salto_mV': 17.9, 'J2_meseta_dV_mV': 21.13, 'cociente': 0.847},
           'forma_3c': [], 'J1_tau': []}
    i0 = int(round(PA.FS * 0.0))
    for Rm in (10, 20, 30, 40, 60, 80):
        for Ri in (100, 200, 300):
            for g in (0.0, 1.0, 2.0):
                G, cm = PA.matrices(area, ar, Rm, 1.0, Ri, g, esc)
                t, v, Rin = PA.carga_soma(G, cm)
                vss = Rin * -10.0 / 1e3
                f = {ms: round(float(np.interp(ms / 1000, t, v) / vss), 3) for ms in (27, 40, 53)}
                fila = {'Rm': Rm, 'Cm': 1.0, 'RmCm_ms': Rm * 1.0, 'Ri': Ri, 'gSello_nS': g, 'Rin_MOhm': round(float(Rin), 1),
                        'frac_27': f[27], 'frac_40': f[40], 'frac_53': f[53], 'I_escalon_pA_informa': round(21.13 / Rin * 1e3, 0)}
                if g == 0.0:
                    for gf in (0.0, 10.0, 30.0, 100.0):
                        G2, cm2 = PA.matrices(area, ar, Rm, 1.0, Ri, gf, esc)
                        m = PA.medir(G2, cm2)
                        out['J1_tau'].append({'Rm': Rm, 'Ri': Ri, 'g_fuga_nS': gf, 'tau_1exp_ms': m['tau_1exp_ms'], 'Rin_MOhm': m['Rin_MOhm']})
                out['forma_3c'].append(fila); print(fila, flush=True)
    out['segundos'] = round(time.time() - t0, 1)
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'salida', 'pasivo_3c.json'), 'w') as fo:
        json.dump(out, fo, ensure_ascii=False, indent=1)
    print('hecho en', out['segundos'], 's')
