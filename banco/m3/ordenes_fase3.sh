#!/bin/bash
# banco/m3/ordenes_fase3.sh — FASE 3: elección con semillas NUEVAS 101–120, «_comprobar_», las mismas en los dos finalistas (M3-15; expediente
# informes/m3-expediente-fase3.md, M3-12/M3-13; banco/m3/expedientes/fase3_*.json). Técnico, 03/12/2026. PARTE=F3, TIPO=comprobar.
# Finalistas: k16 = candidatos/f2k_g45_k16 · g45 = candidatos/f2r_0_g45. B-fiel siempre con RUIDO_BFIEL=ttx45 (M3-08).
# Mantenimientos (estado estacionario, ingeniero): k16 b 254,1 pA / a 5,61 nS; g45 b 179,4 pA / a 3,96 nS.
#
# DECIDE (entra en elegir.js) — 210 corridas×semilla:
#   A  red X4 (integrar.js, olor 1 s), semillas 101–120, una corrida por semilla ............. 20 × 2 = 40
#   B  B-fiel 3 s, sello y corriente × 100 y 125 pA, semillas 101–120 en 4 trozos de 5 ........ 80 × 2 = 160
#   C  Salman −60 pA con ruido de base 0,17 mV, semillas 101–105, un archivo ................ 5 × 2 = 10
# INFORMA (no entra en el expediente; M3-12) — 30, semillas 101–103 (3 por prueba, 15 por finalista):
#   B-fiel 6 s en la combinación de F4 (k16 corriente 100; g45 corriente 125) · B-fiel 50 pA, solo corriente (para no pasar de 240)
#   · B-ΔV (PROTO=3c, I_ΔV, 3 s) · A4 1–10 (a4_bateria.js, una semilla por trabajo) · A3-n σ 0,82 (k16 186,6 pA; g45 158,125 pA)
# TOTAL 240 corridas×semilla (tope de la Fase 3: 240). 88 trabajos, como mucho 14 a la vez.
# Después de C: python3 -I banco/m3/c_salman_semillas.py <salman_v6_<cand>_h-60_comprobar_…> banco/registros/m3/c_salman_<cand>_h-60_comprobar.json
# Uso: bash banco/m3/ordenes_fase3.sh decide | informa | todo
cd ~/jarvis-hud/fly/fusion/ln/equipo || exit 1
T=./banco/turno.sh; B=banco/m2/v6_banco.js; O="TIPO=comprobar PARTE=F3"
turno() { while [ "$(jobs -rp | wc -l)" -ge 14 ]; do sleep 5; done; "$T" "$@" & }
mant() { case "$1_$2" in k16_corriente) echo MANT_PA=254.1 ;; k16_sello) echo SELLO_NS=5.61 ;; g45_corriente) echo MANT_PA=179.4 ;; g45_sello) echo SELLO_NS=3.96 ;; esac; }
dir() { [ "$1" = k16 ] && echo candidatos/f2k_g45_k16 || echo candidatos/f2r_0_g45; }
decide() {
  for c in k16 g45; do C=$(dir $c)
    turno $B CANDIDATO=$C PROTO=salman HOLD=-60 SALMAN_SD_BASE_MV=0.17 SEMILLAS=5 SEMILLA0=101 $O            # C (el más largo, primero)
    for M in sello corriente; do for I in 100 125; do for S0 in 101 106 111 116; do
      turno $B CANDIDATO=$C PROTO=bfiel MANERA=$M I_PA=$I DUR=3 RUIDO_BFIEL=ttx45 SEMILLA0=$S0 SEMILLAS=5 $(mant $c $M) $O   # B
    done; done; done
    for S in $(seq 101 120); do turno entrega/full-v2/integrar.js CANDIDATO=$C SEMILLA=$S $O; done           # A
  done; }
informa() {
  for c in k16 g45; do C=$(dir $c); [ $c = k16 ] && I6=100 || I6=125; [ $c = k16 ] && IA=186.6 || IA=158.125
    turno $B CANDIDATO=$C PROTO=bfiel MANERA=corriente I_PA=$I6 DUR=6 RUIDO_BFIEL=ttx45 SEMILLA0=101 SEMILLAS=3 $(mant $c corriente) $O
    turno $B CANDIDATO=$C PROTO=bfiel MANERA=corriente I_PA=50 DUR=3 RUIDO_BFIEL=ttx45 SEMILLA0=101 SEMILLAS=3 $(mant $c corriente) $O
    turno $B CANDIDATO=$C PROTO=3c PASO=dV DUR=3 SEMILLA0=101 SEMILLAS=3 $O
    turno $B CANDIDATO=$C PROTO=a3n SIGMA_A3N=0.82 I_A3N=$IA SEMILLA0=101 SEMILLAS=3 $O
    for S in 101 102 103; do turno banco/m2/a4_bateria.js FASES=RTAPL SUF=f3_comprobar_$(basename $C)_s$S CANDIDATO=$C FULL_TIPOS=b SEMILLA=$S $O; done
  done; }
case "$1" in decide) decide ;; informa) informa ;; todo) decide; informa ;; *) echo "uso: $0 decide | informa | todo"; exit 2 ;; esac
wait
