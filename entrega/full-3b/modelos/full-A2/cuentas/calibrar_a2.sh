#!/bin/bash
# Calibración de A2 (M3B-23; línea en ESTADO-3B): para g_Na dado, g_Kdr por la regla mínima (repolariza en ≤ 5 ms) y E_fuga = la que deja el
# reposo estacionario ESTABLE más cerca del reposo libre de Salman (−57,25 mV con LJP −13; datos/3b/ajuste/salman_reposo_libre.json; rejilla 0,2 mV
# en −75…−45). Itera g_Kdr ↔ E_fuga dos veces. Después J3-S (Salman, LJP −13). Una línea JSON. Cuenta ligera.
cd "$(dirname "$0")/../../.."
PY=~/jarvis-hud/fly/atlas/venv/bin/python
gn=$1; E=-64.6
efuga() { best=""; bd=999; for Ef in $(python3 -c "print(' '.join(str(round(-75+0.2*i,1)) for i in range(151)))"); do
    r=$(nice -n 10 node modelos/full-A2/cuentas/jacobiano.js "{\"gNa_nS\":$gn,\"gKdr_nS\":$1,\"E_fuga_mV\":$Ef}" 0 | nice $PY -I modelos/full-A2/cuentas/autovalores.py | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['V_soma'] if d['estable'] else 'x')")
    [ "$r" = x ] && continue
    dd=$(python3 -c "print(abs($r+57.25))"); if python3 -c "import sys;sys.exit(0 if $dd<$bd else 1)"; then bd=$dd; best=$Ef; fi; done; echo $best; }
for it in 1 2; do
  for gk in 10 20 30 50 75 100 150 200 300 500; do
    x=$(nice -n 10 node modelos/full-A2/cuentas/ajuste.js kdr "{\"gNa_nS\":$gn,\"gKdr_nS\":$gk,\"E_fuga_mV\":$E}")
    ok=$(echo "$x" | python3 -c "import json,sys;q=json.load(sys.stdin)['kdr'];print(1 if q['ms_a_menos40'] is not None and q['ms_a_menos40']<=5 else 0)"); [ "$ok" = 1 ] && break
  done
  E=$(efuga $gk)
done
C="{\"gNa_nS\":$gn,\"gKdr_nS\":$gk,\"E_fuga_mV\":$E}"
R=$(nice -n 10 node modelos/full-A2/cuentas/jacobiano.js "$C" 0 | nice $PY -I modelos/full-A2/cuentas/autovalores.py | python3 -c "import json,sys;d=json.load(sys.stdin);print(json.dumps({'reposo':d['V_soma'],'autovalor':d['max_real_por_ms']}))")
s=$(nice -n 10 node modelos/full-A2/cuentas/ajuste.js salman "$C" | python3 -c "import json,sys;r=json.load(sys.stdin)['salman'][1];print(json.dumps({'J1-tau':r['J1-tau'],'J3-S':r['J3-S'],'z':r['z']}))")
echo "{\"gNa\":$gn,\"gKdr\":$gk,\"E_fuga\":$E,\"reposo\":$R,\"salman_LJP-13\":$s}"
