"""Extrae de los ABF en bruto de Salman (16 Full: ABAF N2, N4–N8 y 5HT N1–N10, carpetas «Pre») los números de
AJUSTE (J1, J3-S, J4) y los de COMPROBACIÓN (bloque S), por separado (DECISIONES M3B-02 y M3B-04).
Versión 2 (04/12/2026, M3B-04): usa la DEFINICIÓN DE DISPARO DEL EXAMEN, fijada por el matemático en 0.5:
la función detectar() de banco/m3b/fase0/salman_leer.py (huella sha256 7523fa57c534), copiada aquí TAL CUAL
(= banco/m3b/examen/medidas.js → detectarSalman()). La v1 (prominencia ≥ 20 mV + anchura ≤ 10 ms) perdía disparos
grandes (informes/3b/revision-datos-f0.md §1.2) y queda retirada.

Protocolo «STEPS Stims» (cabecera ABF): barrido de 1 s a 5 kHz, un canal ADC (voltaje, mV). Épocas del DAC (pA):
A 0–78 (sostén), B 78–328, C = escalón 328–2828 (0,5 s; 23919016–18 de ABAF-N2: 328–4328, 0,8 s), D hasta 5000.
ΔI = nivel_C − nivel_B (épocas absolutas). NO hay canal de corriente: ΔI es la ORDEN del DAC.

REGLAS
  * Archivos «estándar»: sostén −60 pA y época B −60 pA (los únicos que entran en los resúmenes).
  * Disparo = detectar() (ver su cabecera). Clase por altura pico − umbral: «pequeño» 2–10 mV, «grande» ≥ 10 mV.
    Fuera del recuento del escalón los que nacen 0–10 ms tras el inicio o el fin del escalón o con pico en los
    3 ms antes del fin («borde», como en salman_leer.py).
  * Vpre = mediana de V en las muestras 0–320. ΔV_ss = mediana de las últimas 100 ms del escalón − Vpre.
  * Pasivo (J1): escalones NEGATIVOS con ΔV_ss < −1 mV y SIN disparos grandes (los pequeños, de 2–10 mV, no se
    quitan: la mediana de 100 ms apenas los nota). R = pendiente de ΔV_ss frente a ΔI (ordenada libre).
    Cargas: media normalizada de esos barridos; ajuste a 2 exponenciales y a 1 (τ_1exp, el que usa el examen).
    τ por célula = mediana de sus archivos con SNR ≥ 5; si τ2 queda en el tope (2 s), ni τ2 ni τ_1exp de ese archivo
    se usan (como en la v1, para no mover J1).
  * J3-S (= reales.py): por archivo estándar, el barrido de menor ΔI > 0 con algún disparo grande en el escalón;
    umbral de su primer disparo grande; mediana por archivo y luego por célula.
  * J4 (= reales.py): ABAF-N5, barridos con ≥ 3 disparos grandes en el escalón; pendiente del umbral frente al
    número de orden; mediana e IC por remuestreo (random.seed(20261204), 2000 veces).
  * Comprobación (SELLADA): F–I por clase y ΔI; reobase por clase; clase de la célula (mayoría); rebote (disparos en
    10–200 ms tras soltar un escalón negativo y despolarización máxima en 0–100 ms); umbral frente a voltaje previo
    (media de V en [t_umbral−100, t_umbral−10] ms).
Uso: ~/jarvis-hud/fly/atlas/venv/bin/python -I extraer_salman.py
Documentalista, misión 3 bis."""
import glob, json, os, random, statistics as st
import numpy as np
import pyabf
from scipy.optimize import least_squares
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
RAIZ = os.path.join(EQ, 'datos', '3b')
FS = 5.0  # muestras por ms

