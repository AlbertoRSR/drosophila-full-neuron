# Fig. 3C de Barth-Maron 2023 (Full, escalón de corriente) — lectura CERRADA

*Lector de figuras, 22/11/2026. Todo es 🟡 (leído de figura). Números en `bm3C.json`; imagen de comprobación `bm3C_comprobacion.png` (marcas dibujadas ENCIMA del vector original del PDF) y `bm3C_octavo_zoom.png` (el 8.º evento ampliado).*

## 1. Métodos (dos, independientes en la lectura)

| | Método 1: vector del PDF | Método 2: JPEG del editor |
|---|---|---|
| Fuente | `pdf/Barth-Maron_2023.pdf`, pág. 5: el trazo es un contorno vectorial (22 395 segmentos) | `patchy/figs_bm/gr3_lrg.jpg` (3333 × 1994), otra maquetación de la figura |
| Código | `bm3C_leer.py` → `bm3C_analisis.py` (bordes de la tinta rasterizada a 100 px/pt) | `bm3C_jpeg_leer.py` (gris crudo con ffmpeg; centroides de gris) |
| Resolución | 1,39 ms y 0,017 mV por píxel | 20,0 ms y 0,25 mV por píxel |
| Escala de voltaje | 4 marcas, 1,7489 mV/pt, residuo < 0,001 pt | 4 marcas, 0,2518 mV/px, residuo < 0,05 px |
| Escala de tiempo | barra «1 sec», de centro a centro de las patitas: 7,197 pt | ídem: 49,96 px |
| Comprobación de la escala con la Fig. 3B (barra del olor, «2 s» en el pie) | 1,975 s | 1,977 s |
| Tiempos | borde superior (pico) y centro de la banda alta | centroide horizontal de la tinta en las filas que solo cruza el trazo vertical |

**Error de escala de tiempo: ± 1,2 %** (lo que se desvía la barra del olor de la 3B). Error de escala de voltaje: despreciable.

**Pluma** (grosor del trazo): 0,413 pt = **0,72 mV × 57,4 ms**, con uniones redondas. La tinta es la traza real «engordada» con una elipse de 28,7 ms × 0,36 mV de semiejes. Todo lo que dure menos de ≈ 57 ms se pierde: la anchura de los disparos NO es medible.

**Límite de la independencia:** los dos métodos salen del mismo dibujo del artículo. Confirman la LECTURA; no pueden descubrir una errata en el rótulo «1 sec». Lo que apoya la barra es la Fig. 3B (su barra de 200 ms da 1,98 s al olor de 2 s). **Ojo (26/11):** eso solo prueba que la barra de la 3B está bien dibujada; la 3B tiene su propia escala (54,7 pt/s frente a 7,2 pt/s de la 3C), así que NO valida la barra «1 sec» de la 3C. Ver §7.

## 2. Resultados (t = 0 en el salto del voltaje al empezar el escalón)

| Qué | Valor | Vector / JPEG | Error |
|---|---|---|---|
| Duración del escalón (salto de subida → salto de bajada) | **6,00 s** | 6,005 / 6,002 | ± 0,07 s (escala). El pie dice 3 s; la figura dice 6. El `.npy` antiguo daba 5,7 porque medía la barra por fuera. |
| Línea de corriente dibujada | empieza 24 ms antes del salto del voltaje; dura 5,99 s | 5,992 / 5,993 | es un esquema; el origen es el voltaje |
| **Disparos** (centro, media de métodos) | **0,169 · 0,594 · 0,870 · 1,004 · 2,081 · 2,885 · 4,222 · 5,981 s** | diferencia máx. 2 ms | ± 1,2 % de escala (± 0,05 s a 4 s). El vértice del pico sale 3–8 ms antes que el centro (0,166 · 0,587 · 0,862 · 1,000 · 2,074 · 2,880 · 4,215 · 5,978). |
| Altura de los disparos sobre la base previa | 28,5 · 29,3 · 27,5 · 28,7 · 30,7 · 28,5 · 29,4 · 30,2 mV | pico: +2,9 … +7,7 mV | pico del dibujo; si el registro se submuestreó al dibujar, puede estar recortado |
| D1, antes (−1,8 a −0,04 s) | mitad **−45,3 mV** (sd 1,24); borde inferior −46,4 | −45,32 / −45,31; inf. −46,41 / −46,46 | ± 0,05 mV de lectura; ± 0,36 por borde (pluma) |
| D3, meseta (0,3–5,5 s, sin ± 60 ms de los disparos) | mitad **−23,6 mV** (mediana −23,7; sd 1,71); borde inferior −25,1 | −23,57 / −23,57; inf. −25,12 / −25,20 | ídem |
| Salto del escalón ΔV | 21,7 mV (mitad); 21,3 mV (borde inferior) | | la regla cambia R ≈ 2 % |
| D4, subida (mitad) | 30 ms −29,5 · 50 ms −27,2 · 67 ms −26,3 · 100 ms −25,5 mV | | antes de 29 ms no vale (pluma); 150–200 ms tapado por el 1.er disparo |
| D6, ruido de la meseta | sd 1,71 mV (JPEG 1,69); autocorrelación 0,93 · 0,77 · 0,57 · 0,23 a 19 · 38 · 57 · 95 ms | | a 19 ms la impone en parte la pluma |
| D13, ruido antes | sd 1,24 mV (JPEG 1,22); autocorrelación 0,92 · 0,79 · 0,63 · 0,41 | | ídem |
| D11, máximo sin disparo | mitad −17,6 mV a 1,43 s (borde superior − media pluma: −15,5) | | |
| D15, tras quitar la corriente (desde 6,005 s) | +0,1 s −44,9; mínimo 0,05–0,4 s −46,1; media 0,8–1,8 s −45,9; después −47,4; loma de −35,7 mV a 0,43 s | | |

