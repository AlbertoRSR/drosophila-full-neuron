# A3 · ¿Por qué la ráfaga de la Full en la red se acaba antes de 0,3 s? (ingeniero, 27/11/2026; PLAN-2 §P2-57)

*Faltan las 2 corridas con olor de 2 s (en cola: PC desconectado). La forma de S2A ya está leída (lector, `figuras/bmS2A_forma.md`). Siglas: X4 = prueba en red (todos los glomérulos a su espontánea + 62 Hz); ORN = receptores; LN = interneuronas locales.*

## 1. La entrada de la red, vista por una Full pasiva (R 200 MΩ, τ 29 ms, sin disparo; olor de 1 s; `t1red_pas200_*`, 2 semillas)

| Momento desde el arranque del olor | 7178: V sobre el reposo (media de 50 ms) | Corriente sináptica sobre el reposo |
|---|---|---|
| Pico (14–16 ms) | +20,7 / +23,4 mV | — |
| 0,05 s | — | +87 / +91 pA |
| 0,1 s | +10,1 / +10,3 | +77 / +78 |
| 0,3 s | +3,4 / +7,4 | +19 / +70 |
| 0,55 s | +6,6 / +1,7 | +45 / +7 |
| 0,9 s | +1,2 / +8,2 | +3 / +74 |

**Poblaciones:**
- ORN a 73 Hz, planos de 0,05 a 0,9 s: en X4 los receptores no se adaptan.
- LN sin Full: 34 Hz a 0,05 s; luego 5–28 Hz, a golpes.
- PN: 24 → 20 Hz.

**Lectura provisional:**
- La entrada cae a la mitad en ≈ 0,1 s y después va a golpes, con media de +3…+8 mV.
- Con los ORN planos, la caída la ponen el cansancio receptor→LN (f 0,75, τ 1,6 s; Nagel y Wilson 2016 🟢) y la dinámica de las LN (las LN excitadoras ponen casi todo el ruido; ver P2-50).
- La Full real en S2A se queda en una meseta de −45/−50 mV (≈ +10…+15 sobre −60) durante el olor, sin disparos tras la ráfaga (`lecturas/registros-full.md` §0.3, lectura cualitativa).
- **Si se confirma con la lectura de S2A:** la entrada del modelo se sostiene peor que la real. El fallo de A3 (la ráfaga se apaga antes de 0,3 s) sería sobre todo de la entrada, sea de la red (cansancio receptor→LN, LN) o del estímulo X4, que no es la 2-heptanona de S6E.

## 2. La Full real (S2A, lector: `figuras/bmS2A_forma.md`, `figuras/bmS2A.json`; 2 Full × 2 pulsos de 2 s; voltaje sin disparos, mediana de 40 ms; tiempo desde el arranque)

| Tramo | S2A (sobre el reposo de −60,2 / −62,6 mV) | Full pasiva R 200 en la red (olor de 1 s) |
|---|---|---|
| 0,05–0,2 s | +15…+25 (± 4–5; los disparos tapan la meseta) | +21/+23 de pico a 15 ms; +10 a 0,1 s |
| 0,55 s | ≈ +15…+17 | +1,7 / +6,6 |
| 1 s | +11…+17 | +1,2 / +8,2 (a 0,9 s) |
| 1,5 / 2 s | +12…+14 / +10,5…+13,6 | (con olor de 2 s, en cola) |
| media 0,3–2 s | **+13,7 / +14,3 / +15,0 / +15,8 (± 1,5)** | **+3…+7** |
| tras el olor | 2–5 mV por debajo del reposo (mínimo −65/−67) | — |

- La Fig. 2D no dice en qué ventana mide. Su +14 (10⁻²) encaja con la media 0,3–2 s de S2A.
- **La meseta real se sostiene 0,3–2 s a +14…+16 mV** y baja solo 2,4–4,4 mV/s. **La del modelo queda ≥ 5 mV por debajo en todo el tramo**: más de 3 veces el error de lectura (n = 2).
- Aviso del lector para A3: el cociente de S6F es el máximo de los últimos 250 ms del olor dividido entre el máximo de los primeros 350 ms, no la media de 1,3–2 s (`figuras/bmS6E_tolerancias.md` §7). Se lo paso al matemático.

