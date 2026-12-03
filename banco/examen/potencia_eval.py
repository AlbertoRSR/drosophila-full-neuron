#!/usr/bin/env python3
# Evaluador de la potencia del examen (banco, 22/11/2026; regla reglas/20261122-125932-banco-potencia-examen.md). SOLO banco y director.
# Ligero (no simula). Uso: python3 -I banco/examen/potencia_eval.py escala   → escalas a igual ΔV por célula (de las rejillas sin ruido)
#                         python3 -I banco/examen/potencia_eval.py juzgar   → veredicto por bloque (escribe banco/examen/potencia_resultado.md)
import json, sys, glob, os
import numpy as np
E = '~/jarvis-hud/fly/fusion/ln/equipo'
X2 = json.load(open(E + '/banco/examen/X2.json')); R1 = json.load(open(E + '/banco/examen/R1.json'))
CEL = [f'V1_a{a}_p{p}' for a in (2, 3) for p in (40, 50, 60)]
niv = sorted(X2['niveles_mitad_escalon']['mV_sobre_base'])[:5]          # 5 barridos más bajos: −100…+100 pA
I_nom = np.array([-100, -50, 0, 50, 100.])
def escala(cel):
    g = json.load(open(f'{E}/banco/resultados/POTEX_{cel}_rejilla.json'))['rejilla']
    I = np.array([r['I'] for r in g]); dV = np.array([r['dV'] for r in g]); L = np.array(niv)
    mejor = None
    for s in np.linspace(0.01, 0.4, 3901):
        x = s * I_nom
        if x.min() < I.min() or x.max() > I.max(): continue
        m = np.interp(x, I, dV); c = (L - m).mean(); e = ((m + c - L) ** 2).sum()
        if mejor is None or e < mejor[1]: mejor = (s, e, c)
    return mejor
def pct(a, p):
    a = sorted(x for x in a if x is not None and not (isinstance(x, float) and np.isnan(x)))
    if not a: return float('nan')
    i = p * (len(a) - 1); f = int(np.floor(i)); return a[f] + (a[min(f + 1, len(a) - 1)] - a[f]) * (i - f)
def juzga(r, xs, m):
    v = [x for x in xs if x is not None]
    if len(v) < 0.5 * len(xs): return False
    return pct(xs, 0.05) - m - 1e-9 <= r <= pct(xs, 0.95) + m + 1e-9
def bloque(S, real, marg):
    ks = list(real)
    fallos = lambda R, SS: sum(1 for k in ks if R[k] is not None and juzga(R[k], [s[k] for s in SS], marg[k]) is False)
    fr = fallos(real, S); nul = [fallos(s, S[:i] + S[i + 1:]) for i, s in enumerate(S)]; p95 = pct(nul, 0.95)
    por = {k: dict(real=real[k], p5=pct([s[k] for s in S], .05), p50=pct([s[k] for s in S], .5), p95=pct([s[k] for s in S], .95), cumple=juzga(real[k], [s[k] for s in S], marg[k])) for k in ks}
    return fr, p95, fr <= p95 + 1e-9, por
if sys.argv[1] == 'escala':
    for c in CEL:
        s, e, off = escala(c); print(f'{c} ESCALA={s:.4f} (error² {e:.3f}, desplazamiento {off:.2f} mV)')
else:
    S = []
    for c in CEL:
        for r in json.load(open(f'{E}/banco/resultados/POTEX_{c}_medir.json'))['semillas']: r['_cel'] = c; S.append(r)
    # X2: intervalos del lector → centro ± media anchura
    tot = len(X2['disparos_todas_las_trazas']) + 1          # 11 columnas + el doble pico a ojo (ficha: 12 ± 1)
    lo_p, hi_p = (tot - 1) / 4, (tot + 1) / 3                # 3 o 4 barridos que disparan
    real_x2 = {'x2_primer': 6.5, 'x2_porBarrido': (lo_p + hi_p) / 2}; m_x2 = {'x2_primer': 0.5, 'x2_porBarrido': (hi_p - lo_p) / 2}
    a = R1['acf_mitad_19_38_57_95ms']; real_r1 = {'r1_sd': R1['reposo_mitad']['sd_mV'], 'r1_acf19': a[0], 'r1_acf38': a[1]}; ea = json.load(open(E + '/banco/examen/R1_error_acf.json'))['error_lectura']; esd = max(abs(R1['reposo_borde_inferior']['sd_mV'] - R1['reposo_mitad']['sd_mV']), abs(R1['reposo_borde_superior']['sd_mV'] - R1['reposo_mitad']['sd_mV']))
    m_r1 = {'r1_sd': esd, 'r1_acf19': ea[0], 'r1_acf38': ea[1]}   # márgenes = error de lectura MEDIDO (máx |borde − mitad|; rev. 34 corr. 7)
    out = ['# Potencia del examen con el motor de la fase 1 — RESULTADO CON CIFRAS (SOLO banco y director)', '',
           f'Regla: reglas/20261122-125932-banco-potencia-examen.md. Muestras: {len(S)} (6 células × semillas).', '']
    for nom, real, marg in (('X2', real_x2, m_x2), ('R1', real_r1, m_r1)):
        fr, p95, ok, por = bloque(S, real, marg)
        out.append(f'## {nom}: fallos de la real {fr} / p95 nulo {p95:.2f} → {"APRUEBA → NO tiene potencia" if ok else "SUSPENDE → tiene potencia"}')
        for k, d in por.items(): out.append(f'- {k}: real {d["real"]:.3f} (margen {marg[k]:.3f}) · modelo p5 {d["p5"]:.3f} · p50 {d["p50"]:.3f} · p95 {d["p95"]:.3f} · {"✔" if d["cumple"] else "✘"}')
        out.append('')
    out.append('## Información');
    for k in ('x2_total', 'r1_acf57', 'r1_acf95', 'r1_media', 'r1_dispReposo', 'r1_3C_sd', 'r1_3C_acf19', 'r1_3C_acf38'):
        xs = [s[k] for s in S]; out.append(f'- {k}: p5 {pct(xs,.05):.3f} · p50 {pct(xs,.5):.3f} · p95 {pct(xs,.95):.3f}')
    for c in CEL:
        ss = [s for s in S if s['_cel'] == c]; out.append(f'- {c}: cuentas por barrido (semilla 1) {ss[0]["x2_cuenta"]}; primer barrido que dispara (mediana) {pct([s["x2_primer"] for s in ss], .5)}')
    open(E + '/banco/examen/potencia_resultado.md', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
