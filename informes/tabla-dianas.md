# Tabla de dianas y criterio de «cumple» — versión 3 (lectura vectorial)

> **Aviso del bibliotecario (26/11/2026):** HISTORIA (misión 1). Las exigencias de la misión 2 son las de MISION §1.1 (A1–A4, R1–R6, C, D) con tolerancia = error del dato (§3.2).

*Autor: banco · 22/11/2026 · **versión 3**, con VISTO del revisor (revisión 11, con 2 condiciones ya aplicadas; PLAN §10.7–§10.14). Sustituye a la v2 (que sigue abajo, como historia, en el apartado «Versión 2»). Código: `banco/banco_full.js` (`medir`, `LECT`, `puntuar`). El banco no inventa dianas: dianas y tipos del PLAN.*

**Siglas:** Full = lLN2F_b (neurona 7178) · sd = desviación típica · p5/p95 = percentiles 5 y 95 de las 30 semillas · OU = ruido con memoria · 🟢 medido · 🟡 leído de figura · ⚪ supuesto o decisión.

## v3.1 Qué cambia respecto a la v2

- **Fuente única que PUNTÚA:** la lectura vectorial cerrada del lector (`figuras/bm3C.json` + traza `figuras/bm3C_traza_vector.npz`, pasadas por `banco/real_vector.py` a `banco/real_vector.json`), confirmada por el 2.º método (JPEG del editor, PLAN §10.8). La lectura vieja del `.npy` (`banco/real_traza.json`, 19,05 ms por columna) se sigue calculando AL LADO y **solo informa**.
- **Escalón de 6,0 s** (barra medida; ⚠ el pie dice «3-s pulses»: el aviso 3 s / 6 s sigue abierto en todo informe).
- **Pluma elíptica** medida en la figura: ±28,7 ms × ±0,36 mV. El modelo (soma cada 1 ms) se «dibuja» con ella: borde sup.(t) = máx_{|τ|≤28,7 ms}[v(t+τ) + 0,36·√(1−(τ/28,7)²)], el inferior con mín. y −; señal = mitad del trazo, rejilla de 1 ms, igual que la real.
- **8 disparos:** el 8.º evento (5,981 s, 24 ms antes del salto de bajada) es DISPARO 🟡 (lector, PLAN §10.12): D10 = 8 y el último intervalo entra en D16. Cuentan todos los disparos de 0 al fin del escalón.
- **D1 y D3: exactas por construcción** (PLAN §10.11: el sello y la R pasiva se resuelven con D1 −45,3 y ΔV 21,75 mV) → se informan, no puntúan.
- **D4 GASTADA** (sirvió para elegir dos partes y τ 66; revisión 07): se informa, no puntúa.
- **D5 = −0,69 mV** con la lectura vectorial (6 disparos válidos) → diana de calibración de A (PLAN §10.11; −0,54 de la v2 al lado, sin elegir).
- **D6 se recalibra** (memoria y amplitud del ruido) con esta lectura y esta pluma (PLAN §10.7). Nada calibrado con la escala vieja se arrastra.
- **Ventana «antes del escalón» (D1, D13): −1,8 a −0,04 s** (con la elipse, la subida se ve desde −28,7 ms; igual que el lector).
- **Ventanas de recuento** definidas en la escala vieja (D8 «grupo de tres» 0,5–1 s; antes de 1 s; 1–2 s): se convierten a la nueva con la relación entre las dos lecturas, t_nuevo = 1,045·t_viejo − 0,020 s ⚪ (decisión de lectura del banco, tomada ANTES de puntuar ningún modelo con esta lectura) → 0,5025–1,025 · 0–1,025 · 1,025–2,07 s. Ojo: los bordes quedan a 11–21 ms de disparos reales (1,004 y 2,081 s): estos recuentos son frágiles frente al error de escala.
- **Margen de los tiempos:** máx(±0,02 s; ±1,2 % del tiempo) → ±0,05 s a 4 s (director, tras «OK REVISOR LECTURA 3C»). Voltajes ±0,5 mV; recuentos, sd y autocorrelaciones 0.

## v3.2 Las dianas (real con el mismo método; la columna .npy solo informa)

