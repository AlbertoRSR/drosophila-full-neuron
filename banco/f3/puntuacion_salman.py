#!/usr/bin/env python3
"""banco/f3/puntuacion_salman.py — PUNTUACIÓN C (MISION §1.1 C): el modelo frente a las 7 Full de Salman 2026.
Matemático, 26/11/2026. Hermana de puntuacion_directa.js y puntuacion_red.js. No simula: lee las trazas del modelo.

DECISIONES (PLAN-2 §P2-6, §P2-10, §P2-11; tolerancias en informes/matematicas-tolerancias.md):
 * Protocolo: barridos de 1 s, mantenimiento −60 pA, escalón de 500 ms de 65,6 a 565,6 ms, ΔI = −100…+350 pA de 50 en 50 (P2-10).
 * Igual que el amplificador (P2-11): la traza del modelo pasa por un paso bajo Bessel de 4 polos a 1 kHz (⚪: el tipo de filtro
   del amplificador no está en la cabecera; Bessel de 4 polos es el de los Axopatch/MultiClamp) y se toma una muestra cada 0,2 ms (5 kHz).
 * Se mide con el MISMO código que las células (figuras/salman_abf_leer.py del investigador: disparos por forma, umbral 10 V/s,
   R, τ, F–I, adaptación y resumen_celula). Las semillas del modelo cuentan como repeticiones del protocolo, igual que las de cada célula.
 * Voltajes absolutos de Salman (umbral, V base, pico) corregidos por el potencial de unión: −13 ± 2 mV (ver LJP abajo).
 * Lo PASIVO (τ y R) se marca «por construcción» si el modelo se calibró con Salman (V6, P2-6): no cuenta como acierto.
 * Lo ACTIVO es solo comprobación. Solo 2 de las 7 disparan con el protocolo (N5, N8): n = 2. «Dentro del rango» con n = 2:
   [mín − ancho, máx + ancho] ± error de medida (ancho = máx − mín). Con n = 2, el rango tal cual solo contiene a una célula nueva
   1 de cada 3 veces; ampliado un ancho por lado, 2 de cada 3 (normal; matematicas-tolerancias.md §4). Si el modelo NO dispara
   hasta +350 pA, umbral, altura y adaptación «no aplican»: está como 5 de las 7.
 * F–I: en cada ΔI, la media de disparos del modelo entre 0 y el máximo de cualquier repetición de cualquiera de las 7 en ese ΔI.
 * Adaptación: si el modelo da ≥ 3 disparos en algún escalón ≤ +350, en el mayor de ellos: ISI último/primero > 1 y 2.ª/1.ª mitad ≤ 1
   (las dos que disparan frenan; también 2024-N2). Con n = 1–2 no hay rango que valga: se exige el signo.

FORMATO DE ENTRADA (lo escribe el guion que simule el protocolo):
  {"modelo": "nombre", "dt_ms": 0.025, "pasivo_calibrado_con_salman": true|false,
   "barridos": [{"semilla": 1, "dI_pA": -100, "I_mantenimiento_pA": -60, "t_ini_ms": 65.6, "t_fin_ms": 565.6, "v": [mV cada dt, 1 s]}, …]}
Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I banco/f3/puntuacion_salman.py modelo.json [--sin-filtro] [--json salida.json]
     … --verificar  → comprueba que la medida de aquí da lo mismo que la del investigador sobre los .abf reales de las 7.
"""
import json, os, sys, math, datetime
import numpy as np
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
sys.path.insert(0, os.path.join(EQ, 'figuras'))
import salman_abf_leer as S   # mismo código de medida que las células

