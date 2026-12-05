"""Juguete «detección» del examen 3b: exporta unos barridos reales de Salman (ABF en bruto) y lo que cuenta en ellos la regla en Python
(banco/m3b/fase0/salman_leer.detectar), para que banco/m3b/examen/juguetes.js compruebe que la copia en JavaScript (medidas.detectarSalman)
da lo mismo. Salida SELLADA (son trazas del bloque S): datos/3b/comprobacion/matematico/juguete_barridos.json.
Uso: <python con pyabf> banco/m3b/examen/exportar_barridos.py"""
import json, os, sys, pyabf
RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
sys.path.insert(0, os.path.join(RAIZ, 'banco/m3b/fase0'))
import importlib.util
spec = importlib.util.spec_from_file_location('sl', os.path.join(RAIZ, 'banco/m3b/fase0/salman_leer.py'))
src = open(spec.origin).read().replace('\nmain()', '\n')   # solo la función detectar, sin ejecutar la lectura entera
g = {'__file__': spec.origin}; exec(compile(src, spec.origin, 'exec'), g)
SEL = [('descargas/salman-abf/extraido/ABAF/N5/23n09018.abf', 9), ('descargas/salman-abf/extraido/ABAF/N8/23n22003.abf', 8),
       ('descargas/salman-abf/extraido/ABAF/N8/23n22016.abf', 8), ('descargas/salman-abf/extraido/ABAF/N4/23n08030.abf', 9),
       ('descargas/salman-abf/extraido/ABAF/N6/23n15028.abf', 9), ('descargas/salman-abf/extraido/ABAF/N7/23n21020.abf', 8),
       ('descargas/salman-abf-5ht/extraido/ILN2fs ABAFS 5HT/N2/Pre 5hT/24528010.abf', 5), ('descargas/salman-abf-5ht/extraido/ILN2fs ABAFS 5HT/N1/Pre 5HT/24527011.abf', 9)]
out = []
for f, s in SEL:
    a = pyabf.ABF(os.path.join(RAIZ, f)); a.setSweep(s); y = [round(float(x), 4) for x in a.sweepY]
    sp = g['detectar'](__import__('numpy').array(y))
    out.append(dict(archivo=f, barrido=s, v=y, python=[dict(i_umbral=q['i_umbral'], i_pico=q['i_pico'], amp=round(q['amp'], 3)) for q in sp]))
d = os.path.join(RAIZ, 'datos/3b/comprobacion/matematico'); os.makedirs(d, exist_ok=True)
json.dump(dict(SELLADO='Trazas del bloque S (M3B-02): solo para el juguete de detección.', barridos=out), open(d + '/juguete_barridos.json', 'w'))
print([(o['archivo'][-12:], o['barrido'], len(o['python'])) for o in out])
