#!/bin/bash
# Calibración de A con D5 (reglas banco/examen/reglas/20261122-003353-banco-calibraciones.md §3, con la precisión del revisor). Banco, 22/11/2026.
# Uso: banco/cal_A.sh <uso|absoluta> <40|50|60> <umbral base> <A nS> <ruido pA> [tauI ms=40]
# 10 semillas, lectura vectorial, sin D17. Solo se mira D5 (resumen con banco/leer_A.js).
E=~/jarvis-hud/fly/fusion/ln/equipo; C=$1; P=$2; U=$3; A=$4; SG=$5; T=${6:-40}; ET=A_${C}_${P}_u${U#-}_a${A}
$E/banco/turno.sh $E/banco/banco_full.js CONFIG=$E/banco/config_corregido.json CVAR=$C PASO=$P UMBRAL=$U ANS=$A SIG=$SG TAUI=$T SEMILLAS=10 D17=0 LECTURA=vector SOLO=D5_cambio ETIQUETA=$ET > $E/banco/registros/cal_$ET.log 2>&1
echo "FIN $(date '+%F %H:%M:%S') código $?" >> $E/banco/registros/cal_$ET.log
