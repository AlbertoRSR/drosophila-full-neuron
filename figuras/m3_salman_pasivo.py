#!/usr/bin/env python3
"""Misión 3 · Fase 0 · Salman pasivo (investigador, 28/11/2026).

Para cada Full de Salman 2026 (7 de la hoja + 9 de ampliación), con los escalones
pequeños SIN disparos de todos los archivos «STEPS Stims» de 10 barridos:
  - subida (inicio del escalón) y bajada (fin del escalón): ajuste de UNA y de DOS
    exponenciales por mínimos cuadrados no lineales (scipy), con su error típico;
  - comparación 1 frente a 2 exponenciales (AIC y prueba F);
  - R de entrada (estado estacionario y suma de amplitudes);
  - V base (sin corregir; corregida −13 mV de potencial de unión ⚪);
  - ajuste de la traza MEDIA de cada célula (ΔV/ΔI, en MΩ) con 1 y 2 exponenciales;
  - estimación del potencial de inversión de la conductancia que baja la R:
    V_base = E_x + R·(g0·(E0 − E_x) + I_mant) → la ordenada en R → 0 es E_x.

Uso (ligero; de un .abf en uno):
  systemd-run --user --wait --pipe -q -p MemoryMax=600M -p Nice=19 \
    timeout 1500 ~/jarvis-hud/fly/atlas/venv/bin/python -I figuras/m3_salman_pasivo.py <dir_equipo>

Escribe banco/salman_pasivo.json. Los .abf son datos descargados: solo se leen.
"""
import glob
import json
import os
import sys

import numpy as np
import pyabf
from scipy.optimize import least_squares

EQ = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
sys.path.insert(0, os.path.join(EQ, 'figuras'))
import salman_abf_leer as L  # noqa: E402  (código propio del equipo, misión 2)

LJP_mV = -13.0           # ⚪ potencial de unión de esta solución (full_membrana/salman_metodos.md §2.1)
NEG = (-150.0, -20.0)    # escalones negativos pequeños (ΔI)
POS = (20.0, 100.0)      # positivos pequeños, solo si no hay disparos (sensibilidad: rectificación)
SALTO_MS = 0.4           # se saltan 2 muestras (filtro de 1 kHz)
VENT_ON_MS = 450.0       # subida: 0,4–450 ms del escalón de 500 ms
VENT_ON_CORTA_MS = 200.0  # sensibilidad (ventana de P2-4)
VENT_OFF_MS = 400.0      # bajada: 0,4–400 ms tras el fin del escalón (el barrido dura 1 s)
BOOT = 20               # remuestreos de la traza media (error de la traza media)


def r(x, n=3):
    return L.r(x, n)


def f1(p, t):
    a, b, tau = p
    return a + b * np.exp(-t / tau)


def f2(p, t):
    a, b1, t1, b2, t2 = p
    return a + b1 * np.exp(-t / t1) + b2 * np.exp(-t / t2)


def _err(res):
    """Error típico de los parámetros desde el jacobiano (ruido blanco supuesto: subestima
    porque el filtro de 1 kHz correlaciona muestras vecinas; el error honesto es la DE
    entre escalones)."""
    J = res.jac
    dof = max(len(res.fun) - len(res.x), 1)
    s2 = float(res.fun @ res.fun) / dof
    try:
        cov = np.linalg.inv(J.T @ J) * s2
        return np.sqrt(np.clip(np.diag(cov), 0, None))
    except np.linalg.LinAlgError:
        return np.full(len(res.x), np.nan)


