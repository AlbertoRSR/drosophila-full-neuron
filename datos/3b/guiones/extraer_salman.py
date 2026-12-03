"""Extrae de los ABF en bruto de Salman (16 Full: ABAF N2, N4–N8 y 5HT N1–N10, carpetas «Pre»)
los números de AJUSTE (J1, J3, J4) y los de COMPROBACIÓN (bloque S), por separado (DECISIONES M3B-02).
Protocolo «STEPS Stims» (cabecera ABF): barrido de 1 s a 5 kHz, un solo canal ADC (voltaje, mV);
épocas del DAC (orden de corriente, pA): A 0–78 (holding), B 78–328, C 328–2828 (escalón, 0,5 s), D 2828–5000.
ΔI = nivel_C − nivel_B (las épocas son absolutas). NO hay canal de corriente grabado: ΔI es la ORDEN.

REGLAS (fijadas antes de ver resultados de conjunto):
  * Archivos «estándar»: holding −60 pA y época B = −60 pA. Los demás se listan pero no entran en los resúmenes.
  * Disparo: pico con prominencia ≥ 20 mV (scipy.signal.find_peaks), anchura ≤ 10 ms, separación ≥ 2 ms;
    se ignoran ±1 ms alrededor de los bordes de época (saltos del escalón).
  * Umbral de un disparo: desde la muestra de subida más rápida (≤ 5 ms antes del pico) se va hacia atrás
    mientras dV/dt ≥ 10 mV/ms; umbral = V en la primera muestra de ese tramo. Sensibilidad con 5 y 20 mV/ms.
  * Vpre = mediana de V en las muestras 0–320 (antes del escalón).
  * ΔV_ss = mediana de las últimas 100 ms del escalón − Vpre, solo en barridos SIN disparos.
  * R de entrada (J1) = pendiente de ΔV_ss frente a ΔI en los escalones NEGATIVOS (mínimos cuadrados con
    ordenada libre); se da también R del escalón negativo más pequeño y R de los positivos sin disparo.
  * Dos constantes de tiempo (J1): media de los barridos negativos sin disparos de cada archivo, normalizada
    por ΔV_ss; ajuste ΔV(t)/ΔV_ss = 1 − a·e^(−t/τ1) − (1−a)·e^(−t/τ2) desde la 1.ª muestra tras el inicio
    (0,2 ms) hasta el final del escalón; τ1 < τ2. Igual para la descarga (al quitar el escalón).
    Las τ de cada célula son la mediana de sus archivos con SNR ≥ 5 (|ΔV_ss| del mayor escalón negativo /
    DE del voltaje antes del escalón); con SNR < 5 la τ2 no está determinada.
    Se da aparte el «salto instantáneo»: V(0,2 ms) − Vpre, como fracción de ΔV_ss.
  * J3: umbral del primer disparo del barrido de menor ΔI con ≥ 1 disparo (por archivo; mediana por célula).
  * J4: en la célula con más disparos (archivos estándar), pendiente del umbral frente al número de orden del
    disparo dentro de cada barrido con ≥ 3 disparos; mediana entre barridos e IC 95 % por bootstrap.
  * Comprobación — F–I: disparos durante el escalón por ΔI (media entre archivos repetidos).
    Rebote: disparos en los 200 ms tras quitar un escalón negativo, y despolarización máxima (mediana móvil 2 ms)
    en 0–100 ms tras quitarlo, respecto a Vpre. Umbral frente a voltaje previo: para cada disparo, media de V en
    [t−100 ms, t−10 ms]; pendiente por célula (mínimos cuadrados).
Uso: ~/jarvis-hud/fly/atlas/venv/bin/python -I extraer_salman.py
Documentalista, misión 3 bis, 2026-12-04."""
import glob, json, os
import numpy as np
import pyabf
from scipy.signal import find_peaks
from scipy.optimize import least_squares
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
RAIZ = os.path.join(EQ, 'datos', '3b')
P_ON, P_OFF, FS = 328, 2828, 5000.0
rng = np.random.default_rng(20261204)

def celula_de(rel):
    p = rel.split('/')
    return ('ABAF-' + p[-2]) if 'salman-abf/' in rel else ('5HT-' + p[-3].split()[0])

