# V8 · Optimizador global sobre V6: ¿qué tendría que ser verdad? (matemático, 27/11/2026)

*PLAN-2 §P2-44 y §P2-46. Guion: `matematicas/v8.js`. Presupuesto: 60 simulaciones (`banco/presupuesto.md`, fila V8). Marcas: 🟢 medido · 🟡 figura · ⚪ supuesto.*

## 1. Planteamiento

- **Modelo:** V6 (árbol limpio, R de entrada objetivo, sin sello, reposo −65; P2-38, P2-44), no el motor 2: el motor 2 lleva los cimientos retirados (sello, R 630).
- **Evaluación:** 1 simulación = la 3C con la corriente del salto (I_ΔV), escalón de 3 s, 3 semillas, puntuada con `puntuacion_directa.js --dur 3` (rasgos de 6, luego distancia).
- **A manda** (MISION §1.2; orden del director, 27/11): al final de cada tanda, los 3 mejores por la 3C pasan por la red (`integrar.js`, `FULL_TIPOS=b`, olor de 2 s, 1 semilla, `puntuacion_red.js --criba`). La tanda siguiente se genera con el orden A (rasgos A1–A4) > 3C (rasgos) > distancia. C (Salman) solo en la familia final.
- **Espacio** (márgenes amplios; los del biólogo y algo más, para no cerrar nada por el borde):

| Parámetro | Margen | Escala | Origen del margen |
|---|---|---|---|
| g_Na de la zona | 20–160 nS/pF | log | ⚪ sin dato en LN (biologia-v6 §1: 30–120) |
| g_Kdr / g_Na | 1–5 | log | ⚪ (1,5–4) |
| dh (V½ de h∞) | −14…+10 mV | lineal | biologia-v3-sodio §1 (+10) y TEH1 🟢 (−11,7) |
| ds (V½ de s∞) | −18…+5 mV | lineal | ídem (+5; TEH1 −15,7 🟢) |
| R de entrada | 160–300 MΩ | log | P2-38 (sensibilidad 160 y 300) |
| τ de entrada en la lenta | 1–10 s | log | biologia-v3-sodio §1 (razonable 1–10 s) |
| τ de recuperación de h (a −70) | 1,5–10 ms | log | O'Dowd 4,6 ms 🟢; t_ref 2–5 ms (biologia-v7). **Entra desde la tanda 2** (P2-55): en la tanda 1 vale 4,6 ms. Motivo: V3 mostró que número y altura de los disparos tiran en contra (matematicas-v3.md §5); una recuperación más rápida debería dar disparos más altos sin cambiar el sodio de la meseta |
| sodio persistente (fracción medida del pico, protocolo de Wang) | 2,7–10 % (la ventana del modelo ya da 2,64 % con suelo 0; técnico) | log | biologia-v3-sodio §1 (Lin 2009 1,5–6,2 %; Olson ≈ 10 % 🟢). **Entra desde la tanda 2** (P2-61): en la tanda 1 vale 0. Motivo: A3 en la red falla en todos (ráfaga < 0,3 s); una corriente persistente podría sostener la respuesta con la meseta pequeña de la entrada de la red |

- **Método:**
  - tanda 1: 24 puntos de hipercubo latino (el de menor correlación entre dimensiones de 200 intentos: 0,20);
  - tandas 2–4: 8 cada una, normales alrededor de los 6 mejores (su media y su covarianza × 1,5);
  - más 3 corridas en la red por tanda;
  - total: 24 + 3 + 3 × (8 + 3) = 60.
- **Orden de la tanda 2 en adelante (P2-60):** A delante. El ingeniero mide que la entrada pasiva de la red ya cae a +10 mV a 0,1 s y a +2…+7 a 0,3 s, así que una Full que dé ≈ 12 Hz a 0,3 s (A3) necesita un umbral efectivo cerca de ese nivel. Por eso se mira A3 en los 3 de cada tanda que van a la red.
- **Lo que se entrega:** no un ganador, sino la familia de puntos que cumple R1–R6 (o los que más cumplen), qué combinaciones quedan fijadas y cuáles no, y las predicciones refutables.

## 2. Predicción (escrita ANTES; pizarra `n-20261127-0024-matematico-v8-hipotesis`)