## 3. Diagnóstico

- **La entrada de la red se sostiene peor que la real.** En el modelo cae a la mitad en ≈ 0,1 s y a +3…+7 después; en la Full real se queda a +14…+16 hasta los 2 s.
- **Por eso la ráfaga del modelo se apaga antes de 0,3 s.** Una neurona con la meseta real seguiría a −45/−48 mV, cerca de su umbral, durante cientos de ms. A3 (≈ 12 Hz a 0,3 s, ≈ 4 a 0,55 s) pide justamente eso: una cola de disparos sobre una meseta alta que se apaga poco a poco.
- **A3 es, sobre todo, de la entrada:** de la red (el cansancio receptor→LN 🟢, Nagel y Wilson 2016, se come la parte sostenida) o del estímulo (X4 no es la 2-heptanona de S6E). Con los datos de hoy no se pueden separar.
- **Supuesto ⚪:** comparo la Full real (activa) con una Full PASIVA del modelo. Parte de la meseta real podría ser de la propia neurona (una corriente de entrada persistente) y no de la entrada. Que la meseta real baje solo unos mV por segundo sin disparos encaja con las dos cosas.
- **Coherente con la familia de red (§1 de `ingenieria-familia-red.md`):** con el receptor→LN × 1,9 la meseta no subía (+8,2), porque el cansancio se la come. Escalar no lo arregla; haría falta menos cansancio receptor→LN con olor sostenido, o un estímulo más parecido.

## 4. Pendiente


- Full pasiva R 200 con olor de 2 s: media a 0,3 / 0,55 / 1 / 1,5 / 2 s.
- V6 central con LN exc → Full × 0,24 (calibración de D13, PLAN-2 §C) con olor de 2 s: A1–A3 en las mismas condiciones.
- Lectura de S2A y 2D con su error (lector).

## 5. ¿El cansancio receptor→LN del modelo coincide con el dato? (P2-61)

- **Dato 🟢 (Nagel y Wilson 2016, J Neurosci 36:4325, Fig. 6A–B y métodos):**
  - EPSC de LN (media de 9 células) con estimulación eléctrica del nervio antenal (axones de ORN cortados) a 10 Hz;
  - ajuste a un modelo de un depósito: la amplitud × f tras cada disparo y recuperación con τ;
  - **f 0,75 y τ 1 566 ms para LN** (0,78 y 893 ms para PN).
  - Texto: «EPSCs measured in LNs showed more pronounced depression than those measured in PNs did… may provide an explanation for why LN odor responses are more transient».
- **Modelo:** `cansancioLN = { f: 0.75, tau: 1566 }` (`integrar.js` y `motor2/flybrain-real.js`). **Es el dato, sin cambios.**
- **Lo que hace el modelo con eso** (estado estable de un depósito; x = fuerza relativa a la sinapsis descansada):
  - con la espontánea de ≈ 10,7 Hz, x ≈ 0,20;
  - con el olor X4 (≈ 73 Hz), x ≈ 0,034;
  - la corriente media receptor→LN (tasa × x) solo sube ≈ +19 % del reposo al olor sostenido. Con eso no puede haber meseta.
- **Límite del dato:** se midió a 10 Hz, desde una sinapsis descansada (nervio cortado). **A 73 Hz no hay medida**: el 3,4 % sale de extrapolar el modelo de un depósito. En receptor→PN, el propio motor reconoce que este tipo de modelo se aparta de la sinapsis real a ≥ 20 Hz (`flybrain-real.js`, cabecera del cansancio). Para receptor→LN no hay dato a esas tasas ⚪.
- **Conclusión:** donde hay dato, el modelo NO cansa más que el dato. «Corregirlo con el dato» no es posible. Lo que sí se puede hacer es una **calibración declarada** del cansancio a tasa alta con la meseta de S2A (+14…+16 mV en 0,3–2 s; no es exigencia A1–A4 ni R1–R6), conservando el ajuste a 10 Hz: por ejemplo, un segundo depósito de reposición rápida, como en receptor→PN. Sería un cambio de red (afecta a todas las LN) y pide A4 completo. Lo dejo propuesto, sin correr, a la espera del director.

