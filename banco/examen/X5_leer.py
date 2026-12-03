# EXAMEN SELLADO X5 — lector de figuras. Barth-Maron 2023, Fig. S2A, fila «LN2F_b» (Full, R78F09-Gal4):
# 2 células × 2 olores (2-heptanona 10^-2, 2 s). Altura de los disparos en la ráfaga del principio del olor.
# La figura es una IMAGEN (799 × 1107 px dentro del PDF del suplemento, 2,77 px/pt); se renderiza la página
# con fondo blanco a 8 px/pt (≈ 2,9 px de render por píxel original) y se lee por columnas.
# SOLO para banco/examen/.
import json, numpy as np, warnings
warnings.filterwarnings('ignore')
import fitz
PDF = '~/proyectos/mosca-lecturas/patchy/figs_bm/mmc1.pdf'
OUT = '~/jarvis-hud/fly/fusion/ln/equipo/banco/examen/'
Z = 8; X0, Y0 = 95, 150
pg = fitz.open(PDF)[2]
pix = pg.get_pixmap(matrix=fitz.Matrix(Z, Z), clip=fitz.Rect(X0, Y0, 222, 222), colorspace=fitz.csGRAY)
a = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width).astype(float)
ink = np.clip((255 - a) / (255 - 40), 0, 1)
NATIVO = Z / (799 / (323.97 - 36.0))          # px de render por píxel original
# ---- barras del olor (fila 112, gris) ----
fila = a[110:116].mean(0) < 200
k = np.where(fila[170:])[0] + 170
runs = np.split(k, np.where(np.diff(k) > 2)[0] + 1)
barras = [(float(r[0]), float(r[-1] + 1)) for r in runs if len(r) > 50]
px_por_s = np.mean([b - a_ for a_, b in barras]) / 2.0
# ---- marcas del eje (columnas 154–160): −30 y −60 de cada subpanel ----
col = ink[:, 154:161].mean(1)
def cen(lo, hi):
    y = np.arange(lo, hi) + 0.5; w = col[lo:hi]; return float((w * y).sum() / w.sum())
mk = dict(sup=(cen(170, 180), cen(256, 266)), inf=(cen(389, 399), cen(475, 485)))
paneles = dict(sup=(122, 292), inf=(330, 534))   # sin las barras del olor (filas 108–117) ni la línea de la caja (fila 539)
x_eje = 166
R = dict(examen='X5 (SELLADO): Barth-Maron 2023 Fig. S2A, LN2F_b (Full), 2 células × 2 presentaciones de olor; altura de los disparos en la ráfaga; 🟡',
         calibracion=dict(px_render_por_pt=Z, px_render_por_px_original=NATIVO, barras_olor_px=barras, px_por_s=px_por_s,
                          ms_por_px_original=1000 / px_por_s * NATIVO),
         respuestas=[])
for nom, (r0, r1) in paneles.items():
    y30, y60 = mk[nom]; ppmV = (y60 - y30) / 30.0
    def mV(y): return -30 - (y - y30) / ppmV
    R['calibracion']['mV_por_px_original_' + nom] = NATIVO / ppmV
    sub = ink[r0:r1, x_eje:]
    hay = sub > 0.2
    xs = np.arange(x_eje, ink.shape[1])
    top = np.array([np.argmax(h) if h.any() else -1 for h in hay.T]) + r0
    bot = np.array([len(h) - 1 - np.argmax(h[::-1]) if h.any() else -1 for h in hay.T]) + r0
    Vt = mV(top.astype(float)); Vb = mV(bot.astype(float) + 1); Vm = (Vt + Vb) / 2
    for j, (b0, b1) in enumerate(barras):
        # base antes del olor: 0,5 s antes de la barra
        mpre = (xs > b0 - 0.6 * px_por_s) & (xs < b0 - 0.05 * px_por_s)
        base = float(np.median(Vm[mpre]))
        # inicio de la respuesta: primera columna tras la barra con borde inferior > base + 8 mV
        m = (xs > b0) & (xs < b1)
        on = xs[m][np.argmax(Vb[m] > base + 8)]
        t = (xs - on) / px_por_s
        rafaga = (t >= 0) & (t < 0.40)
        meseta = (t >= 0.6) & (t < 1.6)
        mes = float(np.median(Vm[meseta]))
        # picos del borde superior en la ráfaga (máximos locales separados ≥ 2 px originales)
        idx = np.where(rafaga)[0]
        picos = [i for i in idx[1:-1] if Vt[i] >= Vt[i - 1] and Vt[i] > Vt[i + 1]]
        alt_pt = [float(Vt[i] - Vb[i]) for i in picos]                 # pico − valle en la misma columna
        alt_mes = [float(Vt[i] - mes) for i in picos]
        R['respuestas'].append(dict(celula=('1' if nom == 'sup' else '2'), olor=j + 1, base_antes_mV=base,
                                    inicio_respuesta_tras_barra_s=float((on - b0) / px_por_s),
                                    meseta_0p6_1p6_mV=mes, max_borde_sup_rafaga_mV=float(Vt[rafaga].max()),
                                    n_picos_borde_sup=len(picos),
                                    pico_menos_valle_mV=dict(mediana=float(np.median(alt_pt)), p90=float(np.percentile(alt_pt, 90)), max=float(max(alt_pt))),
                                    pico_sobre_meseta_mV=dict(mediana=float(np.median(alt_mes)), max=float(max(alt_mes))),
                                    espesor_columna_meseta_mV=float(np.median((Vt - Vb)[meseta]))))
json.dump(R, open(OUT + 'X5.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(R, indent=1, ensure_ascii=False))
