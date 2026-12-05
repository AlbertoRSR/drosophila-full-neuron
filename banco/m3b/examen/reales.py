"""Examen 0.5 (matemático, misión 3 bis): VALORES REALES de cada rasgo del examen, con su σ_lectura y su σ_entre_células.
Lee solo datos originales ya extraídos (datos/3b/ajuste, datos/3b/comprobacion) y las lecturas del matemático (banco/m3b/fase0).
Salidas:
  banco/m3b/examen/reales_ajuste.json                          (ABIERTO: rasgos J, los usan los modeladores)
  datos/3b/comprobacion/matematico/reales_comprobacion.json    (SELLADO, M3B-02: bloques B, S, N, A)
Uso: python3 banco/m3b/examen/reales.py   (sin numpy: solo biblioteca estándar, para que corra en cualquier máquina)
Reglas fijas (banco/m3b/examen/REPARTO.md): para un dato de una sola célula, σ_entre = CV_ENTRE · |real| (CV 0,5) o la cota declarada.
"""
import json, os, math, statistics as st
RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
L = lambda p: json.load(open(os.path.join(RAIZ, p)))
CV_ENTRE = 0.5          # una sola célula (3C): σ_entre = 0,5·|real| en tiempos y recuentos (REPARTO §3.2, mi juicio)
SIG_V_UNA = 4.0         # una sola célula: σ_entre de un voltaje absoluto, mV (cota baja de las DE de umbral entre LN, Seki 2010 Tabla 1: 3,8–8,4)
def r(x, n=4): return None if x is None else round(float(x), n)

# ------------------------------------------------------------------ AJUSTE (abierto) -------------------------------------------
pz = L('datos/3b/ajuste/bm3C_pasivo.json'); sa = L('datos/3b/ajuste/salman_ajuste.json'); s6 = L('datos/3b/ajuste/S6E_full.json')
m = pz['resumen_sin_disparos']['mascara_60ms']
ec = sa['entre_celulas']
def lognorm(vals):
    lv = [math.log(v) for v in vals if v and v > 0]; return st.mean(lv), st.stdev(lv), len(lv)
t1 = [c['tau_1exp_carga_ms'] for c in sa['J1_J3_por_celula'].values()]
mu1, sd1, n1 = lognorm(t1)
# J3-S y J4 con la DEFINICIÓN DE DISPARO del examen (REPARTO §2: regla de banco/m3b/fase0/salman_leer.py, disparos grandes ≥ 10 mV)
import random
_D = L('datos/3b/comprobacion/matematico/salman_barridos.json')['celulas']
def _grandes(f): return [q for q in f['disparos'] if q['zona'] == 1 and not q['borde'] and q['pico'] - q['umbral'] >= 10]
_j3 = {}
for c, fil in _D.items():
    porarch = {}
    for f in fil:
        if f['dI'] <= 0 or abs(f['I_base'] - f['I_holding']) > 1e-6 or abs(f['I_base'] + 60) > 1e-6: continue
        g = _grandes(f)
        if g: porarch.setdefault(f['archivo'], []).append((f['dI'], g[0]['umbral']))
    if porarch: _j3[c] = st.median([min(v)[1] for v in porarch.values()])
_ps = []
for f in _D['A-N5']:
    g = _grandes(f)
    if len(g) >= 3: _ps.append(st.linear_regression(list(range(1, len(g) + 1)), [q['umbral'] for q in g]).slope)
random.seed(20261204)
_bs = sorted(st.median(random.choices(_ps, k=len(_ps))) for _ in range(2000))
J3S = dict(tipo_no_verificado=True, real=r(st.median(_j3.values()), 2), sigma_lectura=1.0, sigma_entre=r(st.stdev(_j3.values()), 2), n=len(_j3), por_celula={c: r(v, 2) for c, v in _j3.items()},
           unidad='mV (escala del archivo; el modelo resta su LJP declarado, 0 o −13)', marca='🟢',
           fuente='salman_barridos.json (regla del examen): umbral del primer disparo grande del barrido de menor ΔI que los da, mediana por archivo y luego por célula',
           contaminado='dice qué células dan disparos grandes y con qué corriente: es inevitable (REPARTO §3.3)')
