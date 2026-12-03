# Lector de figuras — saltos rápidos de los 4 trazos de Patchy (Barth-Maron 2023 Fig. 3C), misma célula,
# pulsos de 50/75/100/125 pA (pie). Regla previa: banco/examen/reglas/20261122-032658-lector-saltos-patchy.md
# Método igual que bm3C_saltos.py: línea central = punto medio de los dos bordes paralelos del contorno.
import json, numpy as np, warnings, datetime
warnings.filterwarnings('ignore')
import fitz
F = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
PDF = '~/proyectos/mosca-lecturas/pdf/Barth-Maron_2023.pdf'
c = json.load(open(F + 'bm3C_calibracion.json')); B = json.load(open(F + 'bm3C_bruto.json'))
pps = c['barra_centro_pt']
pg = fitz.open(PDF)[4]; D = pg.get_drawings()
# eje de Patchy: 4 marcas (0, −20, −40, −60)
tk = sorted([(d['rect'].y0 + d['rect'].y1) / 2 for d in D if d['items'][0][0] == 're'
             and abs(d['rect'].x0 - 470.45) < 0.05 and 118 < d['rect'].y0 < 165])
Ap = np.polyfit([0, -20, -40, -60], tk, 1)
def V(y): return float((y - Ap[1]) / Ap[0])
# corriente de Patchy: 3 líneas de 32 segmentos (más la de la Full); flancos = segmentos casi verticales
def flancos(d):
    xs = sorted((it[1].x + it[2].x) / 2 for it in d['items'] if it[0] == 'l' and abs(it[1].y - it[2].y) > 1)
    return np.mean([x for x in xs if x < 500]), np.mean([x for x in xs if x > 500])
lin_corr = [d for d in D if len(d['items']) == 32 and 110 < d['rect'].y0 < 118]
fl = [flancos(d) for d in lin_corr]
x_on_c = float(np.mean([f[0] for f in fl])); x_off_c = float(np.mean([f[1] for f in fl]))
TRAZOS = {}
for d in D:
    if 15000 < len(d['items']) < 25000 and 120 < d['rect'].y0 < 150 and d['rect'].x0 > 470:
        TRAZOS[round(d['rect'].y0, 2)] = d
R = 0.4134 / 2
def central(L, x0):
    cand = [s for s in L if abs((s[0][0] + s[1][0]) / 2 - x0) < 0.6 and abs(s[0][1] - s[1][1]) > 0.3]
    segs = []
    for a in cand:
        for b in cand:
            pares = []
            for pa in a:
                pb = min(b, key=lambda q: abs(q[1] - pa[1]))
                if abs(pb[1] - pa[1]) < 0.02: pares.append((pa, pb))
            if len(pares) == 2 and all(0.40 < pb[0] - pa[0] < 0.43 for pa, pb in pares):
                seg = sorted([((pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2) for pa, pb in pares])
                if seg not in segs: segs.append(seg)
    return sorted([dict(t0_ms=(s[0][0] - x0) / pps * 1e3, V0=V(s[0][1]), t1_ms=(s[-1][0] - x0) / pps * 1e3, V1=V(s[-1][1]),
                        dV=V(s[-1][1]) - V(s[0][1])) for s in segs], key=lambda q: q['t0_ms'])
def rasteriza_mitad(d, Z=40):
    r = d['rect']; ox, oy = r.x0 - 1, r.y0 - 1
    nd = fitz.open(); p = nd.new_page(width=r.width + 2, height=r.height + 2); sh = p.new_shape()
    for it in d['items']:
        if it[0] == 'l': sh.draw_line(fitz.Point(it[1].x - ox, it[1].y - oy), fitz.Point(it[2].x - ox, it[2].y - oy))
        elif it[0] == 'c': sh.draw_bezier(*[fitz.Point(q.x - ox, q.y - oy) for q in it[1:]])
    sh.finish(fill=(0, 0, 0), color=None, even_odd=False, closePath=False); sh.commit()
    pix = p.get_pixmap(matrix=fitz.Matrix(Z, Z), colorspace=fitz.csGRAY, alpha=False)
    a = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width) < 128
    hay = a.any(0); top = np.argmax(a, 0); bot = a.shape[0] - 1 - np.argmax(a[::-1], 0)
    x = ox + (np.arange(a.shape[1]) + 0.5) / Z
    vm = np.array([V(oy + (tp + bt + 1) / 2 / Z) for tp, bt in zip(top, bot)])
    return x[hay], vm[hay]