FS = 5000.0              # Hz, muestreo de Salman
# POTENCIAL DE UNIÓN (P2-26; aviso del técnico, 26/11). Salman usa la solución de pipeta de Wilson (K-aspartato 140 mM; «Yaksi and Wilson, 2010»,
# Salman_2026.txt l. 27) y no dice que corrija; los .abf dan el voltaje REGISTRADO. Con esa solución el laboratorio de Wilson corrige −13 mV
# (Barth-Maron 2023 🟢 «corrected for a liquid junction potential of -13 mV»; Liu y Wilson 2013 🟢 «+13 mV … subtracted»). Los modelos dan voltaje
# VERDADERO: a todo voltaje ABSOLUTO de Salman (umbral, V base, pico) se le restan 13 mV; ± 2 mV ⚪ por no saber si el cero se ajustó en el baño
# igual que en Wilson. Las medidas RELATIVAS (altura, R, τ, F–I, adaptación) y la detección de disparos (por forma y dV/dt) no cambian.
LJP = 13.0; LJP_ERR = 2.0
FC = 1000.0              # Hz, filtro del amplificador (cabecera fTelegraphFilter)
# polos del Bessel de 4 polos normalizado a −3 dB en 1 rad/s
POLOS_BESSEL4 = [complex(-0.99520876, 1.25710574), complex(-1.37006783, 0.41024972)]


def bessel4_1k(v, fs_in):
    """Paso bajo Bessel de 4 polos a FC por transformación bilineal (con prewarp), dos bicuadradas en cascada, ganancia 1 en continua.
    Arranca en reposo con el primer valor (como un registro que lleva rato en marcha)."""
    wa = 2 * fs_in * math.tan(math.pi * FC / fs_in)
    y = np.asarray(v, float)
    for p0 in POLOS_BESSEL4:
        p = p0 * wa
        zp = (1 + p / (2 * fs_in)) / (1 - p / (2 * fs_in))
        a1, a2 = -2 * zp.real, abs(zp) ** 2               # polos conjugados
        b = np.array([1.0, 2.0, 1.0]); g = (1 + a1 + a2) / b.sum(); b = b * g   # ceros en z = −1; ganancia 1 en z = 1
        out = np.empty_like(y); x1 = x2 = y[0]; y1 = y2 = y[0]
        for i, x in enumerate(y):
            o = b[0] * x + b[1] * x1 + b[2] * x2 - a1 * y1 - a2 * y2
            out[i] = o; x2, x1, y2, y1 = x1, x, y1, o
        y = out
    return y


def respuesta_filtro(fs_in, f):
    wa = 2 * fs_in * math.tan(math.pi * FC / fs_in); z = np.exp(1j * 2 * np.pi * f / fs_in); H = 1
    for p0 in POLOS_BESSEL4:
        p = p0 * wa; zp = (1 + p / (2 * fs_in)) / (1 - p / (2 * fs_in)); a1, a2 = -2 * zp.real, abs(zp) ** 2
        g = (1 + a1 + a2) / 4; H *= g * (1 + z ** -1) ** 2 / (1 + a1 * z ** -1 + a2 * z ** -2)
    return abs(H)


def a_5k(v, dt_ms, filtrar=True):
    fs_in = 1000.0 / dt_ms
    y = bessel4_1k(v, fs_in) if filtrar else np.asarray(v, float)
    t = np.arange(len(y)) * dt_ms
    tk = np.arange(0, t[-1] + 1e-9, 1000.0 / FS)
    return np.interp(tk, t, y)


