# Lector de figuras — análisis de la traza vectorial de la Fig. 3C (Barth-Maron 2023)
# Entrada: bm3C_traza_vector.npz y bm3C_calibracion.json (de bm3C_leer.py)
# Salida: bm3C.json (números) y texto por pantalla.
import json, numpy as np
F = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
cal = json.load(open(F + 'bm3C_calibracion.json'))
z = np.load(F + 'bm3C_traza_vector.npz')
t, Vs, Vi, Vm, Vc, esp = z['t'], z['V_sup'], z['V_inf'], z['V_mit'], z['V_cen'], z['espesor_mV']
ppmV, pps = cal['pt_por_mV'], cal['barra_centro_pt']
RP = cal['grosor_tick_pt'] / 2 / pps      # media pluma en tiempo (s): la tinta se extiende ±RP alrededor de la línea
def cruce(V, t0, t1, nivel, baja):
    m = np.where((t > t0) & (t < t1))[0]
    s = (V[m] < nivel) if baja else (V[m] > nivel)
    k = np.argmax(s); return float(t[m][k])
def salto(ta, tb, nivel, baja):
    # instante de un salto = media de (cruce del borde que se adelanta + RP) y (cruce del que se retrasa − RP)
    if not baja:   # subida: el borde superior se adelanta RP, el inferior se retrasa RP
        c1 = cruce(Vs, ta, tb, nivel, False) + RP; c2 = cruce(Vi, ta, tb, nivel, False) - RP
    else:          # bajada: el inferior se adelanta, el superior se retrasa
        c1 = cruce(Vi, ta, tb, nivel, True) + RP; c2 = cruce(Vs, ta, tb, nivel, True) - RP
    return (c1 + c2) / 2, abs(c1 - c2) / 2
t_on_v, e_on_v = salto(-0.2, 0.2, -36.0, False)
t_off_v, e_off_v = salto(5.95, 6.2, -34.0, True)
T0_CORR = 0.0
t = t - t_on_v          # ORIGEN DE TIEMPOS = salto del VOLTAJE al empezar el escalón
dt_col = 0.01 / pps            # s por columna de la rasterización fina
dV_px = 0.01 / ppmV            # mV por píxel fino
pluma_mV = cal['grosor_tick_pt'] / ppmV
R = {}
R['calibracion'] = dict(mV_por_pt=1 / ppmV, s_por_pt=1 / pps, columna_fina_ms=dt_col * 1e3,
                        pixel_fino_mV=dV_px, pluma_ejes_mV=pluma_mV,
                        error_escala_mV_rel=max(abs(np.array(cal['residuos_ticks_pt']))) / (3 * 11.4357),
                        barra_1s_pt=dict(exterior=cal['barra_ext_pt'], centro=cal['barra_centro_pt'], interior=cal['barra_int_pt']))
# --- escalón (de la línea de la corriente) ---
dur_c = (cal['x_off_pt'] - cal['x_on_pt']) / pps
dur_ext = (cal['x_off_pt'] - cal['x_on_pt']) / cal['barra_ext_pt']
dur_int = (cal['x_off_pt'] - cal['x_on_pt']) / cal['barra_int_pt']
# --- flancos en el VOLTAJE: mayor salto de la mitad en ±0,3 s del flanco de la corriente ---
def flanco(t0, signo):
    m = (t > t0 - 0.3) & (t < t0 + 0.3)
    tt, vv = t[m], Vm[m]
    # tiempo en que la mitad cruza el punto medio entre antes (−0,1..−0,03) y después (+0,03..+0,1)
    a = np.median(Vm[(t > t0 - 0.12) & (t < t0 - 0.04)]); b = np.median(Vm[(t > t0 + 0.04) & (t < t0 + 0.12)])
    h = (a + b) / 2
    s = np.sign(vv - h); k = np.where(np.diff(s) != 0)[0]
    return tt[k], a, b
