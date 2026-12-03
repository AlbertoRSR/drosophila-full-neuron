# Qué precisión permiten de verdad los datos, y cuándo el modelo es «tan bueno como permiten las medidas»

*Ingeniero del Equipo Full, 22/11/2026. Cuentas: `ingenieria/servilleta.py` (final). Fuentes de los errores: PLAN §10.3, §10.8, §10.12, §10.19–20, §12.15; `figuras/seki2_panel4.md`; `figuras/deriva_extra.json`.*

**Siglas:** sd = desviación típica · SE = error de la media · n = número de células · CAL = calibración · COMP = comprobación · τc = tiempo de correlación del ruido.

---

## 1. Presupuesto de errores, fuente a fuente

### 1.1 Barth-Maron Fig. 3C (UNA célula, UN trazo, lectura vectorial)

| Magnitud | Error de LECTURA | Error de MUESTREO (una sola realización de un proceso con ruido) | Qué manda |
|---|---|---|---|
| Voltajes de nivel (D1, D3) | ±0,1–0,2 mV (pluma 0,36 mV; escala ±1–4,5 %) | con ruido sd 1,7 y ≈ 40 muestras independientes, la media tiene ±0,3 mV | muestreo, pero en D1 y D3 da igual: son exactas por construcción |
| ΔV del escalón 21,75 | ±0,2–1 mV (la escala vertical +4,5 % ya corregida) | ±0,3 mV | las dos, ≈ ±0,4 mV |
| sd de la meseta (D6) 1,71 | pequeña | τc ≈ 60 ms en 5,2 s → ≈ 43 muestras → **±11 %** (±0,19 mV) | muestreo |
| sd antes (D13) 1,24 | pequeña | 1,8 s → ≈ 15 muestras → **±18 %** | muestreo |
| Autocorrelaciones (D6) | — | ±0,1–0,15 cada una | muestreo |
| Tiempos de disparo | máx(±0,02 s; ±1,2 % de escala) = ±0,05 s a 4 s | **los tiempos de disparos sueltos son aleatorios**: con el ruido medido, el modelo los reparte en ±0,1–1 s según la semilla | **muestreo, por mucho** |
| Número de disparos (D10 = 8) | 0 (el 8.º, ya resuelto) | Poisson-like: ±√8 ≈ ±2,8 (menos si la célula es más regular) | muestreo |
| Máximo sin disparar (D11, −17,6) | ±0,4 mV | es el EXTREMO de un trazo con ruido: varía ±1–2 mV entre realizaciones | muestreo |
| **Escala de tiempo: 3 s (pie) frente a 6 s (barra)** | **factor 2 sistemático** | — | **el mayor error sistemático de toda la tabla.** La barra de la 3B se confirmó (1,977 frente a 2 s), así que 6 s es lo más probable, pero el aviso sigue abierto |
| Escalón de 50 pA ⚪ | ±20 % (40–60) | — | sistemático; se cubre con el barrido 40/50/60 |
| Corrección de unión líquida | −13 🟢 (Gouwens y Wilson); el cálculo de Henderson difiere ≈ 4 mV | — | sistemático, ±1–4 mV en todos los voltajes absolutos |

**Lección de taller:** en la 3C, la lectura de la figura ya NO es el factor limitante (la vectorial es ≈ 14 veces más fina que el .npy). **Lo que limita es que es UNA realización de un proceso con ruido.** Por eso el criterio «la real dentro del 5–95 % de 30 semillas» es el correcto, y por eso no tiene sentido perseguir décimas de segundo en un disparo suelto.

### 1.2 Seki 2010

| Magnitud | Valor | Precisión real |
|---|---|---|
| Umbral (Tabla 1, n = 4) | −22,2 ± 7,9 (sd) | SE ±3,95 mV. Con la corrección (−13,8 ± 1–4 mV sistemático), el umbral base del modelo no se puede fijar mejor que **±4–5 mV**. El banco lo cuantiza a ±1 mV: **la precisión efectiva es ±4, no ±1** |
| Bajón (n de la clase) | −4,6 ± 2,3 | ±50 % entre células: la Full concreta puede estar en 2–7 mV |
| Rin | 0,74 GΩ | una clase parecida, no la Full |
| Frecuencias de la Fig. 2D4 (n = 6) | media interpolada de 6 células con SE | SE de la figura, pero (a) es una curva INTERPOLADA a una rejilla de 5 mV y (b) **en los puntos con pocos disparos la SE subestima el ruido de recuento** (§3) |
| Trazos 2D1/2D2 | una célula, un trazo por corriente | cualquier cifra sacada de ahí es de UNA célula: factor 2 como mínimo |
| Supuesto «NP2426_class1 ≈ Full» | ⚪ | **sistemático y sin acotar.** Pesa en el umbral, en A y en el bajón: es el supuesto más cargado (revisión 20) |

---

## 2. Cuántas cosas independientes dicen de verdad los datos