def archivos():
    fs = sorted(glob.glob(os.path.join(EQ, 'descargas/salman-abf/extraido/ABAF/*/*.abf')) +
                glob.glob(os.path.join(EQ, 'descargas/salman-abf-5ht/extraido/*/*/*/*.abf')))
    for f in fs:
        try:
            a = pyabf.ABF(f)
        except Exception:
            continue
        if a.protocol == 'STEPS Stims':
            yield f, a

def disparos(y, umbral_dvdt=10.0):
    dv = np.diff(y) * FS / 1000.0  # mV/ms ; dv[i] = pendiente entre i e i+1
    pk, pr = find_peaks(y, prominence=20, width=(None, 0.010 * FS), distance=int(0.002 * FS))
    res = []
    for p in pk:
        if any(abs(p - e) <= 5 for e in (78, P_ON, P_OFF)):
            continue
        ths = {}
        lim = max(1, p - int(0.005 * FS))
        imx = lim + int(np.argmax(dv[lim:p]))          # muestra de subida más rápida antes del pico
        for k in (5.0, 10.0, 20.0):
            i = imx
            if dv[i] < k:
                ths[k] = None; continue
            while i > lim and dv[i - 1] >= k:
                i -= 1
            ths[k] = float(y[i])
        res.append({'i': int(p), 't_s': p / FS, 'pico_mV': float(y[p]), 'umbral_mV': ths[10.0],
                    'umbral_5': ths[5.0], 'umbral_20': ths[20.0]})
    return res

def ajusta_2exp(t, r):
    def f(q):
        a, l1, l2 = q
        t1, t2 = np.exp(l1), np.exp(l2)
        return 1 - a * np.exp(-t / t1) - (1 - a) * np.exp(-t / t2) - r
    best = None
    for t1 in (0.0005, 0.002, 0.005):
        for t2 in (0.01, 0.03, 0.1):
            s = least_squares(f, [0.3, np.log(t1), np.log(t2)], bounds=([-1, np.log(1e-4), np.log(1e-4)], [2, np.log(2), np.log(2)]))
            if best is None or s.cost < best.cost:
                best = s
    a, l1, l2 = best.x; t1, t2 = np.exp(l1), np.exp(l2)
    if t1 > t2:
        t1, t2, a = t2, t1, 1 - a
    rms = float(np.sqrt(np.mean(best.fun ** 2)))
    # 1 exponencial para comparar
    g = lambda q: 1 - np.exp(-t / np.exp(q[0])) - r
    s1 = least_squares(g, [np.log(0.01)])
    if t2 > 1.9:   # en el tope del ajuste: τ2 no determinada
        return {'tau1_ms': round(t1 * 1000, 3), 'tau2_ms': None, 'peso_tau1': round(float(a), 3), 'nota': 'τ2 en el tope (2 s): no determinada',
                'rms_2exp': round(float(np.sqrt(np.mean(best.fun ** 2))), 4), 'tau_1exp_ms': None, 'rms_1exp': None}
    return {'tau1_ms': round(t1 * 1000, 3), 'tau2_ms': round(t2 * 1000, 2), 'peso_tau1': round(float(a), 3),
            'rms_2exp': round(rms, 4), 'tau_1exp_ms': round(float(np.exp(s1.x[0])) * 1000, 2),
            'rms_1exp': round(float(np.sqrt(np.mean(s1.fun ** 2))), 4)}

