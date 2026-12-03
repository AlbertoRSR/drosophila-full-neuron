#!/usr/bin/env python3
# Examen sellado (X2 y R1) de los 2 candidatos finales (banco, 26/11/2026; regla reglas/20261126-195433-banco-X4-examen-candidatos.md; §5.5 final). SOLO banco y director.
# Uso: python3 -I banco/examen/ex_eval.py escala   → escala a igual ΔV por candidato y escalón (rejillas sin ruido)
#      python3 -I banco/examen/ex_eval.py juzgar   → veredicto por bloque y candidato (escribe banco/examen/examen_candidatos.md)
import json, sys, os
E = '~/jarvis-hud/fly/fusion/ln/equipo'
X2 = json.load(open(E + '/banco/examen/X2.json')); R1 = json.load(open(E + '/banco/examen/R1.json')); EA = json.load(open(E + '/banco/examen/R1_error_acf.json'))['error_lectura']
niv = sorted(X2['niveles_mitad_escalon']['mV_sobre_base'])[:5]; Inom = [-100, -50, 0, 50, 100.]
def interp(x, xs, ys):
    for k in range(len(xs) - 1):
        if xs[k] <= x <= xs[k + 1]: w = (x - xs[k]) / (xs[k + 1] - xs[k]); return ys[k] * (1 - w) + ys[k + 1] * w
    return None
def escala(f):
    g = json.load(open(f))['rejilla']; I = [r['I'] for r in g]; dV = [r['dV'] for r in g]; mejor = None
    for j in range(1, 4001):
        s = j * 0.0001; m = [interp(s * x, I, dV) for x in Inom]
        if None in m: continue
        c = sum(niv[k] - m[k] for k in range(5)) / 5; e = sum((m[k] + c - niv[k]) ** 2 for k in range(5))
        if mejor is None or e < mejor[1]: mejor = (s, e, c)
    return mejor
def pct(a, p):
    a = sorted(x for x in a if x is not None)
    if not a: return float('nan')
    i = p * (len(a) - 1); f = int(i); return a[f] + (a[min(f + 1, len(a) - 1)] - a[f]) * (i - f)
def juzga(r, xs, m):
    v = [x for x in xs if x is not None]
    if len(v) < 0.5 * len(xs): return False
    return pct(xs, .05) - m - 1e-9 <= r <= pct(xs, .95) + m + 1e-9
def bloque(S, real, marg):
    fal = lambda R, SS: sum(1 for k in real if R[k] is not None and not juzga(R[k], [s[k] for s in SS], marg[k]))
    fr = fal(real, S); nul = [fal(s, S[:i] + S[i + 1:]) for i, s in enumerate(S)]; p95 = pct(nul, .95)
    return fr, p95, fr <= p95 + 1e-9, {k: (real[k], pct([s[k] for s in S], .05), pct([s[k] for s in S], .5), pct([s[k] for s in S], .95), juzga(real[k], [s[k] for s in S], marg[k])) for k in real}
R = E + '/banco/resultados/'
if sys.argv[1] == 'escala':
    for c in ('f1', 'm3'):
        for p in (40, 50, 60):
            f = R + f'EXC_{c}_p{p}_rejilla.json'
            if os.path.exists(f): s, e, off = escala(f); print(f'{c} {p} ESCALA={s:.4f} (error² {e:.3f})')
else:
    tot = len(X2['disparos_todas_las_trazas']) + 1; lo, hi = (tot - 1) / 4, (tot + 1) / 3
    rx = {'x2_primer': 6.5, 'x2_porBarrido': (lo + hi) / 2}; mx = {'x2_primer': .5, 'x2_porBarrido': (hi - lo) / 2}
    a = R1['acf_mitad_19_38_57_95ms']; rr = {'r1_sd': R1['reposo_mitad']['sd_mV'], 'r1_acf19': a[0], 'r1_acf38': a[1]}
    esd = max(abs(R1['reposo_borde_inferior']['sd_mV'] - R1['reposo_mitad']['sd_mV']), abs(R1['reposo_borde_superior']['sd_mV'] - R1['reposo_mitad']['sd_mV'])); mr = {'r1_sd': esd, 'r1_acf19': EA[0], 'r1_acf38': EA[1]}
    out = ['# Examen sellado de los 2 candidatos finales — CON CIFRAS (SOLO banco y director)', '', 'Regla: reglas/20261126-195433-banco-X4-examen-candidatos.md; §5.5 final. Mezcla: 40/50/60 pA × D6 1,71/1,87, 30 semillas cada una.', '']
    for c in ('f1', 'm3'):
        S = []
        for p in (40, 50, 60):
            for d in ('1.71', '1.87'):
                f = R + f'EXC_{c}_p{p}_d{d}.json'
                if os.path.exists(f): S += json.load(open(f))['semillas']
        out.append(f'## {c}: {len(S)} semillas')
        if not S: out.append('sin corridas'); continue
        for nom, real, marg in (('X2', rx, mx), ('R1', rr, mr)):
            fr, p95, ok, por = bloque(S, real, marg)
            out.append(f'- {nom}: fallos de la real {fr} / p95 nulo {p95:.2f} → {"APRUEBA" if ok else "SUSPENDE"}')
            for k, (r_, a5, a50, a95, j) in por.items(): out.append(f'    - {k}: real {r_:.3f} · modelo p5 {a5:.3f} p50 {a50:.3f} p95 {a95:.3f} {"✔" if j else "✘"}')
        out.append(f'- información: disparos en reposo (ventana R1) mediana {pct([s["r1_dispReposo"] for s in S], .5)}')
        out.append('')
    open(E + '/banco/examen/examen_candidatos.md', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
