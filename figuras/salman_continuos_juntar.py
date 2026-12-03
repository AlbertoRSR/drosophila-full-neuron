#!/usr/bin/env python3
"""Junta banco/salman_continuos/*.json (de figuras/salman_continuos.py) → banco/salman_continuos.json.

Uso: python3 -I figuras/salman_continuos_juntar.py <equipo>
Solo lee los JSON propios (no los .abf). Investigador, misión 2, tanda 1b (27/11/2026).

Qué hace, por archivo y por célula:
- EVENTOS: no hay marca del olor ni de la luz (IN 4/IN 5 planos), así que se buscan en el voltaje:
  mediana cada 100 ms; base = mediana de los 3 s anteriores; un evento empieza cuando la traza sube
  ≥ 3 mV sobre la base y sigue ≥ 2 mV en los 2 tramos siguientes, y acaba cuando baja de 1,5 mV.
  Si dura 0,3–3 s es un «transitorio» (candidato a olor o luz de 1 s, Salman: «for 1 second»);
  si dura > 3 s es un «escalón sostenido» (probable corriente puesta a mano). Lo mismo hacia abajo.
- REPOSO (A1): disparos/s fuera de eventos y de escalones sostenidos, con la traza válida.
- RESPUESTA (A2–A3, como banco/f3/puntuacion_red.js): tasa con ventana Hanning de 150 ms centrada,
  cada 1 ms; pico en el evento; arranque = primer instante en que la tasa llega a 5 Hz; tasas a
  arranque + 0,30 y + 0,55 s; sostenida desde arranque + 1,3 s hasta el final del evento (si cabe).
"""
import glob
import json
import os
import sys

import numpy as np

EQ = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
SUBE, SIGUE, BAJA = 3.0, 2.0, 1.5
BASE_S = 3.0
V_ENTERA = -30.0           # mV: por encima, registro sin célula entera (sello o célula perdida); se excluye
OLOR_DV = (3.0, 15.0)      # mV: transitorio candidato a olor (los de 20–90 mV son artefactos o corriente a mano)
CUADRADO_SD = 0.3          # mV: meseta plana (sd de las medianas de 100 ms) = pulso de corriente, no olor
OLOR_DUR = (0.3, 2.0)      # s (Salman: pulsos de olor de 1 s, 2–3 veces por protocolo)
HOJA7 = ['2023-N4', '2023-N5', '2023-N6', '2023-N7', '2023-N8', '2023-N9', '2023-n10']


def r(x, n=3):
    return None if x is None or not np.isfinite(x) else round(float(x), n)


def hanning(ts, a, z):
    """Tasa (Hz) de los tiempos ts (s) de a a z (s) cada 1 ms, Hanning de 150 ms centrada."""
    t = np.arange(a, z + 1e-9, 0.001)
    out = np.zeros_like(t)
    for s in ts:
        d = np.abs(t - s)
        m = d < 0.075
        out[m] += 0.5 * (1 + np.cos(np.pi * (t[m] - s) / 0.075)) / 0.075
    return t, out


def eventos(v100):
    v = np.array([np.nan if x is None else x for x in v100], float)
    nb = int(BASE_S / 0.1)
    ev = []
    i = nb
    while i < len(v) - 3:
        base = np.nanmedian(v[i - nb:i]) if np.isfinite(v[i - nb:i]).sum() >= nb // 2 else np.nan
        if not np.isfinite(base) or not np.isfinite(v[i]):
            i += 1
            continue
        for signo in (1, -1):
            d = signo * (v[i:i + 3] - base)
            if d[0] >= SUBE and np.all(d[1:] >= SIGUE):
                j = i
                while j < len(v) and np.isfinite(v[j]) and signo * (v[j] - base) >= BAJA:
                    j += 1
                dur = (j - i) * 0.1
                seg = signo * (v[i:j] - base)
                pl = v[i:j]
                ev.append({'meseta_sd_mV': r(float(np.nanstd(pl)), 3), 't_ini_s': r(i * 0.1, 1), 'dur_s': r(dur, 1), 'signo': signo,
                           'tipo': 'transitorio' if dur <= 3.0 else 'sostenido',
                           'V_base_mV': r(base, 2), 'dV_max_mV': r(signo * float(np.nanmax(seg)), 2),
                           'dV_medio_mV': r(signo * float(np.nanmean(seg)), 2),
                           'termina_en_hueco': bool(j < len(v) and not np.isfinite(v[j]))})
                i = j
                break
        else:
            i += 1
            continue
    return ev