# ---------- detectar(): copia literal de banco/m3b/fase0/salman_leer.py (huella 7523fa57c534) ----------
def detectar(y):
    ys = np.convolve(y, np.ones(3) / 3, 'same'); ys[0] = y[0]; ys[-1] = y[-1]
    d = np.gradient(ys) * FS
    sp = []; i = 6
    n = len(y)
    while i < n - 40:
        if d[i] >= 2.0 and d[i] >= d[i - 1] and d[i] >= d[i + 1]:
            k = i
            pk = i + int(np.argmax(ys[i:i + 15])); vp = ys[pk]
            foot = ys[max(0, i - 20):i + 1].min()
            caida = vp - ys[pk:pk + 30].min()
            if vp - foot >= 2.0 and caida >= 1.0:
                j = k
                lim = max(1, k - 20)
                while j > lim and d[j] > 0.2 * d[k]: j -= 1
                mitad = 0.5 * (vp + ys[j])
                estrecho = bool(np.any(ys[pk:pk + 20] < mitad))
                if estrecho:
                    sp.append(dict(i_umbral=int(j), i_pico=int(pk), umbral=float(ys[j]), pico=float(vp),
                                   dvdt=float(d[k]), amp=float(vp - ys[j])))
                    fin = pk + int(np.argmin(ys[pk:pk + 75]))
                    i = max(pk + 15, fin + 10); continue
        i += 1
    return sp
# -------------------------------------------------------------------------------------------------------------
clase = lambda amp: 'grande' if amp >= 10 else ('pequeno' if amp >= 2 else None)

def celula_de(rel):
    p = rel.split('/')
    return ('ABAF-' + p[-2]) if 'salman-abf/' in rel else ('5HT-' + p[-3].split()[0])

def ajusta_2exp(t, r):
    def f(q):
        a, l1, l2 = q; t1, t2 = np.exp(l1), np.exp(l2)
        return 1 - a * np.exp(-t / t1) - (1 - a) * np.exp(-t / t2) - r
    best = None
    for t1 in (0.0005, 0.002, 0.005):
        for t2 in (0.01, 0.03, 0.1):
            s = least_squares(f, [0.3, np.log(t1), np.log(t2)], bounds=([-1, np.log(1e-4), np.log(1e-4)], [2, np.log(2), np.log(2)]))
            if best is None or s.cost < best.cost: best = s
    a, l1, l2 = best.x; t1, t2 = np.exp(l1), np.exp(l2)
    if t1 > t2: t1, t2, a = t2, t1, 1 - a
    g = lambda q: 1 - np.exp(-t / np.exp(q[0])) - r
    s1 = least_squares(g, [np.log(0.01)])
    out = {'tau1_ms': round(t1 * 1000, 3), 'tau2_ms': round(t2 * 1000, 2), 'peso_tau1': round(float(a), 3),
           'rms_2exp': round(float(np.sqrt(np.mean(best.fun ** 2))), 4),
           'tau_1exp_ms': round(float(np.exp(s1.x[0])) * 1000, 2), 'rms_1exp': round(float(np.sqrt(np.mean(s1.fun ** 2))), 4)}
    if t2 > 1.9:   # (igual que la v1) ajuste en el tope: τ2 y la τ de 1 exponencial de ese archivo no se usan
        out.update(tau2_ms=None, tau_1exp_ms=None, rms_1exp=None, nota='τ2 en el tope (2 s): no determinada')
    return out

