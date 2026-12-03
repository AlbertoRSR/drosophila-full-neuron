#!/usr/bin/env python3
"""Espontánea NATIVA de los receptores (ORN) por glomérulo y media ponderada como en la red (PLAN-2 §P2-41).
Uso: python3 -I figuras/orn_espontanea_nativa.py <equipo>  → banco/orn_espontanea_nativa.json
Lee (solo lectura): al_noche/replicas_igual_bajon.json (nORN y Hz pedido por glomérulo, FAFB v783),
al_dinamica/sfr_por_glomerulo.json (DoOR 2.0; se usan solo las fuentes «.WT» = sensila nativa).
Investigador, 27/11/2026."""
import json, os, sys
EQ = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
H = os.path.expanduser('~/jarvis-hud/fly/fusion')
red = json.load(open(f'{H}/al_noche/replicas_igual_bajon.json'))['glomerulos']
door = json.load(open(f'{H}/al_dinamica/sfr_por_glomerulo.json'))
# Nativos vistos en original por el proyecto (BIB-B1, ~/proyectos/mosca-lecturas/lecturas-fable-17nov-al/BIB-B1_espontanea_receptores.md §2)
VISTOS = {
 'DM4': (3.44, '🟢', 'Kazama y Wilson 2009 p. 5: 3,44 ± 0,16 Hz (SEM), n = 11'),
 'VM7d': (10.0, '🟢', 'Olsen y Wilson 2008, Methods: «VM7 ORNs fire spontaneously at 10 spikes/sec»'),
 'VC1': (3.0, '🟢', 'Olsen y Wilson 2008, Methods: «VC1 ORNs fire spontaneously at 3 spikes/sec» (vecina VA7l eliminada)'),
 'VM2': (7.0, '🟢', 'Kazama y Wilson 2008: «about 7 spikes/s»; 7,1 ± 1,3 (n = 14) en Olsen 2007 Fig. 2B 🟡'),
 'DL1': (17.2, '🟡', 'Olsen 2007 Fig. 2B: 17,2 ± 0,6 (n = 10); de Bruyne 2001 da 6 (DoOR, no visto)'),
 'DA1': (1.5, '🟡', 'Jeanne y Wilson 2015 Fig. 1H (machos con ChR2, a oscuras); ≈ 1 Hz típico (Kurtovic 2007 vía búsqueda, no visto)'),
 'DM1': (11.0, '🟡', 'Bhandawat 2007 Fig. 2c (línea de base del PSTH); de Bruyne 2001 da 9 (DoOR)'),
 'VA2': (5.8, '🟡', 'Bhandawat 2007 Fig. 2b; de Bruyne 2001 da 3 (DoOR)'),
}
wt = {}
for rec, v in door.items():
    for src, hz in v['todos'].items():
        if src.endswith('.WT') and v['glo'] and v['glo'] != '?':
            wt.setdefault(v['glo'], []).append((src, rec, v['osn'], hz))
for g in ('DL2d', 'DL2v'):
    if 'DL2d/v' in wt:
        wt[g] = wt['DL2d/v']
# media sin ponderar de las neuronas de de Bruyne (lo que resume Wilson 2013 como «8 spikes/s»)
db = [hz for v in door.values() for src, hz in v['todos'].items() if src in ('Bruyne.2001.WT', 'Bruyne.1999.WT')]
filas = []
for g, v in sorted(red.items()):
    if not g or not v['nORN']:
        continue
    f = {'glomerulo': g, 'nORN': v['nORN'], 'hz_red': v['hzPedido']}
    if g in VISTOS:
        hz, m, s = VISTOS[g]
        f.update(nativo_hz=hz, marca=m, fuente=s)
    elif g in wt:
        vals = [x[3] for x in wt[g]]
        f.update(nativo_hz=round(sum(vals) / len(vals), 2), marca='⚪',
                 fuente='DoOR 2.0, fuentes en sensila nativa (original no visto): ' + '; '.join(f'{x[0]} {x[1]}/{x[2]} = {x[3]}' for x in wt[g]))
    else:
        f.update(nativo_hz=None, marca='—', fuente='sin medida nativa')
    if g in wt and g in VISTOS:
        f['otras_nativas_DoOR'] = [f'{x[0]} = {x[3]}' for x in wt[g]]
    filas.append(f)
N = sum(f['nORN'] for f in filas)
con = [f for f in filas if f['nativo_hz'] is not None]
vis = [f for f in filas if f['marca'] in ('🟢', '🟡')]
def pm(fs, k): n = sum(f['nORN'] for f in fs); return round(sum(f['nORN'] * f[k] for f in fs) / n, 2) if n else None
res = {
 'n_glomerulos': len(filas), 'nORN_total': N,
 'media_red_hz': pm(filas, 'hz_red'),
 'con_nativo': {'n_glomerulos': len(con), 'nORN': sum(f['nORN'] for f in con), 'fraccion_ORN': round(sum(f['nORN'] for f in con) / N, 3),
                'media_nativa': pm(con, 'nativo_hz'), 'media_red_mismos': pm(con, 'hz_red')},
 'solo_vistos': {'n_glomerulos': len(vis), 'nORN': sum(f['nORN'] for f in vis), 'media_nativa': pm(vis, 'nativo_hz'), 'media_red_mismos': pm(vis, 'hz_red')},
}
mix = [dict(f, h=f['nativo_hz'] if f['nativo_hz'] is not None else f['hz_red']) for f in filas]
res['mezcla_nativo_y_red_donde_no_hay'] = pm(mix, 'h')
mix8 = [dict(f, h=f['nativo_hz'] if f['nativo_hz'] is not None else 8.0) for f in filas]
res['mezcla_nativo_y_8Hz_donde_no_hay'] = pm(mix8, 'h')
# sensibilidad DL1 = 6 (de Bruyne 2001)
mixd = [dict(f, h=(6.0 if f['glomerulo'] == 'DL1' else (f['nativo_hz'] if f['nativo_hz'] is not None else f['hz_red']))) for f in filas]
res['mezcla_con_DL1_6Hz'] = pm(mixd, 'h')
res['de_Bruyne_1999_2001_sin_ponderar'] = {'n_neuronas': len(db), 'media': round(sum(db) / len(db), 2)}
out = {'que': __doc__.split('\n')[0], 'resumen': res, 'glomerulos': filas}
json.dump(out, open(os.path.join(EQ, 'banco/orn_espontanea_nativa.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps(res, ensure_ascii=False, indent=1))
for f in filas:
    print(f"{f['glomerulo']:7s} {f['nORN']:4d} red {f['hz_red']:5} nat {f['nativo_hz']} {f['marca']}")
