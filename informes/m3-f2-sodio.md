# M3 · 2B · F2 Sodio — tabla de la regla 4.9 sobre la membrana A y predicción de la prueba del sodio cercano (ingeniero, 28/11/2026)

*Sin simular. Membrana A = F1-S en margen (`candidatos/f1s_margen`: Rm 1,0 kΩ·cm² hasta 66 µm y 50 en el resto; R ≈ 81 MΩ). Plan: `informes/m3-plan-2B.md` §2, con las condiciones del OK REVISOR F1 (M3-06, `informes/m3-f1-membrana.md` §7). Guiones: `ingenieria/m3_f2_tabla_f1.js` → `m3_f2_tabla_f1.json` (estado estacionario de la célula con canales, por tramos, contexto 3C) y `ingenieria/m3_f2_transf.py` → `m3_f2_transf.json` (árbol linealizado a −65: transferencia y atenuación en frecuencia).*

**Siglas.**
- h·s: sodio disponible.
- Tramos de la zona de disparo: 20–40, 40–66, 66–100 y 100–150 µm del soma.
- Pliegue: punto de la curva corriente–voltaje del soma en el que deja de haber reposo estable, calculado con la inactivación lenta (s) congelada.
- I_reg: corriente de sodio que se regenera en un tramo bajo el escalón (g disponible · m³∞ · (E_Na − V)).
- R6: altura del disparo en el soma.
- Transferencia |Z|: cuántos mV sube un sitio por cada nA que entra en otro, a una frecuencia dada.

## 1. Transferencia y atenuación (lo que F1 enseñó a mirar)

| | Membrana A, 0 / 10 / 50 Hz | v2, 0 / 10 / 50 Hz |
|---|---|---|
| ramas → tramo lejano (100–150 µm), MΩ | 68 / **28** / **6,4** | 56 / **28** / **6,4** |
| soma → tramo lejano | 40 / 20 / 6,0 | 78 / 41 / 11 |
| ramas → soma | 29 / 13 / 3,2 | 54 / 27 / 5,8 |
| soma (entrada) | 81 / 66 / 55 | 201 / 141 / 96 |

**Atenuación del voltaje de cada tramo al soma, a 300 Hz** (≈ la de un disparo):

| Tramo | A | v2 |
|---|---|---|
| 20–40 µm | 0,90 | 0,98 |
| 40–66 µm | 0,70 | 0,87 |
| 66–100 µm | 0,29 | 0,37 |
| 100–150 µm | **0,022** | 0,028 |

**Lectura:**
1. **La entrada de la red llega igual a la zona lejana con A que con la v2** a 10–50 Hz. Por eso A responde en la red. La transferencia en continua (68 frente a 56) engañaba; lo mismo pasó con la versión B de F1.
2. **Por qué R6 da 3–4 mV con A:** el disparo nace en el tramo lejano. En el tronco cercano, que es muy permeable, el sodio no regenera. Desde 100–150 µm llega al soma × 0,02–0,04: de un disparo de ≈ 100 mV quedan unos 3 mV, lo medido. **Si naciera en 20–40 µm, llegaría al soma × 0,9.**

## 2. Tabla de la regla 4.9 sobre A

g_Na 60 / Kdr 150 nS/pF salvo donde se dice. Robustez: cambio de h·s en la zona con el reposo a −62 / −68. Escalón de +100 pA con la s congelada. R efectiva «0» = no se pudo calcular (inestable o sin converger).

| Opción | h·s zona −65 | Robustez | Pliegue desde −65 (s congelada) | I_reg con +100 pA desde −65 | ¿Estable a −45,3? (R, I_b) | I_reg con +100 pA desde −45,3 (b) |
|---|---|---|---|---|---|---|
| TEH1 (v2) | 0,707 | −12,3 / +10,2 ✗ | −50,0 mV, **+155 pA** | 16 pA | sí (79 MΩ, 244 pA) | 69 |
| (ii) −49,5 · g 30 | 0,926 | −3,0 / +2,2 | +192 pA | 10 | sí (92, 229) | 61 |
| **(ii) −49,5 · g 60** | 0,924 | −3,2 / +2,2 | **+129 pA** | 23 | **sí (120, 201)** | 113 |
| (ii) −49,5 · g 120 | 0,922 | −3,6 / +2,4 | no converge desde −58 | 79 | no | — |
| (ii) −44,5 · g 30 | 0,959 | −1,6 / +1,2 | +188 | 10 | sí (119, 217) | 49 |
| (ii) −44,5 · g 60 = **(i)** | 0,959 | −1,7 / +1,2 | +125 | 25 | **no** | — |
| (ii) −44,5 · g 120 | 0,957 | −2,0 / +1,3 | no converge desde −58 | 62 | no | — |
| (ii) −39,5 · g 30 | 0,974 | −1,0 / +0,7 | +187 | 10 | sí (264, 203) | 69 |
| (ii) −39,5 · g 60 | 0,974 | −1,1 / +0,8 | +124 | 25 | no | — |
| (ii) −39,5 · g 120 | 0,973 | −1,3 / +0,8 | no converge desde −58 | 52 | no | — |
| (iv) Wang + KCNQ 0,8 | 0,959 | −1,7 / +1,2 | +150 | 21 | no | — |
| (iv) Wang + KCNQ 1,2 | 0,960 | −1,6 / +1,1 | +164 | 19 | no | — |
| (iv) Wang + KCNQ 1,6 | 0,960 | −1,6 / +1,1 | +178 | 18 | sí (129, 219) | 171 |
| **sodio cercano (20–66 µm), −49,5** | 0,926 | −4,3 / +2,8 | **+104 pA** | **46** | **sí (129, 172)** | 100 |
| sodio cercano, TEH1 | 0,711 | −16,7 / +13,3 ✗ | +123 | 27 | sí (77, 243) | 83 |

**Por tramos** (sodio disponible en reposo y voltaje bajo el escalón desde −65):
- **Zona completa (ii) −49,5 · g 60:** 55 / 67 / 163 / 267 nS. El escalón deja los cuatro tramos en −56,6 / −57,3 / −58,0 / −59,7 mV, con I_reg 3,5 / 3,6 / 7,8 / 8,5 pA. El sodio está sobre todo lejos (267 nS), donde cada pA del soma llega peor.
- **Sodio cercano −49,5:** 229 / 278 / 46 / 0 nS. Bajo el escalón, −54,8 / −55,6 / −56,0 mV, con I_reg 21 / 21 / 3 pA. **Hay el doble de corriente regenerativa y el pliegue baja de +129 a +104 pA.**
- Densidad del sodio cercano para el mismo total (597 nS): **g_Na 249 y Kdr 623 nS/pF** en 20–66,5 µm (factor 4,15) ⚪. Es alto, del orden de un segmento inicial de mamífero; se declara.

**Lectura de la tabla:**
- **Con A todo es menos excitable desde el soma:** el pliegue sube de +53 pA (v2) a +125–190.
- **Solo dos opciones son a la vez robustas, estables a −45,3 (R1, R2) y con g_Na 60:** (ii) −49,5 y **el sodio cercano a −49,5**.
- (i), −39,5 · g 60 y las de g 120 son inestables a −45,3: por la regla de parada (M3-05) no pueden cumplir R1 y R2.
- (iv) solo es estable con 1,6 nS/pF de KCNQ ⚪.

