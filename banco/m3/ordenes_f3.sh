#!/bin/bash
# banco/m3/ordenes_f3.sh — F3, A3-n (M3-11; ingeniero, informes/m3-f3-a3n.md §4; firma del biólogo §5). Técnico, 28/11/2026.
# Célula aislada (contexto red) con corriente sostenida 186,6 pA (soma a −50,5) y ruido calibrado con TTX a SIGMA_A3N mV. 3 semillas cada una:
#   σ 0,82: base (f2k_g45_k16), sin s1 (f3_g45k16_sins1) y τ s1 × 3 (f3_g45k16_s1x3) → 9 · σ 1,4: base y sin s1 → 6 · σ 2,0: base → 3.
# Total 18 corridas×semilla (PARTE=F3, TIPO=elegir).
cd ~/jarvis-hud/fly/fusion/ln/equipo || exit 1
T=./banco/turno.sh; B=banco/m2/v6_banco.js; O="PROTO=a3n SEMILLAS=3 TIPO=elegir PARTE=F3"
BASE=candidatos/f2k_g45_k16; SIN=candidatos/f3_g45k16_sins1; X3=candidatos/f3_g45k16_s1x3
for C in $BASE $SIN $X3; do $T $B CANDIDATO=$C SIGMA_A3N=0.82 $O & done
for C in $BASE $SIN; do $T $B CANDIDATO=$C SIGMA_A3N=1.4 $O & done
$T $B CANDIDATO=$BASE SIGMA_A3N=2.0 $O &
wait
