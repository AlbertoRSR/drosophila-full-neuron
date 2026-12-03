#!/usr/bin/env python3
# motor2/pasivo_f3/resumen.py (técnico, 23/11/2026): recuento de los 194 puntos P 0 que no convergían, con rPasivaPara arreglado (inicio en reposo).
import glob, json, collections, os
D = os.path.dirname(os.path.abspath(__file__)); c = collections.Counter(); conv = []; falt = []
for b in open(os.path.join(D, 'fallaban.txt')).read().split():
    f = os.path.join(D, b + '_reposo_v2.out') if os.path.exists(os.path.join(D, b + '_reposo_v2.out')) else os.path.join(D, b + '_reposo.out');   # _v2: repetidos con el estacionario arreglado (full2 864035c0)
    l = [x for x in (open(f).read().splitlines() if os.path.exists(f) else []) if x.startswith('RES ')]
    if not l: falt.append(b); continue
    d = json.loads(l[-1][4:]); im = d.get('imposible')
    k = 'converge (' + d.get('via', '') + ')' if not im else 'sin solución: V antes SALTA (la célula dispara al subir con el sello)' if 'V antes SALTA' in im else 'sin solución: ΔV SALTA (rama baja ↔ alta)' if 'ΔV SALTA' in im else 'sin solución: ningún sello deja V antes en −45,3 (con la unión de la búsqueda)' if 'ningún sello' in im else 'sin solución: ' + im[:90]
    c[k] += 1
    if not im: conv.append((b, d))
print(f'194 puntos P 0 que no convergían en la fase 2 · hechos {194 - len(falt)} · pendientes {len(falt)}')
for k, v in c.most_common(): print(f'  {v:4d}  {k}')
with open(os.path.join(D, 'p0_convergen_nuevos_reposo.tsv'), 'w') as o:
    o.write('punto\tRsello_MOhm\tunion_nS\tVantes\tdV\tdisparos\tvia\n')
    for b, d in conv: o.write(f"{b}\t{d['Rsello']}\t{d['union']}\t{d['Vantes']}\t{d['dV']}\t{d['disparos']}\t{d['via']}\n")