## 3. Prueba de quitar y poner del sodio cercano (corrección 3 del revisor; condición 2 de M3-06)

**Qué:** misma membrana A, s∞ −49,5 (Wang desplazada −5 mV), g_Na total 597 nS y Kdr atado. **Zona completa** (20–150 µm, 60 / 150 nS/pF) **frente a sodio cercano** (20–66,5 µm, 249 / 623 nS/pF). Se quita y se pone solo el reparto.

**Corridas (5, PARTE=F2-ii, dentro del tope de 70 de (ii)):**

| # | Prueba | Candidato | Corridas | Para qué |
|---|---|---|---|---|
| 1 | Salman sin ruido, −60 pA | cercano | 1 | R6 (pico − base), F–I |
| 2 | Salman sin ruido, −60 pA | zona completa | 1 | R6, F–I |
| 3 | red, semilla 1 | cercano | 1 | A1, A2 por célula, A2-g |
| 4 | red, semilla 1 | zona completa | 1 | ídem |
| 5 | B-fiel, manera b (I_b 172 pA), 100 pA, semilla 1 | cercano | 1 | R1, R2, R6 |

**Predicción (antes):**

| Rasgo | Zona completa (−49,5) | **Sodio cercano (−49,5)** |
|---|---|---|
| R6 en Salman (soma) | **3–6 mV** (nace lejos, × 0,02–0,04) | **25 mV (18–35)**: nace a 20–66 µm, × 0,7–0,9. P(≥ 23 mV) ≈ 0,6 |
| Primer disparo en Salman | 150–200 pA | 100–150 pA (pliegue +104 frente a +129) |
| A1 en la red | ✓ | ✓ (P ≈ 0,85) |
| A2 en la red | como A con TEH1 (picos 40–100 Hz en tres Full) | más bajo: la entrada de las ramas llega peor cerca del soma (≈ 13–20 MΩ a 10 Hz, frente a 28 en el tramo lejano) |
| A2-g (la 115447) | ✗ | **✗** (P ≈ 0,75): con una semilla no cambia de clase |
| B-fiel b 100 pA | — | R1 ✓ y R2 ✓ (estable, 129 MΩ); 0–3 disparos; R8 ✗ (meseta ≈ −33 mV) |

**Qué la tumba y qué se decide:**
- **Si el sodio cercano da R6 < 23 mV en Salman o en B-fiel** (|z| > 3; con < 15 mV, sin duda): la conductancia cercana se come el disparo también allí. **Membrana A refutada → F1 se reabre** (18 corridas) y no se empieza la rejilla (M3-06).
- **Si da R6 ≥ 23:** la membrana A sobrevive con el sodio cerca del soma. La rejilla de (ii) se hace con ese reparto. Que el reparto mande más que la V½ se apunta en MISION §9.
- Si la zona completa da R6 ≥ 15 mV, mi cuenta de atenuación está mal.

## 4. Resultado de la prueba del sodio cercano (4 de 5; B-fiel pendiente por un fallo de código en bfiel.js)

*Archivos:*
- *`salman_v6_f2_cerca49_h-60_elegir_opc-SIG_NS0_20261128-202244-e9c032.json` y `…f2_zona49…-8fb7ff.json`;*
- *`integrar_f2_cerca49_o1000_s1_elegir_20261128-202244-88c9d8.json` y `integrar_f2_zona49_…-c71a01.json`.*

*Zona completa y sodio cercano: g_Na total 597 nS, s∞ −49,5, membrana A. Densidades del sodio cercano: Na 249 y Kdr 623 mS/cm² ⚪ (Kdr atado). Con 1 semilla, A2 y A2-g solo informan (condición 3 del biólogo).*

**Salman sin ruido, −60 pA: altura del disparo en el soma.** Mediana de los disparos del barrido; entre paréntesis, el primero.

| | Zona completa (20–150 µm) | Sodio cercano (20–66,5 µm) | Real |
|---|---|---|---|
| Primer barrido con disparos | 250 pA (40 disparos) | 200 pA (28) | — |
| Pico − umbral | 21–24 mV (1.º 35–43) | 30–40 mV (1.º 58–61) | Salman 22,8 / 23,7 / 30,8 |
| Pico − base previa | 27–36 mV (1.º 49–52) | 38–47 mV (1.º 71–95) | 3C 29,1 ± 2 (R6) |
| R (MΩ) | 82,3 | 84,1 | 67 ± 12,5 |

**Red, semilla 1. Pico con olor (Hz):**

| Full | Zona completa | Sodio cercano |
|---|---|---|
| 7178 | 171 | 0 |
| 58146 | 174 | 0 |
| 110077 | 174 | 0 |
| 115447 | **156** | 0 |

Reposo: 0 Hz en las 8 células de los dos repartos.

**Frente a la predicción** (pizarra `n-…-ingeniero-sodio-cercano-hipotesis`):

| Predicción | Salió | |
|---|---|---|
| Zona completa: R6 3–6 mV (el disparo nace lejos) | 21–36 mV | **falla** |
| Sodio cercano: R6 25 mV (18–35) | 30–47 (por encima de 35 en la medida «base»; condición 1 del biólogo: también va en contra, no es victoria) | **falla por alto** |
| A1 ✓ en los dos | ✓ en los dos | acierta |
| A2-g ✗ en los dos | zona completa: la 115447 responde (156 / 173 = 0,90, dentro de 0,4–1,0); sodio cercano: no responde ninguna Full | **falla** en la zona completa; acierta en el cercano |

**Por qué fallé, y qué quiere decir:**
1. **Los 3–4 mV de R6 en F1 no eran de la membrana: eran del sodio TEH1.** Con la s∞ de TEH1 (V½ −60,2), el sodio del tronco cercano está inactivado a los voltajes por los que pasa el soma. Solo podía disparar el tramo lejano, y desde allí el disparo llega × 0,02.
   - Con la s∞ −49,5, el tronco cercano tiene sodio (h·s ≈ 0,9 a −65) y el disparo nace cerca.
   - La cuenta de atenuación era correcta. Lo que puse mal fue **dónde nace el disparo**, porque lo deduje del TEH1.
2. **Condición 2 del OK REVISOR F1** (corregido según la revisión de F2, §4.1). Con la zona completa y la s∞ −49,5, R6 da una **mediana de 14–19 mV sobre el umbral en trenes de ≈ 80 Hz**, pero **el primer disparo da 35–43 mV, dentro del margen de los primeros disparos reales (22,8–41,4)**. Sobre la base: mediana 22–27 y primero 49–52, frente a 29,1 de la 3C, que son disparos sueltos. **La condición 2 se juzga con el primer disparo:** se cumple. **La membrana A no queda refutada por R6.** La pieza que lo producía era la s∞ de TEH1, que ya refutaban R7 y R8. F1 **no** se reabre.
3. **El sodio cercano mata la respuesta a la red** (las 4 Full a 0). La entrada de las ramas llega peor cerca del soma (§1) y no hay sodio lejos. Además, sus disparos son demasiado grandes en el soma. **Conclusión: el reparto cercano no sirve. La zona completa se queda.** No hay que apuntarlo en §9.
4. **La 115447 responde con la zona completa y la s∞ −49,5** (156 Hz, el 90 % de las otras), en 1 semilla. Es lo que pide A2-g. Pero las cuatro van a 156–174 Hz y el pico medio pasa del real (83,5 ± 9). La rejilla de (ii) tiene que bajarlo: g_Na 30 y V½ −44,5 / −39,5.

