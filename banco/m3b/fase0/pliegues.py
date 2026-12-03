"""Fase 0.4 (matemático, misión 3 bis): ¿la 3C y Salman son la misma población (misma membrana)?
Validación cruzada por conjuntos (pliegues) sobre un modelo pasivo sencillo. Solo datos de AJUSTE (J1, J2).
Uso: <python con pyabf> banco/m3b/fase0/pliegues.py   (lo llama banco/m3b/fase0/hacer.sh)
Salida: banco/m3b/fase0/salida/pliegues.json y banco/m3b/fase0/salida/pliegues.png

Modelo pasivo elegido (razón en informes/3b/pliegues.md):
  un compartimento RC con una conductancia propia del registro:  C dV/dt = −(G_m + g_reg)(V − E) + I
  → respuesta a un escalón: ΔV(t) = ΔV_∞ (1 − e^(−t/τ)),  τ = C/(G_m + g_reg),  R = 1/(G_m + g_reg)
  Lo que NO depende de la escala de la corriente (desconocida en los dos conjuntos): la FORMA (τ).
  Lo que sí: R. Con membrana común y g_reg propia, C = τ/R es la misma en todos los registros de una misma célula tipo.
  Como la 3C solo se lee con una pluma de ≈ 26 ms, a Salman se le aplica el mismo emborronado (media móvil) antes de ajustar.
Pliegues:
  M0 (misma población, sin g_reg): τ común con dispersión entre células estimada en Salman.
     J1→J2: la distribución de τ de las 16 de Salman predice el τ de la 3C (z con σ = √(σ_lect² + σ_entre²)).
     J2→J1: el τ de la 3C predice cada célula de Salman (σ_entre de Salman, declarada: la 3C es n = 1).
  M1 (membrana común + g_reg propia): τ_reg = τ_m/(1 + g_reg/G_m) ≤ τ_m.  Con solo τ, g_reg es libre por registro y M1
     se ajusta siempre (no identificable); su contenido comprobable es C = τ/R constante: dentro de Salman,
     log τ frente a log R con pendiente 1; y C de la 3C (con las corrientes probables 50/100/125 pA) igual que la de Salman.
"""
import json, os, numpy as np, pyabf, hashlib
from scipy.optimize import curve_fit
RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
FS = 5.0; NB = 2000; rng = np.random.default_rng(20261205)
D = json.load(open(RAIZ + '/datos/3b/comprobacion/matematico/salman_barridos.json'))['celulas']   # solo se usan barridos SIN disparos (pasivo, J1)
PAS = json.load(open(RAIZ + '/banco/m3b/fase0/salida/pasivo_salman.json'))['celulas']
CEL = sorted(c for c in D if D[c])
AJ = json.load(open(RAIZ + '/datos/3b/ajuste/bm3C_pasivo.json'))
PLUMA_S = AJ['calibracion']['grosor_pluma_pt'] / AJ['calibracion']['pt_por_s']        # ≈ 0,026 s

def borron(y, ancho_s, dt_s):
    n = max(1, int(round(ancho_s / dt_s)));  k = np.ones(n) / n
    ypad = np.concatenate([np.full(n, y[0]), y, np.full(n, y[-1])])
    return np.convolve(ypad, k, 'same')[n:-n]
def exp1(t, a, b, tau): return a + b * (1 - np.exp(-t / tau))

def curvas_salman(c, signo):
    """Respuestas normalizadas (0 → 1) a escalones sin disparos: signo −1 (negativos ≥ −300 pA) o +1 (positivos ≤ 150 pA)."""
    rr = [r for r in D[c] if abs(r['I_base'] - r['I_holding']) < 1e-6 and not r['disparos'] and r['p2'] == 2828
          and ((signo < 0 and -300 <= r['dI'] < 0) or (signo > 0 and 0 < r['dI'] <= 150))]
    out = []
    for r in rr:
        a = pyabf.ABF(RAIZ + '/' + r['archivo']); a.setSweep(r['barrido']); y = a.sweepY.astype(float)
        on = y[78:2828] - y[78:328].mean()                     # 50 ms antes + 500 ms de escalón
        off = y[2828 - 250:5000] - y[2828 - 250:2828].mean()   # 50 ms antes del final + 434 ms después
        dv = np.median(y[2328:2828]) - y[78:328].mean()
        if abs(dv) < 1.0: continue                             # respuesta demasiado pequeña para normalizar
        out.append((on / dv, off / (-dv)))
    return out

