# Lector de figuras — Barth-Maron 2023, Fig. 3C (Full con escalón de corriente)
# Lectura DESDE EL VECTOR del PDF (la figura del artículo está dibujada con trazos
# vectoriales, no es una imagen): se saca el contorno exacto del trazo, las marcas
# del eje, la barra de escala y la línea de la corriente.
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I bm3C_leer.py   (≈ 300 MB de RAM)
import sys, json, numpy as np, warnings
warnings.filterwarnings('ignore')
import fitz

PDF = '~/proyectos/mosca-lecturas/pdf/Barth-Maron_2023.pdf'
OUT = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
Z = 100            # zoom de rasterizado: 1 pt = 100 px  -> 0,01 pt por píxel

doc = fitz.open(PDF); pg = doc[4]; D = pg.get_drawings()

def buscar(n_items, x0, y0, tol=0.5):
    for k, d in enumerate(D):
        r = d['rect']
        if len(d['items']) == n_items and abs(r.x0 - x0) < tol and abs(r.y0 - y0) < tol:
            return k
    raise SystemExit('no encuentro el trazo %d' % n_items)

k_traza = buscar(22395, 471.67, 175.05)       # trazo de voltaje de la Full
k_corr = buscar(32, 471.85, 165.20)            # línea de corriente de la Full
k_barra = buscar(12, 534.12, 217.05)           # barra «1 sec»
# marcas del eje (rectángulos de 1,6 x 0,41 pt a la izquierda del eje de la Full)
ticks = sorted([((d['rect'].y0 + d['rect'].y1) / 2, d['rect']) for d in D
                if d['items'][0][0] == 're' and abs(d['rect'].x0 - 470.45) < 0.05
                and 170 < d['rect'].y0 < 216])
etiquetas = [0, -20, -40, -60]   # de arriba a abajo (texto del PDF: '0','-20','-40','-60')
yc = np.array([t[0] for t in ticks]); assert len(yc) == 4
A = np.polyfit(etiquetas, yc, 1)          # y = A0*mV + A1
pt_por_mV = -A[0]; resid = yc - np.polyval(A, etiquetas)
grosor_tick = np.mean([t[1].y1 - t[1].y0 for t in ticks])
def mV(y): return (y - A[1]) / A[0]

# barra de tiempo: contorno de un corchete; la línea central va de centro a centro de las patitas
B = np.array([[pt.x, pt.y] for it in D[k_barra]['items'] for pt in it[1:]])
bx0, bx1 = B[:, 0].min(), B[:, 0].max()
pluma_barra = 534.536 - 534.123   # ancho de la patita izquierda (= grosor de la línea)
xs = sorted(set(np.round(B[:, 0], 3)))
L_ext = bx1 - bx0; L_cen = L_ext - pluma_barra; L_int = L_ext - 2 * pluma_barra
pt_por_s = L_cen

# corriente: centro de los flancos de subida y bajada (media de los 4 vértices de cada flanco)
C = np.array([[pt.x, pt.y] for it in D[k_corr]['items'] for pt in it[1:]])
yc_mid = (C[:, 1].min() + C[:, 1].max()) / 2
fl = C[(C[:, 1] > yc_mid - 1.2) & (C[:, 1] < yc_mid + 1.2)]
# flanco = vértices con y intermedia (en la diagonal) -> usa los extremos de las diagonales
diag = []
items = D[k_corr]['items']
for it in items:
    if it[0] == 'l':
        a, b = it[1], it[2]
        if abs(a.y - b.y) > 2:   # segmento casi vertical = flanco
            diag.append(((a.x + b.x) / 2))
diag = sorted(diag)
x_on = np.mean([v for v in diag if v < 500]); x_off = np.mean([v for v in diag if v > 500])
sd_on = np.ptp([v for v in diag if v < 500]) / 2; sd_off = np.ptp([v for v in diag if v > 500]) / 2

# ---- rasterizar SOLO el trazo de la Full en una página nueva ----
r = D[k_traza]['rect']
W = r.x1 - r.x0 + 2; H = r.y1 - r.y0 + 2
ox, oy = r.x0 - 1, r.y0 - 1
nd = fitz.open(); np_ = nd.new_page(width=W, height=H); sh = np_.new_shape()
first = True
for it in D[k_traza]['items']:
    if it[0] == 'l':
        sh.draw_line(fitz.Point(it[1].x - ox, it[1].y - oy), fitz.Point(it[2].x - ox, it[2].y - oy))
    elif it[0] == 'c':
        q = [fitz.Point(p.x - ox, p.y - oy) for p in it[1:]]
        sh.draw_bezier(*q)
sh.finish(fill=(0, 0, 0), color=None, even_odd=False, closePath=False)
sh.commit()
pix = np_.get_pixmap(matrix=fitz.Matrix(Z, Z), colorspace=fitz.csGRAY, alpha=False)
img = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width)
cov = 1.0 - img.astype(np.float32) / 255.0      # cobertura de tinta 0..1
del img, pix
nx = cov.shape[1]
xcol = ox + (np.arange(nx) + 0.5) / Z           # x en pt (centro de columna)
ycoord = oy + (np.arange(cov.shape[0]) + 0.5) / Z

# método 1: bordes con umbral 0,5 (interpolado) y mitad
tinta = cov > 0.5
hay = tinta.any(axis=0)
top = np.argmax(tinta, axis=0).astype(float)
bot = (cov.shape[0] - 1 - np.argmax(tinta[::-1], axis=0)).astype(float)
y_top = oy + (top) / Z            # borde superior (y pequeño = voltaje alto)
y_bot = oy + (bot + 1) / Z
# método 2: centroide de la tinta en la columna (independiente de los bordes)
w = cov.sum(axis=0)
y_cent = oy + ((cov * (np.arange(cov.shape[0])[:, None] + 0.5)).sum(axis=0) / np.maximum(w, 1e-9)) / Z
espesor = w / Z                    # alto de tinta (pt) por columna
del cov, tinta

t = (xcol - x_on) / pt_por_s       # tiempo (s) desde el inicio del escalón (flanco de la corriente)
V_sup = mV(y_top); V_inf = mV(y_bot); V_mit = (V_sup + V_inf) / 2; V_cen = mV(y_cent)
ok = hay
np.savez_compressed(OUT + 'bm3C_traza_vector.npz', t=t[ok], V_sup=V_sup[ok], V_inf=V_inf[ok],
                    V_mit=V_mit[ok], V_cen=V_cen[ok], espesor_mV=(espesor / pt_por_mV)[ok])

# vértices del contorno (para el método 3: sin rasterizar)
P = np.array([[pt.x, pt.y] for it in D[k_traza]['items'] for pt in it[1:]])
np.save(OUT + 'bm3C_vertices.npy', P)

cal = dict(
    pt_por_mV=pt_por_mV, residuos_ticks_pt=resid.tolist(), grosor_tick_pt=grosor_tick,
    y_ticks_pt=yc.tolist(), y0mV_pt=float(np.polyval(A, 0)),
    barra_ext_pt=L_ext, barra_centro_pt=L_cen, barra_int_pt=L_int, pluma_barra_pt=pluma_barra,
    x_on_pt=x_on, x_off_pt=x_off, flanco_on_semiancho_pt=sd_on, flanco_off_semiancho_pt=sd_off,
    traza_x0_pt=r.x0, traza_x1_pt=r.x1, n_items=len(D[k_traza]['items']), n_vertices=len(P), zoom=Z)
json.dump(cal, open(OUT + 'bm3C_calibracion.json', 'w'), indent=1)
print(json.dumps(cal, indent=1))