def ajustar(t, y):
    """Devuelve el ajuste de 1 y de 2 exponenciales (refinado no lineal desde la rejilla)."""
    td, yd = t[::5], y[::5]  # rejilla sobre la señal diezmada a 1 kHz (= filtro); refinado con todo
    tau0, c, e1g, _, _ = L.ajuste_1exp(td, yd)
    p1 = least_squares(lambda p: f1(p, t) - y, [c[0], c[1], tau0],
                       bounds=([-np.inf, -np.inf, 0.05], [np.inf, np.inf, 5000]))
    ta, tb, c2, _ = L.ajuste_2exp(td, yd)
    p2 = least_squares(lambda p: f2(p, t) - y, [c2[0], c2[1], ta, c2[2], tb],
                       bounds=([-np.inf, -np.inf, 0.05, -np.inf, 0.05], [np.inf, np.inf, 5000, np.inf, 5000]))
    x2 = p2.x.copy()
    if x2[2] > x2[4]:  # ordena: rápida primero
        x2 = np.array([x2[0], x2[3], x2[4], x2[1], x2[2]])
        e2 = _err(p2)[[0, 3, 4, 1, 2]]
    else:
        e2 = _err(p2)
    n = len(y)
    sse1, sse2 = float(p1.fun @ p1.fun), float(p2.fun @ p2.fun)
    sst = float(((y - y.mean()) ** 2).sum())
    aic1 = n * np.log(sse1 / n) + 2 * 3
    aic2 = n * np.log(sse2 / n) + 2 * 5
    F = ((sse1 - sse2) / 2) / (sse2 / (n - 5)) if sse2 > 0 else None
    e1 = _err(p1)
    amp = abs(x2[1]) + abs(x2[3])
    return {
        'una': {'Vinf_mV': r(p1.x[0], 3), 'amp_mV': r(p1.x[1], 3), 'tau_ms': r(p1.x[2], 3),
                'tau_et_ms': r(e1[2], 3), 'R2': r(1 - sse1 / sst, 4) if sst > 0 else None},
        'dos': {'Vinf_mV': r(x2[0], 3), 'amp_rapida_mV': r(x2[1], 3), 'tau_rapida_ms': r(x2[2], 3),
                'tau_rapida_et_ms': r(e2[2], 3), 'amp_lenta_mV': r(x2[3], 3), 'tau_lenta_ms': r(x2[4], 3),
                'tau_lenta_et_ms': r(e2[4], 3),
                'frac_rapida': r(abs(x2[1]) / amp, 3) if amp > 0 else None,
                'misma_senal': bool(np.sign(x2[1]) == np.sign(x2[3])),
                'R2': r(1 - sse2 / sst, 4) if sst > 0 else None,
                'tau_en_borde': bool(x2[2] < 0.1 or x2[4] > 4000)},
        'dAIC_1menos2': r(aic1 - aic2, 1), 'F': r(F, 1), 'mejora_sse': r(1 - sse2 / sse1, 4) if sse1 > 0 else None,
    }


def barridos_pasivos(ruta):
    a = pyabf.ABF(ruta)
    if a.sweepCount != 10:
        return None
    fs = a.sampleRate
    ms = fs / 1000.0
    out = []
    t_def = (None, None)
    crudos = []
    for s in range(a.sweepCount):
        res, v, c, _ = L.leer_barrido(a, s)
        if res['_i0'] is not None:
            t_def = (res['_i0'], res['_i1'])
        crudos.append((res, v))
    for res, v in crudos:
        i0 = res['_i0'] if res['_i0'] is not None else t_def[0]
        i1 = res['_i1'] if res['_i1'] is not None else t_def[1]
        dI = res['dI_pA']
        if i0 is None or i1 is None or dI == 0 or (i1 - i0) < int(450 * ms):
            continue  # escalón ausente o más corto que la ventana de ajuste (450 ms)
        neg = NEG[0] <= dI <= NEG[1]
        pos = POS[0] <= dI <= POS[1]
        if not (neg or pos):
            continue
        sp = L.disparos_forma(v, fs, 1, len(v) - 1)
        if sp:  # cualquier disparo en el barrido lo excluye (también antes o después)
            continue
        vb = res['V_base_mV']
        n100 = int(100 * ms)
        vss = float(v[i1 - n100:i1].mean())
        if not np.isfinite(vss) or len(v) < i1 + int(VENT_OFF_MS * ms):
            continue
        vfin = float(v[-int(50 * ms):].mean())
        b = {'archivo': os.path.relpath(ruta, EQ), 'barrido': res['barrido'], 'fecha': str(a.abfDateTime),
             'I_mant_cabecera_pA': float(a.holdingCommand[0]), 'I_mant_protocolo_pA': res['I_mantenimiento_pA'],
             'dI_pA': dI, 'V_base_mV': vb, 'V_base_sd_mV': res['V_base_sd_mV'],
             'V_estacionario_mV': r(vss, 3), 'R_MOhm': r((vss - vb) / dI * 1000.0, 2),
             'V_final_barrido_mV': r(vfin, 3)}
        k0 = i0 + int(SALTO_MS * ms)
        for nom, w in ((('subida', VENT_ON_MS), ('subida_200ms', VENT_ON_CORTA_MS)) if neg else (('subida', VENT_ON_MS),)):
            k1 = i0 + int(w * ms)
            t = (np.arange(k0, k1) - i0) / ms
            b[nom] = ajustar(t, v[k0:k1])
        j0 = i1 + int(SALTO_MS * ms)
        j1 = min(i1 + int(VENT_OFF_MS * ms), len(v))
        t = (np.arange(j0, j1) - i1) / ms
        if neg:
            b['bajada'] = ajustar(t, v[j0:j1])
            b['bajada']['ventana_ms'] = r((j1 - i1) / ms, 1)
        out.append((b, ((v[i0 - int(60 * ms):j1] - vb) / dI * 1000.0)))  # traza en MΩ, desde 60 ms antes
    return out, int(60 * ms), int((i1 - i0)), ms


