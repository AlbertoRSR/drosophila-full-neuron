#!/bin/bash
# banco/m3/ordenes_fase1.sh — ÓRDENES EXACTAS de la Fase 1 para el banco (técnico, 28/11/2026; informes/m3-plan-fase1.md §2–§4 y §7, M3-03).
# 48 (1.1) + 12 (1.2) + 6 (1.3) = 66 corridas×semilla. Semillas 1, 2 y 3, las mismas en todo (SEMILLAS=3 empieza en SEMILLA0=1).
# Montaje comprobado (MONTAJE OK fase1): rampa sin ruido sin disparos en los TEH1, soma a −45,3 al final de la espera, altura fina.
# Uso: bash banco/m3/ordenes_fase1.sh 1.1 | 1.2 | 1.3     (cada bloque lanza sus trabajos a la vez y espera; ≤ 16 a la vez)
#      La 1.1-6s va DESPUÉS de la 1.1, con la mejor combinación de cada modelo: bash banco/m3/ordenes_fase1.sh 1.1-6s <manera_fin> <I_fin> <manera_v9a> <I_v9a>
cd ~/jarvis-hud/fly/fusion/ln/equipo || exit 1
T=./banco/turno.sh; B=banco/m2/v6_banco.js; FIN=candidatos/v6t_R200_na60_k150; V9A=candidatos/v9a_K70_t230; WANG=candidatos/v6_wang
case "$1" in
  1.1)   # finalista y V9-A × (sello, corriente) × (50, 100, 125 pA), 3 s → 12 trabajos × 3 = 36; Wang (solo corriente) × (100, 125) → 2 × 3 = 6
    for C in $FIN $V9A; do for M in sello corriente; do for I in 50 100 125; do
      $T $B CANDIDATO=$C PROTO=bfiel MANERA=$M I_PA=$I DUR=3 SEMILLAS=3 TIPO=elegir &
    done; done; done
    for I in 100 125; do $T $B CANDIDATO=$WANG PROTO=bfiel MANERA=corriente I_PA=$I DUR=3 SEMILLAS=3 TIPO=elegir & done
    wait ;;
  1.1-6s)   # 6 s solo con la mejor combinación de finalista y de V9-A → 2 × 3 = 6
    [ $# -eq 5 ] || { echo "uso: $0 1.1-6s <manera_fin> <I_fin> <manera_v9a> <I_v9a>"; exit 2; }
    $T $B CANDIDATO=$FIN PROTO=bfiel MANERA=$2 I_PA=$3 DUR=6 SEMILLAS=3 TIPO=elegir &
    $T $B CANDIDATO=$V9A PROTO=bfiel MANERA=$4 I_PA=$5 DUR=6 SEMILLAS=3 TIPO=elegir &
    wait ;;
  1.2)   # Salman con conductancia de reposo 16,76 nS en el soma (⚪, no pipeta; S11 y 0.7 §4), ruido 0,8 nS como la misión 2 → 4 × 3 = 12
    for C in $FIN $V9A; do for H in -60 0; do
      $T $B CANDIDATO=$C PROTO=salman HOLD=$H SIG_NS=0.8 SEMILLAS=3 COND_REPOSO_SOMA_NS=16.76 TIPO=elegir &
    done; done
    wait ;;
  1.3)   # finalista en la red, reposo −65 frente a −62 mV, semillas 1–3, mismo commit → 6
    for R in -65 -62; do for S in 1 2 3; do
      $T entrega/full-v2/integrar.js CANDIDATO=$FIN SEMILLA=$S REPOSO_MV=$R TIPO=elegir &
    done; done
    wait ;;
  *) echo "uso: $0 1.1 | 1.1-6s … | 1.2 | 1.3"; exit 2 ;;
esac
