#!/usr/bin/env bash
# entrega/full-v3/regenerar.sh — REHACE tabla.md DE LA v3 DESDE LOS RESULTADOS EN BRUTO (plantilla del técnico, 29/11; completada por el banco, M3-16, 3/12/2026).
# La lista exacta de resultados está en entrega/full-v3/archivos.json (hacer_tabla.js --congelar); las huellas, en resultados.sha256.
#
# Qué hace, en este orden:
#   1. Saca el código y los datos con que se escribió la tabla, tal como estaban en el commit COMMIT (git archive), a una carpeta temporal.
#      Así da igual que alguien cambie después puntuacion_red.js o bootstrap.js: la tabla se rehace con el código de entonces.
#   2. Enlaza banco/resultados (los JSON en bruto no van en git) y comprueba la huella sha256 de CADA archivo usado: código, datos y
#      resultados (resultados.sha256; lista exacta, escrita, no por patrón). Si una sola no coincide, para.
#   3. Rehace el C de Salman (banco/m3/c_salman_semillas.py sobre los 2 Salman en bruto, 5 semillas) y corre hacer_tabla.js
#      (elegir.js: A, B, C, D; más lo informativo: 6 s, 50 pA, B-ΔV, A3, A3-n, A4) → tabla nueva.
#   4. La compara con entrega/full-v3/tabla.md: «IDÉNTICA» (sale 0) o la diferencia (sale 1).
# Uso (desde cualquier sitio):   entrega/full-v3/regenerar.sh            → comprueba
#                                entrega/full-v3/regenerar.sh --escribir → además sobrescribe tabla.md con la nueva
# Ligero: solo lee (≈ 5–10 min en el servidor, sobre todo Salman). Va con nice.
set -euo pipefail
COMMIT=5b1c37e9fca7
EQ="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
SHA="$EQ/entrega/full-v3/resultados.sha256"
PY="${PY:-$HOME/jarvis-hud/fly/atlas/venv/bin/python3}"   # Python con numpy (el del sistema no lo tiene)
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
cd "$EQ"
[ "$COMMIT" = PENDIENTE ] && { echo "regenerar.sh de la v3: plantilla sin completar (COMMIT, resultados.sha256, hacer_tabla.js)"; exit 3; }

echo "1/4 código y datos del commit $COMMIT"
grep -v '  banco/resultados/' "$SHA" | awk '{print $2}' > "$TMP/lista_git"
git archive "$COMMIT" -- $(cat "$TMP/lista_git") | tar -x -C "$TMP"
ln -s "$EQ/banco/resultados" "$TMP/banco/resultados"

echo "2/4 huellas ($(wc -l < "$SHA") archivos)"
( cd "$TMP" && sha256sum --quiet --strict -c "$SHA" ) || { echo "HUELLA DISTINTA: la tabla no se puede rehacer con estos archivos"; exit 2; }

echo "3/4 C de Salman (c_salman_semillas.py) y tabla"
for f in $(grep -o 'banco/resultados/salman_[^ ]*_comprobar_[^ ]*\.json' "$SHA"); do
  c=$(basename "$f" | sed -E 's/^salman_v6_(.+)_h-60_comprobar_.*/\1/')
  ( cd "$TMP" && nice "$PY" -I -W ignore "$TMP/banco/m3/c_salman_semillas.py" "$TMP/$f" "$TMP/banco/registros/m3/c_salman_${c}_h-60_comprobar.json" > /dev/null )
  python3 -c "import json,sys; a,b=(json.load(open(x))['semillas'] for x in sys.argv[1:]); sys.exit(a!=b)" "$TMP/banco/registros/m3/c_salman_${c}_h-60_comprobar.json" "$EQ/banco/registros/m3/c_salman_${c}_h-60_comprobar.json" \
    && echo "  C de $c rehecho: igual al guardado" || echo "  aviso: el C rehecho de $c no es igual al guardado (se usa el rehecho)"
done
( cd "$TMP" && nice node entrega/full-v3/hacer_tabla.js > "$TMP/tabla.md" )

echo "4/4 comparación con entrega/full-v3/tabla.md"
if [ "${1:-}" = "--escribir" ]; then cp "$TMP/tabla.md" "$EQ/entrega/full-v3/tabla.md"; echo "tabla.md escrita"; fi
if diff -u "$EQ/entrega/full-v3/tabla.md" "$TMP/tabla.md"; then echo "IDÉNTICA (commit $COMMIT, $(wc -l < "$SHA") huellas comprobadas)"; else echo "DISTINTA"; exit 1; fi
