#!/bin/bash
# Regla de g_Kdr (calibración declarada en ESTADO-3B): para cada g_Na, el g_Kdr MÍNIMO de la rejilla que repolariza el disparo (pulso de 2 ms
# en el soma desde el estado estacionario) por debajo de −40 mV en ≤ 5 ms, con E_fuga recalculada por J2-V0. Criterio físico, no dato.
cd "$(dirname "$0")/../../.."
gn=$1; Rm=${2:-26}
for gk in 10 20 30 50 75 100 150 200 300 500; do
  r=$(nice -n 10 node modelos/full-A/cuentas/ajuste.js kdr "{\"Rm_kohm_cm2\":$Rm,\"gNa_nS\":$gn,\"gKdr_nS\":$gk,\"E_fuga_mV\":\"J2\"}")
  ok=$(echo "$r" | python3 -c "import json,sys;d=json.load(sys.stdin);k=d['kdr'];print(1 if k['ms_a_menos40'] is not None and k['ms_a_menos40']<=5 and abs(d['reposo_mV']+45.3)<0.05 else 0)")
  if [ "$ok" = 1 ]; then echo "$r"; exit 0; fi
done
echo "{\"gNa_nS\":$gn,\"sin_kdr\":true}"
