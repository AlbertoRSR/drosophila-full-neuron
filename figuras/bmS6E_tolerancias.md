# Fig. S6E de Barth-Maron 2023: cifras de A1–A3 y su error de lectura (= tolerancia)

*Lector, 26/11/2026, tanda 0 de la misión 2. Todo es 🟡 (leído de figura) salvo lo marcado. Código `figuras/bmS6E_leer.py`; números en `figuras/bmS6E.json`; traza en `figuras/bmS6E_traza.npz`.*

## 1. De dónde sale la lectura

- **Fuente:** suplemento de Barth-Maron 2023 (`~/proyectos/mosca-lecturas/ciego_barth/Barth-Maron_2023_mmc1_suplemento.pdf`, pág. 7). La Fig. S6 es **una imagen JPEG** de 1465 × 719 px, no un dibujo vectorial. La resolución real es la de esa imagen: **2,78 px nativos por punto de papel**.
- **Calibración del eje de tasa:** marcas «0» y «50» del panel de las Full: 4,15 px/Hz con la lectura a 8 px/pt, es decir **1 px nativo = 0,69 Hz**. El techo del panel está a **99,6 Hz**: el eje llega a 100 y ahí se corta.
- **Calibración del tiempo:** la única referencia es la barra del olor, que según el pie dura 2 s: 175 px, **1 px nativo = 0,033 s**.
  - La barra mide 0,14 s de grueso. Si sus extremos fueran cuadrados, el inicio real estaría hasta 0,07 s más a la derecha: error de ± 0,07 s en el origen si se toma la barra.
  - Escala: ± 4 %. Cuando el olor se retira, la media de las 23 LN al azar dura 168 px frente a los 175 de la barra.
- **Qué se lee:** la traza NEGRA, que es la media de las 6 Full (en la imagen, píxeles < 70 de gris). Las 6 células sueltas, en gris, se leen como envolvente (mínimo y máximo de cualquier píxel < 200).
- **Grosor de la traza negra** en el tramo plano: 0,5 Hz.
- **Cómo calcularon la tasa los autores** 🟢: «kernel density estimates with a 150-ms hanning window». El modelo tiene que medirse con la misma ventana centrada.
- **Comprobación con la lectura anterior:** coincide con `~/proyectos/mosca-lecturas/hz_ln/INFORME.md` (tabla 1) en el pico (84), en el reposo (0) y en el tramo final (0–1), **pero solo si los tiempos se cuentan desde el arranque de la respuesta y no desde la barra** (§3).

## 2. Resultado: lo que exige la misión frente a lo que hay en la figura

| Exigencia (MISION §1.1) | Cifra de la misión | Lectura (media de 6 Full) | Error de lectura | Células sueltas (envolvente) | ¿Coincide? |
|---|---|---|---|---|---|
| A1 reposo | ≤ 1 Hz | **0,0 Hz** | ± 0,7 (1 px) | 0 a 1,3 | Sí |
| A2 pico | 84–100 | **83,5 Hz** a 0,18 s de la barra | ± 1,5 (1 px + vecinos del pico) | **≥ 99,6 (cortadas por el techo del panel)**; al menos 2 de 6 llegan al techo | **El 84 sí; el 100 NO es un dato** (§4) |
| A3 a 0,3 s | ≈ 10 | 12,4 desde el arranque · **26,1 desde la barra** | banda 8,1–20,4 (arranque) · 11,5–82 (barra) | 1,8–33,6 (arranque) | Solo desde el arranque |
| A3 a 0,55 s | ≈ 4 | 3,9 desde el arranque · 5,6 desde la barra | banda 2,5–5,7 (arranque) · 3,5–8,6 (barra) | 0–14 (arranque) | Sí, con cualquier origen |
| A3 desde 1,3 s (hasta 2 s) | 0–1 | **0,64 de media** | máximo del borde 1,6 | −0,4 a 3,0 | Sí |
| A3 cociente sostenido/pico | ≤ 0,05 | 0,007 (media 1,5–2 s / pico de la media) | — | Fig. S6F por célula: 0,00–0,05, ± 0,02 (INFORME tabla 2) | Sí |

**Cómo se ha calculado la «banda» de A3:** es el mínimo y el máximo de la traza negra (bordes incluidos) dentro de ± dt del instante. dt = √(error del origen² + 1 px² + (4 % · t)²):
- 0,05 s si el origen es el arranque;
- 0,08–0,09 s si el origen es la barra.

En la bajada rápida (≈ 0,2–0,45 s) la tasa cae ≈ 75–190 Hz/s. Por eso **el error de tiempo domina** sobre el error de la tasa.

## 3. Hallazgo 1: «a los 0,3 s» depende de desde dónde se cuente

La media de las Full sube por encima de 5 Hz **0,093 s después del inicio de la barra**, y llega a la mitad del pico a los 0,133 s. Es el retraso del olfatómetro (el tubo que lleva el olor) más el efecto de la ventana Hanning centrada.

