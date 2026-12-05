#!/bin/bash
# Control de M3B-06 (opción a): las 9 combinaciones de Wang 2013 Tabla 1 con el mismo procedimiento (Kdr por la regla mínima, E_fuga por J2-V0),
# estabilidad (autovalores) en el reposo de la 3C y en el sostén de Salman con LJP −13, y J3-S (LJP −13). Una línea JSON por (variante, gNa).
cd "$(dirname "$0")/../../.."
PY=~/jarvis-hud/fly/atlas/venv/bin/python
var="$1"; gn="$2"
NA=$(python3 -c "
import json;t=json.load(open('datos/3b/ajuste/J5_canales.json'))['Wang2013_Para']['tabla']['$var']
print(json.dumps({'variante':'$var','act_V12':t['activacion']['V12_mV'],'act_k':t['activacion']['k_mV'],'inr_V12':t['inactivacion_rapida']['V12_mV'],'inr_k':t['inactivacion_rapida']['k_mV'],'inl_V12':t['inactivacion_lenta']['V12_mV'],'inl_k':t['inactivacion_lenta']['k_mV']}))")
for gk in 10 20 30 50 75 100 150 200 300 500; do
  x=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js kdr "{\"Na\":$NA,\"gNa_nS\":$gn,\"gKdr_nS\":$gk,\"E_fuga_mV\":\"J2\"}")
  ok=$(echo "$x" | python3 -c "import json,sys;d=json.load(sys.stdin);k=d['kdr'];print(1 if k['ms_a_menos40'] is not None and k['ms_a_menos40']<=5 and abs(d['reposo_mV']+45.3)<0.05 and -75<=d['cambios']['E_fuga_mV']<=-45 else 0)")
  [ "$ok" = 1 ] && break
done
if [ "$ok" != 1 ]; then echo "{\"variante\":\"$var\",\"gNa\":$gn,\"sin_solucion\":\"Kdr+E_fuga fuera de margen\"}"; exit 0; fi
E=$(echo "$x" | python3 -c "import json,sys;print(json.load(sys.stdin)['cambios']['E_fuga_mV'])")
C="{\"Na\":$NA,\"gNa_nS\":$gn,\"gKdr_nS\":$gk,\"E_fuga_mV\":$E}"
e0=$(nice -n 10 node modelos/full-A/cuentas/jacobiano.js "$C" 0 | nice $PY -I modelos/full-A/cuentas/autovalores.py | python3 -c "import json,sys;print(json.load(sys.stdin)['estable'])")
e1=$(nice -n 10 node modelos/full-A/cuentas/jacobiano.js "$C" V=-62.5 | nice $PY -I modelos/full-A/cuentas/autovalores.py | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['estable'] and abs(d['V_soma']+62.5)<0.1)")
s=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js salman "$C" | python3 -c "import json,sys;r=json.load(sys.stdin)['salman'][1];print(json.dumps({k:r[k] for k in ('J1-tau','J3-S','empuje_umbral_mV','z')}))")
echo "{\"variante\":\"$var\",\"gNa\":$gn,\"gKdr\":$gk,\"E_fuga\":$E,\"pico\":$(echo "$x" | python3 -c "import json,sys;print(json.load(sys.stdin)['kdr']['pico_mV'])"),\"estable_3C\":\"$e0\",\"estable_S13\":\"$e1\",\"salman_LJP-13\":$s}"
