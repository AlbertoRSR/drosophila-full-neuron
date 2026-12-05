"""Wang et al. 2013 (PLoS ONE 8:e67551): cinéticas del sodio DmNav9-1 (± TipE, ± TEH1) para J5.
PDF de acceso abierto descargado el 04/12/2026 de journals.plos.org (…/article/file?id=10.1371/journal.pone.0067551&type=printable)
a descargas/articulos/Wang_2013.pdf (sha256 c3c4d562…7eff; fuera de git, como el resto de descargas/).
  * Fig. 5B (τ de ENTRADA en la inactivación rápida a −50, −45, −40 mV) y 5D (τ de RECUPERACIÓN a −120…−40 mV):
    imagen ráster de la pág. 9 (2042×2102 px). Calibración AUTOMÁTICA con las marcas de los ejes (filas/columnas
    oscuras junto al eje). Los centros de los símbolos se leen a mano de los perfiles de píxeles de la columna de
    cada voltaje (tabla LECTURAS: extremos de cada símbolo en px; cuadrado = punto medio; triángulo = vértice +
    2/3 de la altura) y se dibujan encima de la figura para comprobarlos (figuras/wang2013_fig5_superposicion.png).
    EEM = distancia del centro al remate de la barra de error, cuando la barra asoma; si no, «< medio símbolo».
  * Fig. 3B: suelo de la inactivación rápida (I/Imax a −5 y 0 mV), mismo método, superposición en figuras/wang2013_fig3B_superposicion.png.
  * Tabla 2 (recuperación de la inactivación LENTA) y Tabla S1 (entrada en la inactivación lenta): transcritas del
    texto (texto/Wang_2013.txt l. 170–176 y pdf/Wang_2013_TablaS1.docx), comprobadas contra el PDF.
Uso: ~/jarvis-hud/fly/atlas/venv/bin/python -I leer_wang2013.py   → actualiza ../ajuste/J5_canales.json (clave Wang2013_cineticas)
Documentalista, misión 3 bis, 2026-12-04."""
import json, os, sys, hashlib
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.expanduser('~/.local/lib/pdfimagen'))
import pymupdf
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
PDF = os.path.join(EQ, 'descargas/articulos/Wang_2013.pdf')
sha = hashlib.sha256(open(PDF, 'rb').read()).hexdigest()
d = pymupdf.open(PDF); x = d[8].get_images(full=True)[0][0]
import io
pix = pymupdf.Pixmap(d, x); im = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
g = np.asarray(im.convert('L')).astype(int); dk = g < 128

def marcas_y(xa, ya):
    cols = list(range(xa - 10, xa - 1)); rr = [y for y in range(ya - 620, ya + 30) if dk[y, cols].mean() > 0.7]
    out, cur = [], []
    for y in rr:
        if cur and y - cur[-1] > 2: out.append(np.mean(cur)); cur = []
        cur.append(y)
    out.append(np.mean(cur)); return out
def marcas_x(xa, ya):
    filas = list(range(ya + 3, ya + 14)); cc = [x for x in range(xa - 5, min(2041, xa + 720)) if dk[filas, x].mean() > 0.8]
    out, cur = [], []
    for x in cc:
        if cur and x - cur[-1] > 2: out.append(np.mean(cur)); cur = []
        cur.append(x)
    out.append(np.mean(cur)); return out
def ajusta(px, val):
    b, a = np.polyfit(px, val, 1); res = np.array(val) - (a + b * np.array(px)); return a, b, float(np.abs(res).max())
# --- calibración (ejes detectados: B en x=1249, y=871; D en x=1271, y=1937) ---
yB = marcas_y(1249, 871); xB = marcas_x(1249, 871)
yD = marcas_y(1271, 1937); xD = marcas_x(1271, 1937)
assert len(yB) == 7 and len(xB) == 3 and len(yD) == 5 and len(xD) == 5, (yB, xB, yD, xD)
calB = ajusta(yB, [12, 10, 8, 6, 4, 2, 0]); calXB = ajusta(xB, [-50, -45, -40])
calD = ajusta(yD, [8, 6, 4, 2, 0]); calXD = ajusta(xD, [-120, -100, -80, -60, -40])
# --- LECTURAS (px de la imagen): (voltaje, serie, forma, extremo_sup, extremo_inf, remate_barra o None) ---
LECT_B = [(-50, 'DmNav9-1', 'cuad', 354, 373, 322), (-50, '+TipE', 'cuad', 381, 400, 406), (-50, '+TEH1', 'tri', 551, 573, 580),
          (-45, 'DmNav9-1', 'cuad', 520, 538, None), (-45, '+TipE', 'cuad', 527, 547, 488), (-45, '+TEH1', 'tri', 666, 688, 694),
          (-40, 'DmNav9-1', 'cuad', 574, 593, 568), (-40, '+TipE', 'cuad', 592, 612, 632), (-40, '+TEH1', 'tri', 697, 719, 726)]
