#!/usr/bin/env bash
# banco/m3b/copia_bruto.sh — COPIA DE SEGURIDAD DE LOS RESULTADOS EN BRUTO (misión 3 bis, 0.6; técnico, 04/12/2026; roles/tecnico.md).
# Los resultados en bruto (banco/resultados/, banco/manifiestos/) no van a git. Esta copia los guarda FUERA de equipo/, con huellas:
#   ~/.local/share/equipo-full/copias/resultados/   (copia incremental: rsync sin borrar nada; lo que ya está no se vuelve a copiar)
#   ~/.local/share/equipo-full/copias/huellas-<fecha>.sha256   (sha256 de cada archivo copiado de la misión 3 bis: resultados/m3b y manifiestos ≥ 04/12)
# y escribe un resumen en banco/m3b/copias.log (en git: qué se copió, cuántos archivos, sha256 de la lista de huellas).
# Comprobar una copia: (cd ~/.local/share/equipo-full/copias && sha256sum -c huellas-<fecha>.sha256)
# Uso: nice banco/m3b/copia_bruto.sh        (ligero; se puede correr cuando se quiera, p. ej. al acabar cada tanda)
set -euo pipefail
EQ="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
D="${COPIAS_DIR:-$HOME/.local/share/equipo-full/copias}"; F=$(date +%Y%m%d-%H%M%S)
mkdir -p "$D/resultados" "$D/manifiestos"
rsync -a --ignore-existing "$EQ/banco/resultados/" "$D/resultados/"
rsync -a "$EQ/banco/manifiestos/" "$D/manifiestos/"
( cd "$D" && { find resultados/m3b -type f 2>/dev/null; find manifiestos -type f -newermt '2026-12-04 00:23' 2>/dev/null; } | LC_ALL=C sort | xargs -r sha256sum ) > "$D/huellas-$F.sha256"
N=$(wc -l < "$D/huellas-$F.sha256"); S=$(sha256sum "$D/huellas-$F.sha256" | cut -c1-16)
echo "$(date '+%F %H:%M') copia en $D: $N archivos de la misión 3 bis con huella (huellas-$F.sha256, sha256 $S)" | tee -a "$EQ/banco/m3b/copias.log"