J4 = dict(tipo_no_verificado=True, real=r(st.median(_ps), 3), sigma_lectura=r((_bs[1949] - _bs[50]) / 3.92, 3), sigma_entre=r(CV_ENTRE * st.median(_ps), 3), n=1, n_barridos=len(_ps),
          IC95=[r(_bs[50], 3), r(_bs[1949], 3)], unidad='mV/disparo', marca='🟢', fuente='salman_barridos.json, ABAF-N5, barridos con ≥ 3 disparos grandes (regla del examen)')
aj = {
 'J1-tau': dict(tipo_no_verificado=True, real=r(math.exp(mu1)), escala='log', sigma_lectura_log=0.1, sigma_entre_log=r(sd1), n=n1, unidad='ms', marca='🟢',
                fuente='datos/3b/ajuste/salman_ajuste.json → J1_J3_por_celula.*.tau_1exp_carga_ms (media geométrica de 16; 1 exponencial: la 2.ª está mal determinada en 7/16, DATOS.md nota a)'),
 'J2-V0': dict(real=-45.3, sigma_lectura=0.16, sigma_entre=SIG_V_UNA, n=1, unidad='mV (corregido −13)', marca='🟡', fuente='bm3C_pasivo.json; MISION J2'),
 'J2-salto': dict(real=17.9, sigma_lectura=0.2, sigma_entre=CV_ENTRE * 17.9, n=1, unidad='mV', marca='🟡', fuente='DATOS.md J2-salto (flanco_inicio, ±40 ms)'),
 'J2-meseta': dict(real=r(m['V_meseta_0.2_0.7s_mV'], 2), sigma_lectura=0.16, sigma_entre=SIG_V_UNA, n=1, unidad='mV', marca='🟡',
                   fuente='bm3C_pasivo.json → mascara_60ms.V_meseta_0.2_0.7s_mV (= R8; R8 pasa a ajuste)'),
 'J3-3C': dict(real=-17.0, sigma_lectura=0.8, sigma_entre=SIG_V_UNA, n=1, unidad='mV', marca='🟡', fuente='DATOS.md J3-3C'),
 'J3-S': J3S, 'J4': J4,
 'J6': dict(real=s6['pico_media_Hz'], sigma_lectura=s6['sigma_lectura_Hz'], sigma_entre=16.0, n=6, unidad='Hz (Δ sobre la basal)', marca='🟡',
            fuente='S6E_full.json; σ_entre = cota del documentalista (techo gris − media)'),
}
json.dump(dict(_que='Valores reales de AJUSTE del examen 3b (abierto). Se rehace con python3 banco/m3b/examen/reales.py', rasgos=aj),
          open(os.path.join(RAIZ, 'banco/m3b/examen/reales_ajuste.json'), 'w'), ensure_ascii=False, indent=1)