filas = []
fs = sorted(glob.glob(os.path.join(EQ, 'descargas/salman-abf/extraido/ABAF/*/*.abf')) + glob.glob(os.path.join(EQ, 'descargas/salman-abf-5ht/extraido/*/*/*/*.abf')))
for f in fs:
    try: a = pyabf.ABF(f)
    except Exception: continue
    if a.protocol != 'STEPS Stims': continue
    rel = os.path.relpath(f, EQ)
    a.setSweep(0); P_ON, P_OFF = int(a.sweepEpochs.p1s[2]), int(a.sweepEpochs.p2s[2])
    sw = []
    for s in range(a.sweepCount):
        a.setSweep(s); y = a.sweepY.astype(float); lv = a.sweepEpochs.levels
        dsp = detectar(y)
        for q in dsp:
            t = q['i_umbral']; q['clase'] = clase(q['amp'])
            q['zona'] = 0 if t < P_ON else (1 if t < P_OFF else 2)
            q['borde'] = bool(0 <= t - P_ON < 50 or 0 <= t - P_OFF < 50 or P_OFF - 15 <= q['i_pico'] < P_OFF)
            a0, a1 = t - 500, t - 50
            q['v_previo'] = float(y[a0:a1].mean()) if a0 >= 0 else None
            q['previo_limpio'] = bool(a0 >= {0: 0, 1: P_ON, 2: P_OFF}[q['zona']] + 25)
        esc = [q for q in dsp if q['zona'] == 1 and not q['borde']]
        vpre = float(np.median(y[:320])); vss = float(np.median(y[P_OFF - 500:P_OFF]))
        yy = np.convolve(y, np.ones(10) / 10, mode='same')
        sw.append({'barrido': s, 'dI_pA': float(lv[2] - lv[1]), 'holding_pA': float(a.holdingCommand[0]), 'nivel_B_pA': float(lv[1]),
                   'Vpre_mV': vpre, 'dVss_mV': vss - vpre, 'salto_inst_mV': float(y[P_ON + 1] - vpre),
                   'g_esc': sum(1 for q in esc if q['clase'] == 'grande'), 'p_esc': sum(1 for q in esc if q['clase'] == 'pequeno'),
                   'g_todo': sum(1 for q in dsp if q['clase'] == 'grande'),
                   'reb_10_200ms': sum(1 for q in dsp if P_OFF + 50 <= q['i_umbral'] < P_OFF + 1000 and q['clase']),
                   'max_despol_post_100ms_mV': float(yy[P_OFF + 10:P_OFF + 500].max() - vpre),
                   'disparos': dsp, 'y': y})
    estandar = all(abs(x['holding_pA'] + 60) < 1e-6 and abs(x['nivel_B_pA'] + 60) < 1e-6 for x in sw)
    neg = [x for x in sw if x['dI_pA'] < 0 and x['g_todo'] == 0 and x['dVss_mV'] < -1.0]
    pas = {}
    if len(neg) >= 2:
        b, c = np.polyfit([x['dI_pA'] for x in neg], [x['dVss_mV'] for x in neg], 1)
        pas['R_neg_pendiente_MOhm'] = round(float(b) * 1000, 1); pas['R_neg_ordenada_mV'] = round(float(c), 2)
    if neg:
        m = max(neg, key=lambda x: x['dI_pA'])
        pas['R_neg_menor_MOhm'] = round(m['dVss_mV'] / m['dI_pA'] * 1000, 1)
        t = np.arange(1, P_OFF - P_ON) / 5000.0
        r = np.mean([(x['y'][P_ON + 1:P_OFF] - x['Vpre_mV']) / x['dVss_mV'] for x in neg], axis=0)
        pas['carga'] = ajusta_2exp(t, r)
        pas['salto_inst_fraccion'] = round(float(np.mean([x['salto_inst_mV'] / x['dVss_mV'] for x in neg])), 3)
        big = min(neg, key=lambda x: x['dI_pA'])
        pas['snr_carga'] = round(abs(big['dVss_mV']) / max(float(np.std(big['y'][:320])), 1e-6), 2)
        nd = min(1500, 5000 - P_OFF); td = np.arange(1, nd) / 5000.0
        rd = np.mean([(x['y'][P_OFF + 1:P_OFF + nd] - x['Vpre_mV'] - x['dVss_mV']) / (-x['dVss_mV']) for x in neg], axis=0)
        pas['descarga'] = ajusta_2exp(td, rd); pas['descarga']['ventana_ms'] = round((nd - 1) / 5.0, 1)
    filas.append({'archivo': rel, 'celula': celula_de(rel), 'estandar': estandar, 'barridos': sw, 'pasivo': pas,
                  'p_on': P_ON, 'p_off': P_OFF, 'escalon_s': (P_OFF - P_ON) / 5000.0})

