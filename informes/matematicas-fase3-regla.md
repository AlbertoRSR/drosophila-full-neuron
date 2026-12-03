# Fase 3: regla para ELEGIR la mejor Full (competición de mecanismos con una puntuación global) — v3

> **Aviso del bibliotecario (26/11/2026):** HISTORIA (misión 1). No se usa para elegir: la puntuación oficial es `banco/f3/puntuacion_directa.js` (PLAN-2 P2-5; MISION §3.1, sin suelos ni penalizaciones). Ver L-29, L-30.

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

## 6. Adenda 1 a la v3: el módulo M2 concreto (23/11, antes de simular)

El biólogo ha concretado M2 (`informes/biologia-fase3-A.md` §3) con datos y **0 números continuos nuevos**. Sustituye a la fila M2 genérica de los §1 y §3 (g_D × 3 y τ × 2):

- **M2a:** inactivación lenta de Shab centrada en −40 mV (Hardie 1991 🟡; variante `shab_hK_vh40`), frente a −56,3 (canal en Sf9). Elección ln 2.
- **M2b:** componente lenta de la inactivación del potasio A de Gunay 2015 (aCC; números del código de Megwa 2023 🟡): 5 % de la g, b2∞ V½ −44,2, k 1,5, τ 135 ms; en Shal (cuerpo) y Shaker (zona de disparo). Con o sin ella: ln 2.
- **Puntos por base:** M2a, M2b y M2a + M2b = 3, cada uno con malla + curva + 3C → 9 corridas por base, **18 en total** (antes 36).
- **Etapa 1 = 78 corridas** (antes 96); **total máximo 150 + 12 de parche.**
- Lo demás de la v3 no cambia.

**Predicción del biólogo, escrita antes:**
- con M2a, el primer disparo se reparte entre ≈ 0,05 y 0,5 s sobre las semillas, y casi nunca sale a < 20 ms;
- si sigue saliendo a < 20 ms, la causa es la subida rápida de 15 mV que llega a la zona de disparo, y eso lo miran el técnico y el ingeniero.

**Descartados por el biólogo (no compiten):**
- Shal disponible a −45 mV: Ping 2011 🟢 dice que a −45 mV está entero inactivado;
- Kv1 de mamífero: sin datos en la mosca;
- NaP, calcio T y cac como retraso: son corrientes de entrada y adelantan el disparo. M3 (NaP) sigue compitiendo por el resto de las dianas.

## 7. Adenda 2 a la v3: M2 definitivo del biólogo (23/11, antes de simular; sustituye a la adenda 1)

El biólogo ha cerrado M2 (`informes/biologia-fase3-A.md` §4). Pasan a ser **dos módulos separados**, que se pueden combinar en la etapa 2:

- **M2 · Kv-D**, la parte lenta del potasio A como canal aparte: g_D·a⁴·b2·(V − E_K).
  - a: la de Gunay 2015 (V½ −17,55, k 7,27), igual que Shal y Shaker en motor2.
  - b2∞: V½ −44,2, k 1,5 (código de Megwa 2023 🟡; dato débil).
  - **τ_b2 ∈ {135 ms (Gunay); 400 ms ⚪}**: ln 2.
  - **Densidad:** central = 5 % del potasio A de cada sitio (cuerpo 0,0049 nS/pF; zona de disparo con factor 0,0555 sobre Para; ramas 0). **Escala ×0,5 / ×1 / ×2**: 1 número continuo.
  - Puntos por base: 3 × 2 = 6 → 6 × (malla + curva + 3C) × 2 bases = **36 corridas**.
- **M5 · Shab con la inactivación lenta en −40 mV** (Hardie 1991 🟡, variante `shab_hK_vh40`), frente a −56,3. «Con o sin», ln 2, sin densidad nueva.
  - Puntos por base: 1 → 1 × 3 × 2 = **6 corridas**.

**Cuentas nuevas:**

| Etapa | Corridas |
|---|---|
| Etapa 1 (M0 4 + M1 32 + M2 36 + M3 12 + M4 12 + M5 6) | **102** |
| Etapa 2 (sigue: como mucho 3 módulos que pasen) | ≤ 38 |
| Etapa 3 | 34 |
| **Total máximo** | **174 + 12 de parche** |

Lo demás de la v3 no cambia.

**Aviso de sensibilidad (biólogo), solo información:** con k 1,5, la disponibilidad de b2 a −45 mV cambia mucho con D1 (0,85 a −46 mV y 0,52 a −44 mV). D1 lo fija el sello en cada modelo, pero el ruido antes del escalón (sd ≈ 1,2 mV) la hace variar entre semillas: eso entra solo en las semillas, no es un número libre. Se informará la disponibilidad media de b2 en t = 0.

## 8. Adenda 3 a la v3: correcciones 1, 2 y 5 de la revisión 40 (23/11, antes de simular)

Coste aceptado por el director (PLAN §14.5): ≈ 174 corridas (+12 de parche), con el cribado en las dos bases. La lista de parches (corrección 3) la escriben el director y el biólogo.

### 8.1 Corrección 1: cuenta COMPLETA de gdl de cada competidor, con el mismo criterio para todos

Se penaliza TODO número ajustado mirando datos (1 por número continuo; ln k por cada elección entre k), también los comunes. Cuenta escrita ahora:

| Concepto | Motor2 (todos los modelos) | Modelo de la fase 1 (V1, A 2) |
|---|---|---|
| Elegir el motor (motor 1 / motor 2) | ln 2 = 0,69 | ln 2 = 0,69 |
| Estructura de dos partes y τ (D4) | 1 | 1 |
| Sello (D1) y fuga (ΔV) | 2 | 2 |
| Ruido OU, memoria y amplitud (D6) | 2 | 2 |
| Umbral: g_Na (motor 2) / θ0 (motor 1) | 1 | 1 |
| Anchura: g_Kdr | 1 | — (el motor 1 no tiene forma de disparo) |
| Disponibilidad del sodio en el sostenimiento | combinación de la malla de 18 (h, k_a, τ_s, s): ln 18 = 2,89 | variante de H8 elegida con D7: 1 |
| P (sodio persistente) {0; 0,10; 0,205} | ln 3 = 1,10 (M3 elige otro valor de esta misma elección: no suma nada más) | — |
| A rápida g_r | 1 | 1 |
| Dispersión de umbrales de la población de Seki (DE) | 1 | 1 |
| Base B1 / B2 | ya dentro de ln 18 | — |
| **Total de la base** | **≈ 13,7** | **≈ 9,7** |

- **Módulos, que se suman a su modelo:**
  - M1: g_l 1 + τ_l ln 2;
  - M1v: ln 2;
  - M2: 1 + ln 2;
  - M3: 0 (ya está en P);
  - M4: ln 2;
  - M5: ln 2;
  - parche: 2 por gdl.
