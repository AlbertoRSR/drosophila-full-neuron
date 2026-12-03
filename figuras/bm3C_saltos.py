# Lector de figuras — encargo «saltos Ra» (regla banco/examen/reglas/20261122-031818-director-saltos-Ra.md).
# ¿Hay un salto instantáneo (≤ 3 ms) en el voltaje al poner y al quitar el escalón de la Fig. 3C?
# Método 1 (vértices): el contorno vectorial es el trazo engordado con una pluma de 0,413 pt; en los tramos
#   casi verticales sus dos bordes van paralelos a ±0,2065 pt de la línea central, así que la línea central
#   (los puntos del registro dibujado) se recupera como el punto medio de los dos bordes.
# Método 2 (extrapolación): exponencial ajustada lejos del salto (fuera de la pluma) y llevada a t = 0.
import json, pickle, numpy as np, warnings
warnings.filterwarnings('ignore')
import fitz
F = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
PDF = '~/proyectos/mosca-lecturas/pdf/Barth-Maron_2023.pdf'
c = json.load(open(F + 'bm3C_calibracion.json')); B = json.load(open(F + 'bm3C_bruto.json'))
A1, k, pps = c['y0mV_pt'], c['pt_por_mV'], c['barra_centro_pt']
t_on_v = B['escalon']['salto_voltaje_inicio_respecto_linea_corriente_s']; dur = B['escalon']['duracion_segun_voltaje_s']
xon = c['x_on_pt'] + t_on_v * pps; xoff = xon + dur * pps
def V(y): return (A1 - y) / k
D = fitz.open(PDF)[4].get_drawings()
its = [d for d in D if len(d['items']) == 22395][0]['items']
L = [((it[1].x, it[1].y), (it[-1].x, it[-1].y)) for it in its if it[0] == 'l']
R = 0.4134 / 2
# espaciado de los puntos dibujados: pasos en x de los segmentos rectos del contorno (sin los muy cortos)
# (se mide más abajo con los segmentos de la línea central recuperados)
paso_pt = None
def central(x0):
    """pares de bordes paralelos (separados 0,413 pt en x, mismos y) cerca de x0 -> segmentos de la línea central"""
    cand = [s for s in L if abs((s[0][0] + s[1][0]) / 2 - x0) < 0.6 and abs(s[0][1] - s[1][1]) > 0.3]
    segs = []
    for a in cand:
        for b in cand:
            ya = sorted([a[0][1], a[1][1]]); yb = sorted([b[0][1], b[1][1]])
            if abs(ya[0] - yb[0]) < 0.02 and abs(ya[1] - yb[1]) < 0.02:
                # empareja extremos con la misma y (± 0,02 pt); b debe estar 0,413 pt a la derecha de a
                pares = []
                for pa in a:
                    pb = min(b, key=lambda q: abs(q[1] - pa[1]))
                    if abs(pb[1] - pa[1]) < 0.02: pares.append((pa, pb))
                if len(pares) == 2 and all(0.40 < pb[0] - pa[0] < 0.43 for pa, pb in pares):
                    seg = sorted([((pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2) for pa, pb in pares])
                    if seg not in segs: segs.append(seg)
    out = []
    for s in segs:
        p, q = s[0], s[-1]
        out.append(dict(t0_ms=(p[0] - x0) / pps * 1e3, V0=V(p[1]), t1_ms=(q[0] - x0) / pps * 1e3, V1=V(q[1]),
                        dV=V(q[1]) - V(p[1]), dt_ms=(q[0] - p[0]) / pps * 1e3))
    return sorted(out, key=lambda d: d['t0_ms'])
sub, baj = central(xon), central(xoff)
pasos = [d['dt_ms'] for d in sub + baj if d['dt_ms'] > 0.5]
paso_pt = float(np.median(pasos)) * pps / 1e3
# ---- método 2: exponencial lejos del salto ----
z = np.load(F + 'bm3C_traza_vector.npz'); t = z['t'] - t_on_v; Vm = z['V_mit']
def ajuste(t0, a, b, Vpre, tau=None):
    m = (t >= t0 + a) & (t < t0 + b); tt = t[m] - t0; vv = Vm[m]
    taus = [tau] if tau else np.arange(0.010, 0.300, 0.001)
    best = None
    for ta in taus:
        X = np.vstack([np.ones_like(tt), np.exp(-tt / ta)]).T
        cf, res, *_ = np.linalg.lstsq(X, vv, rcond=None); r = float(((X @ cf - vv) ** 2).mean())
        if best is None or r < best[0]: best = (r, ta, cf)
    r, ta, cf = best
    V0 = cf[0] + cf[1]
    return dict(ventana_ms=[a * 1e3, b * 1e3], tau_ms=ta * 1e3, V_inf=float(cf[0]), V_extrapolado_t0=float(V0),
                salto_instantaneo_mV=float(V0 - Vpre), rms_mV=r ** 0.5)
pre_on = B['D1_antes']['mitad'][0]; pre_off = B['D3_meseta']['mitad'][0]
# nivel justo antes (último vértice antes del salto, de la línea central) y media de 100 ms antes
pre_on_100 = float(Vm[(t > -0.13) & (t < -0.03)].mean()); pre_off_100 = float(Vm[(t > dur - 0.13) & (t < dur - 0.06)].mean())
M2 = dict(subida=dict(fijo66=ajuste(0, 0.035, 0.130, pre_on_100, 0.066), libre=ajuste(0, 0.035, 0.130, pre_on_100),
                      referencia_antes_mV=pre_on_100, nota='ventana 35–130 ms: después de la media pluma y antes del 1.er disparo (0,169 s)'),
          bajada=dict(fijo66=ajuste(dur, 0.035, 0.300, pre_off_100, 0.066), libre=ajuste(dur, 0.035, 0.300, pre_off_100),
                      referencia_antes_mV=pre_off_100,
                      nota='referencia: media 130–60 ms antes del fin (antes del 8.º disparo, a −24 ms); ventana 35–300 ms, antes de la loma de +0,43 s'))
R_ = dict(regla='banco/examen/reglas/20261122-031818-director-saltos-Ra.md (leída antes de medir)', clase='🟡 leído de figura',
          paso_entre_puntos_dibujados=dict(pt=paso_pt, ms=paso_pt / pps * 1e3,
                                           pasos_ms=pasos, nota='paso entre puntos consecutivos de la línea central en los bordes del escalón: «≤ 3 ms» NO se puede resolver mejor que UN paso'),
          pluma=dict(pt=0.4134, ms=0.4134 / pps * 1e3, mV=0.4134 / k),
          vertices_subida=sub, vertices_bajada=baj, extrapolacion=M2)
import datetime
R_['hora_lectura'] = datetime.datetime.now().strftime('%Y-%m-%d %H:%M')
R_['resumen'] = dict(
    subida=dict(salto_un_paso_mV='+16,2 (de −48,95 a −32,78 entre t −5,3 y +1,0 ms; el vértice previo está en un bajón del ruido)',
                respecto_media_100ms_antes_mV='+13,9 (−46,45 → ≈ −32,6)', extrapolacion_tau66_mV=M2['subida']['fijo66']['salto_instantaneo_mV'],
                extrapolacion_tau_libre_mV=M2['subida']['libre']['salto_instantaneo_mV'], esperado_por_exponencial_66ms_en_un_paso_mV=2.0),
    bajada=dict(salto_un_paso_mV='−15,2 (de −17,11 a −32,30 entre t −9,2 y −3,1 ms; el nivel previo está alto tras el 8.º disparo)',
                respecto_media_antes_mV='≈ −9 (−23,45 → ≈ −32,5)', extrapolacion_tau66_mV=M2['bajada']['fijo66']['salto_instantaneo_mV'],
                nota='ajuste libre no fiable (rms 1,5 mV, τ 18 ms, la loma de +0,43 s y el ruido mandan)'),
    error_mV='lectura de vértices ± 0,3 mV; el tamaño lo limita el ruido del trazo (sd 1,2–1,7 mV) y la referencia elegida: ± ≈ 2–3 mV',
    limite_de_deteccion='la pluma NO limita (se leen coordenadas a 0,002 mV). Limita el paso entre puntos dibujados (2–6 ms) y el ruido: se detectaría un salto ≥ ≈ 3 mV; no se puede separar de un componente real con τ ≲ 5 ms',
    contexto_metodos='Barth-Maron métodos: pipetas de 6–10 MΩ, Axopatch 200B en current clamp, filtro de 5–10 kHz. Con Ra típico (≈ 10–30 MΩ) I·Ra a 50 pA sería ≈ 0,5–1,5 mV; un salto de ≈ 14 mV pediría Ra ≈ 280 MΩ')
json.dump(R_, open(F + 'bm3C_saltos.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(R_, indent=1, ensure_ascii=False))
