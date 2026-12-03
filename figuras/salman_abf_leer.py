#!/usr/bin/env python3
"""Lector de los registros en bruto de Salman 2026 (Full = lLN2F_b, «ABAF»).

Uso (siempre con -I y con límite de memoria):
  systemd-run --user --wait --pipe -q -p MemoryMax=600M -p Nice=19 \
    ~/jarvis-hud/fly/atlas/venv/bin/python -I figuras/salman_abf_leer.py <dir_equipo>

Lee SOLO los .abf del protocolo «STEPS Stims» (escalones de corriente) de cada
Full, de uno en uno, y aplica los criterios de PLAN-2 §P2-4. Escribe
banco/salman_7full.json. Los .abf son datos descargados: solo se leen.

Investigador, misión 2, tanda 0 (26/11/2026).
"""
import glob
import json
import os
import sys

import numpy as np
import openpyxl
import pyabf

EQ = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
D23 = os.path.join(EQ, 'descargas/salman-abf/extraido/ABAF')
D24 = os.path.join(EQ, 'descargas/salman-abf-5ht/extraido/ILN2fs ABAFS 5HT')
XLSX = os.path.expanduser('~/proyectos/mosca-lecturas/full_membrana/descargas/salman2/osf/cc_analysis.xlsx')

# Las 7 Full de la hoja pública (cc_analysis.xlsx) y su carpeta de .abf.
CELULAS = [
    # id, carpeta, pestaña de la hoja (None = no está en la hoja), conjunto
    ('2023-N4', os.path.join(D23, 'N4'), 'ABAF N4 Cell1', 'hoja7'),
    ('2023-N5', os.path.join(D23, 'N5'), 'ABAF N5 Cell 1', 'hoja7'),
    ('2023-N6', os.path.join(D23, 'N6'), 'ABAF N6 Cells 1', 'hoja7'),
    ('2023-N7', os.path.join(D23, 'N7'), 'ABAF N7 Cell 1', 'hoja7'),
    ('2023-N8', os.path.join(D23, 'N8'), 'ABAF N8 Cell 1', 'hoja7'),
    ('2023-N9', os.path.join(D24, 'N9 Plus 5HT/Pre 5HT'), 'ABAF N9 Pre 5HT', 'hoja7'),
    ('2023-n10', os.path.join(D24, 'N10 Plus 5HT/Pre 5HT'), 'ABAF n10 Pre 5HT', 'hoja7'),
    # Full con escalones antes de fármaco que NO están en la hoja (ampliación).
    ('2023-N2', os.path.join(D23, 'N2'), None, 'extra'),
    ('2024-N1', os.path.join(D24, 'N1/Pre 5HT'), None, 'extra'),
    ('2024-N2', os.path.join(D24, 'N2/Pre 5hT'), None, 'extra'),
    ('2024-N3', os.path.join(D24, 'N3/Pre'), None, 'extra'),
    ('2024-N4', os.path.join(D24, 'N4/Pre'), None, 'extra'),
    ('2024-N5', os.path.join(D24, 'N5/Pre'), None, 'extra'),
    ('2024-N6', os.path.join(D24, 'N6/Pre'), None, 'extra'),
    ('2024-N7', os.path.join(D24, 'N7/Pre'), None, 'extra'),
    ('2024-N8', os.path.join(D24, 'N8/Pre'), None, 'extra'),
]

# Criterios PLAN-2 §P2-4
DVDT_UMBRAL = 10.0      # V/s (= mV/ms)
DVDT_SENS = 20.0        # V/s, sensibilidad
DVDT_BAJO = 5.0         # V/s, sensibilidad del RECUENTO (disparos lentos sobre meseta; aviso del lector, N8)
PICO_MIN = 5.0          # mV por encima del umbral
VENT_PICO_MS = 3.0      # busca el pico en los 3 ms siguientes al cruce
TAU_VENT_MS = 200.0     # ajuste exponencial: 0–200 ms
TAU_SALTO_MS = 0.4      # se saltan 2 muestras (salto instantáneo del puente)
R_VENT_MS = 100.0       # últimos 100 ms del escalón
BASE_VENT = (5.0, 65.0)  # ms del barrido antes del escalón
# Salvaguarda añadida por el investigador (no está en P2-4): con escalones grandes la
# carga pasiva del inicio pasa de 10 V/s y daría «disparos» falsos. Se exige que tras
# el pico el voltaje vuelva a bajar ≥ 5 mV en 10 ms (un disparo se repolariza; la carga no).
REPOL_MS = 10.0
REPOL_MIN = 5.0
# PLAN-2 §P2-11 (director, 26/11): recuento por forma
PROM_MIN = 10.0    # mV sobre el valle anterior
VALLE_MS = 10.0
SUBIDA_MIN = 5.0   # V/s
SUBIDA_MS = 6.0
SALTO_INI_MS = 5.0       # salvaguarda: no cuenta un evento cuya subida empieza en los 5 ms tras el inicio del escalón (carga pasiva filtrada a 1 kHz)
NEG_MAX_PA = -20.0       # R y τ solo con |ΔI| ≥ 20 pA (los de −5/−10 pA son ruido)
NEG_MIN_PA = -150.0      # escalones negativos «pequeños» para R y τ: −150 ≤ ΔI < 0