## 5. Rejilla de (ii): diseño, presupuesto e identificación (PENDIENTE de la revisión corta; no se lanza)

**Puntos:** membrana A, sodio en toda la zona (20–150 µm), Kdr = 2,5·g_Na. V½ de s∞ {−49,5; −44,5; −39,5} (s1 y s2; k 5,6) × g_Na {30; 60; 120} nS/pF. El punto (−44,5; 60) es la opción (i).

**Qué decide (con el matemático; M3-05 y M3-06):**
- **A1** (≤ 1 Hz en reposo, por célula).
- **A2-r** (≥ 20 Hz, cada Full).
- **A2-g** (la 115447 entre el 40 y el 100 % de las otras).
- **A2-m** (83,5 ± 9).
- **R1 y R2 de B-fiel** (estabilidad a −45,3).
- **R6** (altura en el soma, pico − umbral, en Salman sin ruido; y pico − base en B-fiel).
- **Robustez** (cuenta estacionaria, < 10 %).
- **Parada (M3-05):** un punto con |z| > 3 ya medido en cualquiera de esos rasgos no «cumple». R3–R5, R7 y R8 solo son comprobación.

**Identificación con dos ecuaciones** (propuesta al matemático):
1. **La red, desde −65**, fija g_Na × (h·s del tramo que despolariza la entrada de las ramas, sobre todo el lejano). A −65, s∞ vale 0,94 / 0,975 / 0,99 para las tres V½: casi lo mismo. **La red fija sobre todo g_Na.**
2. **B-fiel, desde −45,3**, fija g_Na × (h·s del tramo cercano, que es el que despolariza el soma). A −45,3, h·s vale 0,23 / 0,38 / 0,52: cambia un factor 2,3. **B-fiel fija sobre todo la V½.**
3. Las dos ecuaciones quedan casi separadas: con la red se elige g_Na y con B-fiel la V½. Se escriben con los valores por tramo de §2, no con la fórmula del soma.

**Estabilidad a −45,3 en la tabla (§2):** estables (−49,5; 30), (−49,5; 60), (−44,5; 30) y (−39,5; 30). Inestables los otros cinco: R1 y R2 deberían fallar allí (se confirma con 1 semilla).

**Presupuesto, frente al tope de (ii) = 70:**

| Bloque | Corridas×semilla |
|---|---|
| Ya gastado (quitar y poner: 4 hechas + la B-fiel que falta) | 5 |
| Red, 3 semillas × 9 puntos (el (−49,5; 60) ya tiene la semilla 1) | 26 |
| Salman sin ruido (R6), 1 × 8 puntos (el (−49,5; 60) está hecho) | 8 |
| B-fiel, manera b, 100 pA, 3 semillas en los 4 puntos estables | 12 |
| B-fiel, 1 semilla en los 5 inestables (confirmar R1 y R2) | 5 |
| **Total** | **56 de 70** (margen 14: ampliar g_Na a 15 o 240 si la mejor queda en el borde) |

Mantenimiento de la manera b (estado estacionario, soma a −45,3; §2): (−49,5; 30) 229,0 pA; (−49,5; 60) 201,2; (−44,5; 30) 216,9; (−39,5; 30) 203,3. En los inestables, la I_b del cálculo no deja la célula quieta: se corre con ella y se mira.

**Predicción (antes):**

| Punto | A1 | Pico medio (Hz) | La 115447 | R1/R2 | R6 (pico − umbral) |
|---|---|---|---|---|---|
| −49,5 · 30 | ✓ | **70–110** | responde en 2 de 3 (P ≈ 0,5) | ✓ | 15–22 (menos sodio) |
| −49,5 · 60 | ✓ | 150–175 (✗ por alto) | responde | ✓ | 21–24 (medido) |
| −49,5 · 120 | riesgo (P ✗ ≈ 0,5) | > 180 | responde | ✗ | > 30 |
| −44,5 · 30 | ✓ | 80–120 | responde en 2 de 3 | ✓ | 15–22 |
| −44,5 · 60 (i) | ✓ | 150–180 | responde | ✗ (ya refutada en la 1.1) | 21–26 |
| −44,5 · 120 | riesgo | > 180 | responde | ✗ | > 30 |
| −39,5 · 30 | ✓ | 80–120 | responde en 2 de 3 | ✓ (R 264) | 15–22 |
| −39,5 · 60 | ✓ | 150–180 | responde | ✗ | 21–26 |
| −39,5 · 120 | riesgo | > 180 | responde | ✗ | > 30 |

- **Mejor esperado:** g_Na 30 con V½ −44,5 o −39,5. Si R6 se queda por debajo de 23 mV con g_Na 30, el punto bueno estará entre 30 y 60: se usa el margen con g_Na 45.
- **Qué la tumba:**
  - que con g_Na 30 el pico siga > 130 Hz, o que la 115447 calle en las 3 semillas: la red no fija g_Na como cuento;
  - que algún punto «inestable» se quede quieto a −45,3 en B-fiel.

## 6. Correcciones de la revisión de la rejilla (`informes/m3-revision-F2.md` §4; M3-07), antes de lanzar

1. **R6** se da siempre como **primer disparo** (el que se juzga, como en las células reales) y **mediana del tren**. **Predicción nueva:** en B-fiel, el primer disparo puede salir a ≈ 50 mV sobre la base frente a 29,1 ± 2. **R6 de B-fiel puede fallar por alto.**
2. **La F–I de Salman entra en la regla de parada**, junto a R6. Ejemplo: la zona completa (−49,5; 60) da 40 disparos en 0,5 s a 250 pA, y la real da 0–11. Es un |z| enorme medido sobre la pieza: con esa F–I, el punto no cumple.
3. **Identificación con B-fiel:** usa **R1 y R2** (la frontera entre estable e inestable a −45,3) y **R6**. **R4 y R7 no se usan para elegir** (M3-05). La firma el matemático.
4. **Fila (−44,5; 60) = (i):** «refutada con la membrana v2 en la 1.1; aquí se vuelve a medir con la membrana A».
5. **B-fiel con 1 semilla en los puntos inestables.** Si alguno se queda quieto a −45,3, se le añaden 2 semillas (sale del margen de 14) antes de contarlo como estable.

**Al leer:** A2-r y A2-g célula a célula, y la 115447 semilla a semilla. En las condiciones de toda frase de resultado, **Kdr atado a 2,5·g_Na**. Con 3 semillas A2-r es indulgente: 2 de 3 da z −1,35 (cumple) y 1 de 3, z −3,3 (falla). Se dice cada vez que se use (matemático).

**Elección (matemático, commit 9132d57):** en conjunto, no por fila y columna.
- Fuera todo punto con |z| > 3 en un rasgo que decide.
- Entre los que quedan, la menor suma de excesos de A1, A2-r, A2-g, A2-m, R1, R2, R6 (B-fiel), R6 (Salman) y F–I.
- Si A2-m cae entre dos g_Na, margen con g_Na 45, interpolando A2-m frente a ln g_Na.
- Sin elegir.js con 3 semillas. Si dos quedan empatados, pasan los dos a la Fase 3.
- R6 de Salman con σ 4,4 mV: cumple entre 17,0 y 34,5 mV.
- **La elección se hace después de la revisión.**

