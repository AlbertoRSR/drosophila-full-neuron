#!/bin/bash
# Línea base corregida puntuada (reglas §5). Uso: banco/linea_base.sh <uso|absoluta> <40|50|60> <umbral base> [SEMILLAS=30] [A nS=3.97]
E=~/jarvis-hud/fly/fusion/ln/equipo; C=$1; P=$2; U=$3; N=${4:-30}; A=${5:-3.97}
case $P in 40) SG=4.43;; 50) SG=5.54;; 60) SG=6.69;; esac
ET=base_${C}_${P}_u${U#-}; [ "$A" != "3.97" ] && ET=${ET}_a$A
$E/banco/turno.sh $E/banco/banco_full.js CONFIG=$E/banco/config_corregido.json CVAR=$C PASO=$P UMBRAL=$U ANS=$A SIG=$SG TAUI=40 SEMILLAS=$N LECTURA=ambas ETIQUETA=$ET > $E/banco/registros/$ET.log 2>&1
echo "FIN $(date '+%F %H:%M:%S') código $?" >> $E/banco/registros/$ET.log