## 6. Suelo del cansancio receptor→LN (P2-62; calibrado con la meseta de S2A, §C) y V6 con olor de 2 s

**Full pasiva R 200, olor de 2 s:**

| Suelo | Reposo (mV) | Pico | Meseta 0,3–2 s | PN uni media / > 19 Hz | LN sin Full reposo / olor |
|---|---|---|---|---|---|
| 0 | −53,1 | +20,7 | **+4,1** | 3,70 / 14 | 7,79 / 20,5 |
| 0,05 | −52,6 | +21,5 | **+6,1** | 3,54 / 12 | 7,55 / 21,5 |
| 0,10 | −52,5 | +24,7 | **+8,4** | 3,40 / 12 | 6,88 / 22,1 |

- S2A da +13,7…+15,8 (± 1,5).
- **Decisión:** suelo **0,10**, que es el BORDE del margen declarado (el nivel estable a 10 Hz pasa de 0,21 a 0,29; el tope era ≈ 0,30).
  - Cierra la mitad del hueco hasta S2A (+4,1 → +8,4) y mejora algo A4 (PN uni 3,40, más cerca del dato 3,4; > 19 Hz 12; LN 6,88).
  - Frase: «no ha salido la meseta de S2A con el suelo dentro de su margen; con el borde (0,10) llega a +8,4».
  - El resto del hueco no se puede cerrar con el cansancio sin salirse del dato de Nagel a 10 Hz. Queda para la neurona (una corriente de entrada persistente, V3/V6) o para el estímulo.
- **Comprobación pendiente:** la curva de Nagel 2016 Fig. 6B (amplitud frente al nº de estímulo, ± SEM) con el modelo + suelo 0,10. Si se sale del error, el suelo baja.

**V6 central en la red con LN exc → Full × 0,24, sin suelo, olor de 2 s** (`t1red_v6cK024o2`):
- reposo 0 Hz en las 4 LN2F_b (A1 ✔); desviación del soma en reposo 0,71 mV (D13 1,21: el factor 0,24 se queda corto);
- desde el arranque (36 ms): pico de la media 124 Hz; 97 Hz a 0,3 s; 0 a 0,55 s; 0 sostenido (S6E: ≈ 12 / ≈ 4 / 0–1);
- 3 de las 4 disparan hasta 0,42–0,46 s (54–59 disparos) y una no dispara.
- **La ráfaga es demasiado fuerte y larga y se corta en seco: eso es de la neurona,** porque con esta entrada (sin suelo) la meseta pasiva es +4.

**En marcha** (2 de las 7 que quedan):
- V6 con suelo 0,10 y × 0,4 (D13), olor de 2 s;
- batería A4 completa (RTAPL) con V6, suelo 0,10 y K_LNEXC_FULL 0,4.

## 7. Cansancio compatible con Nagel 6B (suelo 0,10 + f 0,74 + τ 3 150 ms) y V6 × 0,4 (olor de 2 s)

| Corrida | Reposo 7178 (mV ± desviación) | Meseta 0,3–2 s | 0,3 / 0,55 / 1 / 1,5 / 1,9 s | A4 (PN uni / casi mudas / > 19 Hz; LN) |
|---|---|---|---|---|
| Pasiva, sin suelo | −53,1 ± 5,36 | +4,1 | +3,4 / +6,6 / +2,2 / +7,9 / +5,6 | 3,70 / 204 / 14; 7,79 |
| Pasiva, suelo viejo (fuera de 6B) | −52,5 ± 4,95 | +8,4 | +7,5 / +6,9 / +7,0 / +6,1 / +9,3 | 3,40 / 204 / 12; 6,88 |
| **Pasiva, cansancio compatible** | −53,3 ± 5,24 | **+7,4** | +10,9 / +8,2 / +10,6 / +5,4 / +6,1 | 3,85 / 201 / 16; 7,55 |

S2A da +13,7…+15,8.