def r(x, n=3):
    if x is None:
        return None
    x = float(x)
    return None if not np.isfinite(x) else round(x, n)


def ajuste_1exp(t, v):
    """v = a + b·exp(−t/τ); τ por rejilla fina + refinado; a, b por mínimos cuadrados."""
    def sse(tau):
        X = np.column_stack([np.ones_like(t), np.exp(-t / tau)])
        c, *_ = np.linalg.lstsq(X, v, rcond=None)
        e = v - X @ c
        return float(e @ e), c
    taus = np.logspace(np.log10(0.5), np.log10(1000), 300)
    s = [sse(x)[0] for x in taus]
    k = int(np.argmin(s))
    lo, hi = taus[max(k - 1, 0)], taus[min(k + 1, len(taus) - 1)]
    fino = np.linspace(lo, hi, 200)
    s2 = [sse(x)[0] for x in fino]
    tau = float(fino[int(np.argmin(s2))])
    e, c = sse(tau)
    sst = float(((v - v.mean()) ** 2).sum())
    return tau, c, e, (1 - e / sst) if sst > 0 else None, (k == 0 or k == len(taus) - 1)


def ajuste_2exp(t, v):
    best = None
    t1s = np.logspace(np.log10(0.3), np.log10(30), 25)
    t2s = np.logspace(np.log10(3), np.log10(1000), 30)
    for a in t1s:
        for b in t2s:
            if b <= a * 1.5:
                continue
            X = np.column_stack([np.ones_like(t), np.exp(-t / a), np.exp(-t / b)])
            c, *_ = np.linalg.lstsq(X, v, rcond=None)
            e = v - X @ c
            s = float(e @ e)
            if best is None or s < best[0]:
                best = (s, a, b, c)
    s, a, b, c = best
    return a, b, c, s


def disparos_forma(v, fs, i0, i1):
    """PLAN-2 §P2-11: un disparo se cuenta por su FORMA. Máximo local en [i0, i1) con
    prominencia ≥ PROM_MIN mV sobre el valle de los VALLE_MS ms anteriores, subida con
    dV/dt máx. ≥ SUBIDA_MIN V/s (en los SUBIDA_MS ms anteriores) y bajada ≥ REPOL_MIN mV
    en REPOL_MS ms. El umbral se mide aparte, retrocediendo desde la dV/dt máxima hasta
    la primera muestra con dV/dt ≥ 10 V/s (P2-4) y ≥ 20 V/s (sensibilidad)."""
    dvdt = np.diff(v) * fs / 1000.0
    nv = int(VALLE_MS * fs / 1000)
    ns = int(SUBIDA_MS * fs / 1000)
    nr = int(REPOL_MS * fs / 1000)
    out = []
    k = max(i0, nv, 1)
    fin = min(i1, len(v) - 1)
    ult = -10 ** 9
    while k < fin:
        if v[k] >= v[k - 1] and v[k] > v[k + 1]:
            valle = float(v[k - nv:k + 1].min())
            if out:  # el valle no puede ser anterior al disparo previo
                valle = float(v[max(ult, k - nv):k + 1].min())
            repol = float(v[k] - v[k:min(k + nr + 1, len(v))].min())
            a = max(k - ns, 0)
            dmax = float(dvdt[a:k].max()) if k > a else 0.0
            if v[k] - valle >= PROM_MIN and repol >= REPOL_MIN and dmax >= SUBIDA_MIN:
                j = a + int(np.argmax(dvdt[a:k]))
                def atras(u):
                    if dvdt[j] < u:
                        return None
                    m = j
                    while m - 1 >= a and dvdt[m - 1] >= u:
                        m -= 1
                    return m
                m10, m20 = atras(DVDT_UMBRAL), atras(DVDT_SENS)
                m5 = atras(SUBIDA_MIN)
                out.append({'i': m10 if m10 is not None else m5, 'ipico': k, 'pico': float(v[k]),
                            'umbral': float(v[m10]) if m10 is not None else None,
                            'umbral20': float(v[m20]) if m20 is not None else None,
                            'umbral5': float(v[m5]), 'dvdt_max': dmax, 'prominencia': float(v[k] - valle)})
                ult = k
                # salta hasta que haya bajado (evita contar dos veces una cima con ruido)
                m = k + 1
                while m < fin and v[m] > v[k] - REPOL_MIN:
                    m += 1
                k = m
                continue
        k += 1
    return out


