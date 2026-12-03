# Fase 3: regla para ELEGIR la mejor Full (competición de mecanismos con una puntuación global) — v3

*Matemático, 23/11/2026 00:35. Escrita ANTES de simular.*

- **Sustituye a la v2** (`.bak-20261123-0023-v2`; congelada en `banco/examen/reglas/20261123-0030-…-v2.md`, RETIRADA), por la orden de Alberto del PLAN §14.4: ya no hay «basta / no basta»; se ENTREGA la mejor Full posible.
- **Copia congelada:** `banco/examen/reglas/20261123-0035-matematico-fase3-v3.md`; su sha está en el DIARIO y en la pizarra.
- **Incorpora:**
  - la revisión 39 (cuentas exactas, doble uso de la tardía, candidatos con el pasivo arreglado, K_l como sensibilidad);
  - el biólogo v2: g_l = 0 como salida, factor de voltaje de A_r, D7 como tiempo de primer cruce.

**Siglas:** gdl = grados de libertad · LL = logaritmo de la probabilidad del dato real bajo el modelo · AIC = criterio de Akaike (castiga cada número ajustado) · A_r / A_l = potasio activado por calcio, rápido / lento · Kv-D = potasio tipo D (Shaker/Shal con inactivación lenta) · NaP = sodio persistente · ⚪ = no medido.

## 1. Qué compite

**Base:** motor2 v2 P 0, y solo con puntos cuyo ajuste pasivo («protocolo») ya converge con el arreglo del técnico (revisión 39, punto 3; le pido la lista). **Etapa 0, sin simular:** se toman los **2 puntos** convergidos con mejor LL de umbral y anchura de Seki, de combinaciones distintas (B1, B2).

**Módulos (combinables):**

| Módulo | Qué es | Números que ajusta la puntuación (penalización) |
|---|---|---|
| M1 · A de dos escalas (biólogo) | g_r·Ca_r/(Ca_r + 10) + g_l·Ca_l/(Ca_l + K_l); K_l = 1 fijo (sensibilidad {0,5; 2} solo en el ganador) | g_l (1); τ_l {2; 5} s (ln 2) |
| M1v · factor de voltaje de A_r (biólogo, margen F) | A_r × Boltzmann(V), con arranque ≈ −20 mV (I_CS de MN5 🟢; pendiente ⚪) | elegir con o sin él (ln 2) |
| M2 · retrasa el primer disparo sin contar disparos: Kv-D / Shal-Shaker con inactivación lenta | cinética de los datos del biólogo; si la τ de inactivación no está medida, margen de 2 valores | g_D (1); τ de inactivación sin dato (ln 2) |
| M3 · NaP con inactivación lenta (P medido) | P ∈ {0,10; 0,205} 🟢, la misma s; g_Na y g_Kdr se rehacen con la malla | P (ln 2) |
| M4 · B (KCNQ) | g_B ∈ {0,125; 0,25} nS | g_B (ln 2) |

- **Comunes a todos (no penalizan diferencias):** g_Na y g_Kdr (umbral y anchura de Seki, rehechos con `malla.js` cuando el módulo mueve el umbral), g_r (siempre se rehace) y el ruido (con D6 en cada modelo, dentro de `cadena.js`). Cuentan igual en todos los modelos.
- **Referencia de fuera:** el modelo de la fase 1 (V1, A 2) se puntúa igual, con sus ≈ 10 gdl, como competidor.
- **Parche (último escalón):** ver §4.

## 2. La puntuación global (pesos fijados ahora)

Puntuación = Σ peso·LL − penalización. Por diana:
- **recuentos:** LL = log P(recuento real) a partir de las semillas, sumando 0,5 a cada casilla;
- **continuas:** LL normal con la media y la sd de las semillas, con la sd ampliada por el error de lectura;
- **D7:** tiempo de primer cruce (biólogo). Es la densidad de las semillas en 0,169 ± 0,02 s; las semillas sin disparo y las de < 30 ms cuentan como masa fuera de la ventana;
- **Seki:** −χ²/2 con su error (umbral y anchura con la DE entre células, 7,9 y 0,40, porque la Full es UNA célula);
- **suelo:** −6,9 por diana (= log 0,001), para que ninguna diana sola lo decida todo.

| Bloque | Dianas y peso |
|---|---|
| Seki (factor **0,5** sobre todo el bloque: otra clase de célula; «NP2426 ≈ Full» es el supuesto más frágil) | umbral 1 · anchura 1 · curva inicial 0,6 × 5 puntos · tardía 0,6 × 3 puntos (−25/−20/−15) + ceros (−30/−35) 0,6 |
| 3C, tiempos de disparo (factor 0,6 cada una: salen de los mismos 8 disparos) | D7 · D8 · D9 · D10 · pausa (recuento en 1,025–2,07 s) |
| 3C, voltaje | D11 1 · D12 1 · DD 1 · D15 (3 valores) 1/3 cada uno · D5 1 · D14 (cota inferior: log P(altura ≥ real − error)) 0,5 |
| Exigidas (no puntúan; si fallan, el modelo queda fuera) | D17, 10 s a −62 mV sin disparar, g_fuga ≥ 0, dt/2 |

- **El conflicto de g_l** (Seki pide 0,4–0,6 nS; la meseta tolera ≈ 0,03) lo resuelve esta suma. Los valores de g_l van en la malla, del 0 al de Seki, sin excluir ninguno.
- **Penalización** (escala de Akaike):
  - 1 por número continuo ajustado;
  - ln k por cada elección entre k opciones;
  - 2 por cada gdl de un parche.
