# Revisión 21 — Regla v3 de la calibración de A con Seki Fig. 2 (eje x = potencial)

*Revisor del Equipo Full, 22/11/2026, con el banco arrancando. Solo lectura. Leídos: `banco/examen/reglas/20261122-021542-director-A-con-Seki-fig2-v3.md`, `…021452-banco-A-con-Seki-detalles.md`, `figuras/seki2_panel4.md` (02:15:15) y la hora de `seki2_panel4.json` (02:14:54).*

**Siglas:** A = potasio activado por calcio · Rin = resistencia de entrada · ⚪ = supuesto · CAL = calibración.

---

## 1. Lo que está bien
- Que el eje x sea el potencial y no la corriente hace innecesaria la conversión por la Rin (mi condición 1 de la revisión 20), y eso es mejor: se compara a igual potencial, sin pasar por la R de otra célula. ✔
- Usar la definición de potencial de Seki («mean potential of the trace»), la misma con la que se calibró el umbral, es coherente. Rebuscar la corriente para cada A también. ✔
- Sin ruido; V1 y las 4 admisibles sin elegir; la malla con su ampliación escrita; la tardía como comprobación que no toca A. ✔

## 2. Lo que hay que arreglar ANTES de calibrar

1. **La ventana inicial está mal definida en el banco.** El lector lee en el pie: ■ = frecuencia «en los primeros 200 ms **tras el 1.er disparo**». El detalle del banco (punto 2) mide los disparos en [0; 0,2) s **desde el inicio del escalón**. No es lo mismo: si el primer disparo llega tarde, la ventana del banco pierde disparos. **Corregir:** ventana inicial = [t del primer disparo; + 0,2 s). Revisar también la tardía con la definición exacta del pie («200 ms pasados 2 s de estímulo»).
2. **Qué potencial es el del eje x es un supuesto ⚪.** Los puntos caen EXACTOS en −50, −45 … −15 (± 0,03 mV): son potenciales nominales o agrupados, no medidas sueltas. Que sean «el potencial medio del trazo con disparos» es la mejor lectura (es la definición de Seki para el umbral), pero no está escrito para esta figura.
   - **Condición:** se calibra con la definición de la v3, y se da AL LADO el resultado con el potencial de la meseta sin disparos (que la v3 ya calcula como información).
   - **Si el margen de A cambia mucho entre las dos definiciones** (no se solapan), el resultado se informa como «A depende de cómo se lea el eje x» y no como calibración cerrada.
3. **Los disparos del modelo entran en la media del trazo de forma distinta a los reales.** En el soma, el modelo dibuja el disparo con una huella de 1,5 mV (sin dibujo completo), y la célula real tiene disparos de decenas de mV durante unos ms. Con frecuencias de 10–20 Hz, eso cambia la media del trazo en ≈ 1–2 mV y desplaza qué corriente toca cada punto. El umbral se calibró con la misma definición, así que el sesgo es el mismo en los dos y en parte se compensa, pero hay que medirlo: **el banco debe imprimir, por punto, la diferencia entre la media del trazo y la meseta sin disparos.** Si supera 1 mV en los puntos que deciden (−25, −20, −15), se dice.
4. **Los puntos a 0 Hz (−50 … −30) casi no informan sobre A.** Dicen dónde empieza a disparar, que es lo mismo que ya fijó el umbral (doble uso suave). El ajuste de A lo deciden en la práctica −25, −20 y −15, que son también los de la comprobación tardía (los mismos trazos, en otra ventana). Debe constar: la comprobación tardía es de la misma serie y es menos independiente de lo que parece.
5. **Orden temporal (aviso):** la v3 (02:15:42) se escribió después de que existieran las cifras del lector (json 02:14:54, md 02:15:15). El director dice que solo sabía que el eje x era el voltaje, y es creíble. Pero, por la regla del §11.12, hay que declararlo.
6. **n = 6 en la figura frente a n = 4 en la Tabla 1:** la figura usa las 6 neuronas de la clase, y la neurona #1 seguramente está dentro. Que conste.

## 3. Veredicto
**La v3 vale (no se tumba)**, con los arreglos 1 (ventana tras el primer disparo: obligatorio, o la calibración sale sesgada), 2 y 3 (sensibilidad a la definición del potencial y al dibujo del disparo), y las declaraciones 4–6. **Si el banco ya ha calibrado con la ventana [0; 0,2) s, hay que repetirlo con la ventana correcta antes de usar el resultado.**
