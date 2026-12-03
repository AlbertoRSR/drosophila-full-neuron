#!/bin/bash
# matematicas/cola.sh <lista> — lanza por banco/turno.sh las líneas «nombre|script VAR=…» de la lista, EN ORDEN, sin pasar nunca de MAX (6)
# corridas del matemático a la vez (cuenta también las que ya estén en marcha de V3 y V8). Deja logs en banco/registros/m2/v8/logs/.
cd ~/jarvis-hud/fly/fusion/ln/equipo; MAX=${MAX:-6}
mias() { ps -eo args | grep -E '^/bin/bash ./banco/turno.sh .*candidatos/(v3_|v8_|v9a_)' | grep -v grep | wc -l; }
while IFS= read -r l; do [ -z "$l" ] && continue; n="${l%%|*}"; a="${l#*|}"
  while [ "$(mias)" -ge "$MAX" ]; do sleep 15; done
  ( while true; do ./banco/turno.sh $a > banco/registros/m2/v8/logs/$n.log 2>&1; c=$?; grep -q "COLA LLENA" banco/registros/m2/v8/logs/$n.log || break; sleep 60; done; echo "HECHA $n $c" ) &   # si la cola del PC está llena (24), espera y reintenta
  sleep 3
done < "$1"; wait
