# RESERVA SELLADA R1 — lector de figuras. Barth-Maron 2023, Fig. 3B, trazo «Full», ruido en REPOSO
# (antes del olor). Lectura desde el VECTOR del PDF, mismo método que bm3C_leer.py.
# SOLO para banco/examen/ (nunca a la pizarra ni al técnico).
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I R1_leer.py
import json, numpy as np, warnings
warnings.filterwarnings('ignore')
import fitz
PDF = '~/proyectos/mosca-lecturas/pdf/Barth-Maron_2023.pdf'
OUT = '~/jarvis-hud/fly/fusion/ln/equipo/banco/examen/'
Z = 100
doc = fitz.open(PDF); pg = doc[4]; D = pg.get_drawings()
k = [i for i, d in enumerate(D) if len(d['items']) == 13381 and abs(d['rect'].x0 - 235.14) < 0.1][0]
# marcas del eje de la Full en la 3B: 5 rectángulos en x 231,64 (−20, −30, −40, −50, −60; rótulos −20/−40/−60)
tk = sorted([(d['rect'].y0 + d['rect'].y1) / 2 for d in D if d['items'][0][0] == 're'
             and abs(d['rect'].x0 - 231.641) < 0.05 and 150 < d['rect'].y0 < 205])
assert len(tk) == 5
etq = np.array([-20, -30, -40, -50, -60.0])
A = np.polyfit(etq, tk, 1); ppmV = -A[0]; res = np.array(tk) - np.polyval(A, etq)
def mV(y): return (y - A[1]) / A[0]
# barra «200 msec» (corchete, 12 segmentos) -> de centro a centro de las patitas; barra del olor (rectángulo)
kb = [i for i, d in enumerate(D) if len(d['items']) == 12 and abs(d['rect'].x0 - 245.981) < 0.05][0]
Bv = np.array([[p.x, p.y] for it in D[kb]['items'] for p in it[1:]])
pluma = 0.413
L_cen = (Bv[:, 0].max() - Bv[:, 0].min()) - pluma
pps = L_cen / 0.2                                    # pt por segundo
ko = [i for i, d in enumerate(D) if d['items'][0][0] == 're' and abs(d['rect'].x0 - 259.856) < 0.05 and abs(d['rect'].y0 - 109.337) < 0.05][0]
x_olor0, x_olor1 = D[ko]['rect'].x0, D[ko]['rect'].x1
# rasterizar solo el trazo
r = D[k]['rect']; ox, oy = r.x0 - 1, r.y0 - 1
nd = fitz.open(); npg = nd.new_page(width=r.width + 2, height=r.height + 2); sh = npg.new_shape()
for it in D[k]['items']:
    if it[0] == 'l': sh.draw_line(fitz.Point(it[1].x - ox, it[1].y - oy), fitz.Point(it[2].x - ox, it[2].y - oy))
    elif it[0] == 'c': sh.draw_bezier(*[fitz.Point(p.x - ox, p.y - oy) for p in it[1:]])
sh.finish(fill=(0, 0, 0), color=None, even_odd=False, closePath=False); sh.commit()
# solo la parte de antes del olor y un poco después (x de 235 a 275 pt): ahorra memoria (1 CPU, 1,8 GB)
XMAX = 275.0
pix = npg.get_pixmap(matrix=fitz.Matrix(Z, Z), colorspace=fitz.csGRAY, alpha=False, clip=fitz.Rect(0, 0, XMAX - ox, r.height + 2))
cov = 1.0 - np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width).astype(np.float32) / 255
t_ = cov > 0.5; hay = t_.any(0)
top = np.argmax(t_, 0); bot = cov.shape[0] - 1 - np.argmax(t_[::-1], 0)
x = ox + (np.arange(cov.shape[1]) + 0.5) / Z
Vs = mV(oy + top / Z); Vi = mV(oy + (bot + 1) / Z); Vm = (Vs + Vi) / 2
t = (x - x_olor0) / pps                                # t = 0 al empezar la barra del olor
t, Vs, Vi, Vm = t[hay], Vs[hay], Vi[hay], Vm[hay]
RP = pluma / 2 / pps                                   # media pluma en tiempo
tg = np.arange(t[0], t[-1], 0.001)
Vg = np.interp(tg, t, Vm); Vig = np.interp(tg, t, Vi); Vsg = np.interp(tg, t, Vs)
def est(a, b, V=Vg):
    m = (tg >= a) & (tg < b); return float(V[m].mean()), float(V[m].std()), float(np.median(V[m])), int(m.sum())
