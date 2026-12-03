# EXAMEN SELLADO X2 — lector de figuras. Salman et al. 2026 (preprint, PMC13361993), Fig. 3A:
# lLN2F_b (Full), escalones de corriente de 50 pA de −100 a 350 pA (pie de figura), superpuestos.
# Fuente: nihpp-2025.08.19.671125v1-f0003.jpg (733 × 750, la única copia disponible; el PDF de PMC/bioRxiv
# no se puede bajar). Resolución baja: ≈ 5,3 ms y 0,6 mV por píxel.
# SOLO para banco/examen/.
import json, subprocess, numpy as np
JPG = '~/proyectos/mosca-lecturas/hz_ln/figs/salman/nihpp-2025.08.19.671125v1-f0003.jpg'
OUT = '~/jarvis-hud/fly/fusion/ln/equipo/banco/examen/'
raw = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', JPG, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                     capture_output=True, check=True, stdin=subprocess.DEVNULL).stdout
a = np.frombuffer(raw, np.uint8).reshape(750, 733, 3).astype(float)
d = np.clip((255 - a.mean(2)) / (255 - 60), 0, 1)        # oscuridad 0..1 (tinta verde ≈ 60–70 de gris)
# ---- escalas: barra de 200 ms (fila 159) y barra de 10 mV (columna 170) por integral de tinta ----
# largo de una barra = tinta total / tinta de una sección del núcleo (independiente del grosor y del gris de la barra)
ink = 255 - a.mean(2)
hb = ink[156:162, 124:172]; L200 = float(hb.sum() / np.median(hb.sum(0)[8:-8]))
vb = ink[136:157, 169:172]; vb2 = ink[136:157, 169:172]; L10 = float(vb2.sum() / np.median(vb.sum(1)[5:-5]))
ms_px = 200 / L200; mV_px = 10 / L10
# ---- base y escalón: columna media de las filas 125–155 (zona de las trazas bajas) ----
base_fila = float((d[120:145, 25:44] * np.arange(120, 145)[:, None]).sum() / d[120:145, 25:44].sum())
# inicio/fin: donde aparece la traza más baja (−100 pA, fila ≈ 149) -> primeras/últimas columnas con tinta en 146–152
# inicio y fin: columnas con más tinta vertical entre las filas 95 y 128 (los saltos de todas las trazas)
xs = np.arange(40, 150); vert = d[95:128, 40:150].sum(0)
def cen(lo, hi):
    m = (xs >= lo) & (xs <= hi); w = vert[m] ** 2; return float((w * (xs[m] + 0.5)).sum() / w.sum())
on_c = cen(43, 52); off_c = cen(135, 145)
on, off = on_c - 0.5, off_c - 0.5
# ---- disparos: columnas con tinta por encima de la fila 60 (todas las trazas superpuestas) ----
pr = d[20:55, 40:150].sum(0)               # tinta vertical por columna en la zona de los picos
disp = []
for i in range(1, len(pr) - 1):
    if pr[i] > 8 and pr[i] >= pr[i - 1] and pr[i] > pr[i + 1]:
        x0 = i + 40; w = pr[i - 1:i + 2]; xc = float((w * (np.arange(x0 - 1, x0 + 2) + 0.5)).sum() / w.sum())
        pico = int(np.where(d[0:60, x0] > 0.35)[0][0])
        disp.append(dict(x_px=xc, t_ms=(xc - (on + 0.5)) * ms_px, fila_pico=pico, pico_sobre_base_mV=(base_fila - pico) * mV_px,
                         tinta=float(pr[i])))
# separar disparos que caen en columnas vecinas (anchura > 2 px = dos disparos)
# niveles de las trazas a mitad del escalón (columna 105 ± 1): máximos locales de oscuridad
col = d[60:160, 104:107].mean(1); filas = np.arange(60, 160)
picos = [int(filas[i]) for i in range(1, len(col) - 1) if col[i] > 0.45 and col[i] >= col[i - 1] and col[i] >= col[i + 1]]
R = dict(
    examen='X2 (SELLADO): Salman 2026 Fig. 3A, Full (lLN2F_b), escalones −100…350 pA cada 50 pA; 🟡 baja resolución',
    calibracion=dict(barra_200ms_px=L200, ms_por_px=ms_px, barra_10mV_px=L10, mV_por_px=mV_px,
                     base_fila=base_fila, base_rotulo='−50 mV (rótulo de la figura, sin corregir)'),
    escalon=dict(x_inicio=on_c, x_fin=off_c, duracion_ms=(off - on) * ms_px),
    disparos_todas_las_trazas=disp, n_grupos=len(disp),
    niveles_mitad_escalon=dict(filas=picos, mV_sobre_base=[(base_fila - f) * mV_px for f in picos]))
json.dump(R, open(OUT + 'X2.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(R, indent=1, ensure_ascii=False))