## 7. Estabilidad LINEAL a −45,3 (añadido 2026-11-28 20:36, con la rejilla ya lanzada y ANTES de sus resultados)

**Por qué:** el sodio cercano «estable» de §2 (R efectiva +129 MΩ en continua) dispara sin parar en la espera de B-fiel (575 disparos). Una pendiente I–V positiva no basta: el punto fijo puede tener un par complejo inestable. **Corrección de método:** autovalores del jacobiano de la célula entera (283 voltajes + 1 088 compuertas) en el punto fijo con la I_b en el soma. Guiones: `ingenieria/m3_estabilidad.js` y `.py`; resultados en `ingenieria/m3_estabilidad_res/`.

**Validación con casos ya simulados:**
- v2 a −45,3 con 98,9 pA: **estable** (el montaje: quieta).
- v2 a −65: estable.
- Sodio cercano con 172,3 pA: **inestable**, par complejo (+0,0056 /ms). La simulación: dispara en la espera. ✓
- Los autovalores en −0,00027 /ms son la s2 (1/3 580 ms).

**Rejilla, a −45,3 con su I_b:**

| Punto | Tabla §2 (continua) | **Estabilidad lineal** |
|---|---|---|
| −49,5 · 30 | estable | **estable** |
| −49,5 · 60 | estable | **INESTABLE** (par complejo, +0,0081 /ms) |
| −49,5 · 120 | inestable | sin punto fijo con esa I_b en corriente fija |
| −44,5 · 30 | estable | **estable** |
| −44,5 · 60 (i) | inestable | sin punto fijo |
| −44,5 · 120 | inestable | sin punto fijo |
| −39,5 · 30 | estable | **INESTABLE** (autovalor real +0,0034 /ms, cerca de un pliegue; residuo del punto fijo 0,003 mV/ms) |
| −39,5 · 60 | inestable | sin punto fijo |
| −39,5 · 120 | inestable | sin punto fijo |

**Predicción corregida para R1 y R2 de B-fiel:** solo **(−49,5; 30) y (−44,5; 30)** se quedan quietos a −45,3. Los otros 7 disparan en la espera o no llegan.
- Los 3 semillas de B-fiel puestos en (−49,5; 60) y (−39,5; 30) confirman que fallan. No se quitan: ya están en la cola.
- Si la rejilla me lleva la contraria en algún punto, la cuenta lineal falla y se dice.

## 8. Resultado de la rejilla de (ii) (2026-11-28 20:47; 57 de 70 corridas×semilla, ningún trabajo perdido)

*Lectura: `ingenieria/m3_f2_rejilla_tabla.py` → `m3_f2_rejilla_tabla.json`. Lista de archivos: `banco/registros/m3/f2_rejilla.md` (banco). Condiciones: membrana A (Rm 1,0 / 50), sodio en toda la zona (20–150 µm), s∞ de Wang desplazada (k 5,6), **Kdr atado a 2,5·g_Na**, reposo −65, 3 semillas en la red. Con 3 semillas, A2-r es indulgente: 2 de 3 da z −1,35 y 1 de 3, z −3,3. R6 en Salman: primer disparo, pico − umbral, frente a 25,8 ± 4,4.*

| V½ · g_Na | A1 | A2-r | A2-m (Hz, z) | A2-g | Pico de la 115447, s1 / s2 / s3 | R6 Salman, primero (z) | F–I Salman | B-fiel sin ruido: ¿quieta a −45,3? | B-fiel con ruido: R1 (disparos antes del escalón) |
|---|---|---|---|---|---|---|---|---|---|
| −49,5 · 30 | ✓ | ✗ (−5,2) | 16 (−6,9) | ? | 0 / 0 / 0 | 5,5 (−4,6) | dentro | sí | 2 / 1 / 3 ✗ |
| −49,5 · 60 | ✓ | ✓ | 155 (+4,9) | ✓ | 156 / 156 / 171 | 43,2 (+4,0) | **fuera** | **no** (93 disparos) | 10 / 8 / 43 ✗ |
| −49,5 · 120 | **✗** | ✓ | 231 (+8,9) | ✓ | 254 / 276 / 242 | 68,7 (+9,8) | fuera | no (−32 mV) | 19 ✗ |
| −44,5 · 30 | ✓ | ✗ (−5,2) | 15 (−7,2) | ✓ | 13 / 0 / 13 | **22,5 (−0,7)** | dentro | **sí** | 6 / 2 / 5 ✗ |
| −44,5 · 60 (i) | ✓ | ✓ | 163 (+5,4) | ✓ | 177 / 174 / 177 | 50,3 (+5,6) | fuera | no (−35 mV) | 6 ✗ |
| −44,5 · 120 | **✗** | ✓ | **91 (+0,6)** | ✓ | 140 / 135 / 133 | 70,1 (+10,1) | fuera | no | 9 ✗ |
| −39,5 · 30 | ✓ | ✗ (−5,2) | 15 (−7,1) | ✓ | 13 / 0 / 16 | **23,8 (−0,4)** | dentro | casi (−45,5; 12 disparos) | 5 / 3 / 7 ✗ |
| −39,5 · 60 | **✗** | ✓ | 151 (+4,7) | ✓ | 162 / 160 / 166 | 52,6 (+6,1) | fuera | no (−29 mV) | 6 ✗ |
| −39,5 · 120 | **✗** | ✓ | 127 (+3,2) | ✓ | 125 / 125 / 125 | 70,7 (+10,3) | fuera | no | 1 ✗ |

**Lectura:**
1. **Ningún punto sobrevive a la regla de parada** (cada uno tiene al menos un |z| > 3 en un rasgo que decide):
   - g_Na 30 cae por A2-r y A2-m (no responde en la red);
   - g_Na 60, por A2-m, la F–I y R6 alto;
   - g_Na 120, por A1.
2. **El salto está entre g_Na 30 y 60:** A2-m pasa de 15 a 155–163 Hz, la F–I de «dentro» a «fuera» y R6 de 22–24 a 43–53 mV.
   - Respecto a g_Na **sigue siendo un interruptor**. Pero ya no lo es entre células: con g 60, **la 115447 responde como las otras** (A2-g ✓, por primera vez en la misión).
3. **Estabilidad lineal (§7) frente a B-fiel sin ruido:** −49,5/30 y −44,5/30 quietas ✓; −49,5/60 dispara ✓; −39,5/30 «casi» (12 disparos, −45,5) ✓. **La cuenta lineal acierta las cuatro.**
4. **R1 falla en todos los puntos con el ruido** de la 3C (de 1 a 43 disparos antes del escalón), también en los estables. Con R ≈ 80 MΩ y la misma σ del ruido en mV, el margen hasta el umbral desde −45,3 es corto.
5. **Mi predicción de la rejilla falla donde importaba:** esperaba 70–110 Hz con g_Na 30 y salen 15. Acierto el resto: g 60 por alto, g 120 por A1 y la estabilidad.

