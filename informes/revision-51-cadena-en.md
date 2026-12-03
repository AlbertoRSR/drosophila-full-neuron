# Revisión 51 · Arreglo de `banco/f2/cadena.js` (EN=cal; sha 0c2b760b, copia .bak-20261123-040918 374c99f5)

*Revisor, 23/11/2026 ~05:35. Visto rápido: el diff, el orden de carga de f2lib y las corridas del final hechas antes y después del cambio (05:29).*

## El arreglo es correcto
- **Antes:** con `EN=cal` en el entorno, f2lib lee EN al cargarse. `+'cal'` da NaN, y entonces `corre3C` **lanza un error**, porque su protección rechaza los E_n no válidos. Es decir, una corrida del motor 2 o 3 con EN=cal habría FALLADO, no habría dado resultados malos en silencio.
- **Ahora:**
  - `cadena.js` borra EN del entorno ANTES de cargar f2lib;
  - calibra σ y τ con D6 y `en: null` explícito (en la meseta da lo mismo, porque el factor es 1 en VREF);
  - calibra E_n con D13 (`calibrarEN`) y se lo pasa explícito a `corre3C` y `reposo`;
  - la etiqueta lleva `_ENcal`.

  Es lo que dice la adenda 5c. ✔

## Qué corridas había y si hay que repetir alguna
- **Referencia de la fase 1 (8 corridas, 04:11): NO se repiten.** Usan otro guion, `banco/f3/cadena_f1.js`, que ya borraba EN y recargaba `banco_full` con el E_n de cada momento. No pasan por `cadena.js`. Las salidas tienen E_n numérico (`f2c_f1_*_ENcal.json`).
- **Motor 2 y motor 3 con EN=cal:** solo hay una salida, de las 05:31, ya con el arreglo (`F_B2_M0 p40 d1.87`), y da «pasivo imposible» antes de llegar al ruido. No hay ninguna corrida de `cadena.js` con EN=cal anterior a las 05:29 que haya dado resultado. **Nada que repetir.**

## Avisos para la entrega (no bloquean)
- **La fase 1 calibra E_n en −101,8 mV (D6 1,71) y −85,9 mV (D6 1,87).** El primer valor está FUERA de −90…0, así que hay que informarlo sin recortarlo (adenda 5c §2).
- Con este ruido, la fase 1 da D10 medio de 33–45 disparos (real 8), muy por encima de lo que daba con el ruido de corriente. Es un resultado que se informará.
- **El motor 2 B2 a 40 pA / D6 1,87 da pasivo imposible** en el borde de la franja válida (ΔV 21,70 < 21,75). Es información: el motor 2 no compite.

**OK REVISOR cadena.js (0c2b760b).** No hay que repetir nada.
