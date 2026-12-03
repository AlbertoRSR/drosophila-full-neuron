# M3 · 2B · F1 Membrana — paso 1 (cálculo pasivo) y predicción del paso 2 (ingeniero, 28/11/2026)

*Plan: `informes/m3-plan-2B.md` §1 (OK REVISOR). σ firmadas por el matemático: `banco/m3/tolerancias.json`, bloque F1.*
- *Cálculo lineal del árbol de la 7178 (283 compartimentos, 497,7 pF) sin canales y sin cola, en el servidor con `nice -n 19 timeout`. Guiones: `ingenieria/m3_f1_arbol.js` (exporta el árbol), `m3_f1_pasivo.py` (ajuste libre) y `m3_f1_acotado.py` (Rm del resto en margen biológico). Resultados: `ingenieria/m3_f1_pasivo.json` y `m3_f1_acotado.json`.*
- *Mismo protocolo y mismo ajuste que las células reales: escalón de 500 ms en el soma, Bessel de 4 polos a 1 kHz, muestreo a 5 kHz, ventana 0,4–450 ms, `ajustar()` de `figuras/m3_salman_pasivo.py`.*
- *Los canales en reposo apenas cuentan: −0,5 nS frente a 18,8 nS de fuga en la v2.*

**Siglas.**
- **Pasivo:** Rm (resistencia de la membrana por superficie, kΩ·cm²; con Cm 1 µF/cm², Rm en kΩ·cm² = τ de esa membrana en ms), R (resistencia de entrada en el soma), τ (constante de tiempo). R_transf: cuántos mV sube un punto por cada nA que entra en otro (MΩ).
- **Variantes:** U (Rm uniforme), T (Rm propia en la zona de disparo, 20–150 µm), S (Rm propia en soma, cuello y tronco, ≤ 66 µm).
- **Zonas del árbol:** «lejos» es el tramo de la zona de disparo a 100–150 µm, donde está el 78 % del sodio. «Ramas» es la entrada sináptica de FlyWire repartida por el árbol.

## 1. Lo que dice la geometría antes de ajustar nada

- **Capacidades:** soma y cuello 7,2 pF; zona de disparo 10,0 pF; ramas 480,5 pF (el 96,5 %).
- **El soma está eléctricamente lejos de casi todo el árbol.** La v2 tiene 18,8 nS de fuga en total, pero R = 193 MΩ (no 53). La resistencia axial del cuello y del tronco limita lo que el soma «ve» del árbol.
- **Para bajar la R del soma a 67 MΩ hay que abrir conductancia cerca del soma** (lo que hacen T y S), o hacer agujerear todo el árbol (U, con Rm 1,6 kΩ·cm²).

## 2. Resultados: las tres membranas contra Salman (regla z)

Real (7 Full, media ± SEM):
- R 67,1 ± 12,5 MΩ;
- τ lenta 49,7 ± 12,1 ms;
- % rápida 70,4 ± 3,6;
- τ rápida 2,7 ms de media geométrica (en log, |z| ≤ 2 quiere decir entre 1,3 y 5,7 ms).

| Variante | Rm cerca / resto (kΩ·cm²) | R (z) | τ lenta (z) | % rápida (z) | τ rápida (z log) | Dos tiempos | Reparto N6, N8 > 1 · N7, n10 < 1 | Subida de la 3C (0,73 / 0,83 / 0,91) |
|---|---|---|---|---|---|---|---|---|
| v2 (referencia) | 26,5 uniforme | 192,9 (**+10,0**) | 22,4 (−2,3) | 55 % (**−4,3**) | 1,10 (−2,5) | sí | ✗ (todas > 1) | 0,74 / 0,84 / 0,94 ✓ |
| **U** | 1,6 uniforme | 67,1 (0) | 1,7 (**−4,0**) | 92 % (**+6,1**) | 0,62 (**−4,0**) | sí | ✗ (todas > 1) | 1,00 / 1,00 / 1,00 ✗ |
| **T libre** | 0,45 / 2 000 (borde) | 107,0 (**+3,2**) | 25,3 (−2,0) | 78 % (+2,2) | 0,83 (**−3,2**) | sí | ✗ (todas > 1) | 0,85 / 0,90 / 0,96 ✓ |
| **S libre** | **0,79 / 383** | **79,6 (+1,0)** | **48,9 (−0,1)** | **73 % (+0,8)** | 0,75 (**−3,5**) | sí | ✗ (todas < 1) | **0,76 / 0,81 / 0,88 ✓** |
| T en margen | 0,58 / 50 (borde) | 107,7 (**+3,2**) | 16,1 (**−2,8**) | 79 % (+2,3) | 0,80 (**−3,3**) | sí | — | 0,89 / 0,94 / 0,99 (borde) |
| S en margen | 1,0 / 50 (borde) | 79,5 (+1,0) | 21,9 (−2,3) | 79 % (+2,3) | 0,62 (**−4,0**) | sí | — | 0,85 / 0,91 / 0,97 ✓ |

