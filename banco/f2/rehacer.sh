#!/bin/bash
# Tras la malla: copia las mallas a banco/f2/viejas/ (resultados/ no llega al PC) y rehace solo los IMPOSIBLES con el pasivo corregido (adenda 2).
E=~/jarvis-hud/fly/fusion/ln/equipo; mkdir -p $E/banco/f2/viejas; cp $E/banco/resultados/f2_malla_*.json $E/banco/f2/viejas/
REHACER=1 $E/banco/f2/correr_malla.sh $E/banco/f2/combos.txt
echo "FIN rehacer $(date '+%F %H:%M:%S')"
