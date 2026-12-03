## 9. Adenda 4 a la v3: el motor 3 (árbol de FlyWire) compite con la MISMA puntuación (23/11, antes de que corra nada del motor 3)

Motivo: PLAN §14.12 y `informes/ingenieria-motor3.md`. El cable real retrasa el primer disparo 100–200 ms sin piezas nuevas, pero seguramente pierde D4 y cambia τ. Alberto duerme (§14.7 y §14.10): decido yo y escribo el motivo de cada punto. **No he mirado ningún resultado de la etapa 1 del motor 2**, que ya corre (`banco/registros/fase3/`).

### 9.1 Requisito previo

- El motor 3 solo compite si pasa sus pruebas de montaje **M3-0…M3-4** con los criterios que el ingeniero fijó antes, y tiene el MONTAJE OK del revisor.
- Si no, queda fuera y se dice por qué.
- **Motivo:** una puntuación sobre un montaje sin comprobar no mide la biología.

### 9.2 Cuenta COMPLETA de gdl (mismo criterio que la adenda 3, con 3 motores)

| Concepto | Motor 1 (fase 1) | Motor 2 | Motor 3 |
|---|---|---|---|
| Elegir el motor (ahora entre 3) | ln 3 = 1,10 | 1,10 | 1,10 |
| Estructura y τ | 1 (dos partes y τ prestada, elegidas con D4) | 1 (lo mismo) | **0** (el árbol de FlyWire, anatomía; τ ya no es un número prestado) |
| Sello y fuga / Rm | 2 | 2 | 2 (sello + Rm, despejados con D1/ΔV) |
| Ruido OU | 2 | 2 | 2 |
| g_Na (umbral de Seki) | 1 (θ0) | 1 | 1 |
| g_Kdr (anchura de Seki) | — | 1 (nominal: la anchura casi no lo fija, §14.8) | 1 (nominal) |
| Combinación de la malla | 1 (variante de H8) | ln 29 = 3,37 | ln 29 = 3,37 (las mismas bases) |
| P | — | ln 3 = 1,10 | ln 3 = 1,10 |
| g_r y DE de la población de Seki | 2 | 2 | 2 |
| Dónde va Para | — | — | 0: «repartida» (tronco + neuritas primarias) fijada antes. «Solo tronco» es SENSIBILIDAD; si se eligiera mirando la puntuación, ln 2 |
| Ri | — | — | 0 (central 164 Ω·cm; sensibilidad) |
| **Base** | **≈ 10,1** | **≈ 14,6** | **≈ 13,6** |

- Los módulos suman encima, igual en los tres motores. Con esto, las cifras de la adenda 3 (≈ 13,7 y ≈ 9,7) pasan a 14,6 y 10,1: entran ln 29 (§14.8) y ln 3 por elegir motor.
- **El cambio es igual para todos los modelos de un mismo motor:** no cambia el orden dentro del motor 2.

### 9.3 D4 pasa a puntuar en TODOS los modelos

- Antes, D4 no puntuaba porque el motor 2 lo cumple por construcción (y paga 1 gdl por esa estructura). El motor 3 no usa D4 para nada, así que **compararlos sin D4 premiaría al motor 3 por perder una diana**.
- **Cómo puntúa:** D4 = V a 30, 50 y 100 ms, peso 1/3 cada uno, con un error de ±1,5 mV (I·Ra) en cuadratura con la sd de las semillas y el mismo suelo de −4,1.
- **Dentro de cada motor, D4 sale casi igual en todos los modelos,** así que no cambia el orden entre módulos (por eso puedo añadirlo con la etapa 1 en marcha sin haberla visto). Solo pesa entre motores.
- Aviso del ingeniero, escrito antes: el motor 3 perderá D4. Se dirá así, y **no se arregla con un número sin dato**.

### 9.4 Qué corre en el motor 3 (tandas de ≤ 16 en el PC)

Bases: **las mismas B1 y B2** (canales y combinación). En cada una se rehacen g_Na y g_Kdr con la malla de Seki (umbral y anchura), porque el árbol cambia la carga.

**Cribado (como la etapa 1, 3C a 50 pA con D6 1,71):**

| Qué | Cuenta | Corridas |
|---|---|---|
| M0 del motor 3 y el mejor punto de cada módulo que pasó el cribado del motor 2 (como mucho 3), con los valores del motor 2 sin recalibrar (motivo: la misma malla sería cara; está declarado y juega en contra del motor 3) | (1 + 3) × 2 bases × (malla + curva + 3C) | ≤ 24 |
| Sensibilidad «solo tronco», en M0 de la mejor base | malla + curva + 3C | 3 |
| La mejor combinación de la etapa 2 del motor 2 (si la hay), en la mejor base del motor 3 | malla + curva + 3C | 3 |
| **Total del cribado** | | **≤ 30** |

**Final (sustituye a la etapa 3 de la v3).** Entran los 3 mejores del motor 2 y los 2 mejores del motor 3, siempre por la puntuación de cribado de su propio motor:

| Parte | Cuenta | Corridas |
|---|---|---|
| Mezcla completa | 5 modelos × 40/50/60 pA × 2 lecturas de D6 | 30 |
| Referencia de la fase 1 | | 6 |
| Repetición única | 5 × 50 pA × 2 lecturas de D6 | 10 |
| Sensibilidad de K_l en el ganador | | 4 |
| **Total del final** | | **50** (antes 34) |

**Coste añadido del motor 3: ≤ 30 + 16 = 46 corridas.** Total máximo de la fase: 174 + 46 = **220**, más 24 de parches. **Motivo:** la orden de Alberto (§14.10) es probar otro motor si hace falta; 46 corridas son unas 3 tandas.

**El ganador** es el de mejor puntuación en el final, sea del motor que sea, con el desempate de la v3 (a menos de 2: menos gdl, y luego menos ⚪). Si gana el motor 3, la entrega dirá que pierde D4 y cuánto.

**Parches:** la lista firmada (58a51ab0) vale igual para el motor 3. P1 (R del tallo) no existe en el motor 3, donde el «tallo» es anatomía: allí P1 no aplica.
