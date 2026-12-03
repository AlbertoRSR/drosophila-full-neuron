#!/bin/bash
# banco/m3/ordenes_f4.sh — F4, comprobaciones de los dos finalistas (M3-12; ingeniero, informes/m3-plan-F4.md §6). Técnico, 28/11/2026.
# Finalistas: candidatos/f2k_g45_k16 (k16) y candidatos/f2r_0_g45 (g45). PARTE=F4, TIPO=elegir, semillas 1–3; B-fiel con RUIDO_BFIEL=ttx45.
# Mantenimientos (estado estacionario, ingeniero): k16 b 254,1 pA / a 5,61 nS; g45 b 179,4 pA / a 3,96 nS (los mismos para 50, 100 y 125 pA).
# tanda1 (50 corridas×semilla; el plan da 56 con las 6 de la tanda 2):
#   B-fiel 3 s, 2 maneras × 50/100/125 pA × 3 semillas, sin repetir lo hecho (k16 b-100 ×3 y a-100 semilla 1; g45 b-100 ×3): k16 14 · g45 15
#   B-ΔV (PROTO=3c, I_ΔV, 3 s) 3 + 3 · Salman HOLD 0 sin ruido 1 + 1 · F–I con el ruido de la base de Salman (SALMAN_SD_BASE_MV 0,3, HOLD −60) 1 + 1
#   A4 (a4_bateria.js, orden exacta del plan) 1 + 1 · red con SIN_CORTE_FULL=1 (P2-75), semillas 1–3, 3 + 3
#   A3-n de g45, σ 0,82, 3 semillas, I_A3N 158,125 pA (soma a −50,50 sin ruido; montaje 20261128-221606-686b73) 3
# tanda2 (6): B-fiel 6 s, 3 semillas, en la mejor (manera, I) de cada finalista con 3 s. Se pasa a mano:
#   bash banco/m3/ordenes_f4.sh tanda2 <manera_k16> <I_k16> <manera_g45> <I_g45>      (manera: sello | corriente; I: 50 | 100 | 125)
#   (banco/m3/tabla_fase1.js --mejor elige hoy entre los candidatos de la Fase 1: hay que pasarle estos dos)
cd ~/jarvis-hud/fly/fusion/ln/equipo || exit 1
T=./banco/turno.sh; B=banco/m2/v6_banco.js; O="TIPO=elegir PARTE=F4"; K16=candidatos/f2k_g45_k16; G45=candidatos/f2r_0_g45
RB="PROTO=bfiel DUR=3 RUIDO_BFIEL=ttx45"
turno() { while [ "$(jobs -rp | wc -l)" -ge 14 ]; do sleep 5; done; "$T" "$@" & }
mant() { case "$1_$2" in k16_corriente) echo MANT_PA=254.1 ;; k16_sello) echo SELLO_NS=5.61 ;; g45_corriente) echo MANT_PA=179.4 ;; g45_sello) echo SELLO_NS=3.96 ;; esac; }
case "$1" in
  tanda1)
    # B-fiel 3 s
    for I in 50 125; do for M in corriente sello; do turno $B CANDIDATO=$K16 $RB MANERA=$M I_PA=$I SEMILLAS=3 $(mant k16 $M) $O; done; done
    turno $B CANDIDATO=$K16 $RB MANERA=sello I_PA=100 SEMILLA0=2 SEMILLAS=2 $(mant k16 sello) $O      # faltan las semillas 2 y 3
    for I in 50 125; do turno $B CANDIDATO=$G45 $RB MANERA=corriente I_PA=$I SEMILLAS=3 $(mant g45 corriente) $O; done
    for I in 50 100 125; do turno $B CANDIDATO=$G45 $RB MANERA=sello I_PA=$I SEMILLAS=3 $(mant g45 sello) $O; done
    for C in $K16 $G45; do
      turno $B CANDIDATO=$C PROTO=3c PASO=dV DUR=3 SEMILLAS=3 $O                                         # B-ΔV
      turno $B CANDIDATO=$C PROTO=salman HOLD=0 SIG_NS=0 $O                                              # C: HOLD 0 (sensibilidad)
      turno $B CANDIDATO=$C PROTO=salman HOLD=-60 SALMAN_SD_BASE_MV=0.3 SEMILLAS=1 $O                    # C: F–I con ruido de Salman
      turno banco/m2/a4_bateria.js FASES=RTAPL SUF=f4_$(basename $C) CANDIDATO=$C FULL_TIPOS=b SEMILLA=1 $O   # A4
      for S in 1 2 3; do turno entrega/full-v2/integrar.js CANDIDATO=$C SEMILLA=$S SIN_CORTE_FULL=1 $O; done   # red + sinapsis 1–4
    done
    turno $B CANDIDATO=$G45 PROTO=a3n SIGMA_A3N=0.82 I_A3N=158.125 SEMILLAS=3 $O                         # A3-n de g45
    ;;
  tanda2)
    [ $# -eq 5 ] || { echo "uso: $0 tanda2 <manera_k16> <I_k16> <manera_g45> <I_g45>"; exit 2; }
    turno $B CANDIDATO=$K16 PROTO=bfiel DUR=6 RUIDO_BFIEL=ttx45 MANERA=$2 I_PA=$3 SEMILLAS=3 $(mant k16 $2) $O
    turno $B CANDIDATO=$G45 PROTO=bfiel DUR=6 RUIDO_BFIEL=ttx45 MANERA=$4 I_PA=$5 SEMILLAS=3 $(mant g45 $4) $O
    ;;
  *) echo "uso: $0 tanda1 | tanda2 <manera_k16> <I_k16> <manera_g45> <I_g45>"; exit 2 ;;
esac
wait
