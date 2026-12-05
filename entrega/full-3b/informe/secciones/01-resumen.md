# 1. Resumen y recomendación

**Te recomendamos no cambiar todavía el modelo de la Full en la red y pedir primero un dato: las curvas del sodio medidas en la Full** (o en otras neuronas locales, LN, del lóbulo antenal), al laboratorio de Rachel Wilson. Si la misión 4 necesita probar otra Full en la red antes de tener ese dato, la pieza más cercana es **full-B-sinJ4**, rotulada «calibración, no validación», con **full-v3** (la que usa hoy la red) como referencia.

**Por qué.** El torneo se hizo completo (318 de 330 simulaciones, todas en servercasa, semillas nuevas 121–140), pero **no hay ganador**. Veredicto oficial (decisión M3B-38, `informes/3b/resultado-f3.md`, «OK REVISOR fase 3»): **«ningún candidato cumple MISION §2.6»**, la regla de como mucho 8 números libres (números que el equipo ajusta o elige sin un dato que los fije):
- **full-A2** (familia A, modelo de canales; fuera de concurso por decisión tuya, M3B-35): **6 números ajustados + 4–5 que dependen de valores sin dato, recuento ≈ 10–11, medido en full-A y no en A2**;
- **full-B-sinJ4** (familia B, modelo reducido): **B = 10 con VT en el rango de Wang; B = 6 si sale.** VT es el umbral del disparo; el margen (−58 ± 8,5 mV, la mitad de la dispersión medida por Wang et al. 2013) lo fijó el matemático **a las 23:03**, cuando los resultados en bruto ya existían (**22:48**), con una razón física previa y sin mirar ningún dato de comprobación;
- **full-C** (familia C): **13**.

**Frase acotada** (MISION §4.12): «no ha salido un modelo de la Full con ≤ 8 números libres cuyo ajuste no dependa de valores sin dato … **No puede salir con los datos publicados** (falta: las curvas del sodio y del potasio medidas en la Full o en LN del lóbulo, su Cm y la temperatura de los registros)». Cm es la capacidad de la membrana por unidad de área.

**Además, ninguno reproduce la Full.** En el anexo informativo de `elegir.js` los cinco modelos (los tres candidatos y los dos controles) fallan la puerta en tres bloques del examen: B (la Fig. 3C), A (el olor en la red) y R (robustez). full-B-sinJ4 es el más cercano en todo, pero dispara una ráfaga y se calla, mientras la Full real reparte sus disparos durante los 6 s del escalón (figura 1, §5).

**Lo que lo decidiría:** el sodio de la Full (lo más rentable), su potasio, su Cm y la temperatura de los registros (§8). **A A. M. Dacks no se le vuelve a contactar.**