| ID | Qué se mide | Real vectorial (PUNTÚA) | .npy (informa) | Tipo | Margen |
|---|---|---|---|---|---|
| D1 | Mitad del trazo, −1,8 a −0,04 s | −45,31 | −45,04 | EXACTA por construcción (informa) | — |
| D2 | Disparos de −1,8 a 0 s | 0 | 0 | COMP | 0 |
| D3 | Meseta 0,3–5,5 s sin ± 60 ms de disparos | −23,57 (borde inf. −25,13) | −23,42 | EXACTA por construcción (informa) | — |
| D4 | Mitad a 47,6 ms | −27,41 | −30,25 | GASTADA (informa) | — |
| D5 | Por disparo 0,2–5,2 s: (+0,1…+0,3) − (−0,15…−0,03) s | **−0,69** (n 6) | −0,54 (n 5) | CAL de A | ± 0,5 |
| D6 | sd y autocorr. 19 · 38 · 57 · 95 ms, meseta | sd 1,71; 0,93 · 0,77 · 0,57 · 0,23 | 1,71; 0,92 · 0,76 · 0,55 · 0,23 | CAL del ruido (se recalibra) | 0 |
| D7 | Primer disparo | 0,169 s | 0,181 | COMP | ± 0,02 |
| D8 | Disparos en [0,5025, 1,025) s (grupo de tres) | 3 | 3 (0,5–1,0) | COMP | 0 |
| D9 | Disparos con t > 2 s; último | 4; 5,981 s | 3; 4,038 | COMP | 0; ± 0,072 |
| D10 | Disparos en el escalón | **8** | 7 | COMP | 0 |
| D11 | Máximo de la mitad en la meseta sin disparos | −17,63 (1,43 s) | −17,55 | COMP | ± 0,5 |
| D12 | Disparos t > 2 s: (−0,15…−0,03 s) − meseta | +0,67 | +1,01 | COMP | ± 0,5 |
| D13 | sd y autocorr., −1,8 a −0,04 s, mismo ruido | sd 1,24; 0,93 · 0,79 · 0,63 · 0,41 | 1,21; 0,93 · 0,77 · 0,59 · 0,32 | **GASTADA para H7** (PLAN §10.14; se informa; la comprobación del ruido pasa a R1 sellada y Seki) | — |
| D14 | Altura del disparo en el soma | 27,5–30,7 mV (lector) | — | SIN APROBAR; no medible en el modelo | — |
| D15 | Tras quitar la corriente (real 6,005 s; modelo 6,000): +0,1 s; mín. 0,05–0,4; media 0,8–1,8 | −44,94 · −46,12 · −45,89 | −42,7 · −45,6 · −45,7 | COMP | ± 0,5 |
| D16 | Intervalos: mediana; el mayor | 0,804; **1,759** (4,222→5,981) | 0,76; 1,27 | COMP informativa | máx(0,02; 1,2 %) |
| D17 | Reposo sin sello: disparos | 0 | 0 | COMP (voltaje: ENTRADA) | 0 |
| — | Disparos antes de 1,025 s; entre 1,025 y 2,07 s | 4; 0 (con bordes +1,2 %: 4; **1**) | 4; 0 | COMP (D7–D9) | 0 |

Perfil por ventanas (informa): 0–0,05: 0 · 0,05–0,2: 1 · 0,2–0,5: 0 · 0,5–1: 2 · 1–2: 1 · 2–3: 2 · 3–4: 0 · 4–5: 1 · 5–6: 1 (ventanas en segundos de la escala nueva, sin convertir).

## v3.3 Avisos

- **Recuentos por ventana (D8, antes de 1,025 s, 1,025–2,07 s) — condición 1 de la revisión 11:** se puntúan también con los bordes × 0,988 y × 1,012 (±1,2 % de escala), en la real y en el modelo. Si el veredicto cambia, la fila sale «marginal por escala» y **no cuenta sola** (el banco lo imprime y lo resume aparte). En la real, la pausa 1–2 s pasa de 0 a 1 con los bordes +1,2 % (el disparo de 2,081 s).
- **EK por protocolo (PLAN §10.14):** bancos de la Fig. 3C −97,9 mV (también en el sello del motor); banco de Seki −84,9 mV (sus soluciones, 5/141 mM). En `config_corregido.json` (`ek`, `ekSeki`).

