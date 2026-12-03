#!/bin/bash
# banco/m3/ordenes_f2_quitar.sh — F2-(ii), prueba de quitar y poner del sodio cercano (ingeniero, informes/m3-f2-sodio.md §3; técnico, 28/11/2026).
# Membrana A (f1s_margen), s∞ Wang desplazada −5 mV (V½ −49,5). Z = candidatos/f2_zona49 (zona repartida, 60/150); C = candidatos/f2_cerca49
# (banda 20–66,5 µm, 249,0/622,6: mismo g_Na total, 597,4 frente a 597,5 nS; «cerca» de la membrana igual en los dos: 45 compartimentos).
# 5 corridas×semilla (PARTE=F2-ii, TIPO=elegir). No se lanza hasta la firma del biólogo.
cd ~/jarvis-hud/fly/fusion/ln/equipo || exit 1
T=./banco/turno.sh; B=banco/m2/v6_banco.js; Z=candidatos/f2_zona49; C=candidatos/f2_cerca49; O="TIPO=elegir PARTE=F2-ii"
$T $B CANDIDATO=$C PROTO=salman HOLD=-60 SIG_NS=0 $O &                                    # 1: Salman sin ruido, con altura del disparo
$T $B CANDIDATO=$Z PROTO=salman HOLD=-60 SIG_NS=0 $O &                                    # 2
$T entrega/full-v2/integrar.js CANDIDATO=$C SEMILLA=1 $O &                                # 3: red
$T entrega/full-v2/integrar.js CANDIDATO=$Z SEMILLA=1 $O &                                # 4
$T $B CANDIDATO=$C PROTO=bfiel MANERA=corriente I_PA=100 DUR=3 SEMILLAS=1 MANT_PA=172.3 $O &   # 5: B-fiel, I_b 172,3 pA (ingeniero) → llega_al_objetivo
wait
