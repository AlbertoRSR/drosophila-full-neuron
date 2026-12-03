#!/usr/bin/env python3
"""banco/m3/c_salman_semillas.py — bloque C de la Fase 3 POR SEMILLA (M3-13). Matemático, 28/11/2026. No simula.

Lee UNA corrida de Salman con ruido de base (banco/m2/v6_banco.js PROTO=salman HOLD=-60 SALMAN_SD_BASE_MV=0.17 SEMILLAS=5 SEMILLA0=101
TIPO=comprobar), la parte por semilla y puntúa cada semilla con banco/f3/puntuacion_salman.py (el MISMO código de medida que las 7 Full).
Escribe {tipo: 'salman_por_semilla', entrada, semillas: [{semilla, medidas: {R_MOhm, tau_lenta_ms, FI_total_0a350}, informa: {...}}]},
que lee banco/m3/elegir.js (bloque C; los valores reales y sus σ los calcula elegir.js con banco/salman_7full.json).
Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I banco/m3/c_salman_semillas.py <salman_…_comprobar_….json> <salida.json>
"""
import json, os, subprocess, sys, tempfile
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ent, sal = sys.argv[1], sys.argv[2]
M = json.load(open(ent))
sems = sorted({b['semilla'] for b in M['barridos']})
out = {'tipo': 'salman_por_semilla', 'entrada': os.path.abspath(ent), 'orden': ' '.join(['c_salman_semillas.py'] + sys.argv[1:]), 'semillas': []}
with tempfile.TemporaryDirectory() as tmp:
    for s in sems:
        f = os.path.join(tmp, f'm_{s}.json'); g = os.path.join(tmp, f'p_{s}.json')
        json.dump({**M, 'barridos': [b for b in M['barridos'] if b['semilla'] == s]}, open(f, 'w'))
        subprocess.run([sys.executable, '-I', os.path.join(EQ, 'banco', 'f3', 'puntuacion_salman.py'), f, '--json', g], check=True, stdout=subprocess.DEVNULL)
        P = json.load(open(g)); R = P['resumen_modelo']; fi = P['filas']['FI']['modelo']
        out['semillas'].append({'semilla': s, 'medidas': {'R_MOhm': R['R_MOhm'], 'tau_lenta_ms': R.get('tau2_lenta_ms_mediana'),
                                'FI_total_0a350': sum(v for d, v in fi.items() if 0 <= float(d) <= 350)},
                                'informa': {'umbral': P['filas'].get('umbral'), 'altura': P['filas'].get('altura'), 'V_base_sd_modelo': P['informa'].get('V_base_sd_modelo')}})
json.dump(out, open(sal, 'w'), ensure_ascii=False, indent=1)
print(f'{len(sems)} semillas ({",".join(map(str, sems))}) → {sal}')