- **Escalón 50 pA ⚪** (sin escala de corriente): toda conclusión a 40/50/60 pA, con ΔV 21,75 mV fijo (R efectiva 544/435/363 MΩ, PLAN §10.11).
- **3 s / 6 s:** abierto (pie frente a barra). Si fuera 3 s, todos los tiempos se dividirían por 2.
- **Criterio y azar:** con ≈ 12 COMP se espera ≈ 1 fallo por azar; un fallo marginal único se repite con 30 semillas más (condición 5 de la v2, en vigor).
- **n = 1:** la real es una sola célula.

---

# Versión 2 (histórica; ya no puntúa)

# Tabla de dianas y criterio de «cumple» — para el revisor ANTES de usarla

*Autor: banco · 21/11/2026 · versión 2 (con PLAN.md §4 del director y `revision-02-dianas-h2-h3-h6.md` del revisor) · **firmada por el revisor con 6 condiciones** (`revision-03-decisiones-tabla-motor.md` §2); estado de cada condición en §6 · Código: `equipo/banco/banco_full.js` (funciones `medir` y `puntuar`). Dianas y tipos: `informes/PLAN.md` §1 (director), copiados tal cual; el banco no inventa dianas.*

**Siglas:** Full = lLN2F_b (neurona 7178, interneurona local de GABA) · OU = ruido «con memoria» (Ornstein-Uhlenbeck) · sd = desviación típica · p5/p95 = percentiles 5 y 95 de las 30 semillas · ⚪ = decisión o supuesto del banco, pendiente de aprobar.

## 1. Cómo se lee la figura (igual en la real y en el modelo)

- **Real:** `fly/fusion/ln/fig3C_traza_full.npy` (medida 29), pasada sin cambios a `banco/real_traza.json`. Cada columna de píxel = 1/52,5 s = **19,05 ms**; trae el borde inferior y el superior del trazo (0,25 mV por píxel). El escalón empieza en x = 494,5, así que la columna n cubre [n·19,05, (n+1)·19,05) ms.
- **Modelo:** el voltaje del soma (`b.v(0)`) cada 1 ms se «dibuja» como en la figura: por cada columna, el mínimo y el máximo del voltaje en esa columna **más una columna a cada lado** (pluma de radio 1 px ⚪: cada disparo de la real, que dura ≈ 1 ms, ocupa 3 columnas, así que la pluma mide ≈ 3 px de ancho). Variable `PLUMA` (0 = sin pluma, como el `comoFigura` de la prueba 30).
- **Señal de cada columna = mitad del trazo** (borde inferior + superior)/2, en las dos.
- **Disparos de la real:** centro de cada racha de columnas con el borde superior por encima de 0 mV → 0,181 · 0,581 · 0,848 · 0,981 · 2,010 · 2,771 · 4,038 · (5,705 = corte de la corriente). **Del modelo:** los tiempos exactos del motor (resolución < 1 ms; la real ± 1 columna).
- **Disparos que cuentan:** 0 ≤ t < 5,65 s (el de 5,70 es el artefacto del final).
- **Columnas excluidas del voltaje:** las que están a ± 60 ms de un disparo ⚪. Elegido porque con ± 40–60 ms la real da exactamente la autocorrelación publicada en la prueba 30 (0,92 · 0,75 · 0,55 · 0,23); con menos, el dibujo del disparo contamina.

## 2. Criterio de «cumple» (con ruido, 30 semillas)

El valor real debe caer dentro del intervalo **[p5 − margen, p95 + margen]** de las semillas del modelo (PLAN §1). Márgenes de lectura: **tiempos ± 0,02 s** (1 píxel, PLAN); **voltajes ± 0,5 mV** (2 píxeles ⚪); **recuentos, sd y autocorrelaciones: 0**. Si menos de la mitad de las semillas dan valor (p. ej. ninguna tiene disparos tardíos), ✘.
Limitación: la real es **una sola célula** (n = 1); el criterio solo dice si esa célula es un resultado posible del modelo, no cuánta variación hay entre células.

## 3. Las dianas

