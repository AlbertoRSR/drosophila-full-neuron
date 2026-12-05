#!/bin/bash
# Sensibilidad local (×0,9 / ×1,1) de los números libres de full-A sobre rasgos de AJUSTE (J1-tau, J3-S, J4 en Salman con LJP −13; J2 en la 3C, 0,7 s).
# E_fuga se mueve ±10 % de su valor en mV. Para declarar los 2 «sensibles» (REPARTO §3, bloque R). Cuenta ligera, sin la cola.
cd "$(dirname "$0")/../../.."
base='{"gNa_nS":200,"gKdr_nS":150,"E_fuga_mV":-47.088,"gA_nS":0,"Rm_kohm_cm2":26}'
for k in gNa_nS gKdr_nS E_fuga_mV Rm_kohm_cm2; do for f in 0.9 1.1; do
  C=$(python3 -c "import json;c=json.loads('$base');c['$k']=round(c['$k']*$f,4);print(json.dumps(c))")
  ( j=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js j4 "$C" | python3 -c "import json,sys;d=json.load(sys.stdin)['j4'];print(json.dumps({'J1-tau':d['J1-tau'],'J3-S':d['J3-S'],'J4':d['J4']}))")
    t=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js 3c "$C" | python3 -c "import json,sys;r=json.load(sys.stdin)['3c'][0];print(json.dumps({'J2-salto':r['J2-salto'],'J3-3C':r['J3-3C'],'reposo_estable_en':r['J2-V0']}))")
    echo "{\"param\":\"$k\",\"factor\":$f,\"salman\":$j,\"tresC\":$t}" ) &
done; done; wait
