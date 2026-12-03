"""Tablas transcritas a mano (no hay figura que digitalizar) y comprobadas contra la imagen de la tabla,
que este guion renderiza junto al JSON para que cualquiera repita la comprobación.
  * Seki et al. 2010, J Neurophysiol 104:1007, Tabla 1 (pág. 2 del PDF) → ../comprobacion/N_seki2010_tabla1.json (bloque N, SELLADO)
  * O'Dowd y Aldrich 1988, J Neurosci 8:3633, Tabla 1 (pág. 7 del PDF) y Fig. 5 (pág. 5) → ../ajuste/J5_canales.json
  * Wang et al. 2013, PLoS ONE 8:e67551, Tabla 1 (texto PMC: ~/proyectos/mosca-lecturas/texto/Wang_2013.txt, líneas 108–145;
    no hay PDF del artículo en pdf/) → ../ajuste/J5_canales.json
Documentalista, misión 3 bis, 2026-12-04."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from pdfvec import RAIZ, pymupdf
L = os.path.expanduser('~/proyectos/mosca-lecturas')
os.makedirs(os.path.join(RAIZ, 'comprobacion', 'figuras'), exist_ok=True)

def render(pdf, pag, buscar, ancho, alto, ruta, dx=-10):
    p = pymupdf.open(pdf)[pag - 1]
    r = p.search_for(buscar)[0]
    p.get_pixmap(dpi=170, clip=pymupdf.Rect(r.x0 + dx, r.y0 - 15, r.x0 + dx + ancho, r.y0 + alto)).save(ruta)

# --- Seki 2010, Tabla 1 ---
render(L + '/pdf/Seki_2010.pdf', 2, 'Electrophysiological properties of local', 560, 190,
       os.path.join(RAIZ, 'comprobacion', 'figuras', 'seki2010_tabla1.png'), dx=-56)
col = ['umbral_mV', 'R_entrada_GOhm', 'amplitud_disparo_mV', 'semianchura_ms', 'posthiperpolarizacion_mV', 'adaptacion_pc', 'acomodacion_amplitud_pc', 'n']
filas = {
    'Krasavietz_class1': [(-39.0, 4.1), (1.03, 0.80), (60.3, 10.2), (1.98, 0.56), (-1.5, 1.2), (60.5, 5.0), (83.5, 6.4), 5],
    'Krasavietz_class2': [(-28.4, 8.4), (0.77, 0.22), (62.4, 8.6), (1.93, 0.34), (-6.9, 3.3), (62.3, 9.0), (103.0, 2.1), 6],
    'NP1227_class1': [(-39.1, 3.8), (1.24, 0.59), (46.6, 5.9), (1.86, 0.43), None, (96.1, 7.2), (80.8, 8.2), 8],
    'NP2426_class1': [(-22.2, 7.9), (0.74, 0.17), (54.3, 4.1), (2.12, 0.40), (-4.6, 2.3), (88.3, 8.4), (81.4, 13.9), '4 (6)'],
}
seki = {'SELLADO': 'Bloque N. Los modeladores no leen esto hasta la Fase 3 (M3B-02).',
        'fuente': 'Seki Y, Rybak J, Wicher D, Sachse S, Hansson BS (2010) J Neurophysiol 104:1007–1019, Tabla 1 (pág. 2 del PDF ~/proyectos/mosca-lecturas/pdf/Seki_2010.pdf)',
        'guion': 'datos/3b/guiones/transcribir_tablas.py', 'imagen_de_comprobacion': 'datos/3b/comprobacion/figuras/seki2010_tabla1.png',
        'marca': '🟢 medido (tabla publicada), media ± DE entre células',
        'preparacion_segun_articulo': 'cerebro aislado («isolated brain preparation», Métodos); LN por líneas GAL4 (Krasavietz, NP1227, NP2426); NO son Full',
        'potencial_union': 'el texto no lo menciona: no comprobable',
        'definiciones_del_pie': {
            'umbral': 'potencial medio de la traza en la que aparece el primer disparo',
            'R_entrada': 'pendiente de la parte lineal de la curva I–V alrededor de −50 mV',
            'disparo': 'primer disparo justo por encima del umbral; amplitud pico a pico',
            'adaptacion': 'disparos en los primeros 500 ms desde el primero / disparos en el primer 1 s (50 % = no adapta; 100 % = adapta mucho), en la primera traza con > 5 disparos en 1 s',
            'acomodacion': 'amplitud del 1.er disparo frente al 6.º en la traza a 10 mV sobre el umbral',
            'escalones': 'pulsos de 3 s, 3–20 pA, cada 11 s (Métodos)'},
        'columnas': col,
        'clases': {k: {c: (None if v is None else (v if not isinstance(v, tuple) else {'media': v[0], 'DE': v[1]})) for c, v in zip(col, fila)} for k, fila in filas.items()},
        'nota': 'NP1227_class1: posthiperpolarización no evaluable por disparo en ráfagas (†). NP2426_class1: 6 neuronas clasificadas, 4 cuantificadas (‡).'}
json.dump(seki, open(os.path.join(RAIZ, 'comprobacion', 'N_seki2010_tabla1.json'), 'w'), ensure_ascii=False, indent=1)

# --- J5: canales ---
render(L + '/pdf/ODowd_Aldrich_1988.pdf', 7, 'Voltage dependence of resting', 400, 80,
       os.path.join(RAIZ, 'figuras', 'odowd1988_tabla1.png'))
wang = {}
for nombre, act, fi, si in (
        ('DmNav9-1', (-29.0, 1.1, 5.5, 0.7), (-41.4, 0.8, 4.8, 0.2), (-44.5, 1.8, 5.6, 0.8)),
        ('DmNav9-1 + TipE', (-26.2, 0.5, 5.2, 0.2), (-42.1, 0.7, 5.1, 0.1), (-44.9, 1.4, 5.5, 0.2)),
        ('DmNav9-1 + TEH1', (-41.1, 1.1, 4.6, 0.2), (-51.7, 0.6, 5.0, 0.1), (-60.2, 0.5, 5.0, 0.3)),
        ('DmNav26', (-25.7, 0.2, 3.4, 0.3), (-34.1, 0.1, 4.1, 0.2), (-45.6, 0.2, 5.0, 0.3)),
        ('DmNav26 + TipE', (-24.7, 0.6, 3.4, 0.4), (-40.8, 0.4, 4.2, 0.2), (-44.1, 0.7, 4.5, 0.4)),
        ('DmNav26 + TEH1', (-33.6, 0.6, 3.1, 0.4), (-42.6, 0.6, 4.6, 0.1), (-50.6, 0.3, 4.5, 0.5)),
        ('DmNav22', (-26.7, 1.1, 5.8, 0.5), (-40.7, 0.6, 4.8, 0.1), (-49.2, 0.2, 3.7, 0.2)),
        ('DmNav22 + TipE', (-25.1, 1.2, 7.2, 0.5), (-38.9, 0.5, 4.8, 0.2), (-45.5, 0.8, 5.3, 0.2)),
        ('DmNav22 + TEH1', (-32.1, 0.7, 6.2, 0.3), (-48.3, 0.6, 5.2, 0.1), (-57.9, 0.7, 4.8, 0.1))):
    f = lambda q: {'V12_mV': q[0], 'V12_EEM': q[1], 'k_mV': q[2], 'k_EEM': q[3]}
    wang[nombre] = {'activacion': f(act), 'inactivacion_rapida': f(fi), 'inactivacion_lenta': f(si)}
j5 = {
    'uso_MISION': 'J5: curvas de canales como valores de partida CON MARGEN, no como números libres (MISION §2.2)',
    'guion': 'datos/3b/guiones/transcribir_tablas.py',
    'Wang2013_Para': {
        'fuente': 'Wang L, Nomura Y, Du Y, Dong K (2013) PLoS ONE 8(7):e67551, Tabla 1 (texto PMC3715519 en ~/proyectos/mosca-lecturas/texto/Wang_2013.txt, l. 108–145)',
        'marca': '🟢 medido en ovocitos de Xenopus (⚪ de origen 🟢 si se usa en la Full)',
        'unidades': 'media ± EEM, 12–20 ovocitos; Boltzmann G/Gmax o I/Imax = 1/(1+exp((V−V1/2)/k)) (Métodos, l. 62–65)',
        'protocolos': {'activacion': 'conductancia de pico (Métodos l. 61–63)', 'inactivacion_rapida': 'prepulsos de 100 ms (−120 a 0 mV), test a −10 mV',
                       'inactivacion_lenta': 'prepulsos de 60 s (−100 a 0 mV), 100 ms a −120 mV, test a −10 mV'},
        'nota': 'TipE y TEH1 son subunidades auxiliares; las variantes son de corte y empalme de para (DmNav). Cuál corresponde a la Full: sin dato (biólogo).',
        'tabla': wang,
        'otros': 'Cinética de entrada/recuperación de la inactivación rápida (Fig. 5) y recuperación de la lenta (Tabla 2): en el mismo texto; no transcritas aquí (se piden si el modelador A las necesita).'},
    'ODowd1988_inactivacion_rapida': {
        'fuente': "O'Dowd DK, Aldrich RW (1988) J Neurosci 8(10):3633–3643, Tabla 1 (pág. 7 del PDF, pág. 3639 de la revista) y Fig. 5B (pág. 5, pág. 3637)",
        'imagen_de_comprobacion': 'datos/3b/figuras/odowd1988_tabla1.png',
        'marca': '🟢 medido en neuronas de embrión de Drosophila en cultivo, temperatura ambiente (⚪ de origen 🟢 en la Full)',
        'inactivacion_estado_estacionario_silvestre': {'V12_mV': -40, 'V12_EEM': 1, 'z_carga': 4.2, 'z_EEM': 0.2, 'n': 15,
                                                      'k_mV_derivado': round(25.4 / 4.2, 2),
                                                      'nota': 'ecuación 1 del artículo: I/I0 = 1/(1+exp((V−V1/2)/Y)), Y = kT/ze, kT/e = 25,4 mV; prepulso de 500 ms. «−40 ± 1» leído en la imagen de la tabla (el texto extraído sale corrupto)'},
        'recuperacion_de_la_inactivacion': {'tau_ms': 4.6, 'V_recuperacion_mV': -70, 'n': 1, 'nota': 'una célula de ejemplo, ajuste «a ojo» (Fig. 5B y texto pág. 3637)'},
        'otras_variantes_tabla1': {'napts': [-40, 2, 4.3, 0.2, 11], 'seits1': [-38, 2, 4.4, 0.3, 7], 'seits2': [-43, 3, 3.8, 0.3, 7], 'tip-E': [-45, 4, 3.7, 0.2, 7],
                                   'columnas': ['V12_mV', 'EEM', 'z', 'EEM', 'n']}},
}
json.dump(j5, open(os.path.join(RAIZ, 'ajuste', 'J5_canales.json'), 'w'), ensure_ascii=False, indent=1)
print('ok')