def medir_respuesta(ts, t0, t1):
    """A2–A3 sobre los disparos ts (s) de un evento [t0, t1] (s)."""
    t, h = hanning(ts, t0 - 0.1, t1 + 0.5)
    en = (t >= t0) & (t <= t1 + 0.2)
    pico = float(h[en].max()) if en.any() else 0.0
    tp = float(t[en][np.argmax(h[en])]) - t0 if en.any() else None
    arr = np.flatnonzero((h >= 5.0) & (t >= t0 - 0.1))
    if not len(arr):
        return {'pico_Hz': r(pico, 2), 't_pico_s': r(tp), 'arranque_s': None}
    ta = float(t[arr[0]])

    def a(x):
        k = int(round((x - t[0]) / 0.001))
        return float(h[k]) if 0 <= k < len(h) else None
    sost = None
    if ta + 1.3 < t1:
        m = (t >= ta + 1.3) & (t <= t1)
        sost = float(h[m].mean())
    return {'pico_Hz': r(pico, 2), 't_pico_s': r(tp), 'arranque_s': r(ta - t0),
            'r300_Hz': r(a(ta + 0.30), 2), 'r550_Hz': r(a(ta + 0.55), 2),
            'sostenida_Hz': r(sost, 2), 'cociente_sost_pico': r(sost / pico, 3) if sost is not None and pico > 0 else None}


