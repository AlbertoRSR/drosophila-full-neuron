"""Relee DESDE EL PDF (vector) Nagel y Wilson 2016, J Neurosci 36:4325, Fig. 7B (rebote tras hiperpolarizar,
pág. 10 del PDF) y Fig. 8C–E (duración de la respuesta, índice de ráfagas y potencial de reposo, pág. 11).
Bloque N de comprobación → salida SELLADA: ../comprobacion/N_nagel2016.json (+ figuras de superposición).
Calibración: cada etiqueta numérica de eje se asocia a su marca (línea corta) más cercana; ajuste lineal.
Fig. 7B: los puntos son octógonos (8 segmentos); centro = media de sus vértices; cada célula = una polilínea
que une sus tres puntos. Fig. 8: círculos (4 curvas); centro = centro del rectángulo.
Documentalista, misión 3 bis, 2026-12-04."""
import json, math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from pdfvec import vertices, ajuste_lineal, RAIZ, pymupdf
PDF = os.path.expanduser('~/proyectos/mosca-lecturas/pdf/Nagel_Wilson_2016.pdf')
d = pymupdf.open(PDF)

def etiquetas(p, caja):
    out = []
    for b in p.get_text('dict', clip=caja)['blocks']:
        for l in b.get('lines', []):
            for s in l['spans']:
                tx = s['text'].strip().replace('−', '-').replace('–', '-')
                try:
                    out.append((float(tx), pymupdf.Rect(s['bbox'])))
                except ValueError:
                    pass
    return out

def segmentos(D):
    """Todos los segmentos rectos de todos los dibujos (las marcas de eje van dentro de los trazos de los ejes)."""
    out = []
    for dr in D:
        for it in dr['items']:
            if it[0] == 'l':
                out.append((it[1].x, it[1].y, it[2].x, it[2].y))
    return out

def cal_y(p, D, caja_etq):
    ys, vs = [], []
    for v, r in etiquetas(p, caja_etq):
        yc = (r.y0 + r.y1) / 2
        cand = [g for g in segmentos(D) if abs(g[1] - g[3]) < 0.05 and 0.5 < abs(g[2] - g[0]) < 5
                and abs(g[1] - yc) < 4 and -1 <= min(g[0], g[2]) - r.x1 < 12]
        if cand:
            t = min(cand, key=lambda g: abs(g[1] - yc))
            ys.append(t[1]); vs.append(v)
    a, b, res = ajuste_lineal(ys, vs)
    return a, b, res, list(zip(ys, vs))

def cal_x(p, D, caja_etq, log=False):
    xs, vs = [], []
    for v, r in etiquetas(p, caja_etq):
        xc = (r.x0 + r.x1) / 2
        cand = [g for g in segmentos(D) if abs(g[0] - g[2]) < 0.05 and 0.5 < abs(g[3] - g[1]) < 5
                and abs(g[0] - xc) < 6 and -1 <= r.y0 - max(g[1], g[3]) < 12]
        if cand:
            t = min(cand, key=lambda g: abs(g[0] - xc))
            xs.append(t[0]); vs.append(math.log10(v) if log else v)
    a, b, res = ajuste_lineal(xs, vs)
    return a, b, res, list(zip(xs, vs))

out = {'SELLADO': 'Bloque N. Los modeladores no leen esto hasta la Fase 3 (M3B-02).',
       'fuente': 'Nagel KI, Wilson RI (2016) J Neurosci 36(15):4325–4338; PDF ~/proyectos/mosca-lecturas/pdf/Nagel_Wilson_2016.pdf',
       'guion': 'datos/3b/guiones/leer_nagel2016.py', 'marca': '🟡 leído de figura (vector)',
       'preparacion_segun_articulo': 'LN del lóbulo antenal registradas en célula entera (mosca adulta in vivo; el tipo de LN no es la Full)',
       'potencial_union': 'el texto no menciona corrección del potencial de unión (búsqueda de «junction» sin resultados): no comprobable'}
