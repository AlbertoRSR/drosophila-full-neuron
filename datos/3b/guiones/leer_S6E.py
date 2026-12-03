"""Lee la Fig. S6E (Barth-Maron 2023, suplemento, «Full LN», n = 6) de la imagen de la página 7 del
suplemento: descargas/registros_full/bm_sup_p7.png (1700×2200 px, 200 ppp; es RÁSTER, no hay vector).
La página es la de la Figura S6 (se comprueba por su pie: «Figure S6. Background odor does not suppress…»;
el texto «(E) Change in firing rate in Full LNs (n=6) versus randomly targeted LNs (n=23)…
Odor stimulus was a 2-sec pulse of 2-heptanone (10^-2)»).
Se mide: pico de la media (línea negra) y techo de las líneas grises (células sueltas, que se solapan
y no se pueden separar), en Hz de Δ tasa de disparo; calibración con las marcas 0 y 50 del eje.
Uso: ~/jarvis-hud/fly/atlas/venv/bin/python -I leer_S6E.py
Salida: ../ajuste/S6E_full.json (J6, dato de AJUSTE, MISION §2.2) y ../figuras/S6E_superposicion.png
Documentalista, misión 3 bis, 2026-12-04."""
import json, os
import numpy as np
from PIL import Image, ImageDraw
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
RAIZ = os.path.join(EQ, 'datos', '3b')
F = os.path.join(EQ, 'descargas/registros_full/bm_sup_p7.png')
im = Image.open(F).convert('RGB'); g = np.asarray(im.convert('L')).astype(float)
# eje vertical (columna más oscura entre x 1066 y 1082, filas 700–800)
xe = 1066 + int(np.argmin(g[700:800, 1066:1082].mean(axis=0)))
# marcas: a la izquierda del eje (x = xe-4 … xe-1), filas oscuras; centro ponderado por oscuridad
zona = 255 - g[700:810, xe - 4:xe].mean(axis=1)
filas = np.where(zona > 60)[0]
grupos = np.split(filas, np.where(np.diff(filas) > 2)[0] + 1)
cent = [700 + float((g_ * zona[g_]).sum() / zona[g_].sum()) for g_ in grupos]
assert len(cent) == 2, cent
y50, y0 = sorted(cent)
hz = lambda y: (y0 - y) * 50.0 / (y0 - y50)
# zona del trazo: de xe+2 a xe+125 (antes del panel «random LN»), filas 600–800
X0, X1 = xe + 2, xe + 125
# fila inferior de la barra negra del olor (hay que quedar por debajo de ella)
cols_b = (g[600:700, X0:X1] < 90).sum(axis=1)
Y_TOP = 600 + int(np.where(cols_b > 20)[0].max()) + 3
rgb = np.asarray(im).astype(int)[Y_TOP:800, X0:X1]
gray = rgb.mean(axis=2)
negro = gray < 128                                        # línea de la media (borde al 50 % de intensidad)
gris = (gray >= 128) & (gray < 225)                       # líneas de cada célula (gris claro) y antialias
def techo(mask):
    cols = np.where(mask.any(axis=0))[0]
    tops = [(int(np.argmax(mask[:, c])), c) for c in cols]
    r, c = min(tops)
    return Y_TOP + r, X0 + c
yn, xn = techo(negro[:, 20:60]) ; xn += 20
yg, xg = techo(gris[:, 20:60]) ; xg += 20
# borde superior del trazo negro: se corrige medio grosor (grosor medido en la línea de base antes del olor)
base = negro[:, 5:20]
grosor = float(np.median(base.sum(axis=0)[base.sum(axis=0) > 0]))
pico_media = hz(yn + grosor / 2)
pico_gris = hz(yg)
hz_por_px = 50.0 / (y0 - y50)
# barra del olor (2 s): para la escala de tiempo
barra = (gray < 90)[:, :]
fil_b = 600 + int(np.argmax((np.asarray(im.convert('L'))[600:700, X0:X1] < 90).sum(axis=1)))
fila = np.asarray(im.convert('L'))[fil_b, X0:X1] < 90
xb = np.where(fila)[0]
px_por_s = (xb.max() - xb.min() + 1) / 2.0
out = {
    'fuente': 'Barth-Maron et al. 2023, Curr Biol 33:5109, Supplemental Information, Fig. S6E «Full LN» (n = 6), imagen de la pág. 7 del suplemento',
    'archivo': 'descargas/registros_full/bm_sup_p7.png', 'guion': 'datos/3b/guiones/leer_S6E.py',
    'marca': '🟡 leído de figura (ráster 200 ppp)', 'uso_MISION': 'J6 (ajuste; solo al final y solo una escala)',
    'estimulo': '2-heptanona 10^-2, pulso de 2 s (pie de la figura)', 'magnitud': 'Δ tasa de disparo (Hz) respecto a la basal; media de n = 6 Full',
    'calibracion': {'x_eje_px': xe, 'y_marca_0_px': round(y0, 2), 'y_marca_50_px': round(y50, 2), 'Hz_por_px': round(hz_por_px, 4),
                    'barra_olor_px_por_s': px_por_s, 'grosor_linea_media_px': grosor, 'fila_inicio_busqueda_px': Y_TOP},
    'pico_media_Hz': round(pico_media, 1), 'x_pico_media_px': int(xn),
    'techo_lineas_grises_Hz': round(pico_gris, 1),
    'sigma_lectura_Hz': round(hz_por_px * 2, 1),  # 2 px: borde con antialias + medio grosor
    'sigma_entre_celulas': 'NO medible: las 6 líneas grises se solapan en el pico. Cota: el techo gris (célula más alta) está %.0f Hz por encima de la media.' % (pico_gris - pico_media),
    'advertencias': ['No se dice la anchura de la ventana del histograma de tasa: el pico depende de ella.',
                     'Es Δ tasa (se resta la basal).', 'Ráster: el antialias y el grosor de la línea limitan la lectura del pico.'],
}
json.dump(out, open(os.path.join(RAIZ, 'ajuste', 'S6E_full.json'), 'w'), ensure_ascii=False, indent=1)
# superposición: marcas leídas encima del recorte, aumentado ×4
rec = im.crop((xe - 40, 620, X1 + 5, 805)).resize(((X1 + 5 - xe + 40) * 4, 185 * 4), Image.NEAREST)
dr = ImageDraw.Draw(rec)
T = lambda x, y: ((x - (xe - 40)) * 4, (y - 620) * 4)
for y, c in ((y0, (0, 150, 255)), (y50, (0, 150, 255)), (yn + grosor / 2, (255, 0, 0)), (yg, (0, 180, 0))):
    dr.line([T(xe - 40, y), T(X1 + 5, y)], fill=c, width=1)
dr.ellipse([T(xn - 2, yn + grosor / 2 - 2), T(xn + 2, yn + grosor / 2 + 2)], outline=(255, 0, 0), width=2)
rec.save(os.path.join(RAIZ, 'figuras', 'S6E_superposicion.png'))
print(json.dumps(out, ensure_ascii=False, indent=0))