filas = []
for f, a in archivos():
    rel = os.path.relpath(f, EQ)
    sw = []
    for s in range(a.sweepCount):
        a.setSweep(s)
        y = a.sweepY.astype(float); lv = a.sweepEpochs.levels
        dI = float(lv[2] - lv[1])
        vpre = float(np.median(y[:320]))
        dsp = disparos(y)
        d_esc = [d for d in dsp if P_ON <= d['i'] < P_OFF]
        d_pre = [d for d in dsp if d['i'] < P_ON]
        d_post = [d for d in dsp if d['i'] >= P_OFF]
        vss = float(np.median(y[P_OFF - 500:P_OFF]))
        yy = np.convolve(y, np.ones(10) / 10, mode='same')
        sw.append({'barrido': s, 'dI_pA': dI, 'holding_pA': float(a.holdingCommand[0]), 'nivel_B_pA': float(lv[1]),
                   'Vpre_mV': vpre, 'dVss_mV': vss - vpre, 'salto_inst_mV': float(y[P_ON + 1] - vpre),
                   'n_pre': len(d_pre), 'n_escalon': len(d_esc), 'n_post_200ms': sum(1 for d in d_post if d['i'] < P_OFF + 1000),
                   'n_post_total': len(d_post),
                   'max_despol_post_100ms_mV': float(yy[P_OFF + 10:P_OFF + 500].max() - vpre),
                   'disparos': dsp, 'y': y})
    estandar = all(abs(x['holding_pA'] + 60) < 1e-6 and abs(x['nivel_B_pA'] + 60) < 1e-6 for x in sw)
    neg = [x for x in sw if x['dI_pA'] < 0 and x['n_escalon'] == 0 and x['n_pre'] == 0 and x['dVss_mV'] < -1.0]
    neg_raros = [x['barrido'] for x in sw if x['dI_pA'] < 0 and x['dVss_mV'] >= -1.0]
    pos = [x for x in sw if x['dI_pA'] > 0 and x['n_escalon'] == 0]
    pas = {'barridos_negativos_sin_respuesta': neg_raros} if neg_raros else {}
    if len(neg) >= 2:
        I = np.array([x['dI_pA'] for x in neg]); V = np.array([x['dVss_mV'] for x in neg])
        b, c = np.polyfit(I, V, 1)
        pas['R_neg_pendiente_MOhm'] = round(b * 1000, 1)
        pas['R_neg_ordenada_mV'] = round(float(c), 2)
    if neg:
        m = max(neg, key=lambda x: x['dI_pA'])
        pas['R_neg_menor_MOhm'] = round(m['dVss_mV'] / m['dI_pA'] * 1000, 1); pas['dI_neg_menor_pA'] = m['dI_pA']
        # cargas: media normalizada de los negativos
        t = np.arange(1, P_OFF - P_ON) / FS
        r = np.mean([(x['y'][P_ON + 1:P_OFF] - x['Vpre_mV']) / x['dVss_mV'] for x in neg], axis=0)
        pas['carga'] = ajusta_2exp(t, r)
        big = min(neg, key=lambda x: x['dI_pA'])
        ruido = float(np.std(big['y'][P_OFF - 500:P_OFF] - np.convolve(big['y'], np.ones(25) / 25, mode='same')[P_OFF - 500:P_OFF]))
        ruido_lento = float(np.std(big['y'][:320]))
        pas['snr_carga'] = round(abs(big['dVss_mV']) / max(ruido_lento, 1e-6), 2)
        pas['dVss_mayor_negativo_mV'] = round(big['dVss_mV'], 2); pas['ruido_DE_pre_mV'] = round(ruido_lento, 3)
        pas['salto_inst_fraccion'] = round(float(np.mean([x['salto_inst_mV'] / x['dVss_mV'] for x in neg])), 3)
        td = np.arange(1, 1500) / FS
        rd = np.mean([(x['y'][P_OFF + 1:P_OFF + 1500] - x['Vpre_mV'] - x['dVss_mV']) / (-x['dVss_mV']) for x in neg], axis=0)
        pas['descarga'] = ajusta_2exp(td, rd)
    if pos:
        I = np.array([x['dI_pA'] for x in pos]); V = np.array([x['dVss_mV'] for x in pos])
        if len(pos) >= 2:
            pas['R_pos_sin_disparo_pendiente_MOhm'] = round(float(np.polyfit(I, V, 1)[0]) * 1000, 1)
        pas['n_pos_sin_disparo'] = len(pos)
    filas.append({'archivo': rel, 'celula': celula_de(rel), 'estandar': estandar, 'barridos': sw, 'pasivo': pas})

# -------- resúmenes por célula --------
def med(v):
    v = [x for x in v if x is not None]
    return round(float(np.median(v)), 3) if v else None