**Regla de cierre del matemático (c):** A2-m cae entre g_Na 30 y 60. Interpolando A2-m frente a ln g_Na, el valor real (83,5) queda en **g ≈ 42**.
- Toca el margen con **g_Na 45** en la columna buena: **V½ −44,5**, con R6 ✓ y estable sin ruido a g 30.
- Coste: 3 red + 1 Salman + 3 B-fiel = **7 → 64 de 70**.
- **No lo lanzo:** es una elección de punto y va tras la revisión (M3-07).
- Predicción si se corre: A2-m entre 15 y 160 con mucha varianza entre semillas (interruptor respecto a g_Na; P de caer en banda ≈ 0,3), la 115447 a veces sí y a veces no, y R1 ✗ con ruido.

**Frase de MISION §4.12 para (ii), si g 45 tampoco sale:** «no ha salido con la V½ de la inactivación lenta en −49,5…−39,5 y g_Na 30–120».
- Condiciones: membrana A, Kdr atado, reposo −65, sodio en toda la zona, sin potasios de reposo.
- Lo que bloquea: **R1 con ruido** en todos los puntos, y el salto de A2-m entre g_Na 30 y 60.

## 9. g_Na 45 en V½ −44,5 (M3-08; predicción 2026-11-28 20:52, antes de correr)

- Mantenimiento para −45,3 (manera b), por estado estacionario: **I_b = 179,4 pA**.
- **Estabilidad lineal:** inestable, con un autovalor real **+0,087 /ms** (silla). Las de g_Na 30 eran estables y las de 60, inestables.
- **Predicción (3 semillas en la red, Salman sin ruido, B-fiel manera b a 100 pA):**
  - A2-m ≈ 100 Hz con mucha varianza entre semillas (15–165); P de quedar dentro (65,5–101,5) ≈ 0,3;
  - la 115447 responde en 2 de 3 (P ≈ 0,5); A1 ✓;
  - en Salman, la F–I fuera (P ≈ 0,6) y R6 del primer disparo ≈ 36 mV (z ≈ +2,3);
  - **B-fiel: no se aguanta a −45,3 ni sin ruido** (R2 ✗, R1 ✗; P ≈ 0,85).
- Si A2-m cae en banda: sensibilidad con g_Na ±10 % (40,5 y 49,5). Predigo un cambio de A2-m de más del 50 %, es decir, sin robustez.

### 9.1 Resultado de g_Na 45 y R6 de B-fiel con el ruido nuevo (2026-11-28 21:08; 66 de 70)

*Archivos:*
- *`integrar_f2r_0_g45_o1000_s{1,2,3}_elegir_20261128-205915-{939219,5ae4ff,266193}.json`;*
- *`salman_v6_f2r_0_g45_h-60_elegir_opc-SIG_NS0_20261128-205915-56aa2c.json`;*
- *`f2c_bfiel_f2r_0_g{45,30,60}_…RUIDO_BFIELttx45…_20261128-20591{4,5}-{8763c9,aee99c,811ad2}.json`.*

*Ruido de B-fiel calibrado con TTX a 1,4 mV a −45,3 (⚪, técnico ac56565).*

**Red, g_Na 45** (pico con olor, Hz; reposo 0 en todas):

| Full | s1 | s2 | s3 |
|---|---|---|---|
| 7178 | 73 | 73 | 73 |
| 58146 | 75 | 75 | 75 |
| 110077 | 75 | 75 | 75 |
| **115447** | **83** | **72** | **78** |

**A1 ✓, A2-r ✓ (3 de 3 en cada Full), A2-m 74,7 Hz ✓ (z ≈ −1,0), A2-g 1,04 ✓.** Es el primer punto de la misión que cumple el bloque A entero, con 3 semillas.

**Salman sin ruido, g_Na 45** (R 81,7 MΩ):

| ΔI | Disparos (real como mucho) | R6 primero / mediana (mV, pico − umbral) |
|---|---|---|
| 150–200 pA | 0 | — |
| 250 pA | 13 (9) | **39,0** (z +3,02) / 15,0 |
| 300 pA | 19 (10) | 28,7 / 14,3 |
| 350 pA | 26 (11) | 28,8 / 10,8 |

- **F–I fuera** (de 1,4 a 2,4 veces la envolvente real).
- **R6 de Salman (corregido, revisión de F2 §7.2.1):** el «z +3,02» comparaba el **primer** disparo del modelo con la **media** de los disparos reales. Comparando lo mismo con lo mismo:
  - primer disparo frente a primer disparo real (41,4 / 25,4 / 22,8; media 29,9, DE 9,9): **z ≈ +0,9**;
  - mediana frente a mediana (15,0 frente a 25,8 ± 4,4): **z ≈ −2,4**.
  - R6 de Salman **solo refuta por abajo** (que la membrana no se coma el disparo); por arriba, informa (MISION §2.1 C; M3-09). **No tumba g45.**

**B-fiel con el ruido nuevo** (manera b, 100 pA):

| Punto | Sin ruido: ¿quieta a −45,3? | Con ruido: R1 (disparos antes) | Disparos en la espera | R6, 1.º sobre la base / media |
|---|---|---|---|---|
| −44,5 · 30 | sí (−45,30) | 3 | 72 | 27,1 / 8,6 |
| **−44,5 · 45** | **no** (−47,7; 31 disparos en la espera) | 4 / 4 / 15 | 121 / 98 / 92 | 32,2 / 24,0 / 19,0 · media 13–18 |
| −44,5 · 60 | no (−35,5) | 6 | 111 | 11,5 / 8,1 |

- La DE antes del escalón sale de 3,5–6,7 mV: lleva dentro los disparos de la espera, no es solo ruido.
- **R6 de B-fiel según la regla (`D14_altura_soma`, la media de los disparos del escalón, como el dato):** 16,6 / 12,9 / 17,5 mV frente a 29,1 ± 2 → **FALLA (z ≈ −6)** (corrección §7.2.2). El primer disparo de cada semilla (32,2 / 24,0 / 19,0) explica por qué la media sale baja: los disparos de un tren son más bajos. Pero eso no es la regla.
- **R1 falla por la pieza, no por el ruido** (corrección §7.2.3). Con el ruido real (1,4 mV con TTX), R1 sigue fallando en g45 y también en g30, que da 72 disparos en la espera aunque sin ruido estaba quieta. El margen hasta el umbral a −45,3 es pequeño. **En (iii) y (iv), R1 cuenta.**
- **La respuesta de g45 no es graduada** (corrección §7.2.4; revisor §7.1): cada Full da **una ráfaga fija de 7 disparos a ≈ 100 Hz** entre los 18 y los 100 ms del olor y luego calla; la 115447 da la misma ráfaga. A2-m (74,7) y A2-g (1,04) cumplen por la regla, pero por la cuenta de disparos de la ráfaga (7 en ≈ 75 ms dan 75 Hz con la Hanning de 150 ms), no porque la respuesta sea graduada. **No se presenta como «responde como la real».**

**Frente a la predicción** (pizarra `n-…-ingeniero-g45-hipotesis`):