LECT_D = [(-120, '+TEH1', 'tri', 1813, 1836, 1839), (-120, '+TipE', 'cuad', 1872, 1892, None),
          (-100, '+TEH1', 'tri', 1781, 1804, 1811), (-100, 'DmNav9-1', 'cuad', 1839, 1858, None), (-100, '+TipE', 'cuad', 1845, 1864, None),
          (-90, '+TEH1', 'tri', 1752, 1778, 1789), (-90, 'DmNav9-1', 'cuad', 1830, 1849, None), (-90, '+TipE', 'cuad', 1832, 1851, None),
          (-80, '+TEH1', 'tri', 1704, 1728, 1686), (-80, 'DmNav9-1', 'cuad', 1812, 1831, None), (-80, '+TipE', 'cuad', 1814, 1833, None),
          (-70, '+TEH1', 'tri', 1580, 1602, 1564), (-70, 'DmNav9-1', 'cuad', 1764, 1785, None), (-70, '+TipE', 'cuad', 1787, 1806, None),
          (-60, '+TEH1', 'tri', 1410, 1436, 1380), (-60, 'DmNav9-1', 'cuad', 1696, 1716, 1682), (-60, '+TipE', 'cuad', 1740, 1760, None),
          (-50, 'DmNav9-1', 'cuad', 1565, 1585, 1533), (-50, '+TipE', 'cuad', 1634, 1653, 1617),
          (-40, '+TipE', 'cuad', 1513, 1532, 1480)]
def convierte(lect, cal, calx):
    a, b, _ = cal; out = []
    for v, serie, forma, s, i, rem in lect:
        yc = (s + i) / 2 if forma == 'cuad' else s + 2 * (i - s) / 3
        tau = a + b * yc
        eem = round(abs(b) * abs(rem - yc), 2) if rem is not None else None
        out.append({'V_mV': v, 'serie': serie, 'tau_ms': round(tau, 2), 'EEM_ms': eem if eem is not None else '< medio símbolo (%.2f ms)' % (abs(b) * 10),
                    'px_centro': [round(calx[0] * 0 + (v - calx[0]) / calx[1], 1), round(yc, 1)]})
    return out
B = convierte(LECT_B, calB, calXB); D = convierte(LECT_D, calD, calXD)
# superposición
dr = ImageDraw.Draw(im)
for pts in (B, D):
    for p in pts:
        x0, y0 = p['px_centro']; dr.ellipse([x0 - 4, y0 - 4, x0 + 4, y0 + 4], outline=(255, 0, 0), width=2)
for y in yB + yD: dr.line([(1150, y), (2040, y)], fill=(0, 150, 255), width=1)
im.crop((1150, 250, 2042, 2060)).save(os.path.join(EQ, 'datos/3b/figuras/wang2013_fig5_superposicion.png'))
# --- Fig. 3B (pág. 6): suelo de la inactivación rápida (I/Imax en −5 y 0 mV, prepulsos de 100 ms) ---
x3 = d[5].get_images(full=True)[0][0]
im3 = Image.open(io.BytesIO(pymupdf.Pixmap(d, x3).tobytes('png'))).convert('RGB')
g3 = np.asarray(im3.convert('L')).astype(int); dk = g3 < 128           # (marcas_y/marcas_x usan dk)
y3 = marcas_y(1222, 795); x3m = marcas_x(1222, 795)
assert len(y3) == 6 and len(x3m) == 6, (y3, x3m)
cal3 = ajusta(y3, [1.0, 0.8, 0.6, 0.4, 0.2, 0.0]); cal3x = ajusta(x3m, [-100, -80, -60, -40, -20, 0])
# (V, serie, forma, extremo_sup, extremo_inf, remate_barra) leídos de los perfiles de píxeles de las columnas de −5 y 0 mV;
# el triángulo: base leída y vértice = base − 22 px (altura de los triángulos de la figura)
LECT_3B = [(0, '+TEH1', 'tri', 668, 690, 662), (0, 'DmNav9-1', 'cuad', 693, 712, None), (0, '+TipE', 'cuad', 701, 721, None),
           (-5, '+TEH1', 'tri', 668, 690, 662), (-5, 'DmNav9-1', 'cuad', 692, 711, None), (-5, '+TipE', 'cuad', 699, 719, None)]