on_v, a_on, b_on = flanco(0.0, 1)
off_v, a_off, b_off = flanco(t_off_v - t_on_v, -1)
R['escalon'] = dict(origen='t = 0 en el salto del voltaje al empezar el escalón',
                    salto_voltaje_inicio_respecto_linea_corriente_s=t_on_v, error_inicio_s=e_on_v,
                    salto_voltaje_fin_s=t_off_v - t_on_v, error_fin_s=e_off_v,
                    duracion_segun_voltaje_s=t_off_v - t_on_v,
                    inicio_corriente_s=-t_on_v, fin_corriente_s=dur_c - t_on_v, media_pluma_ms=RP * 1e3,
                    duracion_s=dur_c, duracion_con_barra_exterior_s=dur_ext, duracion_con_barra_interior_s=dur_int,
                    semiancho_flanco_corriente_s=cal['flanco_on_semiancho_pt'] / pps,
                    cruces_voltaje_inicio_s=on_v.tolist(), cruces_voltaje_fin_s=off_v.tolist(),
                    traza_desde_s=float(t[0]), traza_hasta_s=float(t[-1]))
# --- pluma ---
R['pluma'] = dict(espesor_minimo_mV=float(np.percentile(esp, 1)), espesor_p5_mV=float(np.percentile(esp, 5)),
                  espesor_mediana_mV=float(np.median(esp)), pluma_ejes_mV=pluma_mV)
# --- disparos: rachas con borde superior > −10 mV ---
arriba = Vs > -10
idx = np.where(arriba)[0]
grupos = np.split(idx, np.where(np.diff(idx) > 3)[0] + 1) if len(idx) else []
disp = []
for g in grupos:
    j = g[np.argmax(Vs[g])]
    jm = g[np.argmax(Vm[g])]
    ancho = (g[-1] - g[0] + 1) * dt_col
    # base local: mediana de la mitad 30–10 ms antes
    base = np.median(Vm[(t > t[j] - 0.100) & (t < t[j] - 0.040)])   # fuera de la pluma
    banda = g[esp[g] > 15]                                           # método 2: centro de la banda alta
    t_banda = float((t[banda[0]] + t[banda[-1]]) / 2) if len(banda) else float('nan')
    ancho_banda = float((t[banda[-1]] - t[banda[0]]) * 1e3) if len(banda) else float('nan')
    pico = Vs[j] - pluma_mV / 2            # vértice del trazo (quita media pluma)
    # anchura a media altura sobre la base (de la mitad del trazo)
    mh = base + (pico - base) / 2
    m = (t > t[j] - 0.02) & (t < t[j] + 0.02) & (Vm > mh)
    disp.append(dict(t_pico_s=float(t[j]), t_banda_s=t_banda, ancho_banda_ms=ancho_banda, t_pico_mitad_s=float(t[jm]), V_pico_mV=float(pico),
                     base_previa_mV=float(base), altura_sobre_base_mV=float(pico - base),
                     ancho_sobre_menos10_ms=ancho * 1e3))
R['disparos'] = disp
# --- ventanas ---
td = np.array([d['t_pico_s'] for d in disp])
def lejos(tt, marg=0.060):
    return np.all(np.abs(tt[:, None] - td[None, :]) > marg, axis=1) if len(td) else np.ones(len(tt), bool)
def ventana(a, b, excl=True):
    m = (t >= a) & (t < b)
    if excl: m &= lejos(t)
    return m
# rejilla uniforme de 1 ms con la mitad y los bordes (para ruido)
tg = np.arange(t[0], t[-1], 0.001)
Vg = np.interp(tg, t, Vm); Vig = np.interp(tg, t, Vi); Vsg = np.interp(tg, t, Vs); Vcg = np.interp(tg, t, Vc)
lg = lejos(tg)
def est(a, b, V=Vg):
    m = (tg >= a) & (tg < b) & lg
    return float(V[m].mean()), float(V[m].std()), int(m.sum())
def acf(a, b, lags_ms=(19, 38, 57, 95), V=Vg):
    m = (tg >= a) & (tg < b)
    x = V.copy(); x[~lg] = np.nan
    x = x[m]; mu = np.nanmean(x); x = x - mu; v = np.nanmean(x * x)
    out = []
    for L in lags_ms:
        p = x[:-L] * x[L:]; out.append(float(np.nanmean(p) / v))
    return out
pre = (-1.8, -0.04); mes = (0.3, 5.5)   # -0,04: fuera de la media pluma (28,7 ms) del salto
R['D1_antes'] = dict(ventana_s=pre, mitad=est(*pre), borde_inferior=est(*pre, V=Vig), borde_superior=est(*pre, V=Vsg), centroide=est(*pre, V=Vcg))
R['D3_meseta'] = dict(ventana_s=mes, mitad=est(*mes), borde_inferior=est(*mes, V=Vig), borde_superior=est(*mes, V=Vsg), centroide=est(*mes, V=Vcg),
                      mediana_mitad=float(np.median(Vg[(tg >= 0.3) & (tg < 5.5) & lg])))
