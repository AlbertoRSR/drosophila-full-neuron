#!/usr/bin/env python3
# banco/manifiesto.py — MANIFIESTO de cada corrida (técnico, 26/11/2026; misión 2, roles/tecnico.md §2).
# Lo llaman remoto/remoto.py (corridas en el PC) y banco/turno.sh (REMOTO=0, en el servidor).
# Guarda en banco/manifiestos/<id>.json: commit de git, script (ruta, sha256, y su texto si difiere del commit),
# todos los parámetros (env), semillas, corriente, duración del escalón, hora, segundos, equipo, código de salida
# y archivos escritos. Además añade una línea a banco/manifiestos/indice.jsonl (id → archivos escritos) y avisa si
# una corrida SOBRESCRIBE un archivo que ya había escrito otra (los nombres deben ser únicos: usad la variable
# CORRIDA, que remoto.py pasa a cada script con el id de la corrida).
# Un script puede declarar sus valores reales (también los que tiene por defecto) imprimiendo en stdout una línea
#   MANIFIESTO {"semillas":[1,2], "corriente_pA":50, "duracion_escalon_s":3, ...}
# que se añade tal cual al manifiesto (campo «declarado»).
import hashlib, json, os, re, subprocess, sys, time

EQUIPO = '~/jarvis-hud/fly/fusion/ln/equipo'
RAIZ = '~/jarvis-hud'
CARPETA = os.path.join(EQUIPO, 'banco', 'manifiestos')
# nombres de variable que se leen como semillas / corriente / duración (en mayúsculas; los demás van en «parametros»)
CLAVES = {
    'semillas': ('SEMILLA', 'SEMILLAS', 'SEED', 'SEEDS', 'NSEM', 'N_SEMILLAS', 'SEM0'),
    'corriente': ('I', 'I_PA', 'IPA', 'PA', 'CORRIENTE', 'CORRIENTES', 'AMP', 'I_INY'),
    'duracion_escalon': ('DUR', 'DUR_MS', 'DUR_S', 'DURACION', 'ESCALON', 'ESCALON_MS', 'ESCALON_S', 'T_ESCALON', 'OLOR_MS'),
}


def git(*args):
    """Ejecuta git en equipo/ y devuelve su salida (o '' si falla)."""
    try:
        return subprocess.run(['git', '-C', EQUIPO, *args], capture_output=True, text=True, timeout=20).stdout.strip()
    except Exception:
        return ''


def datos_del_script(script):
    """Ruta, sha256 y estado en git del script; si no coincide con el commit, guarda su texto (para repetirlo)."""
    ab = os.path.abspath(script)
    d = {'ruta': os.path.relpath(ab, RAIZ)}
    try:
        b = open(ab, 'rb').read()
        d['sha256'] = hashlib.sha256(b).hexdigest()
    except OSError:
        return d
    if ab.startswith(EQUIPO + '/'):
        rel = os.path.relpath(ab, EQUIPO)
        en_commit = git('ls-files', '--error-unmatch', rel)
        cambiado = git('status', '--porcelain', '--', rel)
        d['en_git'] = bool(en_commit)
        # misión 3 (0.2): esto es AL ENCOLAR; lo que corrió de verdad lo dice la huella del resultado («codigo_verificado»)
        d['igual_al_commit_al_encolar'] = bool(en_commit) and not cambiado
    if not d.get('igual_al_commit_al_encolar') and len(b) < 400_000:
        d['texto'] = b.decode('utf-8', 'replace')   # sin commit que lo guarde (o fuera de equipo/): se guarda aquí
    return d


def campos(env):
    """Saca semillas, corriente y duración del escalón de los parámetros (env) por nombre de variable."""
    out = {}
    for campo, nombres in CLAVES.items():
        v = {k: env[k] for k in env if k.upper() in nombres}
        out[campo] = v if v else 'no pasada (valor por defecto del script; ver «declarado» o el script)'
    return out


def antes(id_corrida, script, env, donde):
    """Manifiesto al lanzar: se escribe ya, por si la corrida no vuelve nunca."""
    os.makedirs(CARPETA, exist_ok=True)
    m = {'id': id_corrida, 'donde': donde, 'lanzado': time.strftime('%Y-%m-%d %H:%M:%S'),
         'commit': git('rev-parse', 'HEAD') or 'sin git',
         'sucio': [l for l in git('status', '--porcelain', '--untracked-files=no').split('\n') if l],
         'script': datos_del_script(script), 'parametros': dict(env), **campos(env), 'estado': 'lanzado'}
    escribir(m)
    return m