| V6 en la red | Reposo LN2F_b | Desviación del soma | Pico (media) | 0,3 / 0,55 s | Sostenido | Fin de las ráfagas |
|---|---|---|---|---|---|---|
| × 0,24, sin suelo | 0 | 0,71 | 124 | 97 / 0 | 0 | 0,42–0,46 s (una callada) |
| × 0,4 + suelo viejo | 0 | 0,90 | 175 | 147 / 68 | 0 | 0,69–1,0 s |
| **× 0,4 + cansancio compatible** | 0 | **0,96** | 167 | 148 / 61 | 0 | 0,56–0,88 s |

D13 = 1,21; S6E desde el arranque: pico ≈ 84, ≈ 12 a 0,3 s y ≈ 4 a 0,55 s.

**Conclusiones (MISION §3.6):**
1. **«No ha salido la meseta de S2A con el cansancio receptor→LN compatible con Nagel 2016 6B»** (+7,4 frente a +14…+16). Ni el suelo viejo (fuera del dato) pasa de +8,4. **El cambio del cansancio NO se adopta** ni va a `propuesta-red.md`. El hueco de la meseta queda para la neurona (corriente persistente) o para el estímulo.
2. **LN excitadoras → Full × 0,4 (calibrado con D13)** deja la desviación de reposo en 0,90–0,96 mV, cerca del dato 1,21, y la Full callada en reposo (A1 ✔ en las 4). Solo toca las sinapsis que llegan a las LN2F_b. **Es el único candidato a cambio de red con dato.** Falta A4 completo SOLO con ese cambio (la A4 en marcha lleva también el cansancio; si sale igual que hoy, vale para los dos).
3. **A2 y A3 son de la neurona:** con la entrada limpia, V6 da picos de 167–175 Hz (A2 pide 82–100) y ráfagas de 0,5–1 s que se cortan en seco (A3 pide ≈ 12 Hz a 0,3 s y ≈ 4 a 0,55 s). Es lo que buscan la criba de V6 y V3 (menos sodio disponible, más g_Kdr).

## 8. V9-A en la red (base: finalista de V6 v6t_R200_na60_k150; olor de 2 s; 1 semilla; corregido el v6.js)

| K | Red | Reposo LN2F_b | Pico de la media | Pico por célula | Fin de las ráfagas | 0,3 / 0,55 s | Altura en el soma (7178) |
|---|---|---|---|---|---|---|---|
| 20 (τ 400) | de hoy | 0 | 25 | 51 / 0 / 50 / 0 | 73–79 ms | 0 / 0 | ≈ 30 mV |
| 35 (τ 230) | de hoy | 0 | 76 | 74 / 112 / 122 / 0 | 67–80 ms | 0 / 0 | ≈ 36 mV |
| 100 (τ 230) | de hoy | 0 | 87 | 0 / 172 / 175 / 0 | 89–94 ms | 0 / 0 | — |
| 20 / 35 / 100 | × 0,4 | 0 | 0 | 0 / 0 / 0 / 0 | — | — | — |

- Sin la pieza A, el finalista en la red daba un pico de 121 (97 / 203 / 190 / 0) y ráfagas de ≈ 120 ms (corrida con la copia vieja de v6.js; la tabla es la misma, según el técnico).
- La altura se ha medido con el soma muestreado cada 1 ms.

**Lectura:**
- **A1 se cumple** en todas.
- **La pieza A baja y concentra el pico:** con K 35, 3 de 4 células quedan en 74–122 Hz (lo que se busca). Pero sigue habiendo una célula callada, la ráfaga se acorta a < 0,1 s y **A3 falla por el otro lado** (0 Hz a 0,3 s; S6E ≈ 12).
- **Los disparos de la ráfaga no se encogen** (≈ 30–36 mV frente a los 10–20 de S2A). La calibración de K con S2A no sale con ninguna K del margen.
- **Con la red × 0,4 (Full callada en reposo con ruido real) no hay respuesta al olor:** el × 0,4 quita también ≈ 1/3 de la entrada de olor.
- **Criterio de P2-70:** «pico < 82 Hz con u ≥ 1 %» se cumple con K 20 y 35 (y K 100 es todo o nada). **«No ha salido V9-A sobre la base del finalista de V6 en la red».**
- La base responde solo al transitorio de los primeros 100 ms. Con la entrada de la red de hoy (sin meseta, §6–§7), ninguna pieza de la neurona puede sostener la cola de A3.

