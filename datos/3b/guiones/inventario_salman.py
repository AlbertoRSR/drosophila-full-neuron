"""Inventario de TODOS los ABF de Salman (descargas/salman-abf y salman-abf-5ht, solo carpetas «Pre»):
protocolo, barridos, duración, muestreo, canales y unidades, holding, épocas del DAC, comentarios.
Uso: ~/jarvis-hud/fly/atlas/venv/bin/python -I inventario_salman.py   (pyabf 2.3.8, numpy)
Salida: ../salman_inventario.json. Documentalista, misión 3 bis, 2026-12-04."""
import glob, json, os, sys
import pyabf
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
RAIZ = os.path.join(EQ, 'datos', '3b')
pat = [os.path.join(EQ, 'descargas/salman-abf/extraido/ABAF/*/*.abf'),
       os.path.join(EQ, 'descargas/salman-abf-5ht/extraido/*/*/*/*.abf')]
out = []
for f in sorted(sum((glob.glob(p) for p in pat), [])):
    rel = os.path.relpath(f, EQ)
    try:
        a = pyabf.ABF(f)
    except Exception as e:
        out.append({'archivo': rel, 'error_lectura': str(e)}); print('ERROR', rel, e); continue
    ep = []
    try:
        a.setSweep(0, channel=0)
        et = a.sweepEpochs
        ep = [{'tipo': t, 'p1': p1, 'p2': p2, 'nivel': lv} for t, p1, p2, lv in zip(et.types, et.p1s, et.p2s, et.levels)]
    except Exception as e:
        ep = str(e)
    niveles = []
    for s in range(a.sweepCount):
        try:
            a.setSweep(s, channel=0)
            niveles.append([round(float(x), 2) for x in a.sweepEpochs.levels])
        except Exception:
            pass
    out.append({
        'archivo': rel, 'celula': rel.split('/')[-2] if 'salman-abf/' in rel else rel.split('/')[-3],
        'conjunto': 'ABAF' if 'salman-abf/' in rel else '5HT-Pre',
        'protocolo': a.protocol, 'barridos': a.sweepCount, 'dur_barrido_s': round(a.sweepLengthSec, 4),
        'muestreo_Hz': a.sampleRate, 'canales': a.channelList, 'nombres_adc': a.adcNames, 'unidades_adc': a.adcUnits,
        'nombres_dac': a.dacNames, 'unidades_dac': a.dacUnits, 'holding_dac': [float(h) for h in a.holdingCommand],
        'fecha': str(a.abfDateTime), 'comentario': a.abfFileComment, 'tags': a.tagComments,
        'epocas_barrido0': ep, 'niveles_por_barrido': niveles,
        'modo': getattr(a, '_adcSection', None) and None,
    })
json.dump(out, open(os.path.join(RAIZ, 'salman_inventario.json'), 'w'), ensure_ascii=False, indent=1, default=str)
for r in out:
    if 'error_lectura' in r: continue
    print(r['conjunto'], r['celula'], os.path.basename(r['archivo']), r['protocolo'], r['barridos'], r['dur_barrido_s'], r['muestreo_Hz'],
          r['unidades_adc'], r['holding_dac'][:1], [e['nivel'] for e in r['epocas_barrido0']] if isinstance(r['epocas_barrido0'], list) else r['epocas_barrido0'],
          (r['niveles_por_barrido'][-1] if r['niveles_por_barrido'] else ''), repr(r['comentario'])[:30], r['tags'][:2])