med = lambda v: (round(float(np.median([x for x in v if x is not None])), 3) if [x for x in v if x is not None] else None)
cels = sorted(set(r['celula'] for r in filas))
aj_cel, comp_cel, j3 = {}, {}, {}
for c in cels:
    E = [r for r in filas if r['celula'] == c and r['estandar']]
    p = [r['pasivo'] for r in E]
    aj_cel[c] = {
        'archivos_estandar': [os.path.basename(r['archivo']) for r in E],
        'archivos_no_estandar': [os.path.basename(r['archivo']) for r in filas if r['celula'] == c and not r['estandar']],
        'Vpre_mV_mediana': med([x['Vpre_mV'] for r in E for x in r['barridos']]),
        'Vpre_mV_por_archivo': [round(float(np.median([x['Vpre_mV'] for x in r['barridos']])), 2) for r in E],
        'R_neg_pendiente_MOhm': med([q.get('R_neg_pendiente_MOhm') for q in p]),
        'R_neg_pendiente_por_archivo': [q.get('R_neg_pendiente_MOhm') for q in p],
        'R_neg_menor_MOhm': med([q.get('R_neg_menor_MOhm') for q in p]),
        'n_archivos_snr_ge_5': sum(1 for q in p if q.get('snr_carga', 0) >= 5),
        'tau1_carga_ms': med([q['carga']['tau1_ms'] for q in p if 'carga' in q and q['snr_carga'] >= 5]),
        'tau2_carga_ms': med([q['carga']['tau2_ms'] for q in p if 'carga' in q and q['snr_carga'] >= 5]),
        'peso_tau1_carga': med([q['carga']['peso_tau1'] for q in p if 'carga' in q and q['snr_carga'] >= 5]),
        'tau_1exp_carga_ms': med([q['carga']['tau_1exp_ms'] for q in p if 'carga' in q and q['snr_carga'] >= 5]),
        'tau1_descarga_ms': med([q['descarga']['tau1_ms'] for q in p if 'descarga' in q and q['snr_carga'] >= 5]),
        'tau2_descarga_ms': med([q['descarga']['tau2_ms'] for q in p if 'descarga' in q and q['snr_carga'] >= 5]),
        'salto_instantaneo_fraccion': med([q.get('salto_inst_fraccion') for q in p]),
        'tau_por_archivo': [[q['carga']['tau1_ms'], q['carga']['tau2_ms'], q['carga']['peso_tau1'], q['snr_carga']] for q in p if 'carga' in q],
    }
    # J3-S (como reales.py)
    porarch, det = [], []
    for r in E:
        cand = [(x['dI_pA'], [q for q in x['disparos'] if q['zona'] == 1 and not q['borde'] and q['clase'] == 'grande']) for x in r['barridos'] if x['dI_pA'] > 0]
        cand = [(d, g) for d, g in cand if g]
        if cand:
            d0, g0 = min(cand, key=lambda z: (z[0], z[1][0]['umbral']))
            porarch.append(g0[0]['umbral'])
            det.append({'archivo': os.path.basename(r['archivo']), 'dI_pA': d0, 'umbral_mV': round(g0[0]['umbral'], 2),
                        'latencia_ms': round((g0[0]['i_umbral'] - r['p_on']) / 5.0, 1)})
    if porarch: j3[c] = st.median(porarch)
    # comprobación
    fi = {}
    for r in E:
        for x in r['barridos']:
            fi.setdefault(x['dI_pA'], []).append((x['g_esc'] / r['escalon_s'], x['p_esc'] / r['escalon_s'], x['g_esc'], x['p_esc'], r['escalon_s']))
    ng = sum(v[2] for vs in fi.values() for v in vs if True); npq = sum(v[3] for vs in fi.values() for v in vs)
    ngp = sum(v[2] for d, vs in fi.items() if d > 0 for v in vs); npp = sum(v[3] for d, vs in fi.items() if d > 0 for v in vs)
    def reo(k):
        x = [d for d in sorted(fi) if d > 0 and any(v[k] > 0 for v in fi[d])]; return x[0] if x else None
    uvp = [[round(q['v_previo'], 2), round(q['umbral'], 2), q['clase'], q['previo_limpio'], os.path.basename(r['archivo']), x['barrido'], round(q['i_umbral'] / 5000, 4)]
           for r in E for x in r['barridos'] for q in x['disparos'] if q['clase'] and q['v_previo'] is not None]
    def pend(puntos):
        if len(puntos) < 3 or np.ptp([u[0] for u in puntos]) == 0: return None
        return round(float(np.polyfit([u[0] for u in puntos], [u[1] for u in puntos], 1)[0]), 3)
    comp_cel[c] = {
        'clase_de_la_celula': None if ngp + npp == 0 else ('grandes' if ngp >= npp else 'pequenos'),
        'FI_tasa_Hz_por_dI': {str(int(d)): {'grandes': round(float(np.mean([v[0] for v in vs])), 2), 'pequenos': round(float(np.mean([v[1] for v in vs])), 2), 'n_barridos': len(vs),
                                            'duraciones_s': sorted(set(v[4] for v in vs))} for d, vs in sorted(fi.items())},
        'total_escalon': {'grandes': ng, 'pequenos': npq},
        'reobase_pA': {'grandes': reo(0), 'pequenos': reo(1)},
        'J3_detalle_con_dI': det,
        'rebote': [{'archivo': os.path.basename(r['archivo']), 'dI_pA': x['dI_pA'], 'disparos_10_200ms': x['reb_10_200ms'],
                    'max_despol_post_100ms_mV': round(x['max_despol_post_100ms_mV'], 2)} for r in E for x in r['barridos'] if x['dI_pA'] < 0],
        'umbral_vs_previo': {'columnas': ['v_previo_mV', 'umbral_mV', 'clase', 'previo_limpio', 'archivo', 'barrido', 't_s'], 'puntos': uvp,
                             'pendiente_todos': pend(uvp), 'pendiente_limpios_grandes': pend([u for u in uvp if u[3] and u[2] == 'grande']),
                             'pendiente_limpios_pequenos': pend([u for u in uvp if u[3] and u[2] == 'pequeno'])},
        'R_neg_pendiente_MOhm': aj_cel[c]['R_neg_pendiente_MOhm'],
    }
