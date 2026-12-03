#!/bin/bash
# motor2/pasivo_f3/lanzar.sh (técnico, 23/11/2026): rPasivaPara 'protocolo' arreglado en los 194 puntos P 0 que no convergían en la fase 2.
# Tandas de como mucho 16 trabajos MÍOS a la vez (por banco/turno.sh, en el PC). Salida: pasivo_f3/<punto>_<inicio>.out (línea RES).
cd ~/jarvis-hud/fly/fusion/ln/equipo/motor2/pasivo_f3
for I in ${INICIOS:-reposo}; do   # equilibrio solo si se pide (INICIOS="reposo equilibrio"): la medida de la fase 2 es la de reposo
  while read b; do
    [ -e "${b}_${I}${SUF}.out" ] && continue   # ya lanzado (o hecho)
    while [ "$(pgrep -fc 'remoto.py correr .*pasivo_f3.js')" -ge ${MAX:-16} ]; do sleep 5; done
    while [ "$(python3 ../../remoto/remoto.py estado | awk '{print $5 + $9}')" -ge 20 ]; do sleep 10; done   # cola global del PC (el tope es 24)
    IFS=_ read -r _ H KA P TAU S GNA GKDR <<< "$b"
    ( ../../banco/turno.sh ../pruebas/pasivo_f3.js H=$H KA=$KA P=$P TAU=$TAU S=$S GNA=$GNA GKDR=$GKDR INICIO=$I ETIQUETA=tecnico-pasivo > "${b}_${I}${SUF}.out" 2>&1 & )
    sleep 1
  done < "${LISTA:-fallaban.txt}"
done
while [ "$(pgrep -fc 'remoto.py correr .*pasivo_f3.js')" -gt 0 ]; do sleep 5; done
echo FIN_LANZAR