- **P1 · Una sola combinación decide la parte tardía de la 3C:** g_Na × A(V_meseta), el sodio que queda disponible en la meseta (`informes/matematicas-v3.md` §1).
  - Los puntos con 4–16 disparos tendrán g_Na·A(−43) en una franja estrecha (≈ 2–6, cuando V6 da 16), con g_Na, dh y ds sueltos a lo largo de ella: **no identificables por separado**.
- **P2 · El arranque separa g_Na:** dentro de la franja, el primer disparo y la altura en el soma suben con g_Na · A(−65).
- **P3 · El potasio no sustituye al sodio:** g_Kdr/g_Na cambia el recuento menos que un factor 2 en todo su margen. Si fuera el potasio el que decide, la familia saldría a lo largo de g_Kdr y no de g_Na·A.
- **P4 · R y τ de entrada lenta pesan poco** en el recuento (la meseta la fija el ΔV, no R). τ lenta, si acaso, en R5 (frenada).
- **Me tumba:** que la familia buena tenga g_Na·A(−43) ≥ 10 (como V6) gracias al potasio, o que no haya ningún orden con g_Na·A.

## 3. Resultados

### Tanda 1 (24 de la 3C; `banco/registros/m2/v8/resultados.json`)

| Puesto | Rasgos | D | Disparos | Tras 1 s | Primer (s) | Altura (mV) | g_Na | Kdr/Na | dh | ds | R | τ lenta (s) | Nombre |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **6/6** | 3,10 | 16 | 0 | 0,087 | 24,3 | 54 | 3,4 | +2,4 | **−16,2** | **297** | 2,6 | v8_t1_00 |
| 2 | 5/6 (R4) | 4,79 | 27 | 11 | 0,047 | 17,2 | 59 | 3,0 | −4,6 | −1,5 | 197 | 2,5 | v8_t1_10 |
| 3 | 5/6 (R4) | 5,06 | 2 | 0 | 0,067 | 30,5 | 37 | 1,1 | −0,5 | −0,2 | 292 | 8,5 | v8_t1_07 |
| 4 | 5/6 (R4) | 5,06 | 19 | 2 | 0,045 | 17,1 | 94 | 1,5 | −10,3 | +2,7 | 211 | 7,5 | v8_t1_06 |
| 5 | 5/6 (R6) | 5,73 | 8 | 1 | 0,026 | 11,0 | 63 | 1,8 | +9,9 | −9,9 | 184 | 6,1 | v8_t1_11 |
| 6 | 5/6 (R4) | 6,04 | 1 | 0 | 0,125 | 18,5 | 37 | 1,4 | +0,1 | −17,9 | 192 | 6,7 | v8_t1_13 |

Además, 10 de las 24 no disparan (3/6) y 4 disparan de más o en reposo.

**Lectura:**
1. **Primer modelo 6/6 en R** (v8_t1_00).
   - En la 3C a 3 s: 16 disparos (en el borde de R4), el primero a 0,087 s (real 0,085) y 24 mV en el soma (real ≈ 28).
   - Pero los 16 caen en el primer segundo y luego calla (0 tras 1 s, frente a 4 de la real). R5 lo cumple «por arriba», y la distancia lo ve (D9 z −1,8, D8 −1,7).
   - **No es todavía la forma de la 3C:** es una ráfaga y un silencio.
2. **Lo que tiene de distinto:** la inactivación LENTA muy desplazada a la izquierda (ds −16, como TEH1 🟢) y R alta (297).
   - Encaja con el requisito de V3: hace falta algo que separe número y altura. Con la lenta muy a la izquierda, cada disparo arranca con el sodio rápido entero (alto) y el sodio se va apagando en segundos (pocos).
   - Los altos con pocos disparos (v8_t1_07: 2 de 30,5 mV; v8_t1_13: 1 de 18,5) van también con R alta o la lenta muy a la izquierda.
3. **Bordes (L-33):**
   - R = 297 está en el borde del margen (300; P2-38 pone 175–250 y 300 solo como sensibilidad).
   - ds = −16,2 está cerca del borde (−18). El dato biológico permite ir más allá (la lenta de DUM, a −70 🟢).
   - Si la tanda 2 empuja contra esos bordes, se amplía ds hasta −25. R por encima de 300 no, porque choca con la τ de Salman (P2-26/P2-39); se informa.
