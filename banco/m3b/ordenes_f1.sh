#!/usr/bin/env bash
# banco/m3b/ordenes_f1.sh — FASE 1 (listón): todo el examen de comprobación sobre los dos controles (técnico, 04/12/2026; M3B-07).
# Una máquina (servercasa, LOCAL=1), 5 semillas _elegir_ (1001–1005; nunca 121–140), R con 1 semilla por variante (1001), sin la B de 3 s.
# B (5) · S (1) · N-nagel (1) · N-seki (1) · A-red (5) · A3n (5) · R (6 en full-v3, 2 en ln-generica) → 44 corridas×semilla.
# Lanza como mucho 8 a la vez (el tope del trabajador local). Uso: banco/m3b/ordenes_f1.sh > registro.log 2>&1
set -u
cd "$(dirname "${BASH_SOURCE[0]}")/../.."
C="PARTE=F1 FASE=1 LOCAL=1"
{
for m in full-v3 ln-generica; do
  P=banco/m3b/examen/protocolos/$m
  for s in 1001 1002 1003 1004 1005; do [ "$m/$s" = "full-v3/1001" ] && [ -n "${SALTAR_B_V3_1001:-}" ] && continue; echo "banco/m3b/aislada.js MODELO=modelos/$m PROTO=$P/B-3c-5977.json SEMILLA=$s $C"; done
  for p in S-salman N-nagel N-seki; do echo "banco/m3b/aislada.js MODELO=modelos/$m PROTO=$P/$p.json SEMILLA=1001 $C"; done
  for s in 1001 1002 1003 1004 1005; do echo "banco/m3b/aislada.js MODELO=modelos/$m PROTO=$P/A3n.json SEMILLA=$s $C"; done
  for s in 1001 1002 1003 1004 1005; do echo "banco/m3b/red.js MODELO=modelos/$m BLOQUE=A TRAMOS_ARCHIVO=$P/A-red.json SEMILLA=$s $C"; done
  for v in $(node -e "const P=require('./banco/m3b/examen/protocolos.js');console.log(P.variantesR(require('./modelos/$m/registro.json')).map(x=>x.id).join(' '))"); do
    echo "banco/m3b/examen/robustez.js MODELO=modelos/$m VARIANTE=$v SEMILLA=1001 $C"; done
done
} | { if [ -n "${SOLO_A3N:-}" ]; then grep '/A3n\.json'; elif [ -n "${REPETIR_V2:-}" ]; then grep -E 'red\.js|robustez\.js|/A3n\.json'; elif [ -n "${SOLO_RED:-}" ]; then grep -v '^banco/m3b/aislada.js'; else cat; fi; } > /tmp/ordenes_f1.$$   # SOLO_RED=1: solo A-red y R (repetición, M3B-09); REPETIR_V2=1: A-red, R y A3n (M3B-11)
n=0
while read -r S ARGS; do
  T=()
  if [[ "$ARGS" == *TRAMOS_ARCHIVO=* ]]; then f=$(sed 's/.*TRAMOS_ARCHIVO=\([^ ]*\).*/\1/' <<< "$ARGS"); ARGS=$(sed 's/TRAMOS_ARCHIVO=[^ ]*//' <<< "$ARGS"); T=("TRAMOS=$(tr -d '\n ' < "$f")"); fi
  while [ "$(jobs -rp | wc -l)" -ge 8 ]; do wait -n; done
  ( banco/turno.sh "$S" $ARGS "${T[@]}"; echo "FIN $? $S $ARGS" >&2 ) &
  n=$((n + 1)); sleep 1
done < /tmp/ordenes_f1.$$
wait; rm -f /tmp/ordenes_f1.$$; echo "LANZADOS $n" >&2