## 9. Familia «meseta»: sinapsis de 1–4 hacia las LN2F_b (SIN_CORTE_FULL; P2-74)

| Corrida (olor de 2 s, 1 semilla) | Reposo 7178 | Pico | Meseta 0,3–2 s | 0,3 / 0,55 / 1 / 1,5 / 1,9 s |
|---|---|---|---|---|
| Full pasiva R 200, sin la opción | −53,1 | +20,7 | +4,1 | +3,4 / +6,6 / +2,2 / +7,9 / +5,6 |
| Full pasiva R 200, **con la opción** | −51,0 | +23,5 | **+4,4** | +4,6 / +6,8 / +2,7 / +7,8 / +5,7 |

- **(1) «No ha salido la meseta de S2A con las sinapsis de 1–4 añadidas»:** +4,4 frente a +14…+16. Por debajo del +7 que pedía el director: no se lanza el A4. La opción sube el reposo 2,1 mV.

| V9-A K 70 τ 230 en la red de hoy | Reposo LN2F_b | Pico por célula | Pico de la media | 0,3 s |
|---|---|---|---|---|
| sin la opción | 0 / 0 / 0 / 0 | 72 / 157 / 160 / 0 | 96 | 0 |
| **con la opción** | 0 / 0 / 0 / 0 | 147 / 115 / 108 / 153 | 130 | 0 |

- **(2) Con la opción responden las 4 células:** desaparece el «todo o nada» de P2-72. Pero el pico sube por encima de 82–100 y A3 sigue a 0 a 0,3 s.
- A4 (PN uni, LN) no cambia en la corrida pasiva, porque la opción solo toca las sinapsis que llegan a las Full.

## 10. V9-A K 70 τ 230: 20 semillas en la red de hoy y Salman (C)

**Red de hoy** (FULL_TIPOS=b, olor de 2 s, semillas 1–20; `t1red_v9a_K70_red20_s*`)
- **A1:** las 80 células (20 semillas × 4) a 0 Hz en reposo. ✔
- **A2, media de las 4 por semilla:** media 84,8 Hz, mediana 91 (las dos dentro de 82–100). Por semilla va de 0 a 141, y solo 5 de 20 caen en 82–100.
- **A2 por célula (P2-72):**
  - 27 de 80 callan;
  - 44 pasan de 100 Hz;
  - 4 quedan en 82–100 y 5 en 1–82.

  Es la **misma bimodalidad** que el finalista de V6 sin freno (27 calladas y 45 > 100).
- **A3:** las 19 semillas que responden dan 0 Hz a 0,3 y a 0,55 s; cociente S6F 0. La ráfaga acaba antes de 0,1 s. ✗
- **A4, de paso:** PN uni 3,68 Hz; > 19 Hz 13,9 de 230; LN sin Full 7,41.

**C, Salman** (`puntuacion_salman.py`; 10 semillas × 10 barridos; filtro de 1 kHz; mantenimiento −60 y 0 pA)

| Medida | −60 pA | 0 pA | Banda de las 7 Full |
|---|---|---|---|
| τ | 32,7 ms ✓ | 24,0 ms ✓ | 10,5–66 (por construcción) |
| R de entrada | 193 MΩ ✗ | 197 MΩ ✗ | 34–116 (por construcción; P2-38) |
| F–I a 100 / 150 / 200 / 250 / 300 / 350 pA | 0 / 15,6 / 22,3 / 23,4 / 23,1 / 18,4 ✗ | 13,2 / 17,8 / 16,6 / 13,1 / 8,1 / 3,9 ✗ | 0–2 / 0–4 / … |
| Umbral | −22,1 mV ✓ | −21,7 ✓ | −29,8…−14,7 |
| Altura pico − umbral (media) | 15,2 ✓ | 14,4 ✓ | 13,4–40,1 |
| Adaptación a +350 pA | ✓ | ✓ | — |

**Comprobación sin calibrar** (Salman: la altura baja 9–20 mV con el pico casi fijo y el umbral que sube):