4. **La red** (los 3 primeros: v8_t1_00, v8_t1_10, v8_t1_07): en marcha.


### Tanda 1 en la red (los 3 mejores por la 3C; `integrar.js`, FULL_TIPOS=b, olor de 2 s, 1 semilla; `banco/registros/m2/v8/red.json`)

| Candidato | 3C | Reposo (A1) | Pico de la media (A2) | A3 | LN en reposo |
|---|---|---|---|---|---|
| v8_t1_10 | 5/6 (27 disparos) | 0 ✓ | 126 ± 35 (≈, solo para cribar) | ✗ (0 a 0,3 s) | 7,5 |
| v8_t1_00 | **6/6** | 0 ✓ | **20 Hz** ✗ | ✗ | 7,7 |
| v8_t1_07 | 5/6 (2 disparos) | 0 ✓ | 0 ✗ | ✗ | 7,5 |

- **El 6/6 de la 3C no sirve en la red:** 20 Hz de pico. Lo mismo que en V3: la célula que da la 3C con pocos disparos se queda corta con la entrada de la red (A manda: v8_t1_10 pasa delante).
- **A3 falla en los tres:** ninguno tiene respuesta a 0,3 s. Es el fallo común de todas las vías (P2-61: sobre todo de la entrada).
- **Presupuesto:** las 3 corridas en la red se repitieron dos veces (un reintento automático cuando la cola del PC estaba llena, y otra tanda que se coló al relanzar). Son 9 corridas para 3 evaluaciones, idénticas entre sí (misma semilla). Cuentan las 9: V8 lleva 33.

### Tanda 2 (2026-11-27 22:23; 8 de la 3C, A delante)

Generada alrededor de los 6 mejores con el orden A > 3C > D (`banco/registros/m2/v8/diseno_t2.json`). Entran la τ de recuperación de h (2,6–10 ms) y el sodio persistente (2,7–5,3 %). En v8_t2_02 la fracción pedida no cabe con su ventana, así que va con suelo 0.
**Bordes:** 2 de los 8 caen en ds = −18 (borde). Si alguno de ellos queda entre los mejores, la tanda 3 amplía ds a −25 (P2-60, DS_MIN).

### Orden desde la tanda 2 (P2-67) y red calibrada (P2-66)
- **Orden:**
  1. A1 + A2 (con `--criba`, «≈» cuenta);
  2. A3 en continuo: raíz de la media de z² de la tasa a 0,3 s (12,4 ± 6,15), a 0,55 s (3,9 ± 1,6) y del cociente de S6F (0,007 ± 0,063); menor es mejor;
  3. rasgos de la 3C;
  4. D.
  A3 sigue contando como ✗ en los informes mientras no cumpla.
- **Red:** las corridas en la red de la tanda 2 en adelante van con `CANS_LN_SUELO=0.10` y `K_LNEXC_FULL=0.4` (P2-66). Las de la tanda 1 se repiten en esa red solo si alguna queda finalista.

### Tanda 2: resultados en la 3C (2026-11-27 22:32; 8 corridas)

| Candidato | Rasgos | D | Disparos | Tras 1 s | Primer (s) | Altura (mV) | g_Na | Kdr/Na | dh | ds | R | τ lenta (s) | τ rec h (ms) | NaP |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **v8_t2_00** | **6/6** | **2,04** | 12 | 0 | 0,056 | **32,4** | 71 | 3,8 | +3,1 | **−18 (borde)** | 200 | 2,2 | 4,6 | 2,7 % |
| v8_t2_01 | 5/6 (R4) | 5,09 | 38 | 13 | 0,050 | 20,9 | 58 | 3,2 | +0,5 | −11,7 | 215 | 2,0 | 2,6 | 5,3 % |
| v8_t2_02 | 5/6 (R4) | 6,57 | 2 | 1 | 0,072 | 31,8 | 37 | 1,6 | +10 | **−18 (borde)** | 160 | 6,5 | 4,0 | suelo 0 |
| v8_t2_06 | 4/6 | 1,04 | 7 | 5 | 0,025 | 9,7 | 85 | 2,3 | +3,1 | −2,6 | 224 | 4,4 | 5,7 | 3,0 % |
| v8_t2_05 | 4/6 | 5,63 | 149 | 92 | 0,033 | 17,4 | 57 | 3,2 | +5,2 | −10,4 | 184 | 2,1 | 4,3 | 3,5 % |
| v8_t2_03 | 4/6 | 16,82 | 112 | 0 | 0,031 | 10,2 | 65 | 2,0 | +5,3 | −1,5 | 230 | 5,1 | 4,2 | 3,6 % |
| v8_t2_07 | 3/6 | 2,50 | 0 | — | — | — | 72 | 4,3 | −7,3 | −10 | 282 | 2,5 | 10 | 2,7 % |
| v8_t2_04 | 2/6 | 0,47 | 0 (dispara en reposo) | — | — | 23,2 | 89 | 2,2 | −1,6 | +5 | 266 | 4,8 | 2,6 | 3,3 % |