def ajuste(tt, vv, Vpre, tau=0.066):
    X = np.vstack([np.ones_like(tt), np.exp(-tt / tau)]).T
    cf = np.linalg.lstsq(X, vv, rcond=None)[0]
    return dict(V_inf=float(cf[0]), V0=float(cf[0] + cf[1]), salto=float(cf[0] + cf[1] - Vpre), rms=float(np.sqrt(((X @ cf - vv) ** 2).mean())))
out = dict(regla='banco/examen/reglas/20261122-032658-lector-saltos-patchy.md', clase='🟡 leído de figura',
           hora_lectura=datetime.datetime.now().strftime('%Y-%m-%d %H:%M'),
           eje_mV_por_pt=float(-1 / Ap[0]), x_corriente_pt=[x_on_c, x_off_c], trazos=[])
corrientes = [125, 100, 75, 50]                     # de arriba (meseta más alta) a abajo
for I, y0 in zip(corrientes, sorted(TRAZOS)):
    d = TRAZOS[y0]
    L = [((it[1].x, it[1].y), (it[-1].x, it[-1].y)) for it in d['items'] if it[0] == 'l']
    x, vm = rasteriza_mitad(d)
    # salto del voltaje: cruce de la mitad del camino entre base y meseta, cerca del flanco de la corriente
    t = (x - x_on_c) / pps
    base = float(np.median(vm[(t > -1.0) & (t < -0.1)])); mes = float(np.median(vm[(t > 0.5) & (t < 5.5)]))
    dur_c = (x_off_c - x_on_c) / pps
    post = float(np.median(vm[(t > dur_c + 0.3) & (t < dur_c + 1.5)]))
    h = (base + mes) / 2
    k_on = np.where((t > -0.2) & (t < 0.3) & (vm > h))[0][0]; x_on = x[k_on]
    k_off = np.where((t > dur_c - 0.3) & (t < dur_c + 0.3) & (vm < h))[0][0]; x_off = x[k_off]
    c_on, c_off = central(L, x_on), central(L, x_off)
    ton = (x - x_on) / pps; toff = (x - x_off) / pps
    m1 = (ton > 0.035) & (ton < 0.6); m2 = (toff > 0.035) & (toff < 0.6)
    pre_on = float(vm[(ton > -0.13) & (ton < -0.03)].mean()); pre_off = float(vm[(toff > -0.13) & (toff < -0.03)].mean())
    e_on = ajuste(ton[m1], vm[m1], pre_on); e_off = ajuste(toff[m2], vm[m2], pre_off)
    big_on = max(c_on, key=lambda q: abs(q['dV'])) if c_on else None
    big_off = max(c_off, key=lambda q: abs(q['dV'])) if c_off else None
    out['trazos'].append(dict(I_pA=I, base_mV=base, meseta_mV=mes, tras_mV=post, dV_total_mV=mes - base, dV_por_I_mV_pA=(mes - base) / I,
                              salto_on_un_paso=big_on, salto_off_un_paso=big_off, vertices_on=c_on, vertices_off=c_off,
                              extrap_on_tau66=e_on, extrap_off_tau66=e_off,
                              S_on_sobre_I=(big_on['dV'] / I) if big_on else None, S_on_sobre_dV=(big_on['dV'] / (mes - base)) if big_on else None,
                              Sx_on_sobre_dV=e_on['salto'] / (mes - base), Sx_off_sobre_dV=e_off['salto'] / (mes - base)))
json.dump(out, open(F + 'patchy3C_saltos.json', 'w'), indent=1, ensure_ascii=False)
for q in out['trazos']:
    print(q['I_pA'], 'base %.1f meseta %.1f dV %.1f dV/I %.3f' % (q['base_mV'], q['meseta_mV'], q['dV_total_mV'], q['dV_por_I_mV_pA']))
    print('   on un paso', q['salto_on_un_paso']); print('   off un paso', q['salto_off_un_paso'])
    print('   extrap on %.1f (rms %.2f) off %.1f (rms %.2f); S/dV on %.2f off %.2f' % (q['extrap_on_tau66']['salto'], q['extrap_on_tau66']['rms'],
          q['extrap_off_tau66']['salto'], q['extrap_off_tau66']['rms'], q['Sx_on_sobre_dV'], q['Sx_off_sobre_dV']))
