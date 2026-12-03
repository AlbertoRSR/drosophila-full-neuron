# Lector — Nagel y Wilson 2016 (J Neurosci), Fig. 6B: EPSC normalizado frente al número de estímulo (10 Hz).
# La figura está en VECTOR (pág. 9 del PDF). Se sacan los centros de los círculos (media) y los extremos
# de las barras de error (± SEM, según el pie) de la serie negra (LN, n = 9) y de la gris (PN).
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I -W ignore nagel2016_6B_leer.py
import json, numpy as np, fitz
PDF = '~/proyectos/mosca-lecturas/pdf/Nagel_Wilson_2016.pdf'
OUT = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
pg = fitz.open(PDF)[8]; D = pg.get_drawings()
# ejes: marcas (rectángulos finos) del eje y en x≈336, del eje x en y≈187
ty = sorted(((d['rect'].y0 + d['rect'].y1) / 2) for d in D if len(d['items']) == 1 and abs(d['rect'].x0 - 335.7) < 0.2 and d['rect'].y0 < 190)
tx = sorted(((d['rect'].x0 + d['rect'].x1) / 2) for d in D if len(d['items']) == 1 and abs(d['rect'].y0 - 187.1) < 0.2)
ay = np.polyfit(ty[::-1], [0, .2, .4, .6, .8, 1.0][::-1], 1) if False else np.polyfit(sorted(ty, reverse=True), [0, .2, .4, .6, .8, 1.0], 1)
ax = np.polyfit(tx, [5, 10, 15, 20], 1)
Y = lambda y: float(np.polyval(ay, y)); X = lambda x: float(np.polyval(ax, x))
res_y = [Y(t) - v for t, v in zip(sorted(ty, reverse=True), [0, .2, .4, .6, .8, 1.0])]
# Cada serie tiene: un dibujo de anillos (círculo interior 4 curvas + línea + exterior 4 curvas + línea = 10 piezas
# por marcador), un dibujo de barras de error (3 rectángulos por estímulo: remate de arriba, de abajo y palo)
# y un dibujo con la curva del ajuste (contorno de una línea).
def serie(color):
    anillos = barras = ajuste = None
    for d in D:
        f = d.get('fill'); r = d['rect']
        if f is None or abs(f[0] - color) > 0.02 or r.x0 < 336 or r.y1 > 190 or r.width < 100: continue
        tipos = [it[0] for it in d['items']]
        if tipos[0] == 'c' and len(tipos) >= 100: anillos = d
        elif set(tipos) == {'re'}: barras = d
        elif 'l' in tipos and len(tipos) < 60: ajuste = d
    marcas = []                                   # cada 4 curvas seguidas = un círculo; se queda el exterior
    its = anillos['items']; k = 0; circ = []
    while k < len(its):
        if its[k][0] == 'c' and k + 3 < len(its) and all(it[0] == 'c' for it in its[k:k + 4]):
            P = np.array([[p.x, p.y] for it in its[k:k + 4] for p in it[1:]])
            circ.append(((P[:, 0].min() + P[:, 0].max()) / 2, (P[:, 1].min() + P[:, 1].max()) / 2, P[:, 0].max() - P[:, 0].min()))
            k += 4
        else: k += 1
    for cx, cy, w in circ:
        if cx > 420 and cy < 125: continue                            # leyenda
        igual = [m for m in marcas if abs(m[0] - cx) < 0.6 and abs(m[1] - cy) < 0.6]
        if igual:
            if w > igual[0][2]: marcas[marcas.index(igual[0])] = (cx, cy, w)
        else: marcas.append((cx, cy, w))
    R = [it[1] for it in barras['items']]
    remates = [((r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2) for r in R if r.width > 1.5]
    pluma = float(np.median([r.height for r in R if r.width > 1.5]))
    return marcas, remates, ajuste, pluma
out = {}; ajustes = {}
for nombre, color in (('LN', 0.137), ('PN', 0.737)):
    marcas, remates, ajuste, pluma = serie(color)
    fila = []
    for cx, cy, w in sorted(marcas):
        k = int(round(X(cx)))
        ys = [y for x, y in remates if abs(x - cx) < 1.0]
        fila.append(dict(estimulo=k, media=round(Y(cy), 4),
                         sem_sup=round(Y(min(ys)), 4) if ys else None, sem_inf=round(Y(max(ys)), 4) if ys else None,
                         radio_marcador=round(abs(w / 2 * ay[0]), 4)))
    out[nombre] = fila
    # ajuste: línea central del contorno (media de ida y vuelta) en cada estímulo
    P = np.array([[p.x, p.y] for it in ajuste['items'] for p in it[1:]]) if ajuste else None
    if P is not None:
        aj = {}
        for k in range(1, 21):
            xk = np.polyval(np.polyfit([5, 10, 15, 20], tx, 1), k)
            m = np.abs(P[:, 0] - xk) < 0.6
            if m.any(): aj[k] = round(Y((P[m, 1].min() + P[m, 1].max()) / 2), 4)
        ajustes[nombre] = aj
    out[nombre + '_pluma_barra'] = round(abs(pluma * ay[0]), 4)
R = dict(fuente='Nagel y Wilson 2016, J Neurosci 36(15):4325, Fig. 6B (vector, pág. 9 del PDF)', eje_y_residuo_max=float(np.max(np.abs(res_y))),
         unidad_por_pt=float(abs(ay[0])), series=out, ajuste_dibujado=ajustes)
json.dump(R, open(OUT + 'nagel2016_6B.json', 'w'), indent=1, ensure_ascii=False)
for n, f in [(k, v) for k, v in out.items() if isinstance(v, list)]:
    print(n); [print('  %2d  %.3f  [%s, %s]  r=%.3f  ajuste %s' % (p['estimulo'], p['media'], p['sem_inf'], p['sem_sup'], p['radio_marcador'], ajustes.get(n, {}).get(p['estimulo']))) for p in f]
print('unidad/pt', R['unidad_por_pt'], 'residuo', R['eje_y_residuo_max'])