- **Dianas que un modelo no puede predecir** (la anchura y D14 en el motor 1, que no tiene forma de disparo) reciben el suelo (§8.3). Es lo honrado: no las reproduce.
- **Información, sin que puntúe** (recomendación del revisor): el número total de modelos y puntos evaluados en las tres etapas, para que se vea el tamaño de la búsqueda. Ese riesgo de sobreajuste no lo recoge la penalización por número.

### 8.2 Corrección 2: la 3C deja de ser comprobación

- Con esta regla, **la 3C y Seki ELIGEN el modelo**. Ninguna de las dos es ya comprobación independiente.
- El **examen sellado** (X2, R1; X5 cuando haya red) se corre DESPUÉS de elegir, solo para informar: **no elige, no desempata y no tumba al ganador.** Lo corren el banco y el director; yo quedo fuera.
- **Frase obligatoria en el informe a Alberto:** «Es la mejor Full según la Fig. 3C y los datos de Seki, que se han usado para elegirla. La única prueba a ciegas es el examen sellado, y es débil: X2 apenas distingue modelos y R1 casi solo mide el ruido.»
- Junto a esa frase va la validación quitando cada bloque (§2). Si el ganador cambia al quitar el bloque de tiempos de la 3C o el de voltaje, se dice.

### 8.3 Corrección 5: el mismo suelo para todas las dianas

- **Cada diana puntúa max(LL, −4,1).**
- −4,1 ≈ log(0,5/31) es el mínimo que ya tienen los recuentos con +0,5 por casilla y 30 semillas.
- Vale igual para las continuas, para D7 (masa de las semillas en 0,169 ± 0,02 s), para cada punto de Seki y para D14.
- El −6,9 del §2 queda sustituido.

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

## 10. Adenda 4b: condiciones del OK de la revisión 43 (23/11, antes de correr nada del motor 3)

1. **Los módulos que pasen el cribado se recalibran en el motor 3 con los mismos datos de Seki** (decisión del director, §14.13). Sin gdl nuevos: son los mismos números, ya contados.
   - **g_r:** siempre, con la curva inicial (lista AS = 1, 2, 3, 4 dentro de cada `curva.js`; 0 corridas extra).
   - **g_l (si M1 pasa):** con la tardía. En la mejor base del motor 3, curva con g_l ×0,5 y ×2 alrededor del valor del motor 2, y se queda el de mejor LL de Seki (inicial + tardía). Si cambia, se repite la 3C de ese punto. Coste: 2 curvas + ≤ 1 3C.
   - **Los demás números de los módulos** (g_D, τ_b2, τ_l, P, g_B, Shab −40) no se calibran con Seki: van con su valor del motor 2. Motivo: en la v3 los elige la puntuación global, no Seki.
   - **Tope:** ≤ +8 corridas, contando el mismo arreglo si M1 llega a la combinación y una corrida de reserva por si falla alguna.
2. **D4 puntúa en TODAS las etapas,** también en el cribado de la etapa 1 del motor 2: M2 (Kv-D) y M5 (Shab −40) pueden mover V a 30–100 ms. El banco informa del cribado con D4 y sin D4, y **decide el de con D4**.
3. **Los supuestos ⚪ del motor 3 van a la lista de la entrega:**
   - Cm 0,785 µF/cm²;
   - Ri 164 Ω·cm;
   - diámetros sacados de la microscopía electrónica (FlyWire; < 0,1 µm poco fiables);
   - Rm uniforme, despejada con D1/ΔV;
   - Para «repartida» en tronco y neuritas primarias.
4. **Coste máximo de la fase: 252 corridas** (220 + 8 + 24 de parches). Lo apunta el director.

## 11. Adenda 4c: mini-malla g_Na × g_Kdr del motor 3, solo con Seki (23/11, antes de correr)

**Motivo** (PLAN §14.20): la zona de disparo del motor 3 es 4,9 veces mayor que la del motor 2, así que las densidades del motor 2 no valen. Lo que el ingeniero ya ha probado:

| g_Na | Resultado |
|---|---|
| 55 / 70 / 120 | imposibles |
| 45 | Seki −27/−28 mV y 4,1 ms; sin disparos en la 3C |
| 37 | sin anchura medible |
| 30 | no dispara en Seki |

La adenda 4 ya preveía «g_Na y g_Kdr rehechos con Seki»: esto lo concreta. **Sin gdl nuevos:** g_Na y g_Kdr ya están contados en la base del motor 3 (adenda 4, §9.2).

- **Combinaciones:** las de B1 y B2 de la etapa 0 v2, con s TEH1:
  - Ping, k_a 3,5, τ 3580;
  - Ping, k_a 5, τ 1500.
- **Malla:**
  - g_Na ∈ {38, 40, 42, 44, 46, 48, 50, 52, 54} nS/pF: fina entre el último sin anchura (37) y el primero imposible (55);
  - g_Kdr ∈ {0,1; 3; 10; 30}.
  - Por combinación son 36 puntos; el corte de `malla.js` tras 2 imposibles seguidos se mantiene.
- **Cómo:** `turno.sh motor3/banco3.js SCRIPT=banco/f2/malla.js H=Ping KA=… P=0 TAU=… SS=TEH1 GNA=38,40,…,54 GK=0.1,3,10,30`.
- **Cuenta de corridas:** 2, una por combinación (cada una recorre su malla en serie).
  - Si el banco las parte para ir más rápido, como mucho 8 a la vez (memoria), y con nombres de salida distintos para no pisar el archivo.
  - Partirla no cambia los puntos.
  - Sustituyen a las 2 mallas de M0 del cribado del motor 3 (adenda 4): **0 corridas nuevas sobre el tope de 252.**
- **Elección mecánica,** con la misma LL de la etapa 0: umbral −36,0 con DE 7,9 y anchura 2,12 con DE 0,40, cada término con el suelo max(LL, −4,1) de la adenda 3. El mejor punto de cada combinación es la base del motor 3 (B1-m3 y B2-m3).
  - Punto sin ningún disparo en Seki: excluido.
  - Punto con disparo pero sin anchura medible: el término de anchura vale −4,1 (el suelo).
- **Una sola ampliación,** solo si el mejor cae en g_Na 54 y 56 no es imposible: {56; 58}. Y solo si cae en g_Na 38: {36; 34}.
- **Aviso escrito antes** (ingeniero): el motor 3 puede no dar la anchura de Seki (a g_Na 45 sale 4,1 ms). Si el mejor punto falla la anchura, se dice. **No se arregla con números sin dato:** el motor 3 compite con lo que salga, y la puntuación global lo castigará donde falle.

## 12. Adenda 7: ronda 3b sobre el motor 3 (23/11, escrita ANTES de correrla y DESPUÉS de ver el final: declarado)