def tau_borroso(t, y, ancho):
    """Ajusta y(t) = a + b(1 − e^(−t/τ)) a la curva tras emborronarla con la pluma; t en s desde el flanco."""
    yb = borron(y, ancho, t[1] - t[0]); m = t >= 0
    p, _ = curve_fit(exp1, t[m], yb[m], p0=[0, 1, 0.02], bounds=([-0.5, 0.2, 0.0005], [0.5, 2, 1.0]))
    return p[2]

def salman(ancho):
    res = {}
    for c in CEL:
        d = {}
        for signo, nom in ((-1, 'neg'), (1, 'pos')):
            cv = curvas_salman(c, signo)
            if len(cv) < 2: continue
            t_on = (np.arange(2750) - 250) / 5000.0; t_off = (np.arange(5000 - 2578) - 250) / 5000.0
            on = np.mean([x[0] for x in cv], 0); off = np.mean([x[1] for x in cv], 0)
            d[nom] = dict(n=len(cv), tau_on_ms=1000 * tau_borroso(t_on, on, ancho), tau_off_ms=1000 * tau_borroso(t_off, off, ancho),
                          S50=float(borron(on, ancho, 2e-4)[250 + 250]), S100=float(borron(on, ancho, 2e-4)[250 + 500]))
        res[c] = d
    return res

def tc(ancho):
    src = open(RAIZ + '/datos/3b/guiones/leer_3C.py').read(); src = src[:src.index('# --- disparos ---')]
    g = {'__file__': RAIZ + '/datos/3b/guiones/leer_3C.py', '__name__': 'lectura_3C'}
    cwd = os.getcwd(); os.chdir(RAIZ + '/datos/3b/guiones'); exec(compile(src, 'leer_3C_lectura', 'exec'), g); os.chdir(cwd)
    t = np.array(g['t']); v = np.array(g['vc_']); dur = g['seg'](g['x_off'])
    # disparos de la 3C: solo para QUITARLOS (±60 ms); la cuenta no se usa (es comprobación)
    ts = [s['t_s'] for s in json.load(open(RAIZ + '/datos/3b/comprobacion/bm3C_disparos.json'))['disparos']]
    ok = np.ones(len(t), bool)
    for x in ts: ok &= np.abs(t - x) > 0.06
    def ajusta(t0, v0, signo, ventana=0.5, pre=0.5):
        m = ok & (t >= t0 - pre) & (t <= t0 + ventana)
        tt = t[m] - t0; vv = v[m]
        base = vv[tt < 0].mean()
        # el modelo se emborrona igual que la pluma: se ajusta sobre una rejilla fina y se compara en los puntos leídos
        def f(tt_, a, b, tau):
            fino = np.arange(-pre, ventana, 0.0005); y = np.where(fino < 0, 0, b * (1 - np.exp(-np.clip(fino, 0, None) / tau))) + a
            return np.interp(tt_, fino, borron(y, ancho, 0.0005))
        p, cov = curve_fit(f, tt, vv, p0=[base, signo * 20, 0.03], bounds=([-80, -60, 0.001], [0, 60, 1.0]))
        res = vv - f(tt, *p)
        # IC por remuestreo de residuos en bloques de 50 ms (ruido sináptico correlacionado)
        taus = []
        nb = max(1, int(round(0.05 / np.median(np.diff(tt)))))
        bloques = [np.arange(i, min(i + nb, len(tt))) for i in range(0, len(tt), nb)]
        for _ in range(400):
            idx = np.concatenate([bloques[j] for j in rng.integers(0, len(bloques), len(bloques))])[:len(tt)]
            vb = f(tt, *p) + res[idx[:len(tt)]] if len(idx) >= len(tt) else f(tt, *p) + np.resize(res[idx], len(tt))
            try: taus.append(curve_fit(f, tt, vb, p0=p, bounds=([-80, -60, 0.001], [0, 60, 1.0]))[0][2])
            except Exception: pass
        return dict(tau_ms=1000 * p[2], dV_mV=p[1], base_mV=p[0], IC_ms=[1000 * np.percentile(taus, 2.5), 1000 * np.percentile(taus, 97.5)],
                    DE_ms=1000 * np.std(taus), rms_mV=float(np.sqrt(np.mean(res ** 2))))
    return dict(on=ajusta(0.0, None, 1), off=ajusta(dur, None, -1, ventana=1.5)), (t, v, ok, dur)