**R_transf (MΩ)**, en el orden v2 / T libre / S libre / T en margen / S en margen:

| | v2 | T libre | S libre | T en margen | S en margen |
|---|---|---|---|---|---|
| ramas → lejos | 53 | 51 | **175** | 28 | 65 |
| soma → lejos | 72 | 21 | 62 | 20 | 37 |
| ramas → soma | 50 | 33 | 56 | 23 | 28 |

**Lectura:**
1. **U no sirve:** una membrana uniforme con R 67 MΩ tiene τ 1,6 ms. Confirma con el árbol lo que decía la Tabla 3 del investigador.
2. **S libre es la única que da a la vez R, τ lenta y % rápida** (|z| ≤ 1) y la subida de la 3C. Pero lo hace con el resto del árbol a **Rm 383 kΩ·cm²**: de 18 a 46 veces la de las PN medidas (8,3–20,8 🟢, Gouwens y Wilson 2009) y 8 veces lo más alto que ellos probaron (50). ⚪ fuera de margen biológico. Por eso la R_transf ramas → zona sube 3,3 veces frente a la v2.
3. **Con la Rm del resto en margen (≤ 50), ninguna variante llega a la τ lenta de Salman:** se quedan en el borde, con z de −2,3 a −2,8 («sin decidir»).
4. **La τ rápida falla en todas** (0,6–1,1 ms frente a 1,3–5,7). Es la carga del soma a través de un cuello estrecho, y la geometría la fija. Sensibilidad: con Ri 103 Ω·cm, S libre da 1,53 ms (dentro), pero el % rápido baja al 53 %. **Ri y Cm no la arreglan sin romper otra cosa** (`m3_f1_pasivo.json`, «sensibilidad»).
5. **El reparto célula a célula no sale con una sola pieza variable:** U y T ponen las 7 células por encima de 1; S, las 7 por debajo. La diferencia real entre N6/N8 y N7/n10 no se reproduce moviendo solo la Rm cercana.

**Conclusión del paso 1** (frase de MISION §4.12): **«no ha salido una membrana de dos parámetros que dé a la vez la R, la τ lenta, el % rápido y la τ rápida de Salman y su reparto célula a célula».**
- Condiciones: árbol de la 7178 reducido (283 compartimentos); Cm 1 (y 0,77); Ri 164 (y 103, 266); variantes U, T y S; fuga sin canales; Rm del resto libre (2–2 000) o en margen (8–50).
- Lo más cerca es **S libre** (3 de 4 z, subida de la 3C), a costa de una Rm del árbol fuera de margen.

## 3. Paso 2: qué se corre, y la predicción ANTES

Las dos mejores, cada una con el sodio de la v2 y frente a la v2 como «quitar y poner»:
- **F1-S libre** (0,79 / 383).
- **F1-S en margen** (1,0 / 50).

T queda dominada por S (peor R en las dos versiones).

En las dos, la Rm va fija por clase (no se despeja la R) y E_fuga se despeja para un reposo de −65. Igual en la red, la 3C y Salman, sin derivación especial.

