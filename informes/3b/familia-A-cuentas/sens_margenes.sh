#!/bin/bash
# Condición del matemático (informes/3b/firma-matematico-A.md): números fijados con margen, en sus extremos, sobre J1-tau, J3-S, J4 (Salman,
# LJP −13, R_e 0 como el registro sellado), J2-salto, J3-3C (3C 0,7 s, gSello 0; Ibias → J2-V0 e I_escalon → J2-meseta como el guion).
# Los números libres (Rm, E_fuga, g_Na, g_Kdr) se dejan fijos. Cuenta ligera; salida aquí (fuera de la carpeta sellada).
cd "$(dirname "$0")/../../.."
nombre=$1; C=$2
base='{"gNa_nS":200,"gKdr_nS":150,"E_fuga_mV":-47.088,"gA_nS":0,"Rm_kohm_cm2":26}'
CC=$(python3 -c "import json;b=json.loads('$base');c=json.loads('$C')
def f(a,x):
  for k,v in x.items():
    if isinstance(v,dict): a.setdefault(k,{}); f(a[k],v)
    else: a[k]=v
f(b,c);print(json.dumps(b))")
j=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js j4 "$CC" | python3 -c "import json,sys;d=json.load(sys.stdin)['j4'];print(json.dumps({'J1-tau':d['J1-tau'],'zJ1':d['z']['J1-tau'],'J3-S':d['J3-S'],'zJ3S':d['z']['J3-S'],'J4':d['J4'],'zJ4':d.get('zJ4')}))")
t=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js 3c "$CC" | python3 -c "import json,sys;r=json.load(sys.stdin)['3c'][0];print(json.dumps({'I_escalon_pA':r['I_escalon_pA'],'z':r['z']}))")
echo "{\"caso\":\"$nombre\",\"cambios\":$C,\"salman\":$j,\"tresC\":$t}"
