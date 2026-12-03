# Tanda 1 — ¿Por qué la red sobreexcita a las Full? Diagnóstico (ingeniero, 26/11/2026)

*Una página. Cuentas, tabla completa y orígenes en `informes/ingenieria-tanda1.md`. Todo en la COPIA de la red (`ingenieria/t1_red.js` sobre `entrega/full-v2/integrar.js`); `al_noche/` y el motor real sin tocar. 27 simulaciones + 1 análisis estático sin simular; la tanda 1b (§5, tras el bloqueo del revisor, `informes/revision2-tanda1.md` §3) añade 16 (43 de 60). Siglas: ORN = receptores; PN = neuronas de proyección; LN = interneuronas locales; R = resistencia de entrada; reobase = corriente mínima que hace disparar.*

## 1. Qué le entra a la 7178 en reposo (medido en el motor, semilla 12345)

| Entrada | pA | De dónde |
|---|---|---|
| ORN (3923 sinapsis de 433 receptores a ≈ 10,7 Hz) | ≈ 44 (58 %) | quitar ORN: 77 → 33 pA |
| LN excitadoras (2072 sinapsis de 43 LN) | ≈ 26 (34 %) | quitar LN exc: 77 → 51 |
| PN (892 sinapsis) | ≈ 5 (6 %) | quitar PN: 77 → 72 |
| LN inhibidoras (2451 sinapsis) | −7 | medida directa |
| Corriente propia de la tabla ⚪ | +14,5 | `propia-fusion.bin.gz` |
| **Neta** | **≈ 85** | — |

Con olor (X4), la entrada sube a ≈ 250 pA en el pico (ventana Hanning) y a 148 / 100–110 pA de media en 0–0,5 s / 0,5–1 s: solo **×3,2** el reposo en el pico y ×1,3–1,9 sostenida.

## 2. Diagnóstico

1. **Lo que sobra no es una entrada: es la ganancia de la Full.** La Full actual es una LN genérica de la tabla: R 1200 MΩ ⚪, umbral a 11 mV ⇒ dispara con 9,2 pA. Recibe 85 pA, 9 veces su umbral. **Salman 2026 mide en 7 Full R 34–116 MΩ 🟢 (mediana 46) 🟢**; reobase de +100–300 pA en 2 de las 7, las otras 5 no disparan ni con +350 pA**: 10–35 veces menos ganancia. Con esa R, los mismos 85 pA solo la suben ≈ 4 mV.
   - Cuenta de servilleta: 85 pA × 46 MΩ = 3,9 mV → −59,1 mV. La simulación da −59,4 / −59,6 mV.
   - El −36 mV del motor 3 cuadra con unos 370–450 MΩ, que es la R calibrada con la 3C.
2. **Ninguna entrada quitada sola la calla** (predicción escrita antes; se cumple). En la 7178, en Hz de reposo:

   | Corrida | Reposo |
   |---|---|
   | Red de hoy | 45 / 37 |
   | Sin ORN | 29 / 25 |
   | Sin LN excitadoras | 27 / 27 |
   | Sin PN | 39 / 37 |
   | Sin corriente propia | 38 / 30 |
   | Solo con la corriente propia, sin ninguna excitación | **2,7** |

   **La Full actual no puede estar a ≤ 1 Hz (demostrado).** Su corriente propia (calibrada para 2,3 Hz con LN de GABA genéricas, Wilson y Laurent 2005) ya la hace disparar sin ninguna entrada.
3. **Aislada con la entrada grabada da lo mismo que en la red** (45,3 / 45,3 Hz; con 46 MΩ, 1,3 / 1,3). La realimentación por la red no cuenta para la Full: lo que manda es su entrada × su R.
4. **La Full actual con la R de Salman** (solo en las 4 LN2F_b) se acerca a A1, pero se queda muda con olor:

   | R | Reposo LN2F_b (media) | 7178 en reposo | Pico con olor | A1 | A2 |
   |---|---|---|---|---|---|
   | 30 MΩ | 0 | — | 0–13 Hz | cumple | no |
   | 46 MΩ (2 semillas) | 0,3 | 1,3 Hz (2 disparos en 1,5 s) | 0–13 Hz | **la media de las LN2F_b cumple; la 7178 no (1,3 Hz en 2 de 2 semillas)** | no |
   | 80 MΩ | 3,5–4,7 Hz | — | 13–27 Hz | no | no |
   | 130 MΩ | 6 Hz | — | 26 Hz | no | no |

   - Con 80–130 MΩ dispara por las fluctuaciones de la entrada, no por la corriente propia: sin ella da lo mismo.
   - **Con τ 66 ms, ninguna R da A1 y A2 a la vez** (de 30 a 1200 MΩ). Con la τ de Salman, ver §5. Una neurona de umbral fijo con τ 66 ms necesita una entrada ≈ 6,5 veces su umbral para disparar a 90 Hz, y la red solo sube ×3,2 del reposo al pico.
