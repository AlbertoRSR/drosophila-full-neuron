#!/bin/bash
# banco/m3/ordenes_f2_g45.sh — F2-(ii), punto g_Na 45 en V½ −44,5 (candidatos/f2r_0_g45) y R6 otra vez con el ruido nuevo (ingeniero y director, M3-08).
# Técnico, 28/11/2026. PARTE=F2-ii, TIPO=elegir. Todas las B-fiel con el ruido NUEVO (RUIDO_BFIEL=ttx45: DE 1,4 mV a −45,3 con TTX; banco/m3/ruido_bfiel.json).
#   red de g45, semillas 1–3: 3 · Salman de g45 sin ruido, −60: 1 · B-fiel de g45, MANT_PA 179,4, 3 semillas: 3
#   · B-fiel semilla 1 en −44,5/30 (MANT_PA 216,9) y en −44,5/60 (MANT_PA 250,5): 2.
#   Total 9 → F2-ii: 57 (presupuesto.js, contando la fallida dd4165) + 9 = 66 de 70 (tope de (ii), confirmado por el director).
cd ~/jarvis-hud/fly/fusion/ln/equipo || exit 1
T=./banco/turno.sh; B=banco/m2/v6_banco.js; O="TIPO=elegir PARTE=F2-ii"; RB="PROTO=bfiel MANERA=corriente I_PA=100 DUR=3 RUIDO_BFIEL=ttx45"
for S in 1 2 3; do $T entrega/full-v2/integrar.js CANDIDATO=candidatos/f2r_0_g45 SEMILLA=$S $O & done
$T $B CANDIDATO=candidatos/f2r_0_g45 PROTO=salman HOLD=-60 SIG_NS=0 $O &
$T $B CANDIDATO=candidatos/f2r_0_g45 $RB SEMILLAS=3 MANT_PA=179.4 $O &
$T $B CANDIDATO=candidatos/f2r_0_g30 $RB SEMILLAS=1 MANT_PA=216.9 $O &
$T $B CANDIDATO=candidatos/f2r_0_g60 $RB SEMILLAS=1 MANT_PA=250.5 $O &
wait
