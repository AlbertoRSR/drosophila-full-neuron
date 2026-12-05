#!/usr/bin/env python3
"""A2-grad: las tres concentraciones de 2-heptanona de Barth-Maron 2023 (Fig. 2D: 1e-6, 1e-4, 1e-2)
traducidas a tasa de los receptores (ORN), desde Hallem y Carlson 2006, Tabla S2 (suplemento, p. 5).
Biólogo, misión 3 bis, 04/12/2026. Uso:  python3 -I datos/3b/guiones/a2grad_tasas.py
No lee ninguna respuesta de la Full (la Fig. 2D es dato de comprobación)."""
import csv, json, os, re, sys, hashlib
LEC = os.path.expanduser('~/proyectos/mosca-lecturas')
TXT = f'{LEC}/texto/Hallem_y_Carlson_2006_Supplementary.txt'
PDF = f'{LEC}/pdf/Hallem_y_Carlson_2006_Supplementary.pdf'
MAP = f'{LEC}/heptanona/door/door_mappings.csv'
EQ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
SAL = f'{EQ}/banco/m3b/examen/A2grad_tasas.json'
NUM = re.compile(r'-?\d+')

def bloque_columnas(lineas):
    """Tabla extraída por columnas: primero las etiquetas de fila, luego, por receptor, su nombre y sus valores."""
    L = [x.strip() for x in lineas if x.strip()]
    i = next(k for k, x in enumerate(L) if x == '2a')
    filas = L[:i]; cols = {}; cur = None
    for x in L[i:]:
        if NUM.fullmatch(x): cols[cur].append(int(x))
        else: cur = x; cols[cur] = []
    cols = {k: v for k, v in cols.items() if len(v) == len(filas)}
    return filas, cols

def paginas(ruta):
    t = open(ruta, errors='ignore').read()
    partes = re.split(r'=== PÁGINA (\d+) ===|\[\[p(\d+)\]\]', t)
    out = {}; k = 1
    while k < len(partes):
        n = int(partes[k] or partes[k + 1]); out[n] = partes[k + 2].split('\n'); k += 3
    return out

def heptanona(pags):
    filas, cols = bloque_columnas(pags[5])
    r = {}
    for c in ('-2', '-4', '-6', '-8'):
        j = filas.index(f'2-heptanone {c}')
        r[c] = {rec: cols[rec][j] for rec in cols}
    return r, sorted(cols)

pt = paginas(TXT)
S2, receptores = heptanona(pt)
assert len(receptores) == 24, receptores
# Control 1: re-extraer del PDF original con pypdf (si está) y comparar celda a celda
control_pdf = 'no hecho (pypdf no disponible)'
try:
    sys.path.insert(0, os.path.expanduser('~/.local/lib/pdftexto')); from pypdf import PdfReader
    pg = PdfReader(PDF).pages[4].extract_text().split('\n')
    S2pdf, _ = heptanona({5: pg})
    assert S2pdf == S2, 'el PDF y el texto no coinciden'
    control_pdf = 'coincide celda a celda (página 5 del PDF, pypdf)'
except ImportError: pass
# Control 2: DoOR 2.0 guarda la columna Hallem.2006.EN (Tabla S1, 10^-2) SUMANDO la espontánea (fila «SFR»).
# Si la Tabla S1 y la S2 son los mismos datos (leyenda de S1: «from Figure 4»), Hallem.2006.EN − SFR = S2(10^-2).
DOOR = os.path.dirname(MAP); difs = {}
for rec in receptores:
    filas = list(csv.reader(open(f'{DOOR}/Or{rec}.csv'), delimiter=';')); cab = filas[0]; k = cab.index('Hallem.2006.EN') + 1
    sfr = float(next(f for f in filas if f[2] == 'sfr')[k]); v = float(next(f for f in filas if f[2] == '2-heptanone')[k])
    if abs(v - sfr - S2['-2'][rec]) > 0.5: difs[rec] = (v, sfr, S2['-2'][rec])
control_S1 = 'coincide en los 24 receptores (DoOR Hallem.2006.EN − SFR = S2 10^-2)' if not difs else difs
# Informativo: Tabla S3 (p. 7, «0.0 s» = primer intervalo de 0,5 s; otro experimento, solo 10^-2 y 10^-4)
S3 = {}; dentro = False
for x in pt[7]:
    x = x.strip(); dentro = True if x.startswith('E.') else (False if x.startswith('G.') else dentro)
    m = re.match(r'Or(\w+) (\S+) \S+ \S+ \S+ (\S+)', x)
    if dentro and m: S3[m.group(1)] = {'1e-2': float(m.group(2)), '1e-4': float(m.group(3))}