| Predicción | Salió | Veredicto |
|---|---|---|
| A2-m ≈ 100 Hz y muy variable entre semillas (P en banda ≈ 0,3) | 74,7 Hz, muy constante (72–83) | **falla**: está en banda y no es variable |
| La 115447 en 2 de 3 | en 3 de 3 | falla, a mejor |
| A1 ✓ | ✓ | acierta |
| F–I fuera (P ≈ 0,6) | fuera | acierta |
| R6 de Salman ≈ 36 (al límite) | 39,0 el primero (z ≈ +0,9 frente al primero real; solo refuta por abajo) | acierta en la cifra |
| B-fiel no se aguanta ni sin ruido (P ≈ 0,85; autovalor +0,087/ms) | −47,7 sin ruido, 31 disparos | **acierta** (la estabilidad lineal va 5 de 5) |

### 9.2 Cierre de (ii) (M3-09; OK REVISOR, `informes/m3-revision-F2.md` §7)

**«No ha salido con la V½ de la inactivación lenta en −49,5…−39,5 y g_Na 30–120 (y 45 en −44,5).»**

**Condiciones:**
- membrana A (Rm 1,0 / 50 kΩ·cm²), sodio en toda la zona (20–150 µm), s∞ de Wang desplazada (k 5,6);
- **Kdr = 2,5·g_Na ⚪**, reposo −65, sin potasios de reposo;
- ruido de B-fiel calibrado con TTX a 1,4 mV ⚪; solo la manera b; 3 semillas en la red.

**Motivos (de la pieza, no del montaje):**
- A2-m salta de 15 a 155–163 Hz entre g_Na 30 y 60;
- con g ≥ 45, la F–I de Salman se pasa (de 1,4 a 7 veces la envolvente real);
- con g 120, A1 falla;
- con g ≥ 45, la célula es inestable a −45,3 (autovalores; B-fiel lo confirma), y R1 falla en todos los puntos también con el ruido real;
- R6 de B-fiel (media del escalón) falla en g30, g45 y g60 con el ruido corregido (8–18 mV frente a 29,1).

**La mejor, g45 / −44,5,** cumple el bloque A por la regla, pero con una ráfaga fija de 7 disparos (no graduada). La tumban la F–I, R1/R2 a −45,3 y R6 de B-fiel (z ≈ −6).

Presupuesto de (ii): 66 de 70. Se pasa a (iii) y (iv) desde g45 / −44,5.

## 10. Opción (iii): s1 con τ × 2, × 3 o sin s1, desde g45 / −44,5 (tabla de la regla 4.9 y predicción, 2026-11-28 21:15; sin correr)

**Estado estacionario:** igual que g45. s1 y s2 tienen la misma s∞, y (iii) solo cambia tiempos. Por tramos y bajo el escalón, la tabla de §2 vale tal cual: I_b 179,4 pA a −45,3, h·s en la zona a −65 0,959 y robustez −1,7 / +1,2 %.

**Margen hasta el umbral a −45,3: no hay.** El punto fijo es inestable con todas las variantes (autovalores; `ingenieria/m3_estabilidad_res/autovalores_iii.jsonl`):

| Variante | Autovalor real máximo (1/ms) | ¿Estable a −45,3? |
|---|---|---|
| g45 (s1, τ 161 ms) | +0,087 | no |
| s1 τ × 2 | +0,092 | no |
| s1 τ × 3 | +0,094 | no |
| sin s1 (solo s2) | +0,097 | no |

**Demostración (MISION §4.12, frase 2):** «**(iii) no puede dar R1 ni R2 desde g45 / −44,5**, porque el modo que hace inestable el reposo a −45,3 es rápido (1/0,09 ≈ 11 ms: sodio rápido y potasio, no s1, que va de 161 a 480 ms). Quitar s1 o hacerla más lenta lo empeora un poco.»
- Condiciones: membrana A, g_Na 45, Kdr 112,5, V½ −44,5, reposo −65, sin potasios de reposo, manera b.
- **Por la regla de parada (M3-05), (iii) no puede «cumplir».** La regla de cierre lo permite con la demostración escrita, sin gastar la mitad del tope.

**Lo que (iii) sí cambiaría** (predicción para la red y Salman, por si el director decide correrla como informativa):

| Variante | Ráfaga en la red (g45: 7 disparos, 18–100 ms) | A2-m | F–I de Salman (g45: 13 / 19 / 26) | R1 / R2 |
|---|---|---|---|---|
| s1 τ × 2 | 10–14 disparos, hasta ≈ 180 ms | 80–95 Hz | más alta (15–30) | ✗ (demostrado) |
| s1 τ × 3 | 13–20 disparos, hasta ≈ 280 ms | 85–100 Hz | más alta | ✗ |
| sin s1 | disparo durante gran parte del olor (40–80) | 90–110 Hz | mucho más alta | ✗ |

- Se calcula así: s(t)/s0 = 0,81 e^(−t/τ1) + 0,19 e^(−t/3 580). En g45 la ráfaga acaba cuando s ≈ 0,63 (a los 100 ms con τ1 161); con τ1 × k, ese 0,63 llega a los 100·k ms. ⚪
- Si la ráfaga la corta la red y no s1, la duración no cambiará: eso tumbaría la cuenta.
- **(iii) empeora la F–I**, que ya está fuera. Lo que sí aportaría es información para A3 (la cola).

**Propuesta:** cerrar (iii) con la demostración (0 corridas) o, si se quiere la información de la ráfaga, 2 corridas de red (τ × 3 y sin s1, semilla 1, informativas). Pasar a (iv), que es la única que puede abrir margen a −45,3 (un potasio que abre al despolarizar). Lo decide el director tras la revisión.

## 11. Opción (iv): potasio de reposo (KCNQ) sobre g45 / −44,5 (tabla de la regla 4.9 y predicción, 2026-11-28 21:19; sin correr)

- **KvD no sirve:** su activación a⁴ (−17,55/7,27) a −45,3 vale ≈ 2·10⁻⁷. No abre en reposo.
- **Queda el KCNQ:** curva de HEK, Cavaliere y Hodge 2011, V½ −4,9 y k 15,2 ⚪; a −45,3 abre ≈ 7 %. Va en la zona y el cuerpo.
- Guiones: `ingenieria/m3_f2_iv.js` y `m3_estabilidad.js` (KCNQ=…). Resultados en `ingenieria/m3_estabilidad_res/iv_*.log`.

| g_Na · KCNQ (nS/pF) | R a −65 (MΩ) | I_b a −45,3 (pA) | g KCNQ abierto −65 / −45,3 (nS) | ¿Estable a −45,3? (autovalor máx.) | Margen hasta el umbral desde −45,3 (s congelada) | Umbral desde −65 (escalón, pA) |
|---|---|---|---|---|---|---|
| 45 · 0 (g45) | 82 | 179 | 0 / 0 | no (+0,087) | ninguno | +151 |
| 45 · 0,4 | 80 | 202 | 0,13 / 0,41 | no (+0,056) | — | +166 |
| 45 · 0,8 | 78 | 224 | 0,26 / 0,77 | no (par complejo +0,0025, ≈ 1 Hz) | — | +181 |
| **45 · 1,6** | 75 | 254 | 0,52 / 1,49 | **sí** | **+5,9 pA (≈ 0,4 mV)** | +215 |
| **45 · 3,2** | 70 | 306 | 1,03 / 2,87 | **sí** | **+54 pA (≈ 3,7 mV)** | **+295** |
| 60 · 1,6 | 76 | 219 | 0,52 / 1,67 | no (+0,135) | — | +178 |
| **60 · 3,2** | 70 | 291 | 1,03 / 2,93 | **sí** | sin converger desde −43,9 | +242 |

