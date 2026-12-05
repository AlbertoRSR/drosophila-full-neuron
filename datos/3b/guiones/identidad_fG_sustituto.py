"""M3B-13 (a), SUSTITUTO de f_G: la anotación de neuropilo por glomérulo de cada sinapsis NO está en los datos de la red
(las sinapsis de FlyWire solo dicen AL_R/AL_L). Aquí: f_G' = sinapsis de ENTRADA de la Full desde ORN y PN de G /
entrada total desde ORN y PN uniglomerulares. NO es la f_G del criterio: el matemático decide si vale. No concluye.
Lee ../ajuste/glomerulos_full.json. Salida: ../comprobacion/identidad/fG_sustituto.json. Documentalista, 2026-12-04."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
d = json.load(open(os.path.join(R, 'ajuste/glomerulos_full.json')))
out = {'definicion': __doc__, 'celulas': {}}
for f, c in d['celulas'].items():
    ent = {g: sum(v['entrada_ORN_PN']) for g, v in c['sinapsis_por_glomerulo'].items() if '+' not in g}
    tot = sum(ent.values())
    out['celulas'][f] = {'entrada_total_ORN_PN_uniglomerular': tot, **{g: {'entrada': ent.get(g, 0), 'fG_sustituto': round(ent.get(g, 0) / tot, 4)} for g in ('DL4', 'VL1')},
                         'reparto_uniforme': round(1 / len(d['lista_glomerulos']), 4)}
json.dump(out, open(os.path.join(R, 'comprobacion/identidad/fG_sustituto.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps(out['celulas'], ensure_ascii=False))

# ---- Variante 2 del denominador: TODA la entrada de la Full (cualquier presináptica), para ver si el veredicto depende de él
import gzip, csv
import numpy as np
EQ = os.path.abspath(os.path.join(R, '..', '..'))
raw = gzip.open(os.path.expanduser('~/jarvis-hud/fly/fusion/salida/conectoma-fusion-todas.bin.gz'), 'rb').read()
h = np.frombuffer(raw, np.uint32, 3, 0); N, M = int(h[1]), int(h[2])
PO = np.frombuffer(raw, np.uint32, M, 12 + 4 * (N + 1)); W = np.frombuffer(raw, np.int16, M, 12 + 4 * (N + 1) + 4 * M).astype(np.int64)
for f, c in out['celulas'].items():
    tot_all = int(np.abs(W[PO == int(f)]).sum())
    c['entrada_total_todas'] = tot_all
    for g in ('DL4', 'VL1'):
        c[g]['fG_sobre_toda_la_entrada'] = round(c[g]['entrada'] / tot_all, 4)
def veredicto(clave):
    v = {}
    for f, c in out['celulas'].items():
        e = {g: ('no' if c[g][clave] < 0.005 else ('si' if c[g][clave] >= 0.01 else 'dudoso')) for g in ('DL4', 'VL1')}
        v[f] = e
    # descripción de Salman 2026 (línea VT043679): no inerva VL1 ni DL4 (Fig. 2A–B; cita del biólogo en pruebas-baratas-biologia.md l. 110)
    coinc = sum(1 for e in v.values() if e['DL4'] == 'no' and e['VL1'] == 'no')
    contra = sum(1 for e in v.values() if e['DL4'] == 'si' or e['VL1'] == 'si')
    dud = sum(1 for e in v.values() if 'dudoso' in e.values())
    pal = 'COMPATIBLE' if coinc >= 3 else ('INCOMPATIBLE' if contra >= 3 else 'NO SE PUEDE DECIR')
    return {'por_celula': v, 'coinciden': coinc, 'contradicen': contra, 'con_dudosos': dud, 'resultado': pal}
out['veredicto_sustituto_ORN_PN'] = veredicto('fG_sustituto')
out['veredicto_sustituto_toda_la_entrada'] = veredicto('fG_sobre_toda_la_entrada')
out['nota_veredicto'] = ('La f_G del criterio (entrada por neuropilo de G / entrada en todo el lóbulo) NO existe en los datos. Los dos sustitutos acotan el '
                         'denominador por abajo (solo ORN+PN uniglomerulares) y por arriba (toda la entrada). Comparación con Salman 2026 (no VL1 ni DL4).')
json.dump(out, open(os.path.join(R, 'comprobacion/identidad/fG_sustituto.json'), 'w'), ensure_ascii=False, indent=1)
print(out['veredicto_sustituto_ORN_PN']); print(out['veredicto_sustituto_toda_la_entrada'])

# ---- Control positivo (biólogo, preparaciones.md §3): la Full SÍ inerva DC3 (Barth-Maron Fig. 3D–G). Un sustituto válido debe dar «inerva» en DC3.
gl = json.load(open(os.path.join(R, 'ajuste/glomerulos_full.json')))
ctrl = {}
for f, c in out['celulas'].items():
    e = sum(gl['celulas'][f]['sinapsis_por_glomerulo'].get('DC3', {'entrada_ORN_PN': [0, 0]})['entrada_ORN_PN'])
    ctrl[f] = {'DC3_entrada': e, 'fG_sustituto_ORN_PN': round(e / c['entrada_total_ORN_PN_uniglomerular'], 4), 'fG_sobre_toda_la_entrada': round(e / c['entrada_total_todas'], 4)}
lab = lambda x: 'no' if x < 0.005 else ('si' if x >= 0.01 else 'dudoso')
out['control_DC3'] = {'por_celula': ctrl,
                      'ORN_PN': [lab(v['fG_sustituto_ORN_PN']) for v in ctrl.values()], 'toda_la_entrada': [lab(v['fG_sobre_toda_la_entrada']) for v in ctrl.values()]}
out['RESULTADO'] = ('NO SE PUEDE DECIR: la f_G del criterio (por neuropilo) no está en los datos; los dos sustitutos dan veredictos distintos '
                    '(NO SE PUEDE DECIR / COMPATIBLE) y ninguno pasa el control positivo DC3 en las 4 Full.')
json.dump(out, open(os.path.join(R, 'comprobacion/identidad/fG_sustituto.json'), 'w'), ensure_ascii=False, indent=1)
print(out['control_DC3']['ORN_PN'], out['control_DC3']['toda_la_entrada']); print(out['RESULTADO'])

# ---- Regla final del matemático (REPARTO §3.4, mensaje del 04/12): vale f_G' (denominador ORN+PN uniglomerulares).
# 1) control positivo: si < 3 de 4 Full tienen f_DC3' ≥ 1 % → NO SE PUEDE DECIR y se para.
n_dc3 = sum(1 for v in ctrl.values() if v['fG_sustituto_ORN_PN'] >= 0.01)
if n_dc3 < 3:
    final = {'paso': 'control positivo DC3', 'full_con_fDC3_ge_1pc': n_dc3, 'resultado': 'NO SE PUEDE DECIR'}
else:
    final = {'paso': 'VL1 y DL4', 'full_con_fDC3_ge_1pc': n_dc3, 'resultado': out['veredicto_sustituto_ORN_PN']['resultado']}
out['RESULTADO_REGLA_FINAL'] = final
json.dump(out, open(os.path.join(R, 'comprobacion/identidad/fG_sustituto.json'), 'w'), ensure_ascii=False, indent=1)
print(final)
