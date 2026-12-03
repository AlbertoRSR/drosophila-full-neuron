#!/usr/bin/env python3
"""banco/m2/x4_medir.py — mide A1–A3 (y A4 de partida) de los JSON de banco/m2/x4_ref.js. Ligero (servidor).
A1: tasa en reposo 0,5–2 s. A2: pico de la tasa con Hanning 150 ms en [0, 1 s] del olor (por célula y de la media del tipo).
A3: tasa Hanning a 0,3 s y 0,55 s del inicio del olor; media de la tasa Hanning desde 1,3 s hasta el fin del olor (2 s);
    cociente sostenido/pico (pico en [0, 1 s]). Con olor de 1 s: «sostenido» = 0,7–1,0 s (tramo que cabe; declarado)."""
import json, sys, math, statistics as st
def han_rate(ts, t):  # Hz; Hanning de 150 ms (semiancho 75 ms, área 75 ms), igual que red_candidato.js
    s = 0.0
    for x in ts:
        d = x - t
        if abs(d) < 75: s += 0.5 * (1 + math.cos(math.pi * d / 75))
    return s / 75 * 1000
def medir(ts, t0, OL):
    rel = [x - t0 for x in ts]
    rep = sum(1 for x in ts if 500 < x <= 2000) / 1.5
    curva = [han_rate(rel, t) for t in range(0, OL + 1)]
    pico = max(curva[:1001]); tpico = curva.index(pico)
    sa, sz = (1300, OL) if OL >= 2000 else (700, OL)
    sost = sum(curva[sa:sz + 1]) / (sz - sa + 1)
    return dict(reposo=rep, pico=pico, t_pico_ms=tpico, r300=curva[300], r550=curva[550], sost=sost, cociente=sost / pico if pico > 0 else float('nan'),
                n_olor_1s=sum(1 for x in rel if 0 <= x < 1000))
def cargar(f):
    d = json.load(open(f)); t0, OL = d['t_olor_ms'], d['olor_ms']
    cel = [dict(idx=c['idx'], tipo=c['tipo'].strip('"'), es7178=c['es7178'], **medir(c['ts'], t0, OL)) for c in d['full']]
    med = {}
    for tipo in ('lLN2F_a', 'lLN2F_b'):
        ts = [x for c in d['full'] if c['tipo'].strip('"') == tipo for x in c['ts']]; m = sum(1 for c in d['full'] if c['tipo'].strip('"') == tipo)
        r = medir(ts, t0, OL); med[tipo] = {k: (v / m if k in ('reposo', 'pico', 'r300', 'r550', 'sost', 'n_olor_1s') else v) for k, v in r.items()}
    return d, cel, med
if __name__ == '__main__':
    out = {}
    for f in sys.argv[1:]:
        d, cel, med = cargar(f)
        out[f] = dict(cand=d['cand'], semilla=d['semilla'], olor_ms=d['olor_ms'], celulas=cel, media_tipo=med, poblaciones=d['poblaciones'], sha_script=d['sha_script'], sha_motor=d['sha_motor'])
    print(json.dumps(out))
