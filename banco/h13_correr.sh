#!/bin/bash
# H13 (reglas 20261122-062439, -062642, -064501; banco 22/11/2026; motor 1dbde731). Uso: banco/h13_correr.sh pob|d7|base|rep <lista>
# lista: corr → «combinación» (rejilla de corrientes sin disparos de la población, propia de cada combinación); pob → «combinación A»; d7 → «combinación U A»; base/rep → «combinación U A pA». Máx. 20 turno.sh vivos a la vez.
# Común: CONFIG corregido, C absoluta, FP 0,205, HUELLA −1, ADAPT_JSON y OPCIONES_JSON de banco/h13_combos.txt.
E=~/jarvis-hud/fly/fusion/ln/equipo; CF=$E/banco/config_corregido.json; R=$E/banco/registros/h13; mkdir -p $R; FASE=$1
uno() { n=$1; read _ aj op < <(grep "^$n " $E/banco/h13_combos.txt); X=(CONFIG=$CF CVAR=absoluta FP=0.205 HUELLA=-1 ADAPT_JSON=$aj OPCIONES_JSON=$op)
  case $FASE in
  corr) $E/banco/turno.sh $E/banco/pob_curvas.js "${X[@]}" PASO=50 UMBRAL=-42 MODO=corrientes ETIQUETA=$n > $R/corr_${n}.log 2>&1 ;;
  pob) A=$2; $E/banco/turno.sh $E/banco/pob.js "${X[@]}" PASO=50 UMBRAL=-42 ANS=$A PARTE=decide ETIQUETA=$n > $R/pob_${n}_a$A.log 2>&1 ;;
  d7) U=$2; A=$3; ET=H13D7_${n}_u${U#-}_a$A; $E/banco/turno.sh $E/banco/banco_full.js "${X[@]}" PASO=50 UMBRAL=$U ANS=$A SIG=5.54 TAUI=40 SEMILLAS=30 D17=0 LECTURA=vector SOLO=D7_primer ETIQUETA=$ET > $R/$ET.log 2>&1 ;;
  base|rep) U=$2; A=$3; P=$4; case $P in 40) SG=4.43;; 50) SG=5.54;; 60) SG=6.69;; esac; ET=$([ $FASE = rep ] && echo H13rep || echo H13base)_${n}_u${U#-}_a${A}_p$P
    $E/banco/turno.sh $E/banco/banco_full.js "${X[@]}" PASO=$P UMBRAL=$U ANS=$A SIG=$SG TAUI=40 SEMILLAS=30 LECTURA=vector $([ $FASE = rep ] && echo SEMILLA0=31) ETIQUETA=$ET > $R/$ET.log 2>&1 ;;
  esac; }
export -f uno; export E CF R FASE
xargs -P 20 -L 1 bash -c 'uno "$@"' _ < $2
echo "FIN $FASE $(date '+%F %H:%M:%S')"