cels = sorted(set(r['celula'] for r in filas))
aj_cel = {}; comp_cel = {}; todos_umbral = {}
for c in cels:
    F = [r for r in filas if r['celula'] == c]
    E = [r for r in F if r['estandar']]
    usar = E if E else []
    p = [r['pasivo'] for r in usar]
    # J3: umbral del primer disparo en el barrido de menor ΔI con disparo
    j3 = []; rheo = []
    for r in usar:
        cand = sorted([x for x in r['barridos'] if x['n_escalon'] > 0], key=lambda x: x['dI_pA'])
        if cand:
            x = cand[0]; d0 = [d for d in x['disparos'] if P_ON <= d['i'] < P_OFF][0]
            j3.append({'archivo': os.path.basename(r['archivo']), 'dI_pA': x['dI_pA'], 'Vpre_mV': round(x['Vpre_mV'], 2),
                       'umbral_mV': round(d0['umbral_mV'], 2) if d0['umbral_mV'] is not None else None,
                       'umbral_5': d0['umbral_5'] and round(d0['umbral_5'], 2), 'umbral_20': d0['umbral_20'] and round(d0['umbral_20'], 2),
                       'latencia_ms': round((d0['i'] - P_ON) / FS * 1000, 1)})
            rheo.append(x['dI_pA'])
    aj_cel[c] = {
        'archivos_estandar': [os.path.basename(r['archivo']) for r in E],
        'archivos_no_estandar': [os.path.basename(r['archivo']) for r in F if not r['estandar']],
        'Vpre_mV_mediana': med([x['Vpre_mV'] for r in usar for x in r['barridos']]),
        'Vpre_mV_por_archivo': [round(float(np.median([x['Vpre_mV'] for x in r['barridos']])), 2) for r in usar],
        'R_neg_pendiente_MOhm': med([q.get('R_neg_pendiente_MOhm') for q in p]),
        'R_neg_pendiente_por_archivo': [q.get('R_neg_pendiente_MOhm') for q in p],
        'R_neg_menor_MOhm': med([q.get('R_neg_menor_MOhm') for q in p]),
        'R_pos_sin_disparo_MOhm': med([q.get('R_pos_sin_disparo_pendiente_MOhm') for q in p]),
        'n_archivos_snr_ge_5': sum(1 for q in p if q.get('snr_carga', 0) >= 5),
        'tau1_carga_ms': med([q['carga']['tau1_ms'] for q in p if 'carga' in q and q['snr_carga'] >= 5]),
        'tau2_carga_ms': med([q['carga']['tau2_ms'] for q in p if 'carga' in q and q['snr_carga'] >= 5]),
        'peso_tau1_carga': med([q['carga']['peso_tau1'] for q in p if 'carga' in q and q['snr_carga'] >= 5]),
        'tau_1exp_carga_ms': med([q['carga'].get('tau_1exp_ms') for q in p if 'carga' in q and q['snr_carga'] >= 5]),
        'tau1_descarga_ms': med([q['descarga']['tau1_ms'] for q in p if 'descarga' in q and q['snr_carga'] >= 5]),
        'tau2_descarga_ms': med([q['descarga']['tau2_ms'] for q in p if 'descarga' in q and q['snr_carga'] >= 5]),
        'tau_por_archivo': [[q['carga']['tau1_ms'], q['carga']['tau2_ms'], q['carga']['peso_tau1'], q['snr_carga']] for q in p if 'carga' in q],
        'salto_instantaneo_fraccion': med([q.get('salto_inst_fraccion') for q in p]),
        'J3_umbral_primer_disparo_mV': med([q['umbral_mV'] for q in j3]),
        'J3_detalle': j3,
        'n_disparos_total_estandar': sum(x['n_escalon'] for r in usar for x in r['barridos']),
    }
    # comprobación
    fi = {}
    for r in usar:
        for x in r['barridos']:
            fi.setdefault(x['dI_pA'], []).append(x['n_escalon'])
    reb = [{'archivo': os.path.basename(r['archivo']), 'dI_pA': x['dI_pA'], 'n_post_200ms': x['n_post_200ms'],
            'max_despol_post_100ms_mV': round(x['max_despol_post_100ms_mV'], 2)}
           for r in usar for x in r['barridos'] if x['dI_pA'] < 0]
    uvp = []
    for r in usar:
        for x in r['barridos']:
            for d in x['disparos']:
                i = d['i']
                if i - int(0.1 * FS) >= 0 and d['umbral_mV'] is not None:
                    uvp.append((float(np.mean(x['y'][i - int(0.1 * FS):i - int(0.01 * FS)])), d['umbral_mV'],
                                os.path.basename(r['archivo']), x['barrido'], round(d['t_s'], 4)))
    pend = None
    if len(uvp) >= 3 and np.ptp([u[0] for u in uvp]) > 0:
        pend = round(float(np.polyfit([u[0] for u in uvp], [u[1] for u in uvp], 1)[0]), 3)
    comp_cel[c] = {
        'FI_media_por_dI': {str(int(k)): round(float(np.mean(v)), 2) for k, v in sorted(fi.items())},
        'FI_repeticiones': {str(int(k)): v for k, v in sorted(fi.items())},
        'n_disparos_total': sum(sum(v) for v in fi.values()),
        'reobase_menor_dI_con_disparo_pA': (min(rheo) if rheo else None),
        'disparos_fuera_del_escalon': {'antes': sum(x['n_pre'] for r in usar for x in r['barridos']),
                                       'despues': sum(x['n_post_total'] for r in usar for x in r['barridos'])},
        'rebote': reb,
        'umbral_vs_previo_pendiente': pend, 'umbral_vs_previo_n': len(uvp),
        'umbral_vs_previo_puntos': [[round(u[0], 2), round(u[1], 2), u[2], u[3], u[4]] for u in uvp],
        'R_neg_pendiente_MOhm': aj_cel[c]['R_neg_pendiente_MOhm'],
    }