def estad(x):
    x = np.array([y for y in x if y is not None and np.isfinite(y)], float)
    if len(x) == 0:
        return None
    return {'n': int(len(x)), 'media': r(x.mean(), 3), 'de': r(x.std(ddof=1), 3) if len(x) > 1 else None,
            'mediana': r(np.median(x), 3), 'p10': r(np.percentile(x, 10), 3), 'p90': r(np.percentile(x, 90), 3)}


def resumen(bs, clave):
    sel = [b[clave] for b in bs]
    d = {
        'tau_una_ms': estad([s['una']['tau_ms'] for s in sel]),
        'R2_una': estad([s['una']['R2'] for s in sel]),
        'tau_rapida_ms': estad([s['dos']['tau_rapida_ms'] for s in sel if not s['dos']['tau_en_borde']]),
        'tau_lenta_ms': estad([s['dos']['tau_lenta_ms'] for s in sel if not s['dos']['tau_en_borde']]),
        'frac_rapida': estad([s['dos']['frac_rapida'] for s in sel if not s['dos']['tau_en_borde']]),
        'R2_dos': estad([s['dos']['R2'] for s in sel]),
        'dAIC_1menos2': estad([s['dAIC_1menos2'] for s in sel]),
        'frac_escalones_dAIC_mayor_10': r(np.mean([(s['dAIC_1menos2'] or 0) > 10 for s in sel]), 3),
        'frac_misma_senal': r(np.mean([s['dos']['misma_senal'] for s in sel]), 3),
        'n_en_borde': int(sum(s['dos']['tau_en_borde'] for s in sel)),
    }
    return d


def inversion(bs):
    """V_base frente a R (cada escalón negativo): recta; E_x = ordenada en R = 0."""
    R = np.array([b['R_MOhm'] for b in bs], float)
    V = np.array([b['V_base_mV'] for b in bs], float)
    if len(R) < 4 or R.std() == 0:
        return None
    A = np.column_stack([np.ones_like(R), R])
    c, *_ = np.linalg.lstsq(A, V, rcond=None)
    e = V - A @ c
    s2 = float(e @ e) / max(len(R) - 2, 1)
    cov = np.linalg.inv(A.T @ A) * s2
    rr = float(np.corrcoef(R, V)[0, 1])
    return {'n': int(len(R)), 'pendiente_mV_por_MOhm': r(c[1], 4), 'Ex_ordenada_mV': r(c[0], 2),
            'Ex_et_mV': r(np.sqrt(cov[0, 0]), 2), 'r': r(rr, 3), 'R_rango': [r(R.min(), 1), r(R.max(), 1)]}


