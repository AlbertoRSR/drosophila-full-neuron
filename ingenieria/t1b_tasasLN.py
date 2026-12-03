# ingenieria/t1b_tasasLN.py — tanda 1b (iii): tasa de reposo de cada LN frente a su nº de sinapsis de ORN (solo lee banco/resultados/t1red_tasas*.json).
import json, glob, gzip, csv, io, sys
tx = {}
with gzip.open('motor2/datos_red/neuronas_fusion.csv.gz', 'rt') as f:
    for r in csv.DictReader(f): tx[int(r['indice'])] = r['transmisor']
def rank(a):
    o = sorted(range(len(a)), key=lambda i: a[i]); r = [0]*len(a); i = 0
    while i < len(a):
        j = i
        while j+1 < len(a) and a[o[j+1]] == a[o[i]]: j += 1
        for k in range(i, j+1): r[o[k]] = (i+j)/2
        i = j+1
    return r
def spear(x, y):
    rx, ry = rank(x), rank(y); n = len(x); mx = sum(rx)/n; my = sum(ry)/n
    c = sum((a-mx)*(b-my) for a, b in zip(rx, ry)); return c/((sum((a-mx)**2 for a in rx)*sum((b-my)**2 for b in ry))**0.5)
for f in sorted(glob.glob('banco/resultados/t1red_tasas*_s*.json')):
    d = json.load(open(f)); L = d['tasas_LN']['filas']
    print('==', d['etiq'], 'n LN', len(L))
    for grupo, filt in [('todas', lambda r: True), ('GABA', lambda r: tx[r[1]] == 'gaba'), ('ACh', lambda r: tx[r[1]] == 'acetylcholine'), ('Glu', lambda r: tx[r[1]] == 'glutamate')]:
        S = [r for r in L if filt(r)]
        if len(S) < 5: continue
        print(f'  {grupo:6s} n={len(S):3d} Spearman(sin_ORN, reposo) = {spear([r[2] for r in S], [r[3] for r in S]):.2f} · media {sum(r[3] for r in S)/len(S):.1f} Hz')
    for lo, hi in [(0, 1), (1, 100), (100, 300), (300, 1000), (1000, 3000), (3000, 1e9)]:
        S = [r for r in L if lo <= r[2] < hi and not r[0].startswith('lLN2F')]
        if S: S2 = sorted(r[3] for r in S); print(f'  sin_ORN {lo:>5}–{hi:<6.0f}: n={len(S):3d} media {sum(S2)/len(S2):5.1f} mediana {S2[len(S2)//2]:5.1f} p90 {S2[int(.9*len(S2))]:5.1f} Hz (sin Full)')
    top = sorted(L, key=lambda r: -r[2])[:16]
    print('  más ORN:', '; '.join(f'{r[0]}({r[1]}) {int(r[2])} sin → {r[3]} Hz [{tx[r[1]][:4]}] R {int(r[5])} propia {r[6]}' for r in top))
