# Lector — Barth-Maron 2023, Fig. 2D, fila LN2F_b (Full): ΔV frente a concentración, células sueltas y media.
# VECTOR (pág. 4 del PDF). Marcas del eje y 0…20 mV (residuo < 0,04 mV). Líneas grises = células; negra = media.
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I -W ignore bm2D_leer.py
import json, numpy as np, fitz
D = fitz.open('~/proyectos/mosca-lecturas/pdf/Barth-Maron_2023.pdf')[3].get_drawings()
marcas = sorted((d['rect'].y0 + d['rect'].y1) / 2 for d in D if len(d['items']) == 1 and abs(d['rect'].x0 - 335.3) < 0.05 and 210 < d['rect'].y0 < 280 and d['rect'].y1 - d['rect'].y0 < 0.5 and abs((d['rect'].y0 + d['rect'].y1) / 2 - 217.67) > 0.5)   # 217,67: marca del panel de arriba
assert len(marcas) == 6, marcas
a = np.polyfit(sorted(marcas, reverse=True), [0, 4, 8, 12, 16, 20], 1)
X = {'1e-6': 337.08, '1e-4': 377.2, '1e-2': 417.32}
cel, media = [], None
for d in D:
    r = d['rect']; f = d.get('fill')
    if not (336.5 < r.x0 < 378 and 215 < r.y0 < 280 and r.x1 > 417 and f is not None and d['items'][0][0] == 'l'): continue
    P = np.array([[q.x, q.y] for it in d['items'] for q in it[1:]])
    v = {c: (round(float(np.polyval(a, P[np.abs(P[:, 0] - x) < 0.5, 1].mean())), 2) if (np.abs(P[:, 0] - x) < 0.5).any() else None) for c, x in X.items()}
    if f[0] < 0.1: media = v
    else: cel.append(v)
v2 = np.array([c['1e-2'] for c in cel])
R = dict(fuente='Barth-Maron 2023 Fig. 2D, fila LN2F_b (vector, pág. 4)', mV_por_pt=float(-a[0]),
         residuo_eje_mV=float(np.max(np.abs(np.polyval(a, sorted(marcas, reverse=True)) - [0, 4, 8, 12, 16, 20]))),
         media_dibujada=media, celulas=cel, n_lineas=len(cel),
         a_1e_2=dict(n=len(v2), media=round(float(v2.mean()), 2), de=round(float(v2.std(ddof=1)), 2), mediana=float(np.median(v2)), min=float(v2.min()), max=float(v2.max())))
json.dump(R, open('~/jarvis-hud/fly/fusion/ln/equipo/figuras/bm2D.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(R, ensure_ascii=False))
