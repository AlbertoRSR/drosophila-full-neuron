#!/bin/bash
# H12, fases d7 y base (banco, 22/11/2026). Uso: banco/h12_correr.sh d7|base  (antes: node banco/h12_plan.js d7|base).
# FASE info (06:15): solo INFORMACIÓN, no decide: la 3C de la sub-malla central de H12b (ninguna pasa D7) en el umbral más alto de su margen de Seki, A 2, 40/50/60 pA.
# FASE rep (06:41): repetición ÚNICA de un fallo marginal (criterio global punto 4; marginal = fallos de la real = p95 nulo + 1): semillas 31–60, se decide con las 60.
# Máximo 20 turno.sh vivos a la vez. Mismos ajustes que H8A2 (D7: 50 pA, ruido 5,54 pA/40 ms, 30 semillas, sin D17, lectura vectorial, solo D7)
# y que la tabla entera de R6 (40/50/60 pA con ruido 4,43/5,54/6,69 pA; 30 semillas; lectura vectorial, que es la que puntúa).
E=~/jarvis-hud/fly/fusion/ln/equipo; CF=$E/banco/config_corregido.json; R=$E/banco/registros/h12; FASE=$1
uno() { n=$1; U=$2; A=$3; P=${4:-50}; read _ vi ki ka aj Pn g < <(grep "^$n " $E/banco/h12_combos.txt)
  X=(FVI=$vi FKI=$ki FKA=$ka ADAPT_JSON=$aj); [ "$Pn" != "-" ] && X+=(SODIOP=$Pn); [ "$g" != "-" ] && X+=(DMV=$g)
  case $P in 40) SG=4.43;; 50) SG=5.54;; 60) SG=6.69;; esac
  if [ "$FASE" = d7 ]; then ET=H12D7_${n}_u${U#-}_a$A
    $E/banco/turno.sh $E/banco/banco_full.js CONFIG=$CF CVAR=absoluta PASO=50 UMBRAL=$U ANS=$A SIG=5.54 TAUI=40 SEMILLAS=30 D17=0 LECTURA=vector SOLO=D7_primer "${X[@]}" ETIQUETA=$ET > $R/$ET.log 2>&1
  else ET=$(case $FASE in info) echo H12info;; rep) echo H12rep;; *) echo H12base;; esac)_${n}_u${U#-}_a${A}_p$P; [ "$FASE" = rep ] && X+=(SEMILLA0=31)
    $E/banco/turno.sh $E/banco/banco_full.js CONFIG=$CF CVAR=absoluta PASO=$P UMBRAL=$U ANS=$A SIG=$SG TAUI=40 SEMILLAS=30 LECTURA=vector "${X[@]}" ETIQUETA=$ET > $R/$ET.log 2>&1
  fi; }
export -f uno; export E CF R FASE
xargs -P 20 -L 1 bash -c 'uno "$0" "$1" "$2" "$3"' < $R/plan_$FASE.txt
echo "FIN $FASE $(date '+%F %H:%M:%S')"
