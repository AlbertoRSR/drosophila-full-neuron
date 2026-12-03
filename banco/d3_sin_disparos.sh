#!/bin/bash
# D3 y D1 SIN disparos (umbral inalcanzable, SIG 0) con el config corregido, a 40/50/60 pA y las dos lecturas (PLAN §10.6.1; revisión 07 §4.3).
# Además B 0,125 y C absoluta a 50 pA. OK CONFIG (PLAN §10.11): D1 −45,3 ± 0,05 y ΔV 21,75 ± 0,05 (lectura vectorial) con el sha nuevo. Banco, 21/11/2026. Registro: banco/registros/d3_sin_disparos.log
E=~/jarvis-hud/fly/fusion/ln/equipo; LOG=$E/banco/registros/d3_sin_disparos.log
echo "D3 SIN DISPAROS · $(date '+%F %H:%M:%S') · copia del motor sha256 $(sha256sum $E/motor/flybrain-real.js | cut -c1-64)" > $LOG
echo "===== PRUEBA DE ABORTO: PASO=40 R=605 (debe fallar)" >> $LOG
$E/banco/turno.sh $E/banco/banco_full.js CONFIG=$E/banco/config_corregido.json PASO=40 R=605 SEMILLAS=1 D17=0 2>&1 | grep -E "INCOHERENTE|^BANCO" | head -2 >> $LOG; echo "código de salida ${PIPESTATUS[0]}" >> $LOG
for c in "PASO=50" "PASO=40" "PASO=60" "PASO=50 BNS=0.125" "PASO=50 CVAR=absoluta"; do
  echo "===== $c" >> $LOG
  $E/banco/turno.sh $E/banco/banco_full.js CONFIG=$E/banco/config_corregido.json UMBRAL=1000 SIG=0 SEMILLAS=1 D17=0 ETIQUETA=d3_$(echo $c | tr ' =.' '___') $c 2>&1 | grep -E "^BANCO|^motor|^ESCALÓN|^Lecturas|^Sello|^D1 |^D3 |^D4 |^D1/D3|AVISO|^Guardado|Error|INCOHERENTE" >> $LOG
done
echo "FIN $(date '+%F %H:%M:%S')" >> $LOG
