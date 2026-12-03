"""Fase 0.3/0.4 (matemático, misión 3 bis). Lee los ABF de los escalones (protocolo «STEPS Stims») de las 16 Full de Salman
y deja, por célula y barrido: corriente, voltajes, disparos detectados (con umbral y voltaje previo).
Uso:  <python con pyabf> banco/m3b/fase0/salman_leer.py   (lo llama banco/m3b/fase0/hacer.sh)
Salida: datos/3b/comprobacion/matematico/salman_barridos.json (SELLADA, M3B-02: lleva rasgos del bloque S).
Detección (decidida a priori mirando solo el ruido, ver pruebas-baratas.md §métodos):
  V suavizada con media móvil de 3 muestras (0,6 ms); dV/dt en mV/ms.
  candidato = máximo local de dV/dt ≥ 2 mV/ms (≈ 10× el percentil 99 del ruido, 0,12–0,38 mV/ms);
  pico = máximo de V en los 3 ms siguientes; pie = V mínima en los 4 ms anteriores al máximo de dV/dt;
  es disparo si pico − pie ≥ 2 mV y V cae ≥ 1 mV desde el pico en los 6 ms siguientes (forma de disparo, no
  la subida del escalón); disparos separados ≥ 3 ms.
  Además: estrecho (vuelve bajo la mitad de la altura en ≤ 4 ms) y, tras un disparo, se salta hasta el mínimo
  de su poshiperpolarización (≤ 15 ms) + 2 ms. Se descartan los que nacen en 0–10 ms tras el inicio o el final del
  escalón (la subida o bajada del escalón deforma la detección): campo «borde».
  Umbral = V en la última muestra antes del máximo de dV/dt con dV/dt ≤ 0,2·máx (busca hasta 4 ms atrás).
  Voltaje previo = media de V en [t_umbral − 100, t_umbral − 10] ms.
"""
import pyabf, numpy as np, glob, json, os, sys, hashlib
RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
FS = 5.0  # muestras por ms (5 kHz)
def celulas():
    out = {}
    for f in sorted(glob.glob(RAIZ + '/descargas/salman-abf/extraido/ABAF/*/*.abf')):
        out.setdefault('A-' + f.split('/')[-2], []).append(f)
    for f in sorted(glob.glob(RAIZ + '/descargas/salman-abf-5ht/extraido/*/*/*/*.abf')):
        out.setdefault('S-' + f.split('/')[-3].split()[0], []).append(f)
    return out

def detectar(y):
    ys = np.convolve(y, np.ones(3) / 3, 'same'); ys[0] = y[0]; ys[-1] = y[-1]
    d = np.gradient(ys) * FS
    sp = []; i = 6
    n = len(y)
    while i < n - 40:
        if d[i] >= 2.0 and d[i] >= d[i - 1] and d[i] >= d[i + 1]:
            k = i
            pk = i + int(np.argmax(ys[i:i + 15])); vp = ys[pk]
            foot = ys[max(0, i - 20):i + 1].min()
            caida = vp - ys[pk:pk + 30].min()
            if vp - foot >= 2.0 and caida >= 1.0:
                j = k
                lim = max(1, k - 20)
                while j > lim and d[j] > 0.2 * d[k]: j -= 1
                mitad = 0.5 * (vp + ys[j])
                estrecho = bool(np.any(ys[pk:pk + 20] < mitad))   # vuelve por debajo de la mitad en ≤ 4 ms
                if estrecho:
                    sp.append(dict(i_umbral=int(j), i_pico=int(pk), umbral=float(ys[j]), pico=float(vp),
                                   dvdt=float(d[k]), amp=float(vp - ys[j])))
                    fin = pk + int(np.argmin(ys[pk:pk + 75]))    # salta hasta el mínimo de la poshiperpolarización (≤ 15 ms)
                    i = max(pk + 15, fin + 10); continue
        i += 1
    return sp

def main():
    res = {}
    for c, fs in celulas().items():
        filas = []
        for f in fs:
            try: a = pyabf.ABF(f)
            except Exception: continue
            if not a.protocol.startswith('STEPS'): continue
            e = a._epochPerDacSection
            # forma del escalón: base [0:p1], escalón [p1:p2], después [p2:fin] (p1 = 328; p2 = 2828 o 4328)
            a.setSweep(0)
            p1, p2 = a.sweepEpochs.p1s[2], a.sweepEpochs.p2s[2]
            assert p1 == 328 and p2 in (2828, 4328) and len(a.sweepY) == 5000, f
            base = e.fEpochInitLevel[0]
            for s in range(a.sweepCount):
                a.setSweep(s); y = a.sweepY.astype(float)
                nivel = e.fEpochInitLevel[1] + s * e.fEpochLevelInc[1]
                assert abs(np.max(np.abs(a.sweepC[p1:p2] - nivel))) < 1e-6
                sp = detectar(y)
                for q in sp:
                    t = q['i_umbral']
                    a0, a1 = t - 500, t - 50
                    q['t_ms'] = t / FS
                    q['v_previo'] = float(y[a0:a1].mean()) if a0 >= 0 else None
                    # zona: 0 = base antes, 1 = escalón, 2 = después; ventana previa limpia si no cruza bordes
                    zona = 0 if t < p1 else (1 if t < p2 else 2)
                    lo = {0: 0, 1: p1, 2: p2}[zona]
                    q['zona'] = zona
                    q['borde'] = bool(0 <= t - p1 < 50 or 0 <= t - p2 < 50 or p2 - 15 <= q['i_pico'] < p2)
                    q['previo_limpio'] = bool(a0 >= lo + 25) # ≥ 5 ms tras el borde
                filas.append(dict(archivo=os.path.relpath(f, RAIZ), hora=str(a.abfDateTime), barrido=s,
                                  I_base=base, I_holding=float(a.holdingCommand[0]), I_escalon=nivel, dI=nivel - base, p1=int(p1), p2=int(p2),
                                  v_base=float(y[25:320].mean()), v_fin=float(np.median(y[p2 - 1000:p2])),
                                  v_min=float(np.min(np.convolve(y[p1:p2], np.ones(25) / 25, 'valid'))),
                                  v_despues=float(np.median(y[4500:5000])),
                                  sd_base=float(y[25:320].std()),
                                  disparos=sp))
        res[c] = filas
    destino = os.path.join(RAIZ, 'datos/3b/comprobacion/matematico'); os.makedirs(destino, exist_ok=True)
    h = hashlib.sha256(open(__file__, 'rb').read()).hexdigest()[:12]
    json.dump(dict(guion='banco/m3b/fase0/salman_leer.py', huella=h, celulas=res), open(destino + '/salman_barridos.json', 'w'))
    for c, filas in res.items():
        print(c, len(filas), 'barridos', sum(len(r['disparos']) for r in filas), 'disparos')
main()
