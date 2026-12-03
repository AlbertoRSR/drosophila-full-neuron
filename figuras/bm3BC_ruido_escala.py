# Lector — ¿3 s o 6 s? Prueba interna de escala de la Fig. 3C con el ruido de la Fig. 3B.
# Idea: la 3B (olor de 2 s, escala de tiempo conocida por su barra de olor) y la 3C se dibujaron
# con la misma pluma. Si la 3C estuviera a escala doble (escalón de 3 s y barra «1 sec» mal),
# el ruido de reposo de la MISMA clase de célula (Patchy, a ≈ −56/−57 mV en las dos) se vería
# el doble de lento en puntos de papel en la 3C que en la 3B. Se mide la anchura de la
# autocorrelación del ruido de reposo, en pt de papel, en cada panel.
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I -W ignore bm3BC_ruido_escala.py
import json, numpy as np, fitz
PDF = '~/proyectos/mosca-lecturas/pdf/Barth-Maron_2023.pdf'
OUT = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
Z = 25                                  # px por pt
src = fitz.open(PDF); D = src[4].get_drawings()

def raster(k):
    d = D[k]; r = d['rect']
    doc = fitz.open(); pg = doc.new_page(width=r.width + 2, height=r.height + 2)
    sh = pg.new_shape(); off = fitz.Point(r.x0 - 1, r.y0 - 1)
    for it in d['items']:
        if it[0] == 'l': sh.draw_line(it[1] - off, it[2] - off)
        elif it[0] == 'c': sh.draw_bezier(it[1] - off, it[2] - off, it[3] - off, it[4] - off)
        elif it[0] == 're': sh.draw_rect(it[1] - off)
    sh.finish(fill=(0, 0, 0), color=None, even_odd=d.get('even_odd', False), closePath=d.get('closePath', True))
    sh.commit()
    pix = pg.get_pixmap(matrix=fitz.Matrix(Z, Z), colorspace=fitz.csGRAY)
    a = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width).astype(float)
    tinta = a < 128
    cols = tinta.any(0)
    mid = np.full(a.shape[1], np.nan)
    for x in np.where(cols)[0]:
        ys = np.where(tinta[:, x])[0]; mid[x] = (ys.min() + ys.max()) / 2
    x_pt = r.x0 - 1 + np.arange(a.shape[1]) / Z
    return x_pt, -(mid / Z)             # y en pt, hacia arriba positivo

def anchura(y, dx):
    y = y - np.polyval(np.polyfit(np.arange(len(y)), y, 1), np.arange(len(y)))
    c = np.correlate(y, y, 'full')[len(y) - 1:]; c = c / c[0]
    k = np.argmax(c < np.exp(-1)); return k * dx

def tramos(x, y, x1, x2, largo=8.0):
    out = []; s = x1
    while s + largo <= x2:
        m = (x >= s) & (x < s + largo) & np.isfinite(y)
        if m.sum() > largo * Z * 0.9: out.append(anchura(y[m], 1 / Z))
        s += largo
    return out

res = {}
# 3B Patchy (dibujo 8): reposo antes de cada olor. Se buscan tramos planos: sin olor = y estable
x, y = raster(8)
np.savez(OUT + 'bm3B_patchy_mid.npz', x=x, y=y)
res['x3B_rango'] = [float(np.nanmin(x)), float(np.nanmax(x))]
# 3C Patchy (dibujos 28-31): antes del escalón y después
seg = {}
for k in (28, 29, 30, 31):
    xc, yc = raster(k); seg[k] = (xc, yc)
np.savez(OUT + 'bm3C_patchy_mid.npz', **{f'x{k}': seg[k][0] for k in seg}, **{f'y{k}': seg[k][1] for k in seg})
json.dump(res, open(OUT + 'bm3BC_ruido_escala.json', 'w'), indent=1)
print(res)

# ---------- análisis (se reejecuta sobre los .npz) ----------
PT_S_3B = (257.343 - 245.981 - 0.413) / 0.2      # barra «200 msec» de la 3B, centro a centro de las patitas (pt/s)
PT_S_3C = {'6 s': 7.197, '3 s': 2 * 7.197}        # barra «1 sec» de la 3C tal cual (6 s) o mal por 2 (3 s)
PLUMA = 0.413                                      # pt
def tau_1e(y, dt):
    n = np.arange(len(y)); y = y - np.polyval(np.polyfit(n, y, 1), n)
    c = np.correlate(y, y, 'full')[len(y) - 1:]; c = c / c[0]
    k = np.argmax(c < np.exp(-1)); return k * dt, float(np.std(y))
def box(y, n):
    if n <= 1: return y
    return np.convolve(y, np.ones(n) / n, 'valid')
b = np.load(OUT + 'bm3B_patchy_mid.npz'); xb, yb = b['x'], b['y']
seg3B = [(234.0, 261.5), (369.5, 399.0)]          # reposo antes y después del olor (pt de papel)
c = np.load(OUT + 'bm3C_patchy_mid.npz')
seg3C = [(472.0, 486.0), (532.0, 544.0)]          # antes del escalón y después (dejando 2 pt de relajación)
R = dict(pt_por_s_3B=PT_S_3B, pluma_s_3B=PLUMA / PT_S_3B, hip={})
for h, pts in PT_S_3C.items():
    pluma_3C = PLUMA / pts
    extra = max(1, int(round((pluma_3C - PLUMA / PT_S_3B) * PT_S_3B * Z)))   # caja que iguala la pluma de la 3C sobre la 3B
    t3B = []
    for a1, a2 in seg3B:
        m = (xb >= a1) & (xb < a2) & np.isfinite(yb)
        yy = box(yb[m], extra); t3B.append(tau_1e(yy, 1 / (Z * PT_S_3B)))
    t3C = []
    for k in (28, 29, 30, 31):
        xc, yc = c[f'x{k}'], c[f'y{k}']
        for a1, a2 in seg3C:
            m = (xc >= a1) & (xc < a2) & np.isfinite(yc)
            t3C.append(tau_1e(yc[m], 1 / (Z * pts)))
    R['hip'][h] = dict(pluma_3C_s=pluma_3C, caja_3B_px=extra,
                       tau_3B_s=[round(v[0], 4) for v in t3B], tau_3C_s=[round(v[0], 4) for v in t3C],
                       tau_3B_media=float(np.mean([v[0] for v in t3B])), tau_3C_media=float(np.mean([v[0] for v in t3C])),
                       tau_3C_sd=float(np.std([v[0] for v in t3C], ddof=1)))
json.dump(R, open(OUT + 'bm3BC_ruido_escala.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(R, indent=1, ensure_ascii=False))