def disparos(v, fs, i0, i1, umbral_dvdt):
    """Disparos con inicio en [i0, i1). dvdt[i] = (v[i+1]-v[i])·fs en V/s."""
    dvdt = np.diff(v) * fs / 1000.0
    out = []
    i = max(i0, 1)
    npico = int(VENT_PICO_MS * fs / 1000)
    while i < min(i1, len(dvdt)):
        if dvdt[i] >= umbral_dvdt and dvdt[i - 1] < umbral_dvdt:
            j1 = min(i + npico + 1, len(v))
            kp = i + int(np.argmax(v[i:j1]))
            j2 = min(kp + int(REPOL_MS * fs / 1000) + 1, len(v))
            repol = v[kp] - float(v[kp:j2].min())
            if v[kp] > v[i] + PICO_MIN and repol >= REPOL_MIN:
                out.append({'i': i, 't': i / fs, 'umbral': float(v[i]), 'ipico': kp,
                            'pico': float(v[kp]), 'dvdt_max': float(dvdt[i:kp + 1].max())})
                # no se busca otro hasta que la derivada vuelva a ser negativa
                k = kp
                while k < len(dvdt) and dvdt[k] >= 0:
                    k += 1
                i = k + 1
                continue
        i += 1
    return out


def leer_barrido(a, s):
    a.setSweep(s)
    v = a.sweepY.astype(float)
    c = a.sweepC.astype(float)
    fs = a.sampleRate
    hold = float(c[0])
    cam = np.flatnonzero(np.diff(c) != 0) + 1
    res = {'barrido': s, 'I_mantenimiento_pA': hold}
    b0, b1 = int(BASE_VENT[0] * fs / 1000), int(BASE_VENT[1] * fs / 1000)
    vb = float(v[b0:b1].mean())
    res['V_base_mV'] = r(vb, 2)
    res['V_base_sd_mV'] = r(v[b0:b1].std(), 3)
    if len(cam) >= 2:
        i0, i1 = int(cam[0]), int(cam[1])
    else:  # escalón de 0 pA: se usan los tiempos del protocolo
        i0, i1 = None, None
    res['_i0'], res['_i1'] = i0, i1
    if i0 is not None:
        istep = float(c[i0])
        res['I_escalon_abs_pA'] = istep
        res['dI_pA'] = istep - hold
        res['escalon_ini_s'] = r(i0 / fs, 4)
        res['escalon_fin_s'] = r(i1 / fs, 4)
        res['escalon_dur_s'] = r((i1 - i0) / fs, 4)
    else:
        res['I_escalon_abs_pA'] = hold
        res['dI_pA'] = 0.0
    return res, v, c, fs


