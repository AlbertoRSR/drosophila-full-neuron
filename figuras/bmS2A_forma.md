# Fig. S2A de Barth-Maron 2023: forma temporal del voltaje de la Full con olor

*Lector, 27/11/2026, a petición del ingeniero (diagnóstico de A3, PLAN-2 §P2-57). Todo es 🟡 (leído de figura) salvo lo marcado. Código `figuras/bmS2A_leer.py`; números en `figuras/bmS2A.json`; trazas en `figuras/bmS2A_celula{1,2}.npz`.*

## 1. Lectura

- **Fuente:** suplemento mmc1, pág. 3, panel «LN2F_b» (línea R78F09).
  - 2 células, un solo ensayo cada una («single trials»).
  - 2-heptanona 10⁻², dos pulsos de 2 s.
  - La figura es una imagen de 2,77 px/pt.
- **Calibración:** cada traza tiene sus marcas de −30 y −60 mV. 1 px nativo = **1,0 mV** y **0,032 s**. Los 2 s salen de las barras verdes.
- **Voltaje sin disparos.** Los autores quitan los disparos con una mediana de 40 ms 🟢 (STAR Methods). Aquí, columna a columna:
  - (a) la mediana de la tinta;
  - (b) el borde inferior de la tinta más media pluma;
  - después, una mediana de 40 ms sobre cada una.

  Mientras hay disparos, (a) se va hacia arriba y (b) hacia abajo. **El valor real queda entre las dos.**
- **Origen del tiempo:** el arranque de la respuesta (subida de más de 5 mV). Cae a **0,015–0,03 s del inicio de la barra verde**, dentro de 1 px. En esta figura la barra y la respuesta van juntas: no hay el retraso de 0,09 s que se ve en S6E.

## 2. ΔV sobre el reposo (mV)

Cada casilla da (a) / (b). Reposo = mediana de −0,6 a −0,05 s.

| t (s) | Célula 1, pulso 1 | Célula 1, pulso 2 | Célula 2, pulso 1 | Célula 2, pulso 2 |
|---|---|---|---|---|
| Reposo (mV absolutos) | −60,2 | −62,6 | −60,2 | −62,6 |
| 0,05 | +25,9 / +18,8 | +26,0 / +16,9 | +23,5 / +16,6 | +24,2 / +16,2 |
| 0,10 | +25,0 / +14,4 | +26,1 / +15,3 | +23,1 / +15,0 | +24,1 / +15,2 |
| 0,20 | +21,6 / +14,0 | +21,8 / +14,2 | +20,8 / +14,1 | +21,1 / +16,4 |
| 0,30 | +20,2 / +15,6 | +19,7 / +16,5 | +18,5 / +15,7 | +21,0 / +20,3 |
| 0,55 | +15,1 / +13,7 | +15,6 / +14,4 | +17,2 / +16,2 | +16,6 / +15,7 |
| 1,0 | +14,9 / +11,5 | +16,3 / +15,1 | +15,5 / +14,8 | +17,1 / +16,6 |
| 1,5 | +12,4 / +12,1 | +13,2 / +12,4 | +14,5 / +13,8 | +13,3 / +12,2 |
| 2,0 | +12,4 / +11,9 | +11,0 / +10,5 | +13,6 / +13,4 | +11,8 / +11,1 |
| **Media de 0,3 a 2 s** | **+13,7 / +12,4** | **+14,3 / +13,4** | **+15,0 / +14,1** | **+15,8 / +15,1** |
| Pendiente de 0,3 a 2 s (mV/s) | −4,4 | −4,3 | −3,3 | −2,4 |
| Mínimo tras el olor (mV absolutos) | −67,1 | −67,1 | −65,3 | −64,8 |
| Media de 0,2 a 0,8 s tras el olor | −65,5 (−5,3 bajo el reposo) | −66,0 (−3,4) | −63,2 (−3,0) | −64,6 (−1,8) |

**Error de lectura:**
- **De 0,3 a 2 s** (pocos disparos): **± 1,5 mV**. Sale de sumar 1 px (1 mV), la escala (≈ 1 %) y la mitad de la diferencia entre (a) y (b), que es ≤ 1,7 mV salvo puntos sueltos.
- **De 0 a 0,3 s:** **± 4–5 mV**, porque los disparos tapan la meseta. El valor está entre (b) ≈ +15 y (a) ≈ +25.
- **Tiempo:** ± 0,03 s.
- **El reposo justo después del olor** depende de qué se tome como reposo previo; varía 2,4 mV entre pulsos.

## 3. Respuesta a la pregunta del ingeniero

**Sí: la meseta real se sostiene de 0,3 a 2 s.**
- Media de 0,3 a 2 s: **+12,4 a +15,8 mV** en los 4 pulsos (2 células × 2 pulsos), con ± 1,5 de lectura.
- Baja despacio, **−2,4 a −4,4 mV/s**: de ≈ +15–16 a los 0,55 s a ≈ +11–13 a los 2 s.
- No cae nunca por debajo de +10,5 mV mientras dura el olor.
- Una meseta de +3…+7 mV, como la del modelo, queda **≥ 5 mV por debajo** en todo el tramo (más de 3 veces el error de lectura) y en las 4 trazas.

**Aviso:** son **2 células y un ensayo de cada una**. La dispersión entre células solo se puede estimar con la Fig. 2D (n = 17 a 10⁻²).

## 4. Fig. 2D (+7 / +11 / +14 mV a 10⁻⁶ / 10⁻⁴ / 10⁻²)

- **Ventana de medida: el artículo NO la dice** 🟢. He buscado en el pie, los STAR Methods y el suplemento: solo dice «Change in membrane voltage versus odor concentration» y que los disparos se quitan con la mediana de 40 ms.
- ⚪ El +14 a 10⁻² encaja con la media de 0,3 a 2 s de S2A (+12,4 a +15,8). Una media de 0 a 2 s saldría ≈ 1–2 mV más alta por el arranque, y también cabría con la dispersión de n = 17. **No se puede saber cuál usaron.**
- **2B y 2C no tienen trazas en el tiempo:** 2B son imágenes de confocal y 2C es conectividad 🟢 (pie de la Fig. 2).
- La Fig. 2D no trae curvas medias en el tiempo. Las únicas trazas de voltaje de la Full con olor en el artículo son la 3B (una Full) y esta S2A.
- **La 3B está en VECTOR** (dibujo 348 de la pág. 5 del PDF, a 54,7 pt/s). Si hace falta una tercera traza más precisa (≈ 0,02 mV y 1 ms), el lector la saca con el método de `bm3C_leer.py`.
