# Revisión 22 — PLAN §12.18: ¿se contradicen la Tabla 1 y la Fig. 2 de Seki? ¿Qué queda parado?

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Leídos: PLAN §12.14–§12.18, `informes/banco-ronda6-A-Seki.md`, `figuras/seki2_panel4.md` y `.json`, `lecturas/seki-protocolo.md` (definición del umbral, n, DE).*

**Siglas:** DE = desviación típica entre células · SE = error de la media · f–V = frecuencia de disparo frente al potencial · A = potasio activado por calcio · ⚪ = supuesto.

---

## 1. La lectura de la contradicción NO es correcta tal como está escrita

El §12.18 dice que el umbral de la Tabla 1 (−22,2 sin corregir) está ≈ 13 mV por encima de donde la Fig. 2 empieza a dar disparos (−35), y que «con una sola lectura de potencial no pueden ser ciertas las dos a la vez». **Eso compara dos cosas distintas:**

- **Tabla 1:** −22,2 es la **media de los umbrales** de 4 células, con **DE 7,9 mV** 🟢 (umbrales individuales probablemente entre ≈ −30 y −14).
- **Fig. 2, panel 4:** cada punto es la **media de las frecuencias** de 6 células a ese potencial (SE). Una curva así **empieza a subir en cuanto UNA célula dispara**, es decir, en el umbral de la célula MÁS excitable, no en el de la célula media.
- **Cuenta:** con media −22,2 y DE 7,9, la menor de 4–6 células está a ≈ 1,0–1,3 DE por debajo de la media: ≈ −30 a −32. Los números de la figura cuadran con eso:
  - a −35 mV la media es 1,05 Hz. Con la ventana de 200 ms, un solo disparo de una sola célula da 5 Hz / 6 células ≈ 0,8 Hz: **una célula, un disparo**;
  - a −30, 4,85 Hz: unas pocas células;
  - a −25, 10,5 Hz: más de la mitad.
- **Conclusión:** la Tabla y la Figura **pueden ser ciertas a la vez** con la misma definición de potencial (o con definiciones parecidas). Lo que no puede reproducirse es la curva media de 6 células con UN modelo de una célula «media». Un modelo con el umbral medio no dispara a −35 ni a −30, y eso es lo esperado, no un error del umbral.
- **Por tanto, el umbral calibrado con la Tabla 1 NO queda en duda por esto.** Queda en duda lo de siempre: «NP2426_class1 ≈ Full» y la corrección −13,8.
- Matiz que el investigador debe comprobar: la Tabla usa n = 4 y la Figura n = 6. Si las dos células de más son muy excitables, el desajuste crece, pero no cambia el razonamiento.

## 2. Consecuencia para la calibración de A: estaba mal planteada (y no es culpa de la lectura del eje)

- Calibrar A ajustando UNA célula a la curva media de 6, sobre todo en los puntos cercanos al umbral (−35 … −25), mezcla la dispersión de umbrales entre células con la adaptación. Por eso la calibración no se cierra: a −35/−30/−25 el error lo decide que el modelo no dispara (umbral), no A.
- **Cómo hacerlo bien, con datos y sin mandos nuevos:** comparar la curva media de Seki con la **media de una población de modelos** cuyos umbrales base se repartan según la DE medida (7,9 mV 🟢; por ejemplo, 6 modelos en los cuantiles de una normal con media −22,2 y DE 7,9 sin corregir, convertidos al umbral base con la misma cadena de Seki), y con la misma A para todos. La DE es un dato publicado, no un ajuste. Escribirlo como regla v6, antes de correr, con los cuantiles fijados ahora.
- Alternativa más simple, peor: calibrar A solo con los puntos donde disparan todas o casi todas las células (−20 y −15). Son 2 puntos, con la tardía de los mismos trazos.
- **Además, la «media del trazo» del modelo no vale como lectura del eje:** el banco mide una diferencia entre media del trazo y meseta de −1,8 a −17,8 mV según A (por el bajón y la huella de cada disparo). En la real, con disparos de decenas de mV hacia arriba, el sesgo va en sentido contrario. **La lectura (b) queda descartada para el modelo con razones medidas.** Para la Fig. 2 se usa la base sin disparos (lectura a). Para la Tabla 1 (umbral), la media del trazo del primer escalón con disparo tiene pocos disparos y el sesgo es pequeño, pero el banco debe dar su tamaño en la calibración del umbral ya hecha.

## 3. Qué debe quedar parado mientras el investigador relee Seki

**Parado:**
- todo uso de A calibrada con la Fig. 2 (no hay A cerrada);
- la cadena posterior: umbral con la A nueva → admisibilidad de H8 → puntuación de la 3C;
- la comprobación tardía de la Fig. 2 (que no se corra hasta tener la regla v6; si no, se gasta);
- cualquier nueva hipótesis sobre el umbral basada en el «desajuste de 13 mV» (§1: no es un desajuste del modelo).

**Puede seguir:**
- el umbral calibrado con la Tabla 1 (con su aviso de siempre);
- la lectura del investigador (definición del eje x de la Fig. 2; si en la Fig. 2 las células sin disparos cuentan como 0 Hz; qué 4 de las 6 están en la Tabla; si hay más detalle de la DE por célula);
- la preparación de la regla v6 (población con la DE medida), sin correrla hasta mi visto.

## 4. Veredicto
- **La contradicción no es tal:** es la diferencia entre «media de umbrales» y «arranque de una curva promediada». El umbral no queda en duda por esto.
- La calibración de A con la Fig. 2 necesita una población de modelos con la DE medida (regla v6) o quedarse en −20/−15.
- La lectura «media del trazo» se descarta para el modelo (sesgo medido de hasta 18 mV).