5. **Las 8 Full frente a 4 (pregunta del biólogo).**
   - La fase 1 solo en las LN2F_b, con las lLN2F_a como LN normal: A4 no cambia (PN 1,0 Hz; LN sin Full 6,7–6,9; PN uni > 19 Hz 7–8) y las LN2F_b siguen a 35 Hz.
   - Que las lLN2F_a sigan como LN normales **reduce a la mitad el daño a A4** cuando las LN2F_b se callan. Lo da la comparación de callar 4 o 8 (punto 6).
6. **Efecto en A4: callar la Full empeora la red.** Hoy la Full encendida, a ≈ 45 Hz, hace de freno de fondo del lóbulo:

   | Se callan… | PN uni > 19 Hz (hoy 8) | LN sin Full (hoy 6,1 Hz) | PN uni media (hoy 2,7; medido ≈ 3,4) |
   |---|---|---|---|
   | las 8 Full | 30 | 8,9 Hz | 5,9 Hz |
   | solo las 4 LN2F_b (o R 46 MΩ) | 13–16 | 7,0–7,8 Hz | 3,7–4,0 Hz (más cerca del dato) |

## 3. Qué entrada sobra, qué la arregla y qué cambio propongo

- **Qué sobra:** sobra ganancia en la Full; ninguna entrada de la red sobra por sí sola.
  - La red no lleva ningún factor de escala activo, pero el 0,99 pA por sinapsis, medido en receptor→PN y extendido sin dato a receptor→LN, PN→LN y LN→LN ⚪, hace de factor de escala sin contrastar (y la inhibición copia la excitadora ⚪).
  - Con la R medida por Salman, la entrada de reposo (≈ 85 pA) queda por debajo de la reobase medida (+100–300 pA en 2 de 7; > 350 pA en las otras 5). Con la R de la 3C (≈ 430 MΩ, también in vivo) los mismos 85 pA la subirían ≈ 35 mV y sobraría entrada 4–9 veces: **sin resolver (P2-14, P2-16)**.
- **Qué la arregla:**
  - **R de la Full = Salman (mediana 46 MΩ)**, solo en las 4 LN2F_b. La media de las LN2F_b cumple A1; la 7178 no (1,3 Hz).
  - **Sin corriente propia en la Full**, por coherencia. Con la R baja ya no influye.
  - Las dos cosas son propiedades de la neurona y entran por la configuración del candidato (`integrar.js`, vía V6). **Decisión PROVISIONAL (P2-16):** no se escribe `propuesta-red.md` por ahora; §5 dice por qué la pregunta red/neurona sigue abierta.
- **Efecto en A1–A4 (copia, R 46 MΩ en las LN2F_b):**

  | Exigencia | Resultado |
  |---|---|
  | A1 | la media de las LN2F_b cumple (0,3 Hz); la 7178 no (1,3 Hz) |
  | A2 | no cumple (≤ 13 Hz) |
  | A3 | no se puede medir (no responde) |
  | A4 | mejoran 2 y 3 (PN uni media 3,8–4,0; casi mudas 73–74 %); empeoran 4 (PN > 19 Hz: 8 → 13–16) y 5 (LN sin Full: 6,1 → 7,0–7,5) |

- **Criterio de cierre:**
  - En la copia, con la R de Salman, la Full actual queda a ≤ 1 Hz en la media de las LN2F_b, pero no en todas las semillas ni en todo el rango de R de Salman.
  - Además, **no puede dar A1 y A2 a la vez (demostrado con el barrido de R)**.
- **Qué tiene que tener la Full nueva (tanda 2):**
  - R de Salman (34–116 MΩ) y ninguna corriente propia.
  - Un disparo que responda al **cambio** de la entrada: pasar de +3,9 mV a ≈ +11 mV en ≈ 50 ms tiene que dar 84–100 Hz.
  - Que se calle con la entrada sostenida (+5 a +7 mV): adaptación o inactivación lenta. Con ella se cumple A3.
  - Una τ rápida: Salman mide una fase de ≈ 4 ms y τ1 ≈ 28 ms.

## 4. Pendientes y avisos

- **A4 contra A1.** Cualquier Full callada (como la real) empeora las medidas 4 y 5 de A4. Pido al director una decisión:
  - opción 1: juzgar A4 contra el dato con su error (medida 4: 0 de 27 en Gouwens es compatible con ≤ 11 %, y hoy da 3 % y con la Full callada 5–6 %);
  - opción 2: abrir en la tanda 3 el arreglo de la red, que hoy usa la Full como freno.
