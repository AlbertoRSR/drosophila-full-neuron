#!/bin/bash
# banco/m3/ordenes_f1.sh — ÓRDENES de F1 paso 2 (2B; informes/m3-plan-2B.md §1; ingeniero; firma del biólogo 1f1358a). Técnico, 28/11/2026.
# Fijado por el ingeniero (28/11, 22 de 40 corridas×semilla):
#   red: A1/A2 en la red (integrar.js, olor 1 s), A, B y la v2, semillas 1–3 emparejadas → 9 (la v2 otra vez: misma huella y semillas);
#   salman: SIN ruido (SIG_NS=0, determinista: 1 corrida por caso), solo A y B, HOLD −60 y 0 → 4 (la v2 sin ruido ya existe de la misión 2);
#   bdv: B-ΔV a 100 pA (PROTO=3c PASO=100 DUR=3), A, B y la v2, semillas 1–3 → 9 (la v2 de la misión 2 fue con 116,5 pA).
# Uso: bash banco/m3/ordenes_f1.sh red | salman | bdv
cd ~/jarvis-hud/fly/fusion/ln/equipo || exit 1
T=./banco/turno.sh; B=banco/m2/v6_banco.js; CS="candidatos/f1s_margen candidatos/f1s_libre candidatos/v6t_R200_na60_k150"
case "$1" in
  red)    for C in $CS; do for S in 1 2 3; do $T entrega/full-v2/integrar.js CANDIDATO=$C SEMILLA=$S TIPO=elegir PARTE=F1 & done; done; wait ;;
  salman) for C in candidatos/f1s_margen candidatos/f1s_libre; do for H in -60 0; do $T $B CANDIDATO=$C PROTO=salman HOLD=$H SIG_NS=0 TIPO=elegir PARTE=F1 & done; done; wait ;;
  bdv)    for C in $CS; do $T $B CANDIDATO=$C PROTO=3c PASO=100 DUR=3 SEMILLAS=3 TIPO=elegir PARTE=F1 & done; wait ;;
  *) echo "uso: $0 red | salman | bdv"; exit 2 ;;
esac