# ------------------------------------------------------------- COMPROBACIÓN (sellado) -------------------------------------------
b3 = L('datos/3b/comprobacion/bm3C_disparos.json'); res = b3['resumen']
ts = [d['t_s'] for d in b3['disparos']]; dur = b3['duracion_escalon_dibujada_s']
comp = {}
comp['R1'] = dict(real=res['n_antes'], tipo='si_no', exige='0 disparos en los 2,02 s antes del escalón')
comp['R3'] = dict(real=res['latencia_primer_disparo_s'], sigma_lectura=res['sigma_lectura_tiempo_s'], sigma_entre=r(CV_ENTRE * res['latencia_primer_disparo_s']), unidad='s')
comp['R4'] = dict(real=res['n_durante'], sigma_lectura=max(1, math.sqrt(res['n_durante'])), sigma_entre=CV_ENTRE * res['n_durante'], unidad='disparos')
comp['R5'] = dict(real=res['n_segunda_mitad'], sigma_lectura=max(1, math.sqrt(res['n_segunda_mitad'])), sigma_entre=CV_ENTRE * res['n_segunda_mitad'], unidad='disparos en la 2.ª mitad')
comp['R7'] = dict(real=int(res['n_ultimo_25pc'] >= 1 and res['n_segunda_mitad'] >= 2), tipo='si_no')
comp['R9'] = dict(real=r(res['tasa_durante_Hz'] - res['tasa_antes_Hz']), tipo='pendiente', unidad='Hz (durante − antes)')
comp['R6'] = dict(real=r(st.mean([d['altura_sobre_base_mV'] for d in b3['disparos']]), 2), tipo='informa', unidad='mV')
comp['B-duracion_s'] = dur
# ---- S (Salman): F–I en mV de empuje pasivo, por clase de disparo (lecturas del matemático)
D = L('datos/3b/comprobacion/matematico/salman_barridos.json')['celulas']; P = L('banco/m3b/fase0/salida/pasivo_salman.json')['celulas']
porcel = {}
for c, fil in D.items():
    if not fil or P[c]['R_MOhm'] is None: continue
    R = P[c]['R_MOhm']; Rrel = (P[c]['R_IC'][1] - P[c]['R_IC'][0]) / 3.92 / R if P[c].get('R_IC') else 0.1
    por = {}
    for f in fil:
        if f['dI'] <= 0 or abs(f['I_base'] - f['I_holding']) > 1e-6: continue
        durs = (f['p2'] - f['p1']) / 5000.0
        g = sum(1 for q in f['disparos'] if q['zona'] == 1 and not q['borde'] and q['pico'] - q['umbral'] >= 10)
        p = sum(1 for q in f['disparos'] if q['zona'] == 1 and not q['borde'] and 2 <= q['pico'] - q['umbral'] < 10)
        por.setdefault(f['dI'], []).append((g / durs, p / durs))
    dIs = sorted(por)
    def reo(k):
        x = [d for d in dIs if any(v[k] > 0 for v in por[d])]; return x[0] if x else None
    out = dict(R_MOhm=R, R_rel=r(Rrel), max_empuje_mV=r(R * max(dIs) / 1000, 2), pasos_pA=sorted(set(round(b - a) for a, b in zip(dIs, dIs[1:]))))
    for k, nom in ((0, 'grandes'), (1, 'pequenos')):
        rb = reo(k)
        if rb is None: out[nom] = None; continue
        i = dIs.index(rb); paso = (dIs[i] - dIs[i - 1]) if i > 0 else rb
        xs = [R * d / 1000 for d in dIs if d >= rb]; ys = [st.mean(v[k] for v in por[d]) for d in dIs if d >= rb]
        pend = (st.linear_regression(xs, ys).slope if len(set(xs)) >= 2 else None)
        out[nom] = dict(reobase_pA=rb, reobase_mV=r(R * rb / 1000, 2), sigma_lectura_log=r(math.sqrt((math.log(rb / max(rb - paso, 1e-9)) / 2) ** 2 + Rrel ** 2) if rb - paso > 0 else 0.5, 3),
                        pendiente_Hz_por_mV=r(pend, 3), n_puntos=len(xs))
    # clase de la célula = la de la mayoría de sus disparos (S-N2 tiene 2 pequeños entre 77 grandes: es «grandes»)
    ng = sum(1 for f in fil for q in f['disparos'] if q['zona'] == 1 and not q['borde'] and q['pico'] - q['umbral'] >= 10)
    npq = sum(1 for f in fil for q in f['disparos'] if q['zona'] == 1 and not q['borde'] and 2 <= q['pico'] - q['umbral'] < 10)
    out['clase'] = None if ng + npq == 0 else ('grandes' if ng >= npq else 'pequenos')
    if out['clase'] != 'grandes': out['grandes'] = None
    if out['clase'] != 'pequenos': out['pequenos'] = None
    porcel[c] = out
VISTAS = {'A-N5'}   # su F–I estuvo legible en ajuste/salman_ajuste.json hasta 4ebdd8c (revisión del examen §2.2): fuera de S-pend
def resumen_clase(nom):
    v = [(c, o[nom]) for c, o in porcel.items() if o[nom] and c not in VISTAS]
    lr = [math.log(x['reobase_mV']) for _, x in v]; sl = [x['sigma_lectura_log'] for _, x in v]
    pe = [x['pendiente_Hz_por_mV'] for _, x in v if x['pendiente_Hz_por_mV'] is not None]
    return dict(celulas=[c for c, _ in v], n=len(v), reobase_mV_geo=r(math.exp(st.mean(lr)), 2), sigma_entre_log=r(st.stdev(lr), 3) if len(lr) > 1 else None,
                sigma_lectura_log=r(math.sqrt(st.mean([s * s for s in sl])), 3),
                pendiente_media=r(st.mean(pe), 3) if pe else None, pendiente_DE=r(st.stdev(pe), 3) if len(pe) > 1 else None, n_pend=len(pe))
