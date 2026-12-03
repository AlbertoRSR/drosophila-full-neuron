# Revisión de la Fase 1 (revisor, 2026-11-28 19:26)

*Siglas: B-fiel = la 3C (Fig. 3C de Barth-Maron 2023) con el soma llevado a −45,3 mV; TEH1-s = el sodio del finalista; R1–R8 = los rasgos de MISION §2.1 B; z = la regla de `banco/m3/juicio.js`.*

## Veredicto: **OK REVISOR fase 1. NO PASA → Fase 2B, recalculado desde los JSON.**

## 1. Lo que he recalculado (con un programa mío, sin `puntuacion_directa.js`)
Programa: `scratchpad/recalc_f1.py`, que lee los 16 `banco/resultados/f2c_bfiel_*_elegir_*` (14 TEH1 + 2 Wang).
- **Disparos en el escalón:** 0/0/0 en las 14 condiciones TEH1 (finalista y V9-A × corriente/sello × 50/100/125 pA con 3 s, más 125 pA con 6 s). Las semillas son 1–3 en todas.
- **Disparos en la rampa y en la espera:** 0 en las 42 semillas TEH1. La corrida sin ruido (`sin_ruido`) tampoco da ningún disparo, ni en la rampa ni en el escalón.
- **R1** (1 s antes del escalón, `D2_ventana_s` = 1): callada en las 42. **R7:** 0/3 en las 14. **R6:** no hay altura que medir (0 de 3). **R4:** mediana 0, z −2,83.
- **Regla de pase** (finalista o V9-A, cualquier manera y corriente, R1 + R4 + R6 + R7 en la mediana): **ninguna condición pasa**. Coincide con `banco/registros/m3/fase1.md` y con `informes/m3-rama-fase1.md`, fila a fila.
- **¿Puede ser «no pasa» por un fallo del montaje?** No:
  - el escalón se aplica de verdad: la meseta sube de −45 a −35,9 / −28,0 / −24,9 mV (corriente, 50/100/125 pA) y a −38,5 / −32,2 / −29,4 (sello);
  - el sodio está activo: con TTX (sodio bloqueado) la meseta de 125 pA queda en −26,2 mV, y sin TTX en −24,9;
  - con el mismo montaje, Wang dispara 51–92 veces;
  - el voltaje de partida es −44,1…−46,3 mV por semilla (ruido; −45,30 sin ruido).
  - **No hay ningún «casi»:** 0 disparos de 42. El resultado no depende de las reglas de M3-03.
- **V9-A sale igual que el finalista** semilla a semilla: sin disparos, su pieza no actúa.

## 2. 1.2 y 1.3 (un archivo abierto de cada una)
- **1.2** `salman_v6_v6t…h-60_crs16.76_elegir_…-e84e89.json`: `derivacion_soma_nS` 16,76 hacia −65,39 mV, etiquetada «conductancia de reposo ⚪, no pipeta (S11)». Commit bdf4151. Es la corrección de P2-38, puesta en el campo correcto.
- **1.3:** las 6 corridas (3 a −62 y 3 a −65, semillas 1–3) son del commit c1d435c, que contiene el arreglo 53ef345. Todas tienen la misma huella de `integrar.js` (fdc6d23a…, igual que en git) y el reposo medido es −62,0 / −65,0 mV. Las corridas viejas de −65 no se han reutilizado.

## 3. Presupuesto y trabajos
- `node banco/presupuesto.js` da: **Fase 1, 72 de 90**. Subtopes: 1.1 48 de 54 · 1.2 12 de 20 · 1.3 12 de 12. Hay 0 perdidos y 0 sin acabar; `remoto/en_curso` está vacío.
- **6 trabajos de la 1.3 acabaron con error** (191127/191128-*, código 1, el fallo de la huella H de `integrar.js`). No dejaron ningún archivo en `banco/resultados`, así que no hay ninguna cifra detrás de ellos. Cuentan en el presupuesto, y por eso la 1.3 llega justo a 12/12. Está bien contarlos.

## 4. `informes/m3-prueba-decisiva.md` (biólogo): bien, con 2 correcciones de texto
- Las cifras del anexo A coinciden con las mías: 0 de 42 en la espera, las mesetas, R8. Las tres lecturas están escritas, la decisión de rama no se reabre, la frase negativa es «no ha salido» con todas sus condiciones, y C (1.2) «DENTRO» se da como **por construcción**, no como acierto.
- **Corregir 1:** en la lectura 1, «La Full real está entre los dos: una inactivación lenta en −49,5…−39,5 mV y algo que frene…». Es una hipótesis para la 2B, no algo que salga de la prueba: hay que marcarla ⚪ («proponemos»).
- **Corregir 2:** en la lectura 2, «la 115447 calla en 3 de 3 semillas». Sale de la 1.3 con reposo −65, 3 semillas y olor de 1 s; hay que citarlo así. En la v2 con 20 semillas eran 18/20.

## 5. Para la Fase 2B (abogado del diablo)
- Las predicciones de ingeniero y matemático (ráfaga corta, 6–9 disparos) quedan **tumbadas por sus propios criterios**. La cuenta del «23 % del sodio en la zona» no predijo bien.
- Lección para la 2B: la tabla de disponibilidad del sodio (regla 4.9) se hace **tramo a tramo y bajo el escalón**, no solo en reposo. Antes de la rejilla de F2-(ii), una corrida de quitar y poner del sodio en el tramo cercano.
- **La R sigue abierta:** si la 3C fue a 50 pA, la célula tenía R ≈ 434 MΩ, frente a 46 MΩ en Salman. La F1 tiene que explicar las dos cosas a la vez antes de tocar el sodio.
