#!/usr/bin/env python3
"""P2-74 (H1 de informes/biologia-meseta.md): ¿qué quita el corte «≥ 5 sinapsis por pareja» de la entrada
de las 4 lLN2F_b (sobre todo la 7178) frente a las demás LN del lóbulo antenal?

Datos (solo lectura): FlyWire FAFB v783 sin umbral (codex/fafb-v783/zips/connections_princeton_no_threshold.csv.gz),
filtrado antes con awk a las filas cuyo destino es una de las 429 ALLN (archivo intermedio, argumento 2).
Las filas vienen por neurópilo: se suman por pareja (emisor, receptor), igual que hace el conectoma de la red
(fusion/escribir.py: «FAFB >= 5 sinapsis por pareja»). Clase del emisor: «class» de classification-fafb-v783
(olfactory = ORN; ALPN = PN; ALLN = LN; resto = otras), y para las LN el signo de la tabla del proyecto
(neuronas_fusion.csv.gz: −1 inhibidora, +1 excitadora). Sin autapsis.

Uso: python3 -I figuras/corte_ln2fb.py <equipo> <entradas_alln.csv>  → banco/corte_ln2fb.json
Investigador, 27/11/2026.
"""
import collections
import csv
import gzip
import json
import os
import statistics as st
import sys

EQ, ENT = os.path.abspath(sys.argv[1]), sys.argv[2]
FW = os.path.expanduser('~/jarvis-hud/fly/codex/fafb-v783/classification-fafb-v783.csv.gz')
NF = os.path.join(EQ, 'motor2/datos_red/neuronas_fusion.csv.gz')
CORTE = 5

clase, tipo, signo, idx = {}, {}, {}, {}
for r in csv.DictReader(gzip.open(FW, 'rt')):
    clase[r['root_id']] = r['class'] or r['super_class'] or '?'
for r in csv.DictReader(gzip.open(NF, 'rt')):
    if r['root_id_fafb']:
        tipo[r['root_id_fafb']] = r['tipo']
        signo[r['root_id_fafb']] = r['signo']
        idx[r['root_id_fafb']] = r['indice']


def grupo(pre):
    c = clase.get(pre, '?')
    if c == 'olfactory':
        return 'ORN'
    if c == 'ALPN':
        return 'PN'
    if c == 'ALLN':
        return 'LN exc' if signo.get(pre) == '1' else 'LN inh'
    return 'otras'


par = collections.Counter()
for row in csv.reader(open(ENT)):
    pre, post, _, n = row[0], row[1], row[2], int(row[3])
    if pre != post:
        par[(pre, post)] += n

por_post = collections.defaultdict(lambda: collections.defaultdict(lambda: [0, 0, 0, 0]))  # grupo → [parejas<5, parejas≥5, sin<5, sin≥5]
for (pre, post), n in par.items():
    g = por_post[post][grupo(pre)]
    k = 0 if n < CORTE else 1
    g[k] += 1
    g[2 + k] += n

GR = ['ORN', 'PN', 'LN exc', 'LN inh', 'otras']


def fila(d):
    out = {}
    for g in GR + ['total']:
        if g == 'total':
            v = [sum(d[x][i] for x in GR) for i in range(4)]
        else:
            v = d[g] if g in d else [0, 0, 0, 0]
        tot = v[2] + v[3]
        out[g] = {'parejas_1_4': v[0], 'parejas_ge5': v[1], 'sinapsis_1_4': v[2], 'sinapsis_ge5': v[3],
                  'sinapsis_total': tot, 'pct_quitado': round(100 * v[2] / tot, 1) if tot else None}
    return out


res = {'que': __doc__.split('\n')[0], 'corte': CORTE, 'lLN2F_b': {}, 'otras_LN': {}}
lns = [p for p in por_post]
for p in lns:
    t = tipo.get(p, '?')
    f = fila(por_post[p])
    f['_tipo'] = t
    f['_indice'] = idx.get(p)
    if t == 'lLN2F_b':
        res['lLN2F_b'][p] = f
    else:
        res['otras_LN'][p] = f


def resumen(ds):
    out = {}
    for g in GR + ['total']:
        pq = [d[g]['pct_quitado'] for d in ds if d[g]['pct_quitado'] is not None and d[g]['sinapsis_total'] >= 20]
        tot1 = sum(d[g]['sinapsis_1_4'] for d in ds)
        tot = sum(d[g]['sinapsis_total'] for d in ds)
        out[g] = {'n_LN_con_20_o_mas': len(pq), 'pct_quitado_mediana': round(st.median(pq), 1) if pq else None,
                  'pct_quitado_p10_p90': [round(sorted(pq)[int(0.1 * (len(pq) - 1))], 1), round(sorted(pq)[int(0.9 * (len(pq) - 1))], 1)] if pq else None,
                  'pct_quitado_suma': round(100 * tot1 / tot, 1) if tot else None,
                  'sinapsis_mediana_por_LN': st.median([d[g]['sinapsis_total'] for d in ds])}
    return out


otras = list(res['otras_LN'].values())
res['resumen_otras_LN'] = resumen(otras)
res['resumen_lLN2F_a'] = resumen([d for d in otras if d['_tipo'] == 'lLN2F_a'])
res['resumen_LN_grandes'] = resumen([d for d in otras if d['total']['sinapsis_total'] >= 5000])
res['n_otras_LN'] = len(otras)
res['n_LN_grandes'] = sum(1 for d in otras if d['total']['sinapsis_total'] >= 5000)
# reparto de la entrada (fracción de sinapsis por clase) con y sin corte
for p, f in res['lLN2F_b'].items():
    T = f['total']['sinapsis_total']
    T5 = f['total']['sinapsis_ge5']
    f['_reparto_sin_corte_pct'] = {g: round(100 * f[g]['sinapsis_total'] / T, 1) for g in GR}
    f['_reparto_con_corte_pct'] = {g: round(100 * f[g]['sinapsis_ge5'] / T5, 1) for g in GR}
json.dump(res, open(os.path.join(EQ, 'banco/corte_ln2fb.json'), 'w'), ensure_ascii=False, indent=1)
for p, f in res['lLN2F_b'].items():
    print('lLN2F_b', f['_indice'], p, {g: (f[g]['parejas_1_4'], f[g]['parejas_ge5'], f[g]['sinapsis_1_4'], f[g]['sinapsis_ge5'], f[g]['pct_quitado']) for g in GR + ['total']})
    print('   reparto sin/con corte', f['_reparto_sin_corte_pct'], f['_reparto_con_corte_pct'])
for k in ('resumen_otras_LN', 'resumen_lLN2F_a', 'resumen_LN_grandes'):
    print(k, json.dumps(res[k], ensure_ascii=False))
print('n otras', res['n_otras_LN'], 'grandes', res['n_LN_grandes'])
