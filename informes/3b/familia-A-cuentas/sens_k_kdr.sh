#!/bin/bash
# Sensibilidad a la pendiente k del Kdr (sin dato, ⚪) de full-A: para cada k, g_Kdr por la regla mínima, E_fuga por J2-V0, g_Na 200.
# Mide la corriente que pide J2-meseta en la 3C (0,7 s, ajuste) y J3-S (Salman, LJP −13). Cuenta ligera; salida aquí (fuera de modelos/full-A/
# para no cambiar la huella sellada del registro). Uso: informes/3b/familia-A-cuentas/sens_k_kdr.sh <k>
cd "$(dirname "$0")/../../.."
k=$1
for gk in 10 20 30 50 75 100 150 200 300 500; do
  x=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js kdr "{\"Kdr\":{\"act_k\":$k},\"gNa_nS\":200,\"gKdr_nS\":$gk,\"E_fuga_mV\":\"J2\"}")
  ok=$(echo "$x" | python3 -c "import json,sys;d=json.load(sys.stdin);q=d['kdr'];print(1 if q['ms_a_menos40'] is not None and q['ms_a_menos40']<=5 and abs(d['reposo_mV']+45.3)<0.05 and -75<=d['cambios']['E_fuga_mV']<=-45 else 0)")
  [ "$ok" = 1 ] && break
done
[ "$ok" != 1 ] && { echo "{\"k\":$k,\"sin_solucion\":true}"; exit 0; }
E=$(echo "$x" | python3 -c "import json,sys;print(json.load(sys.stdin)['cambios']['E_fuga_mV'])")
C="{\"Kdr\":{\"act_k\":$k},\"gNa_nS\":200,\"gKdr_nS\":$gk,\"E_fuga_mV\":$E}"
t=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js 3c "$C" | python3 -c "import json,sys;r=json.load(sys.stdin)['3c'][0];print(json.dumps({'I_escalon_pA':r['I_escalon_pA'],'J2-salto':r['J2-salto'],'J3-3C':r['J3-3C'],'z':r['z']}))")
s=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js salman "$C" | python3 -c "import json,sys;r=json.load(sys.stdin)['salman'][1];print(json.dumps({'J3-S':r['J3-S'],'z':r['z']['J3-S']}))")
echo "{\"k\":$k,\"gKdr\":$gk,\"E_fuga\":$E,\"tresC\":$t,\"salman_LJP-13\":$s}"
