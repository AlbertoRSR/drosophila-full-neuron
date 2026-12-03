#!/usr/bin/env bash
# entrega/full-v2/regenerar.sh — REHACE tabla.md DE LA v2 DESDE LOS RESULTADOS EN BRUTO (banco, misión 3, tarea 0.4; 28/11/2026).
# Plantilla para la v3: se copia, se cambia COMMIT y la lista de resultados en hacer_tabla.js, y se rehace resultados.sha256.
#
# Qué hace, en este orden:
#   1. Saca el código y los datos con que se escribió la tabla, tal como estaban en el commit COMMIT (git archive), a una carpeta temporal.
#      Así da igual que alguien cambie después puntuacion_red.js o bootstrap.js: la tabla se rehace con el código de entonces.
#   2. Enlaza banco/resultados (los JSON en bruto no van en git) y comprueba la huella sha256 de CADA archivo usado: código, datos y
#      resultados (resultados.sha256; lista exacta, escrita, no por patrón). Si una sola no coincide, para.
#   3. Corre puntuacion_salman.py sobre los 4 resultados de Salman (C) y hacer_tabla.js (A, B, D, A4) → tabla nueva.
#   4. La compara con entrega/full-v2/tabla.md: «IDÉNTICA» (sale 0) o la diferencia (sale 1).
# Uso (desde cualquier sitio):   entrega/full-v2/regenerar.sh            → comprueba
#                                entrega/full-v2/regenerar.sh --escribir → además sobrescribe tabla.md con la nueva
# Ligero: solo lee (≈ 5–10 min en el servidor, sobre todo Salman). Va con nice.
set -euo pipefail
COMMIT=05d9ffd05435
EQ="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
SHA="$EQ/entrega/full-v2/resultados.sha256"
PY="${PY:-$HOME/jarvis-hud/fly/atlas/venv/bin/python3}"   # Python con numpy (el del sistema no lo tiene)
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
cd "$EQ"

echo "1/4 código y datos del commit $COMMIT"
grep -v '  banco/resultados/' "$SHA" | awk '{print $2}' > "$TMP/lista_git"
git archive "$COMMIT" -- $(cat "$TMP/lista_git") | tar -x -C "$TMP"
ln -s "$EQ/banco/resultados" "$TMP/banco/resultados"

echo "2/4 huellas ($(wc -l < "$SHA") archivos)"
( cd "$TMP" && sha256sum --quiet --strict -c "$SHA" ) || { echo "HUELLA DISTINTA: la tabla no se puede rehacer con estos archivos"; exit 2; }

echo "3/4 Salman (C) y tabla"
mkdir -p "$TMP/salman"
for f in $(grep -o 'banco/resultados/salman_[^ ]*\.json' "$SHA"); do
  nice "$PY" -I -W ignore::RuntimeWarning "$TMP/banco/f3/puntuacion_salman.py" "$TMP/$f" --json "$TMP/salman/$(basename "$f")" > /dev/null
done
( cd "$TMP" && nice node entrega/full-v2/hacer_tabla.js --salman "$TMP/salman" > "$TMP/tabla.md" )

echo "4/4 comparación con entrega/full-v2/tabla.md"
if [ "${1:-}" = "--escribir" ]; then cp "$TMP/tabla.md" "$EQ/entrega/full-v2/tabla.md"; echo "tabla.md escrita"; fi
if diff -u "$EQ/entrega/full-v2/tabla.md" "$TMP/tabla.md"; then echo "IDÉNTICA (commit $COMMIT, $(wc -l < "$SHA") huellas comprobadas)"; else echo "DISTINTA"; exit 1; fi
