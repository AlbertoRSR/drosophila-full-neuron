# ingenieria/m3_f1_salman.py — F1 paso 2 (ingeniero, 28/11/2026). C pasiva con los CANALES (resultados salman_v6_<cand>_h<HOLD>_*.json del banco,
# SIG_NS=0): traza media ΔV/ΔI de los escalones de −100 y −50 pA, filtro Bessel de 4 polos a 1 kHz, muestreo 5 kHz, ventana 0,4–450 ms y EL MISMO
# ajuste que las células reales (figuras/m3_salman_pasivo.py, ajustar). z con banco/m3/tolerancias.json bloque F1 (σ firmadas por el matemático).
# R y τ salen POR CONSTRUCCIÓN en f1s_margen (calibración declarada en ESTADO-3): informan.
# Uso: nice -n 19 timeout 300 ~/jarvis-hud/fly/atlas/venv/bin/python3 -I ingenieria/m3_f1_salman.py ~/jarvis-hud/fly/fusion/ln/equipo [desde]
import glob, json, math, os, re, sys
import numpy as np
from scipy import signal
EQ = os.path.abspath(sys.argv[1]); DESDE = sys.argv[2] if len(sys.argv) > 2 else '20261128-2000'
sys.path.insert(0, os.path.join(EQ, 'figuras'))
import m3_salman_pasivo as SP  # noqa: E402
TOL = json.load(open(os.path.join(EQ, 'banco', 'm3', 'tolerancias.json')))['F1']


def zs(m):
    return {'R': round((m['R'] - TOL['R_MOhm']['real']) / TOL['R_MOhm']['sigma_dato'], 2),
            'tau_lenta': round((m['tau_lenta'] - TOL['tau_lenta_ms']['real']) / TOL['tau_lenta_ms']['sigma_dato'], 2),
            'frac_rapida': round((m['frac_rapida'] - TOL['frac_rapida']['real']) / TOL['frac_rapida']['sigma_dato'], 2),
            'tau_rapida_log': round((math.log(m['tau_rapida']) - TOL['tau_rapida_ms_log']['real_ln']) / TOL['tau_rapida_ms_log']['sigma_dato_ln'], 2)}


out = {}
for f in sorted(glob.glob(os.path.join(EQ, 'banco', 'resultados', 'salman_v6_*.json'))):
    m_ = re.search(r'salman_v6_(.+?)_h(-?\d+)(?:_.*)?_(\d{8}-\d{6}-[0-9a-f]{6})\.json$', os.path.basename(f))
    if not m_ or m_.group(3) < DESDE: continue
    cand, hold = m_.group(1), int(m_.group(2))
    d = json.load(open(f)); dt = d['dt_ms']; fs = 1 / dt
    neg = [b for b in d['barridos'] if b['dI_pA'] in (-100, -50)]
    if not neg: continue
    i0 = int(round(neg[0]['t_ini_ms'] / dt)); i1 = int(round(neg[0]['t_fin_ms'] / dt))
    trs = []
    for b in neg:
        v = np.array(b['v'], float); base = v[i0 - int(20 / dt):i0].mean()
        trs.append((v - base) / b['dI_pA'] * 1000.0)   # MΩ
    T = np.mean(trs, axis=0)
    bb, aa = signal.bessel(4, 1.0, btype='low', fs=fs, norm='mag'); Tf = signal.lfilter(bb, aa, T)
    paso = int(round(0.2 / dt)); k = np.arange(0, len(Tf), paso); ts = (k - i0) * dt; ys = Tf[k]
    sel = (ts >= SP.SALTO_MS) & (ts < SP.VENT_ON_MS)
    aj = SP.ajustar(ts[sel], ys[sel])
    R = float(T[i1 - int(100 / dt):i1].mean())
    pos = [b for b in d['barridos'] if 0 < b['dI_pA'] <= 100]
    Rpos = None
    if pos:
        b = pos[0]; v = np.array(b['v'], float); base = v[i0 - int(20 / dt):i0].mean(); Rpos = float((v[i1 - int(100 / dt):i1].mean() - base) / b['dI_pA'] * 1000)
    disparos = {b['dI_pA']: int(((np.diff(np.sign(np.array(b['v']) + 10)) > 0).sum())) for b in d['barridos']}
    m = {'R': R, 'tau_lenta': aj['dos']['tau_lenta_ms'], 'tau_rapida': aj['dos']['tau_rapida_ms'], 'frac_rapida': aj['dos']['frac_rapida'], 'dAIC': aj['dAIC_1menos2']}
    out[f'{cand}_h{hold}'] = {'archivo': os.path.basename(f), 'medidas': {k2: (round(v2, 3) if isinstance(v2, float) else v2) for k2, v2 in m.items()}, 'z': zs(m),
                              'R_pos_sobre_R_neg': round(Rpos / R, 3) if Rpos else None, 'disparos_por_dI': disparos}
    print(cand, hold, json.dumps(out[f'{cand}_h{hold}'], ensure_ascii=False), flush=True)
json.dump(out, open(os.path.join(EQ, 'ingenieria', 'm3_f1_salman.json'), 'w'), ensure_ascii=False, indent=1)