| Corrida (3 semillas, emparejadas con la v2) | Corridas | Predicción F1-S libre | Predicción F1-S en margen |
|---|---|---|---|
| A1 en la red (las 4 Full) | 3 + 3 | **A1 ✗** (P ≈ 0,7): la entrada de las ramas sube la zona 3,3 veces más que en la v2 | **A1 ✓** (P ≈ 0,7): R_transf ramas → zona 65 frente a 53 |
| C, Salman (escalones −100 / −50 pA, sobre 0 y −60 pA) | 3 + 3 | R ≈ 80 MΩ (z +1); τ lenta ≈ 49 ms; τ rápida ≈ 0,8 ms (falla) | R ≈ 80; τ lenta ≈ 22 (sin decidir); τ rápida ≈ 0,6 (falla) |
| B-ΔV a 100 pA (subida de la 3C) | 3 + 3 | fracción ≈ 0,76 / 0,81 / 0,88 (cumple) | ≈ 0,85 / 0,91 / 0,97 (cumple, z ≤ 1,7) |
| Margen (quitar y poner) | 6 | | |
| **Total** | **24 de 40** | | |

- **Qué la tumbaría:**
  - que F1-S libre **calle** en la red (A1 ✓ en las 4 Full y en las 3 semillas): el peso de la entrada sináptica no se rige por la R_transf como cuento;
  - que F1-S en margen dispare en reposo;
  - que, con canales, la R o la τ lenta del protocolo de Salman se alejen más de 15 % del cálculo pasivo.
- **Por construcción:** la R efectiva baja (≈ 80 MΩ) hace que **R8 de B-fiel falle** (meseta ≈ −37 mV con 100 pA frente a −23,6). Está escrito en el plan, §0.2.

**Pieza nueva que necesita firma del biólogo antes de correr:** Rm por clases (soma, cuello y tronco ≤ 66 µm frente al resto), con fuga hacia el reposo.
- F1-S libre lleva una Rm del árbol de 383 kΩ·cm² ⚪, **fuera de margen**: se corre como **prueba de quitar y poner** (¿qué pasa si el árbol casi no tiene fuga?), no como candidata a entregar, salvo que el biólogo lo justifique.
- F1-S en margen (1,0 / 50) es la candidata.

## 4. Firma del biólogo y condiciones (28/11; `informes/m3-biologia-piezas-2B.md`, commit 1f1358a)

- **A, F1-S en margen (1,0 / 50):** firmada como pieza ⚪. **B, F1-S libre (0,79 / 383):** solo como prueba de quitar y poner, porque no hay razón biológica de insecto para una Rm de 18 a 46 veces la de las PN.
- **Condiciones** (cumplidas en el mismo commit que esta sección):
  1. Calibración declarada en `ESTADO-3.md` antes de correr. La R y la τ de C (Salman) salen por construcción y no cuentan como acierto.
  2. Etiqueta para `parametros.json` (se la pasé al técnico): «conductancia de reposo de membrana cerca del soma, hacia K / reposo ⚪; en contra Gouwens y Wilson 2009 (PN); a favor N4 de Salman (1 célula); el dato no dice dónde está».
  3. La τ rápida **solo informa** (puede llevar carga de la pipeta o del puente); no se persigue con Ri ni Cm.
  4. **Choque de R:** ≈ 80 MΩ en el modelo frente a ≥ 174 MΩ en la 3C → **R8 falla por construcción**. Lo activo se toma de Barth-Maron; lo pasivo, de Salman.

## 5. Paso 2: resultados (22 corridas×semilla de 40; 16 trabajos, ninguno perdido)

*Lectura: `ingenieria/m3_f1_tabla.js` → `m3_f1_tabla.json` (red con `bloqueA_m3`; subida como fracción del salto) y `ingenieria/m3_f1_salman.py` → `m3_f1_salman.json` (Salman con el mismo ajuste que las células reales). Archivos: los que lista el banco (DIARIO), corridas `20261128-2004…–2005…`. A = `f1s_margen` (1,0 / 50), B = `f1s_libre` (0,79 / 383), v2 = `v6t_R200_na60_k150`. Semillas 1–3 emparejadas.*