comp['S'] = dict(excluidas_por_vistas=sorted(VISTAS), por_celula=porcel, grandes=resumen_clase('grandes'), pequenos=resumen_clase('pequenos'),
                 n_sin_disparos=sum(1 for o in porcel.values() if not o['grandes'] and not o['pequenos']), n=len(porcel),
                 empujes_mV={c: [r(o['R_MOhm'] * d / 1000, 3) for d in sorted({f['dI'] for f in D[c] if f['dI'] != 0 and abs(f['I_base'] - f['I_holding']) < 1e-6})] for c, o in porcel.items()})
# ---- N: Nagel 2016 Fig. 7B (pendiente del rebote frente a log10 de la duración, por célula) y Seki 2010 Tabla 1 (agrupada)
na = L('datos/3b/comprobacion/N_nagel2016.json')['Fig7B']
def pend_celulas(lado):
    ps = []
    for cel in na[lado]['celulas']:
        xs = [math.log10(p['duracion_s']) for p in cel]; ys = [p['valor'] for p in cel]; ps.append(st.linear_regression(xs, ys).slope)
    return dict(real=r(st.mean(ps), 3), sigma_entre=r(st.stdev(ps), 3), sigma_lectura=0.3, n=len(ps), por_celula=[r(p, 3) for p in ps])
comp['N1-mV'] = dict(pend_celulas('7B_izq_potencial'), unidad='mV por década de duración', exige='rebote 2 s tras soltar −20 pA de 0,2/2/10 s')
comp['N1-Hz'] = dict(pend_celulas('7B_der_tasa'), unidad='Hz por década')
sk = L('datos/3b/comprobacion/N_seki2010_tabla1.json')['clases']
def agrupa(col):
    ms = [v[col]['media'] for v in sk.values() if v.get(col)]; ds = [v[col]['DE'] for v in sk.values() if v.get(col)]
    return dict(real=r(st.mean(ms), 3), sigma_entre=r(math.sqrt(st.mean([d * d for d in ds]) + st.pstdev(ms) ** 2), 3), sigma_lectura=0.0, n_clases=len(ms))
comp['N2-adapt'] = dict(agrupa('adaptacion_pc'), unidad='%')
comp['N2-semianchura'] = dict(agrupa('semianchura_ms'), unidad='ms')
comp['N2-acomod'] = dict(agrupa('acomodacion_amplitud_pc'), unidad='%', tipo='informa')
# ---- A: Fig. 2D (solo informa en mV; A2-grad exige pendiente > 0 en tasa)
d2 = L('datos/3b/comprobacion/bm2D_full.json')
comp['A2-2D'] = dict(tipo='informa', media=d2['media_dibujada_negra'], resumen=d2['resumen_por_concentracion'])
# A2gT (tamaño mínimo de la gradación, unilateral): G = (Δ(1e-2) − Δ(1e-6)) / Δ(1e-2) en las 6 Full de la 2D con los tres puntos
_G = [(c['1e-2'] - c['1e-6']) / c['1e-2'] for c in d2['celulas'] if c.get('1e-6') is not None and c.get('1e-2')]
comp['A2gT'] = dict(real=r(st.mean(_G), 3), sigma_entre=r(st.stdev(_G), 3), sigma_lectura=r(math.sqrt(2) * d2['sigma_lectura_mV'] / st.mean([c['1e-2'] for c in d2['celulas'] if c.get('1e-6') is not None]), 3),
                    n=len(_G), por_celula=[r(g, 3) for g in _G], unilateral=True,
                    nota='la tasa crece al menos tanto como el voltaje cerca del umbral (función de disparo convexa): G de la tasa ≥ G del voltaje; se exige solo el mínimo')
os.makedirs(os.path.join(RAIZ, 'datos/3b/comprobacion/matematico'), exist_ok=True)
json.dump(dict(SELLADO='Bloques B, S, N, A (M3B-02). Los modeladores no leen esto hasta la Fase 3.', guion='banco/m3b/examen/reales.py', rasgos=comp),
          open(os.path.join(RAIZ, 'datos/3b/comprobacion/matematico/reales_comprobacion.json'), 'w'), ensure_ascii=False, indent=1)
print('ajuste:', {k: v['real'] for k, v in aj.items()})
print('S grandes:', comp['S']['grandes']); print('S pequeños:', comp['S']['pequenos']); print('N1:', comp['N1-mV']['real'], comp['N1-mV']['sigma_entre'], comp['N1-Hz']['real'])
print('N2:', comp['N2-adapt'], comp['N2-semianchura'])