**Lectura:**
- **Segundo 6/6, y mejor que el primero:** v8_t2_00 tiene D 2,04 (frente a 3,00) y 32 mV en el soma. Pero repite la forma «ráfaga y silencio»: 12 disparos, todos en el primer segundo.
- **Los dos 6/6 llevan la inactivación lenta muy a la izquierda (ds −16…−18) y en el borde del margen.** Por L-33 y P2-60, **la tanda 3 amplía ds hasta −25** (la lenta de DUM está a −70 🟢).
- **Requisito ⚪ que se va perfilando para la 3C:** una lenta muy desplazada a la izquierda, que deja pasar disparos altos al principio y apaga la célula en segundos.
- **Choca con la red,** donde v8_t1_00, con esa misma forma, solo dio 20 Hz. La prueba en la red calibrada lo dirá.
- **A la red calibrada (P2-66 corregido por P2-68: suelo 0,10, τ 3,15 s, f 0,74, LN exc → Full × 0,4):** v8_t2_00, v8_t2_01 y v8_t2_02, y además v8_t1_10 (el mejor por A hasta ahora, medido en la red sin calibrar; P2-67 manda repetirlo si es finalista). Son 4 corridas.

### Tanda 2 en la red «calibrada» de P2-68 (solo informa, P2-69; `banco/registros/m2/v8/red_t2.json`)

| Candidato | A1 | Pico de la media (A2) | A3 |
|---|---|---|---|
| v8_t2_00 (6/6 en la 3C) | ✓ | 0 Hz | ✗ |
| v8_t2_01 | ✓ | 17 Hz | ✗ |
| v8_t2_02 | ✓ | 0 Hz | ✗ |
| v8_t1_10 (126 Hz en la red actual) | ✓ | **0 Hz** | ✗ |

- Con el cansancio retocado y LN exc → Full × 0,4, la Full apenas recibe empuje con el olor: hasta la mejor de A pasa de 126 Hz a 0.
- **P2-69:** el cansancio no se adopta. A se juzga en la red actual y, aparte, en la red actual con solo K_LNEXC_FULL=0.4. Estas 4 corridas solo informan.
- **Finalistas de V8 que se repiten con solo K_LNEXC_FULL=0.4** (2, P2-69): v8_t1_10 (la mejor por A en la red actual) y v8_t2_00 (la mejor en la 3C). La tanda 3, en la red, irá igual.

### Finalistas en la red de P2-69 (solo K_LNEXC_FULL=0,4; `banco/registros/m2/v8/red_finalistas_k04.json`)

| Finalista | Red actual + × 0,4 | Red actual sin × 0,4 |
|---|---|---|
| v8_t1_10 (27 disparos en la 3C) | A1 ✓; pico 68 ± 26 Hz (A2 «≈»); A3 ✗; A4 ✗ (LN 8,1) | A1 ✓; pico 126 ± 35 Hz (A2 «≈»); A3 ✗ |
| v8_t2_00 (6/6 en la 3C) | A1 ✓; **0 Hz**; A3 ✗; A4 ✗ | sin correr. Su gemela v8_t1_00 dio 20 Hz |

**Choque de fondo dentro de V6 (lo que contesta V8 hasta aquí):**
- lo que da la 3C (lenta muy a la izquierda; pocos disparos, altos y en el primer segundo) **no responde en ninguna red**;
- lo que responde en la red (v8_t1_10) da 27 disparos en la 3C (R4 ✗).

