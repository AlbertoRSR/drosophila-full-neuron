# Lector de figuras — Fig. 3C de Barth-Maron 2023: junta la lectura vectorial (bm3C_bruto.json),
# el segundo método (bm3C_jpeg.json) y la prueba de los trazos de Patchy, escribe bm3C.json (limpio)
# y dibuja la imagen de comprobación bm3C_comprobacion.png ENCIMA del vector original del PDF.
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I bm3C_limpio.py
import json, numpy as np, warnings
warnings.filterwarnings('ignore')
import fitz
F = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
PDF = '~/proyectos/mosca-lecturas/pdf/Barth-Maron_2023.pdf'
cal = json.load(open(F + 'bm3C_calibracion.json'))
B = json.load(open(F + 'bm3C_bruto.json'))
J = json.load(open(F + 'bm3C_jpeg.json'))
pps = cal['barra_centro_pt']; ppmV = cal['pt_por_mV']
t_on_v = B['escalon']['salto_voltaje_inicio_respecto_linea_corriente_s']
def X(t): return cal['x_on_pt'] + (t + t_on_v) * pps          # t (s, desde el salto del voltaje) -> x (pt)
def Y(v): return cal['y0mV_pt'] - v * ppmV                      # mV -> y (pt)

# ---- prueba del 8.º evento con los 4 trazos de Patchy (mismo montaje y protocolo) ----
doc = fitz.open(PDF); pg = doc[4]; D = pg.get_drawings()
tk = sorted([(d['rect'].y0 + d['rect'].y1) / 2 for d in D if d['items'][0][0] == 're'
             and abs(d['rect'].x0 - 470.45) < 0.05 and 118 < d['rect'].y0 < 165])
Ap = np.polyfit([0, -20, -40, -60], tk, 1)
def vent(P, f, a, b):
    t = (P[:, 0] - cal['x_on_pt']) / pps - t_on_v; V = f(P[:, 1]); m = (t > a) & (t < b)
    return float(V[m].max())
patchy = []
for n_items, y0 in ((23962, 147.21), (18763, 140.11), (17905, 133.26), (17979, 125.95)):
    k = [i for i, d in enumerate(D) if len(d['items']) == n_items and abs(d['rect'].y0 - y0) < 0.5][0]
    P = np.array([[p.x, p.y] for it in D[k]['items'] for p in it[1:]])
    f = lambda y: (y - Ap[1]) / Ap[0]
    patchy.append(dict(max_meseta_4p5_5p8=vent(P, f, 4.5, 5.8), max_fin_5p85_6p10=vent(P, f, 5.85, 6.10),
                       max_inicio_m0p05_0p15=vent(P, f, -0.05, 0.15)))
Pf = np.load(F + 'bm3C_vertices.npy'); ff = lambda y: (y - cal['y0mV_pt']) / -ppmV
full_fin = dict(max_meseta_4p5_5p8=vent(Pf, ff, 4.5, 5.8), max_fin_5p85_6p10=vent(Pf, ff, 5.85, 6.10))

# ---- JSON limpio ----
pl = cal['grosor_tick_pt']
disp = []
for i, (dv, dj) in enumerate(zip(B['disparos'], J['disparos'])):
    disp.append(dict(n=i + 1, t_vector_pico_s=round(dv['t_pico_s'], 4), t_vector_banda_s=round(dv['t_banda_s'], 4),
                     t_jpeg_s=round(dj['t_s'], 4),
                     t_s=round((dv['t_banda_s'] + dj['t_s']) / 2, 3),
                     V_pico_mV=round(dv['V_pico_mV'], 1), base_previa_mV=round(dv['base_previa_mV'], 1),
                     altura_mV=round(dv['altura_sobre_base_mV'], 1), ancho_tinta_ms=round(dv['ancho_banda_ms'], 1)))