def despues(id_corrida, codigo, segundos=None, escritos=(), equipo='', salida='', maquina=None):
    """Completa el manifiesto al acabar: código, duración, archivos escritos y lo que el script declare."""
    p = os.path.join(CARPETA, id_corrida + '.json')
    try:
        m = json.load(open(p))
    except Exception:
        m = {'id': id_corrida}
    m.update({'estado': 'hecho', 'acabado': time.strftime('%Y-%m-%d %H:%M:%S'), 'codigo': codigo,
              'segundos': segundos, 'equipo': equipo, 'maquina': maquina or 'servercasa',   # misión 3 bis: PC | servercasa (turno.sh REMOTO=0 también es servercasa)
              'escritos': [os.path.relpath(os.path.join(RAIZ, e), EQUIPO) for e in escritos]})
    m['escritos_sha256'] = {e: sha_archivo(os.path.join(EQUIPO, e)) for e in m['escritos']}   # misión 3 (0.2)
    m['codigo_verificado'] = verificar_huellas(m['escritos'])
    dec = [l[len('MANIFIESTO '):] for l in (salida or '').split('\n') if l.startswith('MANIFIESTO ')]
    if dec:
        try:
            m['declarado'] = json.loads(dec[-1])
        except ValueError:
            m['declarado'] = dec[-1]
    m['sobrescribe'] = sobrescritos(m['escritos'])
    escribir(m)
    with open(os.path.join(CARPETA, 'indice.jsonl'), 'a') as f:
        f.write(json.dumps({'id': id_corrida, 'escritos': m['escritos'], 'codigo': codigo}, ensure_ascii=False) + '\n')
    if m['sobrescribe']:
        print('[manifiesto] OJO: esta corrida SOBRESCRIBE resultados de otras: ' + json.dumps(m['sobrescribe'])
              + ' (usad nombres únicos, p. ej. con la variable CORRIDA)', file=sys.stderr)
    return m


def perdido(id_corrida, motivo, intentos, historial=None):
    """La cola da la corrida por PERDIDA (remoto/remoto.py, misión 3, tarea 0.1): estado «perdido», con su motivo."""
    p = os.path.join(CARPETA, id_corrida + '.json')
    try:
        m = json.load(open(p))
    except Exception:
        m = {'id': id_corrida}
    m.update({'estado': 'perdido', 'motivo': motivo, 'intentos': intentos, 'historial_cola': historial or [],
              'acabado': time.strftime('%Y-%m-%d %H:%M:%S'), 'codigo': None})
    escribir(m)
    return m


def sha_archivo(p):
    """sha256 de un archivo (None si no existe)."""
    try:
        h = hashlib.sha256()
        with open(p, 'rb') as f:
            for b in iter(lambda: f.read(1 << 20), b''):
                h.update(b)
        return h.hexdigest()
    except OSError:
        return None


def verificar_huellas(escritos):
    """Para cada resultado JSON con «huella» (banco/huella.js): ¿cada archivo de código que cargó es IGUAL al de su
    commit_al_ejecutar? Compara el sha256 guardado con el del archivo en ese commit (git show). Sin huella: se dice."""
    out = {}
    for e in escritos:
        if not e.endswith('.json'):
            continue
        try:
            hu = json.load(open(os.path.join(EQUIPO, e))).get('huella')
        except Exception:
            hu = None
        if not isinstance(hu, dict):
            out[e] = 'sin huella (el script no usa banco/huella.js)'
            continue
        c = hu.get('commit_al_ejecutar') or ''
        iguales, distintos, fuera = 0, [], []
        for ruta, sha in (hu.get('codigo') or {}).items():
            rel = os.path.relpath(os.path.join(RAIZ, ruta), EQUIPO)
            if rel.startswith('..'):
                fuera.append(ruta)
                continue
            try:
                b = subprocess.run(['git', '-C', EQUIPO, 'show', f'{c}:{rel}'], capture_output=True, timeout=20).stdout
            except Exception:
                b = b''
            if b and hashlib.sha256(b).hexdigest() == sha:
                iguales += 1
            else:
                distintos.append(rel)
        out[e] = {'commit': c, 'archivos_iguales_al_commit': iguales, 'distintos_o_sin_commit': distintos,
                  'fuera_de_equipo': fuera, 'todo_igual_al_commit': not distintos}
    return out


def sobrescritos(escritos):
    """Archivos que ya había escrito otra corrida (según el índice)."""
    previos = {}
    try:
        for l in open(os.path.join(CARPETA, 'indice.jsonl')):
            try:
                r = json.loads(l)
            except ValueError:
                continue
            for e in r.get('escritos', []):
                previos[e] = r['id']
    except OSError:
        pass
    return {e: previos[e] for e in escritos if e in previos}


def escribir(m):
    p = os.path.join(CARPETA, m['id'] + '.json')
    tmp = p + '.tmp'
    with open(tmp, 'w') as f:
        json.dump(m, f, ensure_ascii=False, indent=1)
    os.replace(tmp, p)


def nuevo_id():
    import uuid
    return time.strftime('%Y%m%d-%H%M%S-') + uuid.uuid4().hex[:6]


if __name__ == '__main__':
    # Uso desde turno.sh (servidor): manifiesto.py antes <id> <script> [VAR=valor ...]
    #                                manifiesto.py despues <id> <codigo> <segundos> [archivo_salida_stdout]
    a = sys.argv[1:]
    if a and a[0] == 'id':
        print(nuevo_id())
    elif len(a) >= 3 and a[0] == 'antes':
        antes(a[1], a[2], dict(kv.split('=', 1) for kv in a[3:] if '=' in kv), 'servidor')
    elif len(a) >= 4 and a[0] == 'despues':
        sal = open(a[4]).read() if len(a) > 4 and os.path.exists(a[4]) else ''
        esc = [os.path.relpath(os.path.join(EQUIPO, 'banco', 'resultados', l.split()[1]), RAIZ) for l in sal.split('\n')
               if l.startswith('ESCRITO ') and len(l.split()) > 1
               and os.path.isfile(os.path.join(EQUIPO, 'banco', 'resultados', l.split()[1]))]
        despues(a[1], int(a[2]), float(a[3]), esc, 'servidor', sal)
    else:
        print('uso: manifiesto.py id | antes <id> <script> [VAR=v ...] | despues <id> <codigo> <segundos> [stdout]')
        sys.exit(2)
