"""Fase 0.3 (matemático, misión 3 bis): las cuatro pruebas baratas de MISION §2.4, con IC y célula a célula.
Entrada: datos/3b/comprobacion/matematico/salman_barridos.json (de salman_leer.py) y la traza vectorial de la
Fig. 3C releída con datos/3b/guiones/leer_3C.py (del documentalista; se ejecuta solo su parte de lectura).
Salidas:
  banco/m3b/fase0/salida/pasivo_salman.json      J1 (AJUSTE, abierto): R de entrada y constantes de tiempo
  datos/3b/comprobacion/matematico/pruebas_baratas.json   cifras del bloque S (SELLADO, M3B-02)
  datos/3b/comprobacion/matematico/figuras/*.png          trazas que respaldan cada cifra (SELLADO)
Reglas fijadas antes de calcular (pizarra n-20261204-0028-matematico-p1…p4):
  * IC 95 % por bootstrap (2000 remuestreos, semilla 20261204) remuestreando la unidad independiente:
    barridos dentro de una célula; células para lo poblacional.
  * Barridos válidos para el pasivo: nivel B = holding, sin disparos en todo el barrido.
"""
import json, os, sys, numpy as np, hashlib
from scipy.optimize import curve_fit
from scipy.stats import spearmanr
RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
FS = 5.0; NB = 2000
rng = np.random.default_rng(20261204)
D = json.load(open(RAIZ + '/datos/3b/comprobacion/matematico/salman_barridos.json'))['celulas']
D = {c: f for c, f in D.items() if f}           # A-N1 no tiene escalones
CEL = sorted(D)
def boot(x, fn=np.median, nb=NB):
    x = np.asarray(x); 
    if len(x) == 0: return [None, None]
    v = [fn(x[rng.integers(0, len(x), len(x))]) for _ in range(nb)]
    return [float(np.percentile(v, 2.5)), float(np.percentile(v, 97.5))]
def r2(x, n=2): return None if x is None else round(float(x), n)

# ---------------------------------------------------------------- pasivo (J1) -----------------------------
import pyabf
def pasivo(c):
    filas = [r for r in D[c] if abs(r['I_base'] - r['I_holding']) < 1e-6]
    neg = [r for r in filas if r['dI'] < 0 and r['dI'] >= -300 and not r['disparos']]
    cero = [r for r in filas if r['dI'] == 0 and not r['disparos']]
    # R por archivo: pendiente (v_fin − v_base) frente a ΔI con los escalones negativos ≥ −300 pA y el cero
    porarch = {}
    for r in neg + cero: porarch.setdefault(r['archivo'], []).append(r)
    Rs = []
    for f, rr in porarch.items():
        x = np.array([r['dI'] for r in rr]); y = np.array([r['v_fin'] - r['v_base'] for r in rr])
        if len(set(x)) >= 2 and x.min() < 0: Rs.append(np.polyfit(x, y, 1)[0] * 1000)   # mV/pA → MΩ (×1000)
    # carga: media de las respuestas a escalones negativos, normalizada por ΔI (en MΩ), 0–500 ms
    curvas = []; sag = []
    for r in neg:
        a = pyabf.ABF(RAIZ + '/' + r['archivo']); a.setSweep(r['barrido']); y = a.sweepY.astype(float)
        p1 = r['p1']; base = y[p1 - 250:p1].mean()
        curvas.append((y[p1:p1 + 2500] - base) / r['dI'] * 1000)
        sag.append((r['v_min'] - r['v_fin']) / (r['dI']) * 1000)
    out = dict(celula=c, n_archivos=len(Rs), R_MOhm=r2(np.median(Rs), 1) if Rs else None,
               R_IC=[r2(v, 1) for v in boot(Rs)] if len(Rs) > 1 else None, R_por_archivo=[r2(v, 1) for v in Rs],
               v_base_mV=r2(np.median([r['v_base'] for r in filas if r['dI'] == 0])) if cero else None,
               v_base_rango=[r2(min(r['v_base'] for r in filas)), r2(max(r['v_base'] for r in filas))],
               sag_MOhm=r2(np.median(sag), 1) if sag else None, n_barridos_neg=len(neg))
    if curvas:
        m = np.mean(curvas, 0); t = np.arange(len(m)) / FS
        f2 = lambda t, A1, t1, A2, t2: A1 * (1 - np.exp(-t / t1)) + A2 * (1 - np.exp(-t / t2))
        try:
            p, cov = curve_fit(f2, t, m, p0=[m[-1] * 0.6, 1.0, m[-1] * 0.4, 30.0], bounds=([0, 0.05, 0, 2], [5000, 20, 5000, 500]))
            ord_ = sorted([(p[1], p[0]), (p[3], p[2])])
            res = m - f2(t, *p)
            out.update(tau_rapida_ms=r2(ord_[0][0]), R_rapida_MOhm=r2(ord_[0][1], 1), tau_lenta_ms=r2(ord_[1][0], 1),
                       R_lenta_MOhm=r2(ord_[1][1], 1), rms_ajuste_MOhm=r2(np.sqrt(np.mean(res ** 2)), 2),
                       fraccion_rapida=r2(ord_[0][1] / (p[0] + p[2]), 3))
        except Exception as e:
            out['ajuste_error'] = str(e)
        out['_curva'] = m[::5].tolist()
    return out