- **Ganador:** la puntuación más alta. Si hay modelos a menos de 2 del mejor, gana el que tiene menos gdl, y si siguen empatados, el que tiene menos ⚪.
- **Información obligatoria:**
  - **validación por bloques:** se rehace la elección sin el bloque Seki, sin el de tiempos de la 3C y sin el de voltaje, y se dice cuánto pierde cada bloque fuera. Se hace con lo ya corrido, sin simular más;
  - lista de lo que acierta y lo que falla (real fuera del 5–95 %), diana por diana.
- **Doble uso declarado (revisión 39, punto 2):** la tardía de Seki se usó en la fase 1 para DISEÑAR la estructura de dos escalas, y aquí además puntúa. Su ajuste no es prueba independiente de esa estructura.

## 3. Etapas y cuentas exactas (tandas de ≤ 16 por `banco/turno.sh`)

Cada «evaluación» de un punto se hace con tres guiones:
- **malla:** `malla.js` (umbral y anchura; solo si el módulo mueve el umbral: M2, M3 y M4);
- **curva:** `curva.js`, con GL y TAUL que añade el técnico; g_r como lista AS = 1, 2, 3, 4 en una sola corrida; da la curva inicial y la tardía;
- **3C:** `cadena.js`, 30 semillas comunes; también da D7.

**Etapa 1 — cribado, cada módulo solo, en B1 y B2.** La 3C solo a 50 pA con D6 1,71. g_r = la mejor en Seki para cada punto (perfil).

| Módulo | Puntos por base | Corridas |
|---|---|---|
| M0 (base sola) | 1 | 2 curva + 2 3C = 4 |
| M1 | g_l {0,03; 0,1; 0,3; 0,6} × τ_l {2; 5} = 8 | 16 curva + 16 3C = 32 |
| M2 | g_D en 3 valores (de la densidad del biólogo: ×0,5; ×1; ×2) × τ de inactivación (2 si no está medida) = 6 | 12 malla + 12 curva + 12 3C = 36 |
| M3 | P {0,10; 0,205} = 2 | 4 + 4 + 4 = 12 |
| M4 | g_B {0,125; 0,25} = 2 | 4 + 4 + 4 = 12 |
| **Total de la etapa 1** | | **96 corridas (6 tandas)** |

- **Pasa a la etapa 2** el módulo cuyo mejor punto mejora la puntuación de cribado de M0, en la misma base y después de la penalización.
- Como mucho pasan 3 módulos, cada uno con su mejor punto.

**Etapa 2 — combinaciones, solo en la mejor base de la etapa 1.**
- Hasta 4 combinaciones (los 3 pares y el trío de los que pasan) × 3 puntos (el mejor de cada módulo y un vecino en su número continuo) = 12 puntos × (malla + curva + 3C) = **36**.
- Más M1v (con o sin el factor de voltaje) sobre la mejor combinación: curva + 3C = **2**.
- **Total: ≤ 38 corridas** (3 tandas).

**Etapa 3 — final.** Los 3 mejores modelos de las etapas 1 y 2, con la mezcla COMPLETA:

| Parte | Detalle | Corridas |
|---|---|---|
| Mezcla completa | 3 modelos × 40/50/60 pA × D6 {1,71; 1,87} | 18 |
| Referencia de la fase 1 | V1, A 2, la misma mezcla (si ya existe con el mismo motor y la misma lectura, se reutiliza) | 6 |
| Repetición única | 3 modelos × 50 pA × 2 lecturas de D6, con las semillas 31–60 | 6 |
| Sensibilidad de K_l | {0,5; 2} en el ganador, si lleva M1: curva + 3C | 4 |
| **Total** | | **34 corridas** (3 tandas) |

- **La puntuación que ELIGE es solo la de la etapa 3,** sobre exactamente la mezcla corrida (3 escalones × 2 lecturas de D6, pesos iguales; semillas 1–60 donde haya repetición).
- Las etapas 1 y 2 solo sirven para descartar.

**Total máximo:** 96 + 38 + 34 = **168 corridas**, más ≤ 12 si hace falta parche (§4).

## 4. Parche (solo como último escalón)

- **Solo si** el ganador tiene alguna diana con la real fuera del 1–99 % de sus semillas y ningún módulo con base biológica la mejora en las etapas 1–2.
- **La lista de parches** (con sus gdl y la diana que tocan) la escriben el director y el biólogo; yo quedo fuera.
- **Coste:** cada gdl de parche cuesta 2 en la puntuación. Solo entra si, aun así, sube la puntuación del ganador.
- Se declara en la lista de la entrega.
- Como mucho 12 corridas (un parche, 2 valores × mezcla de 6).

## 5. Qué se entrega SIEMPRE

- El modelo ganador, con todos sus números y su origen (🟢/🟡/⚪), su puntuación, la de los demás y la validación por bloques.
- La lista honesta de lo que acierta y lo que no.
- Después vienen el examen sellado (banco y director; yo quedo fuera) y la red (gancho `full2`; reposo ≈ 0 Hz, olor 84–100 Hz).
- **Prohibido terminar con «no basta».**
- Prohibido tocar pesos, penalizaciones o mallas después de ver resultados, salvo UNA ampliación por módulo si su mejor punto cae en un borde: un valor más allá del borde, a ×2 de distancia.