**Red: pico con olor (Hz) por célula y semilla.** En reposo, 0 Hz en todas las células, semillas y modelos. **La v2 con la semilla 1 calla en las 4 Full** (0 Hz): con 3 semillas, el todo o nada de la v2 se ve también entre semillas, no solo entre células (corrección del revisor).

| Full | v2 s1 / s2 / s3 | **A s1 / s2 / s3** | B s1 / s2 / s3 |
|---|---|---|---|
| 7178 | 0 / 98 / 172 | **37 / 38 / 93** | 13 / 13 / 13 |
| 58146 | 0 / 134 / 193 | **101 / 49 / 87** | 13 / 13 / 13 |
| 110077 | 0 / 144 / 186 | **95 / 72 / 78** | 13 / 13 / 13 |
| 115447 | 0 / 0 / 0 | **0 / 0 / 13** | 13 / 13 / 13 |

| Exigencia (regla z) | v2 | **A** | B |
|---|---|---|---|
| A1 | CUMPLE | **CUMPLE** | CUMPLE |
| A2-r (≥ 20 Hz, cada Full) | FALLA (z −5,2) | **FALLA (z −5,2: la 115447)** | FALLA |
| A2-m | CUMPLE (76,4 Hz) | **SIN DECIDIR (54,8 Hz, z −2,4)** | FALLA (13,3) |
| A2-g | FALLA (−10,6) | **FALLA (−6,0)** | «cumple» (todas iguales y casi mudas: no cuenta) |

**Salman, con canales y sin ruido** (z con las σ firmadas; R y τ de A salen por construcción).

| | R (MΩ) | τ lenta (ms) | % rápida | τ rápida (ms) | R+/R− |
|---|---|---|---|---|---|
| Real | 67,1 ± 12,5 | 49,7 ± 12,1 | 70 ± 3,6 | 1,3–5,7 | 1,00 ± 0,03 |
| A, −60 / 0 pA | 80,2 / 80,8 (z +1,1) | 22,2 (z −2,3) | 77 (z +1,9) | 0,63 (z −4,0; solo informa) | 1,01 |
| B, −60 / 0 pA | 80,3 / 81,4 (z +1,1) | 50,2 (z 0,0) | 72 (z +0,3) | 0,78 (z −3,4; solo informa) | 1,02 |

Coincide con el cálculo lineal en un 1–2 %, así que los canales en reposo no cambian el pasivo. **F–I (curva de disparos frente a corriente):** el banco cuenta 16 y 21 disparos a 300 y 350 pA en A (los cruces de −10 mV en el soma no los ven todos, porque en el soma los disparos son pequeños; véase abajo).

**B-ΔV a 100 pA desde −65 (3 s):**
- Disparos: A 5 / 17 / 6; B 12 / 29 / 2; v2 16 / 12 / 15.
- **En A y B el disparo llega al soma con 3–4 mV** (R6 FALLA): la conductancia cercana filtra el disparo antes de que llegue al electrodo.
- **La subida no se puede medir en esta prueba:** hay disparos desde los primeros milisegundos y la meseta lleva ruido. La fracción del salto sale de −0,3 a 0,6, también en la v2 (0,31–0,44 a 30 ms), así que no es la subida pasiva. **El criterio de la subida se toma del cálculo lineal** (§2): A 0,85 / 0,91 / 0,97 y B 0,76 / 0,81 / 0,88, frente a 0,73 / 0,83 / 0,91 ± 0,07; las dos cumplen. Con canales, se medirá con el sodio bloqueado en F4.

**Predicciones del paso 2 (pizarra `n-20261128-1956-ingeniero-f1-hipotesis`):**

| Predicción | Salió | Veredicto |
|---|---|---|
| A: A1 ✓ | A1 ✓ en las 4 Full y las 3 semillas | **acierta** |
| B: A1 ✗ (dispara en reposo) | A1 ✓, y además B casi no responde al olor | **falla** |
| A y B: Salman como el cálculo lineal, τ rápida falla | R 80, τ 22 / 50 ms, τ rápida 0,6–0,8 ms | **acierta** |
| A y B: subida de la 3C cumple | no se puede medir con canales (disparos); en lineal, cumple | no se puede comprobar aquí |