def acf(a, b, V=Vg, lags=(19, 38, 57, 95)):
    m = (tg >= a) & (tg < b); xx = V[m] - V[m].mean(); v = (xx * xx).mean()
    return [float((xx[:-L] * xx[L:]).mean() / v) if L < len(xx) else None for L in lags]
# emular la pluma de la Fig. 3C (elipse 28,7 ms × 0,36 mV) sobre la mitad de la 3B, para comparar con D13
def pluma3C(V, a=0.0287, b=0.36):
    n = int(round(a / 0.001)); taus = np.arange(-n, n + 1)
    e = b * np.sqrt(np.clip(1 - (taus * 0.001 / a) ** 2, 0, 1))
    S = np.full(len(V), -np.inf); I = np.full(len(V), np.inf)
    for tau, ee in zip(taus, e):
        sv = np.roll(V, -tau)
        S = np.maximum(S, sv + ee); I = np.minimum(I, sv - ee)
    return (S + I) / 2, I
t_ini = float(t[0]) + RP + 0.005; t_fin = -RP     # reposo: desde el inicio del trazo hasta la barra del olor
Vp, Vpi = pluma3C(Vg)
mp = (tg >= t_ini + 0.03) & (tg < t_fin - 0.03)   # sin bordes del filtro
# respuesta: primer instante tras la barra en que la mitad pasa de −50 mV
t_resp = float(tg[(tg > 0) & (Vg > -50)][0])
# tras el olor (no es reposo: posthiperpolarización), solo informativo
t_off = (x_olor1 - x_olor0) / pps
R1 = dict(
    reserva='R1 (SELLADA): ruido en reposo de la Full, Barth-Maron 2023 Fig. 3B (olor), trazo vectorial del PDF; 🟡',
    calibracion=dict(pt_por_mV=ppmV, residuo_marcas_pt_max=float(np.abs(res).max()), barra_200ms_centro_pt=L_cen,
                     s_por_pt=1 / pps, pluma_pt=pluma, pluma_mV=pluma / ppmV, pluma_ms=pluma / pps * 1e3,
                     columna_fina_ms=0.01 / pps * 1e3, pixel_fino_mV=0.01 / ppmV,
                     barra_olor_s=t_off, error_escala_tiempo='± 1,2 % (olor 1,975 s frente a 2 s del pie)'),
    ventana_reposo_s=[t_ini, t_fin], duracion_reposo_s=t_fin - t_ini,
    reposo_mitad=dict(zip(('media_mV', 'sd_mV', 'mediana_mV', 'n_ms'), est(t_ini, t_fin))),
    reposo_borde_inferior=dict(zip(('media_mV', 'sd_mV', 'mediana_mV', 'n_ms'), est(t_ini, t_fin, Vig))),
    reposo_borde_superior=dict(zip(('media_mV', 'sd_mV', 'mediana_mV', 'n_ms'), est(t_ini, t_fin, Vsg))),
    acf_mitad_19_38_57_95ms=acf(t_ini, t_fin),
    con_pluma_de_la_3C=dict(nota='la mitad de la 3B «dibujada» con la pluma de la 3C (elipse 28,7 ms × 0,36 mV); comparable con D13',
                            media_mV=float(Vp[mp].mean()), sd_mV=float(Vp[mp].std()), borde_inferior_mV=float(Vpi[mp].mean()),
                            acf_19_38_57_95ms=[float(np.corrcoef(Vp[mp][:-L], Vp[mp][L:])[0, 1]) for L in (19, 38, 57, 95)],
                            n_ms=int(mp.sum())),
    inicio_respuesta_s=t_resp,
    avisos=['ventana de reposo corta (≈ 0,45 s): la sd y la autocorrelación a 95 ms tienen error grande',
            'no consta que la célula de la 3B sea la misma que la de la 3C',
            'la pluma de la 3B es 7,5 ms (no 57 ms): sin emular la pluma, la sd no es comparable con D13'])
json.dump(R1, open(OUT + 'R1.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(R1, indent=1, ensure_ascii=False))