# J4 (como reales.py)
ps = []
for r in filas:
    if r['celula'] != 'ABAF-N5': continue
    for x in r['barridos']:
        g = [q for q in x['disparos'] if q['zona'] == 1 and not q['borde'] and q['clase'] == 'grande']
        if len(g) >= 3: ps.append(st.linear_regression(list(range(1, len(g) + 1)), [q['umbral'] for q in g]).slope)
random.seed(20261204)
bs = sorted(st.median(random.choices(ps, k=len(ps))) for _ in range(2000))
J4 = {'celula': 'ABAF-N5 (la que más dispara)', 'n_barridos': len(ps), 'pendiente_mediana_mV_por_disparo': round(st.median(ps), 3),
      'IC95_bootstrap': [round(bs[50], 3), round(bs[1949], 3)]}
J3 = {'regla': 'umbral del primer disparo GRANDE del barrido de menor ΔI > 0 que los da; mediana por archivo y luego por célula',
      'por_celula_mV': {c: round(v, 2) for c, v in j3.items()}, 'mediana_mV': round(st.median(j3.values()), 2),
      'DE_entre_celulas_mV': round(st.stdev(j3.values()), 2), 'n_celulas': len(j3),
      'contaminado': 'qué células dan disparos grandes es inevitable en J3-S (matemático, REPARTO §3.3); la corriente del primer disparo NO va aquí (está sellada)'}

def resumen(k):
    v = [aj_cel[c][k] for c in cels if aj_cel[c][k] is not None]
    return {'n_celulas': len(v), 'mediana': round(float(np.median(v)), 3), 'media': round(float(np.mean(v)), 3),
            'DE_entre_celulas': round(float(np.std(v, ddof=1)), 3), 'min': min(v), 'max': max(v)}
comun = {'fuente': 'ABF en bruto de Salman: descargas/salman-abf/extraido/ABAF/ y descargas/salman-abf-5ht/extraido/*/*/Pre*/ («STEPS Stims»)',
         'guion': 'datos/3b/guiones/extraer_salman.py (v2, regla de disparo del examen)', 'marca': '🟢 medido (registro en bruto)',
         'potencial_union': 'NO COMPROBABLE: sin fuente; mV del archivo tal cual', 'corriente': 'ΔI = orden del DAC (no hay canal de corriente)'}
