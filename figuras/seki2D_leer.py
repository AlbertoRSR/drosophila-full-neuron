# Lector de figuras — Seki et al. 2010 (J Neurophysiol 104), Fig. 2D1: NP2426_class1 #1, escalones +30/+50/+70 pA.
# La figura del PDF es VECTORIAL: cada trazo es una LÍNEA (polilínea de 0,421 pt), no un contorno relleno.
# PERO la polilínea viene de un programa que la diezmó por columnas: ≈ 1040 columnas de x (0,056 pt =
# 2,87 ms) y en cada columna 2–4 vértices (primero/mín./máx./último) con y cuantizada a 0,06 pt (≈ 0,155 mV).
# Se lee por columnas: borde superior (máx.), inferior (mín.) y mitad, como un ráster de 2,87 ms × 0,155 mV
# SIN pluma (el grosor de la línea no se suma porque se leen las coordenadas, no la tinta).
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I seki2D_leer.py
import json, numpy as np, warnings
warnings.filterwarnings('ignore')
import fitz
PDF = '~/proyectos/mosca-lecturas/pdf/Seki_2010.pdf'
OUT = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
doc = fitz.open(PDF); pg = doc[4]; D = pg.get_drawings()
def busca(n, x0, y0):
    return [d for d in D if len(d['items']) == n and abs(d['rect'].x0 - x0) < 0.05 and abs(d['rect'].y0 - y0) < 0.05][0]
eje = busca(18, 54.93, 549.73)
tr = {'+70pA': busca(2576, 63.94, 551.29), '+50pA': busca(3440, 63.94, 592.17), '+30pA': busca(3715, 63.94, 634.0)}
barra = busca(1, 63.94, 663.69)
# marcas del eje: segmentos horizontales cortos del dibujo del eje
mk = sorted([(it[1].y + it[2].y) / 2 for it in eje['items'] if it[0] == 'l' and abs(it[1].y - it[2].y) < 1e-3])
mk = np.array(mk)
# rótulos (de pg.get_text): cada sub-eje tiene 40, 20, 0, −20, −40 de arriba abajo; 15 marcas
grupos = {'+70pA': mk[0:5], '+50pA': mk[5:10], '+30pA': mk[10:15]}
etq = np.array([40, 20, 0, -20, -40.0])
x_b0, x_b1 = barra['rect'].x0, barra['rect'].x1
pps = (x_b1 - x_b0) / 3.0                      # barra «3s» (línea de 0,421 pt con extremos rectos: largo = largo dibujado)
def lee(d):
    P = []                                     # los dos extremos de cada segmento (la polilínea tiene saltos)
    for it in d['items']:
        P.append((it[1].x, it[1].y)); P.append((it[2].x, it[2].y))
    return np.array(P)
def acf(x, lags):
    x = x - x.mean(); v = (x * x).mean()
    return [float((x[:-L] * x[L:]).mean() / v) for L in lags]
def pluma3C(V, dt=0.001, a=0.0287, b=0.36):
    n = int(round(a / dt)); taus = np.arange(-n, n + 1)
    e = b * np.sqrt(np.clip(1 - (taus * dt / a) ** 2, 0, 1))
    S = np.full(len(V), -np.inf); I = np.full(len(V), np.inf)
    for tau, ee in zip(taus, e):
        sv = np.roll(V, -tau); S = np.maximum(S, sv + ee); I = np.minimum(I, sv - ee)
    return (S + I) / 2
R = dict(figura='Seki et al. 2010, Fig. 2D1 (NP2426_class1, neurona #1), PDF vectorial pág. 5', clase='🟡 leído de figura',
         voltajes='SIN corregir (como en la figura)', t0='t = 0 en el inicio de la barra «3s» (= inicio del trazo)')
R['calibracion'] = dict(pt_por_s=pps, ms_por_pt=1e3 / pps, barra_3s_pt=x_b1 - x_b0, grosor_linea_pt=tr['+30pA']['width'],
                        nota_pluma='trazo = polilínea de grosor 0,421 pt con extremos rectos: los vértices son la señal; la pluma no filtra nada')