| ID | Qué se mide (exactamente) | Real, mismo método | Valor que se citaba antes | Tipo (PLAN) | Margen |
|---|---|---|---|---|---|
| D1 | Media de la mitad del trazo de −1,8 a −0,02 s | −45,0 mV | −46 | EXIGIDA | ± 0,5 |
| D2 | Disparos de −1,8 a 0 s | 0 | 0 | COMP | 0 |
| D3 | Media 0,3–5,5 s, sin columnas de disparo | **−23,4** (borde inferior −24,6) | −24,4 (era el borde inferior) | EXIGIDA · **R 605: decisión del director, PLAN §8.** Debe salir por construcción (R sacada de D1 y D3 con la misma lectura); el banco avisa si se desvía más de 0,3 mV | ± 0,3 (aviso) |
| D4 | Columna centrada en 47,6 ms (38–57 ms) | −30,3 (la siguiente, 67 ms: −27,1) | ≈ −28 | CAL usada | ± 0,5 |
| D5 | Por disparo con 0,2 < t < 5,2 s: media de +0,1 a +0,3 s − media de −0,15 a −0,03 s; media de los disparos | **−0,54** (n = 5 válidos) | −0,3 (7 disparos, incluía el de 0,18) | CAL usada (A × 0,5) | ± 0,5 |
| D6 | sd y autocorrelación (19 · 38 · 57 · 95 ms) en 0,3–5,5 s | **sd 1,71**; 0,92 · 0,76 · 0,55 · 0,23 | sd 1,87 | CAL usada (OU 4,9 pA, 80 ms) | 0 |
| D7 | Primer disparo | 0,181 s | 0,18 | COMP | ± 0,02 s |
| D8 | Disparos en [0,5, 1,0) s | 3 | 3 | COMP | 0 |
| D9 | Disparos con t > 2 s; último disparo | 3; 4,038 s | 3; 4,03 | COMP | 0; ± 0,02 s |
| D10 | Disparos en [0, 5,65) s | 7 | 7 | COMP | 0 |
| D11 | Máximo de la mitad del trazo en 0,3–5,5 s, sin columnas de disparo | −17,5 mV (a 1,38 s) | ≈ −17,5 | COMP | ± 0,5 |
| D12 | Para los disparos con t > 2 s: media de −0,15 a −0,03 s, menos la meseta (D3) | **+1,0 mV** | «≈ −24,0, igual que la meseta» | COMP | ± 0,5 |
| D13 | sd y autocorrelación de −1,8 a −0,02 s, con el MISMO ruido calibrado (4,9 pA, 80 ms), sin retocar nada | **sd 1,21** ✔ confirmado; 0,93 · 0,77 · 0,59 · 0,32 | 1,21 | **COMP** (revisor ✔, director §4.5) | 0 |
| D14 | Altura y anchura del disparo en el soma | ver §4 | — | **SIN APROBAR** (revisor; director §4.2) | **no medible en el modelo** |
| D15 | Tras quitar la corriente (real: 5,705 s; modelo: 5,700): columna a +0,1 s; mínimo de 0,05 a 0,4 s; media de 0,8 a 1,8 s | **−42,7 · −45,6 · −45,7 mV** (traza corregida, ver §6) | — | COMP | ± 0,5 |
| D16 | Intervalos entre disparos: mediana y el mayor | 0,76 s · 1,27 s | — | COMP informativa | ± 0,02 s |
| D17 | Reposo SIN fuga del sello (3 s de asiento + 2 s medidos), mismo ruido: disparos | 0 Hz | — | COMP (solo los disparos; el voltaje se informa pero NO puntúa: V0 −63 es dato de entrada, revisor §2.1) | 0 |
| — | Disparos antes de 1 s; entre 1 y 2 s | 4; **0** | 4 | COMP (parte de D7–D9) | 0 |

Perfil por ventanas (informativo, no suma): 0–0,05: 0 · 0,05–0,2: 1 · 0,2–0,5: 0 · 0,5–1: 3 · 1–2: 0 · 2–3: 2 · 3–4: 0 · 4–5: 1 · 5–5,65: 0.

## 3 bis. Avisos globales (valen para TODAS las dianas; director §4.4)

