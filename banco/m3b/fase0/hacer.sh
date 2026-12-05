#!/bin/bash
# Fase 0.3 y 0.4 del matemático (misión 3 bis): rehace todas las cifras con una orden.
#   ./banco/m3b/fase0/hacer.sh
# Python con pyabf, numpy, scipy y matplotlib: el del entorno fly/atlas/venv (servercasa). Cuenta ligera, con nice.
set -e
cd "$(dirname "$0")/../../.."
PY=${PY:-~/jarvis-hud/fly/atlas/venv/bin/python}
nice -n 10 $PY banco/m3b/fase0/salman_leer.py
nice -n 10 $PY banco/m3b/fase0/pruebas_baratas.py > datos/3b/comprobacion/matematico/pruebas_baratas.log   # SELLADO: lleva cifras del bloque S
nice -n 10 $PY banco/m3b/fase0/pliegues.py > banco/m3b/fase0/salida/pliegues.log
mkdir -p banco/m3b/fase0/salida
{ echo "{\"maquina\":\"$(hostname)\",\"fecha\":\"$(date '+%F %H:%M')\",\"commit\":\"$(git rev-parse --short HEAD)\",\"python\":\"$PY\","
  echo "\"huellas\":{"; for f in banco/m3b/fase0/*.py; do echo "\"$f\":\"$(sha256sum $f | cut -c1-12)\","; done; echo "\"_\":\"\"},"
  echo "\"corridas_x_semilla\":0,\"nota\":\"análisis de registros, sin simular\"}"; } > banco/m3b/fase0/salida/manifiesto.json
echo hecho