def analizar_barridos(bars):
    """Copia fiel del bucle de S.analizar_archivo (figuras/salman_abf_leer.py) para trazas que no vienen de un .abf.
    bars: lista de (res, v) con res = {'barrido', 'I_mantenimiento_pA', 'V_base_mV', 'V_base_sd_mV', 'dI_pA', '_i0', '_i1', …}."""
    fs = FS
    for res, v in bars:
        i0, i1 = res.pop('_i0'), res.pop('_i1')
        vb = res['V_base_mV']
        n100 = int(S.R_VENT_MS * fs / 1000)
        vss = float(v[i1 - n100:i1].mean())
        res['V_estacionario_mV'] = S.r(vss, 2)
        res['dV_estacionario_mV'] = S.r(vss - vb, 3)
        ig = i0 + int(S.SALTO_INI_MS * fs / 1000)
        todos = S.disparos_forma(v, fs, i0 + 1, i1)
        sp = [x for x in todos if x['i'] >= ig]
        res['n_disparos_P2_4_10Vs'] = len(S.disparos(v, fs, ig, i1, S.DVDT_UMBRAL))
        res['n_eventos_inicio_descartados'] = len([x for x in todos if x['i'] < ig])
        res['n_disparos'] = len(sp)
        res['n_disparos_antes'] = len(S.disparos_forma(v, fs, 1, i0))
        res['n_disparos_despues'] = len(S.disparos_forma(v, fs, i1, len(v) - 1))
        dur = (i1 - i0) / fs
        res['frec_media_Hz'] = S.r(len(sp) / dur, 2)
        if sp:
            res['lat_primer_s'] = S.r((sp[0]['i'] - i0) / fs, 4)
            res['umbral_mV'] = [S.r(x['umbral'], 2) for x in sp]
            res['umbral_dvdt5_mV'] = [S.r(x['umbral5'], 2) for x in sp]
            res['prominencia_mV'] = [S.r(x['prominencia'], 2) for x in sp]
            res['pico_mV'] = [S.r(x['pico'], 2) for x in sp]
            res['altura_umbral_mV'] = [S.r(x['pico'] - x['umbral'], 2) if x['umbral'] is not None else None for x in sp]
            res['altura_base_mV'] = [S.r(x['pico'] - vb, 2) for x in sp]
            res['dvdt_max_Vs'] = [S.r(x['dvdt_max'], 1) for x in sp]
            res['t_disparos_s'] = [S.r((x['i'] - i0) / fs, 4) for x in sp]
            res['umbral_dvdt20_mV'] = [S.r(x['umbral20'], 2) for x in sp]
            mitad = i0 + (i1 - i0) // 2
            n1 = sum(1 for x in sp if x['i'] < mitad); n2 = len(sp) - n1
            res['n_1a_mitad'], res['n_2a_mitad'] = n1, n2
            res['cociente_2a_1a_mitad'] = S.r(n2 / n1, 3) if n1 else None
            if len(sp) >= 3:
                isi = np.diff([x['i'] for x in sp]) / fs
                res['isi_s'] = [S.r(x, 4) for x in isi]
                res['cociente_isi_ultimo_primero'] = S.r(isi[-1] / isi[0], 3)
        if S.NEG_MIN_PA <= res['dI_pA'] <= S.NEG_MAX_PA and not sp:
            res['R_MOhm'] = S.r((vss - vb) / res['dI_pA'] * 1000.0, 2)
            k0 = i0 + int(S.TAU_SALTO_MS * fs / 1000); k1 = i0 + int(S.TAU_VENT_MS * fs / 1000)
            t = (np.arange(k0, k1) - i0) / fs * 1000.0; y = v[k0:k1]
            tau, cc, e1, r2, borde = S.ajuste_1exp(t, y)
            res['tau1_ms'] = S.r(tau, 2); res['tau1_R2'] = S.r(r2, 4); res['tau1_borde_rejilla'] = bool(borde); res['tau1_Vinf_mV'] = S.r(cc[0], 2)
            ta, tb, c2, e2 = S.ajuste_2exp(t, y)
            res['tau2_rapida_ms'] = S.r(ta, 2); res['tau2_lenta_ms'] = S.r(tb, 2); res['tau2_amp_mV'] = [S.r(c2[1], 3), S.r(c2[2], 3)]
            res['tau2_mejora_sse'] = S.r(1 - e2 / e1, 3) if e1 > 0 else None
            k = max(1, int(0.001 * fs)); sm = np.convolve(v - vb, np.ones(k) / k, mode='same'); obj = vss - vb; seg = sm[i0:i1]
            for frac, nom in ((0.63, 't63_ms'), (0.90, 't90_ms')):
                idx = np.flatnonzero(seg / obj >= frac); res[nom] = S.r(idx[0] / fs * 1000.0, 2) if len(idx) else None
            res['salto_instantaneo_mV'] = S.r(v[i0] - vb, 3); res['salto_inst_MOhm'] = S.r((v[i0] - vb) / res['dI_pA'] * 1000.0, 2)
            dv = np.diff(v); w = int(0.005 * fs)
            a_on = i0 - w + int(np.argmin(dv[i0 - w:i0 + w])); a_off = i1 - w + int(np.argmax(dv[i1 - w:i1 + w]))
            res['dur_vista_en_V_s'] = S.r((a_off - a_on) / fs, 4)
    return [res for res, v in bars]


