# Full v2 · Resultado — CORREGIDO según la revisión externa 2 (28/11/2026)

**Lo que significa para ti:** la Full v2 es **provisional**. Lo único firme es que **se calla en reposo dentro de la red** (antes disparaba ≈ 42 veces por segundo). Lo demás que esta página daba por cumplido no se sostiene: el pico con olor «en la banda» es una moneda al aire que sale de mezclar una célula muda con tres que se pasan, y el «5 de 6» de la Fig. 3C solo sale en condiciones que no son las del registro. **No va a la red real.** Con la regla de desempate de la misión 2 bien aplicada (comparando las mismas semillas), la que tocaba entregar era la alternativa **V9-A**, no el finalista. La misión 3 sigue desde aquí.

*Siglas: Full = la neurona lLN2F_b (4 en la red). 3C = Fig. 3C de Barth-Maron 2023 (único registro real con un escalón de corriente: 8 disparos). Salman = registros en bruto de 7 Full (Salman 2026). IC = intervalo de confianza del 95 %. I_ΔV = corriente calculada para que el modelo suba lo mismo que la 3C. TEH1 = proteína acompañante del canal de sodio, que el modelo usa solo en una de sus tres curvas.*

## La tabla (detalle, semillas e intervalos en `tabla.md`)
| Exigencia | Finalista v2 (TEH1, g_Na 60) | V9-A (K 70) | V9-B (SK 3 nS) |
|---|---|---|---|
| A1 · callada en reposo | ✓ 0 Hz (20 semillas) | ✓ 0 Hz (20) | 0 Hz (1: no decide) |
| A2 · pico medio de las 4 (dato 83,5 Hz) | **SIN DECIDIR**: 98,6 Hz, IC 81–118; P(en banda) 0,51 | **SIN DECIDIR**: 84,0 Hz, IC 68–101; P(en banda) 0,58 | 56,5 Hz (1) |
| A2 · célula a célula | 7178: 16/20 responden · 58146: 16/20 · 110077: 19/20 · **115447: 2/20**; cuando responden, mediana ≈ 128–164 Hz | 15/20 · 16/20 · 18/20 · **115447: 3/20**; ≈ 110–147 Hz | — |
| A3 · respuesta mantenida | ✗ 0 Hz a 0,3 s | ✗ | ✗ |
| A4 · resto de la red | medida 5 fuera (7,81 Hz); medida 3 fuera, igual que la red de hoy. **Las medidas 7–10 que se dieron eran de otro modelo** (sodio Wang) | medida 5 fuera (7,72) | — |
| B · Fig. 3C | 5/6 **solo** con I_ΔV, 3 s y desde −65 mV; con 6 s, 4/6; con 40/50/60 pA, 0 disparos. **Desde −45,3 mV, como se registró: sin probar** | 5/6, mismas condiciones | 6/6 con 3 semillas |
| C · Salman | fuera (disparan de más), **corrida sin la corrección de soma decidida (P2-38)** | fuera, ídem | sin medir |
| D · distancia a la 3C, **emparejada** | 2,44 | 2,34: **V9-A mejor**, diferencia +0,105 (IC 0,007–0,164) | 2,51 (3 semillas) |

## Qué se ha corregido y por qué
1. **El desempate.** El finalista y V9-A se simularon con las mismas 20 semillas; compararlos semilla a semilla da V9-A mejor en D sin duda. El «empate» salía de tratarlos como independientes. Se deja escrito; los archivos `full.js`/`parametros.json` no se cambian (esta corrección es solo de texto) y la elección buena se hace en la misión 3 con 20 semillas nuevas.
2. **A2.** El intervalo del modelo cruza los dos lados de la banda: es «sin decidir», no ✓. Y la media esconde que la Full 115447 calla casi siempre (recibe un 13–17 % menos de excitación).
3. **B** lleva todas sus condiciones; la prueba fiel (desde −45,3 mV) es la Fase 1 de la misión 3. La prueba de 6 s **sí se corrió** (4 trozos de 5 semillas, 28/11 00:44): 4/6.
4. **C** se corrió sin la corrección de soma; parte del «fuera» es por construcción. Esa corrección es una conductancia de reposo ⚪ de la célula, no una fuga de pipeta.
5. **Etiquetas** de `parametros.json`: cada número lleva origen y uso; **ninguno es 🟢 en su uso**. La pieza TEH1 es una calibración ⚪ de origen 🟢 (toma 1 de los 3 efectos que mide Wang 2013, el más extremo, con tiempos de Para sola).
6. Fuera «confirmado fuera de muestra» (repetir la misma medida con otras semillas no lo es) y fuera «en curso».

## Lo que sale «por construcción» (no cuenta como acierto)
τ y R en C; D11, D6, D13 y el desfase de D17_v en D; A2, porque los dos candidatos se eligieron mirándolo.

## Supuestos ⚪ que quedan
TEH1 solo en s∞; g_Na y Kdr elegidos mirando la 3C y A2; R 200 MΩ; el peso por sinapsis hacia la Full; Ri, Cm, reparto de la zona de disparo y ruido; en V9-A, K 70 y τ 230 ms (medida a −120 mV, con Para sola).

## La red
No se ha tocado la red real ni el motor real. `propuesta-red.md` (rebajar a 0,4 la entrada de las LN excitadoras) **no se recomienda**. Lo que es de la red va a la misión 4.

*Archivos: `full.js` y `parametros.json` (finalista), `alternativas/` (V9-A, V9-B), `tabla.md` (la rehace `regenerar.sh`), `figuras/` (traza encima de la 3C y tasa encima de S6E).*