PAS = {c: pasivo(c) for c in CEL}

# ---------------------------------------------------------------- F–I ------------------------------------
def n_esc(r): return sum(1 for q in r['disparos'] if q['zona'] == 1 and not q['borde'])
def fi(c):
    filas = [r for r in D[c]]
    por = {}
    for r in filas:
        if r['dI'] > 0: por.setdefault(int(r['dI']), []).append(n_esc(r) / ((r['p2'] - r['p1']) / FS / 1000))
    tabla = {k: dict(n=len(v), media_Hz=r2(np.mean(v)), frac_con_disparo=r2(np.mean([x > 0 for x in v]))) for k, v in sorted(por.items())}
    disp = [k for k, v in sorted(por.items()) if any(x > 0 for x in v)]
    # tasa en la banda común 250–350 pA y la máxima
    banda = [x for k, v in por.items() if 250 <= k <= 350 for x in v]
    return dict(celula=c, reobase_pA=disp[0] if disp else None, max_dI_probado=max(por) if por else None,
                tasa_250_350_Hz=r2(np.mean(banda)) if banda else None, tasa_250_350_IC=[r2(v) for v in boot(banda, np.mean)] if banda else None,
                n_250_350=len(banda), tasa_max_Hz=r2(max(np.mean(v) for v in por.values())), total_disparos=sum(n_esc(r) for r in filas),
                tabla=tabla)
FI = {c: fi(c) for c in CEL}