# J4: célula con más disparos
top = max(cels, key=lambda c: aj_cel[c]['n_disparos_total_estandar'])
pend = []; det = []
for r in filas:
    if r['celula'] != top or not r['estandar']:
        continue
    for x in r['barridos']:
        th = [d['umbral_mV'] for d in x['disparos'] if P_ON <= d['i'] < P_OFF and d['umbral_mV'] is not None]
        if len(th) >= 3:
            b = float(np.polyfit(np.arange(len(th)), th, 1)[0]); pend.append(b)
            det.append({'archivo': os.path.basename(r['archivo']), 'barrido': x['barrido'], 'dI_pA': x['dI_pA'],
                        'umbrales_mV': [round(v, 2) for v in th], 'pendiente_mV_por_disparo': round(b, 3),
                        'segundo_menos_primero_mV': round(th[1] - th[0], 2)})
bs = [float(np.median(rng.choice(pend, len(pend)))) for _ in range(2000)] if pend else []
J4 = {'celula': top, 'n_barridos': len(pend), 'pendiente_mediana_mV_por_disparo': round(float(np.median(pend)), 3) if pend else None,
      'IC95_bootstrap': [round(float(np.percentile(bs, 2.5)), 3), round(float(np.percentile(bs, 97.5)), 3)] if bs else None,
      'segundo_menos_primero_mediana_mV': round(float(np.median([d['segundo_menos_primero_mV'] for d in det])), 2) if det else None,
      'detalle': det}

def resumen_entre(campo):
    v = [aj_cel[c][campo] for c in cels if aj_cel[c][campo] is not None]
    return {'n_celulas': len(v), 'mediana': round(float(np.median(v)), 3), 'media': round(float(np.mean(v)), 3),
            'DE_entre_celulas': round(float(np.std(v, ddof=1)), 3) if len(v) > 1 else None, 'min': min(v), 'max': max(v)}

comun = {'fuente': 'ABF en bruto de Salman: descargas/salman-abf/extraido/ABAF/ y descargas/salman-abf-5ht/extraido/*/*/Pre*/ (protocolo «STEPS Stims»)',
         'guion': 'datos/3b/guiones/extraer_salman.py', 'marca': '🟢 medido (registro en bruto)',
         'potencial_union': 'NO COMPROBABLE: sin fuente sobre soluciones ni corrección; los mV son los del archivo tal cual',
         'corriente': 'ΔI = orden del DAC (no hay canal de corriente grabado)'}