## 3. El 8.º evento (5,98 s): es un DISPARO 🟡

1. **Forma:** igual que los otros siete. Sube desde la meseta (base −23,5 mV), llega a +6,6 mV y empieza a bajar. En el zoom (`bm3C_octavo_zoom.png`) la bajada del disparo se ve interrumpida hacia −16 mV y DESPUÉS viene la caída recta del fin del escalón hasta −45. Es decir, primero el disparo y luego el salto.
2. **Altura:** 30,2 mV sobre la base, dentro del rango de los otros siete (27,5–30,7). Ancho de tinta 66,7 ms frente a 63,9–65,3: el mismo, limitado por la pluma; lo poco de más se debe a que la bajada se junta con el salto.
3. **Tiempo:** el pico está 24 ms ANTES del salto de bajada del voltaje (5,981 frente a 6,005 s), con la corriente todavía puesta. Los dos métodos coinciden (5,981 / 5,982).
4. **Signo:** al quitar una corriente que despolariza, un artefacto del amplificador iría hacia ABAJO, no hacia arriba. Un rebote al quitar la corriente tampoco puede ser: la membrana se va a hiperpolarizar.
5. **Control con el mismo montaje:** los 4 trazos de Patchy de la misma figura (mismos escalones, mismo equipo) NO tienen ningún pico al final: su máximo entre 5,85 y 6,10 s no pasa del máximo de su propia meseta (−39,7/−40,1; −25,8/−23,9; −11,0/−10,5; +2,2/+3,5 mV). La Full llega a +7,0 frente a un máximo de meseta de −15,7.

**Conclusión:** son **8 disparos durante el escalón**, el último a 5,98 s. El «artefacto de 5,70 s» que usaba el equipo era este disparo leído con la escala antigua.

## 4. Pendiente

- Cotas de la línea real bajo la tinta (erosión con la elipse) para D4, D11 y el ruido sin el filtro de la pluma.

## 5. Deriva de la meseta (PLAN §10.17; `deriva_extra.py` → `deriva_extra.json`)

Ajuste recto de 0,3 a 5,5 s, malla de 1 ms, sin ± 60 ms de cada disparo (lectura vectorial). El error sale de la dispersión de las medias de bloques de 0,5 s, porque el ruido está correlacionado.

| | Pendiente | sd | sd sin deriva |
|---|---|---|---|
| Mitad del trazo | **−0,05 ± 0,15 mV/s** | 1,71 | 1,71 |
| Borde inferior | −0,12 ± 0,14 mV/s | 1,55 | 1,54 |

**La meseta de la 3C no deriva** de forma medible: en 5,2 s se mueve < 0,8 mV, dentro del error. Quitar la deriva no cambia la sd.

## 6. sd de la meseta por tramos (PLAN §10.19; `tramos_3C.py` → `tramos_3C.json`)

Lectura vectorial, mitad del trazo (con pluma, como D6), malla de 1 ms, sin ± 60 ms de cada disparo. Cada sd se mide alrededor de la media de su tramo, sin quitar deriva. El error de la sd es sd/√(2·Neff), con Neff = N/(1 + 2·Σρ): la autocorrelación ρ se suma hasta su primer cero.

