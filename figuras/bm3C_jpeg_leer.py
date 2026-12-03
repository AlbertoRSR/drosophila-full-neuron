# Lector de figuras — Barth-Maron 2023, Fig. 3C: SEGUNDO MÉTODO, independiente del vector.
# Fuente: JPEG de alta resolución del editor (Cell Reports, gr3_lrg.jpg, 3333 x 1994), que tiene
# OTRA maquetación que el PDF (paneles recolocados, otra escala de dibujo). Se decodifica con
# ffmpeg a gris crudo (sin PIL) y se mide con métodos distintos a los del vector:
#   - escalas por centroides de gris (marcas del eje, patitas de la barra «1 sec»);
#   - saltos del escalón y disparos por el centroide HORIZONTAL de la tinta en las filas
#     que solo cruza el trazo vertical (no por los bordes de la pluma como en el vector).
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I bm3C_jpeg_leer.py
import json, subprocess, numpy as np
JPG = '~/proyectos/mosca-lecturas/patchy/figs_bm/gr3_lrg.jpg'
OUT = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
W, H = 3333, 1994
raw = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', JPG, '-f', 'rawvideo', '-pix_fmt', 'gray', '-'],
                     capture_output=True, check=True, stdin=subprocess.DEVNULL).stdout
a = np.frombuffer(raw, np.uint8).reshape(H, W).astype(float)
PAPEL, TINTA = 255.0, 40.0                     # gris del papel y de la tinta negra (medidos: 255 y 39–41)
d = np.clip((PAPEL - a) / (PAPEL - TINTA), 0, 1)   # oscuridad 0..1

# ---- eje de voltaje: 4 marcas (0, −20, −40, −60) a la izquierda del eje (x 2812–2822) ----
prof = d[520:800, 2812:2822].mean(1)
filas = np.arange(520, 800) + 0.5
ticks = []
for c in (541, 621, 700, 780):
    m = (filas > c - 4) & (filas < c + 5)
    ticks.append(float((prof[m] * filas[m]).sum() / prof[m].sum()))
etq = np.array([0, -20, -40, -60.0])
A = np.polyfit(etq, ticks, 1); px_por_mV = -A[0]; res_ticks = np.array(ticks) - np.polyval(A, etq)
def mV(y): return (y - A[1]) / A[0]
grosor_tick = float(d[530:552, 2812:2822].mean(1).sum())     # alto de tinta de una marca (px)

# ---- barra «1 sec»: corchete (filas 802–808, x 3258–3310) ----
xs = np.arange(3240, 3333) + 0.5
horiz = d[802:805, 3240:3333].mean(0)           # tramo horizontal
def borde(p, x, subida):
    k = np.where(p > 0.5)[0]; i = k[0] if subida else k[-1]
    j = i - 1 if subida else i + 1
    return float(x[j] + (0.5 - p[j]) / (p[i] - p[j]) * (x[i] - x[j]))
x_ext0, x_ext1 = borde(horiz, xs, True) - 0.5, borde(horiz, xs, False) + 0.5   # bordes exteriores (umbral 0,5 en el píxel)
L_ext = float(horiz.sum())                      # largo exterior por integral de tinta (px)
pat = d[805:809, 3240:3333].mean(0)
izq = (xs < 3285); der = ~izq
c_izq = float((pat[izq] * xs[izq]).sum() / pat[izq].sum()); c_der = float((pat[der] * xs[der]).sum() / pat[der].sum())
pluma_pat = float(pat[izq].sum())                # ancho de una patita (= grosor de la pluma, px)
L_cen = c_der - c_izq                            # de centro a centro de las patitas
px_por_s = L_cen

# ---- línea de corriente (gris claro, filas 441–465): flancos por centroide horizontal ----
g = np.clip((PAPEL - a[447:460, 2826:3333]) / (PAPEL - a[447:460, 2826:3333].min()), 0, 1)
xg = np.arange(2826, 3333) + 0.5
pg = g.mean(0)
fl = []
for lo, hi in ((2900, 2960), (3220, 3260)):
    m = (xg > lo) & (xg < hi); fl.append(float((pg[m] * xg[m]).sum() / pg[m].sum()))
x_on_corr, x_off_corr = fl

# ---- traza de la Full: x de 2828 a 3332; filas 470–757 (debajo empieza el rótulo «1 sec») ----
y0, y1 = 470, 757
T = d[y0:y1, 2828:3333]
xt = np.arange(2828, 3333) + 0.5; yt = np.arange(y0, y1) + 0.5
def x_vertical(fila_a, fila_b, x_lo, x_hi):
    """centroide horizontal de la tinta en las filas [fila_a, fila_b) entre x_lo y x_hi (px)"""
    ia, ib = int(fila_a - y0), int(fila_b - y0)
    m = (xt > x_lo) & (xt < x_hi)
    sub = T[ia:ib][:, m]; w = sub.sum(1)
    xc = (sub * xt[m]).sum(1) / np.maximum(w, 1e-9)
    ok = w > 0.5
    return float(np.mean(xc[ok])), float(np.std(xc[ok])), int(ok.sum())