# ---------------------------------------------------- prueba 3: F–I frente a R ---------------------------
def fi_r():
    cs = [c for c in CEL if PAS[c]['R_MOhm'] is not None]
    R = np.array([PAS[c]['R_MOhm'] for c in cs])
    # reobase censurada: las que no disparan nunca toman (máximo probado + 1) → rango más alto
    reo = np.array([FI[c]['reobase_pA'] if FI[c]['reobase_pA'] is not None else 1e5 + FI[c]['max_dI_probado'] for c in cs])
    tasa = np.array([FI[c]['tasa_250_350_Hz'] if FI[c]['tasa_250_350_Hz'] is not None else np.nan for c in cs])
    dispara = np.array([FI[c]['total_disparos'] > 0 for c in cs])
    def rho(x, y):
        ok = ~np.isnan(y); x, y = x[ok], y[ok]
        v = spearmanr(x, y).correlation
        bs = []
        for _ in range(NB):
            i = rng.integers(0, len(x), len(x))
            if len(set(x[i])) > 2 and len(set(y[i])) > 1: bs.append(spearmanr(x[i], y[i]).correlation)
        return dict(rho=r2(v), IC=[r2(np.percentile(bs, 2.5)), r2(np.percentile(bs, 97.5))], n=int(ok.sum()))
    # disparan más las de R alta: ¿R de las que disparan > R de las que no?
    dif = np.median(R[dispara]) - np.median(R[~dispara]) if dispara.any() and (~dispara).any() else None
    bs = []
    for _ in range(NB):
        a = R[dispara][rng.integers(0, dispara.sum(), dispara.sum())]; b = R[~dispara][rng.integers(0, (~dispara).sum(), (~dispara).sum())]
        bs.append(np.median(a) - np.median(b))
    return dict(celulas=cs, R=R.tolist(), reobase=[None if x > 1e4 else float(x) for x in reo], tasa_250_350=[None if np.isnan(x) else float(x) for x in tasa],
                rho_R_tasa=rho(R, tasa), rho_R_menos_reobase=rho(R, -reo.astype(float)),
                R_mediana_disparan=r2(np.median(R[dispara]), 1), R_mediana_no=r2(np.median(R[~dispara]), 1),
                dif_R_disparan_menos_no=r2(dif, 1), dif_IC=[r2(np.percentile(bs, 2.5), 1), r2(np.percentile(bs, 97.5), 1)],
                n_disparan=int(dispara.sum()), n_no=int((~dispara).sum()))
FIR = fi_r()

# ------------------------------------------- prueba 1: umbral frente a voltaje previo (Salman) -----------
def umbral(c):
    ev = []
    for r in D[c]:
        orden = 0
        for q in r['disparos']:
            if q['zona'] != 1 or q['borde']: continue
            orden += 1
            if not q['previo_limpio'] or q['v_previo'] is None: continue
            ev.append((r['archivo'] + '#%d' % r['barrido'], q['umbral'], q['v_previo'], orden, r['dI']))
    out = dict(celula=c, n=len(ev))
    if len(ev) < 15: out['nota'] = 'menos de 15 disparos válidos: no se estima'; return out
    g = np.array([e[0] for e in ev]); th = np.array([e[1] for e in ev]); vp = np.array([e[2] for e in ev]); od = np.array([e[3] for e in ev])
    # (a) bruta entre barridos (CONTAMINADA por I·R_electrodo si el puente no estaba equilibrado)
    sb = np.polyfit(vp, th, 1)[0]
    # (b) dentro del barrido: se resta la media de cada barrido (quita cualquier desplazamiento constante por barrido)
    grupos = sorted(set(g)); gi = np.array([grupos.index(x) for x in g])
    def dentro(idx_grupos, con_orden):
        sel = np.isin(gi, idx_grupos)
        cnt = np.bincount(gi[sel], minlength=len(grupos))
        sel &= cnt[gi] >= 2
        if sel.sum() < 6: return None
        X = [vp[sel]]; 
        if con_orden: X.append(np.log(od[sel]))
        X = np.array(X).T; y = th[sel].copy(); gg = gi[sel]
        for k in set(gg):
            m = gg == k; X[m] -= X[m].mean(0); y[m] -= y[m].mean()
        b = np.linalg.lstsq(X, y, rcond=None)[0]
        return b[0]
    todos = list(range(len(grupos)))
    w = dentro(todos, False); wo = dentro(todos, True)
    bw, bwo, bb = [], [], []
    for _ in range(NB):
        s = list(rng.integers(0, len(grupos), len(grupos)))
        # remuestreo por barridos (con repetición): se renumeran
        idx = np.concatenate([np.where(gi == k)[0] for k in s]); newg = np.concatenate([[j] * (gi == k).sum() for j, k in enumerate(s)])
        X1 = vp[idx]; Y1 = th[idx]; O1 = od[idx]
        cnt = np.bincount(newg); m2 = cnt[newg] >= 2
        if m2.sum() >= 6:
            for lst, co in ((bw, False), (bwo, True)):
                X = [X1[m2]] + ([np.log(O1[m2])] if co else []); X = np.array(X).T; y = Y1[m2].copy(); gg = newg[m2]
                for k in set(gg):
                    mm = gg == k; X[mm] -= X[mm].mean(0); y[mm] -= y[mm].mean()
                lst.append(np.linalg.lstsq(X, y, rcond=None)[0][0])
        bb.append(np.polyfit(X1, Y1, 1)[0])
    pc = lambda l: [r2(np.percentile(l, 2.5)), r2(np.percentile(l, 97.5))] if len(l) > 50 else None
    out.update(n_barridos=len(grupos), n_barridos_con_2=int(sum(1 for k in todos if (gi == k).sum() >= 2)),
               pend_bruta=r2(sb), pend_bruta_IC=pc(bb), pend_dentro=r2(w), pend_dentro_IC=pc(bw),
               pend_dentro_con_orden=r2(wo), pend_dentro_con_orden_IC=pc(bwo),
               umbral_mediano_bruto_mV=r2(np.median(th)), v_previo_mediano_mV=r2(np.median(vp)),
               rango_v_previo_dentro_mV=r2(np.median([np.ptp(vp[gi == k]) for k in todos if (gi == k).sum() >= 2])) if any((gi == k).sum() >= 2 for k in todos) else None)
    return out