Si se mide desde la barra, a 0,3 s la media está todavía en la bajada del pico: **26 Hz**, no 10.

Las cifras de la misión (≈ 10, ≈ 4 y 0–1) salen **contando desde el arranque de la respuesta**:

| Instante (s) | Desde la barra | Desde el arranque (> 5 Hz) | Desde la mitad del pico |
|---|---|---|---|
| 0,30 | 26,1 [11,5–82] | **12,4 [8,1–20,4]** | 9,2 [6,6–15,3] |
| 0,55 | 5,6 [3,5–8,6] | **3,9 [2,5–5,7]** | 2,8 [2,3–4,9] |
| 0,90 | 3,1 [1,6–4,2] | 1,9 [0,6–4,2] | 1,2 [0,6–3,5] |
| 1,3–2,0 (media) | 0,65 | 0,64 | 0,60 |

**Consecuencia para el banco** ⚪ (propuesta; la decide el matemático, guardián de la medida):
- En la red, el olor llega a los receptores sin retraso de tubo. `banco/registros/m2/referencia-red.md` mide A3 «a 0,30 s del inicio del olor».
- Con ese origen, un modelo que copiara exactamente la media real daría ≈ 26 Hz a 0,3 s. **Suspendería A3 siendo perfecto.**
- Propongo medir A3 en el modelo **desde su propio arranque**: el primer instante en que su tasa Hanning de 150 ms cruza 5 Hz. Es el mismo criterio que la columna central.
- Tolerancias con ese origen:
  - **0,3 s: 8–20 Hz**;
  - **0,55 s: 2,5–5,7 Hz**;
  - **1,3–2 s: media ≤ 1,6 Hz** (por célula, ≤ 3);
  - **cociente ≤ 0,07** (0,05 de S6F + 0,02 de lectura).
- Si se prefiere mantener el origen en el inicio del olor, la tolerancia honrada a 0,3 s es 11–82 Hz, que no discrimina nada.

## 4. Hallazgo 2: el «100» de A2 es el techo del eje, no un máximo medido

- El panel de las Full está cortado a 99,6 Hz. Al menos 2 de las 6 células grises llegan a ese techo: a 0,14 s y a 0,23 s de la barra. La lectura de antes ya lo decía: «células sueltas ≥ 100 (se salen del eje)».
- Lo que sí se mide:
  - pico de la **media** de las 6 = **83,5 ± 1,5 Hz**;
  - pico de las células sueltas **≥ 99**, sin techo conocido.
- **Propuesta** ⚪:
  - A2 con la media de las Full del modelo: 82–85 Hz.
  - Por célula: que ninguna quede por debajo de lo que permite la media.
  - El límite superior de 100 Hz NO tiene dato. Si se mantiene, se declara como supuesto ⚪, no como 🟡.
- Aviso: la red mide la «media del tipo» juntando 4 células, y la figura promedia 6 células de 6 moscas. Promediar no cambia el pico de la media si las células disparan a la vez.

## 5. Errores, en una línea cada uno

- **Tasa en tramos planos:** ± 0,7 Hz (1 px nativo). El grosor de la traza negra (0,5 Hz) cabe dentro.
- **Tasa en el pico:** ± 1,5 Hz. La columna nativa es de 33 ms y el máximo puede caer entre dos.
- **Tiempo:** ± 0,033 s por píxel; ± 0,07 s en el origen si se toma la barra; ± 4 % de escala.
- **Lo que NO es error de lectura sino biología:** la dispersión entre células (columna «células sueltas»). Sirve para A2/A3 por célula, no para la media.

## 6. Diferencias con la lectura del 19/11 (`hz_ln/INFORME.md`, tabla 1)

- El pico de la media cae a **0,18 s** de la barra, no a «0,1–0,15 s». La subida empieza a 0,09 s.
- El margen de antes («± 2, ± 5 en picos») vale para la tasa, pero **no incluía el error de tiempo**, que en la bajada es el dominante.
- Lo demás coincide.

## 7. Cómo definen los autores el cociente de S6F (añadido el 27/11)

- 🟢 STAR Methods: «To calculate the odor response peak-to-steady ratio, we divided the maximum rate within the first 350 ms by the maximum rate of the last 250 ms, here focusing on the 2-s stimulus.»
- El eje de S6F pone «steady / peak». Por tanto, lo que se compara es el **máximo de los últimos 250 ms del olor** frente al **máximo de los primeros 350 ms**.
- El banco (`referencia-red.md`) usa otra cosa: la media de 1,3 a 2 s entre el pico.
- Para que el modelo se compare con S6F (0,00–0,05 ± 0,02), propongo medir el cociente igual que los autores ⚪: máximo de la tasa Hanning en 1,75–2,0 s dividido entre el máximo en 0–0,35 s. Con el máximo en vez de la media, el cociente sale algo mayor.