R['D6_ruido_meseta'] = dict(sd_mitad_1ms=est(*mes)[1], acf_19_38_57_95=acf(*mes))
R['D13_ruido_antes'] = dict(sd_mitad_1ms=est(*pre)[1], acf_19_38_57_95=acf(*pre))
# --- D4: subida ---
def vat(tt, V=Vg): return float(np.interp(tt, tg, V))
R['D4_subida'] = dict({('V_%dms' % int(round(s * 1e3))): vat(s) for s in (0.005, 0.010, 0.019, 0.030, 0.0476, 0.050, 0.067, 0.100, 0.150, 0.200, 0.300)},
                      media_38_57ms=float(Vg[(tg >= 0.038) & (tg < 0.057)].mean()))
# 10–90 % del salto rápido
# --- D11: máximo sin disparo ---
m = (tg >= 0.3) & (tg < 5.5) & lg
j = np.argmax(np.where(m, Vg, -1e9)); js = np.argmax(np.where(m, Vsg, -1e9))
R['D11_max_sin_disparo'] = dict(max_mitad_mV=float(Vg[j]), t_s=float(tg[j]), max_borde_sup_mV=float(Vsg[js] - pluma_mV / 2), t_sup_s=float(tg[js]))
# --- D15: al quitar la corriente ---
toff = t_off_v - t_on_v
R['D15_fin'] = dict(referencia='fin del escalón = flanco de la corriente (%.3f s)' % toff,
                    V_mas_0p1s=vat(toff + 0.1), min_0p05_0p4=float(Vg[(tg >= toff + 0.05) & (tg < toff + 0.4)].min()),
                    media_0p8_1p8=float(Vg[(tg >= toff + 0.8) & (tg < toff + 1.8)].mean()),
                    media_1p8_hasta_final=float(Vg[(tg >= toff + 1.8)].mean()),
                    max_loma_0p2_1p0=float(Vg[(tg >= toff + 0.2) & (tg < toff + 1.0)].max()),
                    t_loma=float(tg[(tg >= toff + 0.2) & (tg < toff + 1.0)][np.argmax(Vg[(tg >= toff + 0.2) & (tg < toff + 1.0)])]))
# --- emulación de la lectura en columnas de 19,05 ms (como el PNG del banco) ---
def columnas(dc, t0=0.0, pluma_px=0):
    n0 = int(np.floor((t[0] - t0) / dc)); n1 = int(np.ceil((t[-1] - t0) / dc))
    filas = []
    for n in range(n0, n1):
        m = (t >= t0 + n * dc) & (t < t0 + (n + 1) * dc)
        if m.sum() < 3: continue
        filas.append((t0 + (n + 0.5) * dc, Vs[m].max(), Vi[m].min()))
    return np.array(filas)
Ccol = columnas(1 / 52.5)
np.save(F + 'bm3C_columnas_19ms.npy', Ccol)
tc, sc, ic = Ccol.T; mc = (sc + ic) / 2
lc = lejos(tc)
def estc(a, b, V):
    m = (tc >= a) & (tc < b) & lc; return float(V[m].mean()), float(V[m].std())
def acfc(a, b):
    m = (tc >= a) & (tc < b); x = mc.copy(); x[~lc] = np.nan; x = x[m]; x = x - np.nanmean(x); v = np.nanmean(x * x)
    return [float(np.nanmean(x[:-L] * x[L:]) / v) for L in (1, 2, 3, 5)]
R['columnas_19ms'] = dict(D1_mitad=estc(*pre, mc), D1_inf=estc(*pre, ic), D3_mitad=estc(*mes, mc), D3_inf=estc(*mes, ic),
                          D6_acf=acfc(*mes), D13_acf=acfc(*pre),
                          D11_max_mitad=float(mc[(tc >= 0.3) & (tc < 5.5) & lc].max()),
                          espesor_columna_mediana_mV=float(np.median((sc - ic)[(tc > 0.3) & (tc < 5.5) & lc])),
                          espesor_columna_min_mV=float(np.min((sc - ic)[(tc > -1.8) & (tc < 5.5) & lc])))
json.dump(R, open(F + 'bm3C_bruto.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(R, indent=1, ensure_ascii=False))