aj = dict(comun, **{
    'J1_J3_por_celula': aj_cel,   # nombre de clave conservado: lo lee banco/m3b/examen/reales.py (J1). J3 ya no va aquí.
    'entre_celulas': {k: resumen(k) for k in ('Vpre_mV_mediana', 'R_neg_pendiente_MOhm', 'R_neg_menor_MOhm', 'tau1_carga_ms', 'tau2_carga_ms',
                                              'peso_tau1_carga', 'tau_1exp_carga_ms', 'salto_instantaneo_fraccion')},
    'J3_S_umbral_primer_disparo_grande': J3,
    'J4_subida_umbral_por_disparo': J4,
})
comp = dict(comun, **{'SELLADO': 'Bloque S. Los modeladores no leen esto hasta la Fase 3 (M3B-02, M3B-04).', 'por_celula': comp_cel,
                      'J4_pendientes_por_barrido': [round(x, 4) for x in ps]})
json.dump(aj, open(os.path.join(RAIZ, 'ajuste', 'salman_ajuste.json'), 'w'), ensure_ascii=False, indent=1)
json.dump(comp, open(os.path.join(RAIZ, 'comprobacion', 'salman_comprobacion.json'), 'w'), ensure_ascii=False, indent=1)
# ---- comprobación cruzada con la lectura del matemático (mismo detector): mismos disparos, archivo a archivo
mat = json.load(open(os.path.join(RAIZ, 'comprobacion', 'matematico', 'salman_barridos.json')))['celulas']
mio = {(r['archivo'], x['barrido']): [(q['i_umbral'], q['i_pico']) for q in x['disparos']] for r in filas for x in r['barridos']}
suyo = {(f['archivo'], f['barrido']): [(q['i_umbral'], q['i_pico']) for q in f['disparos']] for c in mat.values() for f in c}
dif = [k for k in set(mio) | set(suyo) if mio.get(k) != suyo.get(k)]
print('barridos comparados', len(set(mio) | set(suyo)), 'distintos', len(dif), dif[:5])
print('J3-S', J3['por_celula_mV'], J3['mediana_mV'], J3['DE_entre_celulas_mV']); print('J4', J4)
print('R', resumen('R_neg_pendiente_MOhm')); print('tau1exp', resumen('tau_1exp_carga_ms'))
# ---- figura pasiva (ajuste)
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
fig, ax = plt.subplots(4, 4, figsize=(18, 13))
for k, c in enumerate(cels):
    A = ax.flat[k]; r = next((r for r in filas if r['celula'] == c and r['estandar'] and 'carga' in r['pasivo']), None)
    if r is None: continue
    t = np.arange(5000) / 5.0
    for x in r['barridos']:
        if x['dI_pA'] < 0 and x['g_todo'] == 0: A.plot(t, x['y'], lw=.6)
    q = r['pasivo']['carga']
    A.set_title('%s %s\nR=%s MΩ τ1=%.1f ms τ(1 exp)=%.1f ms' % (c, os.path.basename(r['archivo']), r['pasivo'].get('R_neg_pendiente_MOhm'), q['tau1_ms'], q['tau_1exp_ms']), fontsize=8)
plt.tight_layout(); plt.savefig(os.path.join(RAIZ, 'figuras', 'salman_pasivo_negativos.png'), dpi=70); plt.close()
fig, ax = plt.subplots(4, 4, figsize=(18, 13))
for k, c in enumerate(cels):
    A = ax.flat[k]; E = [r for r in filas if r['celula'] == c and r['estandar']]
    r = max(E, key=lambda r: sum(x['g_esc'] + x['p_esc'] for x in r['barridos']))
    t = np.arange(5000) / 5.0
    for x in r['barridos']:
        A.plot(t[:len(x['y'])], x['y'], lw=.5)
        for q in x['disparos']:
            A.plot(q['i_pico'] / 5.0, q['pico'], 'k.' if q['clase'] == 'grande' else 'b.', ms=3)
            A.plot(q['i_umbral'] / 5.0, q['umbral'], 'r_', ms=5)
    A.set_title('%s %s (grande: negro; pequeño: azul; umbral: rojo)' % (c, os.path.basename(r['archivo'])), fontsize=8)
plt.tight_layout(); plt.savefig(os.path.join(RAIZ, 'comprobacion', 'figuras', 'salman_todos_barridos.png'), dpi=70); plt.close()