def main():
    celulas = []
    cache = os.environ.get('SALMAN_PASIVO_CACHE')  # carpeta temporal: una célula ya hecha no se repite
    for cid, carpeta, pest, conj in L.CELULAS:
        if cache and os.path.exists(os.path.join(cache, cid + '.json')):
            celulas.append(json.load(open(os.path.join(cache, cid + '.json'))))
            print(cid, 'cache', file=sys.stderr, flush=True)
            continue
        archivos = sorted(glob.glob(os.path.join(carpeta, '*.abf')))
        steps = [f for f in archivos if pyabf.ABF(f, loadData=False).protocol == 'STEPS Stims']
        bs, trazas_neg = [], []
        pre = ancho = None
        for f in steps:
            o = barridos_pasivos(f)
            if o is None:
                continue
            lst, pre, ancho, ms = o
            for b, tr in lst:
                bs.append(b)
                if b['dI_pA'] < 0:
                    trazas_neg.append((tr, pre, ancho, ms))
        neg = [b for b in bs if b['dI_pA'] < 0]
        posi = [b for b in bs if b['dI_pA'] > 0]
        ent = {'id': cid, 'conjunto': conj, 'pestana_hoja': pest, 'n_archivos_steps': len(steps),
               'n_neg': len(neg), 'n_pos': len(posi)}
        if neg:
            vb = [b['V_base_mV'] for b in neg]
            ent['V_base_mV'] = estad(vb)
            ent['V_base_corregida_LJP_mV'] = {'media': r(np.mean(vb) + LJP_mV, 2), 'nota': 'V_base − 13 mV ⚪'}
            ent['I_mant_cabecera_pA'] = sorted({b['I_mant_cabecera_pA'] for b in neg})
            ent['I_mant_protocolo_pA'] = sorted({b['I_mant_protocolo_pA'] for b in neg})
            ent['R_MOhm'] = estad([b['R_MOhm'] for b in neg])
            Rm = np.mean([b['R_MOhm'] for b in neg])
            ent['reposo_a_0pA_si_llegaban_mV'] = r(np.mean(vb) + LJP_mV - ent['I_mant_protocolo_pA'][0] * Rm / 1000.0, 2)
            ent['subida'] = resumen(neg, 'subida')
            ent['subida_200ms'] = resumen(neg, 'subida_200ms')
            ent['bajada'] = resumen(neg, 'bajada')
            ent['inversion_Vbase_frente_R'] = inversion(neg)
            # traza media ΔV/ΔI (MΩ) de los escalones negativos, ajustada en su subida y su bajada
            # solo los barridos con la geometría más común (mismo muestreo, inicio y duración)
            from collections import Counter
            geo = Counter((p_, a_, m_) for _, p_, a_, m_ in trazas_neg).most_common(1)[0][0]
            pre, ancho, ms = geo
            sel = [x for x, p_, a_, m_ in trazas_neg if (p_, a_, m_) == geo]
            m = min(len(x) for x in sel)
            T = np.mean([x[:m] for x in sel], axis=0)
            ent['traza_media_n_descartados_geometria'] = len(trazas_neg) - len(sel)
            k0 = pre + int(SALTO_MS * ms)
            k1 = pre + int(VENT_ON_MS * ms)
            t = (np.arange(k0, k1) - pre) / ms
            ent['traza_media_subida'] = ajustar(t, T[k0:k1])
            j0 = pre + ancho + int(SALTO_MS * ms)
            j1 = min(pre + ancho + int(VENT_OFF_MS * ms), m)
            t = (np.arange(j0, j1) - pre - ancho) / ms
            ent['traza_media_bajada'] = ajustar(t, T[j0:j1])
            ent['traza_media_R_estacionaria_MOhm'] = r(T[pre + ancho - int(100 * ms):pre + ancho].mean(), 2)
            ent['traza_media_n'] = len(sel)
            k1c = pre + int(VENT_ON_CORTA_MS * ms)
            tc = (np.arange(k0, k1c) - pre) / ms
            ent['traza_media_subida_200ms'] = ajustar(tc, T[k0:k1c])
            # error de la traza media: bootstrap de los escalones (B fijo, semilla fija), solo las 7 de la hoja
            if conj == 'hoja7' and len(sel) >= 4:
                rng = np.random.default_rng(20261128)
                S = np.array([x[:m] for x in sel])
                ton, toff = (np.arange(k0, k1) - pre) / ms, t
                acc = {'sub_tau_una': [], 'sub_tau_rap': [], 'sub_tau_len': [], 'sub_frac': [], 'baj_tau_rap': [],
                       'baj_tau_len': [], 'baj_frac': [], 'R': []}
                for _ in range(BOOT):
                    Tb = S[rng.integers(0, len(S), len(S))].mean(0)
                    a1 = ajustar(ton, Tb[k0:k1])
                    a2 = ajustar(toff, Tb[j0:j1])
                    acc['sub_tau_una'].append(a1['una']['tau_ms'])
                    acc['sub_tau_rap'].append(a1['dos']['tau_rapida_ms'])
                    acc['sub_tau_len'].append(a1['dos']['tau_lenta_ms'])
                    acc['sub_frac'].append(a1['dos']['frac_rapida'])
                    acc['baj_tau_rap'].append(a2['dos']['tau_rapida_ms'])
                    acc['baj_tau_len'].append(a2['dos']['tau_lenta_ms'])
                    acc['baj_frac'].append(a2['dos']['frac_rapida'])
                    acc['R'].append(float(Tb[pre + ancho - int(100 * ms):pre + ancho].mean()))
                ent['traza_media_bootstrap'] = {'B': BOOT, 'semilla': 20261128,
                                                **{k: estad(v) for k, v in acc.items()}}
            # traza media diezmada a 1 kHz para dibujos (MΩ; t en ms desde el inicio del escalón)
            ent['traza_media_1kHz'] = {'t0_ms': -60.0, 'dt_ms': 1.0,
                                       'MOhm': [r(x, 2) for x in T[::int(ms)]]}
        if posi:
            ent['R_pos_MOhm'] = estad([b['R_MOhm'] for b in posi])
            ent['subida_pos'] = resumen(posi, 'subida')
        ent['barridos'] = bs
        celulas.append(ent)
        if cache:
            os.makedirs(cache, exist_ok=True)
            json.dump(ent, open(os.path.join(cache, cid + '.json'), 'w'), ensure_ascii=False)
        print(cid, len(neg), len(posi), file=sys.stderr, flush=True)
    hoja = [c for c in celulas if c['conjunto'] == 'hoja7' and c['n_neg']]

    def col(f):
        return estad([f(c) for c in hoja])
    entre = {
        'V_base_mV': col(lambda c: c['V_base_mV']['media']),
        'R_MOhm': col(lambda c: c['R_MOhm']['media']),
        'tau_una_ms': col(lambda c: c['subida']['tau_una_ms']['media']),
        'tau_rapida_ms': col(lambda c: c['subida']['tau_rapida_ms']['media']),
        'tau_lenta_ms': col(lambda c: c['subida']['tau_lenta_ms']['media']),
        'frac_rapida': col(lambda c: c['subida']['frac_rapida']['media']),
        'bajada_tau_rapida_ms': col(lambda c: c['bajada']['tau_rapida_ms']['media']),
        'bajada_tau_lenta_ms': col(lambda c: c['bajada']['tau_lenta_ms']['media']),
        'traza_media_tau_rapida_ms': col(lambda c: c['traza_media_subida']['dos']['tau_rapida_ms']),
        'traza_media_tau_lenta_ms': col(lambda c: c['traza_media_subida']['dos']['tau_lenta_ms']),
        'traza_media_frac_rapida': col(lambda c: c['traza_media_subida']['dos']['frac_rapida']),
    }
    # inversión entre células (7 puntos: media de cada una)
    Rc = np.array([c['R_MOhm']['media'] for c in hoja])
    Vc = np.array([c['V_base_mV']['media'] for c in hoja])
    A = np.column_stack([np.ones_like(Rc), Rc])
    cc, *_ = np.linalg.lstsq(A, Vc, rcond=None)
    e = Vc - A @ cc
    cov = np.linalg.inv(A.T @ A) * float(e @ e) / (len(Rc) - 2)
    entre['inversion_entre_celulas'] = {'Ex_ordenada_mV': r(cc[0], 2), 'Ex_et_mV': r(np.sqrt(cov[0, 0]), 2),
                                        'pendiente_mV_por_MOhm': r(cc[1], 4), 'r': r(np.corrcoef(Rc, Vc)[0, 1], 3)}
    out = {
        'que': 'Salman 2026, 16 Full (7 de la hoja + 9): pasivo con escalones pequeños sin disparos; 1 y 2 exponenciales en subida y bajada, R, V base, inversión de la conductancia que baja la R',
        'marca': '🟢 medido por el investigador en los .abf de OSF (componentes Figure 3a y Figure 4d); LJP −13 mV ⚪',
        'codigo': 'figuras/m3_salman_pasivo.py (usa figuras/salman_abf_leer.py)',
        'criterios': {
            'escalones': f'ΔI en [{NEG[0]}, {NEG[1]}] pA (negativos) y [{POS[0]}, {POS[1]}] pA (positivos, sensibilidad), sin ningún disparo en el barrido; archivos STEPS Stims de 10 barridos',
            'subida': f'{SALTO_MS}–{VENT_ON_MS} ms tras el inicio (sensibilidad {VENT_ON_CORTA_MS} ms)',
            'bajada': f'{SALTO_MS}–{VENT_OFF_MS} ms tras el fin del escalón',
            'ajuste': 'least_squares (scipy) sobre la señal completa (5 kHz) desde la rejilla, buscada sobre la señal diezmada a 1 kHz, de salman_abf_leer.py; error típico por jacobiano (subestima: el filtro de 1 kHz correlaciona muestras); el error honesto es la DE entre escalones',
            'comparacion': 'ΔAIC = AIC(1) − AIC(2) (> 10: dos exponenciales claramente mejor) y F',
            'R': '(media de los últimos 100 ms del escalón − V base)/ΔI',
            'V_base': 'media de 5–65 ms del barrido; sin corregir; corregida = −13 mV ⚪',
            'inversion': 'V_base = E_x + R·(g0·(E0 − E_x) + I_mant): E_x = ordenada en R = 0 (supone que lo que cambia R entre escalones es una sola conductancia con E_x fijo)',
            'traza_media': 'media de ΔV/ΔI (MΩ) de todos los escalones negativos válidos de la célula',
        },
        'celulas': celulas,
        'entre_celulas_7_hoja': entre,
    }
    with open(os.path.join(EQ, 'banco/salman_pasivo.json'), 'w') as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
