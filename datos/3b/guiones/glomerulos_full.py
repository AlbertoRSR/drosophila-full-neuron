"""¿Qué glomérulos inerva cada Full (lLN2F_b)? ¿Quedan fuera VL1 y DL4?  (pedido del biólogo, 04/12/2026; sin simular)
No hay anotación de glomérulo por sinapsis en los datos de la red (neuronas_fusion.csv.gz no la trae; descargas/geometria/
sinapsis_7178.csv solo dice «AL_R»). Se usa la anotación de TIPO de las parejas: cada ORN y cada PN uniglomerular lleva su
glomérulo en el nombre del tipo (ORN_VL1, VL1_vPN, DL4_adPN…). Una Full «inerva» un glomérulo si tiene sinapsis con los ORN o
los PN de ese glomérulo (en cualquier sentido). Es una medida INDIRECTA (por parejas), no la posición de las ramas.
Fuentes (solo lectura):
  * conectoma de la fusión: ~/jarvis-hud/fly/fusion/salida/conectoma-fusion-todas.bin.gz (todas las sinapsis; CSR: cabecera 3 u32
    [?, N, M], RP N+1 u32 por presináptica, PO M u32 postsinápticas, W M i16 = nº de sinapsis con el signo de la presináptica),
    el mismo formato que lee motor2/datos_red/extraer_sin_corte.js;
  * tipos: motor2/datos_red/neuronas_fusion.csv.gz (indice, tipo, clase).
Reglas: glomérulo de un tipo = lo que va antes de «_» en los PN (VL1_vPN → VL1; «VP4+VL1_l2PN» = multiglomerular, aparte) y lo que
va después de «ORN_» en los ORN. Se cuentan sinapsis (|W|) por glomérulo y sentido, y se dan también los umbrales ≥ 1 y ≥ 5 sinapsis.
Uso: ~/jarvis-hud/fly/atlas/venv/bin/python -I glomerulos_full.py   Salida: ../ajuste/glomerulos_full.json
Documentalista, misión 3 bis."""
import csv, gzip, io, json, os, re, hashlib
import numpy as np
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
CON = os.path.expanduser('~/jarvis-hud/fly/fusion/salida/conectoma-fusion-todas.bin.gz')
raw = gzip.open(CON, 'rb').read()
h = np.frombuffer(raw, np.uint32, 3, 0); N, M = int(h[1]), int(h[2])
RP = np.frombuffer(raw, np.uint32, N + 1, 12).astype(np.int64)
PO = np.frombuffer(raw, np.uint32, M, 12 + 4 * (N + 1))
W = np.frombuffer(raw, np.int16, M, 12 + 4 * (N + 1) + 4 * M).astype(np.int64)
assert RP[-1] == M
tipo, clase, lado = {}, {}, {}
for r in csv.DictReader(gzip.open(os.path.join(EQ, 'motor2/datos_red/neuronas_fusion.csv.gz'), 'rt')):
    i = int(r['indice']); tipo[i] = r['tipo']; clase[i] = r['clase']; lado[i] = r['lado']
fulls = sorted(i for i, t in tipo.items() if t == 'lLN2F_b')
def glom(t):
    if t.startswith('ORN_'): return ('ORN', t[4:])
    m = re.match(r'^([A-Z0-9a-z+]+)_.*PN$', t)
    if m: return ('PN', m.group(1))
    return None
# todos los glomérulos que existen en la anotación (ORN)
todos = sorted({glom(t)[1] for t in tipo.values() if glom(t) and '+' not in glom(t)[1]})   # glomérulos con ORN o PN uniglomerular en la anotación
con_orn = sorted({glom(t)[1] for t in tipo.values() if t.startswith('ORN_')})
pre_de = np.searchsorted(RP, np.arange(M), side='right') - 1 if False else None
out = {'fuente': 'conectoma-fusion-todas.bin.gz (sha256 %s…) + neuronas_fusion.csv.gz' % hashlib.sha256(raw[:1 << 20]).hexdigest()[:12],
       'guion': 'datos/3b/guiones/glomerulos_full.py', 'marca': '🟢 medido en el conectoma (FAFB), INDIRECTO: glomérulo por el tipo de la pareja',
       'glomerulos_en_la_anotacion': len(todos), 'glomerulos_con_ORN': len(con_orn), 'lista_glomerulos': todos, 'celulas': {}}