- **Choque de datos, para el biólogo y el matemático (V4–V6).** La R de Salman (46 MΩ) no cuadra con la 3C (≈ 21,7 mV con ≈ 50 pA, unos 430 MΩ).
- **Encargo al técnico.** Copiar la batería completa de A4 (medidas 7–10) al equipo (`informes/red-validacion-actual.md` §4).

## 5. Tanda 1b (P2-16): τ de Salman, familia de red y todas las LN (16 corridas, 43 de 60)

Copia; solo las 4 LN2F_b con R 46 MΩ y sin corriente propia, salvo donde se dice. «Umbral» = distancia al reposo. Un umbral bajo es una prueba de existencia, no un candidato. Predicciones en la pizarra (`n-20261126-2159…`, `-2203…`, y la 3.ª), escritas antes de cada lote.

### (i) ¿A1 y A2 a la vez con la τ de Salman? No, en ningún punto probado.

| τ | Umbral | Adaptación | Reposo LN2F_b (Hz) | Pico, media (Hz) |
|---|---|---|---|---|
| 28 ms | 11 mV | la de la tabla | 2,7 | 13 |
| 28 ms | 4 mV | la de la tabla | 5,8 | 23 |
| 10 ms | 11 / 8 / 6 mV | la de la tabla | 4,0 / 4,7 / 6,2 | 13 / 17 / 17 |
| 28 ms | 11 mV | ninguna (integrador puro) | 4,7–5,3 | 38 |
| 28 ms | 4 mV | ninguna | 17–26 | 172 |
| 10 ms | 11 / 10 / 8 / 6 mV | ninguna | 10–12 / 10–15 / 17–19 / 20–25 | 74 / 83 / 128 / 203 |

- **La adaptación genérica de LN de la tabla impide A2 sola.** Con el umbral bajo, cada disparo la acumula y hunde a la 7178 a −64/−70 mV durante el olor.
- **Sin ella, A2 se alcanza (umbral ≤ 10 mV con τ 10), pero el reposo sube a 10–25 Hz.** No lo dispara la entrada media (+3,5 mV), sino sus **fluctuaciones**: una τ más corta las sigue más.
- La cuenta del revisor (§2.1: con τ 28 basta ×3,1) es cierta para la media. Con el ruido de reposo de la red, A1 se pierde antes de llegar a A2.
- **Conclusión:** «no ha salido con un integrador de umbral fijo (τ 66, 28 o 10 ms) en la red de hoy». No queda demostrado que no pueda salir con ninguno.
- Con olor de 2 s, el mejor A3 es el de τ 10 + 10 mV: 18 Hz a 0,3 s, 4 a 0,55 s y 12 sostenido. Falla el sostenido.

### (ii) Familia de red como hipótesis

- **R alta + menos entrada = R baja.** Con R 430 MΩ (la de la 3C) y TODA la excitación × 0,107, la Full da 0 Hz en reposo y 0 de pico; con R 46 y la entrada de hoy, 0,3 / 13. En este modelo (entrada como corriente) solo cuenta el producto entrada × R; con inhibición por conductancia el escalado no sería exacto.
  - Por eso A1/A2 no deciden entre la R de la 3C y la de Salman. Lo decide C (el F–I de Salman), no la red.
- **R de Salman con más ORN** (τ 28, umbral 11, adaptación de la tabla):

  | K_ORN | Reposo (Hz) | Pico (Hz) |
  |---|---|---|
  | 3 | 4,0 | 18 |
  | 4,5 | 4,5 | 37 |

  - Subir los ORN sube también el reposo y su ruido. El cociente pico/reposo nunca pasa de ≈ 3,2, que es el de la parte de los ORN.
- **Qué pediría a la red una combinación con A1 + A2:**
  - Con el integrador puro (τ 10, umbral 8–10 mV) el pico ya da 83–128 Hz; el reposo tendría que bajar de 10–19 Hz a ≤ 1 Hz.
  - Para eso hace falta una entrada de reposo con unas 2 veces menos fluctuación y menos media, pero **el mismo salto al arrancar el olor**: más contraste arranque/reposo que el ×3,2 de hoy.
  - Mecanismos de red posibles, sin dato que elija hoy ⚪: menos ORN→LN en reposo respecto al olor (el cansancio ORN→LN es 🟢 Nagel 2016), menos LN excitadoras tónicas hacia la Full, un 0,99 pA distinto hacia LN.
  - Ninguna escala uniforme lo da. La otra vía es la de la neurona: un detector de cambio o un freno sobre el ruido (V2, V3…).