**Por qué falló lo de B:** usé la R_transf **en continua** (ramas → zona, 175 MΩ). La entrada de la red es rápida (decenas de Hz), y con la Rm del árbol a 383 kΩ·cm² (τ de 383 ms) el árbol la integra muy despacio. Lo que cuenta es la transferencia **a la frecuencia de la entrada**, no la de continua. Además, en B la parte de la zona de disparo que está a 20–66 µm queda dentro de la parte «cercana», muy permeable. Para F2: la tabla de transferencia se da también a 10–50 Hz.

## 6. Cierre de F1

Objetivo del plan: «una sola membrana que dé a la vez la R y la τ de Salman, la subida de la 3C y A1».

| Rasgo | **A = F1-S en margen (la que pasa a F2)** |
|---|---|
| R de Salman | CUMPLE (z +1,1) **por construcción** (calibración declarada) |
| τ lenta | SIN DECIDIR (z −2,3); el borde de 50 kΩ·cm² no deja llegar |
| % rápida | CUMPLE (z +1,9) |
| τ rápida | **FALLA** (z −4,0). Era un objetivo escrito antes (plan 2B §1) y se queda como FALLA, con la nota de que podría venir en parte de la pipeta (corrección del revisor, M3-06) |
| Reparto célula a célula | FALLA (las 7 células por debajo de 1) |
| Subida de la 3C | CUMPLE en el cálculo lineal (z ≤ 1,7); con canales, pendiente de F4 |
| A1 | CUMPLE |
| De propina | **respuesta más graduada en la red**: 37–101 Hz en tres Full y 0–13 en la 115447, frente al todo o nada de la v2 (0 o 98–193) |
| En contra | **R6 refuta la conductancia cercana al soma como causa de la R baja** (MISION §4.4; revisor, M3-06). Con A, el disparo llega al soma con **3–4 mV** (z ≈ −12 frente a 29,1 ± 2). Las Full de Salman que disparan, con su R baja, tienen disparos de **22,8 / 23,7 / 30,8 mV** en el soma (pico − umbral, `banco/salman_7full.json`). En las células reales, la R baja convive con disparos grandes; en A, no. Además, R efectiva baja: R8 fallará por construcción (ya escrito) |

**Decisión técnica:**
- **A (F1-S en margen) es la membrana de F2.** Se cierra F1 con 22 de 40 corridas. No sigo buscando membranas: con dos parámetros en margen, el cálculo lineal ya ha dicho lo que da (§2).
- Frase de MISION §4.12, con sus condiciones: «no ha salido una membrana que cumpla a la vez toda la parte pasiva de Salman; condiciones: árbol de la 7178 reducido, Rm por clases (≤ 66 µm / resto), resto 8–50 kΩ·cm², Cm 1, Ri 164».
- B queda como prueba de quitar y poner: **con un árbol casi sin fuga, la Full no responde**. La respuesta de A no viene de «menos fuga en el árbol».
- **Para F2:**
  - la tabla de la regla 4.9 se rehace sobre A, con la columna por tramos y la transferencia a 10–50 Hz;
  - la altura del disparo en el soma (3–4 mV) se mira desde el principio, porque con A el soma casi no ve el disparo.

## 7. Condiciones del OK REVISOR F1 (`informes/m3-revision-F1.md` §3–4; M3-06)

1. **R6 → membrana A, refutada como causa de la R baja** si no se arregla (escrito en §6 y en la tabla «qué pieza produce cada rasgo» de `m3-tolerancias.md` §3).
2. **R6 entra en la regla de parada de F2:** cada opción de sodio sobre A mide R6 desde la primera corrida. **Si la prueba de quitar y poner del sodio cercano no lleva R6 a |z| ≤ 3 (≈ 23 mV o más), F1 se reabre** con las 18 corridas que le quedan y no se empieza la rejilla de (ii).
3. **La tabla de la regla 4.9 se hace sobre A** antes de cribar: `ingenieria/m3_f2_tabla_f1.js` → `m3_f2_tabla_f1.json`, y la transferencia en `m3_f2_transf.py` → `m3_f2_transf.json`.
