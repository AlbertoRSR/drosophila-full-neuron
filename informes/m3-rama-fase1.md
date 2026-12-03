# M3 · Fase 1 · Decisión de rama (firma del matemático)

*28/11/2026. Calculada con `ramaFase1()` (`banco/f3/puntuacion_directa.js`, regla z de `banco/m3/juicio.js`, reglas de M3-03) sobre los JSON de la 1.1. Sin simular. Orden para el revisor: `node banco/m3/rama_fase1.js` → `banco/registros/m3/rama_fase1_<fecha>.json` (commit, huella de cada archivo y veredicto). Coincide con la tabla del banco (`banco/registros/m3/fase1.md`).*

## Veredicto: **NO PASA → Fase 2B**

- **14 condiciones TEH1** (finalista y V9-A × corriente constante / sello × 50, 100 y 125 pA con 3 s, más 125 pA con 6 s), 3 semillas emparejadas (1–3) en todas: **NO PASA en las 14**.
- En las 42 semillas TEH1, **0 disparos en el escalón**, 0 en la rampa y 0 en la espera. R1 cumple (callada), R2 cumple (−45,1 / −45,2 mV).
- Lo que decide: **R6 no medible** (sin disparos: FALLA) y **R7 0 de 3** (no). R4 queda SIN DECIDIR (0 disparos frente a 8: z = −2,83; ya avisé de que con σ = √8 R4 solo no tumba 0–2 disparos). No hay ninguna condición SIN DECIDIR, así que **no se amplían semillas**.
- **El resultado no depende de las reglas que se eligieron** (R7 con «sin decidir», umbrales, σ): con 0 disparos ninguna versión de R6 o R7 puede cumplirse.
- **Finalista y V9-A dan lo mismo, semilla a semilla.** Sin disparos, la pieza de V9-A (pérdida de sodio por disparo) no actúa. La prueba no los separa: diferencia emparejada exactamente 0.
- Control Wang (solo informa): no se queda en −45,3 (se queda en −55,4 mV), dispara 51–92 veces y en la espera (R1 ✗). Es lo que predijo el ingeniero.

## Mi predicción, frente a lo que ha salido (nota de pizarra `n-20261128-1745`)

- **La rama, acertada** (NO PASA → 2B, la daba con P ≈ 0,9).
- **Los recuentos, fallados.** Predije 6 / 8 / 1 / 3 disparos para el finalista y escribí que me tumbaba «el finalista con ≤ 1 disparo en las dos corrientes de la manera b»: ha dado 0 y 0. **Mi predicción queda tumbada en su parte de mecanismo**, igual que la del ingeniero (su tumba era «≤ 2 en la manera b»). Acertó la revisión externa (0–2 disparos): el sodio disponible no basta. La cuenta del «23 % del sodio en la zona» no salva al TEH1-s: con el sodio que queda a −45,3 no hay disparo, ni siquiera la ráfaga corta.
- No es «ráfaga y silencio» en más corto (lo que predijimos los dos): es **silencio**.

## Frase negativa (MISION §4.12), con sus condiciones

«**No ha salido** la Full con TEH1-s (finalista v2 y V9-A) en la 3C fiel. Condiciones: soma llevado a −45,3 mV por corriente constante (+98,9 pA) o por sello hacia 0 mV (2,184 nS), rampa de 5 s y espera de 20 s; escalón de 50, 100 y 125 pA, 3 s (y 125 pA con 6 s); 3 semillas emparejadas; s∞ TEH1 −60,2/5 ⚪, g_Na 60 / Kdr 150 (Kdr atado), R 200 MΩ, reposo −65 ⚪, Rm uniforme, sin potasios de reposo; ruido de la misión 2 ⚪. Rasgos que fallan: R6 (sin disparo) y R7 (0/3). Queda refutada la fila «sodio disponible a −45,3 (TEH1-s, V½ −60,2) × g_Na» de la tabla de `informes/m3-tolerancias.md` §3.»

Para la Fase 2B (F2-ii, identificación): este resultado es la segunda ecuación. Desde −65 la red pide g_Na·s∞(−65) alto; desde −45,3 la 3C pide que quede sodio para disparar 8 veces. Con V½ −60,2 eso no se cumple con g_Na 60; la rejilla 3 × 3 (V½ × g_Na) dentro de −49,5…−39,5 mV la diseño yo.
