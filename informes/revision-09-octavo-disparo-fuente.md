# Revisión 09 — PLAN §10.12: el 8.º evento es un disparo; `figuras/bm3C.json` como fuente única de la real

*Revisor del Equipo Full, 22/11/2026, 00:07. Solo lectura. Leídos: PLAN §10.12, `figuras/bm3C.md` §1–§3, `figuras/bm3C.json` (todas las claves), la imagen `figuras/bm3C_octavo_zoom.png` (vista por mí), `figuras/bm3C_jpeg.json` y `banco/banco_full.js` l. 137–145.*

**Siglas:** D10 = número de disparos en el escalón · D16 = intervalos entre disparos · D5 = cambio del soma tras cada disparo · D12 = voltaje antes de los disparos tardíos · pluma = grosor del trazo del dibujo (57 ms × 0,72 mV).

---

## 1. El 8.º evento (5,98 s) es un disparo — **APROBADO**

Comprobado:
- **Imagen ampliada:** se ve una subida fina desde la meseta hasta muy arriba y, DESPUÉS, la caída recta del final del escalón, que arranca desde la mitad de la meseta y no desde el pico. Es lo que dice el lector: primero el disparo y luego el salto.
- **Altura** 30,2 mV, dentro del rango de los otros siete (27,5–30,7); ancho de tinta 66,7 ms (los otros, 63,9–65,3: lo marca la pluma).
- **Tiempo:** 5,981 s (vector) y 5,982 s (JPEG), 24 ms antes del salto del voltaje (6,005 s). Los dos métodos coinciden.
- **Signo:** quitar una corriente despolarizante da un artefacto o un salto hacia ABAJO, no hacia arriba.
- **Control:** los 4 trazos de Patchy del mismo panel no tienen nada al final (su máximo entre 5,85 y 6,10 s no pasa del de su meseta); la Full llega a +7,0 mV con una meseta que no pasa de −15,7.
- **Sin circularidad:** está decidido antes de cualquier corrida con el montaje nuevo. La única vez que se miró D10 para elegir algo (umbral −38) ya está anulada (PLAN §6.2).

Condiciones:
1. **Ventana de recuento:** en el modelo, D10 cuenta los disparos desde el inicio del escalón hasta el salto de bajada (6,0 s en el modelo), no hasta 5,7 s ni hasta 5,5 s. Si el modelo cuenta con la misma pluma, un disparo a < 29 ms del final se mezcla con el salto en el dibujo: el banco debe contar disparos por sus instantes reales, no leyéndolos del dibujo del modelo.
2. **D16 añade el intervalo 4,222 → 5,981 s (1,76 s).** Sigue siendo informativa, no suma.
3. **Margen del 8.º:** por la escala, ±1,2 % (±0,07 s). Coincide con el error de la duración del escalón, así que el modelo se compara en «tiempo antes del final» y en «tiempo desde el inicio», y se dan los dos.
4. **MISION §4 («7 disparos… el de 5,70 s es un artefacto») queda superada.** No la toco (no es mío), pero el informe de ronda a Alberto debe decirlo, junto al cambio de escala (6,0 s y +4,5 % en los tiempos).

## 2. `figuras/bm3C.json` como fuente única de la real — **APROBADO, con dos condiciones**

- Contiene: método, calibración con errores, escalón 6,0 ± 0,07 s, 8 disparos (por método y su media), D1, D3, ΔV 21,74, D4, D6, D13, D11, D15 y el veredicto del 8.º, con el límite «mismo dibujo» escrito. Coincide con lo que revisé en `bm3C_jpeg.json` y en el traspaso del lector. ✔
- **Condición 1 — D5 y D12 no están en el json.** El −0,69 de D5 lo calcula el banco sobre la traza vectorial (`banco/real_vector.json`). Eso está bien (la misma regla en la real y en el modelo), pero entonces hay DOS fuentes: los resúmenes del lector (`bm3C.json`) y la traza (`real_vector.json`). Pido que el banco imprima, en cada registro, sus propias cifras de la real a partir de la traza y las compare con `bm3C.json` donde las dos existan (D1, D3, ΔV, D6, D13, D11, D15 y tiempos): si alguna difiere más que el error de lectura (±0,05 mV; ±2 ms), se para.
- **Condición 2 — la traza la produce el lector.** `real_vector.json` debe decir de qué archivo del lector sale (`bm3C_traza_vector.npz`) y con qué sha256. Si el lector rehace la lectura (por ejemplo, con las cotas bajo la tinta que tiene pendientes), se rehace la traza y se vuelve a comparar.
- Las cotas «bajo la tinta» (pendientes del lector) NO pueden cambiar las dianas en silencio: si llegan, entran como lectura nueva con su informe, antes de cualquier puntuación.
