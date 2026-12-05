# Pliegues (Fase 0.4): ¿la 3C y Salman son la misma población? — matemático, 04/12/2026

*Solo datos de AJUSTE: J1 (pasivo de Salman, 16 células, ABF en bruto 🟢) y J2 (pasivo de la 3C, lectura vectorial del documentalista 🟡, `datos/3b/ajuste/bm3C_pasivo.json`). Los disparos de la 3C solo se usan para quitarlos (±60 ms) de la traza; su cuenta no se mira.*

Siglas: τ = constante de tiempo de la carga; R = resistencia de entrada; C = capacidad de la membrana; g_reg = conductancia propia de cada registro (sello en la 3C, fuga en Salman); IC = intervalo de confianza del 95 %; LJP = potencial de unión.

**Se rehace con:** `./banco/m3b/fase0/hacer.sh` → `banco/m3b/fase0/salida/pliegues.json` y la figura `banco/m3b/fase0/salida/pliegues.png` (subida normalizada de la 3C encima de las 16 de Salman; τ de cada conjunto; τ frente a R). Predicción escrita antes: pizarra `n-20261204-0028-matematico-pliegues`.

## 1. El modelo pasivo elegido y por qué

Un compartimento RC con una conductancia propia del registro:  C·dV/dt = −(G_m + g_reg)(V − E) + I. Respuesta a un escalón: ΔV(t) = ΔV_∞·(1 − e^(−t/τ)), con τ = C/(G_m + g_reg) y R = 1/(G_m + g_reg).

Por qué este y no uno de más compartimentos (mi juicio, con los datos):
- **La 3C solo se puede leer con una pluma de ≈ 26 ms** (grosor 0,187 pt a 7,197 pt/s, calibración del documentalista). La componente rápida de Salman (τ ≈ 1–2 ms, 40–98 % de la amplitud: `pasivo_salman.json`, coincide con `salman_ajuste.json`) es invisible en la 3C. Un modelo de dos compartimentos tendría parámetros que la 3C no puede fijar.
- Para que la comparación sea justa, **a las curvas de Salman se les aplica el mismo emborronado de pluma** antes de ajustar τ (sensibilidad con 40 ms y con 2 ms: §4).
- **Ni en Salman ni en la 3C se conoce la corriente** (Salman: orden del DAC sin comprobar; 3C: la leyenda no dice qué recibió la Full, Bio `preparaciones.md` §1.1). Por eso la medida principal es la **forma** (τ), que no depende de la escala de corriente; R y C solo se comparan como escenarios.

## 2. Pliegues sin conductancia propia (M0: misma población, misma τ con dispersión entre células)

| Pliegue | Lo que se predice | Predicho | Real | z | Veredicto |
|---|---|---|---|---|---|
| **J1 → J2** (Salman predice la 3C), subida | τ de la 3C | 14,1 ms (media geométrica de 16; DE log 0,55, rango 6,8–47,8) | **27,0 ms** (IC 19,7–33,3) | **+1,12** | CUMPLE |
| J1 → J2, bajada | τ de la 3C al soltar | 13,7 ms | 22,4 ms (IC 1–76: la bajada de la 3C es demasiado ruidosa) | +0,40 | CUMPLE (poco informativo) |
| **J2 → J1** (la 3C predice cada célula de Salman), subida | τ de cada célula | 27,0 ms | 6,8–47,8 | −2,45 a +1,01 | **13/16 cumplen** (S-N1, S-N3 y S-N5, más rápidas, |z| 2,0–2,5: sin decidir) |
| J2 → J1, bajada | | 22,4 ms | | | 16/16 (IC de la 3C muy ancho) |
| Con escalones positivos pequeños de Salman (sin disparos, ≤ 150 pA) en vez de negativos | | 13,9 ms | 27,0 | +0,95 | CUMPLE; 15/16 |

σ: en J1 → J2, √(σ_entre² + σ_lectura(3C)² + σ_media²) en escala logarítmica; en J2 → J1, √(σ_entre² + σ_lectura(3C)²). **La σ entre células sale de Salman** (la 3C es n = 1; MISION §2.1, declarada).

**Lectura:** por la forma, **la 3C cae dentro de la población de Salman** (en su mitad lenta). Pero la prueba tiene poca potencia: entre las células de Salman τ varía un factor 1,7 (DE log 0,55), así que solo un τ de la 3C por debajo de ≈ 4,4 ms o por encima de ≈ 45 ms habría salido de |z| ≤ 2. **Mi predicción** («sin g_reg, |z| > 3») **queda refutada**: la forma no separa los dos conjuntos.

## 3. Con conductancia propia de cada registro (M1: membrana común + g_reg)

