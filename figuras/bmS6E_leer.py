# Lector de figuras — Barth-Maron 2023, Fig. S6E (tasa de disparo de las Full, olor de 2 s)
# La figura S6 del suplemento (mmc1.pdf, pág. 7) es UNA IMAGEN JPEG de 1465 x 719 px
# puesta en 527,5 x 259,0 pt  ->  2,78 px nativos por punto. No hay vector: la resolución
# real es la del JPEG. Se rasteriza la página a 8 px/pt solo para leer con comodidad
# (1 px nativo = 2,88 px aquí) y se mide la traza NEGRA (media de las 6 Full).
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I -W ignore bmS6E_leer.py   (< 200 MB)
import json, numpy as np, fitz

PDF = '~/proyectos/mosca-lecturas/ciego_barth/Barth-Maron_2023_mmc1_suplemento.pdf'
OUT = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
Z = 8
CLIP = fitz.Rect(380, 200, 520, 300)
NATIVO = 1465 / (570.185 - 42.725)          # px nativos por pt
pg = fitz.open(PDF)[6]
pix = pg.get_pixmap(matrix=fitz.Matrix(Z, Z), clip=CLIP, colorspace=fitz.csRGB)
a = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width, 3).astype(float).mean(2)
H, W = a.shape

# --- eje vertical de las Full: columna oscura larga en x < 120
cols = [(x, (a[250:700, x] < 128).sum()) for x in range(0, 120)]
xe = max(cols, key=lambda c: c[1])[0]
# marcas del eje: filas oscuras justo a la izquierda del eje (x-8..x-1)
izq = (a[:, xe - 8:xe] < 128).sum(1)
filas = np.where(izq >= 4)[0]
grupos = np.split(filas, np.where(np.diff(filas) > 3)[0] + 1)
marcas = sorted([g.mean() for g in grupos if len(g) > 0])
assert len(marcas) == 2, marcas            # 50 (arriba) y 0 (abajo)
y50, y0 = marcas
px_hz = (y0 - y50) / 50.0
grosor_marca = np.mean([len(g) for g in grupos])

# --- barra del olor (2 s): filas muy oscuras y anchas encima del panel Full
barra = (a[200:260, 100:330] < 80)
fb = np.where(barra.sum(1) > 100)[0]
yb = 200 + fb.mean()
xb = np.where(barra[fb].any(0))[0] + 100
xb0, xb1 = xb.min(), xb.max()
px_s = (xb1 - xb0) / 2.0                    # el olor dura 2 s (pie de la figura)

# --- traza negra de la media: píxeles < 70 (los grises de las células sueltas están en 150-215)
def t_de_x(x): return (x - xb0) / px_s
def hz_de_y(y): return (y0 - y) / px_hz
traza = []
for x in range(xe + 3, 395):          # 395: antes del rótulo «50» del panel de al lado
    col = a[260:int(y0) + 6, x]
    ys = np.where(col < 70)[0] + 260
    if len(ys):
        traza.append((x, ys.min(), ys.max(), ys.mean()))
traza = np.array(traza)
t = t_de_x(traza[:, 0]); r_cen = hz_de_y(traza[:, 3]); r_sup = hz_de_y(traza[:, 1]); r_inf = hz_de_y(traza[:, 2])

ip = int(np.argmax(np.where(t < 0.5, r_sup, -1)))
plano = (t > 1.3) & (t < 1.95)
grosor_hz = float(np.median(r_sup[plano] - r_inf[plano]))     # grosor de la traza negra en el tramo plano

# --- envolvente de las 6 células sueltas (gris): cualquier píxel < 200 en la columna
env = {}
for x in range(xe + 12, 395):        # xe+12: deja fuera la marca del eje
    ys = np.where(a[262:int(y0) + 3, x] < 200)[0] + 262
    if len(ys): env[x] = (hz_de_y(ys.max()), hz_de_y(ys.min()))
def envolvente(t1, t2):
    xs = [x for x in env if t1 <= t_de_x(x) <= t2]
    return (float(min(env[x][0] for x in xs)), float(max(env[x][1] for x in xs)))