| Tramo | Media | sd | τ integrada | Neff | Error de la sd | Disparos excluidos |
|---|---|---|---|---|---|---|
| 0,3–2,0 s | −23,35 | **1,82** | 123 ms | 10,9 | ± 0,39 | 3 |
| 2,0–3,7 s | −23,73 | **1,38** | 227 ms | 6,4 | ± 0,38 | 2 |
| 3,7–5,5 s | −23,61 | **1,85** | 137 ms | 12,2 | ± 0,37 | 1 |

**Cociente último/primero: 1,01 ± 0,30.** La sd no cambia de forma medible a lo largo de la meseta. Con tan pocas muestras independientes (6–12 por tramo), el error de cada sd es de ≈ 20–28 %.

## 7. Duración del escalón: ¿3 s o 6 s? (misión 2, vía V4; lector, 26/11/2026)

**Datos a favor de cada una:**

| A favor de 6 s | A favor de 3 s |
|---|---|
| Barra «1 sec» de la 3C: el escalón mide **6,00 ± 0,07 s** 🟡 (vector y JPEG coinciden). | Pie del artículo: «3-s pulses of 50, 75, 100, and 125 pA» 🟢. |
| Los autores dibujan bien sus barras en otro panel: en la 3B, la barra de 200 ms da 1,977 s al olor de 2 s 🟡. | Tesis de Barth-Maron (2022), Fig. 8B, con los MISMOS escalones de la Patchy: «duration of 3s» 🟢. La tesis no tiene barra de tiempo; la barra se añadió en el artículo. |

**Comprobaciones nuevas:**
1. **La Full y la Patchy tienen el mismo escalón.** Los bordes del escalón de la Full (voltaje, 486,132 / 529,254 pt) y los de la Patchy (línea de corriente, 486,131 / 529,253 pt) coinciden con un margen < 0,002 pt (< 0,3 ms) 🟡 (`bm3C_calibracion.json`, `patchy3C_saltos.json`). Que dos barridos con duraciones distintas, ajustados cada uno a su eje, cayeran en el mismo sitio con esa precisión sería una casualidad. Por tanto, **lo que se diga de la Patchy vale para la Full**: la pregunta es si la barra o el texto están mal.
2. **El ruido como reloj interno no decide** (`bm3BC_ruido_escala.py` → `bm3BC_ruido_escala.json`). Se compara la autocorrelación del ruido de reposo de la Patchy en la 3B (escala conocida) con la de la 3C (4 barridos, antes y después del escalón), a igual duración de tramo (0,5 s) y con la pluma igualada.
   - Hipótesis de 6 s: 0,72/0,35/0,06 en la 3C frente a 0,75/0,37/0,08 en la 3B, a 20/40/60 ms.
   - Hipótesis de 3 s: 0,59/0,20/−0,03 frente a 0,58/0,28/0,09.
   - **Las dos encajan:** el grosor de la pluma (57 o 29 ms) tapa el ruido de la célula, que es más rápido (≈ 35–40 ms). Una primera versión con tramos de distinta duración parecía dar la razón a 3 s; era un sesgo del tramo corto y queda descartada.
3. Los vértices del contorno vectorial no sirven de reloj: salen de convertir el trazo en contorno, no del muestreo.

**Decisión del lector:**
- **Más probable: 3 s** ⚪, con un peso de ≈ 60/40. Es un juicio, no una medida.
  - El texto de la duración está escrito dos veces y se redactó a partir del protocolo, la primera vez sin la figura.
  - La barra es un solo dibujo añadido después.
  - Un error de exactamente × 2 en el eje es el típico de una frecuencia de muestreo mal puesta al dibujar.
  - La barra correcta de la 3B solo prueba que esa otra barra está bien.
- **Con su error:**
  - si es 3 s: **3,00 ± 0,04 s**, porque la barra tendría que estar mal justo × 2 (error de escala ± 1,2 %);
  - si es 6 s: **6,00 ± 0,07 s**.
  - Valores intermedios, no: la figura y el texto solo admiten una de las dos.
- **No se puede demostrar con la figura.** V4 tiene que correr las dos, como ya dice la misión.
- **Salman no lo resuelve directamente:** sus escalones son de 500 ms, con otro protocolo y otra línea (VT043679; investigador, 26/11). Solo puede dar una pista débil con la latencia del primer disparo y la adaptación (ver `figuras/salman_7full.md`).
- **Si es 3 s, cambian los tiempos de la 3C** (todos × 0,5):
  - primer disparo a 0,085 s (sigue dentro de R3, 0,05–0,5);
  - 8 disparos en 3 s;
  - «tras 2 s» de R5 pasaría a «tras 1 s».

  Lo tiene que adaptar el matemático en `puntuacion_directa.js` para la variante de 3 s.
