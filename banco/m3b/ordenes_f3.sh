#!/usr/bin/env bash
# banco/m3b/ordenes_f3.sh — FASE 3, parte 1 (M3B-34): el examen de comprobación entero con las semillas reservadas 121–140,
# sobre los modelos de la parte 1 de banco/m3b/ORDEN-FASE3.json (full-B-sinJ4, full-C, full-v3, ln-generica). full-A2 NO (M3B-33).
# Una máquina (servercasa, LOCAL=1). Por modelo: B-3c-5977 (20) · S (1) · N-nagel (1) · N-seki (1) · A3n (5) · A-red (20) · R (3 por variante)
# → 66 por modelo de la Full (6 variantes R) y 54 en ln-generica (2) = 252 corridas×semilla. La B de 3 s (solo informa) no se corre.
# PARTE_ORDEN=parte_2: la parte 2 (full-A2, 66; M3B-35).
# Lanza como mucho 8 a la vez (tope del trabajador local). Uso: banco/m3b/ordenes_f3.sh > registro.log 2>&1   (SECO=1: solo lista)
set -u
cd "$(dirname "${BASH_SOURCE[0]}")/../.."
PO=${PARTE_ORDEN:-parte_1}   # parte_2 (M3B-35): full-A2 fuera de concurso, con COLA_TOPE_S=10800
if [ "$PO" = parte_2 ]; then C="PARTE=F3-2 FASE=3 LOCAL=1 COLA_TOPE_S=10800"; else C="PARTE=F3-1 FASE=3 LOCAL=1"; fi
S20=$(seq 121 140); S5=$(seq 121 125); S3=$(seq 121 123)
L=$(mktemp)
for m in $(node -e "console.log(require('./banco/m3b/ORDEN-FASE3.json').partes['$PO'].modelos.map(x=>x.replace('modelos/','')).join(' '))"); do
  [ "$m" = full-A2 ] && [ "$PO" != parte_2 ] && continue
  P=banco/m3b/examen/protocolos/$m
  for s in $S20; do echo "banco/m3b/aislada.js MODELO=modelos/$m PROTO=$P/B-3c-5977.json SEMILLA=$s $C"; done
  for p in S-salman N-nagel N-seki; do echo "banco/m3b/aislada.js MODELO=modelos/$m PROTO=$P/$p.json SEMILLA=121 $C"; done
  for s in $S5; do echo "banco/m3b/aislada.js MODELO=modelos/$m PROTO=$P/A3n.json SEMILLA=$s $C"; done
  for s in $S20; do echo "banco/m3b/red.js MODELO=modelos/$m BLOQUE=A TRAMOS_ARCHIVO=$P/A-red.json SEMILLA=$s $C"; done
  for v in $(node -e "const P=require('./banco/m3b/examen/protocolos.js');console.log(P.variantesR(require('./modelos/$m/registro.json')).map(x=>x.id).join(' '))"); do
    for s in $S3; do echo "banco/m3b/examen/robustez.js MODELO=modelos/$m VARIANTE=$v SEMILLA=$s $C"; done; done
done > "$L"
if [ -n "${FALTAN:-}" ]; then   # FALTAN=1: quita las órdenes que ya tienen su resultado _comprobar_ de FASE 3 (no repite lo hecho)
  R=banco/resultados/m3b; L2=$(mktemp)
  while read -r S ARGS; do
    m=$(sed 's/.*MODELO=modelos\/\([^ ]*\).*/\1/' <<< "$ARGS"); se=$(sed 's/.*SEMILLA=\([0-9]*\).*/\1/' <<< "$ARGS")
    case "$S" in
      *aislada.js) k="aislada_${m}_$(sed 's/.*PROTO=[^ ]*\/\([^/ ]*\)\.json.*/\1/' <<< "$ARGS")_s${se}_comprobar_opc-FASE3-";;
      *red.js) k="red_${m}_A_s${se}_comprobar_opc-FASE3-";;
      *robustez.js) k="robustez_${m}_$(sed 's/.*VARIANTE=\([^ ]*\).*/\1/' <<< "$ARGS")_s${se}_comprobar_opc-FASE3-";;
    esac
    ls "$R" | grep -q "^$k" || echo "$S $ARGS"
  done < "$L" > "$L2"; mv "$L2" "$L"
fi
echo "ORDENES $(wc -l < "$L")" >&2
if [ -n "${SECO:-}" ]; then cat "$L"; rm -f "$L"; exit 0; fi
n=0
while read -r S ARGS; do
  T=()
  if [[ "$ARGS" == *TRAMOS_ARCHIVO=* ]]; then f=$(sed 's/.*TRAMOS_ARCHIVO=\([^ ]*\).*/\1/' <<< "$ARGS"); ARGS=$(sed 's/TRAMOS_ARCHIVO=[^ ]*//' <<< "$ARGS"); T=("TRAMOS=$(tr -d '\n ' < "$f")"); fi
  while [ "$(jobs -rp | wc -l)" -ge 8 ]; do wait -n; done
  ( banco/turno.sh "$S" $ARGS "${T[@]}"; echo "FIN $? $S $ARGS" >&2 ) &
  n=$((n + 1)); sleep 1
done < "$L"
wait; rm -f "$L"; echo "LANZADOS $n" >&2