def main():
    archivos = sorted(glob.glob(os.path.join(EQ, (sys.argv[2] if len(sys.argv) > 2 else 'banco/salman_continuos') + '/*.json')))
    por_cel = {}
    for f in archivos:
        d = json.load(open(f))
        if d['duracion_s'] < 5 or d['fraccion_valida'] < 0.5:
            continue
        ev = eventos(d['V_mediana_100ms'])
        ts = np.array(d['t_disparos_s'])
        v100 = np.array([np.nan if x is None else x for x in d['V_mediana_100ms']], float)
        valido = np.isfinite(v100)
        # máscara de reposo: válido, fuera de eventos (+0,5 s de margen) y fuera de los 3 s iniciales
        rep = valido.copy()
        rep[:int(BASE_S / 0.1)] = False
        for e in ev:
            a0 = int(e['t_ini_s'] / 0.1)
            a1 = int((e['t_ini_s'] + e['dur_s'] + 0.5) / 0.1)
            rep[a0:a1] = False
            e_ts = ts[(ts >= e['t_ini_s']) & (ts < e['t_ini_s'] + e['dur_s'] + 0.5)]
            e['n_disparos'] = int(len(e_ts))
            if e['tipo'] == 'transitorio' and e['signo'] == 1:
                e['respuesta'] = medir_respuesta(e_ts, e['t_ini_s'], e['t_ini_s'] + e['dur_s'])
        t_rep = rep.sum() * 0.1
        bins = (ts / 0.1).astype(int)
        n_rep = int(sum(1 for b in bins if b < len(rep) and rep[b]))
        tr = [e for e in ev if e['tipo'] == 'transitorio' and e['signo'] == 1]
        ent = {'archivo': d['archivo'], 'fecha': d['fecha'], 'duracion_s': d['duracion_s'],
               'fraccion_valida': d['fraccion_valida'], 'cociente_Imscaled_Vm': d['cociente_Imscaled_Vm'],
               'IN4_rango_V': d['IN4_rango_V'], 'IN5_rango_V': d['IN5_rango_V'], 'dac_mantenimiento': d['dac_mantenimiento'],
               'n_disparos_total': d['n_disparos'],
               'reposo_s': r(t_rep, 1), 'reposo_disparos': n_rep,
               'reposo_Hz': r(n_rep / t_rep, 3) if t_rep > 0 else None,
               'reposo_V_mediana_mV': r(np.nanmedian(v100[rep]), 2) if rep.any() else None,
               'reposo_V_rango_mV': [r(np.nanpercentile(v100[rep], 5), 1), r(np.nanpercentile(v100[rep], 95), 1)] if rep.any() else None,
               'eventos': ev,
               'n_transitorios_arriba': len(tr),
               'intervalos_entre_transitorios_s': [r(b['t_ini_s'] - a['t_ini_s'], 1) for a, b in zip(tr, tr[1:])],
               'umbral_mV_mediana': r(np.median([x for x in d['umbral_mV'] if x is not None]), 2) if any(x is not None for x in d['umbral_mV']) else None,
               'pico_mV_mediana': r(np.median(d['pico_mV']), 2) if d['pico_mV'] else None,
               'prominencia_mV_mediana': r(np.median(d['prominencia_mV']), 2) if d['prominencia_mV'] else None,
               'dvdt_max_Vs_mediana': r(np.median(d['dvdt_max_Vs']), 1) if d['dvdt_max_Vs'] else None}
        # ¿célula entera? Con el sello sin abrir (o la célula perdida) el «voltaje» está cerca de 0 mV
        ent['celula_entera'] = ent['reposo_V_mediana_mV'] is not None and ent['reposo_V_mediana_mV'] < V_ENTERA
        for e in ev:
            e['olor_probable'] = bool(ent['celula_entera'] and e['tipo'] == 'transitorio' and e['signo'] == 1
                                      and OLOR_DV[0] <= e['dV_max_mV'] <= OLOR_DV[1] and OLOR_DUR[0] <= e['dur_s'] <= OLOR_DUR[1]
                                      and not e['termina_en_hueco'] and e['meseta_sd_mV'] >= CUADRADO_SD)
            e['cuadrado'] = bool(e['tipo'] == 'transitorio' and e['meseta_sd_mV'] < CUADRADO_SD)
        por_cel.setdefault(d['celula'], []).append(ent)
    celulas = []
    for c, fs_todos in sorted(por_cel.items()):
        fs = [f for f in fs_todos if f['celula_entera']]
        t_rep = sum(f['reposo_s'] or 0 for f in fs)
        n_rep = sum(f['reposo_disparos'] for f in fs)
        tr = [(f['archivo'], e) for f in fs for e in f['eventos'] if e.get('olor_probable')]
        resp = [e['respuesta'] for _, e in tr if e.get('respuesta')]
        vs = [f['reposo_V_mediana_mV'] for f in fs if f['reposo_V_mediana_mV'] is not None]
        celulas.append({
            'id': c, 'en_hoja7': c in HOJA7, 'archivos': fs_todos,
            'archivos_celula_entera': [f['archivo'] for f in fs],
            'archivos_excluidos_sin_celula_entera': [f['archivo'] for f in fs_todos if not f['celula_entera']],
            'A1_reposo_Hz': r(n_rep / t_rep, 3) if t_rep > 0 else None, 'reposo_total_s': r(t_rep, 1), 'reposo_disparos': n_rep,
            'reposo_V_mediana_mV': r(np.median(vs), 2) if vs else None,
            'n_transitorios_arriba': len(tr),
            'transitorios_t_ini_s': [(os.path.basename(a), e['t_ini_s']) for a, e in tr],
            'transitorios_V_base_mV': [e['V_base_mV'] for _, e in tr],
            'transitorios_dV_mV': [e['dV_max_mV'] for _, e in tr],
            'transitorios_dV_medio_mV': [e['dV_medio_mV'] for _, e in tr], 'transitorios_dur_s': [e['dur_s'] for _, e in tr],
            'transitorios_con_disparo': sum(1 for _, e in tr if e['n_disparos'] > 0),
            'transitorios_disparos': [e['n_disparos'] for _, e in tr],
            'A2_pico_Hz_max': max((x['pico_Hz'] for x in resp), default=0.0),
            'A2_pico_Hz_mediana': r(np.median([x['pico_Hz'] for x in resp]), 2) if resp else None,
            'n_sostenidos': sum(1 for f in fs for e in f['eventos'] if e['tipo'] == 'sostenido'),
            'sostenidos': [(os.path.basename(f['archivo']), e['t_ini_s'], e['dur_s'], e['signo'] * abs(e['dV_max_mV']), e['n_disparos'])
                           for f in fs for e in f['eventos'] if e['tipo'] == 'sostenido'],
        })
    out = {'que': 'Registros continuos «Opto_odor_stim_new» de las Full de Salman 2026 (in vivo, 50 kHz, voltaje)',
           'marca': '🟢 medido en los .abf de OSF; eventos detectados en el voltaje (no hay marca del estímulo): su origen (olor, luz o corriente) es ⚪',
           'metodo': {'disparo': 'P2-11 por forma, a 10 kHz (media de 5 muestras)', 'eventos': __doc__.split('Qué hace')[1].strip()},
           'celulas': celulas}
    with open(os.path.join(EQ, sys.argv[3] if len(sys.argv) > 3 else 'banco/salman_continuos.json'), 'w') as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1)
    for c in celulas:
        print(c['id'], 'hoja' if c['en_hoja7'] else 'extra', 'A1', c['A1_reposo_Hz'], 'en', c['reposo_total_s'], 's', 'Vrep', c['reposo_V_mediana_mV'],
              '| olor?', c['n_transitorios_arriba'], 'dV', c['transitorios_dV_mV'][:8], 'dur', c['transitorios_dur_s'][:8],
              'disp', c['transitorios_disparos'][:8], 'picoHz', c['A2_pico_Hz_max'], '| sost', c['n_sostenidos'])


if __name__ == '__main__':
    main()