def z(x, mu, s): return (x - mu) / s

def pliegues(ancho):
    S = salman(ancho); T3, traza = tc(ancho)
    out = dict(ancho_pluma_ms=1000 * ancho, salman={c: {k: {kk: round(vv, 3) if isinstance(vv, float) else vv for kk, vv in d.items()} for k, d in S[c].items()} for c in S}, c3=T3)
    for dirn in ('neg', 'pos'):
        cs = [c for c in CEL if dirn in S[c]]
        for borde in ('on', 'off'):
            key = 'tau_%s_ms' % borde
            x = np.array([S[c][dirn][key] for c in cs]); lx = np.log(x)
            mu, sd = lx.mean(), lx.std(ddof=1)
            t3 = T3[borde]['tau_ms']; s3 = np.log(T3[borde]['IC_ms'][1] / T3[borde]['IC_ms'][0]) / (2 * 1.96)
            # J1→J2 (en log τ): σ² = σ_entre² + σ_lect(3C)² + error de la media de Salman
            sig = np.sqrt(sd ** 2 + s3 ** 2 + sd ** 2 / len(x))
            z12 = z(np.log(t3), mu, sig)
            # J2→J1: cada célula de Salman frente al τ de la 3C, σ = √(σ_entre² + σ_lect(3C)²)
            sig2 = np.sqrt(sd ** 2 + s3 ** 2)
            z21 = [(c, round(float(z(np.log(S[c][dirn][key]), np.log(t3), sig2)), 2)) for c in cs]
            frac = np.mean([abs(v) <= 2 for _, v in z21])
            out['M0_%s_%s' % (dirn, borde)] = dict(salman_tau_geo_ms=round(float(np.exp(mu)), 2), salman_DE_log=round(float(sd), 3),
                salman_rango_ms=[round(float(x.min()), 2), round(float(x.max()), 2)], c3_tau_ms=round(t3, 2), c3_IC_ms=[round(v, 1) for v in T3[borde]['IC_ms']],
                z_J1_a_J2=round(float(z12), 2), veredicto_J1_a_J2='CUMPLE' if abs(z12) <= 2 else ('SIN DECIDIR' if abs(z12) <= 3 else 'FALLA'),
                z_J2_a_J1=z21, frac_salman_cumple=round(float(frac), 3), n=len(cs))
    # M1: C = τ/R. Dentro de Salman: pendiente de log τ frente a log R (1 = las células difieren solo por g_reg)
    cs = [c for c in CEL if 'neg' in S[c] and PAS[c]['R_MOhm']]
    lt = np.log([S[c]['neg']['tau_on_ms'] for c in cs]); lr = np.log([PAS[c]['R_MOhm'] for c in cs])
    b = np.polyfit(lr, lt, 1)[0]
    bs = []
    for _ in range(NB):
        i = rng.integers(0, len(cs), len(cs))
        if len(set(lr[i])) > 2: bs.append(np.polyfit(lr[i], lt[i], 1)[0])
    Capp = np.exp(lt - lr) * 1000      # τ(ms)/R(MΩ) → pF (×1000)
    out['M1_salman'] = dict(pendiente_logtau_logR=round(float(b), 3), IC=[round(float(np.percentile(bs, 2.5)), 3), round(float(np.percentile(bs, 97.5)), 3)],
                            C_aparente_pF={c: round(float(v), 1) for c, v in zip(cs, Capp)}, C_mediana_pF=round(float(np.median(Capp)), 1),
                            nota='C aparente = τ/R con la corriente del DAC tal cual (escala no comprobable): si la corriente real fuese k veces la orden, R real = R_ap/k y C real = k·C_ap (τ no cambia)')
    dv = T3['on']['dV_mV']
    out['M1_3C'] = {('I=%d pA' % I): dict(R_MOhm=round(dv / I * 1000, 1), C_pF=round(T3['on']['tau_ms'] / (dv / I * 1000) * 1000, 1)) for I in (50, 100, 125)}
    return out, traza, S

