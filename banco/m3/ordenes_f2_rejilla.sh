#!/bin/bash
# banco/m3/ordenes_f2_rejilla.sh — F2-(ii), REJILLA (ingeniero, informes/m3-f2-sodio.md §5; técnico, 28/11/2026). NO SE LANZA hasta que el director dé paso.
# 9 puntos sobre la membrana A, sodio en toda la zona, s∞ Wang: V½ {−49,5; −44,5; −39,5} (para_ds_mV −5/0/+5) × g_Na {30; 60; 120} (Kdr 2,5·g_Na).
#   Candidatos: candidatos/f2r_<m5|0|p5>_g<30|60|120>; el (−5; 60) es candidatos/f2_zona49 (ya hecho en el quitar y poner).
# Corridas×semilla (PARTE=F2-ii, TIPO=elegir): red 26 + Salman 8 + B-fiel 12 (estables, 3 semillas) + 5 (inestables, 1 semilla) = 51
#   (+ 5 del quitar y poner = 56 de 70). Mantenimiento de B-fiel (manera b): I_b a −45,3 de ingenieria/m3_f2_tabla_f1.json.
# Uso: bash banco/m3/ordenes_f2_rejilla.sh red | salman | bfiel | todo     (nunca más de 14 trabajos a la vez)
cd ~/jarvis-hud/fly/fusion/ln/equipo || exit 1
T=./banco/turno.sh; B=banco/m2/v6_banco.js; O="TIPO=elegir PARTE=F2-ii"
cand() { [ "$1" = "m5" ] && [ "$2" = "60" ] && echo candidatos/f2_zona49 || echo "candidatos/f2r_$1_g$2"; }
turno() { while [ "$(jobs -rp | wc -l)" -ge 14 ]; do sleep 5; done; "$T" "$@" & }
red() {     # 3 semillas × 9 puntos, sin la semilla 1 del (−5; 60) → 26
  for d in m5 0 p5; do for g in 30 60 120; do for s in 1 2 3; do
    [ "$d" = m5 ] && [ "$g" = 60 ] && [ "$s" = 1 ] && continue
    turno entrega/full-v2/integrar.js CANDIDATO=$(cand $d $g) SEMILLA=$s $O
  done; done; done; }
salman() {  # sin ruido, −60 pA, 8 puntos (sin el (−5; 60)) → 8
  for d in m5 0 p5; do for g in 30 60 120; do [ "$d" = m5 ] && [ "$g" = 60 ] && continue
    turno $B CANDIDATO=$(cand $d $g) PROTO=salman HOLD=-60 SIG_NS=0 $O
  done; done; }
bfiel() {   # manera b, 100 pA, 3 s: 3 semillas en los 4 estables (12) y 1 en los 5 inestables (5)
  for x in "m5 30 229.0 3" "m5 60 201.2 3" "0 30 216.9 3" "p5 30 203.3 3" \
           "m5 120 331.4 1" "0 60 250.5 1" "0 120 222 1" "p5 60 315 1" "p5 120 249.4 1"; do
    set -- $x; turno $B CANDIDATO=$(cand $1 $2) PROTO=bfiel MANERA=corriente I_PA=100 DUR=3 SEMILLAS=$4 MANT_PA=$3 $O
  done; }
case "$1" in
  red) red ;; salman) salman ;; bfiel) bfiel ;; todo) red; salman; bfiel ;;
  *) echo "uso: $0 red | salman | bfiel | todo"; exit 2 ;;
esac
wait