def barridos_modelo(M, filtrar=True):
    bars = []
    for k, b in enumerate(M['barridos']):
        v = a_5k(b['v'], M['dt_ms'], filtrar)
        if M.get('voltaje_sin_corregir_union'): v = v - LJP   # trazas REGISTRADAS (p. ej. las de Salman como juguete): se pasan a verdaderas
        b0, b1 = int(S.BASE_VENT[0] * FS / 1000), int(S.BASE_VENT[1] * FS / 1000)
        res = {'barrido': k, 'semilla': b.get('semilla'), 'I_mantenimiento_pA': b.get('I_mantenimiento_pA', -60.0),
               'V_base_mV': S.r(float(v[b0:b1].mean()), 2), 'V_base_sd_mV': S.r(v[b0:b1].std(), 3), 'dI_pA': float(b['dI_pA']),
               'I_escalon_abs_pA': b.get('I_mantenimiento_pA', -60.0) + float(b['dI_pA']),
               '_i0': int(round(b.get('t_ini_ms', 65.6) * FS / 1000)), '_i1': int(round(b.get('t_fin_ms', 565.6) * FS / 1000))}
        res['escalon_ini_s'] = S.r(res['_i0'] / FS, 4); res['escalon_fin_s'] = S.r(res['_i1'] / FS, 4); res['escalon_dur_s'] = S.r((res['_i1'] - res['_i0']) / FS, 4)
        bars.append((res, v))
    return analizar_barridos(bars)


# ---------------------------------------------------------------- datos de las 7 (banco/salman_7full.json, investigador)
def datos_salman():
    J = json.load(open(os.path.join(EQ, 'banco', 'salman_7full.json')))
    cel = [c for c in J['celulas'] if c['conjunto'] == 'hoja7']
    E = J['entre_celulas_7_hoja']
    env = {}
    for c in cel:
        for f in c['resumen_oficial']['FI']:
            env[f['dI_pA']] = max(env.get(f['dI_pA'], 0), max(f['n_lista']))
    disp = [c for c in cel if c['resumen_oficial'].get('n_max', 0) > 0 and c['resumen_oficial'].get('umbral_mV') is not None]
    return J, cel, E, env, disp


def banda_n2(vals, err):
    lo, hi = min(vals), max(vals); a = hi - lo
    return [lo - a - err, hi + a + err]


