# Tabla de la entrega v2 — CORREGIDA según la revisión externa 2 (misión 3, tarea 0.6)

*Escrita por `entrega/full-v2/hacer_tabla.js` desde los resultados en bruto; no se edita a mano. Se rehace con `entrega/full-v2/regenerar.sh`, que fija el commit del código y comprueba la huella de cada archivo (`resultados.sha256`). Banco, 28/11/2026.*

**Qué cambia respecto a la tabla del 28/11 00:49** (revisión externa 2: 01-auditoria-fable §3 y §5, 02-juez-matemático §3.1–3.2, 05-juez-programador §3.2–3.5):
- **D se compara emparejada** (finalista y V9-A comparten las semillas 1–20): V9-A es mejor. El «empate» de la v2 venía de un bootstrap sin emparejar.
- **A2 pasa de ✓ a SIN DECIDIR**: el IC del pico cruza los dos lados de la banda. Va con su probabilidad de caer en la banda y con el **desglose célula a célula**: la Full 115447 calla en casi todas las semillas.
- **B lleva sus condiciones.** El 5/6 sale solo con I_ΔV, con el escalón de 3 s y desde −65 mV. Con 6 s da 4/6. B-fiel (desde −45,3 mV) no se ha probado.
- **C** se corrió sin la corrección de soma de P2-38.
- **A4** da las medidas 2–5 con la orden exacta. Las medidas 7–10 que había son **de otro modelo**.
- **Semillas:** las 20 del finalista son 3 de elegir más 17 nuevas.
- Fuera «confirmado fuera de muestra»: repetir la misma medida con otras semillas no es validar fuera de muestra (MISION §1).

**Siglas:**
- A1–A4: en la COPIA de la red, protocolo X4 con olor de 2 s, FULL_TIPOS=b; tasa con ventana Hanning de 150 ms (`banco/f3/puntuacion_red.js`).
- R1–R6 y D: 3C aislada (Fig. 3C de Barth-Maron 2023) con `banco/f3/puntuacion_directa.js` (`puntuar`, la de la misión 2).
- C: protocolo de Salman 2026, con `banco/f3/puntuacion_salman.py`.
- I_ΔV: corriente calculada para que el modelo suba los mismos 21,7 mV que la 3C.
- IC: intervalo de confianza del 95 % por bootstrap de semillas (`banco/m3/bootstrap.js`, 2 000 remuestreos). Se da el «básico», que es el oficial, y entre paréntesis el de percentiles, que es el que usaron los jueces.
- [n s]: número de semillas.

## Candidatos
- **(a) Finalista v2** (la que va en `full.js`): `entrega/full-v2/candidatos/v6t_R200_na60_k150`. Árbol v6, R 200 MΩ, reposo −65 mV, Para con TEH1 solo en s∞ ⚪ (calibración, no dato), g_Na 60 / Kdr 150 nS/pF.
  - Sus 20 semillas de la red son 3 de elegir (12345, 2, 3: con ellas se eligió g_Na 60, P2-56) más 17 nuevas (4–20).
- **(b) V9-A K 70 τ 230**: `ingenieria/v9cand/v9a_K70_t230` (copia en `alternativas/`). Es (a) más la pérdida de sodio por uso: K 70 ⚪, elegida mirando A2 con 1 semilla; τ 230 ms medida a −120 mV, ⚪ en el uso.
  - Sus 20 semillas de la red (1–20) son nuevas.
- **(c) V9-B SK 3 nS**: (a) más SK en la zona. 1 semilla en la red y 3 en la 3C; Salman sin medir. Con 1 semilla no decide nada (MISION §4.7).

**Cómo quedan con el orden de la misión 2 (A, B, C y D):** en A, B y C empatan (a) y (b). **D emparejada desempata a favor de V9-A**: D(a) − D(b) = +0,105, IC [0,007–0,164] (percentiles [0,046–0,203]), 20 semillas comunes. El IC no contiene el 0.

## A · En la red (copia, X4, olor de 2 s)