**Requisito ⚪ refutable:** con una sola zona de disparo y estos canales, la célula no puede a la vez apagarse en segundos con una corriente sostenida (la 3C) y responder fuerte al cambio rápido de la entrada de la red (A2). Haría falta un freno que dependa del CURSO TEMPORAL de la entrada (rápido frente a sostenido), no solo del voltaje medio.

### Tanda 3 (2026-11-27 22:40; 8 de la 3C; A delante; ds hasta −25, DS_MIN)

Diseño en `banco/registros/m2/v8/diseno_t3.json`. En v8_t3_07 la fracción de sodio persistente pedida no cabe con su ventana, así que va con suelo 0.

**Corrección (2026-11-27 22:41, director):** en las 8 de la tanda 3, ds solo bajó hasta −18,8. La ampliación de P2-60 no se probaba. Como ya estaban lanzadas, se añaden 2 con el margen: v8_t3_08 y v8_t3_09, copias de v8_t2_00 (el mejor 6/6 de la 3C, en el borde de −18) con ds −22 y −25. El presupuesto queda en 57 + 3 de la red = 60.

### Tanda 3: resultados (10 de la 3C + 3 en la red)

**3C:**
- **v8_t3_01: 6/6**, con 5 disparos (3 tras 1 s), el primero a 0,058 s y 17,6 mV en el soma (D 5,19). Es el primer 6/6 que REPARTE los disparos en el escalón (la real da 8, con 4 tras 1 s) en vez de hacer ráfaga y silencio. Valores: g_Na 33, Kdr/Na 1,4, dh +4,2, ds −7,2, R 223, τ lenta 5,3 s, τ de recuperación de h 6,9 ms y sodio persistente 3,3 %.
- v8_t3_02: 5/6 (41 disparos, R4 ✗).
- **Borde de ds (P2-60):** v8_t2_00 con ds −22 y −25 da 0 disparos. El borde de −18 no escondía nada mejor.

**Red** (1 semilla; `banco/resultados/integrar_v8_t3_0[12]_*`):

| Candidato | Red | A1 | Pico de la media (A2) | A3 | LN en reposo (A4.5) |
|---|---|---|---|---|---|
| v8_t3_02 | actual + × 0,4 (P2-69) | ✓ | **98 Hz** (en 82–100; «≈» con 1 semilla) | ✗ (0 a 0,3 s) | 7,76 (✗ por 0,4) |
| v8_t3_01 | actual + × 0,4 | ✓ | 15 Hz ✗ | ✗ | 8,1 ✗ |
| v8_t3_01 | actual | ✓ | 13 Hz ✗ | ✗ | 7,7 ✗ |

## 4. Cierre de V8 (2026-11-27 22:52; 60 de 60)

**Mejor candidato, por el orden de la misión (A antes que R; P2-67): v8_t3_02.**
- En la red de P2-69: A1 ✓, A2 98 Hz (1 semilla), A3 ✗, A4 ✗ (LN en reposo 7,8 frente a ≤ 7,4).
- En la 3C: 5/6, con 41 disparos frente a 4–16 (R4 ✗).
- Valores: g_Na 71, Kdr/Na 3,4, dh +0,7, ds −11,5, R 240, τ lenta 1,9 s, τ de recuperación de h 3,1 ms, sodio persistente 3,7 %.
- Para presentarlo, faltan 20 semillas en las dos redes (P2-33) y su C (Salman).

**Mejor en la 3C: v8_t3_01** (6/6, disparos repartidos), pero en la red da 13–15 Hz.

**Frase (MISION §3.6):** «no ha salido con V8: 60 evaluaciones sobre V6 en g_Na 20–160, Kdr/Na 1–5, dh −14…+10, ds −25…+5, R 160–300 MΩ, τ lenta 1–10 s, τ de recuperación de h 1,5–10 ms y sodio persistente 2,7–10 %. Ningún punto cumple a la vez R1–R6 y A2, y A3 falla en todos». **No es «no puede»:** es una búsqueda de 60 puntos en 8 dimensiones, con 1 semilla en la red.