- **Choque con C, sin simular:** el umbral de las Full de Salman está ≈ 40 mV por encima de su base. Con R 46, la red da como mucho +11,5 mV en el pico. Si la membrana de Salman es la buena, la entrada de olor de la red se queda corta varias veces; esto apunta a la red, en el sentido contrario a «sobra entrada».

### (iii) Tasa de reposo frente a sinapsis de ORN en las 429 LN (red de hoy, `ingenieria/t1b_tasasLN.py`)

- Spearman (correlación de rangos) entre sinapsis de ORN y tasa de reposo:

  | Grupo | Spearman |
  |---|---|
  | Todas las LN | 0,27 |
  | GABA | 0,44 |
  | Glutamato | 0,44 |
  | Acetilcolina | −0,01 |

- Media por tramo de sinapsis de ORN, sin las Full:

  | Sinapsis de ORN | Media (Hz) |
  |---|---|
  | 0 | 4,5 |
  | 100–1000 | 6–9 |
  | 1000–3000 | 8,7 |

- **No es toda la red.** La sobreexcitación se concentra en las LN de **GABA con corriente propia (14,5 pA) + R 1200 MΩ genérica + muchas sinapsis de ORN**:

  | LN | Sinapsis de ORN | Reposo (Hz) |
  |---|---|---|
  | il3LN6 | 8800–9319 | 103–109 |
  | lLN2F_b | 3353–4333 | 41–46 |
  | lLN2F_a | 1031–1630 | 26–28 (39–43 si se callan las LN2F_b) |
  | lLN2T_b (colinérgicas, sin corriente propia) | 2615–3317 | 8–12 |

  - Dato de comparación: las LN pan-glomerulares dan 10,3 Hz 🟡 (Chou 2010).
- **Es un defecto de la tabla de la red** (corriente propia genérica + R genérica en LN grandes), no solo de la Full. Afecta a il3LN6 y a las lLN2F_a, que son red.

### Qué pasa con P2-12

**Queda ABIERTA y cambia de forma.**
- **Demostrado:**
  1. elegir la R de la 3C o la de Salman no cambia A1/A2, porque en este modelo solo cuenta entrada × R;
  2. ni reescalar la entrada ni la τ de Salman dan A1 + A2 con un integrador de umbral fijo;
  3. la combinación corriente propia + R genérica sobreexcita también a otras LN de GABA grandes (il3LN6 a ≈ 105 Hz).
- **«La red no se cambia» deja de sostenerse para las LN de GABA grandes:** il3LN6 y las lLN2F_a son red. Propongo llevar a la tanda 3 una R según el tamaño (o sin corriente propia) para esas LN, con A4 de árbitro.
- **Para la Full:** la pregunta neurona/red (¿falta contraste arranque/reposo en la entrada, o un detector de cambio en la neurona?) no la decide la tanda 1. La deciden:
  - los registros continuos con olor de Salman (tasa de reposo y pico de una Full de R ≈ 46 MΩ);
  - el EPSC publicado en LN (investigador).

### Nota añadida: datos del investigador (commit 2677363)

**Registros continuos de Salman, in vivo y sin corriente** (`lecturas/salman-continuos.md`):
- En reposo, las 7 Full callan: 0 Hz en 6 y 0,09 Hz en N5, a −43…−58 mV.
- Con olor (pulsos de ≈ 1 s, sin marca del estímulo) suben solo **+5…+12 mV** y casi no disparan: 2 disparos en 11 respuestas.

**La red de la copia con R 46 MΩ da casi lo mismo:** +3,5 mV en reposo y +11,5 mV en el pico con olor (§1–§2), con la Full callada en reposo y ≤ 13 Hz con olor. Es decir:
- **con la membrana de Salman, la entrada de la red cuadra en orden de magnitud con lo que reciben sus Full.** Ni sobra ni falta entrada respecto a Salman;
- **el choque está entre los datos:** las Full de Salman (R ≈ 46 MΩ) apenas disparan con olor, y las de Barth-Maron S6E dan 84 Hz de pico. A2 pide una célula que se parezca a la de Barth-Maron, con una R alta como la de la 3C, un umbral bajo o un detector de cambio. No pide la de Salman con más entrada.
- Esto apoya, sin decidir (P2-19), que la Full, para la red, no se arregla con la red. Las LN de GABA grandes (il3LN6, lLN2F_a; §5 iii) siguen siendo un defecto de la tabla de la red.

**EPSC unitaria hacia LN:** no hay ningún dato publicado; el 0,99 pA sigue ⚪. El margen que propone el investigador es de ×0,1 a ×3 ⚪ y habría que declararlo en PLAN-2 §C si se calibra.