os.makedirs(os.path.join(RAIZ, 'comprobacion', 'figuras'), exist_ok=True)
# ---------- Fig. 7B (pág. 10) ----------
p = d[9]; D = p.get_drawings()
octo = [dr for dr in D if len(dr['items']) == 8 and all(i[0] == 'l' for i in dr['items']) and dr['rect'].width < 5]
cen = [(sum(q[0] for q in vertices(dr)[:-1]) / 8, sum(q[1] for q in vertices(dr)[:-1]) / 8) for dr in octo]
polis = [dr for dr in D if len(dr['items']) in (2, 5) and all(i[0] == 'l' for i in dr['items']) and dr['rect'].y0 > 285 and dr['rect'].y1 < 412 and dr['rect'].width > 10]
paneles = {}
for nombre, x0, x1, unidad in (('7B_izq_potencial', 130, 290, 'mV'), ('7B_der_tasa', 295, 450, 'disparos/s')):
    caja = pymupdf.Rect(x0 + 18, 285, x1, 412)
    a, b, res, marcas = cal_y(p, D, pymupdf.Rect(x0, 285, x0 + 18, 402))
    ax, bx, resx, marcasx = cal_x(p, D, pymupdf.Rect(x0 + 18, 410, x1, 422), log=True)
    pts = [c for c in cen if caja.contains(pymupdf.Point(*c))]
    cels = []
    for pl in polis:
        if not caja.contains(pl['rect']):
            continue
        vs = vertices(pl)
        grupo = []
        for q in vs:
            c = min(pts, key=lambda c: (c[0] - q[0]) ** 2 + (c[1] - q[1]) ** 2)
            if c not in grupo and (c[0] - q[0]) ** 2 + (c[1] - q[1]) ** 2 < 9:
                grupo.append(c)
        grupo.sort()
        cels.append([{'duracion_s': round(10 ** (ax + bx * c[0]), 2), 'valor': round(a + b * c[1], 2)} for c in grupo])
    paneles[nombre] = {'unidad': unidad, 'calibracion_y': {'marcas': [[round(m[0], 3), m[1]] for m in marcas], 'unidad_por_pt': round(b, 5),
                       'residuo': [round(r, 3) for r in res]}, 'calibracion_x_log10': {'marcas': [[round(m[0], 3), round(m[1], 4)] for m in marcasx],
                       'residuo': [round(r, 4) for r in resx]}, 'n_puntos': len(pts), 'n_celulas': len(cels), 'celulas': cels}
    sh = p.new_shape()
    for c in pts:
        sh.draw_circle(pymupdf.Point(*c), 0.6)
    sh.finish(color=(1, 0, 0), fill=(1, 0, 0))
    sh.commit()
out['Fig7B'] = {'pie': 'Rebote medido en los 2 s tras quitar la corriente hiperpolarizante, respecto a los 2 s antes; corriente −20 pA (Fig. 7A); 8 de 8 LN con rebote (texto).', **paneles}
p.get_pixmap(dpi=400, clip=pymupdf.Rect(110, 278, 450, 432)).save(os.path.join(RAIZ, 'comprobacion', 'figuras', 'nagel2016_7B_superposicion.png'))
# ---------- Fig. 8C–E (pág. 11) ----------
p = d[10]; D = p.get_drawings()
circ = [dr for dr in D if len(dr['items']) == 4 and all(i[0] == 'c' for i in dr['items']) and dr['rect'].width < 5]
cc = [((dr['rect'].x0 + dr['rect'].x1) / 2, (dr['rect'].y0 + dr['rect'].y1) / 2) for dr in circ]
f8 = {}
for nombre, x0, x1, ux, uy in (('8C', 93, 228, 'log(burst index)', 'duración evocada (ms)'),
                               ('8D', 239, 368, 'potencial de reposo (mV)', 'log(burst index)'),
                               ('8E', 379, 515, 'potencial de reposo (mV)', 'duración evocada (ms)')):
    caja = pymupdf.Rect(x0 + 14, 338, x1, 447)
    a, b, res, marcas = cal_y(p, D, pymupdf.Rect(x0, 340, x0 + 14, 440))
    ax, bx, resx, marcasx = cal_x(p, D, pymupdf.Rect(x0 + 14, 447, x1, 458))
    pts = sorted(c for c in cc if caja.contains(pymupdf.Point(*c)))
    f8[nombre] = {'x': ux, 'y': uy, 'n_puntos': len(pts),
                  'calibracion': {'y_marcas': [[round(m[0], 3), m[1]] for m in marcas], 'y_residuo': [round(r, 3) for r in res],
                                  'x_marcas': [[round(m[0], 3), m[1]] for m in marcasx], 'x_residuo': [round(r, 3) for r in resx]},
                  'puntos': [[round(ax + bx * c[0], 3), round(a + b * c[1], 3)] for c in pts]}
sh = p.new_shape()
for c in cc:
    sh.draw_circle(pymupdf.Point(*c), 0.6)
sh.finish(color=(1, 0, 0), fill=(1, 0, 0)); sh.commit()
p.get_pixmap(dpi=400, clip=pymupdf.Rect(80, 328, 520, 468)).save(os.path.join(RAIZ, 'comprobacion', 'figuras', 'nagel2016_8CDE_superposicion.png'))
out['Fig8CDE'] = {'pie': 'n = 14 LN; respuesta a 100 ms de 20–30 pA despolarizantes', **f8}
json.dump(out, open(os.path.join(RAIZ, 'comprobacion', 'N_nagel2016.json'), 'w'), ensure_ascii=False, indent=1)
for k, v in paneles.items():
    print(k, v['n_puntos'], v['n_celulas'], v['calibracion_y']['marcas'], v['calibracion_y']['residuo'], v['calibracion_x_log10']['marcas'])
for k, v in f8.items():
    print(k, v['n_puntos'], v['calibracion'])
