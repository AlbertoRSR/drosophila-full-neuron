"""Relee DESDE EL PDF la Fig. 2D de Barth-Maron 2023, fila LN2F_b («Full»), pág. 4: cambio de voltaje
frente a concentración de 2-heptanona (10^-6, 10^-4, 10^-2). Las líneas son vectoriales (trazo
convertido en polígono fino): la línea central de cada célula es la media de los dos bordes en cada
nodo x. Calibración Y con las 6 marcas del eje (0, 4, …, 20 mV), ajuste lineal.
Salida (SELLADA, bloque A): ../comprobacion/bm2D_full.json y ../comprobacion/figuras/bm2D_superposicion.png
Documentalista, misión 3 bis, 2026-12-04."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from pdfvec import abrir, vertices, ajuste_lineal, mediana, RAIZ, pymupdf
PAG = 4
d = abrir(); p = d[PAG - 1]; D = p.get_drawings()
caja = pymupdf.Rect(334, 212, 420, 280)
ticks = [i for i, dr in enumerate(D) if 335 < dr['rect'].x0 < 335.5 and dr['rect'].x1 < 337.5 and 212 < dr['rect'].y0 < 280 and dr['rect'].height < 0.6]
ty_all = sorted(((D[i]['rect'].y0 + D[i]['rect'].y1) / 2, i) for i in ticks)
# etiquetas del eje (texto del PDF) y su marca más cercana
etq = []
for b in p.get_text('dict', clip=pymupdf.Rect(324, 210, 335, 281))['blocks']:
    for l in b.get('lines', []):
        for s in l['spans']:
            if s['text'].strip().isdigit():
                etq.append((float(s['text']), (s['bbox'][1] + s['bbox'][3]) / 2))
pares = []
for mv, yl in sorted(etq):
    y, i = min(ty_all, key=lambda q: abs(q[0] - yl)); pares.append((y, mv, i))
assert len(pares) == 6, pares
a, b, res = ajuste_lineal([q[0] for q in pares], [q[1] for q in pares])
mV = lambda y: a + b * y
lineas = [i for i, dr in enumerate(D) if dr['rect'].x0 > 336 and dr['rect'].x1 < 418 and dr['rect'].y0 > 212 and dr['rect'].y1 < 278
          and dr.get('fill') and len(dr['items']) in (3, 6, 7)]
XN = {'1e-6': 337.2, '1e-4': 377.2, '1e-2': 417.4}
cel = []; media = None
for i in lineas:
    v = vertices(D[i]); fila = {}
    for c, xn in XN.items():
        ys = [q[1] for q in v if abs(q[0] - xn) < 0.6]
        fila[c] = round(mV((min(ys) + max(ys)) / 2), 2) if ys else None
    gris = D[i]['fill'][0] > 0.3
    reg = {'dibujo': i, 'color': 'gris' if gris else 'negro', **fila}
    if gris: cel.append(reg)
    else: media = reg
cel.sort(key=lambda r: (r['1e-6'] is None, r['1e-2']))
def est(c):
    v = [r[c] for r in cel if r[c] is not None]
    m = sum(v) / len(v); de = (sum((x - m) ** 2 for x in v) / (len(v) - 1)) ** 0.5
    return {'n_lineas': len(v), 'media': round(m, 2), 'DE': round(de, 2), 'mediana': round(mediana(v), 2), 'min': min(v), 'max': max(v)}
grosor = 0.28 * abs(b)  # grosor de las líneas grises en pt (borde a borde en los nodos) × mV/pt
out = {
    'SELLADO': 'Datos de comprobación (bloque A, A2-grad). Los modeladores no leen esto hasta la Fase 3 (M3B-02).',
    'fuente': 'Barth-Maron et al. 2023, Curr Biol 33:5109, Fig. 2D fila LN2F_b, PDF pág. 4 (vector)',
    'guion': 'datos/3b/guiones/leer_2D.py', 'marca': '🟡',
    'leyenda_n_celulas': {'1e-6': 6, '1e-4': 14, '1e-2': 17},
    'nota_n': 'En el dibujo hay %d líneas grises: %d con los tres puntos y %d solo con 1e-4 y 1e-2. Las células con un solo punto no dibujan línea; la diferencia con la leyenda (6/14/17) no se puede recuperar de la figura.' % (
        len(cel), sum(1 for r in cel if r['1e-6'] is not None), sum(1 for r in cel if r['1e-6'] is None)),
    'calibracion': {'marcas_pt_mV': [[round(q[0], 3), q[1]] for q in pares], 'mV_por_pt': round(b, 5), 'residuo_mV': [round(r, 3) for r in res]},
    'sigma_lectura_mV': round(max(abs(r) for r in res) + grosor / 2, 3),
    'unidades': 'mV de cambio de voltaje (Δvoltage) respecto al reposo, tal como la figura',
    'media_dibujada_negra': media, 'celulas': cel,
    'resumen_por_concentracion': {c: est(c) for c in XN},
}
os.makedirs(os.path.join(RAIZ, 'comprobacion', 'figuras'), exist_ok=True)
json.dump(out, open(os.path.join(RAIZ, 'comprobacion', 'bm2D_full.json'), 'w'), ensure_ascii=False, indent=1)
sh = p.new_shape()
for r in cel + [media]:
    for c, xn in XN.items():
        if r[c] is not None:
            sh.draw_circle(pymupdf.Point(xn, (r[c] - a) / b), 0.7)
sh.finish(color=(1, 0, 0), width=0.2)
for q in pares:
    sh.draw_line(pymupdf.Point(334, q[0]), pymupdf.Point(420, q[0]))
sh.finish(color=(0, 0.6, 1), width=0.1, dashes='[0.6] 0')
sh.commit()
p.get_pixmap(dpi=900, clip=pymupdf.Rect(312, 205, 428, 300)).save(os.path.join(RAIZ, 'comprobacion', 'figuras', 'bm2D_superposicion.png'))
print(json.dumps({k: out[k] for k in ('nota_n', 'calibracion', 'sigma_lectura_mV', 'media_dibujada_negra', 'resumen_por_concentracion')}, ensure_ascii=False, indent=0))
for r in cel: print(r)