def fila(v): return float(np.polyval(A, v))
# saltos del escalón: filas entre −38 y −31 mV (solo las cruza la línea vertical del salto)
xon, sdon, non = x_vertical(fila(-31), fila(-38), 2900, 2935)
xoff, sdoff, noff = x_vertical(fila(-27), fila(-33), 3220, 3245)
# disparos: filas entre −12 y −3 mV (subida y bajada caben en la pluma)
fa, fb = fila(-3), fila(-12)
cols = T[int(fa - y0):int(fb - y0)].sum(0)
k = np.where(cols > 1.0)[0]
grupos = np.split(k, np.where(np.diff(k) > 2)[0] + 1)
disp = []
for gq in grupos:
    xc, sdc, n = x_vertical(fa, fb, xt[gq[0]] - 3, xt[gq[-1]] + 3)
    # pico: fila más alta con tinta > 0,5 en esas columnas (borde superior) + media pluma
    sub = T[:, max(gq[0] - 3, 0):gq[-1] + 4]
    rr = np.where(sub.max(1) > 0.5)[0][0]
    p0 = sub.max(1)[rr - 1] if rr > 0 else 0.0
    y_top = yt[rr] - 0.5 + (1 - (sub.max(1)[rr] - 0.5) / max(sub.max(1)[rr] - p0, 1e-9)) * 0 # borde ≈ fila
    disp.append(dict(x_px=xc, t_s=(xc - xon) / px_por_s, sd_px=sdc, filas=n,
                     V_borde_sup_mV=float(mV(yt[rr] - 0.5))))
# perfiles por columna (mitad de la tinta) para voltajes de comprobación
top = np.full(len(xt), np.nan); bot = np.full(len(xt), np.nan); cen = np.full(len(xt), np.nan)
for j in range(len(xt)):
    c = T[:, j]; k2 = np.where(c > 0.5)[0]
    if len(k2) == 0: continue
    top[j] = yt[k2[0]] - 0.5; bot[j] = yt[k2[-1]] + 0.5
    cen[j] = (c * yt).sum() / c.sum()
tt = (xt - xon) / px_por_s
Vm = mV((top + bot) / 2); Vi = mV(bot); Vc = mV(cen)
td = np.array([q['t_s'] for q in disp])
lejos = np.all(np.abs(tt[:, None] - td[None, :]) > 0.06, axis=1)
def est(t0, t1, V):
    m = (tt >= t0) & (tt < t1) & lejos & np.isfinite(V); return float(np.nanmean(V[m])), float(np.nanstd(V[m])), int(m.sum())
R = dict(
    fuente=JPG, metodo='JPEG del editor, gris crudo por ffmpeg; escalas por centroides; tiempos por centroide horizontal de los trazos verticales',
    calibracion=dict(px_por_mV=px_por_mV, mV_por_px=1 / px_por_mV, residuos_marcas_px=res_ticks.tolist(), y_marcas_px=ticks,
                     grosor_marca_px=grosor_tick, pluma_mV=grosor_tick / px_por_mV,
                     barra_1s_px=dict(centro_a_centro=L_cen, exterior_umbral=x_ext1 - x_ext0, exterior_integral=L_ext, pluma_patita=pluma_pat),
                     s_por_px=1 / px_por_s, ms_por_px=1000 / px_por_s),
    escalon=dict(x_salto_subida_px=xon, sd_px=sdon, filas=non, x_salto_bajada_px=xoff, sd_bajada_px=sdoff, filas_bajada=noff,
                 duracion_voltaje_s=(xoff - xon) / px_por_s,
                 duracion_voltaje_barra_exterior_s=(xoff - xon) / L_ext,
                 x_corriente_px=[x_on_corr, x_off_corr], duracion_corriente_s=(x_off_corr - x_on_corr) / px_por_s,
                 corriente_menos_voltaje_inicio_s=(x_on_corr - xon) / px_por_s),
    disparos=disp,
    D1_mitad=est(-1.8, -0.04, Vm), D1_inf=est(-1.8, -0.04, Vi), D1_centroide=est(-1.8, -0.04, Vc),
    D3_mitad=est(0.3, 5.5, Vm), D3_inf=est(0.3, 5.5, Vi), D3_centroide=est(0.3, 5.5, Vc))

# ---- comprobación de la escala con la Fig. 3B del mismo JPEG: barra del olor (2 s según el pie) ----
#      frente a su barra «200 msec» (corchete, patitas de centro a centro)
xb = np.arange(1220, 1370) + 0.5
pb = d[807:811, 1220:1370].mean(0)
iz = xb < 1300
c1 = float((pb[iz] * xb[iz]).sum() / pb[iz].sum()); c2 = float((pb[~iz] * xb[~iz]).sum() / pb[~iz].sum())
xo = np.arange(1300, 2160) + 0.5
po = d[55:64, 1300:2160].mean(0)
L_olor = float(po.sum())                         # largo de la barra del olor por integral (px; es un rectángulo relleno)
R['comprobacion_3B'] = dict(barra_200ms_centro_px=c2 - c1, barra_olor_px=L_olor,
                            olor_s=L_olor / (c2 - c1) * 0.2, pie_dice_s=2.0)
json.dump(R, open(OUT + 'bm3C_jpeg.json', 'w'), indent=1, ensure_ascii=False)
np.savez_compressed(OUT + 'bm3C_jpeg_traza.npz', t=tt, V_mit=Vm, V_inf=Vi, V_sup=mV(top), V_cen=Vc)
print(json.dumps(R, indent=1, ensure_ascii=False))