def analizar_archivo(ruta, t_ini_def, t_fin_def):
    a = pyabf.ABF(ruta)
    out = {'archivo': ruta, 'fecha': str(a.abfDateTime), 'protocolo': a.protocol,
           'fs_Hz': a.sampleRate, 'barridos': a.sweepCount,
           'mantenimiento_cabecera_pA': float(a.holdingCommand[0]),
           'canal_V': f'{a.adcNames[0]} ({a.adcUnits[0]})', 'canal_I': f'{a.dacNames[0]} ({a.dacUnits[0]}), comando del protocolo (no medido)'}
    bars = []
    # tiempos del escalón del protocolo, para los barridos de 0 pA
    for s in range(a.sweepCount):
        res, v, c, fs = leer_barrido(a, s)
        if res['_i0'] is not None:
            t_ini_def, t_fin_def = res['_i0'], res['_i1']
        bars.append((res, v))
    for res, v in bars:
        fs = a.sampleRate
        i0 = res['_i0'] if res['_i0'] is not None else t_ini_def
        i1 = res['_i1'] if res['_i1'] is not None else t_fin_def
        res.pop('_i0'), res.pop('_i1')
        if i0 is None:
            continue
        vb = res['V_base_mV']
        n100 = int(R_VENT_MS * fs / 1000)
        vss = float(v[i1 - n100:i1].mean())
        res['V_estacionario_mV'] = r(vss, 2)
        res['dV_estacionario_mV'] = r(vss - vb, 3)
        # disparos
        ig = i0 + int(SALTO_INI_MS * fs / 1000)
        sp = [x for x in disparos_forma(v, fs, i0 + 1, i1) if x['i'] >= ig]
        # sensibilidad: el recuento antiguo de P2-4 (cruce de 10 V/s)
        res['n_disparos_P2_4_10Vs'] = len(disparos(v, fs, ig, i1, DVDT_UMBRAL))
        res['n_eventos_inicio_descartados'] = len([x for x in disparos_forma(v, fs, i0 + 1, i1) if x['i'] < ig])
        pre = disparos_forma(v, fs, 1, i0)
        post = disparos_forma(v, fs, i1, len(v) - 1)
        res['n_disparos'] = len(sp)
        res['n_disparos_antes'] = len(pre)
        res['n_disparos_despues'] = len(post)
        dur = (i1 - i0) / fs
        res['frec_media_Hz'] = r(len(sp) / dur, 2)
        if sp:
            res['lat_primer_s'] = r((sp[0]['i'] - i0) / fs, 4)
            res['umbral_mV'] = [r(x['umbral'], 2) for x in sp]  # None si la subida no llega a 10 V/s
            res['umbral_dvdt5_mV'] = [r(x['umbral5'], 2) for x in sp]
            res['prominencia_mV'] = [r(x['prominencia'], 2) for x in sp]
            res['pico_mV'] = [r(x['pico'], 2) for x in sp]
            res['altura_umbral_mV'] = [r(x['pico'] - x['umbral'], 2) if x['umbral'] is not None else None for x in sp]
            res['altura_base_mV'] = [r(x['pico'] - vb, 2) for x in sp]
            res['dvdt_max_Vs'] = [r(x['dvdt_max'], 1) for x in sp]
            res['t_disparos_s'] = [r((x['i'] - i0) / fs, 4) for x in sp]
            res['umbral_dvdt20_mV'] = [r(x['umbral20'], 2) for x in sp]
            mitad = i0 + (i1 - i0) // 2
            n1 = sum(1 for x in sp if x['i'] < mitad)
            n2 = len(sp) - n1
            res['n_1a_mitad'], res['n_2a_mitad'] = n1, n2
            res['cociente_2a_1a_mitad'] = r(n2 / n1, 3) if n1 else None
            if len(sp) >= 3:
                isi = np.diff([x['i'] for x in sp]) / fs
                res['isi_s'] = [r(x, 4) for x in isi]
                res['cociente_isi_ultimo_primero'] = r(isi[-1] / isi[0], 3)
        # τ y R: solo escalones negativos sin disparos
        if NEG_MIN_PA <= res['dI_pA'] <= NEG_MAX_PA and not sp:
            res['R_MOhm'] = r((vss - vb) / res['dI_pA'] * 1000.0, 2)
            k0 = i0 + int(TAU_SALTO_MS * fs / 1000)
            k1 = i0 + int(TAU_VENT_MS * fs / 1000)
            t = (np.arange(k0, k1) - i0) / fs * 1000.0
            y = v[k0:k1]
            tau, cc, e1, r2, borde = ajuste_1exp(t, y)
            res['tau1_ms'] = r(tau, 2)
            res['tau1_R2'] = r(r2, 4)
            res['tau1_borde_rejilla'] = bool(borde)
            res['tau1_Vinf_mV'] = r(cc[0], 2)
            ta, tb, c2, e2 = ajuste_2exp(t, y)
            res['tau2_rapida_ms'] = r(ta, 2)
            res['tau2_lenta_ms'] = r(tb, 2)
            res['tau2_amp_mV'] = [r(c2[1], 3), r(c2[2], 3)]
            res['tau2_mejora_sse'] = r(1 - e2 / e1, 3) if e1 > 0 else None
            # tiempos sin modelo: 63 % y 90 % del ΔV estacionario (traza suavizada 1 ms)
            k = max(1, int(0.001 * fs))
            sm = np.convolve(v - vb, np.ones(k) / k, mode='same')
            obj = vss - vb
            seg = sm[i0:i1]
            for frac, nom in ((0.63, 't63_ms'), (0.90, 't90_ms')):
                idx = np.flatnonzero(seg / obj >= frac)
                res[nom] = r(idx[0] / fs * 1000.0, 2) if len(idx) else None
            # salto instantáneo (puente sin compensar): primera muestra tras el inicio
            res['salto_instantaneo_mV'] = r(v[i0] - vb, 3)
            res['salto_inst_MOhm'] = r((v[i0] - vb) / res['dI_pA'] * 1000.0, 2)
            # duración del escalón vista en el voltaje: máxima pendiente al bajar y al subir
            dv = np.diff(v)
            w = int(0.005 * fs)
            a_on = i0 - w + int(np.argmin(dv[i0 - w:i0 + w]))
            a_off = i1 - w + int(np.argmax(dv[i1 - w:i1 + w]))
            res['dur_vista_en_V_s'] = r((a_off - a_on) / fs, 4)
    out['barridos_res'] = [res for res, v in bars]
    return out