- **3C:**
  - ΔV (exigida);
  - ruido (sd y forma: 2–3 números, gastados en el ruido);
  - D5 (gastada);
  - y el patrón de disparos: ≈ 8 tiempos que, siendo realistas, se resumen en 4–6 números poco correlacionados (primer disparo, ráfaga, pausa, sueltos tardíos, máximo sin disparar, D13, D15).
  - **Quedan ≈ 5–6 comprobaciones efectivas** (D7 está gastada).
- **Seki:** umbral (gastado), curva inicial (gastada para A), tardía (gastada), patrón (gastado). **Le queda la deriva** (ver `ingenieria-diagnostico.md`) y poco más.

**Consecuencia:** cada calibración nueva se come una parte de 5–6 comprobaciones. Con 1–2 calibraciones más, la 3C deja de poder distinguir un modelo bueno de uno ajustado. **Las piezas nuevas deben venir con valores medidos o calibrarse con datos que no sean de la 3C**, como ya se viene haciendo.

---

## 3. La tardía de Seki vale menos de lo que dice su χ²

- La tardía es la frecuencia en 200 ms pasados 2 s, en una población de 6 células.
- **Un disparo de una célula en esa ventana = 0,83 Hz de media de población.**
- Real a −25: 0,14 Hz = **≈ 0,17 disparos esperados** en toda la población. Modelo con A 2: 1,7–1,9 Hz = **≈ 2,0–2,3 disparos**.
- Con un recuento de Poisson, un modelo que espera 2,3 disparos da 0 disparos el **10 %** de las veces (P(≤ 1) ≈ 0,33).
- **La SE de 0,06 que pone la figura no es un error de recuento:** casi seguro sale de la interpolación entre células. Usarla en un χ² convierte una diferencia de 2 disparos en χ² ≈ 190 en ese punto.
- Además, la réplica sin ruido es determinista, y la real tiene ruido. Comparar un recuento determinista con una SE de interpolación exagera la diferencia.
- **Veredicto de taller:** el modelo adapta menos que la real cerca del umbral, y la dirección es coherente con la curva inicial (el modelo arranca menos excitable y adapta menos). Pero **el tamaño del fallo está sobrevalorado en un orden de magnitud por el χ²**. Propongo que en los informes se diga «≈ 2 disparos frente a ≈ 0,2 en la población (P ≈ 0,1)», no «χ²/3 = 64–90». No cambia nada de lo gastado; es cómo se cuenta.
- **Regla de taller para lo que venga:** donde la frecuencia salga de pocos disparos, el error debe ser como mínimo el de recuento, √(disparos esperados) / (n · ventana), además de la SE de la figura.

---

## 4. ¿Cuándo es el modelo «tan bueno como permiten las medidas»?

Propongo cuatro condiciones. El director y el revisor deciden si las adoptan.

**(1) Cada COMP dentro de lo que el modelo produce con su propio ruido.** La real cae dentro del 5–95 % de ≥ 30 semillas, a 40, 50 y 60 pA.

**(2) Pero no se exige el 100 % de aciertos.**
- Con 10 dianas independientes al 5–95 %, un modelo PERFECTO las pasa todas solo el **35 %** de las veces (0,9^10). Con 6 efectivas, el 53 %.
- Exigir «todas ✔» tumba modelos buenos por azar y empuja a ajustar la que falla. Es justo el camino del parche.
- **Propuesta:**
  - un único estadístico global escrito antes: por ejemplo, el número de COMP fuera del 5–95 % o la suma de los rangos de la real dentro del modelo;
  - se acepta si es compatible con un modelo perfecto (≤ 2 fuera de 10, o la prueba global con p > 0,05);
  - ninguna diana fuera del 1–99 %;
  - el matemático debería fijar el criterio exacto, con la correlación entre dianas.

**(3) Robustez.** Ninguna conclusión cambia al mover los valores inciertos dentro de su margen:
- escalón 40/50/60;
- unión líquida ±2 mV;
- umbral base dentro de su ±4 mV real (no solo ±1);
- A 2–3;
- C de uso o absoluta;
- bajón 2–7 mV.

Si algo solo sale con un valor exacto, no está «bien»: está ajustado.

**(4) Lo que no se puede mejorar con estos datos:**
- **los decimales de un tiempo de disparo suelto** (es azar);
- **la sd del ruido mejor que ±11 %**;
- **el umbral mejor que ±4 mV**;
- **la escala de tiempo** hasta cerrar el aviso 3/6 s;
- **todo lo que dependa de «NP2426 ≈ Full»**, hasta tener un registro de la Full en cerebro aislado.

Cuando el modelo cumpla (1)–(3), seguir mejorando algo de la lista (4) es perseguir decimales que no existen. **El siguiente paso útil sería el examen sellado (X2 Salman, X5), no más ajuste.**

---

## 5. En una frase

Los datos dan para decir **si el modelo hace lo mismo que la real con su propio ruido**, no para clavar tiempos ni décimas de mV. Hoy el modelo falla por mecanismo (ráfaga inicial, hueco de adaptación de 0,3–5 s), no por precisión. Cuando ese fallo se arregle, el listón razonable es el de las cuatro condiciones de arriba, y no «todo ✔».
