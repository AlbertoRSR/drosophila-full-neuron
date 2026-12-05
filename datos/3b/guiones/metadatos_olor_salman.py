"""SOLO METADATOS de los canales IN 4 e IN 5 de los registros «Opto_odor_stim_new» de Salman (M3B-13 b).
No se lee el canal de voltaje (10_Vm) ni el de corriente (Im_scaled): solo los canales 2 y 3 (en V), para saber si hay olor
(pulsos), cuántos, cuánto duran y a qué nivel. Umbral de pulso: la mitad entre el mínimo y el máximo del canal (si el canal
varía > 0,5 V; si no, «plano»).
Uso: ~/jarvis-hud/fly/atlas/venv/bin/python -I metadatos_olor_salman.py  → ../comprobacion/identidad/olor_metadatos.json
Documentalista, misión 3 bis, 2026-12-04."""
import glob, json, os
import numpy as np, pyabf
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
fs = sorted(glob.glob(os.path.join(EQ, 'descargas/salman-abf/extraido/ABAF/*/*.abf')) + glob.glob(os.path.join(EQ, 'descargas/salman-abf-5ht/extraido/*/*/*/*.abf')))
out = []
for f in fs:
    try: a = pyabf.ABF(f)
    except Exception as e:
        out.append({'archivo': os.path.relpath(f, EQ), 'error': str(e)}); continue
    if not a.protocol.startswith('Opto_odor'): continue
    fila = {'archivo': os.path.relpath(f, EQ), 'dur_s': round(a.sweepLengthSec, 3), 'fs_Hz': a.sampleRate, 'adc': list(zip(a.adcNames, a.adcUnits)), 'canales': {}}
    for ch in (2, 3):
        a.setSweep(0, channel=ch); y = a.sweepY
        lo, hi = float(np.percentile(y, 0.5)), float(np.percentile(y, 99.5))
        r = {'nombre': a.adcNames[ch], 'min_V': round(lo, 3), 'max_V': round(hi, 3)}
        if hi - lo > 0.5:
            on = y > (lo + hi) / 2
            ed = np.diff(on.astype(int)); sub = np.nonzero(ed == 1)[0]; baj = np.nonzero(ed == -1)[0]
            if len(baj) and len(sub) and baj[0] < sub[0]: baj = baj[1:]
            n = min(len(sub), len(baj))
            dur = (baj[:n] - sub[:n]) / a.sampleRate
            r.update(n_pulsos=int(n), inicio_s=[round(x / a.sampleRate, 3) for x in sub[:n]][:40], duracion_s=[round(float(x), 3) for x in dur][:40],
                     niveles_V_en_pulso=sorted({round(float(np.median(y[s:b])), 2) for s, b in zip(sub[:n], baj[:n])}))
        else:
            r['estado'] = 'plano'
        fila['canales'][str(ch)] = r
    out.append(fila)
json.dump({'que': 'Metadatos de IN 4 / IN 5 (sin respuesta de la célula)', 'guion': 'datos/3b/guiones/metadatos_olor_salman.py', 'registros': out},
          open(os.path.join(EQ, 'datos/3b/comprobacion/identidad/olor_metadatos.json'), 'w'), ensure_ascii=False, indent=1)
for r in out:
    if 'error' in r: print('ERR', r['archivo']); continue
    c = r['canales']; print(r['archivo'].split('/')[-3:], r['dur_s'], {k: (v.get('n_pulsos'), v.get('duracion_s', [])[:3], v.get('niveles_V_en_pulso'), v.get('estado')) for k, v in c.items()})
