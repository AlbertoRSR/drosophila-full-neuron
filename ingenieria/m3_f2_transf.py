# ingenieria/m3_f2_transf.py — F2 (2B; ingeniero, 28/11/2026). SIN SIMULAR. Impedancia de transferencia |Z(f)| (MΩ) del árbol de la 7178 linealizado en −65
# (fuga de cada membrana + pendiente de los canales, de m3_f2_tabla_f1.json «transf_in»): de las ramas (entrada sináptica de FlyWire, pesos wSin) y del
# soma hacia el tramo lejano de la zona (100–150 µm) y hacia el soma, a 0, 10 y 50 Hz. Membranas: F1-S en margen (Rm 1,0 / 50) y v2 (uniforme 26,5).
# Lección de F1: la transferencia en continua no predice la respuesta a la entrada de la red (que llega a decenas de Hz).
# Uso: nice -n 19 timeout 120 ~/jarvis-hud/fly/atlas/venv/bin/python3 -I ingenieria/m3_f2_transf.py ~/jarvis-hud/fly/fusion/ln/equipo
import json, os, sys
import numpy as np
EQ = os.path.abspath(sys.argv[1])
A = json.load(open(os.path.join(EQ, 'ingenieria', 'm3_f1_arbol.json')))
T = json.load(open(os.path.join(EQ, 'ingenieria', 'm3_f2_tabla_f1.json')))['transf_in']
C = np.array(A['C_pF']); gax = np.array(A['gax_nS']); par = np.array(A['padre']); cl = np.array(A['clase']); d = np.array(A['dist_um']); wS = np.array(A['wSin']); n = len(C)
lejos = (cl == 'siz') & (d >= 100)
out = {}
for mem, e in T.items():
    g = np.array(e['gL']) + np.array(e['gch'])
    Y0 = np.diag(g)
    for i in range(1, n):
        p = par[i]; Y0[i, i] += gax[i]; Y0[p, p] += gax[i]; Y0[i, p] -= gax[i]; Y0[p, i] -= gax[i]
    fila = {}
    for f in (0, 10, 50):
        Y = Y0 + 1j * 2 * np.pi * f * 1e-3 * np.diag(C)   # nS + i·ω(1/ms)·pF
        Z = np.linalg.inv(Y) * 1000                         # MΩ
        fila[f'{f}Hz'] = {'ramas_a_lejos': round(float(abs((Z[lejos, :] @ wS).mean())), 1), 'soma_a_lejos': round(float(abs(Z[lejos, 0].mean())), 1),
                          'ramas_a_soma': round(float(abs(Z[0, :] @ wS)), 1), 'soma': round(float(abs(Z[0, 0])), 1)}
    out[mem] = fila
    print(mem, json.dumps(fila))
json.dump(out, open(os.path.join(EQ, 'ingenieria', 'm3_f2_transf.json'), 'w'), indent=1)

# ---- atenuación del voltaje de cada tramo de la zona al soma: V_soma / V_tramo = Z(tramo→soma) / Z(tramo, tramo), a 0, 100 y 300 Hz (un disparo ≈ 1–3 ms)
TR = [(20, 40), (40, 66), (66, 100), (100, 150)]
aten = {}
for mem, e in T.items():
    g = np.array(e['gL']) + np.array(e['gch']); Y0 = np.diag(g)
    for i in range(1, n):
        p = par[i]; Y0[i, i] += gax[i]; Y0[p, p] += gax[i]; Y0[i, p] -= gax[i]; Y0[p, i] -= gax[i]
    fila = {}
    for f in (0, 100, 300):
        Z = np.linalg.inv(Y0 + 1j * 2 * np.pi * f * 1e-3 * np.diag(C))
        fila[f'{f}Hz'] = {f'{a}-{b}': round(float(np.mean([abs(Z[0, k]) / abs(Z[k, k]) for k in np.where((cl == 'siz') & (d >= a) & (d < b))[0]])), 3) for a, b in TR}
    aten[mem] = fila
    print('atenuacion', mem, json.dumps(fila))
out['atenuacion_tramo_a_soma'] = aten
json.dump(out, open(os.path.join(EQ, 'ingenieria', 'm3_f2_transf.json'), 'w'), indent=1)