F3 = []
for v, serie, forma, s_, i_, rem in LECT_3B:
    yc = (s_ + i_) / 2 if forma == 'cuad' else s_ + 2 * (i_ - s_) / 3
    F3.append({'V_mV': v, 'serie': serie, 'I_Imax': round(cal3[0] + cal3[1] * yc, 3),
               'EEM': round(abs(cal3[1]) * abs(rem - yc), 3) if rem else '< medio símbolo (%.3f)' % (abs(cal3[1]) * 10),
               'px_centro': [round((v - cal3x[0]) / cal3x[1], 1), round(yc, 1)]})
dr3 = ImageDraw.Draw(im3)
for p in F3:
    x0, y0 = p['px_centro']; dr3.ellipse([x0 - 4, y0 - 4, x0 + 4, y0 + 4], outline=(255, 0, 0), width=2)
for y in y3: dr3.line([(1150, y), (1960, y)], fill=(0, 150, 255), width=1)
im3.crop((1100, 150, 1961, 900)).save(os.path.join(EQ, 'datos/3b/figuras/wang2013_fig3B_superposicion.png'))
suelo = {}
for serie in ('DmNav9-1', '+TipE', '+TEH1'):
    v = [p['I_Imax'] for p in F3 if p['serie'] == serie]; suelo[serie] = round(sum(v) / len(v), 3)
