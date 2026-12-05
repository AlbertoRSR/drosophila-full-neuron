"""Área del soma y del árbol de las 4 Full (lLN2F_b) desde los SWC de FlyWire (FAFB), sin pasar por nada derivado.
Fuente: descargas/geometria/<root_id>.swc (navis, 11/11/2023; unidades: nanómetros, radio incluido; etiqueta 1 = soma).
Correspondencia índice de la red ↔ root_id: motor2/datos_red/neuronas_fusion.csv.gz (columnas indice, root_id_fafb, tipo).
REGLAS:
  * Soma = el nodo de etiqueta 1 (uno por célula): área de esfera 4πr² con su radio.
  * Árbol = cada segmento hijo–padre como tronco de cono: π(r1+r2)·√(h²+(r1−r2)²) (sin las tapas).
    Los segmentos que cuelgan del soma usan el radio del hijo en los dos extremos (cilindro): si no, el radio del soma
    (≈ 5–6 µm) convertiría el primer tramo en un cono enorme.
  * Longitud de cable = Σ h. Se da también el área con radio constante igual a la mediana (para ver cuánto pesa el radio).
  * Se compara con la columna superficie_um2 de neuronas_fusion.csv.gz (otra medida, «FAFB propia (medida)»).
Uso: python3 -I geometria_full.py   (solo biblioteca estándar). Salida: ../ajuste/geometria_full.json
Documentalista, misión 3 bis, 2026-12-04."""
import csv, gzip, json, math, os, statistics as st
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
tabla = {r['root_id_fafb']: r for r in csv.DictReader(gzip.open(os.path.join(EQ, 'motor2/datos_red/neuronas_fusion.csv.gz'), 'rt')) if r['tipo'] == 'lLN2F_b'}
out = {'fuente': 'FlyWire/FAFB, SWC de descargas/geometria/ (navis 11/11/2023, nm)', 'guion': 'datos/3b/guiones/geometria_full.py',
       'marca': '🟢 medido en el conectoma (reconstrucción EM; el radio del esqueleto es una estimación de la reconstrucción)', 'celulas': {}}
for rid, fila in sorted(tabla.items(), key=lambda kv: int(kv[1]['indice'])):
    f = os.path.join(EQ, 'descargas/geometria', rid + '.swc')
    nodos = {}
    for l in open(f):
        if l.startswith('#') or not l.strip(): continue
        p = l.split(); nodos[int(p[0])] = (int(p[1]), float(p[2]), float(p[3]), float(p[4]), float(p[5]), int(p[6]))
    soma = [k for k, v in nodos.items() if v[0] == 1]
    assert len(soma) == 1, (rid, soma)
    rs = nodos[soma[0]][4] / 1000
    A = L = 0.0; radios = []
    for k, (lab, x, y, z, r, par) in nodos.items():
        if par < 0 or k == soma[0]: continue
        _, x2, y2, z2, r2, _ = nodos[par]
        r1 = r / 1000; r2 = r2 / 1000
        if par == soma[0]: r2 = r1
        h = math.dist((x, y, z), (x2, y2, z2)) / 1000
        A += math.pi * (r1 + r2) * math.sqrt(h * h + (r1 - r2) ** 2); L += h; radios.append(r1)
    rm = st.median(radios)
    out['celulas'][fila['indice']] = {'root_id_fafb': rid, 'lado': fila['lado'], 'n_nodos': len(nodos),
        'radio_soma_um': round(rs, 3), 'area_soma_um2': round(4 * math.pi * rs * rs, 1),
        'area_arbol_um2': round(A, 0), 'longitud_cable_um': round(L, 0), 'radio_mediano_um': round(rm, 3),
        'area_arbol_radio_mediano_um2': round(2 * math.pi * rm * L, 0),
        'area_total_um2': round(A + 4 * math.pi * rs * rs, 0),
        'superficie_um2_tabla_red': float(fila['superficie_um2']), 'origen_tabla_red': fila['origen_superficie']}
v = out['celulas'].values()
out['entre_celulas'] = {k: {'media': round(st.mean([c[k] for c in v]), 1), 'DE': round(st.stdev([c[k] for c in v]), 1)}
                        for k in ('area_soma_um2', 'area_arbol_um2', 'longitud_cable_um', 'area_total_um2')}
out['nota'] = ('La diferencia con superficie_um2 de la tabla de la red (otra medida, probablemente de la malla) se informa, no se interpreta. '
               'Áreas de membrana sin pliegues ni espinas: para la capacidad total hace falta un factor de superficie (sin dato aquí).')
json.dump(out, open(os.path.join(EQ, 'datos/3b/ajuste/geometria_full.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps(out['celulas'], ensure_ascii=False, indent=0)); print(out['entre_celulas'])