UMB = {c: umbral(c) for c in CEL}

# ------------------------------------------------------- prueba 1 en la 3C (resolución de la figura) -------
def umbral_3c():
    src = open(RAIZ + '/datos/3b/guiones/leer_3C.py').read(); src = src[:src.index('# --- disparos ---')]
    g = {'__file__': RAIZ + '/datos/3b/guiones/leer_3C.py', '__name__': 'lectura_3C'}
    cwd = os.getcwd(); os.chdir(RAIZ + '/datos/3b/guiones'); exec(compile(src, 'leer_3C_lectura', 'exec'), g); os.chdir(cwd)
    t = np.array(g['t']); v = np.array(g['vc_']); dur = g['seg'](g['x_off'])
    dd = json.load(open(RAIZ + '/datos/3b/comprobacion/bm3C_disparos.json'))['disparos']
    ts = np.array([s['t_s'] for s in dd])
    # voltaje previo: media del centro de la traza en [t−0,20, t−0,06] s (la pluma mide ~40 ms; se evita el disparo)
    def vprev(t0): m = (t >= t0 - 0.20) & (t <= t0 - 0.06); return v[m].mean()
    pre = np.array([vprev(x) for x in ts])
    # referencia: la misma ventana en todos los instantes de la meseta (0,3 s – fin) lejos de disparos (> 0,25 s)
    ref = []
    for x in np.arange(0.3, dur, 0.01):
        if np.min(np.abs(ts - x)) > 0.25: ref.append(vprev(x))
    ref = np.array(ref)
    pct = [float((ref < p).mean()) for p in pre]          # percentil de cada voltaje previo en la meseta
    # ¿los disparos llegan con voltaje previo más alto que la meseta típica?  media de percentiles vs 0,5
    bs = [np.mean(np.array(pct)[rng.integers(0, len(pct), len(pct))]) for _ in range(NB)]
    return dict(n=len(ts), v_previo_mV=[r2(x) for x in pre], percentil_en_meseta=[r2(x) for x in pct],
                media_percentil=r2(np.mean(pct)), media_percentil_IC=[r2(np.percentile(bs, 2.5)), r2(np.percentile(bs, 97.5))],
                meseta_media_mV=r2(ref.mean()), meseta_DE_mV=r2(ref.std()),
                nota='La pluma de la figura mide ≈ 40 ms y el muestreo de la lectura 1,4 ms: el umbral de cada disparo NO se puede leer; '
                     'solo el voltaje previo (ventana 60–200 ms antes) frente al de la meseta.'), (t, v, ts, dur)
