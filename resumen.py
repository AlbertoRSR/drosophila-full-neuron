#!/usr/bin/env python3
# Resumen corto del Equipo Full para Jarvis (voz o Telegram): qué hace cada uno, dudas abiertas, puntuación y lo último del diario.
import json, os
E = os.path.dirname(os.path.abspath(__file__))
try: d = json.load(open(E + '/.sync/estado.json'))
except Exception as e: print('Sin datos del laboratorio:', e); raise SystemExit
N = {'director': 'Director', 'investigador': 'Investigador', 'tecnico': 'Técnico', 'banco': 'Banco de pruebas', 'revisor': 'Revisor', 'lector': 'Lector de figuras', 'ingeniero': 'Ingeniero', 'biologo': 'Biólogo', 'matematico': 'Matemático', 'bibliotecario': 'Bibliotecario'}
print('ACTUALIZADO:', d.get('actualizado', '?'))
print('\nPUESTOS:')
for k, n in N.items():
    p = d.get('puestos', {}).get(k, {})
    print(f"- {n}: {p.get('estado', 'fuera')} · {p.get('tarea', '')}" + (f" · último: {p['ultimo']}" if p.get('ultimo') else ''))
ab = [x for x in d.get('dudas', []) if x.get('estado') == 'abierta']
print('\nDUDAS ABIERTAS PARA ALBERTO:', len(ab))
for x in ab: print(f"- {x['id']} ({N.get(x['rol'], x['rol'])}): {x['titulo']}")
if d.get('puntuacion'):
    print('\nPUNTUACIÓN (nombre · real · ✔/✘ · modelo):')
    for r in d['puntuacion']: print('- ' + ' · '.join(str(c) for c in r))
print('\nÚLTIMO DEL DIARIO:')
for x in d.get('diario', [])[-8:]: print(f"- {x['hora']} {N.get(x['rol'], x['rol'])}: {x['texto'][:200]}")