def es_estandar(f):
    dis = sorted(b['dI_pA'] for b in f['barridos_res'])
    return len(dis) == 10 and dis == [-100.0 + 50 * k for k in range(10)]


def leer_hoja(tab):
    wb = openpyxl.load_workbook(XLSX, read_only=True, data_only=True)
    ws = wb[tab]
    filas = [row for row in ws.iter_rows(values_only=True) if row and row[0] is not None]
    wb.close()
    base = np.array([[x for x in fila[1:11]] for fila in filas], float)
    tb = np.array([fila[0] for fila in filas], float)
    paso = np.array([[x for x in fila[13:23]] for fila in filas], float)
    tp = np.array([fila[12] for fila in filas], float)
    return tb, base, tp, paso


def casar_hoja(tab, archivos):
    """Busca qué .abf es el que analizaron en la hoja (valores idénticos)."""
    tb, base, tp, paso = leer_hoja(tab)
    mejor = None
    for f in archivos:
        a = pyabf.ABF(f)
        if a.sweepCount != 10:
            continue
        fs = a.sampleRate
        err = 0.0
        for s in range(10):
            a.setSweep(s)
            y = a.sweepY
            ib = np.round(tb * fs / 1000).astype(int)
            ip = np.round(tp * fs / 1000).astype(int)
            err = max(err, float(np.abs(y[ib] - base[:, s]).max()), float(np.abs(y[ip] - paso[:, s]).max()))
        if mejor is None or err < mejor[1]:
            mejor = (f, err)
    hoja_dv = (paso.mean(0) - base.mean(0)).tolist()
    return mejor, {'ventana_base_ms': [float(tb.min()), float(tb.max())],
                   'ventana_escalon_ms': [float(tp.min()), float(tp.max())],
                   'dV_hoja_mV': [r(x, 3) for x in hoja_dv]}



def _m(x, n=2):
    x = [y for y in x if y is not None]
    return r(np.mean(x), n) if x else None