| | (a) Finalista v2 | (b) V9-A K 70 | (c) V9-B SK 3 nS |
|---|---|---|---|
| **A1** reposo ≤ 1 Hz (media de las 4) | ✓ 0,0 Hz [20 s] | ✓ 0,0 Hz [20 s] | 0,0 Hz [1 s] |
| **A2** pico de la media de las 4 (banda 82–100 Hz; dato S6E 83,5) | **SIN DECIDIR** 98,6 Hz, IC [81,4–117,7] ([79,6–115,9]); P(en 82–100) = 0,51, P(> 100) = 0,46, P(< 82) = 0,04 [20 s]. Solo con las 17 nuevas: 95,5 Hz, IC [76,7–116,4], P(en banda) = 0,56 | **SIN DECIDIR** 84,0 Hz, IC [68,3–101,0] ([66,9–99,7]); P(en 82–100) = 0,58, P(> 100) = 0,02, P(< 82) = 0,39 [20 s] | 56,5 Hz [1 s]: no decide |
| A2 sin la 115447 (media de las otras 3) | 128,0 Hz: fuera de la banda | 107,6 Hz: fuera de la banda | — |
| A2 emparejado (a) − (b), 19 semillas comunes | +16,4 Hz, IC [5,6–28,1] ([4,6–27,2]): el pico de (a) está por encima del de (b) de verdad | | |
| **A3** forma en el tiempo (≈ 10 Hz a +0,3 s, ≈ 4 a +0,55 s) | **✗** 0,0 / 0,0 Hz a +0,3 / +0,55 s desde el arranque | **✗** 0,0 / 0,0 Hz | **✗** 0,0 / 0,0 Hz [1 s] |

### A2 célula a célula

Pico de cada Full en 0–1 s del olor, semilla a semilla (Hanning de 150 ms). «Calla»: pico < 5 Hz. «Responde»: pico ≥ 40 Hz, el umbral de A2-r de la misión 3.

| Full (idx · k) | (a) calla / responde | (a) pico cuando responde: mín · mediana · máx | (a) en 82–100 | (b) calla / responde | (b) pico cuando responde | (b) en 82–100 |
|---|---|---|---|---|---|---|
| 7178 · k=172 (la 7178) | 4 / 16 de 20 | 92 · 141 · 235 Hz | 3 | 5 / 15 de 20 | 72 · 110 · 162 Hz | 2 |
| 58146 · k=1474 | 4 / 16 de 20 | 59 · 164 · 206 Hz | 1 | 3 / 16 de 20 | 99 · 144 · 172 Hz | 1 |
| 110077 · k=2734 | 1 / 19 de 20 | 53 · 149 · 211 Hz | 0 | 2 / 18 de 20 | 61 · 147 · 172 Hz | 1 |
| **115447 · k=2849** | **18 / 2 de 20** | 110 · 128 · 147 Hz | 0 | **17 / 3 de 20** | 77 · 110 · 111 Hz | 0 |
| **Todas** | | | **4 de 80** | | | **4 de 80** |

**Lectura.** El que no responda no es azar de semilla. Una célula, la 115447, casi nunca responde: recibe un 13–17 % menos de excitación (MISION S4). Las otras tres, cuando responden, dan unos 100–200 Hz. El pico de la media cae en la banda por la mezcla de una célula muda con tres que se pasan.

### A4 · El resto de la red (medidas 2–5; informan, no deciden: MISION §2.1 y S15)

| # | Medida (dato) | (a) Finalista [20 s] | (b) V9-A [20 s] | Red de hoy |
|---|---|---|---|---|
| 2 | PN uni, media en reposo (1–5 Hz, Kazama y Wilson 2009) | 4,24 Hz: dentro | 3,68 Hz¹: dentro | 3,15 Hz [1 s]² |
| 3 | PN uni casi mudas, ≤ 0,67 Hz (banda 0,31–0,69, Gouwens 2009) | 0,710: **fuera** | 0,746¹: **fuera** | 0,739 [1 s]²: **fuera** |
| 4 | PN uni > 19 Hz (≤ 0,11) | 0,059: dentro | 0,051¹: dentro | 0,035 [1 s]² |
| 5 | LN en reposo, media con las lLN2F_a (4,6 ± 2,8 Hz, Nagel 2015; banda 1,8–7,4; con el error de la media 3,8–5,4) | 7,81 Hz: **fuera** | 7,72 Hz: **fuera** | 6,04 Hz [3 s]³ |

- **Medida 3: fuera de la banda en los dos lados.** Están fuera el candidato y la red de hoy, así que el candidato no la empeora. Ojo: `puntuacion_red.js` cambia su veredicto según qué referencia se le dé (05 §3.3). Por eso aquí van los valores y no el veredicto.
- ¹ En V9-A, las PN uni salen del campo `a4` de su JSON (`t1red_*`), que es el mismo recuento con otro formato.
- ² Red de hoy, medidas 2–4: `integrar_red-actual_o2000_s12345_20261127-031237-18cff3.json`, 1 semilla. Es la única con las tasas de las PN uni.
- ³ Red de hoy, medida 5: `m2t0_x4_uso_o2000_s{12345,2,3}`, 3 semillas.
- **Medidas 7–10 (batería completa): no existen para (a) ni para (b).** La batería que había (`a4_v6_k1_20261127-223458-747ea2.json`, `propuesta-red.md`) se corrió con `entrega/full-v2/candidatos/v6`. Ese es **otro modelo**: sodio Wang, que dispara en reposo, y no el finalista (TEH1). No cuenta (MISION S14).
- Medidas 1 y 6 (ORN y olor X4) no tienen dato real: solo informan.

