# Etapa 0 de la regla de la fase 3 v3 (§1): de los puntos P 0 con el pasivo convergido, los 2 de mejor LL de umbral y anchura
# de Seki (Tabla 1: umbral -36,0 corregido, DE 7,9; anchura 2,12, DE 0,40; DE entre células porque la Full es UNA célula),
# con combinaciones (h, k_a, tau, s) distintas. Sin simular. Uso: python3 matematicas/f3_etapa0.py
import csv, sys
f = 'motor2/pasivo_f3/p0_convergen_reposo.tsv'
rows = [r for r in csv.DictReader((l for l in open(f) if not l.startswith('#')), delimiter='\t')]
# Corrección por error de montaje (PLAN §14.18): un TSV con las mismas columnas (punto, h, k_a, tau_ms, s, gNa, gKdr, umbral_mV, anchura_ms)
# SUSTITUYE las filas de esos puntos (y añade las que no estén). Uso: python3 matematicas/f3_etapa0.py [correcciones.tsv]
for fc in sys.argv[1:]:   # varios archivos de correcciones, en orden (el último manda)
    corr = [r for r in csv.DictReader((l for l in open(fc) if not l.startswith('#')), delimiter='\t')]
    porp = {r['punto']: r for r in corr}
    rows = [porp.pop(r['punto'], r) for r in rows] + list(porp.values())
    print(f'correcciones: {len(corr)} filas de {fc}')
import math
def num(x):
    try:
        v = float(x); return None if math.isnan(v) else v
    except (TypeError, ValueError): return None
SUELO = -4.1   # adenda 3: max(LL, -4,1) por término
sin = [r['punto'] for r in rows if num(r.get('umbral_mV')) is None]
rows = [r for r in rows if num(r.get('umbral_mV')) is not None]   # sin disparo en Seki: fuera (adenda 4c)
if sin: print(f'fuera por no disparar en Seki: {len(sin)}')
for r in rows:
    zu = (num(r['umbral_mV']) + 36.0) / 7.9; a = num(r.get('anchura_ms'))
    za = (a - 2.12) / 0.40 if a is not None else float('nan')
    lu = max(-0.5 * zu * zu, SUELO); la = max(-0.5 * za * za, SUELO) if a is not None else SUELO
    r['LL'] = lu + la; r['zu'] = zu; r['za'] = za if a is not None else 99.0
rows.sort(key=lambda r: (-r['LL'], abs(r['za'])))
vistos, elegidos = set(), []
for r in rows:
    c = (r['h'], r['k_a'], r['tau_ms'], r['s'])
    if c in vistos: continue
    vistos.add(c); elegidos.append(r)
    if len(elegidos) == 2: break
print(f'{len(rows)} puntos, {len({(r["h"], r["k_a"], r["tau_ms"], r["s"]) for r in rows})} combinaciones')
for i, r in enumerate(elegidos, 1):
    print(f'B{i}: {r["punto"]}  h {r["h"]} k_a {r["k_a"]} tau {r["tau_ms"]} s {r["s"]} gNa {r["gNa"]} gKdr {r["gKdr"]}  '
          f'umbral {num(r["umbral_mV"]):.2f} (z {r["zu"]:+.2f})  anchura {r["anchura_ms"]} (z {r["za"]:+.2f})  LL {r["LL"]:.3f}')
print('Siguientes 5 (información):')
for r in rows[:7]:
    print(f'  {r["punto"]}  LL {r["LL"]:.3f}')
