# Lector de figuras — Seki et al. 2010 (J Neurophysiol 104), Fig. 2, paneles 4 (A4, B4, C4, D4):
# frecuencia de disparo frente al POTENCIAL DE MEMBRANA (eje x en mV; no es la corriente), en los primeros
# 200 ms tras el 1.er disparo (■) y en 200 ms pasados 2 s de estímulo (□); media ± SE.
# La figura es VECTORIAL: marcas, líneas y barras de error se leen como coordenadas exactas.
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I seki2_panel4_leer.py
import json, numpy as np, warnings, re
warnings.filterwarnings('ignore')
import fitz
PDF = '~/proyectos/mosca-lecturas/pdf/Seki_2010.pdf'
OUT = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
pg = fitz.open(PDF)[4]; D = pg.get_drawings()
texto = pg.get_text()
# caja de cada panel (pt) y clase según el pie de figura
PANELES = {'A4': ((283, 85, 392, 177), 'Krasavietz_class1'), 'B4': ((283, 238, 392, 328), 'Krasavietz_class2'),
           'C4': ((283, 392, 392, 483), 'NP1227_class1'), 'D4': ((283, 545, 392, 631), 'NP2426_class1')}
def dentro(p, c): return c[0] <= p.x <= c[2] and c[1] <= p.y <= c[3]
R = dict(figura='Seki et al. 2010, Fig. 2 paneles 4 (frecuencia frente a potencial de membrana), PDF vectorial pág. 5',
         clase='🟡 leído de figura', aviso_eje_x='el eje x es el POTENCIAL DE MEMBRANA (mV, sin corregir), no la corriente; la figura no da la corriente de cada punto',
         series={'lleno': 'primeros 200 ms tras el 1.er disparo', 'hueco': '200 ms pasados 2 s de estímulo'}, paneles={})
for nom, (caja, clase) in PANELES.items():
    segs, llenos, huecos = [], [], []
    for d in D:
        for it in d['items']:
            if it[0] == 'l' and dentro(it[1], caja) and dentro(it[2], caja):
                segs.append((it[1].x, it[1].y, it[2].x, it[2].y))
            elif it[0] == 're' and dentro(it[1].tl, caja) and dentro(it[1].br, caja) and it[1].width < 3:
                c = ((it[1].x0 + it[1].x1) / 2, (it[1].y0 + it[1].y1) / 2)
                (llenos if d.get('fill') is not None else huecos).append(c)
    S = np.array(segs)
    hz = S[np.abs(S[:, 1] - S[:, 3]) < 1e-3]; vt = S[np.abs(S[:, 0] - S[:, 2]) < 1e-3]
    eje = hz[np.argmax(np.abs(hz[:, 2] - hz[:, 0]))]; y_eje = eje[1]
    # marcas del eje x: verticales que bajan del eje ≥ 2 pt
    xt = sorted(set(round(v[0], 3) for v in vt if max(v[1], v[3]) > y_eje + 2 and min(v[1], v[3]) > y_eje - 1))
    # marcas del eje y: horizontales cortas (2,5–3,2 pt) en el borde izquierdo
    x_izq = min(min(h[0], h[2]) for h in hz)
    yt = sorted(set(round(h[1], 3) for h in hz if abs(min(h[0], h[2]) - x_izq) < 0.05 and 2.5 < abs(h[2] - h[0]) < 3.2), reverse=True)
    etx = np.arange(-50, -14, 5.0); ety = np.arange(0, 10 * len(yt), 10.0)
    assert len(xt) == len(etx), (nom, xt)
    Ax = np.polyfit(xt, etx, 1); Ay = np.polyfit(yt, ety, 1)
    rx = np.array(etx) - np.polyval(Ax, xt); ry = np.array(ety) - np.polyval(Ay, yt)
    def mV(x): return float(np.polyval(Ax, x))
    def Hz(y): return float(np.polyval(Ay, y))
    # barras de error: verticales en una x de marca, sin las marcas del eje, con remates horizontales
    barras = [v for v in vt if min(v[1], v[3]) < y_eje - 0.5 and any(abs(v[0] - x) < 0.05 for x in xt) and abs(v[1] - v[3]) > 1e-3]
    puntos = {'lleno': [], 'hueco': []}
    for serie, marcas in (('lleno', llenos), ('hueco', huecos)):
        for (cx, cy) in sorted(marcas):
            b = [v for v in barras if abs(v[0] - cx) < 0.3 and abs((v[1] + v[3]) / 2 - cy) < 0.3]
            se = abs(b[0][1] - b[0][3]) / 2 / abs(1 / Ay[0]) if b else 0.0
            puntos[serie].append(dict(V_mV=round(mV(cx), 2), f_Hz=round(Hz(cy), 2), SE_Hz=round(se, 2),
                                      barra='visible' if b else 'sin barra (SE menor que la marca o nula)'))
    R['paneles'][nom] = dict(clase=clase, escala=dict(pt_por_5mV=float(5 / Ax[0]), pt_por_10Hz=float(10 / Ay[0]),
                             residuo_x_mV=float(np.abs(rx).max()), residuo_y_Hz=float(np.abs(ry).max()),
                             marca_pt=2.41, marca_Hz=float(2.81 * abs(Ay[0])), cuantizacion_coordenadas_pt=0.001),
                             **puntos)
# n de cada panel según el pie (texto del PDF: «n = 5», etc.; el signo «=» puede faltar en la extracción)
R['n_pie'] = {'A4': 5, 'B4': 5, 'C4': 8, 'D4': 6}
R['barras'] = 'ERROR DE LA MEDIA (SE), según el pie: «Data, means ± SE; n = …» (n = neuronas). SE = media longitud de la barra'
R['solapes'] = 'cuando ■ y □ coinciden (p. ej., 0 Hz o B4 a −50/−45), la barra no se puede atribuir a una sola serie: se da la misma a las dos'
R['voltaje_de_cada_escalon'] = 'la figura NO da la corriente de cada punto: los puntos están en potenciales nominales de −50 a −15 mV cada 5 mV (el eje x es el potencial de membrana, sin corregir)'
import datetime
R['hora_lectura'] = datetime.datetime.now().strftime('%Y-%m-%d %H:%M')
for k, v in R['paneles'].items(): v['n'] = R['n_pie'][k]
json.dump(R, open(OUT + 'seki2_panel4.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(R, indent=1, ensure_ascii=False))