def puntuar(res_m, calibrado, J, cel, E, env, disp):
    s = S.resumen_celula(res_m)
    filas, C = {}, True
    # pasivo (τ y R): rango de las 7
    for k, nom, err in (('tau1_ms', 'τ (1 exp, ms)', 0.0), ('R_MOhm', 'R de entrada (MΩ)', 0.0)):
        lo, hi = E[k]['min'], E[k]['max']; x = s.get(k)
        ok = x is not None and lo - err <= x <= hi + err
        filas[k] = {'que': nom, 'modelo': x, 'banda': [lo, hi], 'estado': ('por construcción' if calibrado else ('dentro' if ok else 'fuera')), 'cumple': ok}
        if not ok and not calibrado: C = False   # «por construcción» (P2-6): no cuenta como acierto NI como fallo de C; se da al lado
    # F–I: en cada ΔI de 0 a +350, media del modelo entre 0 y la envolvente de las 7
    fi = {f['dI_pA']: f['n_media'] for f in s['FI']}
    malos = [(d, fi[d], env.get(d)) for d in sorted(fi) if 0 <= d <= 350 and d in env and fi[d] > env[d]]
    filas['FI'] = {'que': 'F–I (disparos por escalón de 0,5 s)', 'modelo': {str(int(d)): fi[d] for d in sorted(fi) if d >= 0},
                   'banda': {str(int(d)): [0, env[d]] for d in sorted(env) if d >= 0}, 'cumple': not malos, 'estado': 'dentro' if not malos else 'fuera: ' + ', '.join(f'{int(d)} pA {m} > {e}' for d, m, e in malos)}
    if malos: C = False
    dispara = any(fi.get(d, 0) > 0 for d in fi if 0 < d <= 350)
    # activo con n = 2: [mín − ancho, máx + ancho] ± error de medida
    Eu = 1.4   # ± mV entre criterios de umbral 5/10/20 V/s (figuras/salman_7full.md §3; investigador §4.3)
    reales = {'umbral_mV': [c['resumen_oficial']['umbral_mV'] - LJP for c in disp], 'altura_umbral_mV': [c['resumen_oficial']['altura_umbral_mV'] for c in disp]}
    errs = {'umbral_mV': math.hypot(Eu, LJP_ERR), 'altura_umbral_mV': Eu}   # el umbral es absoluto: lleva también el error de la corrección
    for k, nom in (('umbral_mV', 'umbral (10 V/s, media de los disparos, mV; dato corregido −13 mV de unión)'), ('altura_umbral_mV', 'altura pico − umbral (mV)')):
        b = banda_n2(reales[k], errs[k])
        if not dispara: filas[k] = {'que': nom, 'modelo': None, 'banda': b, 'reales': reales[k], 'cumple': True, 'estado': 'no aplica: no dispara hasta +350 (como 5 de 7)'}; continue
        x = s.get(k); ok = x is not None and b[0] <= x <= b[1]
        filas[k] = {'que': nom, 'modelo': x, 'banda': [round(b[0], 2), round(b[1], 2)], 'reales': reales[k], 'cumple': ok, 'estado': 'dentro' if ok else 'fuera'}
        if not ok: C = False
    # adaptación: signo, en el mayor escalón ≤ +350 con ≥ 3 disparos de media
    con3 = [f for f in s['FI'] if 0 < f['dI_pA'] <= 350 and f['n_media'] >= 3]
    if not con3:
        filas['adaptacion'] = {'que': 'adaptación', 'modelo': None, 'cumple': True, 'estado': 'no aplica: < 3 disparos por escalón (como N8 y las 5 calladas)'}
    else:
        d = con3[-1]['dI_pA']; bs = [b for b in res_m if b['dI_pA'] == d]
        isi = [b.get('cociente_isi_ultimo_primero') for b in bs if b.get('cociente_isi_ultimo_primero') is not None]
        mit = [b.get('cociente_2a_1a_mitad') for b in bs if b.get('cociente_2a_1a_mitad') is not None]
        xi, xm = (float(np.mean(isi)) if isi else None), (float(np.mean(mit)) if mit else None)
        ok = xi is not None and xi > 1 and (xm is None or xm <= 1)
        filas['adaptacion'] = {'que': f'adaptación a +{int(d)} pA (ISI último/primero > 1; 2.ª/1.ª mitad ≤ 1)', 'modelo': {'isi_ult_prim': xi, 'mitades': xm},
                               'reales': {'N5 ISI a +350': 1.743, 'N5 mitades': 0.86, 'N8 a +700 ISI': 2.6}, 'cumple': ok, 'estado': 'dentro' if ok else 'fuera'}
        if not ok: C = False
    info = {k: s.get(k) for k in ('V_base_mV', 'reobase_pA', 'n_350', 'lat_primer_s_350', 'pico_mV', 'dvdt_max_Vs', 'tau2_rapida_ms', 't63_ms_mediana')}
    # P2-36: R y τ con ruido. Sin ruido, un RC puro sale exacto (matematicas/rc_ruido_salman.py); con ruido, la R por escalón se dispersa y la τ de una
    # exponencial sube (ajuste de 200 ms con ruido lento). Pasa igual en las células (mismo código): N5 y N8, las más ruidosas, tienen R de 63–151 y 25–126 MΩ.
    # Para que la comparación sea justa: ruido de la base como el de Salman (sd en 5–65 ms: 0,08–0,56 mV, mediana 0,17) y ≥ 12 escalones negativos.
    sdb = float(np.mean([b['V_base_sd_mV'] for b in res_m])); nneg = s.get('n_escalones_negativos', 0)
    info['V_base_sd_modelo'] = round(sdb, 3); info['V_base_sd_7'] = [0.08, 0.56]; info['n_escalones_negativos'] = nneg
    avisos = []
    if sdb > 0.56: avisos.append(f'ruido de la base {sdb:.2f} mV > el de cualquiera de las 7 (≤ 0,56): R y τ medidas salen dispersas y τ alta (P2-36)')
    if nneg < 12: avisos.append(f'solo {nneg} escalones negativos (las 7: 4–34, mediana 17): R y τ poco fiables; más semillas (P2-36)')
    if avisos: info['AVISO_pasivo'] = avisos
    info['V_base_7_corregida'] = [round(E['V_base_mV']['min'] - LJP, 2), round(E['V_base_mV']['max'] - LJP, 2)]   # ± 2 mV; con −60 pA puestos
    info['pico_7_corregido'] = [round(E['pico_mV']['min'] - LJP, 2), round(E['pico_mV']['max'] - LJP, 2)]
    return {'C_dentro': C, 'pasivo_por_construccion': calibrado, 'filas': filas, 'informa': info, 'resumen_modelo': s}


