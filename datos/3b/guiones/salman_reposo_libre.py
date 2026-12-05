"""M3B-23: reposo LIBRE de las Full de Salman (registros con sostén 0: protocolo «Opto_odor_stim_new», sin corriente inyectada
según la cabecera; 50 kHz). REGLA FIJA (director, M3B-23):
  * canal de voltaje: «10_Vm» (mV; canal 1). El canal 0 «Im_scaled» (rotulado pA) también lleva un voltaje (matemático): se da
    aparte como variante, no se usa;
  * se pasa a 5 kHz tomando una muestra de cada 10 (como medidas.js → a5kHz con 0,2 ms exactos);
  * disparos = detectar() del examen (copia literal de banco/m3b/fase0/salman_leer.py, vía extraer_salman.py); tiempo = pico;
  * máscara de RÁFAGAS ENTERAS = medidas.js → mascaraRafagas() (M3B-12), traducida aquí línea a línea;
  * por archivo: mediana de las muestras no tapadas; por célula: mediana de TODAS sus muestras no tapadas (registros ≥ 1 s);
    entre células: mediana y DE (σ_entre_células).
  * NO se calcula ni se guarda ningún rasgo de disparo (bloque S): los disparos solo sirven para la máscara.
Uso: ~/jarvis-hud/fly/atlas/venv/bin/python -I salman_reposo_libre.py   Salida: ../ajuste/salman_reposo_libre.json
Documentalista, misión 3 bis, 2026-12-04."""
import glob, json, os, sys, importlib.util
import numpy as np, pyabf
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
# detectar() literal del examen (está copiada en extraer_salman.py; se carga solo la función, sin ejecutar ese guion)
src = open(os.path.join(os.path.dirname(__file__), 'extraer_salman.py')).read()
ini = src.index('def detectar(y):'); fin = src.index('# ----', ini)
ns = {'np': np, 'FS': 5.0}; exec(src[ini:fin], ns); detectar = ns['detectar']

def mascara_rafagas(v, c, ts):
    """Traducción de medidas.js → mascaraRafagas(v, c, ts) (c = ms por muestra, ts en ms)."""
    malo = np.zeros(len(v), bool); grupos = []
    for x in sorted(ts):
        if grupos and x - grupos[-1][-1] < 300: grupos[-1].append(x)
        else: grupos.append([x])
    for g in grupos:
        i0 = max(0, int(np.floor((g[0] - 300) / c))); i1 = max(0, int(np.floor((g[0] - 60) / c)))
        pre = v[i0:i1]
        base = float(np.sort(pre)[len(pre) // 2]) if len(pre) else float(v[i1])
        m = float(pre.mean()) if len(pre) else base
        dp = float(np.sqrt(np.mean((pre - m) ** 2))) if len(pre) > 1 else 0.0
        tol = max(dp, 0.5)
        k = int(np.ceil((g[-1] + 60) / c)); kmax = min(len(v) - 1, int(np.ceil((g[-1] + 2000) / c)))
        while k < kmax and abs(v[k] - base) > tol: k += 1
        malo[i1:min(k, len(v) - 1) + 1] = True
    return malo

def celula_de(rel):
    p = rel.split('/')
    return ('ABAF-' + p[-2]) if 'salman-abf/' in rel else ('5HT-' + p[-3].split()[0])
fs = sorted(glob.glob(os.path.join(EQ, 'descargas/salman-abf/extraido/ABAF/*/*.abf')) + glob.glob(os.path.join(EQ, 'descargas/salman-abf-5ht/extraido/*/*/*/*.abf')))
arch, pool, pool0 = [], {}, {}
for f in fs:
    try: a = pyabf.ABF(f)
    except Exception: continue
    if not a.protocol.startswith('Opto_odor') or a.sweepLengthSec < 1.0: continue
    if any(abs(h) > 1e-9 for h in a.holdingCommand): continue
    rel = os.path.relpath(f, EQ); c = celula_de(rel); paso = int(round(a.sampleRate / 5000))
    res = {'archivo': rel, 'celula': c, 'dur_s': round(a.sweepLengthSec, 2)}
    for ch, nombre in ((1, '10_Vm'), (0, 'Im_scaled')):
        a.setSweep(0, channel=ch); v = a.sweepY[::paso].astype(float)
        ts = [q['i_pico'] / 5.0 for q in detectar(v)]
        malo = mascara_rafagas(v, 0.2, ts); libre = v[~malo]
        res[nombre] = {'mediana_mV': round(float(np.median(libre)), 2), 'fraccion_tapada': round(float(malo.mean()), 3)}
        (pool if ch == 1 else pool0).setdefault(c, []).append(libre)
    arch.append(res)
def resumen(P):
    cel = {c: round(float(np.median(np.concatenate(v))), 2) for c, v in sorted(P.items())}
    x = np.array(list(cel.values()))
    return cel, {'n_celulas': len(x), 'mediana_mV': round(float(np.median(x)), 2), 'media_mV': round(float(x.mean()), 2),
                 'DE_entre_celulas_mV': round(float(x.std(ddof=1)), 2), 'min': float(x.min()), 'max': float(x.max())}
cel, ent = resumen(pool); cel0, ent0 = resumen(pool0)
out = {'dato': 'Reposo libre (sostén 0) de las Full de Salman: mediana del voltaje sin ráfagas',
       'fuente': 'ABF en bruto de Salman, protocolo «Opto_odor_stim_new» (sostén 0 en la cabecera); canal «10_Vm»',
       'guion': 'datos/3b/guiones/salman_reposo_libre.py',
       'marca': '🟢 de origen, ⚪ de uso: tipo no verificado (M3B-13 c); LJP −13 mV supuesto (no aplicado aquí: mV del archivo); corriente 0 no comprobable (no hay canal de corriente fiable)',
       'valor_mV_sin_corregir_LJP': ent['mediana_mV'], 'sigma_entre_celulas_mV': ent['DE_entre_celulas_mV'],
       'valor_mV_con_LJP_-13_supuesto': round(ent['mediana_mV'] - 13, 2),
       'entre_celulas': ent, 'por_celula_mV': cel,
       'variante_canal_Im_scaled': {'entre_celulas': ent0, 'por_celula_mV': cel0,
                                    'nota': 'el canal 0 (rotulado pA) da otro nivel; no se usa. Diferencia con 10_Vm por célula en el JSON'},
       'por_archivo': arch,
       'aviso': 'El olor (o la luz) pudo darse durante estos registros sin quedar marcado (IN 4/IN 5 planos): la máscara de ráfagas quita las respuestas con disparos, no las despolarizaciones sin disparo.'}
json.dump(out, open(os.path.join(EQ, 'datos/3b/ajuste/salman_reposo_libre.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps({k: out[k] for k in ('valor_mV_sin_corregir_LJP', 'sigma_entre_celulas_mV', 'entre_celulas', 'por_celula_mV')}, ensure_ascii=False))
print('Im_scaled', ent0, cel0)