R = dict(
    figura='Barth-Maron et al. 2023 (Cell Reports), Fig. 3C, trazo «Full»; escalón de corriente (50 pA según el equipo)',
    clase='🟡 leído de figura',
    origen_tiempos='t = 0 en el salto del VOLTAJE al empezar el escalón (la línea de corriente dibujada empieza 24 ms antes)',
    metodos=dict(principal='vector del PDF (bm3C_leer.py + bm3C_analisis.py), rasterizado a 100 px/pt',
                 segundo='JPEG del editor gr3_lrg.jpg (bm3C_jpeg_leer.py), otra maquetación, centroides de gris',
                 limite='los dos salen del mismo dibujo del artículo: confirman la lectura, no una posible errata del rótulo de la barra'),
    calibracion=dict(
        voltaje_mV_por_pt=round(1 / ppmV, 5), residuo_marcas_pt_max=0.0006, error_escala_voltaje='< 0,01 %',
        tiempo_s_por_pt=round(1 / pps, 5), barra_1s='de centro a centro de las patitas: 7,197 pt (PDF), 49,96 px (JPEG)',
        error_escala_tiempo='± 1,2 % (Fig. 3B: barra del olor 1,975 s en el PDF y 1,977 s en el JPEG frente a 2 s del pie)',
        resolucion_vector=dict(columna_ms=1.39, pixel_mV=0.017), resolucion_jpeg=dict(columna_ms=20.0, pixel_mV=0.252),
        pluma=dict(grosor_pt=round(pl, 3), mV=round(pl / ppmV, 2), ms=round(pl / pps * 1e3, 1),
                   nota='uniones redondas: la tinta es la traza engordada con una elipse de semiejes 28,7 ms × 0,36 mV; detalles < 57 ms se pierden')),
    escalon=dict(duracion_s=6.00, vector_s=round(B['escalon']['duracion_segun_voltaje_s'], 3), jpeg_s=round(J['escalon']['duracion_voltaje_s'], 3),
                 error_s=0.07, linea_corriente_s=dict(vector=round(B['escalon']['duracion_s'], 3), jpeg=round(J['escalon']['duracion_corriente_s'], 3)),
                 nota='El pie dice 3 s; la figura, con su barra (comprobada con la 3B), dice 6,0 s. Con el exterior de la barra saldría 5,67 s (es lo que daba el .npy antiguo).'),
    disparos=disp,
    disparos_nota='t_s = media de la banda del vector y el JPEG; diferencia entre métodos ≤ 2 ms (banda) y 3–9 ms (pico del borde superior); a eso se suma ± 1,2 % de escala (± 0,05 s a 4 s). Altura = vértice del dibujo − base 100–40 ms antes; la anchura real NO es medible (pluma de 57 ms).',
    octavo_evento=dict(veredicto='DISPARO (🟡)', t_s=disp[7]['t_s'], antes_del_salto_de_bajada_ms=round((B['escalon']['duracion_segun_voltaje_s'] - disp[7]['t_vector_banda_s']) * 1e3),
                       altura_mV=disp[7]['altura_mV'], ancho_tinta_ms=disp[7]['ancho_tinta_ms'],
                       patchy_mismo_protocolo=patchy, full_fin=full_fin),
    D1_antes=dict(ventana_s=[-1.8, -0.04], mitad_mV=round(B['D1_antes']['mitad'][0], 2), borde_inferior_mV=round(B['D1_antes']['borde_inferior'][0], 2),
                  borde_superior_mV=round(B['D1_antes']['borde_superior'][0], 2), jpeg_mitad_mV=round(J['D1_mitad'][0], 2), jpeg_borde_inferior_mV=round(J['D1_inf'][0], 2)),
    D3_meseta=dict(ventana_s=[0.3, 5.5], excluye='± 60 ms de cada disparo', mitad_mV=round(B['D3_meseta']['mitad'][0], 2),
                   mediana_mitad_mV=round(B['D3_meseta']['mediana_mitad'], 2), borde_inferior_mV=round(B['D3_meseta']['borde_inferior'][0], 2),
                   borde_superior_mV=round(B['D3_meseta']['borde_superior'][0], 2), jpeg_mitad_mV=round(J['D3_mitad'][0], 2), jpeg_borde_inferior_mV=round(J['D3_inf'][0], 2)),
    salto_escalon_mV=dict(mitad=round(B['D3_meseta']['mitad'][0] - B['D1_antes']['mitad'][0], 2),
                          borde_inferior=round(B['D3_meseta']['borde_inferior'][0] - B['D1_antes']['borde_inferior'][0], 2)),
    D4_subida_mitad_mV={k: round(v, 2) for k, v in B['D4_subida'].items() if k in ('V_30ms', 'V_48ms', 'V_50ms', 'V_67ms', 'V_100ms')},
    D4_nota='antes de 29 ms tras el salto la mitad no vale (pluma); a 150–200 ms la tapa el 1.er disparo',
    D6_ruido_meseta=dict(sd_mV=round(B['D6_ruido_meseta']['sd_mitad_1ms'], 2), autocorr_19_38_57_95ms=[round(x, 2) for x in B['D6_ruido_meseta']['acf_19_38_57_95']],
                         jpeg_sd_mV=round(J['D3_mitad'][1], 2), nota='la autocorrelación a 19 ms la impone en parte la pluma (filtro de 57 ms)'),
    D13_ruido_antes=dict(sd_mV=round(B['D13_ruido_antes']['sd_mitad_1ms'], 2), autocorr_19_38_57_95ms=[round(x, 2) for x in B['D13_ruido_antes']['acf_19_38_57_95']],
                         jpeg_sd_mV=round(J['D1_mitad'][1], 2)),
    D11_max_sin_disparo=dict(mitad_mV=round(B['D11_max_sin_disparo']['max_mitad_mV'], 1), t_s=round(B['D11_max_sin_disparo']['t_s'], 2),
                             borde_superior_menos_media_pluma_mV=round(B['D11_max_sin_disparo']['max_borde_sup_mV'], 1)),
    D15_tras_quitar=dict(referencia_s=round(B['escalon']['duracion_segun_voltaje_s'], 3),
                         V_mas_0p1s=round(B['D15_fin']['V_mas_0p1s'], 1), min_0p05_0p4s=round(B['D15_fin']['min_0p05_0p4'], 1),
                         media_0p8_1p8s=round(B['D15_fin']['media_0p8_1p8'], 1), media_1p8s_al_final=round(B['D15_fin']['media_1p8_hasta_final'], 1),
                         loma_mV=round(B['D15_fin']['max_loma_0p2_1p0'], 1), loma_t_tras_fin_s=round(B['D15_fin']['t_loma'] - B['escalon']['duracion_segun_voltaje_s'], 2)),
    pendiente='cotas de la línea real bajo la tinta (erosión con la elipse) para D4, D11 y ruido sin filtro de pluma')
