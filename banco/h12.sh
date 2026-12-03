#!/bin/bash
# H12 (reglas -032205, -H12-v2, -H12-v3-FINAL, -032518, criterio global -032237; PLAN §12.37). Banco, 22/11/2026. Motor f830af8f.
# Uso: banco/h12.sh firma | pob | d7 | base   (en ese orden; cada fase lee lo que dejó la anterior)
E=~/jarvis-hud/fly/fusion/ln/equipo; CF=$E/banco/config_corregido.json; R=$E/banco/registros/h12; mkdir -p $R; FASE=$1
grep -v '^#' $E/banco/h12_combos.txt | while read n vi ki ka aj P g; do
  X="FVI=$vi FKI=$ki FKA=$ka ADAPT_JSON=$aj"; [ "$P" != "-" ] && X="$X SODIOP=$P"; U0=$([ ${n#*_V11} != $n ] && echo -40 || echo -43)
  case $FASE in
  firma) nohup $E/banco/turno.sh $E/banco/firma_subumbral.js CONFIG=$CF CVAR=absoluta PASO=50 UMBRAL=$U0 ANS=2 $X $([ "$g" != "-" ] && echo DMV=$g) ETIQUETA=$n > $R/firma_$n.log 2>&1 & ;;
  pob) for A in 0.25 0.5 1 2 3 4 6 8 12 20; do nohup $E/banco/turno.sh $E/banco/pob.js CONFIG=$CF CVAR=absoluta PASO=50 UMBRAL=$U0 ANS=$A PARTE=decide $X $([ "$g" != "-" ] && echo DMV=$g) ETIQUETA=$n > $R/pob_${n}_a$A.log 2>&1 & done ;;
  esac
done
