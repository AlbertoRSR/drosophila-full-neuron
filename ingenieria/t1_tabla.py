# ingenieria/t1_tabla.py — tabla de la tanda 1 a partir de banco/resultados/t1red_*.json (ingeniero, 26/11/2026). Solo lee.
import json, glob, sys, math
def hann(x, a, z, w=75):
    best = 0
    for t in range(a, z):
        s = n = 0.0
        for d in range(-w + 1, w):
            if 0 <= t + d < len(x): c = 0.5 * (1 + math.cos(math.pi * d / w)); s += c * x[t + d]; n += c
        best = max(best, s / n)
    return best
filas = []
for f in sorted(glob.glob('banco/resultados/t1red_*.json')):
    d = json.load(open(f)); A = d['amperimetro'][str(d['k7178'])]; F = d['full']
    m = lambda t, c: sum(x[c] for x in F if x['tipo'] == t) / max(1, sum(1 for x in F if x['tipo'] == t))
    k = [x for x in F if x['es7178']][0]; I = d['I7178_1ms']
    Ir = sum(I[500:2000]) / 1500; Io = sum(I[2000:2500]) / 500; Io2 = sum(I[2500:3000]) / 500; Ipk = hann(I, 2000, 2300)
    filas.append(dict(etiq=d['etiq'], s=d['semilla'], f7178=(round(k['reposo_Hz'], 1), round(k['olor_pico_Hz'])), b=(round(m('lLN2F_b', 'reposo_Hz'), 1), round(m('lLN2F_b', 'olor_pico_Hz'))),
        a=(round(m('lLN2F_a', 'reposo_Hz'), 1), round(m('lLN2F_a', 'olor_pico_Hz'))), Isin=(round(Ir, 1), round(Ipk, 1), round(Io, 1), round(Io2, 1)), inh=round(A['reposo']['inh'], 1),
        exc=(round(A['reposo']['exc_medida'], 1), round(A['olor_0_500']['exc_medida'], 1)), propia=round(A['reposo']['propia'], 1), V=round(d['V7178_red']['reposo'], 1),
        Vlibre=round(d['reproduccion_7178'].get('sin_disparo', {}).get('V_reposo', float('nan')), 1), rep=d['reproduccion_7178'].get('tal_cual', {}).get('reposo_Hz'),
        PN=(round(d['poblaciones']['PN']['reposo_Hz'], 2), round(d['poblaciones']['PN']['olor_Hz'], 1)), LN=(round(d['poblaciones']['LN_no_Full']['reposo_Hz'], 2), round(d['poblaciones']['LN_no_Full']['olor_Hz'], 1)),
        PNuni=(round(d['a4']['PN_uni_media'], 2), d['a4']['PN_uni_casi_mudas'], d['a4']['PN_uni_mas19'])))
for r in filas: print(json.dumps(r, ensure_ascii=False))