## B · Fig. 3C aislada

**Condiciones de todo lo de esta sección (B-ΔV, la de la misión 2).** El modelo parte de su reposo (≈ −65 mV) y la célula real estaba a −45,3 mV. El escalón es la corriente I_ΔV, no la del experimento. El escalón dura 3 s, salvo donde se dice. **B-fiel (la célula llevada a −45,3 mV, con 100 y 125 pA) no se ha probado: es la Fase 1 de la misión 3.**

| | (a) Finalista [20 s] | (b) V9-A [20 s] | (c) V9-B [3 s] |
|---|---|---|---|
| R1 callada antes del escalón | ✓ (20/20) | ✓ (20/20) | ✓ |
| R2 reposo −68…−56 mV | ✓ −64,8 | ✓ −64,8 | ✓ −64,6 |
| R3 primer disparo 0,025–0,25 s | ✓ 0,031 | ✓ 0,031 | ✓ 0,052 |
| R4 4–16 disparos (real 8) | **✗** 24,0 (17–31) | **✗** 17,5 (13–23) | ✓ 8 (14 / 7 / 8) |
| R5 frena (tras 1 s < total/2 + 2) | ✓ 0 | ✓ 0 | ✓ 0 |
| R6 altura en el soma ≥ 15 mV | ✓ 26,5 | ✓ 27,4 | ✓ 29,9 |
| **Rasgos** (con I_ΔV, 3 s, desde −65) | **5/6** | **5/6** | **6/6** (3 semillas, «al cribar») |
| **D** (IC básico; percentiles) | 2,444 [1,73–2,69]; [2,20–3,16] | 2,339 [1,64–2,57]; [2,11–3,04] | 2,509 (3 semillas: sin IC útil) |
| | Cada D sola tiene un IC ancho y los dos se solapan: por eso hay que compararlas **emparejadas** (fila siguiente) | | |
| **D emparejada** (a) − (b), 20 semillas comunes | **+0,105 [0,007–0,164]** ([0,046–0,203]): **V9-A mejor**. Sale casi entera del número de disparos (02 §3.1) | | |
| Con 40 / 50 / 60 pA (3 s) | 0 disparos / 0 disparos / 0 disparos → 3/6 / 3/6 / 3/6 [3 s c/u]. Nota: esas corrientes no tienen base (MISION S20) | sin medir | sin medir |
| **Escalón de 6 s** (I_ΔV) | **4/6** [20 s]: R3 **✗** (0,032 s; con 6 s se pide 0,05–0,5), R4 **✗** (24); D 4,72 [3,62–5,09] (percentiles [4,36–5,82]) | sin medir | sin medir |

- **La prueba de 6 s sí se corrió.** El trabajo único de 20 semillas (`20261127-030251-ba6f1f`) se perdió en la cola (MISION S18) y se volvió a lanzar el 28/11 a las 00:44 en 4 trozos de 5 semillas (DIARIO 28/11 00:44 y 00:49). Los 4 archivos están y juntan las semillas 1–20 (20):
  - `f2c_v6_v6t_R200_na60_k150_pdV_dur6_20261128-004408-681a24.json`
  - `f2c_v6_v6t_R200_na60_k150_pdV_dur6_20261128-004408-45f617.json`
  - `f2c_v6_v6t_R200_na60_k150_pdV_dur6_20261128-004409-1c008a.json`
  - `f2c_v6_v6t_R200_na60_k150_pdV_dur6_20261128-004408-59426f.json`
  Por eso no queda nada «en curso». La frase «la prueba de 6 s no se corrió» de MISION §3 (0.6) no se ajusta a los archivos.
- **5/6 solo con I_ΔV, 3 s y desde −65 mV. Con 6 s, 4/6.** El primer disparo no depende de cuánto dure el escalón, y con 6 s R3 pide el doble de retraso.
- **La forma no se parece** (`figuras/traza_3C_3s.svg`): el modelo da una ráfaga de ≈ 20 disparos en 0,2 s y calla; la real da 8 disparos sueltos por todo el escalón.

## C · Salman 2026 (7 Full; mantenimiento −60 pA, el oficial, y 0 pA, de sensibilidad)