aj = dict(comun, **{
    'J1_J3_por_celula': aj_cel,
    'entre_celulas': {k: resumen_entre(k) for k in ('Vpre_mV_mediana', 'R_neg_pendiente_MOhm', 'R_neg_menor_MOhm', 'tau1_carga_ms',
                                                    'tau2_carga_ms', 'peso_tau1_carga', 'tau_1exp_carga_ms', 'salto_instantaneo_fraccion',
                                                    'J3_umbral_primer_disparo_mV')},
    'J4_subida_umbral_por_disparo': J4,
    'pasivo_por_archivo': [{'archivo': r['archivo'], 'celula': r['celula'], 'estandar': r['estandar'], **r['pasivo']} for r in filas],
})
comp = dict(comun, **{'SELLADO': 'Bloque S. Los modeladores no leen esto hasta la Fase 3 (M3B-02).', 'por_celula': comp_cel})
json.dump(aj, open(os.path.join(RAIZ, 'ajuste', 'salman_ajuste.json'), 'w'), ensure_ascii=False, indent=1)
json.dump(comp, open(os.path.join(RAIZ, 'comprobacion', 'salman_comprobacion.json'), 'w'), ensure_ascii=False, indent=1)

# -------- figuras --------
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
n = len(cels); fig, ax = plt.subplots((n + 3) // 4, 4, figsize=(18, 3.2 * ((n + 3) // 4)))
for k, c in enumerate(cels):
    A = ax.flat[k]
    r = next((r for r in filas if r['celula'] == c and r['estandar'] and 'carga' in r['pasivo']), None)
    if r is None:
        A.set_title(c + ' (sin archivo estándar)'); continue
    t = np.arange(len(r['barridos'][0]['y'])) / FS
    for x in r['barridos']:
        if x['dI_pA'] < 0 and x['n_escalon'] == 0:
            A.plot(t * 1000, x['y'], lw=.6)
    q = r['pasivo']['carga']
    A.set_title('%s %s\nR=%.0f MΩ τ1=%.1f τ2=%.1f ms' % (c, os.path.basename(r['archivo']), r['pasivo'].get('R_neg_pendiente_MOhm', np.nan), q['tau1_ms'], q['tau2_ms']), fontsize=8)
    A.set_xlabel('ms'); A.set_ylabel('mV')
plt.tight_layout(); plt.savefig(os.path.join(RAIZ, 'figuras', 'salman_pasivo_negativos.png'), dpi=70); plt.close()
fig, ax = plt.subplots((n + 3) // 4, 4, figsize=(18, 3.2 * ((n + 3) // 4)))
for k, c in enumerate(cels):
    A = ax.flat[k]
    r = max((r for r in filas if r['celula'] == c and r['estandar']), key=lambda r: sum(x['n_escalon'] for x in r['barridos']), default=None)
    if r is None:
        continue
    t = np.arange(len(r['barridos'][0]['y'])) / FS
    for x in r['barridos']:
        A.plot(t * 1000, x['y'], lw=.5)
        for d in x['disparos']:
            A.plot(d['t_s'] * 1000, d['pico_mV'], 'k.', ms=3)
            if d['umbral_mV'] is not None:
                A.plot(d['t_s'] * 1000, d['umbral_mV'], 'r_', ms=5)
    A.set_title('%s %s (disparos: punto; umbral: raya roja)' % (c, os.path.basename(r['archivo'])), fontsize=8)
plt.tight_layout(); plt.savefig(os.path.join(RAIZ, 'comprobacion', 'figuras', 'salman_todos_barridos.png'), dpi=70); plt.close()
print(json.dumps(aj['entre_celulas'], ensure_ascii=False, indent=0)); print('J4', {k: J4[k] for k in J4 if k != 'detalle'})
for c in cels:
    q = aj_cel[c]; print(c, len(q['archivos_estandar']), q['Vpre_mV_mediana'], q['R_neg_pendiente_MOhm'], q['R_neg_menor_MOhm'], q['tau1_carga_ms'], q['tau2_carga_ms'], q['peso_tau1_carga'], q['salto_instantaneo_fraccion'], q['J3_umbral_primer_disparo_mV'], q['n_disparos_total_estandar'])
