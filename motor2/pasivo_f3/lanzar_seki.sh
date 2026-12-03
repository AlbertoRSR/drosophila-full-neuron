#!/bin/bash
# motor2/pasivo_f3/lanzar_seki.sh (técnico, 23/11/2026; PLAN §14.21): Seki (umbral y anchura) de los puntos de nuevos19.txt, como mucho 4 a la vez.
cd ~/jarvis-hud/fly/fusion/ln/equipo/motor2/pasivo_f3
while read b; do
  [ -s "seki_${b}.out" ] && grep -q SEKI "seki_${b}.out" && continue
  while [ "$(pgrep -fc 'remoto.py correr .*seki_b1.js')" -ge 4 ]; do sleep 5; done
  while [ "$(python3 ../../remoto/remoto.py estado | awk '{print $5 + $9}')" -ge 16 ]; do sleep 10; done
  ( ../../banco/turno.sh ../pruebas/seki_b1.js PUNTO=$b ETIQUETA=tecnico-seki > "seki_${b}.out" 2>&1 & ); sleep 2
done < nuevos19.txt
while [ "$(pgrep -fc 'remoto.py correr .*seki_b1.js')" -gt 0 ]; do sleep 5; done
echo FIN