**Condición.** Se corrió **sin la corrección de soma decidida en P2-38**: `derivacion_soma_nS` = null en los 4 archivos. Por eso el «fuera de Salman» es en buena parte por construcción (MISION S10). La versión con la conductancia de reposo de P2-38 (que no es una fuga de pipeta, S11) es la Fase 1.2.

| | (a) Finalista [−60 / 0 pA] | (b) V9-A [−60 / 0 pA] |
|---|---|---|
| F–I (disparos en 0,5 s; las reales 0–11) | 22–33 / 4–23 (✗ / ✗) | 16–23 / 4–18 (✗ / ✗) |
| R de entrada (MΩ), por construcción | 193 / 197 (✗ / ✗) | 193 / 197 (✗ / ✗) |
| τ (ms), por construcción | 32,7 / 23,9 (✓ / ✓) | 32,7 / 23,9 (✓ / ✓) |
| Umbral (mV; solo informa, n = 2) | −22,2 / −21,7 (✓ / ✓) | −22,1 / −21,7 (✓ / ✓) |
| Altura pico − umbral (mV; solo informa, n = 2) | 14,6 / 13,7 (✓ / ✓) | 15,2 / 14,4 (✓ / ✓) |
| Adaptación | sí / sí (✓ / ✓) | sí / sí (✓ / ✓) |
| **C** | **FUERA** (F–I) | **FUERA** (F–I) |

## Lectura en una línea por candidato

- **(a) Finalista v2:** A1 ✓. A2 SIN DECIDIR (98,6 Hz, P(en banda) 0,51): la 115447 calla en 18/20 y las otras tres se pasan. A3 ✗. B 5/6 solo con I_ΔV, 3 s y desde −65 (con 6 s, 4/6); B-fiel sin probar. C fuera, sin la corrección de P2-38.
- **(b) V9-A K 70:** A1 ✓. A2 SIN DECIDIR (84,0 Hz, P(en banda) 0,58; la 115447 calla en 17/20). A3 ✗. B 5/6 con las mismas condiciones. **D mejor que (a) emparejada.** C fuera, sin la corrección.
- **(c) V9-B SK 3 nS:** 6/6 en la 3C (14 / 7 / 8 disparos) con 3 semillas. En la red, 1 semilla (56,5 Hz). Salman sin medir. «No ha salido V9-B…» (ingenieria-a3.md §13).

## Referencia: la red de hoy (Full actual en las 8 Full; olor de 2 s; `m2t0_x4_uso_o2000_s*`, 3 semillas)

| A1 | A2 (media) | A3 a +0,3 / +0,55 s | Medida 5 |
|---|---|---|---|
| ✗ 41,7 Hz | ✗ 273,8 Hz | 95,2 / 89,3 Hz | 6,04 Hz |

## Archivos (lista exacta; huellas en `resultados.sha256`)

- Red (a): 20 archivos `integrar_v6_o2000_s12345_20261127-005841-9df551.json` … (ver `hacer_tabla.js`, constante RED.fin). Red (b): 20 `t1red_v9a_K70_red20_s*`. Red (c): `t1red_v9b_sk3nS_red_s12345_20261127-232325-5472fd.json`.
- 3C: `f2c_v6_v6t_R200_na60_k150_pdV_dur3_20261127-030252-ac1a99.json`, `f2c_v6_v9a_K70_t230_pdV_dur3_20261127-232300-490892.json`, `f2c_v6_v9b_sk3nS_pdV_dur3_20261127-232326-dfd959.json`, `f2c_v6_v6t_R200_na60_k150_pdV_dur6_20261128-004408-681a24.json`, `f2c_v6_v6t_R200_na60_k150_pdV_dur6_20261128-004408-45f617.json`, `f2c_v6_v6t_R200_na60_k150_pdV_dur6_20261128-004409-1c008a.json`, `f2c_v6_v6t_R200_na60_k150_pdV_dur6_20261128-004408-59426f.json`, `f2c_v6_v6t_R200_na60_k150_p40_dur3_20261127-030252-bd9846.json`, `f2c_v6_v6t_R200_na60_k150_p50_dur3_20261127-030252-160a9c.json`, `f2c_v6_v6t_R200_na60_k150_p60_dur3_20261127-030253-d2ba44.json`.
- Salman: `salman_v6_v6t_R200_na60_k150_h-60_20261127-030252-131b3a.json`, `salman_v6_v6t_R200_na60_k150_h0_20261127-030252-6505ef.json`, `salman_v6_v9a_K70_t230_h-60_20261127-230547-f949ec.json`, `salman_v6_v9a_K70_t230_h0_20261127-230548-18051a.json`.
- Otro modelo (no cuenta): `a4_v6_k1_20261127-223458-747ea2.json`.