for nombre, d in tr.items():
    P = lee(d)
    A = np.polyfit(etq, grupos[nombre], 1); res = grupos[nombre] - np.polyval(A, etq)
    xr = np.round(P[:, 0], 3); ux = np.unique(xr)
    ymin = np.array([P[xr == u, 1].min() for u in ux]); ymax = np.array([P[xr == u, 1].max() for u in ux])
    t = (ux - x_b0) / pps
    Vsup = (ymin - A[1]) / A[0]; Vinf = (ymax - A[1]) / A[0]; V = (Vsup + Vinf) / 2
    dt = np.diff(t)
    q = float(np.median(np.diff(np.unique(np.round(P[:, 1], 3)))))       # paso de la cuantización en y (pt)
    # disparos: columnas cuyo borde superior pasa de 0 mV (rachas)
    up = np.where(Vsup >= 0)[0]
    tdisp = np.array([t[g[np.argmax(Vsup[g])]] for g in np.split(up, np.where(np.diff(t[up]) > 0.010)[0] + 1)]) if len(up) else np.array([])
    # malla uniforme de 1 ms (interpolación de la mitad de columna)
    tg = np.arange(t[0], t[-1], 0.001); Vg = np.interp(tg, t, V)
    lejos = np.all(np.abs(tg[:, None] - tdisp[None, :]) > 0.15, axis=1) if len(tdisp) else np.ones(len(tg), bool)
    info = dict(n_vertices=len(P), n_columnas=len(ux), columna_ms=dict(mediana=float(np.median(dt) * 1e3), min=float(dt.min() * 1e3), max=float(dt.max() * 1e3)),
                espesor_columna_mediano_mV=float(np.median(Vsup - Vinf)),
                mV_por_pt=1 / -A[0] if A[0] < 0 else 1 / A[0], residuo_marcas_pt_max=float(np.abs(res).max()),
                cuantizacion_y_mV=q / abs(A[0]), t_inicio_s=float(t[0]), t_fin_s=float(t[-1]),
                V_min_mV=float(V.min()), nota_min='el trazo se corta en −40 mV (borde del eje): no hay línea base antes del escalón',
                disparos_s=[round(float(x), 3) for x in tdisp], n_disparos=int(len(tdisp)))
    # tramos sin disparos: a partir de 0,15 s después del último disparo temprano, hasta 2,9 s; sin ±150 ms de disparos aislados
    tard = tdisp[tdisp < 0.6]
    t_a = (tard.max() + 0.3) if len(tard) else 0.3
    for etiqueta, (a, b) in {'meseta': (t_a, 2.9), 'segunda_mitad': (1.5, 2.9)}.items():
        m = (tg >= a) & (tg < b) & lejos
        if m.sum() < 200:
            info[etiqueta] = 'sin tramo sin disparos'; continue
        x = Vg[m]
        # tendencia lineal (la meseta puede bajar despacio)
        cf = np.polyfit(tg[m], x, 1); xr = x - np.polyval(cf, tg[m])
        # ruido con la pluma de la Fig. 3C (para comparar con D6/D13 de Barth-Maron)
        mm = (tg >= a + 0.03) & (tg < b - 0.03)
        Vp = pluma3C(Vg[(tg >= a) & (tg < b)])[(tg[(tg >= a) & (tg < b)] >= a + 0.03) & (tg[(tg >= a) & (tg < b)] < b - 0.03)]
        cont = (np.all(lejos[(tg >= a) & (tg < b)]))
        mc = (t >= a) & (t < b) & (np.all(np.abs(t[:, None] - tdisp[None, :]) > 0.15, axis=1) if len(tdisp) else True)
        xc = V[mc]
        info[etiqueta] = dict(ventana_s=[round(a, 3), b], n_ms=int(m.sum()), media_mV=float(x.mean()), sd_mV=float(x.std()),
                              sd_columnas_mV=float(xc.std()), media_borde_inf_mV=float(Vinf[mc].mean()), media_borde_sup_mV=float(Vsup[mc].mean()),
                              espesor_columna_medio_mV=float((Vsup - Vinf)[mc].mean()),
                              sd_sin_tendencia_mV=float(xr.std()), pendiente_mV_por_s=float(cf[0]),
                              acf_19_38_57_95ms=acf(x, (19, 38, 57, 95)) if cont else 'tramo con huecos: ver acf del tramo continuo',
                              con_pluma_3C=dict(sd_mV=float(Vp.std()), acf_19_38_57_95ms=acf(Vp, (19, 38, 57, 95))) if cont else None)
    R[nombre] = info
json.dump(R, open(OUT + 'seki2D_ruido.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(R, indent=1, ensure_ascii=False))