U3C, TRZ3C = umbral_3c()

# ---------------------------------------------------------- prueba 2: rebote ------------------------------
def rebote(c):
    filas = D[c]
    def cuenta(r, a, b):    # disparos (no de borde) con t en [a, b) ms tras el fin del escalón
        p2 = r['p2'] / FS
        return sum(1 for q in r['disparos'] if a <= q['t_ms'] - p2 < b and not q['borde'])
    W = (10, 200)
    neg = [r for r in filas if r['dI'] < 0]; mas = [r for r in neg if r['dI'] <= -100]
    ctl = [r for r in filas if r['dI'] == 0]
    tasa = lambda rr: np.array([cuenta(r, *W) for r in rr]) / ((W[1] - W[0]) / 1000)
    tn, tc = tasa(mas), tasa(ctl)
    # basal: 5–64 ms antes del escalón en todos los barridos
    basal = np.array([sum(1 for q in r['disparos'] if q['zona'] == 0) for r in filas]) / 0.0656
    # rebote subumbral: V media 20–100 ms tras el fin menos v_base, por pA de hiperpolarización (en mV), escalones ≤ −100 pA
    sub = []
    for r in mas:
        a = pyabf.ABF(RAIZ + '/' + r['archivo']); a.setSweep(r['barrido']); y = a.sweepY
        p2 = r['p2']; sub.append(float(y[p2 + 100:p2 + 500].mean() - r['v_base']))
    subc = []
    for r in ctl:
        a = pyabf.ABF(RAIZ + '/' + r['archivo']); a.setSweep(r['barrido']); y = a.sweepY
        p2 = r['p2']; subc.append(float(y[p2 + 100:p2 + 500].mean() - r['v_base']))
    hip = [r['v_fin'] - r['v_base'] for r in mas]
    d = (tn.mean() if len(tn) else 0) - (tc.mean() if len(tc) else 0)
    bs = [ (tn[rng.integers(0, len(tn), len(tn))].mean() if len(tn) else 0) - (tc[rng.integers(0, len(tc), len(tc))].mean() if len(tc) else 0) for _ in range(NB)]
    ds = np.mean(sub) - np.mean(subc) if sub and subc else None
    bss = [np.mean(np.array(sub)[rng.integers(0, len(sub), len(sub))]) - np.mean(np.array(subc)[rng.integers(0, len(subc), len(subc))]) for _ in range(NB)] if sub and subc else []
    return dict(celula=c, n_neg=len(mas), n_ctl=len(ctl), disparos_tras_neg=int(sum(cuenta(r, *W) for r in mas)),
                disparos_tras_ctl=int(sum(cuenta(r, *W) for r in ctl)), tasa_neg_Hz=r2(tn.mean()) if len(tn) else None,
                tasa_ctl_Hz=r2(tc.mean()) if len(tc) else None, exceso_Hz=r2(d), exceso_IC=[r2(np.percentile(bs, 2.5)), r2(np.percentile(bs, 97.5))],
                tasa_basal_pre_Hz=r2(basal.mean()), hiperpol_mediana_mV=r2(np.median(hip)) if hip else None,
                sub_rebote_mV=r2(ds), sub_rebote_IC=[r2(np.percentile(bss, 2.5)), r2(np.percentile(bss, 97.5))] if bss else None)
REB = {c: rebote(c) for c in CEL}

