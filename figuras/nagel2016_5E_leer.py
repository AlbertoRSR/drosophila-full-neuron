# Lector — Nagel y Wilson 2016, Fig. 5E: corriente sináptica neta media en LN durante 2 s de olor,
# a −60 y −40 mV (n = 14), ± SEM (bandas). VECTOR (pág. 8 del PDF).
# Dibujos: 4 = traza −60 (azul), 5 = traza −40 (naranja), 1/2 = bandas SEM (−60 / −40), 6 = escalón del olor,
# 10 = barra de escala (10 pA / 1 s); inserto: 7, 8, 0, 3, 9 y barra 11 (10 pA / 100 ms).
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I -W ignore nagel2016_5E_leer.py
import json, numpy as np, fitz
PDF = '~/proyectos/mosca-lecturas/pdf/Nagel_Wilson_2016.pdf'
OUT = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
D = fitz.open(PDF)[7].get_drawings()

def puntos(d):
    P = []
    for it in d['items']:
        if it[0] == 'l': P += [(it[1].x, it[1].y), (it[2].x, it[2].y)]
        elif it[0] == 'c': P += [(it[1].x, it[1].y), (it[4].x, it[4].y)]
        elif it[0] == 're': r = it[1]; P += [(r.x0, r.y0), (r.x1, r.y1)]
    return np.array(P)

def escala(k):
    P = puntos(D[k]); xs, ys = P[:, 0], P[:, 1]
    # barra en L: tramo vertical (x mínimo) y tramo horizontal (y máximo)
    return float(ys.max() - ys.min()), float(xs.max() - xs.min())

def traza(k):
    P = puntos(D[k]); o = np.argsort(P[:, 0], kind='stable'); return P[o]

def banda(k, xg, h=0.25):
    P = puntos(D[k]); P = P[np.argsort(P[:, 0])]; xs = P[:, 0]
    a = np.searchsorted(xs, xg - h); b = np.searchsorted(xs, xg + h)
    sup = np.array([P[i:j, 1].min() if j > i else np.nan for i, j in zip(a, b)])
    inf = np.array([P[i:j, 1].max() if j > i else np.nan for i, j in zip(a, b)])
    return sup, inf

def panel(kt60, kt40, kb60, kb40, kodor, kbar, t_unidad):
    alto, ancho = escala(kbar); pA_pt = 10.0 / alto; s_pt = t_unidad / ancho
    O = puntos(D[kodor]); ys = O[:, 1]; alto_odor = ys.min()
    xs_alto = O[np.abs(O[:, 1] - alto_odor) < 0.3, 0]; t_on, t_off = xs_alto.min(), xs_alto.max()
    res = {}
    for nom, kt, kb in (('-60', kt60, kb60), ('-40', kt40, kb40)):
        P = traza(kt); x = P[:, 0]; y = P[:, 1]
        t = (x - t_on) * s_pt
        base = float(np.median(y[t < -0.05]))
        I = -(y - base) * pA_pt            # pA; hacia abajo en la figura = entrante = negativo
        sup, inf = banda(kb, x)
        sem = (inf - sup) / 2 * pA_pt
        res[nom] = dict(t=t, I=I, sem=sem)
    return res, dict(pA_por_pt=pA_pt, s_por_pt=s_pt, t_on_pt=float(t_on), dur_olor_s=float((t_off - t_on) * s_pt))

R = {}
P, cal = panel(4, 5, 1, 2, 6, 10, 1.0)
R['calibracion'] = cal
for nom, d in P.items():
    t, I, sem = d['t'], d['I'], d['sem']
    ip = int(np.argmin(np.where((t > 0) & (t < 0.5), I, np.inf)))
    def ventana(a, b):
        m = (t >= a) & (t <= b)
        return dict(media=round(float(np.mean(I[m])), 2), sem_media=round(float(np.nanmean(sem[m])), 2),
                    min=round(float(I[m].min()), 2), max=round(float(I[m].max()), 2))
    R[nom] = dict(pico_pA=round(float(I[ip]), 2), pico_t_s=round(float(t[ip]), 3), pico_sem=round(float(sem[ip]), 2) if np.isfinite(sem[ip]) else None,
                  reposo=ventana(-0.6, -0.05), v0p2_0p5=ventana(0.2, 0.5), v0p5_1=ventana(0.5, 1.0), v1_2=ventana(1.0, 2.0),
                  v0p5_2=ventana(0.5, 2.0), v1p5_2=ventana(1.5, 2.0), tras_olor_0_0p3=ventana(2.0, 2.3), tras_olor_0p5_1p5=ventana(2.5, 3.5),
                  pendiente_0p5_2_pA_s=round(float(np.polyfit(t[(t > 0.5) & (t < 2)], I[(t > 0.5) & (t < 2)], 1)[0]), 2))
    np.savez(OUT + 'nagel2016_5E_%s.npz' % nom.strip('-'), t=t, I=I, sem=sem)
# inserto (100 ms): pico con más resolución
Pi, cali = panel(7, 8, 0, 3, 9, 11, 0.1)
R['inserto_calibracion'] = cali
for nom, d in Pi.items():
    t, I, sem = d['t'], d['I'], d['sem']
    ip = int(np.argmin(np.where(t > 0, I, np.inf)))
    R['inserto_' + nom] = dict(pico_pA=round(float(I[ip]), 2), pico_t_s=round(float(t[ip]), 4),
                               pico_sem=round(float(sem[ip]), 2) if np.isfinite(sem[ip]) else None,
                               t_cruce_cero_s=round(float(t[(t > t[ip]) & (I >= 0)][0]), 3) if ((t > t[ip]) & (I >= 0)).any() else None,
                               final_inserto=dict(media=round(float(np.mean(I[t > t.max() - 0.05])), 2)))
json.dump(R, open(OUT + 'nagel2016_5E.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(R, indent=1, ensure_ascii=False))