**Lectura:**
- El KCNQ abre el margen a −45,3 (R1, R2), pero a costa del umbral desde −65. Para que el margen supere el ruido (1,4 mV), con g 45 hace falta ≈ 3,2 nS/pF, y entonces el umbral desde el reposo **casi se duplica** (+151 → +295 pA).
- Con g_Na 60 el umbral baja otra vez a +242.
- Es el mismo compromiso de toda la F2: **margen a −45,3 frente a respuesta a la red desde −65.**

**Puntos y presupuesto** (tope de (iv): 40; cada punto lleva red ×3, Salman ×1 y B-fiel ×3, es decir, 7):

| Punto | Para qué | Corridas |
|---|---|---|
| 45 · 1,6 | tercer valor de la serie de g45 (0, 1,6, 3,2) | 7 |
| 45 · 3,2 | el que tiene margen | 7 |
| 60 · 3,2 | recuperar la red con margen | 7 |
| 60 · 4,8 | borde: más margen con g 60 | 7 |
| **Total** | | **28 de 40** (más de la mitad: cumple la regla de cierre) |

**Predicción (antes):**

| Punto | Ráfaga en la red | A2-m | La 115447 | F–I de Salman (g45: 13 / 19 / 26; real ≤ 9 / 10 / 11) | R1 / R2 (con ruido) |
|---|---|---|---|---|---|
| 45 · 1,6 | 3–6 disparos | 30–60 Hz | a veces | 5–15 (al borde) | R2 ✓ sin ruido; **R1 ✗** (margen 0,4 mV) |
| 45 · 3,2 | 0–3 disparos | **0–30 Hz (A2-r ✗)** | no | 0–8 (dentro) | R2 ✓; R1 ✓ en ≥ 2 de 3 (P ≈ 0,5) |
| 60 · 3,2 | 4–8 disparos | 40–80 Hz | sí (P ≈ 0,6) | 5–15 | R2 ✓ sin ruido; R1 al límite |
| 60 · 4,8 | 2–5 disparos | 20–50 Hz | a veces | 0–10 | R1 ✓ (P ≈ 0,6) |

- **El mejor esperado es 60 · 3,2**, si sale: A2-m en banda o cerca, la F–I mejor que g45 y R1 al límite.
- **Qué la tumba:** que 45 · 3,2 siga respondiendo fuerte en la red (A2-m > 60): entonces el umbral desde −65 no predice A2. O que 60 · 3,2 dispare en la espera sin ruido: la estabilidad lineal, que va 5 de 5, fallaría.
- **Pieza nueva para la firma del biólogo:** KCNQ en zona y cuerpo, 1,6–4,8 nS/pF ⚪ (sin densidad medida en LN; curva de HEK). Hace lo que F2-(iv) busca: más corriente de salida a −45 que a −65.

### 10.1 Cierre de (iii) (M3-10; OK REVISOR §8; 2026-11-28 21:25; 0 corridas)

**Autovalores con la manera a** (sello hacia 0 mV en el soma, de 3,96 nS para dejarlo en −45,3; `ingenieria/m3_estabilidad_res/autovalores_iii_sello.jsonl`):

| Variante | Manera b | Manera a (sello) |
|---|---|---|
| g45 (s1, τ 161 ms) | +0,087 | +0,084 |
| s1 τ × 2 | +0,092 | +0,090 |
| s1 τ × 3 | +0,094 | +0,091 |
| sin s1 | +0,097 | +0,094 |

- Todos los valores son autovalores reales (1/ms), es decir, sillas.
- Control: la v2 con sello (2,18 nS) sale **estable**, como en el montaje.

**«No puede salir con (iii) porque el reposo a −45,3 es inestable por un modo de ≈ 11 ms en el que s1 no entra»** (demostrado con la estabilidad lineal).

Condiciones:
- membrana A; g_Na 45; Kdr 112,5; V½ −44,5;
- reposo −65; sin potasios de reposo;
- **maneras a y b**; desde g45.

(iii) se cierra con 0 de 30 corridas. La duración de la ráfaga se verá en F3, donde se quita y se pone s1 sobre la mejor.

### 11.1 (iv): autovalores con las dos maneras y diseño final (M3-10; 2026-11-28 21:28)

| Punto (g_Na · KCNQ) | Manera b: I_b (pA) | Manera a: sello (nS) | Estable en b | Estable en a |
|---|---|---|---|---|
| 45 · 1,6 | 254,1 | 5,61 | sí | sí |
| 45 · 3,2 | 306,2 | 6,76 | sí | sí |
| 60 · 3,2 | 291,0 | 6,42 | sí | sí |
| 60 · 4,8 | 342,1 | 7,55 | sí | sí |

Los cuatro salen estables con las dos maneras (autovalor máximo −0,00027 /ms, el de s2). Datos en `ingenieria/m3_estabilidad_res/autovalores_iv.jsonl`.

**Diseño (PARTE=F2-iv), por punto:**
- red × 3;
- Salman sin ruido × 1;
- B-fiel manera b × 3;
- B-fiel manera a × 1;
- con el ruido de B-fiel calibrado con TTX.

**Total: 4 × 8 = 32 de 40** (más de la mitad).

**Al leer:**
- R y τ de Salman otra vez, porque el KCNQ baja la R: 70–75 MΩ en reposo;
- A2-r y A2-g célula a célula, y la 115447 semilla a semilla;
- duración de la ráfaga en la red;
- la adaptación lenta del KCNQ (τ 1,7 s) en R5 y R7 (biólogo).

### 11.2 Resultado de (iv) (2026-11-28 21:52; 32 de 40, ningún trabajo perdido)

*Lectura:*
- *`IV=1 ingenieria/m3_f2_rejilla_tabla.py` → `ingenieria/m3_f2_iv_tabla.json`.*
- *Archivos en `banco/registros/m3/f2_iv.md` (banco).*
- *Condiciones: membrana A, V½ −44,5, sodio en toda la zona, Kdr 2,5·g_Na, KCNQ (curva de HEK) en zona y cuerpo ⚪ (parámetro de búsqueda), reposo −65, ruido de B-fiel calibrado con TTX ⚪.*
- *Con 3 semillas, A2-r es indulgente.*

**Red: disparos de cada Full en el segundo de olor, con su ventana, semillas 1 / 2 / 3:**

| Punto | 7178 | 58146 | 110077 | 115447 | A2-m (z) | A2-r | A2-g |
|---|---|---|---|---|---|---|---|
| g45 (sin KCNQ) | 7 / 7 / 7 (20–100 ms) | 7 / 7 / 7 | 7 / 7 / 7 | 8 / 7 / 7 | 74,7 (−1,0) | ✓ | 1,04 ✓ |
| **g45 · 1,6** | 12 / 13 / 13 (22–152 ms) | 13 / 13 / 14 | 12 / 12 / 12 | **14 / 12 / 15** | **94,9 (+0,9)** | **✓** | **0,96 ✓** |
| g45 · 3,2 | 13 / 11 / 12 | 12 / 13 / 11 | 12 / 14 / 11 | **0 / 0 / 13** | 98,1 (+1,1) | **✗** (z −3,3) | 0,35 |
| g60 · 3,2 | 24 / 19 / 23 | 21 / 21 / 22 | 19 / 19 / 23 | 22 / 19 / 23 | 163,5 (+5,4) | ✓ | 1,07 |
| g60 · 4,8 | 19 / 19 / 20 | 18 / 21 / 21 | 21 / 20 / 20 | 18 / 22 / 21 | 200,2 (+7,4) | ✓ | 1,06 |

