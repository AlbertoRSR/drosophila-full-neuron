#!/usr/bin/env python3
"""Imprime las tablas de informes/m3-investigador-salman-pasivo.md desde banco/salman_pasivo.json.
Uso: python3 -I figuras/m3_salman_pasivo_tabla.py <dir_equipo>"""
import json
import os
import sys

EQ = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
d = json.load(open(os.path.join(EQ, 'banco/salman_pasivo.json')))
hoja = [c for c in d['celulas'] if c['conjunto'] == 'hoja7']


def f(x, n=1):
    if x is None:
        return '—'
    return f'{x:.{n}f}'.replace('.', ',').replace('-', '−')


def md(s, n=1, k=1.0):
    if not s:
        return '—'
    return f"{f(s['media'] * k, n)} ± {f(s['de'] * k, n)}" if s.get('de') is not None else f(s['media'] * k, n)


def mp(s, n=1):
    if not s:
        return '—'
    return f"{f(s['mediana'], n)} [{f(s['p10'], n)}–{f(s['p90'], n)}]"


print('### Tabla A · traza media de cada célula (ΔV/ΔI) ± DE de bootstrap (B = 20)\n')
print('| Célula | n escalones | R (MΩ) | τ 1 exp (ms) | R² 1 / 2 exp | τ rápida (ms) | τ lenta (ms) | % rápida | ΔAIC 1−2 | bajada τ rápida / lenta (ms), % rápida | subida 200 ms: τ rápida / lenta |')
print('|---|---|---|---|---|---|---|---|---|---|---|')
for c in hoja:
    t, tb, bs = c['traza_media_subida'], c['traza_media_bajada'], c.get('traza_media_bootstrap', {})
    c2 = c.get('traza_media_subida_200ms')

    def pb(v, key, n=1, k=1.0):
        e = bs.get(key)
        return f"{f(v * k, n)} ± {f(e['de'] * k, n)}" if e and e.get('de') is not None else f(v * k, n)
    print(f"| {c['id']} | {c['traza_media_n']} | {pb(c['traza_media_R_estacionaria_MOhm'], 'R')} | {pb(t['una']['tau_ms'], 'sub_tau_una')} | "
          f"{f(t['una']['R2'], 3)} / {f(t['dos']['R2'], 3)} | {pb(t['dos']['tau_rapida_ms'], 'sub_tau_rap', 2)} | {pb(t['dos']['tau_lenta_ms'], 'sub_tau_len')} | "
          f"{pb(t['dos']['frac_rapida'], 'sub_frac', 0, 100)} | {f(t['dAIC_1menos2'], 0)} | "
          f"{pb(tb['dos']['tau_rapida_ms'], 'baj_tau_rap', 2)} / {pb(tb['dos']['tau_lenta_ms'], 'baj_tau_len')}, {pb(tb['dos']['frac_rapida'], 'baj_frac', 0, 100)} | "
          f"{f(c2['dos']['tau_rapida_ms'], 2) if c2 else '—'} / {f(c2['dos']['tau_lenta_ms']) if c2 else '—'} |")
print('\n### Tabla B · reposo, R escalón a escalón, mantenimiento e inversión\n')
print('| Célula | V base (mV) media ± DE | V base −13 (LJP ⚪) | I mant. (pA) | reposo a 0 pA si llegaban (mV, corregido) | R neg. (MΩ) media ± DE | R pos. +20…+100 (MΩ) | E_x (mV) ± ET, r, n |')
print('|---|---|---|---|---|---|---|---|')
for c in hoja:
    inv = c.get('inversion_Vbase_frente_R') or {}
    print(f"| {c['id']} | {md(c['V_base_mV'])} | {f(c['V_base_corregida_LJP_mV']['media'])} | {', '.join(f(x, 0) for x in c['I_mant_protocolo_pA'])} | "
          f"{f(c['reposo_a_0pA_si_llegaban_mV'])} | {md(c['R_MOhm'])} | {md(c.get('R_pos_MOhm'))} | "
          f"{f(inv.get('Ex_ordenada_mV'))} ± {f(inv.get('Ex_et_mV'))}, r {f(inv.get('r'), 2)}, n {inv.get('n', '—')} |")
print('\n### Tabla C · escalón a escalón: mediana [p10–p90]\n')
print('| Célula | τ 1 exp | R² 1 exp | τ rápida | τ lenta | % rápida | ΔAIC 1−2 (mediana) | escalones con ΔAIC > 10 | amplitudes de signo opuesto |')
print('|---|---|---|---|---|---|---|---|---|')
for c in hoja:
    s = c['subida']
    fr = s['frac_rapida']
    print(f"| {c['id']} | {mp(s['tau_una_ms'])} | {mp(s['R2_una'], 2)} | {mp(s['tau_rapida_ms'], 2)} | {mp(s['tau_lenta_ms'])} | "
          f"{f(100 * fr['mediana'], 0)} [{f(100 * fr['p10'], 0)}–{f(100 * fr['p90'], 0)}] | {f(s['dAIC_1menos2']['mediana'], 0)} | "
          f"{f(100 * s['frac_escalones_dAIC_mayor_10'], 0)} % | {f(100 * (1 - s['frac_misma_senal']), 0)} % |")
print('\n### Entre células (7 de la hoja)\n')
for k, v in d['entre_celulas_7_hoja'].items():
    print('-', k, v)
print('\n### Sensibilidad: las 9 de fuera de la hoja (traza media)\n')
print('| Célula | n | V base | R (MΩ) | τ rápida / lenta (ms) | % rápida |')
print('|---|---|---|---|---|---|')
for c in d['celulas']:
    if c['conjunto'] == 'hoja7' or not c['n_neg']:
        continue
    t = c['traza_media_subida']['dos']
    print(f"| {c['id']} | {c['n_neg']} | {md(c['V_base_mV'])} | {f(c['traza_media_R_estacionaria_MOhm'])} | {f(t['tau_rapida_ms'], 2)} / {f(t['tau_lenta_ms'])} | {f(100 * t['frac_rapida'], 0)} |")
