#!/usr/bin/env python3
# Banco: reenvía al PC de Alberto los trabajos DEL BANCO que cayeron a la cola serie del servidor y aún ESPERAN el cerrojo (no los que corren).
# Solo toca procesos flock cuya orden lleva ETIQUETA que empieza por uno de los prefijos dados (nunca los del técnico). Uso: reencolar.py PREFIJO [PREFIJO…]
import os, sys, subprocess, signal
E = '~/jarvis-hud/fly/fusion/ln/equipo'
pref = sys.argv[1:]
hijos = {}
for p in os.listdir('/proc'):
    if p.isdigit():
        try: pp = int(open(f'/proc/{p}/stat').read().rsplit(')', 1)[1].split()[1]); hijos.setdefault(pp, []).append(int(p))
        except Exception: pass
n = 0
for p in os.listdir('/proc'):
    if not p.isdigit(): continue
    try: a = open(f'/proc/{p}/cmdline', 'rb').read().split(b'\0')
    except Exception: continue
    a = [x.decode() for x in a if x]
    if not a or not a[0].endswith('flock') or 'banco/.cerrojo' not in ' '.join(a): continue
    env = [a[i + 1] for i in range(len(a)) if a[i] == '-E']
    et = next((x.split('=', 1)[1] for x in env if x.startswith('ETIQUETA=')), '')
    if not any(et.startswith(q) for q in pref): continue
    if hijos.get(int(p)): continue          # ya corre (tiene hijo systemd-run)
    script = a[-1]; log = None
    try: log = os.readlink(f'/proc/{p}/fd/1')
    except Exception: pass
    os.kill(int(p), signal.SIGTERM)
    out = open(log, 'w') if log and log.startswith(E) else subprocess.DEVNULL
    subprocess.Popen([E + '/banco/turno.sh', script] + env, stdout=out, stderr=subprocess.STDOUT, start_new_session=True)
    n += 1; print('reenviado', et)
print(n, 'reenviados')