def resumen_celula(bs):
    """Resumen de una lista de barridos (de uno o varios archivos de la misma célula)."""
    neg = [b for b in bs if b.get('R_MOhm') is not None]
    s = {'n_barridos': len(bs)}
    vb = [b['V_base_mV'] for b in bs]
    s['V_base_mV'] = _m(vb)
    s['V_base_rango_mV'] = [r(min(vb), 2), r(max(vb), 2)]
    s['I_mantenimiento_pA'] = sorted({b['I_mantenimiento_pA'] for b in bs})
    s['escalon_dur_s'] = sorted({b.get('escalon_dur_s') for b in bs if b.get('escalon_dur_s')})
    dv = [b.get('dur_vista_en_V_s') for b in neg if b.get('dur_vista_en_V_s')]
    s['dur_vista_en_V_s'] = [r(min(dv), 4), r(max(dv), 4)] if dv else None
    s['n_escalones_negativos'] = len(neg)
    if neg:
        s['R_MOhm'] = _m([b['R_MOhm'] for b in neg], 1)
        s['R_MOhm_rango'] = [r(min(b['R_MOhm'] for b in neg), 1), r(max(b['R_MOhm'] for b in neg), 1)]
        s['tau1_ms'] = _m([b['tau1_ms'] for b in neg if not b['tau1_borde_rejilla']])
        s['tau1_ms_mediana'] = r(np.median([b['tau1_ms'] for b in neg]), 2)
        s['tau1_R2_media'] = _m([b['tau1_R2'] for b in neg], 3)
        s['tau2_rapida_ms'] = _m([b['tau2_rapida_ms'] for b in neg])
        s['tau2_lenta_ms_mediana'] = r(np.median([b['tau2_lenta_ms'] for b in neg]), 1)
        s['tau2_frac_rapida'] = _m([abs(b['tau2_amp_mV'][0]) / (abs(b['tau2_amp_mV'][0]) + abs(b['tau2_amp_mV'][1]))
                                    for b in neg if (abs(b['tau2_amp_mV'][0]) + abs(b['tau2_amp_mV'][1])) > 0], 3)
        s['t63_ms'] = _m([b.get('t63_ms') for b in neg])
        s['t63_ms_mediana'] = r(np.median([b['t63_ms'] for b in neg if b.get('t63_ms') is not None]), 2) if any(b.get('t63_ms') is not None for b in neg) else None
        s['t90_ms_mediana'] = r(np.median([b['t90_ms'] for b in neg if b.get('t90_ms') is not None]), 2) if any(b.get('t90_ms') is not None for b in neg) else None
        if s['tau1_ms'] and s['R_MOhm']:
            s['C_pF_tau1_sobre_R'] = r(s['tau1_ms'] / s['R_MOhm'] * 1000, 1)
        s['salto_inst_MOhm'] = _m([b['salto_inst_MOhm'] for b in neg], 1)
    # F–I: media de disparos por ΔI (todas las repeticiones)
    por = {}
    for b in bs:
        por.setdefault(b['dI_pA'], []).append(b)
    s['FI'] = [{'dI_pA': k, 'n_media': r(np.mean([b.get('n_disparos', 0) for b in v]), 2),
                'n_media_P2_4_10Vs': r(np.mean([b.get('n_disparos_P2_4_10Vs', 0) for b in v]), 2),
                'n_lista': [b.get('n_disparos', 0) for b in v],
                'Hz_media': r(np.mean([b.get('frec_media_Hz', 0.0) for b in v]), 2),
                'lat_primer_s': _m([b.get('lat_primer_s') for b in v], 4)} for k, v in sorted(por.items())]
    con = [b for b in bs if b.get('n_disparos', 0) > 0]
    s['reobase_pA'] = min((b['dI_pA'] for b in con), default=None)
    s['frac_barridos_con_disparo_a_reobase'] = (r(np.mean([b.get('n_disparos', 0) > 0 for b in por[s['reobase_pA']]]), 2)
                                                if s['reobase_pA'] is not None else None)
    s['n_max'] = max((b.get('n_disparos', 0) for b in bs), default=0)
    s['dI_max_probado_pA'] = max(b['dI_pA'] for b in bs)
    s['disparos_fuera_escalon'] = sum(b.get('n_disparos_antes', 0) + b.get('n_disparos_despues', 0) for b in bs)
    s['n_350'] = _m([b.get('n_disparos', 0) for b in por.get(350.0, [])]) if por.get(350.0) else None
    if con:
        u = [x for b in con for x in b['umbral_mV']]
        u20 = [x for b in con for x in b['umbral_dvdt20_mV']]
        s['umbral_mV'] = _m(u)
        s['umbral_primer_disparo_mV'] = _m([b['umbral_mV'][0] for b in con])
        s['umbral_dvdt5_mV'] = _m([x for b in con for x in b['umbral_dvdt5_mV']])
        s['frac_disparos_sin_10Vs'] = r(np.mean([x is None for b in con for x in b['umbral_mV']]), 3)
        s['umbral_dvdt20_mV'] = _m(u20)
        s['altura_umbral_mV'] = _m([x for b in con for x in b['altura_umbral_mV']])
        s['altura_umbral_primer_disparo_mV'] = _m([b['altura_umbral_mV'][0] for b in con])
        s['altura_umbral5_mV'] = _m([p - u for b in con for p, u in zip(b['pico_mV'], b['umbral_dvdt5_mV'])])
        s['altura_base_mV'] = _m([x for b in con for x in b['altura_base_mV']])
        s['pico_mV'] = _m([x for b in con for x in b['pico_mV']])
        s['dvdt_max_Vs'] = _m([x for b in con for x in b['dvdt_max_Vs']], 1)
        s['n_disparos_medidos'] = len(u)
        b350 = por.get(350.0, [])
        s['lat_primer_s_350'] = _m([b.get('lat_primer_s') for b in b350], 4) if b350 else None
        s['adapt_isi_ult_prim_350'] = _m([b.get('cociente_isi_ultimo_primero') for b in b350], 3) if b350 else None
        s['adapt_2a_1a_mitad_350'] = _m([b.get('cociente_2a_1a_mitad') for b in b350], 3) if b350 else None
        s['adapt_isi_ult_prim_todos'] = _m([b.get('cociente_isi_ultimo_primero') for b in bs], 3)
        s['adapt_2a_1a_mitad_todos'] = _m([b.get('cociente_2a_1a_mitad') for b in bs], 3)
        s['n_barridos_con_3_o_mas'] = sum(1 for b in bs if b.get('n_disparos', 0) >= 3)
    return s


