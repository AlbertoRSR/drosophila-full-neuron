#!/bin/bash
# Exploración del potasio A (P7b; calibración declarada en ESTADO-3B: g_A con J3-S; g_Na por regla física = el mínimo de la rejilla que da un
# disparo «grande» del examen desde el sostén de Salman con LJP −13; g_Kdr por su regla; E_fuga por J2-V0). Una línea JSON por g_A.
cd "$(dirname "$0")/../../.."
PY=~/jarvis-hud/fly/atlas/venv/bin/python
ga=$1
for gn in 150 200 250 300 400 500; do
  ok=0
  for gk in 10 20 30 50 75 100 150 200 300 500; do
    x=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js kdr "{\"gA_nS\":$ga,\"gNa_nS\":$gn,\"gKdr_nS\":$gk,\"E_fuga_mV\":\"J2\"}")
    ok=$(echo "$x" | python3 -c "import json,sys;d=json.load(sys.stdin);k=d['kdr'];print(1 if k['ms_a_menos40'] is not None and k['ms_a_menos40']<=5 and abs(d['reposo_mV']+45.3)<0.05 and -75<=d['cambios']['E_fuga_mV']<=-45 else 0)")
    [ "$ok" = 1 ] && break
  done
  [ "$ok" != 1 ] && continue
  E=$(echo "$x" | python3 -c "import json,sys;print(json.load(sys.stdin)['cambios']['E_fuga_mV'])")
  C="{\"gA_nS\":$ga,\"gNa_nS\":$gn,\"gKdr_nS\":$gk,\"E_fuga_mV\":$E}"
  s=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js salman "$C" | python3 -c "import json,sys;r=json.load(sys.stdin)['salman'][1];print(json.dumps({k:r[k] for k in ('J1-tau','J3-S','empuje_umbral_mV','z')}))")
  j3=$(echo "$s" | python3 -c "import json,sys;print(json.load(sys.stdin)['J3-S'])")
  [ "$j3" = None ] && continue
  e0=$(nice -n 10 node modelos/full-A/cuentas/jacobiano.js "$C" 0 | nice $PY -I modelos/full-A/cuentas/autovalores.py | python3 -c "import json,sys;print(json.load(sys.stdin)['estable'])")
  e1=$(nice -n 10 node modelos/full-A/cuentas/jacobiano.js "$C" V=-62.5 | nice $PY -I modelos/full-A/cuentas/autovalores.py | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['estable'] and abs(d['V_soma']+62.5)<0.1)")
  echo "{\"gA\":$ga,\"gNa\":$gn,\"gKdr\":$gk,\"E_fuga\":$E,\"estable_3C\":\"$e0\",\"estable_S13\":\"$e1\",\"salman_LJP-13\":$s}"
  exit 0
done
echo "{\"gA\":$ga,\"sin_solucion\":true}"
