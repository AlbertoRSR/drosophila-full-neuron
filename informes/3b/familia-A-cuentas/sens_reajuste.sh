#!/bin/bash
# Extremos de los números con margen, REAJUSTANDO los libres con sus reglas declaradas: g_Kdr por la regla mínima, E_fuga por J2-V0; g_Na 200 y Rm 26 fijos.
# Mide J1-tau, J3-S, J4 (Salman, LJP −13) y J2/J3-3C (3C, 0,7 s). Uso: sens_reajuste.sh <nombre> '<cambios json>'
cd "$(dirname "$0")/../../.."
nombre=$1; C=$2
mezcla() { python3 -c "import json,sys;b=json.loads(sys.argv[1]);c=json.loads(sys.argv[2])
def f(a,x):
  for k,v in x.items():
    if isinstance(v,dict): a.setdefault(k,{}); f(a[k],v)
    else: a[k]=v
f(b,c);print(json.dumps(b))" "$1" "$2"; }
for gk in 10 20 30 50 75 100 150 200 300 500; do
  x=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js kdr "$(mezcla "{\"gNa_nS\":200,\"gKdr_nS\":$gk,\"gA_nS\":0,\"E_fuga_mV\":\"J2\"}" "$C")")
  ok=$(echo "$x" | python3 -c "import json,sys;d=json.load(sys.stdin);q=d['kdr'];print(1 if q['ms_a_menos40'] is not None and q['ms_a_menos40']<=5 and abs(d['reposo_mV']+45.3)<0.05 and -75<=d['cambios']['E_fuga_mV']<=-45 else 0)")
  [ "$ok" = 1 ] && break
done
[ "$ok" != 1 ] && { echo "{\"caso\":\"$nombre\",\"cambios\":$C,\"sin_solucion\":\"g_Kdr/E_fuga fuera de margen\"}"; exit 0; }
E=$(echo "$x" | python3 -c "import json,sys;print(json.load(sys.stdin)['cambios']['E_fuga_mV'])")
CC=$(mezcla "{\"gNa_nS\":200,\"gKdr_nS\":$gk,\"gA_nS\":0,\"E_fuga_mV\":$E}" "$C")
j=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js j4 "$CC" | python3 -c "import json,sys;d=json.load(sys.stdin)['j4'];print(json.dumps({'J1-tau':d['J1-tau'],'zJ1':d['z']['J1-tau'],'J3-S':d['J3-S'],'zJ3S':d['z']['J3-S'],'J4':d['J4'],'zJ4':d.get('zJ4')}))")
t=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js 3c "$CC" | python3 -c "import json,sys;r=json.load(sys.stdin)['3c'][0];print(json.dumps({'I_escalon_pA':r['I_escalon_pA'],'z':r['z']}))")
echo "{\"caso\":\"$nombre\",\"cambios\":$C,\"gKdr\":$gk,\"E_fuga\":$E,\"salman\":$j,\"tresC\":$t}"
