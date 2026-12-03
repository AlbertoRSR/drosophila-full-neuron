#!/usr/bin/env bash
# entrega/full-v3/copiar_nucleo.sh — COPIA DENTRO DE LA ENTREGA todo el código y los datos que necesita la célula (MISION §2.3.1; técnico, 29/11/2026).
# Copia desde el commit COMMIT (git archive, no desde la carpeta de trabajo) a entrega/full-v3/nucleo/, con la MISMA disposición de carpetas
# (nucleo/nucleo_v6, nucleo/motor3, nucleo/motor2), así v6.js y full3.js encuentran sus archivos por rutas relativas y la carpeta funciona sola.
# Escribe nucleo/ORIGEN.sha256 (commit y huella de cada archivo copiado). Se vuelve a correr con el commit final cuando esté el candidato.
# Uso: entrega/full-v3/copiar_nucleo.sh [COMMIT]      (por defecto HEAD)
set -euo pipefail
EQ="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"; cd "$EQ"
COMMIT="$(git rev-parse "${1:-HEAD}")"
ARCH=(nucleo_v6/v6.js nucleo_v6/full.js
      motor3/full3.js motor3/parametros-full3.json motor3/arbol-7178-v6.json motor3/sinapsis-tipo-7178-v6.json motor3/arbol-7178.json motor3/sinapsis-tipo-7178.json
      motor2/full2.js motor2/parametros-full2.json)
D=entrega/full-v3/nucleo; rm -rf "$D"; mkdir -p "$D"
git archive "$COMMIT" -- "${ARCH[@]}" | tar -x -C "$D"
{ echo "# commit $COMMIT · copiado $(date '+%F %H:%M') por entrega/full-v3/copiar_nucleo.sh"; ( cd "$D" && sha256sum "${ARCH[@]}" ); } > "$D/ORIGEN.sha256"
echo "nucleo/ copiado del commit ${COMMIT:0:12}: ${#ARCH[@]} archivos"