if __name__ == '__main__':
    principal, traza, S = pliegues(PLUMA_S)
    sens, _, _ = pliegues(0.040)
    sens0, _, _ = pliegues(0.002)
    h = hashlib.sha256(open(__file__, 'rb').read()).hexdigest()[:12]
    os.makedirs(RAIZ + '/banco/m3b/fase0/salida', exist_ok=True)
    json.dump(dict(guion='banco/m3b/fase0/pliegues.py', huella=h, principal=principal,
                   sensibilidad_pluma_40ms={k: v for k, v in sens.items() if k.startswith('M')},
                   sin_emborronar_2ms={k: v for k, v in sens0.items() if k.startswith('M')}),
              open(RAIZ + '/banco/m3b/fase0/salida/pliegues.json', 'w'), ensure_ascii=False, indent=1, default=float)
    import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
    t, v, ok, dur = traza
    fig, ax = plt.subplots(1, 3, figsize=(17, 4.5))
    m = (t > -0.5) & (t < 0.6)
    on = principal['c3']['on']
    ax[0].plot(t[m & ok], (v[m & ok] - on['base_mV']) / on['dV_mV'], 'k.', ms=2, label='3C (sin disparos)')
    for c in CEL:
        cv = curvas_salman(c, -1)
        if cv: tt = (np.arange(2750) - 250) / 5000.0; ax[0].plot(tt, borron(np.mean([x[0] for x in cv], 0), PLUMA_S, 2e-4), lw=.7)
    ax[0].set_xlim(-0.1, 0.5); ax[0].set_title('Subida normalizada: 3C (negro) y 16 Salman (neg., emborronadas)'); ax[0].set_xlabel('s')
    for k, (lab, key) in enumerate((('subida', 'tau_on_ms'), ('bajada', 'tau_off_ms'))):
        xs = [S[c]['neg'][key] for c in CEL if 'neg' in S[c]]; xp = [S[c]['pos'][key] for c in CEL if 'pos' in S[c]]
        ax[1].scatter(np.full(len(xs), 2 * k) + rng.normal(0, .05, len(xs)), xs, s=12); ax[1].scatter(np.full(len(xp), 2 * k + .5) + rng.normal(0, .05, len(xp)), xp, s=12, marker='^')
        b3 = principal['c3']['on' if k == 0 else 'off']; ax[1].errorbar(2 * k + 1, b3['tau_ms'], yerr=[[b3['tau_ms'] - b3['IC_ms'][0]], [b3['IC_ms'][1] - b3['tau_ms']]], fmt='ks')
    ax[1].set_yscale('log'); ax[1].set_xticks([0, .5, 1, 2, 2.5, 3]); ax[1].set_xticklabels(['S neg', 'S pos', '3C', 'S neg', 'S pos', '3C'])
    ax[1].set_ylabel('τ emborronado (ms)'); ax[1].set_title('subida | bajada')
    R = [PAS[c]['R_MOhm'] for c in CEL if 'neg' in S[c]]; TT = [S[c]['neg']['tau_on_ms'] for c in CEL if 'neg' in S[c]]
    ax[2].loglog(R, TT, 'o'); [ax[2].annotate(c, (r, q), fontsize=7) for c, r, q in zip([c for c in CEL if 'neg' in S[c]], R, TT)]
    for I in (50, 100, 125): ax[2].plot(on['dV_mV'] / I * 1000, on['tau_ms'], 'ks'); ax[2].annotate('3C %d pA' % I, (on['dV_mV'] / I * 1000, on['tau_ms']), fontsize=7)
    ax[2].set_xlabel('R (MΩ; Salman con la corriente del DAC tal cual)'); ax[2].set_ylabel('τ (ms)'); ax[2].set_title('M1: C = τ/R')
    plt.tight_layout(); plt.savefig(RAIZ + '/banco/m3b/fase0/salida/pliegues.png', dpi=70)
    for k, v in principal.items():
        if k.startswith('M0'): print(k, {kk: vv for kk, vv in v.items() if kk != 'z_J2_a_J1'}, 'z21:', [x[1] for x in v['z_J2_a_J1']])
        elif k.startswith('M1') or k == 'c3': print(k, json.dumps(v, ensure_ascii=False, default=float))
    print({c: {d: (round(S[c][d]['tau_on_ms'], 1), round(S[c][d]['tau_off_ms'], 1)) for d in S[c]} for c in S})
    print('SENS40', json.dumps({k: (v.get('z_J1_a_J2'), v.get('frac_salman_cumple')) for k, v in sens.items() if k.startswith('M0')}))
    print('SENS2', json.dumps({k: (v.get('z_J1_a_J2'), v.get('frac_salman_cumple')) for k, v in sens0.items() if k.startswith('M0')}))
