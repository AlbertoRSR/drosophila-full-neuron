#!/bin/bash
# Patrón de Seki, regla v2 (banco/examen/reglas/20261122-014301-director-D2-admisibles-v2.md). Banco, 22/11/2026.
E=~/jarvis-hud/fly/fusion/ln/equipo; CF=$E/banco/config_corregido.json; R=$E/banco/registros/d2v2; mkdir -p $R
DUM='ADAPT_JSON={"C":{"vHalf":-70,"k":10.5}}'
V="V11ka4.3 -40 6.0 4.3 -38 DUM
V11ka5.5 -40 6.0 5.5 -40 DUM
V11ka8.9 -40 6.0 8.9 -44 DUM
V13 -41.4 4.8 5.5 -41 DUM
V1 -41.4 4.8 5.5 -43 WANG"
echo "$V" | while read n vi ki ka U lenta; do
  AJ=; [ $lenta = DUM ] && AJ=$DUM
  ( $E/banco/turno.sh $E/banco/seki_igualV.js CONFIG=$CF CVAR=absoluta PASO=50 FVI=$vi FKI=$ki FKA=$ka UMBRAL=$U ETIQUETA=$n $AJ > $R/igualV_$n.log 2>&1
    I=$(grep "^CORRIENTES" $R/igualV_$n.log | awk '{print $2","$3","$4}')
    [ -z "$I" ] && { echo "sin corrientes" >> $R/igualV_$n.log; exit 1; }
    for A in 3.97 1 8; do $E/banco/turno.sh $E/banco/diag_seki_patron.js CONFIG=$CF CVAR=absoluta PASO=50 FVI=$vi FKI=$ki FKA=$ka UMBRAL=$U ANS=$A SIG=5.54 TAUI=40 SEMILLAS=30 SOLO_CORR=1 PULSOS=$I ETIQUETA=d2v2_${n}_a$A $AJ > $R/igual_${n}_a$A.log 2>&1 & done
    $E/banco/turno.sh $E/banco/diag_seki_patron.js CONFIG=$CF CVAR=absoluta PASO=50 FVI=$vi FKI=$ki FKA=$ka UMBRAL=$U ANS=3.97 SIG=5.54 TAUI=40 SEMILLAS=30 SOLO_CORR=1 ETIQUETA=d2v2_${n}_nominal $AJ > $R/nominal_${n}.log 2>&1 &
    wait ) &
done; wait
