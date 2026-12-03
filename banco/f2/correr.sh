#!/bin/bash
# Fase 2: lanza una lista de trabajos en tandas de ≤ 16 turno.sh (norma de Alberto). Uso: banco/f2/correr.sh d7|curva <lista>
#  d7:    líneas «H KA P TAU S GNA GKDR [EXTRA]»  → banco/f2/d7.js
#  curva: líneas «H KA P TAU S GKDR [EXTRA]»      → banco/f2/curva.js (antes copia las mallas a banco/f2/mallas/: resultados/ no llega al PC)
E=~/jarvis-hud/fly/fusion/ln/equipo; R=$E/banco/registros/fase2; F=$1
[ $F = curva ] && { mkdir -p $E/banco/f2/mallas; cp $E/banco/resultados/f2_malla_*.json $E/banco/f2/mallas/; }
uno() { case $F in
  d7) $E/banco/turno.sh $E/banco/f2/d7.js H=$1 KA=$2 P=$3 TAU=$4 S=$5 GNA=$6 GKDR=$7 ${8:+EXTRA=$8} ${AS:+AS=$AS} ${EQ:+EQ=$EQ} > $R/d7_$1_$2_$3_$4_$5_$6_$7${8:+_$8}${AS:+_a$AS}${EQ:+_eq}.log 2>&1 ;;
  curva) $E/banco/turno.sh $E/banco/f2/curva.js H=$1 KA=$2 P=$3 TAU=$4 S=$5 GKDR=$6 ${7:+EXTRA=$7} > $R/curva_$1_$2_$3_$4_$5_$6${7:+_$7}.log 2>&1 ;;
  esac; }
export -f uno; export E R F AS EQ
xargs -P 16 -L 1 bash -c 'uno "$@"' _ < $2
echo "FIN $F $(date '+%F %H:%M:%S')"
