#!/bin/bash
# Tanda del ajuste del umbral (familia B, Fase 2): 3 variantes × 4 desplazamientos de Para; como mucho 6 procesos a la vez, con nice.
cd "$(dirname "$0")/../../../.."
for V in B2d B2s B1; do for D in -12 -6 0 6; do
  echo "nice -n 10 node informes/3b/familia-B-cuentas/f2/umbral.js VARIANTE=$V DNA=$D > informes/3b/familia-B-cuentas/f2/salida/log/umbral_${V}_${D}.log 2>&1"
done; done | xargs -P 6 -I{} bash -c "{}"
echo FIN