| | −60 pA | 0 pA |
|---|---|---|
| Altura (pico − umbral): 1.er disparo → media | 47,5 → 15,2 mV (−32) | 28,2 → 14,4 mV (−14) |
| Umbral: 1.er disparo → media | −28,9 → −22,1 (+7) | −22,2 → −21,7 (+0,5) |
| Pico: 1.er disparo → media | +18,6 → −8,4 (−27) | +6,0 → −9,4 (−15) |

- **Altura:** baja ✔.
- **Pico:** NO queda fijo ✗.
- **Umbral:** sube algo con −60 pA, pero la mayor parte de la caída de la altura viene del pico.

El mecanismo no es del todo el de Salman: la inactivación por uso de Para encoge el disparo entero, no solo lo empuja hacia arriba.

**Frente al finalista de V6 sin freno** (98,6 Hz de media, bimodal, C fuera por la F–I con 22–33):
- **A:** empate. A1 ✔ en los dos; A2 por la media dentro en los dos y con la misma bimodalidad por célula; A3 ✗ en los dos.
- **B:** gana V9-A K 70 (6/6 en la 3C con 15 disparos).
- **C:** fuera en los dos. La F–I de V9-A está más cerca (13–23 frente a 22–33 a 150–300 pA; banda 0–4).
- **Por el orden A > B > C, V9-A K 70 queda por delante del finalista de V6.** Pero no arregla ni la bimodalidad (A2 por célula) ni A3. Los dos fallos dependen de la entrada de la red (§6–§9).

## 11. Meseta (e): ¿se come la inhibición LN→Full la meseta? Amperímetro de la 7178 (Full pasiva R 200, olor de 2 s; `t1red_pas200o2amp`)

| Ventana | ORN (por resta) | PN | LN exc | Excitación medida | Inhibición | Neta | V de la 7178 |
|---|---|---|---|---|---|---|---|
| Reposo (0,5–2 s) | 47,1 | 3,2 | 34,2 | 84,5 | −20,9 | 63,6 | −53,1 |
| Olor 0–0,5 s | 81,4 | 19,1 | 61,9 | 162,4 | −39,1 | 123,3 | −45,3 |
| Olor 0,5–1 s | 50,2 | 17,1 | 44,7 | 112,1 | −25,8 | 86,3 | −49,5 |
| **Olor 0,3–2 s** | 77,2 | 10,0 | 31,7 | 118,9 | −29,1 | 89,8 | −49,3 |
| **Extra en 0,3–2 s** | **+30,1** | **+6,8** | **−2,5** | **+34,4** | **−8,2** | **+26,2** | **+3,8 mV** |

Corrientes en pA. La parte de los ORN sale por resta (excitación medida − PN − LN exc), porque su estimación directa usa el cansancio de PN.

- **(e) cae:** la inhibición extra sostenida es solo −8,2 pA (criterio < 10). El hueco hasta la meseta de S2A (+14…+16 mV, ≈ +70 pA con R 200) es de **excitación**: falta ≈ +45 pA.
- El biólogo acertó la excitación (≥ +30) y falló la inhibición (≤ −20). Yo acerté la inhibición (−3…−8) y me quedé algo corto en la excitación.
- **Siguiente (a):** el cansancio ORN→LN con los parámetros de PN (f 0,78, τ 893 ms, Nagel 2016). Como prueba barata se cambia para todas las LN (el motor lleva un solo cansancio ORN→LN). Lanzada: `t1red_pas200o2cansPN`.

## 12. Meseta (a): cansancio ORN→LN con los parámetros de PN (f 0,78, τ 893 ms; todas las LN), Full pasiva R 200, olor de 2 s (`t1red_pas200o2cansPN`)