A1 se cumple en todos (0 Hz en reposo). **Las ráfagas se alargan con el KCNQ** (de 7 a 12–15 disparos, hasta ≈ 160 ms), **pero siguen siendo de ráfaga y silencio**: no hay respuesta graduada ni cola.

**Salman (sin ruido, −60 pA):**

| Punto | R (MΩ; real 67,1 ± 12,5) | F–I a 250 / 300 / 350 pA (real ≤ 9 / 10 / 11) | R6 mediana (decide, solo por abajo) | R6 1.º disparo (informa) |
|---|---|---|---|---|
| g45 | 81,7 | 13 / 19 / 26 ✗ | 15,0 (z −2,4) | 39,0 |
| **g45 · 1,6** | **77,4 (z +0,8)** | **0 / 22 / 27** ✗ (fuera a 300 y 350, por ≈ × 2) | 17,4 (z −1,9) ✓ | 27,5 |
| g45 · 3,2 | 73,7 | 0 / 19 / 19 ✗ (fuera solo a 350) | 19,7 (z −1,4) | 33,5 |
| g60 · 3,2 | 74,3 | 0 / 30 / 36 ✗ | 24,8 | 34,5 |
| g60 · 4,8 | 70,8 | 0 / 22 / 21 ✗ | 25,1 | 33,4 |

**B-fiel (100 pA, 3 s; manera b × 3 y manera a × 1):**

| Punto | Sin ruido: quieta a −45,3 (b / a) | Con ruido: R1 (disparos en el último segundo antes del escalón) | Disparos en la espera de 20 s | R6, media del escalón (frente a 29,1 ± 2) |
|---|---|---|---|---|
| g45 · 1,6 | sí / sí (2) | 12 / 10 / 21 · a: 12 **✗** | 331–348 · a: 344 | 9,7–11,7 · a: 8,9 **✗** (z ≈ −9) |
| g45 · 3,2 | sí / sí | 10 / 17 / 23 · a: 4 ✗ | 319–402 · a: 301 | 11,8–12,2 · a: 9,9 ✗ |
| g60 · 3,2 | 26 disparos / sí | 28 / 40 / 48 · a: 23 ✗ | 726–763 · a: 806 | 17,7–18,4 · a: 15,1 ✗ |
| g60 · 4,8 | sí / sí | 18 / 27 / 25 · a: 20 ✗ | 492–525 · a: 563 | 20,4–21,3 · a: 16,0 ✗ |

- **La estabilidad lineal vuelve a acertar sin ruido:** quietas las 8 combinaciones, salvo g60 · 3,2 con la manera b (26 disparos, cerca del límite).
- **Con el ruido real (1,4 mV), todas disparan a 15–40 Hz durante la espera:** el margen hasta el umbral (de 0,4 a 3,7 mV) está dentro de 1–3 σ del ruido.
- **R1 falla en todas, con las dos maneras.** No coincide con la primera lectura del banco (R1 ✓): `D2_disp_antes` da 4–48.

**Frente a la predicción** (pizarra `n-…-ingeniero-iv-hipotesis`):
- **Fallo:** el umbral desde −65 **no** predice la respuesta en la red. Predije A2-m de 30–60 (g45 · 1,6), 0–30 (g45 · 3,2) y 40–80 (g60 · 3,2); salió 95, 98 y 164. El KCNQ es lento (τ 79 ms / 1,7 s) y abre poco durante el transitorio del olor. **Tumbado.**
- **Acierto:** la 115447 deja de responder con g45 · 3,2, y R1 queda al límite o falla.

### 11.3 Cierre de (iv) (propuesta, pendiente de revisión)

**«No ha salido con KCNQ de 0 a 4,8 nS/pF en zona y cuerpo y g_Na 45–60 (V½ −44,5).»**

**Condiciones:**
- membrana A; sodio en toda la zona; Kdr 2,5·g_Na ⚪;
- KCNQ con la curva de HEK ⚪ (V½ −4,9; no se probó V½ −23, porque la mejor no quedó en el borde de 4,8);
- reposo −65; ruido de B-fiel calibrado con TTX ⚪; maneras a y b; 3 semillas.

**Motivos (de la pieza):**
- **R1:** con el ruido real, todas disparan en la espera aunque sin ruido estén quietas. El margen está dentro de 1–3 σ.
- **R6 de B-fiel:** 9–21 mV frente a 29,1, z de −4 a −9.
- **F–I de Salman:** fuera a 300–350 pA, por × 1,3–2,5.
- **A2-m:** demasiado alto con g_Na 60.

**La mejor, g45 · 1,6,** cumple el bloque A entero (las 4 Full a 83–110 Hz, A2-g 0,96), la R de Salman y R6 de Salman. La tumban R1 y R6 de B-fiel y la F–I a 300–350 pA.

**Para F3 y la elección:** g45 · 1,6 es la mejor de toda la F2 en el bloque A. Su punto débil es el reposo a −45,3 con ruido: la 3C real, a −45,3 con σ ≈ 1,2–1,4 mV, no disparaba en los 1,8 s visibles antes del escalón.

### 11.4 Cierre de F2 (M3-11; OK REVISOR cierre-F2, `informes/m3-revision-F2.md` §9; 98 de 150)

**Frase de cierre de (iv):** «no ha salido con KCNQ de 0 a 4,8 nS/pF en zona y cuerpo y g_Na 45–60 (V½ −44,5)».

**Condiciones:**
- membrana A (Rm 1,0 / 50); sodio en toda la zona; **Kdr 2,5·g_Na ⚪**;
- **KCNQ con la curva de HEK ⚪** (V½ −4,9, k 15,2, τ 79 ms / 1,7 s; densidad = parámetro de búsqueda);
- reposo −65;
- **ruido de B-fiel calibrado con TTX a 1,4 mV ⚪: R1 depende de él**, porque el margen hasta el umbral a −45,3 queda en 1–3 σ;
- maneras a y b; 3 semillas en la red.

**Las dos cosas, por separado** (corrección §9.3.2):
- **El objetivo de F2 en la misión se cumple a la letra** con g45 · KCNQ 1,6: A2-r ✓ (las 4 Full en 3 de 3), A2-g 0,96 ✓ y robustez −1,7 / +1,2 % (< 10 %). Además, A1 ✓ y A2-m 94,9 ✓.
- **La regla de parada M3-05 NO se cumple:** R1 (con ruido), R6 de B-fiel y la F–I de Salman tienen |z| > 3.
- **La respuesta en la red es de ráfaga y silencio, no graduada:** una ráfaga casi fija de 12–15 disparos en cada Full, también en la 115447, y después nada durante el resto del olor.

**Finalistas para F3, F4 y la Fase 3** (M3-11):
- **g45 · KCNQ 1,6** (`candidatos/f2k_g45_k16`);
- **g45 sin KCNQ** (`candidatos/f2r_0_g45`).

Solo difieren en el KCNQ. g45 pierde B-fiel por construcción: es inestable a −45,3.
