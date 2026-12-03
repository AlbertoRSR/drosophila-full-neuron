# Lector de figuras — ¿la deriva de la meseta de Seki 2D1 es de la célula o del registro?
# Regla previa: banco/examen/reglas/20261122-032545-lector-deriva-seki.md
import json, numpy as np, runpy, io, contextlib, datetime
F = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
with contextlib.redirect_stdout(io.StringIO()):
    g = runpy.run_path(F + 'seki2D_leer.py')
S = json.load(open(F + 'seki2D_ruido.json'))
def columnas(nombre):
    P = g['lee'](g['tr'][nombre]); A = np.polyfit(g['etq'], g['grupos'][nombre], 1)
    xr = np.round(P[:, 0], 3); ux = np.unique(xr)
    ymin = np.array([P[xr == u, 1].min() for u in ux]); ymax = np.array([P[xr == u, 1].max() for u in ux])
    t = (ux - g['x_b0']) / g['pps']; Vs = (ymin - A[1]) / A[0]; Vi = (ymax - A[1]) / A[0]
    return t, Vs, Vi, (Vs + Vi) / 2
def pend(tt, vv, bloque=0.25, nmin=10):
    """pendiente por medias de bloques de 0,25 s (error de la dispersión de bloques)"""
    b0 = np.arange(tt.min(), tt.max() - bloque / 2, bloque)
    xb, yb = [], []
    for a in b0:
        m = (tt >= a) & (tt < a + bloque)
        if m.sum() >= nmin: xb.append(tt[m].mean()); yb.append(vv[m].mean())
    if len(xb) < 3: return None, None
    cf, cv = np.polyfit(xb, yb, 1, cov=True); return float(cf[0]), float(np.sqrt(cv[0, 0]))
R = dict(regla='banco/examen/reglas/20261122-032545-lector-deriva-seki.md', clase='🟡 leído de figura', voltajes='sin corregir',
         hora_lectura=datetime.datetime.now().strftime('%Y-%m-%d %H:%M'), trazos={})
for nombre in ('+30pA', '+50pA', '+70pA'):
    t, Vs, Vi, Vm = columnas(nombre)
    td = np.array(S[nombre]['disparos_s'])
    info = dict(inicio=dict(t_s=float(t[0]), V_inf_mV=float(Vi[0])), fin=dict(t_s=float(t[-1]), V_inf_ultimas_5col_mV=[round(float(v), 2) for v in Vi[-5:]]),
                base_antes_despues='NO medible: el trazo empieza con el escalón y acaba en el salto de bajada, cortado en −40 mV (borde del eje)')
    if nombre != '+70pA':
        a, b = S[nombre]['meseta']['ventana_s']
        m = (t >= a) & (t < b) & (np.all(np.abs(t[:, None] - td[None, :]) > 0.18, axis=1) if len(td) else True)
        tt, vv = t[m], Vm[m]; mid = (a + b) / 2
        p, e = pend(tt, vv); p1, e1 = pend(tt[tt < mid], vv[tt < mid]); p2, e2 = pend(tt[tt >= mid], vv[tt >= mid])
        # exponencial que se aplana: ajuste V = Vinf + A·exp(−t/τ) con τ en rejilla
        best = None
        for tau in np.arange(0.2, 20, 0.05):
            X = np.vstack([np.ones_like(tt), np.exp(-(tt - a) / tau)]).T
            cf = np.linalg.lstsq(X, vv, rcond=None)[0]; r = float(((X @ cf - vv) ** 2).mean())
            if best is None or r < best[0]: best = (r, tau, cf)
        Xl = np.vstack([np.ones_like(tt), tt]).T; cl = np.linalg.lstsq(Xl, vv, rcond=None)[0]; rl = float(((Xl @ cl - vv) ** 2).mean())
        info.update(serie='mitad de columna, sin disparos (± 180 ms)', ventana_s=[a, b],
                    pendiente=dict(total=[p, e], primera_mitad=[p1, e1], segunda_mitad=[p2, e2], cociente_2a_1a=p2 / p1 if p1 else None),
                    exponencial=dict(tau_s=best[1], V_inf=float(best[2][0]), rms=best[0] ** 0.5), recta=dict(rms=rl ** 0.5),
                    media_mV=float(vv.mean()))
    else:
        # +70: valles entre disparos = borde inferior; mínimo por ventana de 100 ms
        a, b = 0.5, 2.95
        xs, ys = [], []
        for w in np.arange(a, b - 0.1, 0.1):
            m = (t >= w) & (t < w + 0.1); xs.append(w + 0.05); ys.append(float(Vi[m].min()))
        xs, ys = np.array(xs), np.array(ys); mid = (a + b) / 2
        p, e = pend(xs, ys, 0.1, 1); p1, e1 = pend(xs[xs < mid], ys[xs < mid], 0.1, 1); p2, e2 = pend(xs[xs >= mid], ys[xs >= mid], 0.1, 1)
        # frecuencia en el tiempo (adaptación)
        fr = [int(((td >= w) & (td < w + 0.5)).sum()) * 2 for w in (0.5, 1.0, 1.5, 2.0, 2.5)]
        # pico de los disparos en el tiempo
        info.update(serie='valles entre disparos (mínimo del borde inferior cada 100 ms)', ventana_s=[a, b],
                    pendiente=dict(total=[p, e], primera_mitad=[p1, e1], segunda_mitad=[p2, e2], cociente_2a_1a=(p2 / p1) if p1 else None),
                    media_valles_mV=float(ys.mean()), frecuencia_Hz_por_0p5s=fr)
    R['trazos'][nombre] = info
json.dump(R, open(F + 'seki2D_deriva.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(R, indent=1, ensure_ascii=False))
