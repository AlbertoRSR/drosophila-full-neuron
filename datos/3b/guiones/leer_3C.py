"""Relee DESDE EL PDF la traza de la célula Full de Barth-Maron 2023, Fig. 3C (pág. 5 del PDF,
panel C, traza inferior «Full»). La traza es vectorial: se lee del propio dibujo (sin píxeles).

Salidas:
  ../ajuste/bm3C_pasivo.json         (J2, J3: voltaje sin disparos, calibración)  -> datos de AJUSTE
  ../comprobacion/bm3C_disparos.json (bloque B: tiempos y picos de los disparos)  -> SELLADO
  ../figuras/bm3C_superposicion.png  (la figura del PDF con la lectura encima, sin marcas de disparo)
  ../comprobacion/figuras/bm3C_disparos_superposicion.png (con los disparos marcados)

Método (reglas fijadas antes de mirar los resultados):
  * Eje Y: centros de las 4 marcas del eje Full (0, -20, -40, -60 mV), ajuste lineal.
    Las cifras del eje YA están corregidas por el potencial de unión (-13 mV; Métodos, pág. e4).
  * Eje X: barra «1 sec» (línea central del corchete, de centro a centro de sus patas).
  * Escalón: flancos de la traza gris «current» (centro de cada flanco).
  * La traza es un contorno relleno (trazo convertido en polígono). Para cada columna de
    anchura DX se toman el mínimo y el máximo en y de los vértices; centro = media de los dos.
    Para los picos de disparo se usa el borde superior + medio grosor de pluma.
  * Disparo = máximo local del borde superior que sobresale > 10 mV sobre la MAYOR de las dos
    medianas del centro en 60–200 ms antes y 60–200 ms después (así los flancos del escalón no
    cuentan); picos a < 80 ms se funden (la pluma mide ~0,3 pt ≈ 40 ms de ancho).
  * «Sin disparo»: se quitan ±60 ms alrededor de cada pico (sensibilidad con ±40 y ±100 ms).
Documentalista, misión 3 bis, 2026-12-04."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from pdfvec import abrir, vertices, ajuste_lineal, mediana, RAIZ, pymupdf

PAG = 5
d = abrir(); p = d[PAG - 1]; D = p.get_drawings()

def buscar(cond):
    return [i for i, dr in enumerate(D) if cond(dr)]

R = lambda dr: dr['rect']
# --- elementos del panel Full (localizados por posición; se comprueban por aserciones) ---
traza = buscar(lambda dr: dr['rect'].x0 > 470 and dr['rect'].x1 < 546 and dr['rect'].y0 > 170 and dr['rect'].y1 < 212 and len(dr['items']) > 5000)
assert len(traza) == 1, traza
corr = buscar(lambda dr: dr['rect'].x0 > 470 and dr['rect'].y0 > 163 and dr['rect'].y1 < 170 and len(dr['items']) == 32)
assert len(corr) == 1, corr
barra = buscar(lambda dr: 530 < dr['rect'].x0 < 536 and 216 < dr['rect'].y0 < 218 and len(dr['items']) == 12)
assert len(barra) == 1, barra
ticks = buscar(lambda dr: 470 < dr['rect'].x0 < 471 and dr['rect'].x1 < 472.2 and 175 < dr['rect'].y0 < 215 and dr['rect'].height < 0.6)
ty = sorted((R(D[i]).y0 + R(D[i]).y1) / 2 for i in ticks)
assert len(ty) == 4, ty
mv_ticks = [0, -20, -40, -60]
a, b, res = ajuste_lineal(ty, mv_ticks)            # mV = a + b*y
mV = lambda y: a + b * y
# barra de 1 s: patas verticales del corchete (x mínimos y máximos de sus vértices)
vb = vertices(D[barra[0]]); ymax = max(q[1] for q in vb)
xs = sorted(set(round(q[0], 3) for q in vb if q[1] > ymax - 1e-3))   # 4 x de los extremos inferiores de las patas
assert len(xs) == 4, xs
pata_izq = (xs[0] + xs[1]) / 2; pata_der = (xs[2] + xs[3]) / 2
pt_por_s = pata_der - pata_izq
# escalón: vértices de la traza gris, flancos = x donde cambia el nivel
vc = vertices(D[corr[0]])
yc = sorted(set(round(q[1], 2) for q in vc)); y_bajo = max(yc); y_alto = min(yc)
flancos = sorted(set(round(q[0], 3) for q in vc if 486 < q[0] < 487)), sorted(set(round(q[0], 3) for q in vc if 528.5 < q[0] < 530))
x_on = (min(flancos[0]) + max(flancos[0])) / 2; x_off = (min(flancos[1]) + max(flancos[1])) / 2
seg = lambda x: (x - x_on) / pt_por_s
# --- traza ---
v = vertices(D[traza[0]])
X0 = min(q[0] for q in v); X1 = max(q[0] for q in v)
DX = 0.01  # pt  (~1,4 ms)
ncol = int((X1 - X0) / DX) + 1
lo = [None] * ncol; hi = [None] * ncol
for x, y in v:
    k = int((x - X0) / DX)
    lo[k] = y if lo[k] is None else min(lo[k], y)
    hi[k] = y if hi[k] is None else max(hi[k], y)
cols = [k for k in range(ncol) if lo[k] is not None]
# grosor de pluma: percentil 5 de (hi-lo) en columnas
cen = {k: (lo[k] + hi[k]) / 2 for k in cols}
anchos = sorted(hi[k] - lo[k] for k in cols if k - 1 in cen and k + 1 in cen and abs(cen[k + 1] - cen[k - 1]) < 0.01)
pluma = mediana(anchos)   # grosor vertical del trazo en tramos planos
t = [seg(X0 + (k + 0.5) * DX) for k in cols]
vc_ = [mV((lo[k] + hi[k]) / 2) for k in cols]            # centro
vtop = [mV(lo[k] + pluma / 2) for k in cols]             # borde superior corregido (y crece hacia abajo)
# --- disparos ---
cand = []
for i in range(1, len(cols) - 1):
    if vtop[i] >= vtop[i - 1] and vtop[i] > vtop[i + 1] or (vtop[i] > vtop[i - 1] and vtop[i] >= vtop[i + 1]):
        antes = [vc_[j] for j in range(len(t)) if 0.06 < t[i] - t[j] < 0.2]
        despues = [vc_[j] for j in range(len(t)) if 0.06 < t[j] - t[i] < 0.2]
        if not antes or not despues: continue
        base = max(mediana(antes), mediana(despues))
        if vtop[i] - base > 10:
            cand.append((t[i], vtop[i], base))
disp = []
for c in cand:
    if disp and c[0] - disp[-1][0] < 0.08:
        if c[1] > disp[-1][1]: disp[-1] = c
    else:
        disp.append(c)
dur = seg(x_off)
def sin_disparo(m):
    return [(tt, vv) for tt, vv in zip(t, vc_) if all(abs(tt - s[0]) > m for s in disp)]
def med(lst, t0, t1):
    w = [vv for tt, vv in lst if t0 <= tt < t1]
    return (round(mediana(w), 2), len(w)) if w else (None, 0)
def suav(lst, t0, t1, ancho=0.010):
    # mediana móvil de ±ancho/2 s del centro (quita el sesgo de columnas sueltas en flancos empinados)
    w = [(tt, vv) for tt, vv in lst if t0 <= tt < t1]
    out = []
    for i in range(len(w)):
        out.append(mediana([vv for tt, vv in w[max(0, i - 10):i + 11] if abs(tt - w[i][0]) <= ancho / 2]))
    return out
res_aj = {}
for m in (0.040, 0.060, 0.100):
    L = sin_disparo(m)
    meseta = [vv for tt, vv in L if 0.2 <= tt < dur - 0.02]
    res_aj['mascara_%dms' % round(m * 1000)] = {
        'V_antes_toda_ventana_mV': med(L, t[0], -0.02)[0],
        'V_antes_ultimos_0.5s_mV': med(L, -0.5, -0.02)[0],
        'V_meseta_0.2_0.7s_mV': med(L, 0.2, 0.7)[0],
        'V_meseta_primera_mitad_mV': med(L, 0.2, dur / 2)[0],
        'V_meseta_segunda_mitad_mV': med(L, dur / 2, dur - 0.02)[0],
        'max_sin_disparo_meseta_mV': round(max(meseta), 2),
        'max_sin_disparo_meseta_suavizado_mV': round(max(suav(L, 0.2, dur - 0.02)), 2),
        't_max_sin_disparo_s': round([tt for tt, vv in L if 0.2 <= tt < dur - 0.02 and vv == max(meseta)][0], 3),
        'V_tras_escalon_0.5_2s_mV': med(L, dur + 0.5, dur + 2.0)[0],
    }
# serie submuestreada (cada 50 ms; mediana, máscara ±60 ms; huecos interpolados)
L = sin_disparo(0.060)
serie = []
tt0 = t[0]
while tt0 < t[-1]:
    m_, n_ = med(L, tt0, tt0 + 0.05)
    serie.append([round(tt0 + 0.025, 3), m_])
    tt0 += 0.05
# los intervalos vacíos (todo enmascarado) se rellenan por interpolación lineal entre vecinos: así la serie de AJUSTE
# no deja ver dónde caen los disparos (son de comprobación, M3B-02)
for k, (tk, vk) in enumerate(serie):
    if vk is None:
        i0 = max(j for j in range(k) if serie[j][1] is not None); i1 = min(j for j in range(k + 1, len(serie)) if serie[j][1] is not None)
        f = (tk - serie[i0][0]) / (serie[i1][0] - serie[i0][0]); serie[k][1] = round(serie[i0][1] + f * (serie[i1][1] - serie[i0][1]), 2)
# ruido: DE del centro (sin disparos) en ventanas de 0.5 s, mediana
def de(w):
    mu = sum(w) / len(w); return (sum((x - mu) ** 2 for x in w) / len(w)) ** 0.5
def ruido(t0, t1):
    ds = []; s = t0
    while s + 0.5 <= t1:
        w = [vv for tt, vv in L if s <= tt < s + 0.5]
        if len(w) > 20: ds.append(de(w))
        s += 0.5
    return round(mediana(ds), 2) if ds else None
cal = {
    'pagina_pdf': PAG, 'panel': 'Fig. 3C, traza inferior «Full»',
    'dibujos_pymupdf': {'traza': traza[0], 'corriente': corr[0], 'barra_1s': barra[0], 'marcas_y': ticks},
    'marcas_y_pt': [round(y, 3) for y in ty], 'marcas_y_mV': mv_ticks,
    'mV_por_pt': round(b, 5), 'residuo_marcas_mV': [round(r, 3) for r in res],
    'pt_por_s': round(pt_por_s, 4), 'x_on_pt': round(x_on, 3), 'x_off_pt': round(x_off, 3),
    'duracion_escalon_dibujada_s': round(dur, 3),
    'nota_duracion': 'La leyenda dice «3-s pulses»; la barra «1 sec» da la duración de arriba. Se informa, no se interpreta.',
    'traza_t_ini_s': round(t[0], 3), 'traza_t_fin_s': round(t[-1], 3),
    'n_vertices_traza': len(v), 'DX_pt': DX, 'DX_ms': round(DX / pt_por_s * 1000, 2),
    'grosor_pluma_pt': round(pluma, 3), 'grosor_pluma_mV': round(abs(pluma * b), 3),
    'potencial_union': 'Eje ya corregido por -13 mV (Barth-Maron 2023, STAR Methods, Electrophysiology, pág. e4)',
}
sl = {'lectura_de_eje_mV': round(max(abs(r) for r in res) + abs(pluma * b) / 2, 3),
      'tiempo_s': round(DX / pt_por_s + 0.5 * 0.4 / pt_por_s, 4)}
# flanco de subida: columnas «de flanco» = las que cortan el trazo vertical (bordes separados > 2 mV)
def es_flanco(k): return abs(mV(hi[k]) - mV(lo[k])) > 2.0
pre_ = [vv for tt, vv, k in zip(t, vc_, cols) if -0.2 <= tt <= -0.02 and not es_flanco(k)]
post_ = [vv for tt, vv, k in zip(t, vc_, cols) if 0.03 <= tt <= 0.06 and not es_flanco(k)]
fl = [tt for tt, k in zip(t, cols) if -0.05 <= tt <= 0.05 and es_flanco(k)]
flanco_ini = {'V_antes_-0.2_-0.02s_mV': round(mediana(pre_), 2), 'V_tras_vertical_0.03_0.06s_mV': round(mediana(post_), 2),
              'salto_vertical_mV': round(mediana(post_) - mediana(pre_), 2),
              'columnas_de_flanco_t_s': [round(min(fl), 4), round(max(fl), 4)] if fl else None,
              'nota': 'La pluma mide ≈ 0,19 pt ≈ 26 ms de ancho: en el flanco no se resuelve el curso temporal por debajo de ≈ ±13 ms. '
                      'El salto vertical es lo que sube el trazo en ese intervalo; la subida posterior está en la serie de 50 ms.'}
ajuste = {
    'fuente': 'Barth-Maron et al. 2023, Curr Biol 33:5109, Fig. 3C (Full), PDF ~/proyectos/mosca-lecturas/pdf/Barth-Maron_2023.pdf pág. 5',
    'guion': 'datos/3b/guiones/leer_3C.py', 'marca': '🟡 leído de figura (vector)', 'n_celulas': 1,
    'calibracion': cal, 'sigma_lectura': sl,
    'resumen_sin_disparos': res_aj,
    'ruido_DE_mV': {'antes': ruido(t[0], -0.02), 'meseta': ruido(0.2, dur - 0.02), 'despues': ruido(dur + 0.2, t[-1])},
    'flanco_inicio': flanco_ini,
    'serie_fina_inicio_escalon': {'columnas': ['t_s', 'V_centro_mV', 'V_borde_sup_mV', 'V_borde_inf_mV'], 'nota': 'cada columna de 0,01 pt (≈1,4 ms), de −0,2 s a +0,12 s; bordes = trazo de la pluma',
                                  'datos': [[round(tt, 4), round(vv, 2), round(mV(lo[k] + 0 * pluma), 2), round(mV(hi[k]), 2)] for tt, vv, k in zip(t, vc_, cols) if -0.2 <= tt <= 0.12]},
    'serie_fina_fin_escalon': {'columnas': ['t_s', 'V_centro_mV', 'V_borde_sup_mV', 'V_borde_inf_mV'], 'nota': 'de fin+0,06 s a fin+0,6 s',
                               'datos': [[round(tt, 4), round(vv, 2), round(mV(lo[k]), 2), round(mV(hi[k]), 2)] for tt, vv, k in zip(t, vc_, cols) if dur + 0.06 <= tt <= dur + 0.6]},
    'serie_50ms_sin_disparos': {'columnas': ['t_s (0 = inicio del escalón)', 'V_mV'], 'datos': serie},
}
comp = {
    'SELLADO': 'Datos de comprobación (bloque B). Los modeladores no leen esto hasta la Fase 3 (DECISIONES M3B-02).',
    'fuente': ajuste['fuente'], 'guion': 'datos/3b/guiones/leer_3C.py', 'marca': '🟡',
    'regla_disparo': '>10 mV sobre max(mediana 60–200 ms antes, mediana 60–200 ms después); picos a < 80 ms se funden',
    'duracion_escalon_dibujada_s': round(dur, 3),
    'disparos': [{'t_s': round(s[0], 4), 'pico_mV': round(s[1], 2), 'base_local_mV': round(s[2], 2),
                  'altura_sobre_base_mV': round(s[1] - s[2], 2)} for s in disp],
}
tol = sl['tiempo_s']  # un disparo a menos de σ_lectura del flanco cuenta como «durante» (y se marca)
ins = [s for s in disp if 0 <= s[0] <= dur + tol]
comp['resumen'] = {
    'n_antes': sum(1 for s in disp if s[0] < 0), 'n_durante': len(ins), 'n_despues': sum(1 for s in disp if s[0] > dur + tol),
    'nota_flanco': [('disparo a t=%.3f s, %.3f s tras el fin dibujado del escalón (dentro de σ_lectura): contado como «durante»' % (s[0], s[0] - dur)) for s in disp if dur < s[0] <= dur + tol],
    'latencia_primer_disparo_s': round(ins[0][0], 4) if ins else None,
    'n_segunda_mitad': sum(1 for s in ins if s[0] >= dur / 2),
    'ultimo_disparo_fraccion_del_escalon': round(ins[-1][0] / dur, 4) if ins else None,
    'n_ultimo_25pc': sum(1 for s in ins if s[0] >= 0.75 * dur),
    'tasa_antes_Hz': round(sum(1 for s in disp if s[0] < 0) / (0 - t[0]), 3),
    'tasa_durante_Hz': round(len(ins) / dur, 3),
    'sigma_lectura_tiempo_s': sl['tiempo_s'], 'sigma_lectura_mV': sl['lectura_de_eje_mV'],
}
os.makedirs(os.path.join(RAIZ, 'comprobacion', 'figuras'), exist_ok=True)
json.dump(ajuste, open(os.path.join(RAIZ, 'ajuste', 'bm3C_pasivo.json'), 'w'), ensure_ascii=False, indent=1)
json.dump(comp, open(os.path.join(RAIZ, 'comprobacion', 'bm3C_disparos.json'), 'w'), ensure_ascii=False, indent=1)
# --- superposición: se dibuja la lectura (centro, en rojo) encima del vector original ---
def superponer(con_disparos, ruta):
    dd = abrir(); pg = dd[PAG - 1]; sh = pg.new_shape()
    for k in range(0, len(cols) - 1, 3):
        x = X0 + (cols[k] + 0.5) * DX
        y = (lo[cols[k]] + hi[cols[k]]) / 2
        sh.draw_circle(pymupdf.Point(x, y), 0.06)
    sh.finish(color=(1, 0, 0), fill=(1, 0, 0), width=0)
    for y in ty:
        sh.draw_line(pymupdf.Point(466, y), pymupdf.Point(546, y))
    sh.draw_line(pymupdf.Point(x_on, 162), pymupdf.Point(x_on, 214)); sh.draw_line(pymupdf.Point(x_off, 162), pymupdf.Point(x_off, 214))
    sh.finish(color=(0, 0.6, 1), width=0.15, dashes='[0.6] 0')
    if con_disparos:
        for s in disp:
            x = x_on + s[0] * pt_por_s; y = (s[1] - a) / b
            sh.draw_circle(pymupdf.Point(x, y), 0.5)
        sh.finish(color=(0, 0.7, 0), width=0.15)
    sh.commit()
    pg.get_pixmap(dpi=900, clip=pymupdf.Rect(462, 160, 548, 220)).save(ruta)
superponer(False, os.path.join(RAIZ, 'figuras', 'bm3C_superposicion.png'))
superponer(True, os.path.join(RAIZ, 'comprobacion', 'figuras', 'bm3C_disparos_superposicion.png'))
print(json.dumps({'cal': cal, 'sl': sl, 'aj': res_aj, 'ruido': ajuste['ruido_DE_mV']}, ensure_ascii=False, indent=0))
print(json.dumps(comp['resumen'], ensure_ascii=False)); print([(round(s[0],3), round(s[1],1)) for s in disp])