# ------------------------------------------------- prueba 4: misma escala de voltaje -----------------------
vb = {c: PAS[c]['v_base_mV'] for c in CEL}
vb0 = {c: (vb[c] + 60 * PAS[c]['R_MOhm'] / 1000) if (vb[c] is not None and PAS[c]['R_MOhm']) else None for c in CEL}  # V con I = 0 (pasivo)
vv = np.array([x for x in vb0.values() if x is not None])
ESC = dict(v_base_bruto_a_menos60pA=vb, v_reposo_I0_estimado_bruto=dict((c, r2(x)) for c, x in vb0.items()),
           mediana_I0_bruto=r2(np.median(vv)), mediana_IC=[r2(v) for v in boot(vv)], rango=[r2(vv.min()), r2(vv.max())],
           escenarios={'sin_corregir_(LJP=0)': r2(np.median(vv)), 'corregido_-13mV_(como_Barth-Maron)': r2(np.median(vv) - 13)},
           ref_3C_mV=-45.3, nota='Salman: solución interna y corrección NO COMPROBABLES (documentalista, 04/12); los STEPS llevan −60 pA de base; '
                                  'el canal Im_scaled de los registros de olor copia el voltaje (no sirve para medir la corriente).')

# --------------------------------------------------------------- salida -----------------------------------
h = hashlib.sha256(open(__file__, 'rb').read()).hexdigest()[:12]
os.makedirs(RAIZ + '/banco/m3b/fase0/salida', exist_ok=True)
json.dump(dict(guion='banco/m3b/fase0/pruebas_baratas.py', huella=h, marca='🟢 medido (ABF en bruto, escala del registro sin corregir)',
               celulas={c: {k: v for k, v in PAS[c].items() if k != '_curva'} for c in CEL}),
          open(RAIZ + '/banco/m3b/fase0/salida/pasivo_salman.json', 'w'), ensure_ascii=False, indent=1)
S = RAIZ + '/datos/3b/comprobacion/matematico'; os.makedirs(S + '/figuras', exist_ok=True)
json.dump(dict(SELLADO='Bloque S (M3B-02): los modeladores no leen esto hasta la Fase 3.', guion='banco/m3b/fase0/pruebas_baratas.py', huella=h,
               fi=FI, fi_frente_a_R=FIR, umbral_salman=UMB, umbral_3C=U3C, rebote=REB, escala=ESC),
          open(S + '/pruebas_baratas.json', 'w'), ensure_ascii=False, indent=1)

# ------------------------------------------------------------- figuras -----------------------------------
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
fig, ax = plt.subplots(4, 4, figsize=(16, 13)); ax = ax.ravel()
for k, c in enumerate(CEL):
    tb = FI[c]['tabla']; x = sorted(tb); ax[k].plot(x, [tb[i]['media_Hz'] for i in x], 'o-'); ax[k].set_title('%s R=%s MΩ' % (c, PAS[c]['R_MOhm']), fontsize=9)
    ax[k].set_xlabel('ΔI (pA)'); ax[k].set_ylabel('Hz')
plt.tight_layout(); plt.savefig(S + '/figuras/fi_por_celula.png', dpi=60); plt.close()
fig, ax = plt.subplots(1, 3, figsize=(16, 4.5))
for c in CEL:
    if PAS[c]['R_MOhm'] is None: continue
    ax[0].scatter(PAS[c]['R_MOhm'], FI[c]['tasa_250_350_Hz'] if FI[c]['tasa_250_350_Hz'] is not None else -1); ax[0].annotate(c, (PAS[c]['R_MOhm'], FI[c]['tasa_250_350_Hz'] or -1), fontsize=7)
ax[0].set_xlabel('R de entrada (MΩ)'); ax[0].set_ylabel('tasa a 250–350 pA (Hz); −1 = no probado')
for c in CEL:
    if '_curva' in PAS[c]: ax[1].plot(np.arange(len(PAS[c]['_curva'])), PAS[c]['_curva'], lw=.8, label=c)