def estad(vals):
    v = [x for x in vals if x is not None]
    if not v:
        return None
    v = np.array(v, float)
    return {'n': int(len(v)), 'media': r(v.mean(), 3), 'de': r(v.std(ddof=1), 3) if len(v) > 1 else None,
            'mediana': r(np.median(v), 3), 'min': r(v.min(), 3), 'max': r(v.max(), 3)}


CLAVES = ['V_base_mV', 'R_MOhm', 'tau1_ms', 'tau1_ms_mediana', 'tau1_R2_media', 'tau2_rapida_ms', 'tau2_lenta_ms_mediana',
          'tau2_frac_rapida', 't63_ms_mediana', 't90_ms_mediana', 'C_pF_tau1_sobre_R', 'salto_inst_MOhm',
          'reobase_pA', 'n_max', 'n_350', 'umbral_mV', 'umbral_primer_disparo_mV', 'umbral_dvdt20_mV', 'altura_umbral_mV',
          'altura_umbral_primer_disparo_mV', 'altura_base_mV', 'pico_mV', 'dvdt_max_Vs', 'lat_primer_s_350',
          'adapt_isi_ult_prim_350', 'adapt_2a_1a_mitad_350', 'adapt_isi_ult_prim_todos', 'adapt_2a_1a_mitad_todos']

# Medidas oficiales por célula (decisión del investigador, se dice en lecturas/salman-7full.md):
#  - pasivas (V base, R, τ): todos los escalones negativos −150…−1 pA de TODOS los archivos de escalones;
#  - activas (F–I, umbral, altura, adaptación): protocolo estándar −100…+350 pA (todas sus repeticiones);
#  - umbral y altura también con todos los protocolos (más disparos) en «resumen_todos».


def entre(celulas, conj, clave='resumen_oficial', filtro=None):
    sel = [c for c in celulas if c['conjunto'] in conj and (filtro is None or filtro(c))]
    out = {k: estad([c[clave].get(k) for c in sel]) for k in CLAVES}
    fi = {}
    for k in range(10):
        di = -100.0 + 50 * k
        fi[str(int(di))] = estad([next((x['n_media'] for x in c[clave]['FI'] if x['dI_pA'] == di), None) for c in sel])
    out['FI_n_disparos'] = fi
    out['celulas'] = [c['id'] for c in sel]
    return out