# --- errores de tiempo
dt_px = Z / NATIVO / px_s                    # 1 px nativo en s
grosor_barra_s = float(len(fb)) / px_s       # si los extremos de la barra fueran cuadrados, el inicio se correría media barra
err_escala = 0.04                            # ± 4 % en px/s (remates de la barra; la media de LN al azar dura 168 px de 175)
def cruce(nivel):                            # primer instante (interpolado) en que la media cruza «nivel» subiendo
    k = np.where(r_cen >= nivel)[0][0]
    return float(np.interp(nivel, [r_cen[k-1], r_cen[k]], [t[k-1], t[k]]))
refs = {
  'barra':     dict(t0=0.0, err=float(np.hypot(dt_px, grosor_barra_s / 2)), que='inicio de la barra del olor (válvula)'),
  'arranque':  dict(t0=cruce(5.0), err=float(dt_px), que='la media (Hanning 150 ms) cruza 5 Hz al subir'),
  'mitad_pico':dict(t0=cruce(r_sup[ip] / 2), err=float(dt_px), que='la media cruza la mitad del pico al subir'),
}
def valor(ts, ref):
    t0 = refs[ref]['t0']; dt = float(np.sqrt(refs[ref]['err']**2 + dt_px**2 + (err_escala * ts)**2))
    tc = t0 + ts
    m = (t >= tc - dt) & (t <= tc + dt)
    return dict(t_figura=round(tc, 3), hz=round(float(np.interp(tc, t, r_cen)), 2),
                banda=[round(float(r_inf[m].min()), 2), round(float(r_sup[m].max()), 2)], dt=round(dt, 3),
                celulas=[round(v, 1) for v in envolvente(tc - 0.017, tc + 0.017)])
def sostenido(ref, t1=1.3, t2=2.0):
    t0 = refs[ref]['t0']; m = (t >= t0 + t1) & (t <= min(t0 + t2, 2.0))
    return dict(media=round(float(r_cen[m].mean()), 2), max_borde=round(float(r_sup[m].max()), 2),
                celulas=[round(v, 1) for v in envolvente(t0 + t1, min(t0 + t2, 2.0))])
fin = (t > 1.5) & (t < 2.0)
res = dict(
    fuente='Barth-Maron 2023 mmc1 pág. 7, Fig. S6E (JPEG 1465x719 en la página; 2,78 px nativos/pt)',
    lectura_a_px_por_pt=Z, px_nativo_en_lectura=Z / NATIVO,
    eje=dict(x_eje=int(xe), y_0=float(y0), y_50=float(y50), px_por_hz=float(px_hz), hz_por_px_nativo=float(Z / NATIVO / px_hz),
             techo_panel_hz=float(hz_de_y(min(v for x in env for v in [y0 - env[x][1] * px_hz])))),
    tiempo=dict(barra_x0=int(xb0), barra_x1=int(xb1), px_por_s=float(px_s), s_por_px_nativo=float(dt_px), grosor_barra_s=grosor_barra_s),
    grosor_traza_hz=grosor_hz,
    reposo=dict(hz=float(np.median(r_cen[t < -0.2])), hz_max_borde=float(r_sup[t < -0.05].max()), celulas=envolvente(-1.0, -0.05)),
    pico=dict(t_barra=float(t[ip]), hz_media_borde_sup=float(r_sup[ip]), celulas_max=envolvente(0.0, 0.5)[1]),
    referencias=refs,
    puntos={ref: {str(s): valor(s, ref) for s in (0.3, 0.55, 0.9)} for ref in refs},
    sostenido_1_3_a_2={ref: sostenido(ref) for ref in refs},
    cociente_fin_pico=float(np.mean(r_cen[fin]) / r_sup[ip]),
)
np.savez(OUT + 'bmS6E_traza.npz', t=t, hz=r_cen, hz_sup=r_sup, hz_inf=r_inf)
json.dump(res, open(OUT + 'bmS6E.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(res, indent=1, ensure_ascii=False))
