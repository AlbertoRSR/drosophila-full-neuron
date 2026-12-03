# Motor 3: ¿por qué la zona no llega al umbral? (ingeniero)

*23/11/2026. Encargo del director (PLAN §14.31) para la ronda 3b. Sin simular la neurona en el tiempo. Las cuentas son curvas I–V y matrices de estabilidad del árbol.*

**Cuentas:**
- `ingenieria/m3_excit.js` → `m3_excit.log` (servidor, < 10 s);
- `ingenieria/m3_excit_P.js` → `m3_excit_P.log` (solo estacionarios, en el PC por durar más de 1 min).

**Célula:** B1-m3 del final: Ping, k_a 3,5, τ 3 580, s TEH1, g_Na 58, g_Kdr 10, A 1; τ_fuga 1 133 ms, como en el registro del banco.

**Marcas:** 🟢 medido · 🟡 de figura · ⚪ supuesto · 🔧 cuenta mía.

## 0. Resumen en cinco frases

1. **No es la geometría:** ni el sodio diluido en 60 compartimentos ni la carga de las ramas.
   - En la meseta de la 3C la zona está a −24,2 mV, igual que el soma: la corriente entra por el soma y la zona está pegada a él.
   - Con P 0, la pendiente rápida del sodio de TODA la zona allí es −0,15 nS: la célula es estable en lo rápido y no puede salir ningún disparo.
   - Da igual repartirlo o concentrarlo en el tronco, y da igual duplicar g_Na. 🔧
2. **El límite es el sodio DISPONIBLE en los voltajes de la 3C.** Con h∞ de Ping (−48,3/6,1) y s∞ de TEH1 (−60,2/5), la fracción disponible h∞·s∞ es:
   - **1,8 %** a −45,3 mV (antes del escalón);
   - 0,07 % a −35;
   - ≈ 0 a −24.

   Además el soma sube despacio por el árbol (≈ 40 % a 50 ms), así que h se inactiva por el camino (acomodación) y no sale el primer disparo.
3. **Más g_Na empeora el reposo y no da disparos en la 3C.** Con la s de Seki (0,67) la curva cuasi-estática tiene un pliegue por la ventana del sodio. Ese pliegue baja a −61,5 mV con g × 1,5 y a −63 con g × 2, que es el reposo: la célula deja de poder reposar en −62. Eso es lo que le pasa a B2-m3, que reposa en −46.
4. **«Para solo en el tronco»:**
   - con la misma densidad, deja 166 nS de sodio total en lugar de 690 y la célula aún se excita menos;
   - con la misma g total (240 nS/pF) sale casi igual que «repartida».
   - Solo tendría sentido con g_Na recalibrada por Seki, y aun así no arregla la 3C (frase 1).
5. **Lo único que crea excitabilidad en la meseta es una parte PERSISTENTE del sodio** (P, valor del margen de la mezcla: «wang» 0,051 y «lin» 0,118 en el modelo).
   - Con P > 0 la meseta se vuelve inestable en lo rápido en todos los casos probados: pueden salir disparos u oscilaciones, como en la 3C real.
   - **Pero** con P > 0 el pasivo de la 3C (D1/ΔV) sale imposible en 4 de 6 casos. Los 2 posibles exigen τ_fuga de 20–30 ms y un sello de 0,4–0,5 GΩ, valores raros que hay que comprobar con 'protocolo' antes de creerlos.
   - Es la misma tensión que en la fase 2: el sodio que hace falta en la meseta pesa demasiado a −45.

## 1. Disponibilidad del sodio (h∞·s∞)

| V (mV) | Ping × TEH1 | Ping × Wang |
|---|---|---|
| −63,8 (reposo de Seki) | 0,62 | 0,90 |
| −45,3 (antes del escalón de la 3C) | **0,018** | 0,20 |
| −35 | 0,0007 | 0,016 |
| −24 (meseta) | ≈ 0,00002 | 0,0005 |

