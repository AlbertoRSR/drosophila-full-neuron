#!/bin/bash
# Fase 2, paso (i): malla por combinación. Tandas de ≤ 16 turno.sh a la vez (norma de Alberto). Uso: banco/f2/correr_malla.sh <lista «H KA P TAU [EXTRA]»>
E=~/jarvis-hud/fly/fusion/ln/equipo; R=$E/banco/registros/fase2; mkdir -p $R
uno() { H=$1; K=$2; P=$3; T=$4; X=$5; SUF=${X:+_x$X}; f=$E/banco/resultados/f2_malla_h${H}_ka${K}_P${P}_t${T}${SUF}.json; [ -f $f ] && return
  $E/banco/turno.sh $E/banco/f2/malla.js H=$H KA=$K P=$P TAU=$T ${X:+EXTRA=$X} > $R/malla_${H}_${K}_${P}_${T}${SUF}.log 2>&1; }
export -f uno; export E R
xargs -P 16 -L 1 bash -c 'uno "$@"' _ < $1
echo "FIN malla $(date '+%F %H:%M:%S')"