**Motivo** (PLAN §14.31; orden de Alberto §14.10: «si no funciona, otro motor»). El final lo gana por puntos la fase 1, que es mala (primer disparo a 2 ms, 39 disparos). B1-m3 acierta lo lento y el reposo, pero no dispara en la 3C: en Seki su umbral es −21 mV frente a −36, y su g_Na está en el borde de la malla. Esta ronda solo busca **excitabilidad en la zona de disparo**, con números que ya existían; no añade piezas.

**Qué se prueba:**
- (1) la sensibilidad ya declarada «Para solo en el tronco» (adenda 4, variante `m3_solo_tronco`);
- (2) más g_Na.

**Combinaciones:** las dos de la etapa 0 (Ping 3,5/3580, la de B1-m3, y Ping 5/1500, la de B2-m3), las dos con TEH1.
- No se abren las otras 14 combinaciones TEH1. Motivo: la etapa 0 ya las descartó por Seki, y volver a abrirlas sería otra búsqueda.
- Aviso: la combinación Ping 5/1500 tuvo el pasivo imposible en el final; si vuelve a pasar, queda fuera igual que entonces.

### 12.1 Malla de Seki (mecánica, la misma LL de la etapa 0: umbral −36,0 ± 7,9, anchura 2,12 ± 0,40, suelo −4,1 por término; sin disparo en Seki, el punto queda fuera)

| Variante | g_Na (nS/pF) | g_Kdr | Corridas |
|---|---|---|---|
| Para repartida (la de hoy) | {62, 66, 70, 76, 82, 90, 100, 110, 120} (por encima del 58 ya corrido) | {0,1; 3; 10; 30} | 2 combinaciones × 4 g_Kdr = 8 |
| Para solo en el tronco | {30, 34, 38, 42, 46, 50, 54, 58, 62, 66, 70, 76, 82, 90, 100, 110, 120} (la zona cambia, así que la malla entera) | {0,1; 3; 10; 30} | 8 |

- **Cómo:** `turno.sh motor3/banco3.js SCRIPT=banco/f2/malla.js … SS=TEH1 GNA=… GK=<uno>`. Una corrida por g_Kdr, con un nombre de salida propio (MODNOM, como hizo el banco con `mm3amp_k*`). Con la variante: `M3_VARIANTES=m3_solo_tronco`.
- Se mantiene el corte de `malla.js` tras 2 imposibles seguidos.
- **2 tandas de 8.**
- **Elección:** el mejor punto de cada par (combinación, variante), con como mucho 4 candidatos. Pasan al final los **2 de mejor LL de Seki**.
- **Sin ampliaciones:** esta ya es la ampliación (la segunda del g_Na del motor 3, hecha tras ver el final y declarada así).

### 12.2 Final de la 3C de los 2 mejores (la misma puntuación del final: v3 + adendas 3, 4, 4b, 5b, 5c y 6; los mismos datos, pesos, suelo, ruido de conductancia y exclusiones: D17 y pasivo imposible)

| Parte | Cuenta | Corridas |
|---|---|---|
| Mezcla | 2 modelos × 40/50/60 pA × D6 {1,71; 1,87} | 12 |
| Repetición única | 2 × 50 pA × 2 lecturas de D6, semillas 31–60 | 4 |
| **Total del final** | | **16 (2 tandas de 8)** |

- **Se comparan** con los ya puntuados en el final (la fase 1 y B1-m3 M0), con la misma tabla y sin volver a correrlos.
- **Ganador:** la mejor puntuación con la adenda 6, con el desempate de la v3 (a menos de 2: menos gdl, y luego menos ⚪). Se dice también quién ganaba sin la adenda 6.

### 12.3 Grados de libertad

- Base del motor 3 como en el §9.2, con ln 30 en lugar de ln 29: g_Na y g_Kdr ya están contados.
- **«Solo tronco» = + ln 2** (0,69) a TODOS los modelos del motor 3 de esta ronda, de las dos variantes, porque la elección se hace mirando la puntuación.
- No añado penalización por la búsqueda, pero el número de puntos evaluados entra en la cuenta informativa del tamaño de la búsqueda (adenda 3, §8.1).

### 12.4 Coste

- **16 + 16 = 32 corridas** del motor 3, en 4 tandas de ≤ 8 (memoria).
- Si con ellas se pasa el tope de 252 de la fase, lo digo aquí y lo decide el director: el banco lleva la cuenta exacta de lo gastado.

### 12.5 Avisos escritos antes

- Puede que ni con g_Na 120 ni con «solo tronco» el umbral de Seki baje a −36. Si es así, se dice: el motor 3 no tiene bastante excitabilidad con Para uniforme en la zona, y lo que queda es el diagnóstico del ingeniero (`aafd5e1a80e868366`).
- **Si ese diagnóstico propone algo distinto** de (1) y (2), será otra adenda escrita antes; aquí no entra.
- Si sube la excitabilidad, puede volver el «todo o nada» del motor 2 (disparo a < 30 ms): **D7 lo castigará**, y no se corrige en esta ronda.

**Nota al pie de la adenda 7** (revisión 53; no cambia la regla congelada 9da78d37): la justificación de no abrir las otras 14 combinaciones TEH1 se corrige. «La etapa 0 ya las descartó por Seki» se midió en el MOTOR 2; en el motor 3 la zona de disparo es otra y sus valores de Seki serían otros. La razón que vale es la regla congelada: la adenda 4 fija que el motor 3 usa «las mismas bases B1 y B2», y abrir las otras 14 sería una búsqueda nueva.

## 13. Adenda 7b y adenda 8: lo que cambia con el diagnóstico del ingeniero (23/11, antes de ver ningún resultado de la ronda 3b)

El diagnóstico está en `informes/ingenieria-motor3-excitabilidad.md`, hecho sin simular en el tiempo.
- **Lo que dice:** el límite no es la geometría, sino el sodio disponible. Con h de Ping y s de TEH1 queda un 1,8 % a −45,3 mV y ≈ 0 a −24.
- **Su predicción, escrita antes:** ni «solo tronco» ni más g_Na harán disparar en la 3C mientras s sea TEH1 y P sea 0.
- **Además:** con g_Na > 58, la ventana del sodio lleva el reposo a −61,5/−63 mV o desestabiliza el reposo (como en B2-m3).

### 13.1 Adenda 7b (condición añadida a la ronda 3b; no cambia las corridas)

- **Antes de pasar al final,** el banco calcula el **reposo libre** de cada candidato de la malla (estacionario sin sello ni corriente, el mismo cálculo de D17 y de la adenda 6).
- Queda **fuera**, y pasa el siguiente por LL de Seki, todo candidato que:
  - no tenga reposo estable;
  - o tenga su reposo estable por encima de −55 mV (más de 2 σ de la diana de la adenda 6, −61,8 ± 3).
- **Motivo:** un candidato que se cae por el reposo no puede ganar con la adenda 6, y correr su 3C sería gastar.

