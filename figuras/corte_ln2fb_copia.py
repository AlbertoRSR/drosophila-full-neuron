#!/usr/bin/env python3
"""Entradas a las 4 lLN2F_b en el conectoma de la COPIA (FAFB de ~/jarvis-hud/fly/conectoma.bin.gz, el que lee
fusion/escribir.py antes del corte ≥ 5), leído en flujo (poca memoria). Cuenta por clase del emisor (neuronas_fusion.csv.gz)
las parejas y sinapsis con y sin el corte. Uso: python3 -I figuras/corte_ln2fb_copia.py <equipo> → banco/corte_ln2fb_copia.json"""
import collections, csv, gzip, json, os, struct, sys, zlib
import numpy as np
EQ = os.path.abspath(sys.argv[1]); F = os.path.expanduser('~/jarvis-hud/fly/conectoma.bin.gz')
NF = os.path.join(EQ, 'motor2/datos_red/neuronas_fusion.csv.gz')
OBJ = {7178: '720575940609282825', 58146: '720575940623000858', 110077: '720575940632795532', 115447: '720575940634545890'}
FW = os.path.expanduser('~/jarvis-hud/fly/codex/fafb-v783/classification-fafb-v783.csv.gz')
fwc = {r['root_id']: r['class'] for r in csv.DictReader(gzip.open(FW, 'rt'))}
tipo, clase, signo = {}, {}, {}
for r in csv.DictReader(gzip.open(NF, 'rt')):
    i = int(r['indice']); tipo[i] = r['tipo']; signo[i] = r['signo']
    clase[i] = fwc.get(r['root_id_fafb'], r['clase']) if r['root_id_fafb'] else r['clase']
ALLN = {int(r['indice']) for r in csv.DictReader(gzip.open(NF, 'rt')) if r['root_id_fafb'] and fwc.get(r['root_id_fafb']) == 'ALLN'}
del fwc
d = zlib.decompressobj(47); buf = b''; fh = open(F, 'rb')
def leer(n):
    global buf
    while len(buf) < n:
        c = fh.read(1 << 20)
        if not c:
            buf += d.flush(); break
        buf += d.decompress(c)
    out, buf = buf[:n], buf[n:]; return out
h = np.frombuffer(leer(12), np.uint32); FN, FE = int(h[1]), int(h[2])
frp = np.frombuffer(leer((FN + 1) * 4), np.uint32).astype(np.int64)
print('cabecera', h.tolist(), 'FN', FN, 'FE', FE, flush=True)
obj = np.array(sorted(ALLN | set(OBJ)), np.uint32); hits = []; base = 0; CH = 2_000_000
while base < FE:
    n = min(CH, FE - base); q = np.frombuffer(leer(n * 4), np.uint32)
    k = np.flatnonzero(np.isin(q, obj)); hits += [(base + int(j), int(q[j])) for j in k]; base += n
hits.sort(); w = {}; base = 0; hi = 0
while base < FE:
    n = min(CH, FE - base); ww = np.frombuffer(leer(n * 2), np.int16)
    while hi < len(hits) and hits[hi][0] < base + n:
        w[hits[hi][0]] = abs(int(ww[hits[hi][0] - base])); hi += 1
    base += n
pre_de = np.searchsorted(frp, [e for e, _ in hits], side='right') - 1
def grupo(i):
    c = clase.get(i, '')
    if c == 'olfactory': return 'ORN'
    if c == 'ALPN': return 'PN'
    if c == 'ALLN': return 'LN exc' if signo.get(i) == '1' else 'LN inh'
    return 'otras'
res = {}
for (e, post), pre in zip(hits, pre_de):
    if pre == post: continue
    g = grupo(int(pre)); n = w[e]
    r = res.setdefault(post, collections.defaultdict(lambda: [0, 0, 0, 0]))[g]
    k = 0 if n < 5 else 1; r[k] += 1; r[2 + k] += n
out = {str(p): {g: dict(zip(['parejas_1_4', 'parejas_ge5', 'sinapsis_1_4', 'sinapsis_ge5'], v)) for g, v in gs.items()} for p, gs in res.items() if p in OBJ}
import statistics as st
otras = {p: gs for p, gs in res.items() if p not in OBJ}
def pct(v): t = v[2] + v[3]; return 100 * v[2] / t if t else None
resumen = {}
for g in ['ORN', 'PN', 'LN exc', 'LN inh', 'otras']:
    xs = [pct(gs[g]) for gs in otras.values() if g in gs and gs[g][2] + gs[g][3] >= 20]
    s1 = sum(gs[g][2] for gs in otras.values() if g in gs); s5 = sum(gs[g][3] for gs in otras.values() if g in gs)
    resumen[g] = {'n_LN': len(xs), 'pct_quitado_mediana': round(st.median(xs), 1) if xs else None, 'pct_quitado_suma': round(100 * s1 / (s1 + s5), 1) if s1 + s5 else None}
tot1 = [sum(v[2] for v in gs.values()) for gs in otras.values()]; tot5 = [sum(v[3] for v in gs.values()) for gs in otras.values()]
resumen['total'] = {'n_LN': len(otras), 'pct_quitado_mediana': round(st.median([100 * a / (a + b) for a, b in zip(tot1, tot5) if a + b >= 20]), 1), 'pct_quitado_suma': round(100 * sum(tot1) / (sum(tot1) + sum(tot5)), 1)}
print('resumen otras LN (copia)', resumen)
json.dump({'resumen_otras_LN': resumen, 'fuente': F, 'cabecera': h.tolist(), 'por_LN2F_b': out, 'clases_vistas': sorted({clase.get(int(p), '') for p in pre_de})},
          open(os.path.join(EQ, 'banco/corte_ln2fb_copia.json'), 'w'), ensure_ascii=False, indent=1)
for p, gs in out.items(): print(p, gs)
print('clases', sorted(collections.Counter(clase.get(int(p), '') for p in pre_de).items(), key=lambda x: -x[1])[:12])
