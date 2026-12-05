#!/bin/bash
# Rejilla ligera de la familia C (solo ajuste; servercasa, nice, ≤ 6 procesos). Uso: rejilla.sh <salida.jsonl> <lista de JSON de cambios, uno por línea>
cd "$(dirname "$0")/../../.."
OUT=$1; shift
cat "$@" | xargs -P 6 -d '\n' -I{} nice -n 10 node informes/3b/familia-C-analisis/ajuste.js '{}' ${QUE:-3c,sal} >> "$OUT"
