# Lector de figuras — encargo PLAN §10.17 (revisor): (1) deriva de la meseta de la Fig. 3C (vector);
# (2) sd de Seki 2D1 (+30/+50 pA) en la meseta LARGA, con la pluma de la 3C emulada y sin deriva.
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I deriva_extra.py   (escribe deriva_extra.json)
import json, numpy as np, runpy, io, contextlib
F = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
B = json.load(open(F + 'bm3C_bruto.json'))
z = np.load(F + 'bm3C_traza_vector.npz')
t = z['t'] - B['escalon']['salto_voltaje_inicio_respecto_linea_corriente_s']
td = np.array([d['t_pico_s'] for d in B['disparos']])
tg = np.arange(0.3, 5.5, 0.001)
out = {}
for reg in ('V_mit', 'V_inf'):
    Vg = np.interp(tg, t, z[reg]); m = np.all(np.abs(tg[:, None] - td[None, :]) > 0.06, axis=1)
    cf = np.polyfit(tg[m], Vg[m], 1); r = Vg[m] - np.polyval(cf, tg[m])
    # error de la pendiente por bloques de 0,5 s (el ruido está correlacionado)
    bl = [np.polyfit(tg[m & (tg >= a) & (tg < a + 0.5)], Vg[m & (tg >= a) & (tg < a + 0.5)], 0)[0] for a in np.arange(0.3, 5.3, 0.5)]
    xb = np.arange(0.3, 5.3, 0.5) + 0.25; cb = np.polyfit(xb, bl, 1, cov=True)
    out['3C_' + reg] = dict(pendiente_mV_por_s=float(cf[0]), error_pendiente_bloques=float(np.sqrt(cb[1][0, 0])),
                            sd_mV=float(Vg[m].std()), sd_sin_deriva_mV=float(r.std()))
# Seki: reutiliza las funciones de seki2D_leer.py
with contextlib.redirect_stdout(io.StringIO()):
    g = runpy.run_path(F + 'seki2D_leer.py')
S = json.load(open(F + 'seki2D_ruido.json'))
import fitz
for nombre in ('+30pA', '+50pA'):
    d = g['tr'][nombre]; P = g['lee'](d)
    A = np.polyfit(g['etq'], g['grupos'][nombre], 1)
    xr = np.round(P[:, 0], 3); ux = np.unique(xr)
    ymin = np.array([P[xr == u, 1].min() for u in ux]); ymax = np.array([P[xr == u, 1].max() for u in ux])
    ts = (ux - g['x_b0']) / g['pps']; V = ((ymin - A[1]) / A[0] + (ymax - A[1]) / A[0]) / 2
    tdisp = np.array(S[nombre]['disparos_s'])
    a, b = S[nombre]['meseta']['ventana_s']
    tgs = np.arange(a, b, 0.001); Vs = np.interp(tgs, ts, V)
    Vp = g['pluma3C'](Vs)
    m = (tgs >= a + 0.03) & (tgs < b - 0.03) & np.all(np.abs(tgs[:, None] - tdisp[None, :]) > 0.15 + 0.03, axis=1)
    cf = np.polyfit(tgs[m], Vp[m], 1); r = Vp[m] - np.polyval(cf, tgs[m])
    cr = np.polyfit(tgs[m], Vs[m], 1); rr = Vs[m] - np.polyval(cr, tgs[m])
    out['seki_' + nombre] = dict(ventana_s=[a, b], n_ms=int(m.sum()), pendiente_mV_por_s=float(cr[0]),
                                 sd_sin_pluma_sin_deriva=float(rr.std()), sd_pluma3C=float(Vp[m].std()),
                                 sd_pluma3C_sin_deriva=float(r.std()))
json.dump(out, open(F + 'deriva_extra.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(out, indent=1))
