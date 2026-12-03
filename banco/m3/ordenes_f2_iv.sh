#!/bin/bash
# banco/m3/ordenes_f2_iv.sh — F2-(iv), KCNQ en el cuerpo y en la zona (M3-10; ingeniero, informes/m3-f2-sodio.md §11.1; biólogo 2d7331d). Técnico, 28/11/2026.
# 4 candidatos (membrana A, toda la zona, V½ −44,5, Kdr 2,5·g_Na): f2k_g45_k16, f2k_g45_k32, f2k_g60_k32, f2k_g60_k48.
# Por candidato: red semillas 1–3 (3) · Salman sin ruido −60 (1) · B-fiel corriente 100 pA, 3 s, ruido nuevo, 3 semillas (3) · B-fiel sello, 1 semilla (1).
# Total 32 corridas×semilla (PARTE=F2-iv, TIPO=elegir; tope de (iv): 40). Confirmado por el director: el 28 de M3-10 era sin la B-fiel con sello que pidió el revisor. I_b y sellos del estado estacionario del ingeniero (los cuatro, estables).
# Uso: bash banco/m3/ordenes_f2_iv.sh       (lanza 32 trabajos: 12 red + 4 Salman + 8 B-fiel, como mucho 14 a la vez)
cd ~/jarvis-hud/fly/fusion/ln/equipo || exit 1
T=./banco/turno.sh; B=banco/m2/v6_banco.js; O="TIPO=elegir PARTE=F2-iv"; RB="PROTO=bfiel I_PA=100 DUR=3 RUIDO_BFIEL=ttx45"
turno() { while [ "$(jobs -rp | wc -l)" -ge 14 ]; do sleep 5; done; "$T" "$@" & }
for x in "f2k_g45_k16 254.1 5.61" "f2k_g45_k32 306.2 6.76" "f2k_g60_k32 291.0 6.42" "f2k_g60_k48 342.1 7.55"; do
  set -- $x; C=candidatos/$1
  for S in 1 2 3; do turno entrega/full-v2/integrar.js CANDIDATO=$C SEMILLA=$S $O; done
  turno $B CANDIDATO=$C PROTO=salman HOLD=-60 SIG_NS=0 $O
  turno $B CANDIDATO=$C $RB MANERA=corriente SEMILLAS=3 MANT_PA=$2 $O
  turno $B CANDIDATO=$C $RB MANERA=sello SEMILLAS=1 SELLO_NS=$3 $O
done
wait
