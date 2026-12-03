# ln-generica — CONTROL: la LN genérica del motor

**Qué es:** la neurona de umbral que la copia del motor (`motor2/flybrain-real.js`) usa para todas las LN de la red, con los datos de
la propia célula (membrana de dos partes, adaptación, corriente propia y regla de disparo de la red). Es el segundo control del torneo
(MISION §0.4). No tiene números propios y no se cambia nada.

**Hipótesis que encarna:** que la Full sea una LN cualquiera de la red. El sentido físico de cada término es el del motor (comentarios de
`motor2/flybrain-real.js`); el técnico no lo resume aquí (empezamos de cero, MISION §1).

## Cómo cumple el contrato
- **En la red:** `banco/m3b/red.js` no instala el gancho: las Full se quedan con la neurona del motor tal cual (`nativoRed: true`).
- **Aislada:** un motor de UNA neurona (la fila de la célula; por defecto la 7178, lLN2F_b) sin conectoma, con las mismas opciones por
  neurona que en la red. El electrodo, el sello y el ruido del banco entran como corriente al empezar cada paso del motor
  (I = Iel + gS·(ES − V) + ge·(Ee − V) + gi·(Ei − V); explícito). Aislada no admite entradas sinápticas (en la red las pone el motor).
- El paso es el del motor (dt del banco); no tiene subpasos.
- **No funciona sola si se copia a otro sitio:** usa el motor (`motor2/`) y las tablas de la red (`lab/motor/*.gz`, solo lectura).