ax[1].set_xlabel('ms tras el inicio del escalón negativo'); ax[1].set_ylabel('ΔV/ΔI (MΩ)'); ax[1].legend(fontsize=5, ncol=2)
t, v, ts, dur = TRZ3C; ax[2].plot(t, v, lw=.5); ax[2].plot(ts, [v[np.argmin(np.abs(t - x))] for x in ts], 'r|', ms=20); ax[2].set_title('3C: disparos y ventana previa'); 
for x in ts: ax[2].axvspan(x - 0.2, x - 0.06, color='orange', alpha=.3)
plt.tight_layout(); plt.savefig(S + '/figuras/fir_pasivo_3c.png', dpi=60); plt.close()
for c in CEL:
    u = UMB[c]
    if u['n'] < 15: continue
print(json.dumps(dict(PAS={c: {k: v for k, v in PAS[c].items() if k not in ('_curva', 'R_por_archivo')} for c in CEL}), ensure_ascii=False))
print(json.dumps(dict(FIR=FIR, UMB=UMB, U3C=U3C, REB=REB, ESC=ESC, FI={c: {k: v for k, v in FI[c].items() if k != 'tabla'} for c in CEL}), ensure_ascii=False))

# ------------- prueba 3, con las covariables del biólogo (pruebas-baratas-biologia.md §3): tanda y reposo libre --------
import glob
def reposo_libre(c):
    """Mediana del voltaje (canal 10_Vm) de los registros continuos con sostén 0 (Opto_odor_stim_new) de la célula.
    Se descartan muestras saturadas (|V| > 200 mV). Escala del registro, sin corregir."""
    if c.startswith('A-'): fs = glob.glob(RAIZ + '/descargas/salman-abf/extraido/ABAF/%s/*.abf' % c[2:])
    else: fs = [f for f in glob.glob(RAIZ + '/descargas/salman-abf-5ht/extraido/*/*/*/*.abf') if f.split('/')[-3].split()[0] == c[2:]]
    vs = []
    for f in fs:
        try: a = pyabf.ABF(f)
        except Exception: continue
        if a.protocol.startswith('STEPS') or a.holdingCommand[0] != 0: continue
        a.setSweep(0, channel=1); y = a.sweepY; y = y[np.abs(y) < 200]
        if len(y) > 50000: vs.append(float(np.median(y)))
    return float(np.median(vs)) if vs else None
VL = {c: reposo_libre(c) for c in FIR['celulas']}
def rho_ic(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float)
    bs = [spearmanr(x[i], y[i]).correlation for i in (rng.integers(0, len(x), len(x)) for _ in range(NB)) if len(set(x[i])) > 2 and len(set(y[i])) > 1]
    return dict(rho=r2(spearmanr(x, y).correlation), IC=[r2(np.nanpercentile(bs, 2.5)), r2(np.nanpercentile(bs, 97.5))], n=len(x))
cs = FIR['celulas']; R = np.array(FIR['R']); reo = np.array([-(1e5 + FI[c]['max_dI_probado']) if FI[c]['reobase_pA'] is None else -FI[c]['reobase_pA'] for c in cs], float)
tanda = {}
for t in ('A-', 'S-'):
    m = np.array([c.startswith(t) for c in cs]); tanda[t[0]] = rho_ic(R[m], reo[m])
# correlación parcial de Spearman: R y −reobase, quitando el reposo libre (rangos, residuos lineales)
from scipy.stats import rankdata
ok = np.array([VL[c] is not None for c in cs])
def parcial(idx):
    rr, yy, vv = rankdata(R[idx]), rankdata(reo[idx]), rankdata(np.array([VL[c] for c in np.array(cs)[idx]]))
    res = lambda a: a - np.polyval(np.polyfit(vv, a, 1), vv)
    return np.corrcoef(res(rr), res(yy))[0, 1]