json.dump(R, open(F + 'bm3C.json', 'w'), indent=1, ensure_ascii=False)

# ---- imagen de comprobación: marcas encima del vector original ----
sh = pg.new_shape()
rojo, azul, verde, mag = (0.9, 0, 0), (0, 0.35, 1), (0, 0.65, 0), (0.8, 0, 0.8)
for d in disp:   # rojo: vector (banda) de +12 a +16 mV; azul: JPEG de +16 a +20 mV
    sh.draw_line(fitz.Point(X(d['t_vector_banda_s']), Y(12)), fitz.Point(X(d['t_vector_banda_s']), Y(16))); sh.finish(color=rojo, width=0.15)
    sh.draw_line(fitz.Point(X(d['t_jpeg_s']), Y(16)), fitz.Point(X(d['t_jpeg_s']), Y(20))); sh.finish(color=azul, width=0.15)
for t in (0.0, R['escalon']['vector_s']):
    sh.draw_line(fitz.Point(X(t), Y(-62)), fitz.Point(X(t), Y(-52))); sh.finish(color=mag, width=0.15)
sh.draw_line(fitz.Point(X(-1.8), Y(R['D1_antes']['mitad_mV'])), fitz.Point(X(-0.04), Y(R['D1_antes']['mitad_mV']))); sh.finish(color=verde, width=0.12)
sh.draw_line(fitz.Point(X(0.3), Y(R['D3_meseta']['mitad_mV'])), fitz.Point(X(5.5), Y(R['D3_meseta']['mitad_mV']))); sh.finish(color=verde, width=0.12)
sh.draw_line(fitz.Point(X(R['D11_max_sin_disparo']['t_s']) - 0.4, Y(R['D11_max_sin_disparo']['mitad_mV'])),
             fitz.Point(X(R['D11_max_sin_disparo']['t_s']) + 0.4, Y(R['D11_max_sin_disparo']['mitad_mV']))); sh.finish(color=mag, width=0.12)
sh.commit()
pix = pg.get_pixmap(matrix=fitz.Matrix(14, 14), clip=fitz.Rect(462, 160, 548, 222), alpha=False)
pix.save(F + 'bm3C_comprobacion.png')
print(json.dumps(dict(disparos=disp, octavo=R['octavo_evento']), indent=1, ensure_ascii=False))
