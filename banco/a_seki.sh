#!/bin/bash
# Calibración de A con Seki Fig. 2 (MODO=cal) y comprobación tardía (MODO=comp), V1 y las 4 admisibles. Uso: banco/a_seki.sh cal|comp [MALLA=…]
E=~/jarvis-hud/fly/fusion/ln/equipo; CF=$E/banco/config_corregido.json; R=$E/banco/registros/aseki; mkdir -p $R; M=$1; shift
DUM='ADAPT_JSON={"C":{"vHalf":-70,"k":10.5}}'
while read n vi ki ka U lenta; do AJ=; [ $lenta = DUM ] && AJ=$DUM
  nohup $E/banco/turno.sh $E/banco/cal_A_seki.js CONFIG=$CF CVAR=absoluta PASO=50 FVI=$vi FKI=$ki FKA=$ka UMBRAL=$U MODO=$M ETIQUETA=$n "$@" $AJ > $R/${M}_$n.log 2>&1 &
done <<'V'
V1 -41.4 4.8 5.5 -43 WANG
V11ka4.3 -40 6.0 4.3 -38 DUM
V11ka5.5 -40 6.0 5.5 -40 DUM
V11ka8.9 -40 6.0 8.9 -44 DUM
V13 -41.4 4.8 5.5 -41 DUM
V
wait