- **El escalón de 50 pA es un supuesto ⚪**: la figura no tiene escala de corriente. Toda conclusión se da para 40, 50 y 60 pA, moviendo R a la vez (R × I fijo para respetar la meseta D3). El banco lo permite con `PASO=` y `R=`.
- **Duración del escalón: 3 s según el pie, ≈ 6 s según la barra de 1 s** (se usa la barra, decisión con Alberto). Si fuera 3 s, la escala de tiempo de TODAS las dianas de tiempo (D7–D10, D12, D15, D16) se dividiría por 2. Va a Alberto como duda.
- Meseta: con la mitad del trazo −23,4; con el borde inferior −24,6. **R 605: decisión del director, PLAN §8** (antes 630 y 592). Barridos del escalón con R × I fijo: 40 pA / 756 MΩ · 50 / 605 · 60 / 504 (`PASO=` y `R=`). D3 debe salir −23,4 por construcción; desviación > 0,3 mV = aviso.

## 3 ter. Fuera de la Fig. 3C

| ID | Qué | Tipo (director §4.2) | Estado en el banco |
|---|---|---|---|
| X1 | Protocolo de Seki 2010 (escalones de 3 s; umbral efectivo = voltaje medio del primer trazo con disparo; NP2426_class1 −22,2 ± 7,9 sin corregir ≈ −35 corregido ⚪, margen −43 a −27) | **CAL del umbral base** (ya no es examen) | Banco `banco/banco_seki.js`: tabla «umbral base → umbral efectivo». No se cruza con la Fig. 3C hasta que lo diga el director. |
| X2 | Salman 2026 Fig. 3A (forma: dispara solo en los escalones altos y pocas veces) | **EXAMEN** cualitativo, sellado | No se corre. |
| X5 | Altura del disparo en el soma en ráfaga con olor ≈ 10–20 mV (Barth-Maron Fig. S2A 🟡) | **EXAMEN**, sellado (necesita red o entrada de olor) | No se corre. |
| — | Tercer examen | lo trae el investigador | — |

## 4. D14 (disparo visto en el soma) — medido en la real, NO medible en el modelo

En la traza, cada disparo ocupa 3 columnas (≈ 57 ms): **la anchura no se puede medir** (el disparo real dura ≈ 1–2 ms, 30 veces menos que una columna; las 3 columnas son el grosor de la pluma). La altura sí, como borde superior máximo de la racha menos la meseta: picos (borde superior) a +3,1 · +5,4 · +4,9 · +6,7 · +6,9 · +7,9 · +7,4 mV → **≈ 27–31 mV sobre la meseta (−23,4)** ⚪ (el dibujo puede recortar el pico si el registro original estaba submuestreado). El motor actual no dibuja el disparo (solo deja la huella de 1,5 mV en el soma), así que D14 no se puede puntuar hasta que exista una pieza que dé la forma del disparo en el soma.

**D11: cómo se distingue «pico sin disparo».** Cada disparo de la real ocupa 3 columnas y su borde superior pasa de 0 mV (+3 a +8). El máximo de −17,5 (1,38 s) es la cima de una loma ancha de 1,29 a 1,42 s (7 columnas, borde superior −15,2 como mucho) a 0,4 s del disparo más cercano; ninguna columna lejos de un disparo tiene el borde superior entre −15 y 0 mV. Un disparo recortado por el raster ocuparía 1–3 columnas, no 7.

**D13: suelo de la figura.** El píxel es 0,25 mV; la mitad del trazo (media de dos bordes) se cuantiza a 0,125 mV → aporta ≈ 0,04–0,07 mV de sd (0,25/√12 por borde), despreciable frente a 1,21. El grosor de la pluma no cambia la mitad. Ese suelo es igual antes y durante el escalón.

## 5. Avisos para el revisor (lo que «cuadra por construcción» o cambia al medir igual)