**Qué ha quedado fijado y qué no (identificabilidad, con lo visto):**
- **Decide:** el sodio disponible en la meseta, g_Na × disponibilidad (V3 §1). En la 3C manda el número de disparos; en la red, el pico.
- **Decide la forma:** la inactivación lenta y su τ. Muy desplazada (ds ≤ −16) da ráfaga y silencio. Poco desplazada y lenta en entrar (τ ≈ 5 s) reparte los disparos (v8_t3_01).
- **Pesa poco o no se ha visto:** R (160–300), la τ de recuperación de h y el sodio persistente (2,7–5,3 %). No separan número y altura, ni alargan la respuesta en la red.

**Requisito ⚪ refutable, que enlaza con V9 (P2-70, freno lento que depende de la actividad):**
- **El hecho:** dentro de V6, lo que da la 3C (poco sodio disponible sostenido: pocos disparos) no responde a la entrada de la red (13–20 Hz). Lo que responde en la red (v8_t3_02, 98 Hz) dispara de más con corriente sostenida (41 disparos en 3 s). Con canales que solo dependen del VOLTAJE, una misma célula no hace las dos cosas.
- **Lo que haría falta:** un freno que se cargue CON LOS DISPAROS (no con el voltaje medio), con τ de ≈ 0,3–1 s. Deja pasar el arranque fuerte ante el cambio rápido de la red (A2) y corta la descarga sostenida de la 3C (R4) y la cola de la red hacia 0,5 s (A3).
- **Predicción para V9:** sobre la base de v8_t3_02, un freno por disparo con τ ≈ 0,3–1 s debería
  - bajar la 3C de 41 a 4–16 disparos;
  - mantener el pico en la red ≥ 82 Hz;
  - dar una respuesta que dura ≈ 0,5 s.
- **Me tumba:** que cualquier freno que baje la 3C a ≤ 16 disparos baje también el pico de la red por debajo de 82 Hz.

## 5. Prueba de la predicción con V9-A (2026-11-27 22:53; con cargo a V9, P2-70)
- Base: v8_t3_02. Freno de uso de Para por disparo (`para_uso_K`, `para_uso_tau_ms`; MONTAJE OK v9): K 20, 35 y 100, todos con τ 230 ms.
- Corridas: 3C (3 semillas) de los tres; después, el mejor con ≤ 16 disparos en la red × 0,4 y en la red actual. Son 5.
- Predicción (§4 y pizarra): 4–16 disparos en la 3C con el pico de la red ≥ 82 Hz. Me tumba: que el que baja a ≤ 16 baje el pico de la red por debajo de 82.

**Resultado en la 3C (2026-11-27 22:56; 3 semillas; `banco/registros/m2/v8/puntuacion_v9a.json`):**

| Candidato | Disparos | Tras 1 s | Altura (mV) | Rasgos | D (sin D11) |
|---|---|---|---|---|---|
| v8_t3_02 sin freno | 41 | 12 | 23 | 5/6 (R4 ✗) | 3,93 (3,89) |
| K 100 | 43 / 38 / 33 | 20 / 11 / 5 | 22,3–24,3 | 5/6 (R4 ✗) | 3,74 (3,70) |
| K 35 | 36 / 32 / 28 | 18 / 10 / 5 | 21,8–22,2 | 5/6 (R4 ✗) | 3,62 (3,64) |
| K 20 | 27 / 24 / 21 | 14 / 9 / 5 | 19,9–21,2 | 5/6 (R4 ✗) | 3,44 (3,13) |

- **La predicción falla en la 3C:** ni el freno más fuerte del margen (K 20, ≈ 5 % por disparo) baja v8_t3_02 a ≤ 16 disparos (24). La altura apenas cae (21 frente a 23 mV).
- Sobre la base de V6 (ingeniero), el mismo freno sí da 9–16. La base de V8 es más excitable (g_Na 71 y Kdr/Na 3,4, frente a 60 y 2,5), y el freno por disparo no alcanza.
- **No se pasa nada a la red** (la orden era «el mejor que dé ≤ 16»), así que se ahorran 2 corridas. **V9: 19 de 40.**
- **Frase:** «no ha salido V9-A sobre v8_t3_02 con K 20–100 y τ 230 ms: R4 sigue fallando (21–43 disparos)».
- **Lo que queda abierto para V9:**
  - K < 20 (más de un 5 % por disparo, fuera del margen declarado);
  - la base de V6 del ingeniero, que sí da la 3C, cuyo A en la red está corriendo.