ii = np.where(ok)[0]; p0 = parcial(ii)
bs = [parcial(ii[rng.integers(0, len(ii), len(ii))]) for _ in range(NB)]
FIR2 = dict(reposo_libre_mV={c: r2(VL[c]) for c in cs}, rho_R_menos_reobase_por_tanda=tanda,
            rho_parcial_R_menos_reobase_sin_reposo=dict(rho=r2(p0), IC=[r2(np.nanpercentile(bs, 2.5)), r2(np.nanpercentile(bs, 97.5))], n=int(ok.sum())),
            rho_R_reposo=rho_ic(R[ok], [VL[c] for c in np.array(cs)[ok]]),
            nota='reobase censurada (no dispara) = mayor que lo máximo probado; −reobase para que + = dispara más fácil')
d = json.load(open(S + '/pruebas_baratas.json')); d['fi_frente_a_R_covariables'] = FIR2
json.dump(d, open(S + '/pruebas_baratas.json', 'w'), ensure_ascii=False, indent=1)
print('FIR2', json.dumps(FIR2, ensure_ascii=False))
# resumen poblacional de la prueba 1 (células con ≥ 15 disparos válidos)
est = [UMB[c] for c in CEL if UMB[c].get('pend_dentro') is not None]
pw = np.array([u['pend_dentro'] for u in est]); pwo = np.array([u['pend_dentro_con_orden'] for u in est])
U1 = dict(n_celulas=len(est), celulas=[u['celula'] for u in est], mediana_pend_dentro=r2(np.median(pw)), IC_celulas=[r2(v) for v in boot(pw)],
          n_IC_mayor_0=int(sum(u['pend_dentro_IC'][0] > 0 for u in est)), mediana_pend_con_orden=r2(np.median(pwo)), IC_con_orden=[r2(v) for v in boot(pwo)],
          n_IC_mayor_0_con_orden=int(sum(u['pend_dentro_con_orden_IC'][0] > 0 for u in est)))
d = json.load(open(S + '/pruebas_baratas.json')); d['umbral_salman_resumen'] = U1
json.dump(d, open(S + '/pruebas_baratas.json', 'w'), ensure_ascii=False, indent=1)
print('U1', json.dumps(U1, ensure_ascii=False))

# ------------- dos clases de disparo (amplitud pico − umbral: < 10 mV «pequeños», ≥ 10 mV «grandes»): prueba 3 con solo los grandes
def reo_clase(c, grande):
    por = {}
    for r in D[c]:
        if r['dI'] <= 0: continue
        n = sum(1 for q in r['disparos'] if q['zona'] == 1 and not q['borde'] and ((q['pico'] - q['umbral'] >= 10) == grande))
        por.setdefault(r['dI'], []).append(n)
    dd = [k for k, v in sorted(por.items()) if any(v)]
    return dd[0] if dd else -(1e5 + max(por))   # censurada
CL = {c: dict(n_pequenos=sum(1 for r in D[c] for q in r['disparos'] if q['zona'] == 1 and not q['borde'] and q['pico'] - q['umbral'] < 10),
              n_grandes=sum(1 for r in D[c] for q in r['disparos'] if q['zona'] == 1 and not q['borde'] and q['pico'] - q['umbral'] >= 10),
              amp_mediana_mV=r2(np.median([q['pico'] - q['umbral'] for r in D[c] for q in r['disparos'] if q['zona'] == 1 and not q['borde']])) if any(q['zona'] == 1 and not q['borde'] for r in D[c] for q in r['disparos']) else None) for c in cs}
rg = np.array([-reo_clase(c, True) if reo_clase(c, True) > 0 else reo_clase(c, True) for c in cs], float)
d = json.load(open(S + '/pruebas_baratas.json'))
d['clases_de_disparo'] = CL
d['fi_frente_a_R_solo_grandes'] = dict(rho_R_menos_reobase=rho_ic(R, rg), n_celulas_con_grandes=int(sum(CL[c]['n_grandes'] > 0 for c in cs)))
json.dump(d, open(S + '/pruebas_baratas.json', 'w'), ensure_ascii=False, indent=1)
print('CL', json.dumps(CL)); print('FIRG', json.dumps(d['fi_frente_a_R_solo_grandes']))
