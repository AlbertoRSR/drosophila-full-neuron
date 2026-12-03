#!/bin/bash
# Fase 3: lanza una lista de trabajos «guion VAR=valor …» (una línea cada uno) en tandas de ≤ 16 turno.sh (norma de Alberto; por defecto 8 (PLAN §14.20: 16 en total con el técnico)
# a los demás agentes). Si el PC rechaza por COLA LLENA (código 3), el trabajo espera 60 s y reintenta (hasta 60 veces). Uso: banco/f3/correr_f3.sh <lista> [P]
E=~/jarvis-hud/fly/fusion/ln/equipo; R=$E/banco/registros/fase3; mkdir -p $R $E/banco/f2/mallas; cp $E/banco/resultados/f2_malla_*.json $E/banco/resultados/m3_f2_malla_*.json $E/banco/f2/mallas/ 2>/dev/null
uno() { read -ra A <<< "$1"; S=${A[0]}; nm=$(printf '%s' "$1" | md5sum | cut -c1-8)
  for i in $(seq 60); do $E/banco/turno.sh $E/$S "${A[@]:1}" > $R/$(basename $S .js)_$nm.log 2>&1; c=$?; [ $c -ne 3 ] && return $c; sleep 60; done; }
export -f uno; export E R
xargs -d '\n' -P ${2:-8} -I{} bash -c 'uno "$@"' _ {} < $1
echo "FIN $1 $(date '+%F %H:%M:%S')"