## 2. Curva I–V cuasi-estática del soma

Construcción: soma fijado; s congelada en su valor al voltaje de mantenimiento; el resto en equilibrio. Un pliegue es una zona de pendiente negativa: indica un salto regenerativo lento (a una meseta), no necesariamente un disparo.

| Caso (zona, g_Na) | g total | s de la 3C (0,048) | s de Seki (0,673) |
|---|---|---|---|
| repartida, 58 (B1-m3) | 690 nS | pliegue en −45,0 (−0,7 nS, casi plano) | pliegue en −60,0 |
| tronco, 58 | 166 nS | sin pliegue | pliegue en −54,0 |
| tronco, 240 | 688 nS | pliegue en −46,5 | pliegue en −60,0 |
| repartida, 87 | 1 036 nS | pliegue en −48,0 | pliegue en −61,5 |
| repartida, 116 | 1 381 nS | pliegue en −50,0 | **pliegue en −63,0 (= reposo)** |

## 3. Estabilidad rápida en la meseta (soma −24)

Construcción: m∞ instantánea y el resto de compuertas congeladas en la meseta. La célula es inestable si algún pivote de la matriz del árbol (Laplaciano + diagonal) es negativo.

| P | g, zona | I_Na de la zona | Pendiente rápida del Na | ¿Inestable (puede disparar)? |
|---|---|---|---|---|
| 0 | 58 repartida / 116 repartida / 240 tronco | −0,5…−1,7 pA | −0,06…−0,34 nS | **no** (R rápida del soma 1,1–1,5 GΩ) |
| wang (0,051) | los mismos tres | −197…−316 pA | −37…−65 nS | **sí** |
| lin (0,118) | los mismos tres | −303…−376 pA | −70…−82 nS | **sí** |

**Pasivo de la 3C con P > 0** (`m3_excit_P.log`; estacionario):

| P | g, zona | Resultado |
|---|---|---|
| wang | 58 repartida | imposible (ΔV 13,9) |
| wang | 30 repartida | posible: τ_fuga 30 ms, sello 0,50 GΩ |
| wang | 15 repartida | imposible (ΔV 19,7) |
| lin | 30 repartida | imposible (ΔV 9,4) |
| wang | 58 tronco | posible: τ_fuga 20 ms, sello 0,42 GΩ |
| wang | 120 tronco | imposible (ΔV 13,6) |

**Aviso ⚪:** que las dos soluciones aparezcan solo en dos puntos sueltos, y con una fuga 40–50 veces mayor que la de B1-m3, sugiere una rama alta o una solución frágil.

## 4. Para la regla de la ronda 3b (matemático): propuestas, sin elegir

**Ya está en los márgenes de la mezcla: 0 gdl nuevos; elegir mirando costaría ln k, declarado.**
- **(a) s de Wang en lugar de TEH1.** Da 11 veces más sodio disponible a −45,3 mV. Es la palanca más grande para el primer disparo y el grupo de la 3C.
- **(b) h∞ de O'Dowd (−40/6).** Da 6,5 % a −24 frente a 1,8 %.
- **(c) P «wang» en el motor 3, como sensibilidad declarada,** con el pasivo por 'protocolo'. Es lo único que hace la meseta excitable, pero el pasivo suele salir imposible.

**Lo que pidió el director:**
- **(d) «Solo tronco»: solo con g_Na recalibrada por Seki.** Con la densidad de motor2 pierde el 76 % del sodio total. Aun recalibrada no cambia la 3C, porque el límite es la disponibilidad, no dónde está el sodio.
- **(e) g_Na > 58 en B1-m3:** a partir de ≈ ×1,5–2 el pliegue de la ventana llega al reposo (−61,5/−63) y D17 se cae. Si se amplía la malla, que el banco compruebe el reposo libre de cada punto antes de seguir.
- **No espero que (d) ni (e) den disparos en la 3C mientras s sea TEH1 y P sea 0** (secciones 1 y 3). Lo escribo antes de que se corra.