J = json.load(open(os.path.join(EQ, 'datos/3b/ajuste/J5_canales.json')))
J['Wang2013_cineticas'] = {
    'fuente': 'Wang L, Nomura Y, Du Y, Dong K (2013) PLoS ONE 8(7):e67551; PDF descargas/articulos/Wang_2013.pdf (sha256 %s)' % sha,
    'guion': 'datos/3b/guiones/leer_wang2013.py', 'imagen_de_comprobacion': 'datos/3b/figuras/wang2013_fig5_superposicion.png',
    'marca': '🟡 leído de figura (Fig. 5B, 5D, ráster) y 🟢 tabla (Tabla 2, S1); ovocitos de Xenopus (⚪ de origen 🟢 en la Full)',
    'Fig5B_entrada_inactivacion_rapida': {'protocolo': 'desde −120 mV, prepulso a V de 0–80 ms, test a −10 mV 20 ms; ajuste a 1 exponencial (n ≥ 12)',
        'calibracion': {'mV_y_ms_por_px': round(calB[1], 5), 'residuo_ms': round(calB[2], 3), 'mV_por_px_x': round(calXB[1], 5)}, 'puntos': B},
    'Fig5D_recuperacion_inactivacion_rapida': {'protocolo': '−10 mV 100 ms, vuelta a V de 0–20 ms, test a −10 mV 20 ms; 1 exponencial (n ≥ 10)',
        'calibracion': {'ms_por_px': round(calD[1], 5), 'residuo_ms': round(calD[2], 3), 'mV_por_px_x': round(calXD[1], 5)}, 'puntos': D,
        'nota': 'DmNav9-1 a −120 mV queda tapado por el símbolo de +TipE (≈ 0,4 ms): no se lee.'},
    'sigma_lectura_ms': {'Fig5B_cuadrados': round(2 * abs(calB[1]), 3), 'Fig5B_triangulos': round(4 * abs(calB[1]), 3),
                         'Fig5D_cuadrados': round(2 * abs(calD[1]), 3), 'Fig5D_triangulos': round(4 * abs(calD[1]), 3),
                         'nota': '2 px en los cuadrados y 4 px en los triángulos (el vértice se confunde con la barra de error); en 5D, +TEH1 a −60 mV, ±0,2 ms y '
                                 'en 5B/5D, donde dos símbolos se solapan (−45 mV en 5B; −100…−80 mV en 5D), ±0,05 ms más'},
    'Fig6': 'La Fig. 6 (inactivación lenta) se resume en la Tabla 1 (V½ y k, ya en Wang2013_Para), la Tabla S1 (entrada) y la Tabla 2 (recuperación): se dan las tablas, no se digitaliza la figura.',
    'Fig3B_suelo_inactivacion_rapida': {
        'que': 'I/Imax que queda tras prepulsos de 100 ms a −5 y 0 mV (desde −120 mV; test a −10 mV 20 ms): la fracción que no se inactiva en 100 ms',
        'solo_DmNav9-1': 'La Fig. 3B solo enseña DmNav9-1 ± TipE ± TEH1. Las variantes DmNav26 y DmNav22 no tienen figura de inactivación: su suelo NO es comprobable.',
        'calibracion': {'unidades_por_px': round(cal3[1], 6), 'residuo': round(cal3[2], 4), 'mV_por_px_x': round(cal3x[1], 5)},
        'puntos': F3, 'suelo_medio_-5_y_0_mV': suelo,
        'sigma_lectura': 0.01, 'nota_sigma': '2–4 px (0,004–0,008) más el solape de los tres símbolos entre −20 y −10 mV (por eso solo se leen −5 y 0 mV)',
        'imagen_de_comprobacion': 'datos/3b/figuras/wang2013_fig3B_superposicion.png',
        'aviso': 'El ajuste de Boltzmann de la Tabla 1 va de 1 a 0 (sin suelo): el suelo es un dato aparte de la figura.'},
    'Fig5A_y_5C_niveles_finales_a_ojo': {'nota': 'leído a ojo, σ ≈ 0,02', 'A_corriente_normalizada_a_80ms_en_-45mV': {'DmNav9-1': 0.70, '+TipE': 0.73, '+TEH1': 0.38},
                                         'C_I_Ipico_a_20ms_en_-70mV': {'DmNav9-1': 0.94, '+TipE': 0.96, '+TEH1': 0.82}},
    'Tabla2_recuperacion_inactivacion_lenta': {'protocolo': '60 s a −10 mV, vuelta a −120 mV 0–30 s; 2 exponenciales; media ± EEM',
        'unidad_tau': 's (no impresa en la tabla; decidido por el biólogo por el protocolo, informes/3b/firma-biologo-A.md «Dudas del documentalista»; marca de la unidad ⚪)',
        'filas': {'DmNav9-1': {'tau1': [0.23, 0.02], 'f1': [0.81, 0.01], 'tau2': [5.10, 0.45], 'f2': [0.19, 0.01], 'n': 9},
                  '+TipE': {'tau1': [0.24, 0.02], 'f1': [0.79, 0.01], 'tau2': [4.8, 0.42], 'f2': [0.21, 0.02], 'n': 8},
                  '+TEH1': {'tau1': [0.24, 0.03], 'f1': [0.59, 0.02], 'tau2': [7.1, 0.38], 'f2': [0.41, 0.01], 'n': 10}}},
    'TablaS1_entrada_inactivacion_lenta': {'protocolo': 'prepulso a −10 mV de 0–25 s, 100 ms a −120 mV, test; 1 exponencial; media ± EEM',
        'unidad_tau': 's (impresa «msec» en el suplemento; el biólogo la lee en segundos por el protocolo de 0–25 s, informes/3b/firma-biologo-A.md «Dudas del documentalista»; marca de la unidad ⚪)',
        'filas': {'DmNav9-1': {'tau': [3.58, 0.81], 'f': [0.99, 0.01], 'n': 10}, '+TipE': {'tau': [5.34, 0.43], 'f': [0.99, 0.01], 'n': 9},
                  '+TEH1': {'tau': [2.37, 0.35], 'f': [0.99, 0.01], 'n': 12}}},
}
json.dump(J, open(os.path.join(EQ, 'datos/3b/ajuste/J5_canales.json'), 'w'), ensure_ascii=False, indent=1)
for p in B + D: print(p['V_mV'], p['serie'], p['tau_ms'], p['EEM_ms'])
print('cal', calB, calXB, calD, calXD); print('3B', F3, suelo, cal3, cal3x)