def main():
    celulas = []
    for cid, carpeta, tab, conj in CELULAS:
        archivos = sorted(glob.glob(os.path.join(carpeta, '*.abf')))
        steps = [f for f in archivos if pyabf.ABF(f, loadData=False).protocol == 'STEPS Stims']
        res = []
        for f in steps:  # de uno en uno
            x = analizar_archivo(f, None, None)
            x['estandar'] = es_estandar(x)
            x['resumen'] = resumen_celula(x['barridos_res'])
            res.append(x)
        ent = {'id': cid, 'carpeta': os.path.relpath(carpeta, EQ), 'conjunto': conj, 'pestana_hoja': tab,
               'n_archivos_steps': len(steps), 'n_archivos_estandar': sum(1 for x in res if x['estandar'])}
        if tab:
            (fm, err), hoja = casar_hoja(tab, [x['archivo'] for x in res if x['barridos'] == 10])
            princ = next(x for x in res if x['archivo'] == fm)
            hoja['protocolo_real_dI_pA'] = sorted(b['dI_pA'] for b in princ['barridos_res'])
            hoja['protocolo_es_el_estandar'] = princ['estandar']
            ent['hoja'] = hoja
            ent['hoja_archivo'] = os.path.relpath(fm, EQ)
            ent['hoja_error_max_mV'] = r(err, 6)
        else:
            princ = next(x for x in res if x['estandar'])
        est = [x for x in res if x['estandar']]
        # archivos de escalones con 10 barridos (los de 1–4 barridos son pruebas sueltas, a veces sin respuesta)
        todos_b = [b for x in res if x['barridos'] == 10 for b in x['barridos_res']]
        est_b = [b for x in est for b in x['barridos_res']]
        oficial = resumen_celula(est_b)
        pas = resumen_celula(todos_b)
        for k in ['V_base_mV', 'V_base_rango_mV', 'dur_vista_en_V_s', 'n_escalones_negativos', 'R_MOhm', 'R_MOhm_rango',
                  'tau1_ms', 'tau1_ms_mediana', 'tau1_R2_media', 'tau2_rapida_ms', 'tau2_lenta_ms_mediana', 'tau2_frac_rapida',
                  't63_ms', 't63_ms_mediana', 't90_ms_mediana', 'C_pF_tau1_sobre_R', 'salto_inst_MOhm']:
            oficial[k] = pas.get(k)
        oficial['reobase_por_archivo_estandar'] = [x['resumen']['reobase_pA'] for x in est]
        oficial['n_350_por_archivo_estandar'] = [x['resumen'].get('n_350') for x in est]
        ent['resumen_oficial'] = oficial
        ent['resumen_todos'] = pas
        ent['resumen_archivo_hoja' if tab else 'resumen_primer_estandar'] = princ['resumen']
        ent['archivos'] = [{'archivo': os.path.relpath(x['archivo'], EQ), 'fecha': x['fecha'], 'estandar': x['estandar'],
                            'dI_pA': [b['dI_pA'] for b in x['barridos_res']], 'resumen': x['resumen']} for x in res]
        ent['barridos_archivo_hoja' if tab else 'barridos_primer_estandar'] = princ['barridos_res']
        celulas.append(ent)
        print(cid, os.path.relpath(princ['archivo'], EQ), 'archivos', len(steps), file=sys.stderr)
    valida = lambda c: -90 <= c['resumen_oficial']['V_base_mV'] <= -40
    salida = {
        'que': 'Full (lLN2F_b, «ABAF») de Salman et al. 2026, escalones de corriente «STEPS Stims», medidas con PLAN-2 §P2-4',
        'marca': '🟢 medido en los .abf de OSF (proyecto pfbea); cálculo del investigador con figuras/salman_abf_leer.py',
        'fuentes': {
            'ILN2F.rar': 'https://osf.io/download/68d987b436438ff331b8f897/ (sha256 26f962a5e35943caa67559f74807f0e59d96c30c8af61f60dbcab3ad763f08de)',
            'ILN2fs ABAFS 5HT.rar': 'https://osf.io/download/68d98d77e84c4c84916041f8/ (sha256 6242e49c8f2a092bbee9008d51ef1ef2057c26790671eb60955c38fa6e233b4e; solo carpetas Pre)',
            'cc_analysis.xlsx': XLSX},
        'criterios': {'disparo': f'PLAN-2 §P2-11 (corrige P2-4): por forma, máximo local con prominencia ≥ {PROM_MIN} mV sobre el valle de los {VALLE_MS} ms anteriores, '
                                 f'subida ≥ {SUBIDA_MIN} V/s y bajada ≥ {REPOL_MIN} mV en {REPOL_MS} ms; nada en los {SALTO_INI_MS} ms tras el inicio del escalón. '
                                 f'Sensibilidad: recuento antiguo P2-4 (cruce de {DVDT_UMBRAL} V/s) en n_disparos_P2_4_10Vs',
                      'umbral': f'retrocediendo desde la dV/dt máx.: V en la primera muestra con dV/dt ≥ {DVDT_UMBRAL} V/s (sensibilidad {DVDT_SENS} y {SUBIDA_MIN} V/s); None si la subida no llega a {DVDT_UMBRAL} V/s',
                      'altura': 'pico − umbral y pico − V base',
                      'R': f'(media de los últimos {R_VENT_MS} ms del escalón − V base) / ΔI, escalones de {NEG_MIN_PA} a {NEG_MAX_PA} pA sin disparos',
                      'tau': f'V = a + b·exp(−t/τ) en {TAU_SALTO_MS}–{TAU_VENT_MS} ms tras el inicio; también dos exponenciales y t63/t90 sin modelo',
                      'V_base': f'media de {BASE_VENT[0]}–{BASE_VENT[1]} ms del barrido (antes del escalón)',
                      'adaptacion': 'ISI último/primero (≥ 3 disparos) y disparos 2.ª/1.ª mitad del escalón',
                      'oficial': 'pasivas con todos los archivos de escalones; activas con el protocolo estándar −100…+350 pA',
                      'muestreo': '5 kHz (0,2 ms): el pico y la dV/dt máxima quedan infra-muestreados (cota inferior)'},
        'celulas': celulas,
        'entre_celulas_7_hoja': entre(celulas, {'hoja7'}),
        'entre_celulas_16': entre(celulas, {'hoja7', 'extra'}),
        'entre_celulas_16_con_criterio_salman': entre(celulas, {'hoja7', 'extra'}, filtro=valida),
    }
    with open(os.path.join(EQ, 'banco/salman_7full.json'), 'w') as fh:
        json.dump(salida, fh, ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