def verificar():
    """La medida de aquí (analizar_barridos) frente a la del investigador (S.analizar_archivo) en los .abf de las 7: deben ser idénticas."""
    import pyabf
    J, cel, *_ = datos_salman(); dif = 0; n = 0
    for c in cel:
        ruta = os.path.join(EQ, c['hoja_archivo'])
        if not os.path.exists(ruta): print('falta', ruta); continue
        ref = S.analizar_archivo(ruta, None, None)['barridos_res']
        a = pyabf.ABF(ruta); bars = []; t0 = t1 = None
        crudos = [S.leer_barrido(a, s) for s in range(a.sweepCount)]
        for res, v, cc, fs in crudos:
            if res['_i0'] is not None: t0, t1 = res['_i0'], res['_i1']
        for res, v, cc, fs in crudos:
            if res['_i0'] is None: res['_i0'], res['_i1'] = t0, t1
            bars.append((res, v))
        mio = analizar_barridos(bars)
        for x, y in zip(mio, ref):
            for k in set(x) | set(y):
                n += 1
                if json.dumps(x.get(k)) != json.dumps(y.get(k)): dif += 1; print('DIFERENTE', c['id'], x['barrido'], k, x.get(k), y.get(k))
    print(f'verificación: {n} valores comparados, {dif} distintos')
    return dif == 0


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--verificar' in a:
        ok = verificar()
        fs_in = 40000.0
        print('filtro Bessel-4 a 1 kHz con dt 0,025 ms: |H| a 100 Hz %.4f · 1 kHz %.4f (−3 dB = 0,7071) · 2,5 kHz %.4f' % (respuesta_filtro(fs_in, 100), respuesta_filtro(fs_in, 1000), respuesta_filtro(fs_in, 2500)))
        sys.exit(0 if ok else 1)
    entrada = [x for x in a if x.endswith('.json') and (a.index(x) == 0 or a[a.index(x) - 1] != '--json')][0]
    M = json.load(open(entrada)); filtrar = '--sin-filtro' not in a
    J, cel, E, env, disp = datos_salman()
    res_m = barridos_modelo(M, filtrar)
    P = puntuar(res_m, bool(M.get('pasivo_calibrado_con_salman')), J, cel, E, env, disp)
    print(f"C (Salman, 7 Full de la hoja) · modelo {M.get('modelo')} · {'filtrado 1 kHz + 5 kHz' if filtrar else 'SIN filtro (solo verificación)'} · {len(M['barridos'])} barridos")
    for k, f in P['filas'].items():
        m = f['modelo'] if not isinstance(f['modelo'], dict) else json.dumps(f['modelo'])
        print(f"  {'✓' if f['cumple'] else '✗'} {f['que']}: modelo {m} · banda {json.dumps(f.get('banda'))} · {f['estado']}")
    print(f"  informa: {json.dumps(P['informa'])}")
    for x in P['informa'].get('AVISO_pasivo', []): print('  AVISO', x)
    print(f"C {'DENTRO DEL RANGO' if P['C_dentro'] else 'FUERA'}" + (' (τ y R por construcción: no cuentan como acierto)' if P['pasivo_por_construccion'] else ''))
    sal = a[a.index('--json') + 1] if '--json' in a else os.path.join(EQ, 'banco', 'registros', 'm2', f"puntuacion_salman_{M.get('modelo', 'modelo')}_{datetime.datetime.now().strftime('%Y%m%d-%H%M%S')}.json")
    P.pop('resumen_modelo') if '--breve' in a else None
    json.dump({'fecha': datetime.datetime.now().isoformat(), 'entrada': os.path.abspath(entrada), 'filtrado': filtrar, **P}, open(sal, 'w'), indent=1, default=float)
    print('→', os.path.relpath(sal, EQ))
