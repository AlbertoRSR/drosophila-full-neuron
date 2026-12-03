# Junta fichas, pizarra, diario y puntuación del equipo en UN documento (.sync/estado.json) para el laboratorio de Alberto.
# Imprime una huella; si no cambia, no hace falta subirlo.
import json, glob, os, hashlib, datetime, re
E = os.path.dirname(os.path.abspath(__file__)); os.makedirs(E + '/.sync', exist_ok=True)
def lee(p):
    try: return json.load(open(p))
    except Exception: return None
puestos = {}
for p in glob.glob(E + '/estado/*.json'):
    d = lee(p)
    if isinstance(d, dict): puestos[d.get('rol') or os.path.basename(p)[:-5]] = {k: str(d.get(k, ''))[:300] for k in ('estado', 'tarea', 'ultimo', 'hora')}
notas = []
for p in sorted(glob.glob(E + '/pizarra/*.json')):
    d = lee(p)
    if isinstance(d, dict) and d.get('id'):
        notas.append({'id': str(d['id']), 'autor': d.get('autor', ''), 'tipo': d.get('tipo', 'idea'), 'titulo': str(d.get('titulo', ''))[:90], 'texto': str(d.get('texto', ''))[:1500],
                      'estado': d.get('estado', 'abierta'), 'enlaces': [str(x) for x in (d.get('enlaces') or [])][:12], 'archivo': str(d.get('archivo', ''))[:200], 'hora': d.get('hora', '')})
notas.sort(key=lambda n: n['hora'] or '')
diario = []
if os.path.exists(E + '/DIARIO.md'):
    for l in open(E + '/DIARIO.md'):
        m = re.match(r'^\s*-?\s*(\d{4}-\d\d-\d\d \d\d:\d\d|\d\d:\d\d)\s*\|\s*(\w+)\s*\|\s*(.+)$', l.strip())
        if m: diario.append({'hora': m.group(1)[-5:], 'rol': m.group(2).lower(), 'texto': m.group(3)[:300]})
diario = diario[-150:]
dudas = []
for p in sorted(glob.glob(E + '/dudas/D-*.json')):
    d = lee(p)
    if isinstance(d, dict) and d.get('id'):
        dudas.append({k: str(d.get(k, ''))[:6000] for k in ('id', 'rol', 'titulo', 'resumen', 'texto', 'informe', 'estado', 'respuesta', 'respondida_por', 'hora', 'hora_respuesta')})
pun = lee(E + '/banco/puntuacion.json'); pun = pun if isinstance(pun, list) else []
monitor = {}
rt = lee(E + '/banco/real_traza.json')
if isinstance(rt, dict) and rt.get('T'):
    T, lo, hi = rt['T'], rt['lo'], rt['hi']
    monitor['real'] = [[round(T[k], 3), round((lo[k] + hi[k]) / 2, 2)] for k in range(len(T)) if -0.5 <= T[k] <= 7.5]
ut = lee(E + '/banco/ultima_traza.json')
if isinstance(ut, dict) and ut.get('t'):
    tt, vv = ut['t'], ut['v']
    monitor['modelo'] = [[round(tt[k], 3), round(vv[k], 2)] for k in range(0, len(tt), 2) if vv[k] is not None]
    monitor['etiqueta'] = str(ut.get('etiqueta', ''))[:60]; monitor['resumen'] = str(ut.get('resumen', ''))[:120]; monitor['hora'] = str(ut.get('hora', ''))

# simulaciones en el PC de Alberto (para la pantalla del técnico)
import time as _t
def _corto(j):
    sc = os.path.basename(str(j.get('script', '')))
    env = ' '.join(f'{k}={v}' for k, v in (j.get('env') or {}).items())[:70]
    return sc, env
sims = {'pc': {}, 'en_curso': [], 'cola': 0, 'recientes': [], 'por_hora': [0] * 24, 'hoy': 0, 'media_seg': None}
R = E + '/remoto'; ahora = _t.time()
lat = lee(R + '/.latido')
if isinstance(lat, dict):
    sims['pc'] = {'conectado': ahora - float(lat.get('t', 0)) < 90, 'hace': int(ahora - float(lat.get('t', 0))), 'nucleos': lat.get('nucleos'), 'activos': lat.get('activos')}
for p in sorted(glob.glob(R + '/en_curso/*.json')):
    j = lee(p) or {}; sc, env = _corto(j)
    sims['en_curso'].append({'id': j.get('id', '')[-6:], 'script': sc, 'env': env, 'seg': int(ahora - j['empezado']) if j.get('empezado') else None})
sims['en_curso'].sort(key=lambda x: -(x['seg'] or 0))
sims['cola'] = len(glob.glob(R + '/cola/*.json'))
hs = []
for p in glob.glob(R + '/hechos/*.json'):
    try: hs.append((os.path.getmtime(p), p))
    except OSError: pass
hs.sort(reverse=True)
hoy0 = datetime.datetime.now().replace(hour=0, minute=0, second=0).timestamp()
for m, p in hs:
    if m < ahora - 86400: break
    sims['por_hora'][23 - min(23, int((ahora - m) // 3600))] += 1
    if m >= hoy0: sims['hoy'] += 1
segs = []
for m, p in hs[:14]:
    d = lee(p) or {}; c = lee(R + '/cola/' + os.path.basename(p)) or {}
    sc = os.path.basename(str(d.get('script', ''))) or ''
    sims['recientes'].append({'id': str(d.get('id', ''))[-6:], 'seg': d.get('segundos'), 'codigo': d.get('codigo'), 'hora': datetime.datetime.fromtimestamp(m).strftime('%H:%M'),
                              'cancelada': d.get('equipo') == 'cancelada', 'salida': str(d.get('salida', '')).strip().splitlines()[-1][:90] if str(d.get('salida', '')).strip() else ''})
    if isinstance(d.get('segundos'), (int, float)): segs.append(d['segundos'])
if segs: sims['media_seg'] = int(sum(segs) / len(segs))
chat = []
try:
    for l in open(E + '/chat/chat.jsonl').read().splitlines()[-80:]:
        try: chat.append(json.loads(l))
        except Exception: pass
except Exception: pass
lim = lee(E + '/.sync/limite.json'); lim = lim if isinstance(lim, dict) else {}
doc = {'puestos': puestos, 'notas': notas[-120:], 'diario': diario, 'puntuacion': pun[:8], 'dudas': dudas[-30:], 'monitor': monitor, 'sims': sims, 'chat': chat, 'limite': lim}
h = hashlib.sha1(json.dumps(doc, sort_keys=True).encode()).hexdigest()[:12]
doc['actualizado'] = datetime.datetime.now().strftime('%d/%m %H:%M')
json.dump(doc, open(E + '/.sync/estado.json', 'w'), ensure_ascii=False)
print(h, len(json.dumps(doc)))