### 13.2 Adenda 8: ronda 3c (márgenes ya declarados de las curvas del sodio en el motor 3)

**Qué cambia:** solo las curvas del sodio, con los márgenes que ya existían. Todo lo demás queda como en B1-m3 (Ping, k_a 3,5, τ 3580).
- h ∈ {Ping; O'Dowd};
- s ∈ {TEH1; Wang DmNav9-1};
- P ∈ {0; «wang» (el P de DmNav9-1)}.
- Son 8 variantes; una ya está corrida (Ping, TEH1, P 0) → **7 nuevas**.

**Malla de Seki por variante:** g_Na {30, 34, …, 120} (la de «Para repartida» de la adenda 7, 17 valores) × g_Kdr {0,1; 3; 10; 30}.
- Una corrida por g_Kdr: 7 × 4 = **28 corridas**.
- Elección mecánica con la misma LL. Filtro de reposo de la §13.1, y además pasivo posible en la 3C (con «protocolo»).
- Pasan al final los 2 mejores.

**Final:** como el §12.2: 12 de mezcla + 4 de repetición = **16 corridas**.

**Total de la ronda 3c: 44 corridas** (6 tandas de ≤ 8).

**gdl:** h, s y P ya están contados en la base (combinación ln 30 y P ln 3), pero ahora se eligen mirando el final de la ronda 3b. Por eso los modelos de la ronda 3c pagan **+ ln 8 = 2,08**, como dijo el ingeniero («elegir mirando costaría ln k»).

**Cuándo se corre:** la decide el director:
- si la ronda 3b da algún modelo que dispara en la 3C con el reposo bien, la 3c es opcional;
- si no, la 3c va a continuación, sin otra regla.

**Coste:** 32 (ronda 3b) + 44 (ronda 3c) pueden pasar del tope de 252: lo dice el banco con su cuenta y decide el director (revisión 53).

**Aviso del ingeniero, escrito antes:** con P «wang» el pasivo de la 3C sale imposible en 4 de 6 casos. Los posibles piden τ_fuga 20–30 ms y sello 0,4–0,5 GΩ, valores raros: si gana uno así, la entrega lo dirá.

### 13.3 Adenda 8b: ajuste de la adenda 8 a la decisión del director (PLAN §14.34; antes de correr)

1. **gdl: se retira el «+ ln 8» de la §13.2.**
   - **Motivo:** la variante la elige SEKI de forma mecánica (por LL), no la 3C. Es el mismo argumento que el revisor aceptó para la segunda ampliación de g_Na (revisión 53), y las curvas están dentro de la mezcla declarada en la fase 2.
   - **Cuenta de combinaciones** (comprobado sobre las listas P 0 del técnico): de las 4 combinaciones P 0 con k_a 3,5 / τ 3580, tres ya están entre las 30 contadas (Ping-TEH1, Ping-Wang y O'Dowd-TEH1). **O'Dowd-Wang no está.** El conjunto pasa a 31 combinaciones: ln 30 → ln 31 (+0,03), igual para todos los modelos del motor 2 y del motor 3.
   - **P «wang»:** ya estaba contado en el ln 3 de P. **0 gdl nuevos.**
2. **k_a y τ:** los de B1-m3 (3,5 y 3580 ms). Es la base que reposa bien en el motor 3. Cambiarlos sería otra búsqueda.
3. **Malla y D17:** g_Na {30, 34, …, 120} × g_Kdr {0,1; 3; 10; 30}, con el filtro de reposo de la §13.1 antes del final.
   - Aviso del ingeniero: mucho g_Na lleva la ventana del sodio al reposo. El filtro lo recoge, y el corte tras 2 imposibles de `malla.js` evita gastar en la parte alta.
4. **Entrega:** el criterio del §14.33 (`banco/examen/reglas/20261123-0647-director-fase3-entrega.md`).
   - Gana el modelo de la regla, con sus fallos en primer plano.
   - Si D10 queda fuera de 4–16 o el primer disparo fuera de 0,05–0,5 s, se entrega como «mejor hasta ahora» y se abre otra ronda.
5. **Corridas:** 28 de malla + 16 del final = **44**, en tandas de ≤ 8 (motor 3).
   - Si con la 3b en marcha se pasa de 290, el banco lo dice con su cuenta y decide el director.
   - Según el §14.34, la ronda 3c corre en paralelo a la 3b, no condicionada a ella. Lo que la §13.2 decía sobre cuándo correrla queda sustituido por esto.

### 13.4 Notas de la revisión 54 (OK a 7b y 8; correcciones mínimas)

- **Nota a la 7b:** «reposo libre estable y por debajo de −55 mV» pasa a ser **EXIGIDA para todos los modelos desde ahora**, también para los ya puntuados en el final. No cambia el ganador del final:
  - la fase 1 (−62,9 mV) y B1-m3 M0 (−62,6 mV) la cumplen;
  - B2-m3 ya estaba fuera por el pasivo imposible (y reposa en −46).
- **Nota a la 8:** P «lin» no entra en la ronda 3c porque en la fase 2 dio el ajuste pasivo imposible. Solo compiten P 0 y P «wang».
- **Decisión del director (PLAN §14.35):** se MANTIENE el «+ ln 8 = 2,08» de la adenda 8 en los modelos de la ronda 3c, que el revisor había aprobado como honrado. El punto 1 de la adenda 8b (retirar el ln 8) queda anulado. El resto de la 8b sigue en vigor: ln 31, k_a/τ de B1-m3, filtro de reposo, entrega del §14.33 y 44 corridas.

### 13.5 Adenda 8c (revisión 54 y PLAN §14.36; antes de puntuar el final de la 3c)

- **Penalización de los modelos de la ronda 3c: + ln 2 = 0,69.**
  - Elegir DENTRO de la ronda (curvas del sodio, g_Na y g_Kdr) lo hace Seki de forma mecánica: es calibración y no paga.
  - ABRIR la ronda se decidió viendo que el motor 3 no dispara en la 3C. Es una bifurcación binaria tomada mirando la 3C, como «solo tronco».
- **Sustituye** al + ln 8 de la adenda 8, a su retirada en el punto 1 de la 8b y a la nota «ln 8 mantenido» (§14.35).
- **El resto sigue igual:** ln 31; el reposo estable por debajo de −55 mV, exigida para todos; sin P «lin».

## 14. Adenda 9: ronda 4, el motor 3 con la zona de disparo DISTAL (23/11, escrita ANTES de correrla y después de ver las rondas 3b y 3c, declarado)

**Motivo** (PLAN §14.40; `informes/ingenieria-ronda4.md`). Lejos del soma (≈ 250 µm por el cable), la meseta local de la 3C es ≈ −36,5 mV y no −24. Con h de O'Dowd × s de Wang hay ≈ 45 veces más sodio disponible en la meseta y la mitad de ventana antes del escalón. Así se separa lo que en las rondas 3b y 3c iba junto: excitabilidad en la meseta frente a pasivo posible. No hay números nuevos de canal.

### 14.1 Qué se corre

- **Estructura:** `motor3.zona = 'distal'`, con la clase siz (Para, Shab, Shaker = 1,11 × Para, y A) en los compartimentos de núcleo a ≥ `zona_desde_um` por el cable. El tronco y las primarias pasan a ser ramas. La extensión del detalle del reductor (DMAX 300) la fija el ingeniero ANTES de correr y no se cambia.
- **Distancia:** **200 µm, PRINCIPAL.** 150 y 250 µm son SENSIBILIDAD (fijadas ahora).
- **Curvas** (k_a 3,5, τ 3580, P 0):
  - **O'Dowd × Wang**, la principal;
  - **Ping × TEH1**, control (el ingeniero predice que no sirve).
- **Malla de Seki** (mecánica, la misma LL de la etapa 0 con el suelo de −4,1; sin disparo en Seki, el punto queda fuera):
  - g_Na ∈ {4, 6, 8, 10, 12, 16, 20, 25, 30, 40, 50, 60, 80} nS/pF. Va en escala geométrica alrededor de los ≈ 10 nS/pF que estima el ingeniero; la zona es pequeña (≈ 2,7 pF a ≥ 200 µm).
  - g_Kdr ∈ {0,1; 3; 10; 30}.
  - Una corrida por (curva, distancia, g_Kdr): 2 × 3 × 4 = **24 corridas**. El corte de `malla.js` tras 2 imposibles seguidos se mantiene.
- **Filtros antes de la 3C** (exigidas; si un candidato falla, pasa el siguiente por LL):
  - reposo libre estable ≤ −55 mV (adenda 7b);
  - pasivo de la 3C posible a 40, 50 y 60 pA (con «protocolo»).

### 14.2 Quién llega al final

- **De 200 µm:** los 2 mejores por LL de Seki que pasan los filtros, juntando las dos curvas. Es Seki quien elige la curva, igual que en la 3c.
- **De 150 y 250 µm (sensibilidad):** de cada (curva, distancia), el mejor que pase los filtros corre UNA 3C de cribado a 50 pA con D6 1,71: **≤ 4 corridas**.
  - Si alguno supera, por la puntuación de cribado, a los dos de 200 µm, **entra también al final pagando + ln 3** (la distancia elegida mirando).
  - Como mucho entra 1.
- **Final:** ≤ 3 modelos × 40/50/60 pA × D6 {1,71; 1,87} (≤ 18 corridas) + repetición 50 pA × 2 lecturas de D6, semillas 31–60 (≤ 6).
- **La misma puntuación del final** (v3 + adendas 3, 4, 4b, 5b, 5c y 6; reposo exigido ≤ −55 mV). Se compara con todo lo ya puntuado (la fase 1, B1-m3 M0 y los finalistas de la 3b).
- **Entrega:** criterio del §14.33.

### 14.3 Grados de libertad

- Base del motor 3 con ln 31 (como hasta ahora). La zona distal sustituye a «repartida»; no hay ningún número de canal nuevo.
- **+ ln 2 a todos los modelos de la ronda 4:** abrir la ronda (zona distal) se decidió mirando la 3C, como en la adenda 8c.
- **Elegir la curva** (O'Dowd × Wang o Ping × TEH1), g_Na y g_Kdr con Seki: calibración, **0**.
- **Distancia:** 200 µm, 0. **150 o 250 µm, + ln 3** si un modelo de sensibilidad entra al final.
- **La variante de Para del biólogo (B) NO entra** en esta adenda. Solo entraría con V½ medidas que traiga el investigador, en otra adenda (9b) escrita antes. Si no las trae, es la ronda 5.

### 14.4 Corridas

| Parte | Corridas |
|---|---|
| Malla de Seki | 24 |
| Cribado de sensibilidad | ≤ 4 |
| Final | ≤ 24 |
| **Total** | **≤ 52** |

- Van en tandas de ≤ 8 (motor 3).
- El tope de la fase autorizado es 350 (§14.40). El banco lleva la cuenta y avisa si estas 52 lo pasan.

### 14.5 Predicciones escritas antes (del ingeniero; no se usan para elegir)

1. El pasivo de la 3C será posible.
2. Habrá disparos en la meseta de la 3C.
3. En la 3C esos disparos serán PEQUEÑOS en el soma (pocos mV); en Seki, grandes.
4. El primer disparo de la 3C tardará más de 50 ms.

**Riesgo declarado:** la D14 (altura del disparo en el soma, 25–30 mV, lectura sin aprobar) puntúa como cota inferior con peso 0,5. Si la (3) se cumple, se castigará y se dirá. Una variante con sodio en las primarias para conducir sería otra adenda, escrita antes.

### 14.6 Adenda 9a (revisión 55; antes de puntuar el final de la ronda 4)

- **La distancia paga + ln 3 en TODOS los modelos con zona distal**, también en los de 200 µm. Los 200 µm salen del cálculo del ingeniero sobre la meseta local en la 3C, así que se eligieron mirando la 3C.
  - Modelos de la ronda 4 con zona distal: **+ ln 2 + ln 3 = 1,79.**
  - Que un modelo de sensibilidad (150 o 250 µm) entre al final queda pagado con eso; no paga nada más.
- **Para la entrega:** la posición de la zona de disparo es ⚪, sin dato anatómico y elegida para que la 3C pueda disparar. Si gana un modelo con zona distal, eso va en primer plano.

### 14.7 Adenda 9b: la variante de Para DmNav15 (PLAN §14.41; antes de correr)

**Dato** (Olson 2008, Tabla 1 🟢; en ovocito con TipE, no en LN 🟡):
- activación: V½ −11,4, k 7,3;
- inactivación rápida: V½ −34,9, k 5,5;
- s (Wang) y τ (3580): sin tocar; P = 0.
- Nota: la tabla de persistente/transitoria de la lectura (P/T 5,5 % «DmNav15») es de **Lin 2009**, que numera sus variantes de otra forma (aviso del investigador): no es esta variante. Para la DmNav15 de Olson no hay persistente medida, así que P 0 es coherente.
- La k de activación 7,3 viene con la variante (es medida). Sustituye a k_a 3,5 en estos modelos; no es una elección.

**Combinaciones:** DmNav15 × {zona actual (Para repartida en tronco y primarias); zona distal a 200 µm}.

**Malla de Seki** (mecánica, la misma LL y el suelo de −4,1; filtros de la §14.1: reposo ≤ −55 mV y pasivo posible a 40/50/60 pA), × g_Kdr {0,1; 3; 10; 30}:

| Zona | g_Na (nS/pF) | Corridas |
|---|---|---|
| Actual | {30, 38, 46, 56, 68, 82, 100, 120, 145, 175} | 4 |
| Distal | {4, 6, 8, 10, 12, 16, 20, 25, 30, 40, 50, 60, 80, 100, 125} | 4 |

- Las mallas suben más que en la adenda 9, porque la activación está ~14 mV más a la derecha y hará falta más g_Na.
- El corte tras 2 imposibles seguidos se mantiene.
- **Total: 8 corridas.**
- No se corren sensibilidades de distancia con DmNav15.

**Final:** además de lo de la §14.2, entra **el mejor de DmNav15**, el de mejor LL de Seki entre sus dos zonas que pase los filtros. Como mucho son 4 modelos en el final:

| Parte | Corridas |
|---|---|
| Mezcla: 4 modelos × 40/50/60 pA × 2 lecturas de D6 | 24 |
| Repetición: 4 modelos × 50 pA × 2 lecturas de D6 | 8 |
| **Final** | **≤ 32** (antes ≤ 24) |

**gdl de los modelos con DmNav15:**
- **+ ln 2 por la decisión «variante sí / no».** La variante se eligió ANTES de simular, con un criterio escrito por el biólogo («activación e inactivación las dos a la derecha, sin persistente»), y solo una de las 33 lo cumple: entre las 33 no se ha comparado ninguna por la puntuación. Por eso no paga ln 33. Lo que sí se decidió mirando (que la 3C no dispara con las curvas de antes) es usar o no una variante: una bifurcación binaria.
- **Pagaría ln 33** si después se probaran otras variantes de la tabla y se quedara la mejor por puntuación. Se escribe ya: **probar otra variante de Olson convierte el coste de todas en ln 33.**
- **Más lo de la ronda:**
  - DmNav15 con zona actual: + ln 2 (ronda) + ln 2 (variante) = 1,39;
  - DmNav15 con zona distal: + ln 2 + ln 3 + ln 2 = 2,48.

**Corridas de la ronda 4:**

| Parte | Corridas |
|---|---|
| Malla | 24 + 8 = 32 |
| Cribado de sensibilidad | ≤ 4 |
| Final | ≤ 32 |
| **Total** | **≤ 68** |

Van en tandas de ≤ 8. El banco comprueba la cabida en el tope de 350 y avisa al director si no cabe.

**Montaje** (lo pido al técnico o al ingeniero): variante de Para «dmnav15» en full2/full3, con las mismas convenciones que las variantes que ya existen. m³ con Boltzmann, con la conversión de V½/k de la conductancia a la compuerta igual que para O'Dowd y Ping. h∞ −34,9/5,5. Las τ, s y P, sin tocar. Con la variante apagada, igualdad bit a bit.

### 14.8 Adenda 9c (revisión 56; antes de puntuar el final de la ronda 4)

1. **DmNav15 paga ln 33 (3,50), no ln 2.**
   - El criterio del biólogo («activación e inactivación las dos a la derecha») salió de su cálculo para que la meseta de la 3C pueda disparar, y escoge la variante MÁS desplazada de las 33. Es elegir 1 de 33 con una propiedad pensada para la 3C, igual que el ln 3 de los 200 µm.
   - **Penalización de la ronda en los modelos con DmNav15:**

     | Zona | Penalización |
     |---|---|
     | Actual | ln 2 + ln 33 = 4,19 |
     | Distal | ln 2 + ln 3 + ln 33 = 5,29 |

   - Se retira la cláusula «probar otra variante la convierte en ln 33»: ya está pagado.
2. **Supuestos ⚪ declarados para la entrega:**
   - Olson mide con TipE. Con TEH1, las curvas se corren 10–16 mV a la izquierda y la ventaja de DmNav15 desaparecería. No se sabe qué subunidad lleva la Full.
   - Se mezclan variantes: m y h de DmNav15 (Olson) con la s de Wang (DmNav9-1). No hay una s medida para DmNav15.

### 14.9 Adenda 9d (datos de montaje del ingeniero; antes de correr la malla de la ronda 4)

1. **Cómo se corre:** `turno.sh motor3/banco3.js SCRIPT=banco/f2/malla.js H=… KA=3.5 P=0 TAU=3580 SS=… M3_VARIANTES=m3_distal_{150|200|250} GNA=… GK=<uno>`.
   - Tamaño de la zona: 20 compartimentos y 8,07 pF a 150 µm; 10 y 2,69 pF a 200 µm; 4 y 0,62 pF a 250 µm.
2. **La malla de g_Na se amplía en los extremos** (en la MISMA corrida por g_Kdr, así que no añade corridas):
   - **150 µm:** se añade g_Na 3;
   - **250 µm:** se añaden g_Na 100, 125 y 150, porque la zona es muy pequeña.
   - 200 µm queda como estaba ({4…80}).
   - Lo elige Seki, como siempre. Los rangos salen de las cuentas de montaje del ingeniero: las corridas de prueba de la 3C sin ruido las hizo él, no el banco, y ninguna puntúa.
3. **D2 (0 disparos antes del escalón) pasa a ser EXIGIDA para todos los modelos desde ahora,** también para los ya puntuados.
   - **Motivo:** el ingeniero vio que con zona de 150 µm y g_Na 30 la célula dispara antes del escalón, con el sello a −45,3. Eso no lo tiene la Full real.
   - Se comprueba en las semillas del final: el candidato queda fuera si dispara antes del escalón en más del 5 % de las semillas.
   - No cambia los puntuados hasta ahora: en la fase 1 y en el motor 3 de las rondas 3b y 3c no hay disparos antes del escalón en la tabla del banco. Si los hubiera, el banco lo dice.
4. **El resto de las adendas 9, 9a, 9b y 9c no cambia.** La distancia ya paga ln 3 en todos los modelos distales.

## 15. Adenda 10: ronda 5 sobre el mejor del motor 3 de la ronda 4 (23/11, ANTES de correrla y después de ver la ronda 4, declarado)

**Motivo** (PLAN §14.47). El mejor del motor 3 (zona distal a 200 µm, O'Dowd × Wang, g_Na 60, g_Kdr 30, g_r 3) acierta el primer disparo, el reposo y la meseta. Falla dos cosas:
- da 1 solo disparo (real 8);
- el disparo llega pequeño al soma (D14 ≈ 1,4 mV).

Dos cambios con base biológica, que se pueden combinar:
- **R (ruido):** el ruido sináptico de conductancias ACh + GABA en las ramas, en lugar de la corriente OU en el soma. Opción 2 del biólogo: el IPSP desinactiva el sodio de la meseta.
- **C (conducción):** sodio que conduce a lo largo de las neuritas primarias, para D14 (segunda variante del ingeniero).

**Base de todos los modelos de la ronda:** el mejor r4, con todos sus números. Los detalles de montaje los da el ingeniero y se congelan con su sha antes del cribado.

### 15.1 Qué se calibra y con qué

**R: ruido sináptico.**
- g_ACh(t) y g_GABA(t): fluctuaciones de media cero, procesos OU de conductancia en las ramas, con E_ACh = 0 mV y E_GABA = E_Cl de las ramas.
- **La media de la red queda «dentro»** (como en H10): ya está en el reposo y en la R medidos. Si la forma del motor no deja que la conductancia baje de cero y eso mueve la media, el banco da el desplazamiento del reposo y de la meseta.
- **E_Cl de las ramas: −74 mV** ⚪ (MN5, el cloruro natural lejos de la pipeta). Fijado ahora, sin elegir. Sensibilidad: el cloruro de la pipeta, solo como información.
- **Tres números calibrados:** σ_ACh, σ_GABA y una memoria τ común.
  - Datos: **D6** (sd en la meseta 1,71 y 1,87, las dos lecturas en la mezcla; autocorrelación a 19, 38 y 57 ms) y **D13** (sd antes del escalón 1,24).
  - **Cómo:** malla de σ_ACh × σ_GABA × τ ∈ {20, 40, 60, 80} ms. Gana la de menor χ² con el error de lectura de cada número (el del lector; ± 0,1 mV en las sd y ± 0,05 en las autocorrelaciones si no consta otro). La malla de σ la fija el ingeniero en su montaje.
  - **Por qué hacen falta los dos:** el cociente D13/D6 (0,71) es lo que fija σ_GABA/σ_ACh. ACh hace más ruido cuanto más abajo está el voltaje; GABA, cuanto más arriba.
- **D6 y D13 ya estaban gastadas** y no puntúan.
- **Cuenta:** sustituye al bloque de ruido de conductancia de la adenda 5c (σ, τ y E_n, 3 números) por otros 3. **0 netos.**

**C: sodio conductor en las primarias.**
- Para (con Shab y Shaker en la proporción de la zona) en las neuritas primarias, desde el final del tronco (≈ 66 µm) hasta la zona distal.
- **Densidad: la MISMA por pF que la zona,** fijada ahora. No se calibra con D14, que puntúa (sería comérsela).
- Como cambia el umbral, g_Na y g_Kdr se rehacen con la malla de Seki (mecánica, la misma LL): g_Na {30, 40, 50, 60, 70, 80, 100} × g_Kdr {0,1; 3; 10; 30}. Son 4 corridas, con los filtros de siempre (reposo ≤ −55, pasivo a 40/50/60 pA, D2 en el final).
- g_r se rehace con la curva inicial de Seki: 1 corrida de `curva.js`.

### 15.2 Modelos y gdl

| Modelo | Ruido | Primarias |
|---|---|---|
| r5-R | sináptico | sin sodio |
| r5-C | OU de conductancia (5c) | con sodio |
| r5-RC | sináptico | con sodio |

- **Penalización de la ronda: + ln 4 = 1,39 en los tres.** Es elegir 1 de las 4 combinaciones (ruido × conducción) mirando la ronda 4. Se suma a lo que ya paga el r4 (ln 2 + ln 3 = 1,79): **3,18 en total.**
- **E_Cl −74 fijado** y la densidad de las primarias igual a la de la zona: **0**.

### 15.3 Corridas (tandas de ≤ 8, motor 3)

| Parte | Detalle | Corridas |
|---|---|---|
| Calibración del ruido R | r5-R y r5-RC, una malla de ruido cada uno | 2 |
| Malla de Seki de C, y curva de g_r | 4 + 1 (la RC usa los g de C) | 5 |
| Cribado | 3 modelos × 3C a 50 pA con D6 1,71 | 3 |
| Final | los modelos que pasen los filtros (≤ 3) × 40/50/60 pA × 2 lecturas de D6 | ≤ 18 |
| Repetición | ≤ 3 × 50 pA × 2 lecturas de D6 | ≤ 6 |
| **Total** | | **≤ 34** |

El tope de la fase es 450 (§14.47).

### 15.4 Puntuación y entrega

- **La misma de siempre:** v3 + adendas 3, 4, 4b, 5b, 5c y 6, con las exigidas de reposo ≤ −55 mV y D2 (≤ 5 % de semillas con disparo antes del escalón).
- **Comparación** con todo lo ya puntuado (la fase 1, el mejor r4 y los demás).
- **Entrega:** criterio del §14.33. Se dan también la validación por bloques y la lista de ⚪, con **E_Cl de las ramas −74 ⚪** y la posición de la zona distal ⚪ en primer plano.

### 15.5 Predicciones escritas antes

- Con R, más disparos tardíos, de rebote tras los IPSP; D9 y D10 deberían subir.
- Con C, D14 debería subir de ≈ 1,4 mV hacia la decena de mV, pero quizá adelante el primer disparo (D7).

### 15.6 Adenda 10a (revisión 60; antes de calibrar el ruido de la ronda 5)

1. **Densidad de las primarias = la de la zona:** es una forma FIJADA ANTES, sin ajustar con ninguna diana, y la decisión «con o sin conducción» ya paga dentro del ln 4. Pero es **un valor sin dato elegido de un continuo ⚪**, no un «0 gdl» neutro: va a la lista de ⚪.
   - Si gana un modelo con C, se corre **una 3C informativa con la densidad × 0,5** (50 pA, D6 1,71; 1 corrida; no puntúa) para ver cuánto depende D14 de ella.
2. **E_Cl de las ramas −74 mV:** fijado; la sensibilidad con el cloruro de la pipeta es solo informativa. Si puntuara, pagaría ln 2. Va a la lista de ⚪.
3. **Condiciones de montaje** (para el ingeniero y el banco):
   - **(a)** cómo se tratan las conductancias negativas (recortar, reflejar o permitirlas) se escribe en el montaje, con el desplazamiento de la media que resulte;
   - **(b)** la malla de σ_ACh × σ_GABA se congela con su sha ANTES de calibrar;
   - **(c)** R1 sigue ciega: la calibración usa solo D6 y D13, y nadie mira R1 para elegir nada.

### 15.7 Adenda 10b: el montaje de la ronda 5 frente a la regla (ingeniero, `informes/ingenieria-ronda5.md`; antes del cribado)

**Sha del montaje:** full3.js 4a8a1215…, ruido3.js 8c295b9d… (congela la malla), parametros-full3.json a88df9f8…, banco3.js 3f4daeca…, sinapsis-tipo-7178.json 9464f4e2….

1. **La malla de R está parametrizada de otra forma, pero es equivalente:**
   - σ total (escalada para dar EXACTA la sd de D6), dirección θ (σ_ACh = σ·cos θ, σ_GABA = σ·sin θ) en {0; 22,5; 45; 67,5; 90}° y τ en {20, 40, 60, 80} ms;
   - siguen siendo 3 números calibrados con D6 y D13;
   - χ² con las autocorrelaciones de D6 (error 0,05) y la sd de D13 (0,12 mV);
   - lo acepto tal cual: está congelado en el montaje antes de calibrar, que es lo que pedía la revisión 60.
   - **Las dos lecturas de D6** (1,71 y 1,87) se calibran por separado y entran las dos en la mezcla, como hasta ahora.
2. **Bordes:** en la prueba del montaje la mejor cae en θ = 90° (solo GABA) y τ = 20 ms, las dos en el borde de la malla.
   - θ = 90° es un límite natural, no se puede ir más allá de «solo GABA».
   - τ = 20 ms sí es un borde ampliable.
   - **Por la revisión 60, se informa y NO se amplía** (ampliarlo sería otra ronda).
   - Consta en la lista ⚪: «el ruido que calibra es de GABA puro, sin fluctuación de ACh».
3. **Conductancias con signo** (sin recortar; la media no se mueve): aceptado.
   - **Aviso físico:** el total es físico (2,40 < 3,49 nS), pero en el compartimento peor la fluctuación es 4,4 veces su conductancia media local. Ahí la conductancia total se hace negativa, lo cual no es físico.
   - No lo convierto en exclusión, porque lo he visto en la prueba y sería decidir mirando. **Lo decide el revisor** (su condición 1). Mientras tanto, R compite marcado «no físico en local ⚪» en primer plano.
4. **C:** pasivo imposible en 7 de 8 puntos. Solo es posible la densidad × 0,5 con g_Na 30, y solo a 50 pA.
   - Ese punto **no puede ser candidato**: la densidad × 0,5 es la corrida informativa de la 10a, y elegirla ahora sería ajustarla mirando.
   - El filtro de pasivo posible a 40, 50 y 60 pA sigue en pie. Si ningún punto de C lo pasa, r5-C y r5-RC quedan fuera «sin candidatos», y se dice.

## 16. Adenda 11: ronda 6, la ÚLTIMA (23/11, ANTES de correrla y después de la junta, en la que el ingeniero hizo 2 pruebas cortas: declarado)

**Motivo** (PLAN §14.49; `informes/ingenieria-junta-final.md`). El r4 da 1 disparo porque la zona distal se bloquea por despolarización (h ≈ 0,06 a −23 mV) por falta de potasio que no se inactiva. Además:
- en la ronda 4, la malla de g_Kdr terminaba en 30 nS/pF y el mejor punto cayó en ese BORDE;
- la única zona de disparo publicada en mosca (Gunay 2015) lleva ≈ 390 nS/pF de Shab.

**Base:** el r4, con zona distal a 200 µm, O'Dowd × Wang, k_a 3,5, τ 3580, P 0, A 3 y la base de ruido de la ronda 4.

### 16.1 Malla, filtros y final

- **Malla de Seki** (mecánica, la misma LL de la etapa 0 con el suelo de −4,1; mismo desempate del §14.44: umbral más cercano a −36, y si persiste, menor g_Na):
  - g_Kdr ∈ {60, 90, 150, 250} nS/pF en la zona;
  - g_Na ∈ {40, 50, 60, 70, 80, 100, 125, 150} nS/pF (más Shab pide más sodio para el mismo umbral);
  - una corrida por g_Kdr: **4 corridas**. El corte tras 2 imposibles seguidos se mantiene.
  - g_r se queda en 3 (el del r4). A no depende de g_Kdr en Seki inicial, y rehacerla costaría una curva por punto. **Declarado.**
- **Filtros** (exigidas): reposo libre estable ≤ −55 mV, pasivo de la 3C posible a 40, 50 y 60 pA, y D2 (≤ 5 % de semillas con disparo antes del escalón).
- **Final:** los 2 mejores que pasan los filtros:

  | Parte | Corridas |
  |---|---|
  | Mezcla: 2 × 40/50/60 pA × 2 lecturas de D6 | 12 |
  | Repetición: 2 × 50 pA × 2 lecturas de D6 | 4 |

- **Total de la ronda: 20 corridas**, en tandas de ≤ 8. Tope de la fase: 450.
- **La misma puntuación** (v3 + adendas 3, 4, 4b, 5b, 5c y 6, con las exigidas de reposo y D2), comparando con todo lo ya puntuado. **Entrega:** criterio del §14.33.

### 16.2 Grados de libertad (propuesta)

- **g_Kdr ya está contado** en la base (1, nominal), y aquí lo elige Seki: ampliar su malla no añade libertad frente a la 3C. Es el mismo argumento que el revisor aceptó para la segunda ampliación de g_Na (revisión 53). **0.**
- **Pero abrir la ronda 6 se decidió viendo la 3C:** el r4 da 1 disparo, y las 2 pruebas cortas del ingeniero en la 3C dieron 2–7 disparos. Es una bifurcación binaria tomada mirando la 3C: **+ ln 2 = 0,69.**
- El dato de Gunay (≈ 390 nS/pF) justifica el rango, pero **no quita la penalización**: la decisión de mirar ahí salió de la 3C.
- Total de los modelos de la ronda 6: lo del r4 (16,42) + 0,69 = **17,11.**

### 16.3 Criterio de cierre (escrito ahora)

- **La ronda 6 es la última de la fase,** pase lo que pase.
- **Medida:** en cada finalista de la ronda 6, sobre todas sus semillas del final (mezcla y repetición, 240), la fracción **F** de semillas con **al menos 1 disparo después de 0,5 s** del escalón (hasta el final del escalón).
- **Si F < 0,5 en los dos finalistas** (o no hay finalistas): la búsqueda **se cierra** con la entrega honesta. El motor 3 no reproduce el tren de disparos con los datos disponibles, y se entrega el ganador de la regla como «mejor hasta ahora» (§14.33), con la lista de lo que acierta y lo que no.
- **Si F ≥ 0,5 en algún finalista:** se puntúa como siempre y se entrega el ganador de la regla con su lista. **No se abre ninguna ronda más:** solo quedan la prueba en red (X4) y el examen sellado, los dos solo informativos (§14.49).
- F se da con su intervalo (binomial, 95 %). Si el intervalo cruza 0,5, se dice «indeciso» y cuenta como F < 0,5, que es lo conservador.

### 16.4 Adenda 11a (revisión 62; antes de puntuar el final de la ronda 6)

- **g_r se recalibra** con la curva inicial de Seki (`curva.js`, AS = 1, 2, 3, 4) en los 2 finalistas, ANTES de su 3C. Se retira el «g_r se queda en 3» del §16.1: un Shab 2–8 veces mayor cambia la f-I, y la regla dice que g_r se rehace siempre (adenda 4b).
- **+ 2 corridas:** la ronda 6 queda en **22**.
- **Mínimo, si no diera tiempo:** se informa del χ² de la curva inicial con g_r 3 frente al del r4, y g_r 3 se marca «no recalibrada» en la entrega.
- El + ln 2 de la ronda queda confirmado (revisión 62).
