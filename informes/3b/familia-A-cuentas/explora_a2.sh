#!/bin/bash
# Exploración (NO elige nada): para E_fuga en su margen, g_Kdr por la regla con g_Na 200, ¿dispara la célula en repetición desde su reposo?
cd "$(dirname "$0")/../../.."
Ef=$1
for gk in 10 20 30 50 75 100 150 200 300 500; do
  x=$(nice -n 10 node modelos/full-A2/cuentas/ajuste.js kdr "{\"gNa_nS\":200,\"gKdr_nS\":$gk,\"E_fuga_mV\":$Ef}")
  ok=$(echo "$x" | python3 -c "import json,sys;d=json.load(sys.stdin);q=d['kdr'];print(1 if q['ms_a_menos40'] is not None and q['ms_a_menos40']<=5 else 0)")
  [ "$ok" = 1 ] && break
done
R=$(echo "$x" | python3 -c "import json,sys;print(json.load(sys.stdin)['reposo_mV'])")
d=$(sed "s#modelos', 'full-A', #modelos', 'full-A2', #g" informes/3b/familia-A-cuentas/diag_j6.js > /tmp/claude-1001/s/696251075391/scratchpad/diag_a2.js; cp /tmp/claude-1001/s/696251075391/scratchpad/diag_a2.js informes/3b/familia-A-cuentas/diag_a2.js; nice -n 10 node informes/3b/familia-A-cuentas/diag_a2.js "{\"gNa_nS\":200,\"gKdr_nS\":$gk,\"E_fuga_mV\":$Ef}" | python3 -c "import json,sys;d=json.load(sys.stdin);print([(a['I_pA'],a['disparos_1s']) for a in d['arbol']])")
echo "E_fuga $Ef gKdr $gk reposo $R árbol(I,disparos/s): $d"