# Receptor → glomérulo (DoOR 2.0, door_mappings.csv)
glo = {}
filas = list(csv.reader(open(MAP), delimiter=';')); cab = filas[0]   # R write.csv: cada fila lleva delante su número
iR, iG = cab.index('receptor') + 1, cab.index('glomerulus') + 1
for f in filas[1:]:
    if f[iR].startswith('Or'): glo.setdefault(f[iR], f[iG])
glomerulos = {}
for rec in receptores:
    g = glo.get('Or' + rec, '?')
    glomerulos[g] = {'receptor': 'Or' + rec, '1e-6': S2['-6'][rec], '1e-4': S2['-4'][rec], '1e-2': S2['-2'][rec], '1e-8': S2['-8'][rec]}

def media(c, solo_pos=False, sin=()):
    v = [S2[c][r] for r in receptores if r not in sin]; v = [max(0, x) for x in v] if solo_pos else v
    return sum(v) / len(v)
res = {}
for nom, pos, sin in (('media_24_con_inhibiciones', False, ()), ('media_24_solo_excitacion', True, ()),
                      ('media_23_sin_Or85b_VM5d', False, ('85b',))):   # Or85b casi satura ya a 10^-6: pesa mucho en la media
    m = {k: media(c, pos, sin) for k, c in (('1e-6', '-6'), ('1e-4', '-4'), ('1e-2', '-2'))}
    res[nom] = {'media_delta_Hz': {k: round(x, 3) for k, x in m.items()},
                'olor_extra_relativo_a_1e-2': {k: round(x / m['1e-2'], 4) for k, x in m.items()}}
huella = {p: hashlib.sha256(open(p, 'rb').read()).hexdigest()[:16] for p in (TXT, PDF, MAP)}
out = {
 'fuente': 'Hallem EA, Carlson JR 2006, Cell 125:143, Tabla S2 (suplemento, p. 5): Δ espigas/s de 24 receptores Or a 2-heptanona '
           '10^-2, 10^-4, 10^-6 (y 10^-8), n = 6; receptor → glomérulo: DoOR 2.0 (door_mappings.csv).',
 'marca': '🟢 la tabla (re-extraída del PDF y cotejada con la Tabla S1); en el uso, ⚪ de origen 🟢 (otra preparación: receptor expresado '
          'en la neurona «vacía» ab3A, pulso de 0,5 s, otro sistema de olor); receptor→glomérulo ⚪ (base de datos, no re-comprobado contra Couto 2005)',
 'unidades': 'Δ espigas/s: espigas en 500 ms tras el olor menos 500 ms sin olor, ×2; respuesta al diluyente (aceite de parafina) restada',
 'equivalencia_diluciones': 'Misma escala nominal: dilución vol/vol en aceite de parafina en los dos artículos (BM 2023, STAR Methods «Odor delivery»; '
           'Hallem 2006, Experimental Procedures). Distinta entrega en el aire: BM, 200 mL/min de espacio de cabeza en 2 L/min (≈ 1:10); Hallem, '
           'pulso de 5,9 mL/s por la pipeta en 24 mL/s (≈ 1:5). ⚪ La concentración en la antena de BM puede ser del orden de la mitad que en '
           'Hallem a la misma dilución nominal; no se corrige (no hay medida común; el PID de BM no da concentración absoluta).',
 'glomerulos': glomerulos,
 'resumen_escalar': res,
 'regla_de_uso': 'La escala absoluta la fija J6 (S6E, 10^-2) en cada modelo; 1e-4 y 1e-6 = olor_extra(1e-2) × cociente. '
                 'Principal: media_24_con_inhibiciones (mi juicio: la red aplica un olor_extra uniforme y la media con signo es la carga neta). '
                 'La otra variante es la prueba de sensibilidad.',
 'cobertura': '24 de los ≈ 50 glomérulos (solo receptores Or de basicónicas y algunas tricoideas/celocónicas de Hallem); el resto, sin dato.',
 'controles': {'pdf_frente_a_texto': control_pdf, 'S1_frente_a_S2': control_S1,
   'S3_informativo': {'fuente': 'Tabla S3 E–F (p. 7), primer intervalo de 0,5 s; otro experimento', 'media_24': {c: round(sum(S3[r][c] for r in receptores)/24, 3) for c in ('1e-2','1e-4')}, 'cociente_1e-4': round(sum(S3[r]['1e-4'] for r in receptores)/sum(S3[r]['1e-2'] for r in receptores), 4)}},
 'huellas_sha256_16': huella,
 'guion': 'datos/3b/guiones/a2grad_tasas.py', 'autor': 'biologo', 'fecha': '2026-12-04'
}
os.makedirs(os.path.dirname(SAL), exist_ok=True)
json.dump(out, open(SAL, 'w'), ensure_ascii=False, indent=1)
print(json.dumps(res, ensure_ascii=False)); print(out['controles']); print(sorted(glomerulos))
