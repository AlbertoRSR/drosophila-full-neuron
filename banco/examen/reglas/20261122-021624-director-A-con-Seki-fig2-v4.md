# Regla A con Seki Fig. 2 panel 4, versión 4 (sustituye el punto 1 de la v3). Escrita antes de calibrar nada (el banco no ha corrido nada con A ni mirado frecuencias).

Motivo: el eje de la figura es una REJILLA EXACTA de 5 mV (−50…−15). Seki escribe que los escalones se eligieron «to induce 5–10 mV step changes of BASELINE membrane potential». Lo más coherente es que el eje sea el potencial de BASE al que lleva cada escalón (sin disparos), no la media del trazo con disparos (que no caería en valores redondos). Propuesta del banco, adoptada.

1. Para cada punto, la corriente que deja al modelo SIN disparos y sin ruido en V_eje − 13,8 mV (de −63,8 a −28,8), con el método de banco/seki_igualV.js. No depende de A. El punto −50 es la partida (0 pA añadidos).
2. Frecuencia inicial = disparos en los 200 ms que siguen al PRIMER disparo / 0,2 s (sin disparo → 0 Hz). Tardía = disparos en 2,0–2,2 s del pulso / 0,2 s.
3. Información al lado: la versión «potencial medio del trazo» de la v3.
4. Todo lo demás de la v2/v3 sigue.