for f in fulls:
    entra = {}; sale = {}
    # salida: f presináptica → fila f
    a, b = RP[f], RP[f + 1]
    for j, w in zip(PO[a:b], W[a:b]):
        g = glom(tipo.get(int(j), ''))
        if g: sale.setdefault(g[1], [0, 0]); sale[g[1]][0 if g[0] == 'ORN' else 1] += abs(int(w))
    # entrada: aristas con post == f
    idx = np.nonzero(PO == f)[0]
    pres = np.searchsorted(RP, idx, side='right') - 1
    for p, w in zip(pres, W[idx]):
        g = glom(tipo.get(int(p), ''))
        if g: entra.setdefault(g[1], [0, 0]); entra[g[1]][0 if g[0] == 'ORN' else 1] += abs(int(w))
    tot = {}
    for d_ in (entra, sale):
        for g, (o, pn) in d_.items(): tot[g] = tot.get(g, 0) + o + pn
    gl1 = sorted(g for g, v in tot.items() if v >= 1 and '+' not in g); gl5 = sorted(g for g, v in tot.items() if v >= 5 and '+' not in g)
    out['celulas'][str(f)] = {
        'lado': lado[f], 'n_glomerulos_ge1': len(gl1), 'n_glomerulos_ge5': len(gl5),
        'sin_contacto_ge1': sorted(set(todos) - set(gl1)), 'sin_contacto_ge5': sorted(set(todos) - set(gl5)),
        'VL1': {'entrada_ORN_PN': entra.get('VL1', [0, 0]), 'salida_ORN_PN': sale.get('VL1', [0, 0]), 'total': tot.get('VL1', 0)},
        'DL4': {'entrada_ORN_PN': entra.get('DL4', [0, 0]), 'salida_ORN_PN': sale.get('DL4', [0, 0]), 'total': tot.get('DL4', 0)},
        'sinapsis_por_glomerulo': {g: {'entrada_ORN_PN': entra.get(g, [0, 0]), 'salida_ORN_PN': sale.get(g, [0, 0])} for g in sorted(tot)}}
    # referencia: el reparto de las sinapsis con ORN/PN por glomérulo (para ver si VL1/DL4 son bajos frente a la mediana)
    v = sorted(tot.get(g, 0) for g in todos)
    out['celulas'][str(f)]['mediana_sinapsis_por_glomerulo'] = v[len(v) // 2]
    for g in ('VL1', 'DL4'):
        out['celulas'][str(f)][g]['fraccion_de_la_mediana'] = round(tot.get(g, 0) / v[len(v) // 2], 3)
        out['celulas'][str(f)][g]['puesto_de_menos_a_mas'] = sum(1 for x in v if x < tot.get(g, 0)) + 1
out['criterio_inerva'] = 'PENDIENTE del matemático (M3B-13): umbral de sinapsis para «inerva / no inerva». Aquí solo hay recuentos; no se concluye.'
out['nota'] = ('Se dan los recuentos y, como referencia, los umbrales ≥ 1 y ≥ 5 sinapsis, la mediana por glomérulo y el puesto de VL1 y DL4. '
               'La posición real de las ramas en cada glomérulo (volumen de neuropilo) no está en los datos de la red: no comprobable por geometría.')
json.dump(out, open(os.path.join(EQ, 'datos/3b/ajuste/glomerulos_full.json'), 'w'), ensure_ascii=False, indent=1)
for f, c in out['celulas'].items():
    print(f, c['lado'], 'glom≥1', c['n_glomerulos_ge1'], '≥5', c['n_glomerulos_ge5'], 'de', len(todos), 'ORN', len(con_orn), 'VL1', c['VL1'], 'DL4', c['DL4'], 'mediana', c['mediana_sinapsis_por_glomerulo'], 'sin ≥1', c['sin_contacto_ge1'][:12])
