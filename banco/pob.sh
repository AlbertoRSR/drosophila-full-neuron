#!/bin/bash
# Réplica de población (regla v6d). Uso: banco/pob.sh decide|info [lista de A]
E=~/jarvis-hud/fly/fusion/ln/equipo; CF=$E/banco/config_corregido.json; R=$E/banco/registros/pob; mkdir -p $R; P=$1; AS=${2:-"0.25 0.5 1 2 3 4 6 8 12 20"}
DUM='ADAPT_JSON={"C":{"vHalf":-70,"k":10.5}}'
while read n vi ki ka U lenta; do AJ=; [ $lenta = DUM ] && AJ=$DUM
  for A in $AS; do nohup $E/banco/turno.sh $E/banco/pob.js CONFIG=$CF CVAR=absoluta PASO=50 FVI=$vi FKI=$ki FKA=$ka UMBRAL=$U ANS=$A PARTE=$P ETIQUETA=$n $AJ > $R/${P}_${n}_a$A.log 2>&1 & done
done <<'V'
V1 -41.4 4.8 5.5 -43 WANG
V11ka4.3 -40 6.0 4.3 -38 DUM
V11ka5.5 -40 6.0 5.5 -40 DUM
V11ka8.9 -40 6.0 8.9 -44 DUM
V13 -41.4 4.8 5.5 -41 DUM
V