| | Hoy (f 0,75, τ 1 566) | Cansancio de PN |
|---|---|---|
| Reposo de la 7178 | −53,1 mV | −51,5 mV |
| Pico | +20,7 | +23,7 |
| Meseta 0,3–2 s | +4,1 | **+6,6** |
| A 0,3 / 1 / 1,9 s | +3,4 / +2,2 / +5,6 | +6,4 / +8,7 / +9,4 |
| Extra en 0,3–2 s: excitación / inhibición (ORN) | +34 / −8 (+30) | +63 / −15 (+55) |
| PN (todas), reposo / olor | 1,53 / 21,2 | 1,13 / 20,6 |
| LN sin Full, reposo / olor | 7,79 / 20,5 | 7,82 / 22,0 |
| PN uni: media / > 19 Hz / casi mudas (de 271) | 3,70 / 14 / 204 | 2,76 / 10 / 213 |

- **(a) cae:** +6,6 mV, por debajo de +10 (S2A, +14…+16). Mi predicción acertó en la meseta (+5…+8) y se pasó en el reposo (predije +3…+5 mV; sube +1,6).
- **La forma no es la real:** la meseta del modelo CRECE con el olor (+9,4 a 1,9 s), mientras la de S2A baja despacio (2,4–4,4 mV/s).
- **Efecto en la red:**
  - las LN en reposo, igual;
  - las PN uni bajan (3,70 → 2,76) y se alejan del dato (≈ 3,4);
  - más PN casi mudas (204 → 213), más lejos de «la mitad»;
  - menos PN por encima de 19 Hz (14 → 10).

  Se cambió el cansancio para todas las LN, y por eso se mueve la red. Un cambio solo en la sinapsis ORN→Full necesitaría una opción nueva en el motor.
- **Estado de la familia «meseta» (5 de 10):**
  - las sinapsis de 1–4 (H1) dan +4,4;
  - (e), la inhibición, cae;
  - (a), el cansancio de PN, da +6,6.

  Ninguna llega a +10. El hueco (≈ 7–9 mV, ≈ 35–45 pA) sigue sin pieza con dato. Lo que queda (biólogo §6, «otras»): acoplamiento eléctrico Full–PN (sin dato) y moduladores (sin dato).

## 13. V9-B (SK en la zona) sobre el finalista de V6: corrida y cierre (P2-77; para levantar el bloqueo de la revisión de cierre de la tanda 2)

**Montaje:** SK solo en la zona, 1 y 3 nS (0,1 y 0,3 nS/pF × 10 pF), τ del calcio 400 ms, K 5 disparos, n 4. Los .abf de Salman ya la señalaban en contra (investigador: el valle no se hace más hondo y no queda poso).

| | 3C (I_ΔV, 3 s, 3 semillas) | Red de hoy, por célula (pico Hz, olor de 2 s) | Pico de la media | A1 | A3 (0,3 s) |
|---|---|---|---|---|---|
| SK 1 nS | 5/6: 17 disparos (R4 ✗), D 2,633 | 94 / 141 / 143 / 0 | 93 | ✔ | 0 |
| SK 3 nS | **6/6: 8 disparos**, D 2,509 | 59 / 90 / 90 / 0 | **56 (A2 ✗)** | ✔ | 0 |
| SK 2 nS (P2-84) | **6/6: 12 disparos**, D 2,563 | 0 / 103 / 118 / 0 (la 7178 se calla con olor) | **55 (A2 ✗)** | ✔ | 0 |
| V9-A K 70 (comparación) | 6/6: 15 disparos (con 20 semillas, 5/6 y 17,5: P2-82) | 72 / 157 / 160 / 0 | 96 | ✔ | 0 |

- **Predicción:** se cumple (1 nS cambia poco y 3 nS frena más; en la red, pico de 60–100, A3 a 0). La tumba no salta.
- **Frase (MISION §3.6):** «no ha salido V9-B con SK en la zona (1 y 3 nS, τ 400 ms, K 5, n 4) sobre el finalista de V6».
  - Con 3 nS la 3C sale con los 8 disparos de la real (la mejor D de la 3C hasta hoy), pero en la red el pico de la media baja a 56 Hz (A2 pide 82–100).
  - Con 1 nS la red da 93 Hz, pero la 3C pierde R4 (17 disparos).
  - Ningún valor da a la vez 6/6 en la 3C y A2 en la red; A3 queda a 0 en los dos.
  - Además, el mecanismo choca con los .abf de Salman: SK haría más hondo el valle tras los disparos y dejaría poso, y en las Full no se ve.