1. **D6 se calibró con sd 1,87, pero la traza medida con el método escrito da 1,71** (con cualquier ventana de exclusión razonable: 1,69–1,80). No he podido reproducir 1,87 desde el `.npy`. La autocorrelación sí se reproduce. → El ruido OU 4,9 pA puede estar ≈ 9 % alto. No lo toco (es calibración, decide el director).
2. **D5 (calibración de A × 0,5, prueba 29b) comparó cosas distintas:** en la real se usaron los 7 disparos (incluido el de 0,18, cuyo «antes» cae en la subida y empuja hacia +); en el modelo solo los de 0,2–5,2 s. Con la misma regla en los dos, la real da −0,54, no −0,3. El margen aceptado entonces (−1,0 a +0,4) se mueve hacia abajo.
3. **D3: el −24,4 era el borde inferior del trazo**, no el centro. Con la mitad del trazo (lo que usa el ruido) es −23,4. Las dos están en la tabla del banco.
4. **D6 y D5 son calibraciones gastadas**: si salen ✔ no prueban nada.
5. **Pluma de 1 px** ⚪: en la real, cada columna ya mezcla ≈ 3 columnas de tiempo; la prueba 30 calibró el ruido sin esa mezcla (columnas de 19 ms sin pluma). Eso infla la autocorrelación de la real frente a la del modelo y pudo empujar a elegir una memoria (80 ms) algo larga. Se puede ver corriendo el banco con `PLUMA=0` y `PLUMA=1`.
6. **Valores del banco sin origen escrito:** umbral −40 ⚪; escalón 50 pA ⚪ (la figura no tiene escala de corriente); huella del soma 1,5 mV (origen por localizar, PLAN H3); E de uso escalado × 1,9 por 1/R (medida 29; debería ser 0,55 nS y es ≈ 1,05); C con pendiente 5 frente a la ka 5,5 de F (PLAN H2); B 10 % es un tope decidido por Alberto, no un dato. Y del propio banco: pluma 1 px, exclusión ± 60 ms y márgenes de voltaje ± 0,5 mV (⚪, decisiones de lectura, que pido aprobar).

## 6. Condiciones del revisor (revisión 03 §2) y corrección de la traza

| # | Condición | Estado |
|---|---|---|
| 1 | D17: el voltaje no es comprobación | ✔ hecho: solo puntúan los disparos; el voltaje sale como «ENTRADA». |
| 2 | Fijar la pluma con la real y recalibrar el ruido OU con esa lectura antes de mirar disparos | Grosor medido: en tramos sin disparos el trazo mide como mínimo 0,4–0,6 mV de alto (≈ 2 px) y cada disparo ocupa 3 columnas → **pluma de radio 1 px** ⚪. Recalibración (`banco/calibrar_ruido.js`, CAL de D6: sd 1,71 y su autocorrelación, sin disparos) en cola; se entrega como PROPUESTA al director, el banco no la adopta solo. |
| 3 | Una sola lectura en D1 y en la fuga (−45,0) | ✔ hecho por orden del director (PLAN §5): el banco calcula ya la fuga del sello hacia −45,0 mV (`VFUGA`, antes −46). La comprobación de la prueba 30 sigue usando −46. |
| 4 | D5 = −0,54 | ✔ |
| 5 | Fallos esperados por azar | Con el criterio p5–p95, cada diana bien reproducida cae fuera ≈ 10 % de las veces (algo menos con los márgenes). Con **10 COMP independientes se esperan ≈ 1 fallo por azar** (probabilidad de 0 fallos ≈ 0,35). Un fallo marginal se repite con más semillas antes de tumbar nada. Los fallos lejos del intervalo (p. ej. D7: real 0,18 con el modelo en 0,00–0,01) no son azar. |
| 6 | Cada puntuación con su escalón y la escala de tiempo | ✔ la salida del banco lo imprime en la cabecera. |

**Corrección de la traza real (D15).** Al revisar D15 vi que, desde t = 5,63 s, el borde inferior del `.npy` recogía el rótulo «1 sec» de la barra de escala (filas ≥ 754 de `bm_fig3C.png`, ≈ −58/−62 mV), no el trazo. Releí esas 110 columnas en el PNG solo en filas < 750 (gris < 128; con ese gris el borde superior coincide con el original en 0,06 mV de media) y sumé +0,41 mV al borde inferior (diferencia media con el original antes de esa zona). Está en `banco/real_traza.json` (el `.npy` original no se toca). Efecto: D15 pasa de −50,6 · −52,5 · −51,7 a **−42,7 · −45,6 · −45,7 mV**; nada antes de 5,63 s cambia. La figura muestra además una loma a −36 mV hacia 6,2 s tras quitar la corriente.
