#!/bin/sh
# regenerar.sh — rehace la entrega de la misión 3 bis (MISION §7) sin simular nada (documentalista, 04/12/2026).
# 1) tabla.md desde el veredicto del anexo de elegir.js (banco/registros/m3b/eleccion_anexo_M3B37_202612042205.json);
# 2) las figuras desde los brutos sellados de datos/3b/comprobacion/f3/ (semilla 121);
# 3) el informe (markdown, HTML y PDF);
# 4) comprueba resultados.sha256 (tabla y figuras; el informe no, porque su anexo D lleva la hora de `banco/presupuesto.js`). El revisor lo ejecuta y debe salir «La suma coincide».
# Para rehacer el veredicto desde los brutos: node banco/m3b/examen/rasgos.js y banco/m3b/elegir.js (ver informes/3b/resultado-f3.md, «Cómo se ejecutó»).
set -e
cd "$(dirname "$0")"
PY=~/jarvis-hud/fly/atlas/venv/bin/python
nice $PY -I hacer_tabla.py
nice $PY -I figuras/dibujar.py
nice $PY -I informe/generar_informe.py
sha256sum -c resultados.sha256
(cd modelos && node probar.js)