- **Límites:** 1 semilla en la red y 2 valores de g. Es «no ha salido», no «no puede salir».
- **Gasto:** 4 corridas; V9 cerrada en 54 de 54.
- **SK 2 nS (P2-84, 2 corridas más; V9 56 de 56):** predicción (pizarra `n-20261128-2337`): 3C 6/6 con 11–14 disparos ✔ (12); red, pico de la media 70–85 ✗ (55, con 1 semilla; la 7178 no dispara con olor). La tumba (6/6 y 82–100 a la vez) no salta. Con 3 valores (1, 2 y 3 nS) sigue igual: «no ha salido V9-B». No pasa a candidata; no se lanzan las 20 semillas.

## 14. Resumen de la meseta para RESULTADO.md (familia «meseta», P2-74 a P2-81; 6 de 10 corridas)

**El hueco.**
- La Full real (S2A, 2 células × 2 pulsos; lector) se queda con olor en una meseta de **+13,7…+15,8 mV** (± 1,5) de 0,3 a 2 s, que baja despacio (2,4–4,4 mV/s).
- La copia de la red, vista por una Full pasiva de R 200 con olor X4 de 2 s, da **+4,1 mV**.

**Las piezas con dato que se probaron**, todas por debajo del umbral de +10 mV:

| Pieza (con su dato) | Meseta 0,3–2 s | Efecto colateral |
|---|---|---|
| Hoy | +4,1 | — |
| H1: sinapsis de 1–4 hacia las LN2F_b (FAFB; +36 % ORN, +22 % PN) | +4,4 | reposo +2,1 mV |
| (e): la inhibición LN→Full se come la meseta | — | amperímetro: inhibición extra solo −8,2 pA (excitación +34,4): cae |
| (a): cansancio ORN→LN de PN (Nagel 2016: f 0,78, τ 893) | +6,6 (creciente) | PN uni 3,70 → 2,76 Hz |
| Suelo del cansancio compatible con Nagel 6B (f 0,74, τ 3 150) | +7,4 | — (no adoptado) |
| **H1 + (a), la mejor con piezas con dato** | **+7,4** (+8,2 / +8,9 / +9,6 a 0,3 / 1 / 1,9 s; creciente) | reposo +4,1 mV; PN uni 2,76 |
| (b): subir la tasa de los ORN | no puede: ya van a 73,7 Hz constantes y la sinapsis está saturada (biólogo, sin simular) | — |

**La cuenta de lo que falta:**
- **Hoy**, la corriente neta extra en la 7178 de 0,3 a 2 s es **+26,2 pA** (excitación +34,4, inhibición −8,2), y deja **+3,8 mV**: R efectiva ≈ 145 MΩ, más baja que los 200 nominales por la conductancia inhibidora.
- **Para la meseta real** (≈ +14,5 mV) con esa R efectiva hacen falta ≈ **+100 pA** netos, es decir, **≈ +70 pA más que hoy**.
- **Con R 200 nominal** son ≈ 70 pA netos, es decir, **≈ +45 pA de excitación sostenida que falta** (la cifra de P2-78).
- **Con la mejor combinación** (H1 + (a)) llega a ≈ +61 pA netos (79,7 − 18,7) y +7,4 mV: aún faltan ≈ 7 mV, ≈ 35–60 pA según la R efectiva.

**Frase (P2-78/P2-81):** «no ha salido la meseta de S2A con las piezas de red que tienen dato (corte, inhibición, cansancio, tasa de ORN); faltan ≈ 7–9 mV de excitación sostenida sin pieza conocida».
- Sin pieza con dato, quedan: el acoplamiento eléctrico Full–PN, moduladores y el estímulo (X4 no es la 2-heptanona).
- Las 4 corridas restantes no se gastan.

**Por qué importa para A3:** con una entrada sin meseta, cualquier Full con el umbral real se apaga tras el transitorio de ≈ 0,1 s (V9-A, V9-B y V6: 0 Hz a 0,3 s). La cola que pide S6E (≈ 12 Hz a 0,3 s, ≈ 4 a 0,55 s) necesita la meseta. A3 queda como un fallo de la ENTRADA que hoy no explica nadie.
