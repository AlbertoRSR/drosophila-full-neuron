#!/bin/bash
# CADENA DE CALIBRACIÓN (PLAN §5.3 / §10.6 / §10.7), una por (C, escalón). Banco, 22/11/2026. Solo tras «OK REVISOR CONFIG».
# Uso: banco/cadena_cal.sh <uso|absoluta> <40|50|60> <paso: ruido|seki|seki_sincorr>
#   ruido        → calibrar_ruido.js con la lectura VECTORIAL (puntúa) y la png al lado: memoria τI y amplitud con D6 (sd y autocorrelación).
#   seki         → banco_seki.js SIG 0 (caso principal, cerebro aislado), con corrección de −13 mV, ΔI 8 y 16 pA, umbrales −50…−30.
#   seki_sincorr → igual SIN corrección (base −50 con corriente fija), para ver el peso de la corrección (PLAN §10.5).
# A (D5) y la vuelta de cierre se lanzan aparte, con el ruido y el margen de umbral ya escritos.
E=~/jarvis-hud/fly/fusion/ln/equipo; C=$1; P=$2; Q=$3; CF=$E/banco/config_corregido.json; LOG=$E/banco/registros/cal_${Q}_${C}_${P}.log
SHA=$(sha256sum $E/motor/flybrain-real.js | cut -c1-64)
echo "CALIBRACIÓN $Q · C $C · $P pA · $(date '+%F %H:%M:%S') · copia del motor sha256 $SHA" > $LOG
case $Q in
  ruido) $E/banco/turno.sh $E/banco/calibrar_ruido.js CONFIG=$CF CVAR=$C PASO=$P LECTURA=ambas ETIQUETA=ruido_${C}_${P} >> $LOG 2>&1 ;;
  seki) $E/banco/turno.sh $E/banco/banco_seki.js CONFIG=$CF CVAR=$C PASO=$P SIG=0 UMBRALES=-50:-30:1 DIS=8,16 ETIQUETA=${C}_${P} >> $LOG 2>&1 ;;
  seki_sincorr) $E/banco/turno.sh $E/banco/banco_seki.js CONFIG=$CF CVAR=$C PASO=$P SIG=0 UMBRALES=-50:-30:1 DIS=8,16 SIN_CORR=1 ETIQUETA=${C}_${P} >> $LOG 2>&1 ;;
esac
echo "FIN $(date '+%F %H:%M:%S') código $?" >> $LOG
