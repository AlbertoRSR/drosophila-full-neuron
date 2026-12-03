# Convierte la lectura VECTORIAL de la Fig. 3C del lector (figuras/bm3C_traza_vector.npz + bm3C_bruto.json) en banco/real_vector.json
# para el banco común (banco, 21/11/2026). Sin tocar nada de la lectura: solo cambia el origen (t = 0 en el salto del voltaje al empezar el
# escalón, como el lector) y lleva los bordes de la tinta a una rejilla de 1 ms (interpolación lineal; la traza tiene un punto cada ≈ 1,4 ms).
# Disparos de la real y fin del escalón: de figuras/bm3C.json, la lectura CERRADA del lector (fuente única para puntuar, PLAN §10.12): t_s = media de
# la banda del vector y del JPEG; 8 disparos (el 8.º, 5,981 s, es DISPARO 🟡); fin = salto del voltaje 6,005 s. La traza sigue saliendo del .npz del vector.
# Uso (necesita numpy): ~/jarvis-hud/fly/atlas/venv/bin/python3 banco/real_vector.py
import json, numpy as np
F = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'; O = '~/jarvis-hud/fly/fusion/ln/equipo/banco/real_vector.json'
z = np.load(F + 'bm3C_traza_vector.npz'); R = json.load(open(F + 'bm3C_bruto.json')); L = json.load(open(F + 'bm3C.json'))
t0 = R['escalon']['salto_voltaje_inicio_respecto_linea_corriente_s']
t = z['t'] - t0
T = np.arange(np.ceil(t[0] * 1000) / 1000, t[-1], 0.001)
hi = np.interp(T, t, z['V_sup']); lo = np.interp(T, t, z['V_inf'])
sp = [d['t_s'] for d in L['disparos']]
json.dump(dict(fuente='traza: figuras/bm3C_traza_vector.npz (origen de bm3C_bruto.json); disparos, fin y pluma: figuras/bm3C.json (lectura cerrada del lector)', origen_s=t0,
               T=[round(x, 4) for x in T.tolist()], lo=[round(x, 4) for x in lo.tolist()], hi=[round(x, 4) for x in hi.tolist()],
               sp=sp, off=L['escalon']['vector_s'], pluma_ms=L['calibracion']['pluma']['ms'] / 2, pluma_mV=L['calibracion']['pluma']['mV']), open(O, 'w'))
print('real_vector.json:', len(T), 'puntos de', T[0], 'a', T[-1], 's · disparos', [round(x, 3) for x in sp], '· fin', L['escalon']['vector_s'], '· pluma ±%.2f ms × ±%.3f mV' % (L['calibracion']['pluma']['ms'] / 2, L['calibracion']['pluma']['mV'] / 2))
