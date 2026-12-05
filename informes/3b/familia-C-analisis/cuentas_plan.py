# modelos/full-C/analisis/cuentas_plan.py — cuentas ligeras del plan de la familia C (modelador C, 04/12/2026).
# SOLO datos de AJUSTE (datos/3b/ajuste/salman_ajuste.json, J1) y J5 (Wang 2013, Tabla 1). 0 corridas×semilla.
# Uso: nice -n 10 python3 -I modelos/full-C/analisis/cuentas_plan.py   (desde equipo/)
# 1) Salman: amplitud de la carga rápida (A_f = w1·R) y lenta (A_s = (1−w1)·R), τ1/A_f, rangos de Spearman.
# 2) Disponibilidad del sodio Para en estado estacionario (inactivación rápida h∞ × lenta s∞, supuestas independientes ⚪) a varios voltajes.
import json, math, os
from statistics import median
base = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')
d = json.load(open(os.path.join(base, 'datos/3b/ajuste/salman_ajuste.json')))['J1_J3_por_celula']
rows = []
for k, v in d.items():
    R = v['R_neg_pendiente_MOhm']; w = min(v['peso_tau1_carga'], 1.0); t1 = v['tau1_carga_ms']; t2 = v['tau2_carga_ms']
    rows.append((k, R, w, t1, t2, w * R, (1 - w) * R, t1 / (w * R) * 1000))
print('celula    R(MΩ)  w1   τ1(ms) τ2(ms)  A_f   A_s  τ1/A_f(pF)  [escala de corriente = orden del DAC]')
for r in sorted(rows, key=lambda r: r[2]): print('%-8s %6.1f %.2f %5.2f %6.1f %5.1f %5.1f %5.0f' % r)
def rank(x):
    s = sorted(range(len(x)), key=lambda i: x[i]); r = [0] * len(x)
    for j, i in enumerate(s): r[i] = j
    return r
def sp(a, b):
    ra, rb = rank(a), rank(b); n = len(a); ma = sum(ra) / n; mb = sum(rb) / n
    c = sum((x - ma) * (y - mb) for x, y in zip(ra, rb))
    return c / math.sqrt(sum((x - ma) ** 2 for x in ra) * sum((y - mb) ** 2 for y in rb))
R = [r[1] for r in rows]; W = [r[2] for r in rows]; Af = [r[5] for r in rows]; C = [r[7] for r in rows]
print('Spearman w1–R = %.2f' % sp(W, R))
print('A_f mediana = %.1f MΩ; células con A_f entre 18 y 27 MΩ: %d/16' % (median(Af), sum(1 for a in Af if 18 <= a <= 27)))
print('τ1/A_f: mediana %.0f pF, rango %.0f–%.0f pF' % (median(C), min(C), max(C)))
print('fracción lenta (1−w1) máxima: %.2f' % max(1 - w for w in W))
B = lambda V, h, k: 1 / (1 + math.exp((V - h) / k))
var = [('DmNav9-1', -41.4, 4.8, -44.5, 5.6), ('9-1+TEH1', -51.7, 5.0, -60.2, 5.0), ('DmNav26', -34.1, 4.1, -45.6, 5.0), ('DmNav22', -40.7, 4.8, -49.2, 3.7)]
print('\nDisponibilidad h∞·s∞ (Wang 2013, Tabla 1; ovocito, ⚪ de origen 🟢):')
for V in (-60, -45.4, -40, -35, -30, -24):
    print('%6.1f mV  ' % V + '  '.join('%s %.3f' % (n, B(V, h, kh) * B(V, s, ks)) for n, h, kh, s, ks in var))