- **Con solo τ, M1 no es identificable:** g_reg es libre en cada registro y τ_reg = τ_m/(1 + g_reg/G_m) ajusta cualquier τ más corto que el de la membrana. Esto se dice tal cual: añadir g_reg no se puede «probar» con la forma.
- **Lo que sí es comprobable de M1:** si dos registros tienen la misma membrana y solo difieren en g_reg, **C = τ/R es la misma** (g_reg cambia τ y R en la misma proporción). Dentro de Salman (una sola escala de corriente, común a todas las células: se cancela):
  - pendiente de log τ frente a log R: **depende del emborronado, que dentro de Salman no tiene sentido** (allí no hay pluma; revisor, `informes/3b/revision-datos-f0.md` §2.3): sin emborronar (2 ms) sale **1,26 (IC 0,39–2,10)**, que incluye 1; con la pluma de 26 ms, 0,46 (IC 0,06–0,91); con 40 ms, 0,35 (IC 0,03–0,75). La variante válida dentro de Salman es la de sin emborronar, y con ella **la pendiente 1 (células que solo difieren en la fuga) no se puede descartar**. Además, una exponencial sola no es la τ de la membrana: la carga de Salman tiene ≈ 80 % de componente rápida (J1).
  - C aparente (con la corriente del DAC tal cual), sin emborronar: de 41 a 676 pF, mediana 89 pF. Con un RC de una exponencial no se puede decir si es una membrana común con fugas distintas.
- **3C frente a Salman en valor absoluto (escenarios):** la 3C da R = 425 / 212 / 170 MΩ y C = 64 / 127 / 159 pF si recibió 50 / 100 / 125 pA. Salman, con la orden del DAC tal cual: R mediana ≈ 46 MΩ, C ≈ 350 pF. Si la corriente real de Salman fuese k veces la orden, R real = R/k y C real = k·C: con k ≈ 0,1–0,45 los dos conjuntos se acercan, pero **k no se puede fijar con los datos** (falta la corriente medida de Salman y la corriente de la 3C). Además, R de la literatura de LN (1–4 GΩ, Bio §3) está por encima de las dos.

> *Nota del 04/12 (`informes/3b/salman-escala.md`): las R y C de Salman de este informe están en la escala de la ORDEN del DAC. Si el Axopatch tenía β = 1 (documentalista, DATOS.md §8 U4), serían R × 10 (≈ 430 MΩ) y C × 0,1. Ningún rasgo del examen depende de ello: todos son voltajes, tiempos o empujes en mV, donde k se cancela.*

## 4. Sensibilidad

| Variante | z J1→J2 (subida) | Salman que cumplen J2→J1 |
|---|---|---|
| Pluma 26 ms (principal) | +1,12 | 13/16 |
| Pluma 40 ms | +0,82 | 15/16 |
| Sin emborronar (2 ms) | +1,11 | 11/16 |
| Escalones positivos pequeños | +0,95 | 15/16 |

La conclusión de M0 (z) no cambia con la anchura de la pluma ni con el signo del escalón. **La de M1 sí** (pendiente log τ / log R):

| Variante | Pendiente M1 | IC 95 % |
|---|---|---|
| Pluma 26 ms | 0,46 | 0,06–0,91 |
| Pluma 40 ms | 0,35 | 0,03–0,75 |
| **Sin emborronar (la válida dentro de Salman)** | **1,26** | **0,39–2,10** |

## 5. Conclusión (con sus condiciones)

1. **Por la forma de la carga pasiva, no hay prueba de que la 3C y Salman sean poblaciones distintas** (z = +1,1; 13/16). Frase acotada: «no ha salido diferencia con un compartimento RC emborronado como la figura (condiciones: τ de la subida, escalones negativos o positivos pequeños de Salman, σ entre células de Salman, la 3C es n = 1)».
2. **Tampoco se puede afirmar que sean la misma:** la prueba tiene poca potencia y lo que más distinguiría (R, C, voltaje absoluto) **no puede salir con los datos publicados (falta: la corriente de la 3C, la escala real de la corriente de Salman, su LJP y el cero de su amplificador)**.
3. **Dentro de Salman, no se sabe** si las células comparten una membrana que solo difiera en la fuga: «no sale con un RC de una exponencial (condiciones: τ de 1 exponencial, 16 células, corriente del DAC sin comprobar); la pendiente log τ / log R depende del emborronado (0,46 con pluma / 1,26 sin ella, IC 0,39–2,10, que incluye 1)». *(Corregido el 04/12 tras la revisión: antes decía que no la compartían.)*

## 6. Qué estructura debe tener el examen (propuesta para 0.5; mi juicio con los datos de arriba)

1. **Jerárquico, con parámetros «de registro» declarados como de molestia:** una membrana común para la Full (lo que pone cada familia) + por cada conjunto (3C, Salman-A, Salman-S) su g_reg; para Salman, además, una **escala de corriente k por tanda** y el **LJP con dos valores** (0 y −13 mV, Bio §4). Cuentan como números ajustados (MISION §2.6), uno por conjunto, no uno por célula.
2. **Salman se usa con medidas sin escala:** τ y formas; la corriente como **empuje pasivo en mV** (R_medida·ΔI, igual para cualquier k); umbrales relativos dentro del barrido. Nada de mV absolutos de Salman contra la 3C.
3. **La variación entre las 16 células de Salman entra como σ_entre_células**, no como parámetros por célula. Es la σ que se usa también para la 3C (n = 1), en escala logarítmica para τ.
4. **Informe por pliegues en `elegir.js`:** cada candidato se ajusta con J1 o J2 y se mide en el otro; quien solo acierta en el conjunto con el que se ajustó lleva la marca «calibración, no validación» (MISION §2.5.5).
5. **La forma pasiva no basta para separar candidatos:** el examen no debe dar peso a τ de la 3C más allá de su IC (≈ 20–33 ms con la pluma).
