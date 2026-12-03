# Revisión de cierre · TANDA 1 (misión 2): ¿por qué la red sobreexcita a las Full?

*Revisor, 26/11/2026 ~22:00. Solo lectura. He abierto los informes, los guiones (`ingenieria/t1_red.js`, `ingenieria/t1cand/uso_R/`), la tabla de las 27 corridas, las notas de predicción con su hora en git, los métodos de Salman 2026 y PLAN-2 P2-11 a P2-14. Siglas: ORN = receptores; PN = neuronas de proyección; LN = interneuronas locales; R = resistencia de entrada; τ = constante de tiempo; F–I = disparos frente a corriente; S6E/3C = figuras de Barth-Maron 2023; X4 = prueba en red.*

**Veredicto: BLOQUEO REVISOR tanda 1, solo en una conclusión:** P2-12 da como hecho que «no sobra ninguna entrada» y que «la red no se cambia». Eso depende de elegir la R de Salman frente a la de la 3C, que también es in vivo, y choca con la parte C. Se levanta reescribiendo P2-12 como decisión provisional y llevando a la tanda 2 la hipótesis de la red, con su prueba barata (§3.1). **Todo lo demás de la tanda 1 está bien y sigue.**

---

## 1. Lo que está bien

- **Es el diagnóstico que faltó en la misión 1** (RE-06 §3.5, L-36). Primero la cuenta y el amperímetro estático; después «quitar y poner» con control. La cuenta del voltaje libre acierta a < 1,5 mV (`informes/ingenieria-tanda1.md:19-27`).
- **Predicciones escritas antes**, comprobado con git: la 1 a las 21:26 (corridas a las 21:26:27), la 2 a las 21:31:46 (corridas a las 21:31:47), la 3 a las 21:36:33 (corridas a las 21:36:34) y la 4 a las 21:40:24 (corridas a las 21:40:31). **La 2 falló en parte y se apuntó como «falla»** (`pizarra/n-20261126-2131-ingeniero-t1-hipotesis2.json`). Es METODO §1.6 bien hecho.
- **Las preguntas 1, 3, 4 y 5 de MISION T1 están contestadas con cifras** (`informes/tanda1-red.md` §1–§2). Lo demostrado:
  - «La Full actual no puede estar a ≤ 1 Hz» (`:34`) está bien demostrado: su corriente propia, 14,5 pA, ya supera su umbral, 9,2 pA, sin ninguna entrada. Es una cuenta determinista, no depende de la semilla.
  - La reproducción aislada con la corriente grabada (`:35`) separa bien la entrada de la realimentación.
- **Supuestos retirados con datos** (MISION §3.4): la corriente propia (calibrada con LN genéricas) y R 1200 MΩ ⚪ para la Full (Salman la mide entre 10 y 35 veces menor).
- **Las 4 LN2F_b como únicas Full** se apoyan en Barth-Maron, se probó qué cambia (`tanda1-red.md:47-49`) y se adopta en la copia.
- **Honradez:** el anexo marca ⚪ los números heredados (0,99 pA por sinapsis extendido a LN, la inhibición copiada de la excitadora: `ingenieria-tanda1.md:35, 39`).

## 2. Las cinco cosas que el director me pidió mirar

### 2.1 «Ningún R da A1 y A2 a la vez»: demostrado SOLO con τ 66 ms
- El barrido de R conserva **τ = 66 ms** (`ingenieria/t1cand/uso_R/full.js:2-3`: «se conserva τ… se escalan C y C2»). τ 66 es el valor heredado de MBON-α3 (MISION §3.4), no el de Salman (mediana 28 ms, rango 10–66: `lecturas/salman-7full.md:38`). La «R de Salman» probada no es la membrana de Salman.
- La cuenta del ingeniero (`ingenieria-tanda1.md:28`), I/I_umbral = 1/(1 − e^(−11/τ)), da:

  | τ | Hace falta (×) |
  |---|---|
  | 66 ms | 6,5 |
  | 40 ms | 4,2 |
  | **28 ms (mediana de Salman)** | **3,1** |
  | 10 ms | 1,5 |

  La red da **×3,2**. Con la τ de Salman la barrera desaparece.
- **Lo demostrado:** «no puede salir con la Full actual (umbral fijo, τ 66 ms) porque necesita ×6,5 y la red da ×3,2». La cuenta es determinista y el barrido de 5 valores de R es monótono. `tanda1-red.md:46, 77` lo dice bien («τ 66 ms», «la Full actual»).
- **Lo NO demostrado:** «Un integrador simple con umbral fijo no puede» (`informes/PLAN-2.md:65`) sin la condición de τ.
- **Cuenta mía (no simulada):** con τ 28 ms y el umbral puesto para 90 Hz en el pico (≈ 81 pA), el reposo (77 pA) queda justo por debajo: A1 al límite, por las fluctuaciones. La entrada sostenida (100–110 pA) daría ≈ 24 Hz, así que **A3 seguiría fallando**. La conclusión de fondo (hace falta un freno o un detector de cambio para A3) se mantiene. La de A1 + A2 no.

### 2.2 P2-11: ¿medir mejor o ablandar?
- **A3 desde el arranque propio: es medir mejor.** Las propias cifras de la misión (≈ 10 / ≈ 4 / 0–1) solo salen de S6E contando desde el arranque (`figuras/bmS6E_tolerancias.md:40-51`). Desde la barra, un modelo idéntico a la media real «suspendería siendo perfecto» (26 Hz a 0,3 s). Medir lo mismo que los autores es METODO §2.1.2.
  - `puntuacion_red.js:13-14` lo aplica a la curva MEDIA de las LN2F_b, como S6E (media de 6). Bien: por célula, un solo disparo espontáneo cruzaría 5 Hz.
  - Cabo suelto: la latencia queda sin vigilar (revisión de la tanda 0, punto 7).
- **A2 82–100: no ablanda la misión.** Baja 2 Hz por el error de lectura (MISION §3.2), y el 100 es el de la misión, marcado ⚪. Dos avisos:
  - aplicado a la MEDIA, el dato real es 83,5 ± 1,5 (`bmS6E_tolerancias.md:22, 64-67`): una media de 99 Hz cumple la misión, pero está a 10 errores del dato. Dad al lado, como información, si la media cae en 82–85, y usadlo para desempatar dentro de A;
  - el 100 por célula sí es demasiado duro (las células se cortan en el techo del eje), pero por célula solo informa. Correcto.
- **Tolerancias de A3** (8–20, 2,5–5,7, ≤ 1,6, ≤ 0,07): salen del error de lectura y del tiempo, con su cálculo escrito. Correctas.

### 2.3 P2-13: A4 contra el dato real, ¿fiel a «iguales o mejor que con la red actual»?
- **Para las medidas que tienen dato, sí.** «Mejor» solo puede querer decir «más cerca de lo medido». Dentro de la tolerancia, por MISION §3.2, un cambio no es «peor». La regla de la lista (`informes/red-validacion-actual.md:7-8`) y la del código (`puntuacion_red.js:86-92`) dicen lo mismo que P2-13. Y el orden de MISION §1.2 pone A1 por delante de A4: no tiene sentido premiar una referencia hecha con una Full a 45 Hz.
- **Para las medidas SIN dato (6, con olor, y ORN), P2-13 no dice nada.** El matemático las ha puesto en «solo informa» (`puntuacion_red.js:84-85, 91-92`; `matematicas-tolerancias.md:45`).
  - El motivo es razonable, pero deja A4 ciego a la respuesta con olor de PN y LN, que la misión nombra expresamente.
  - **Qué hacer:** que el director lo escriba en P2-13 (no lo decide la puntuación). Cualquier cambio de esas medidas por encima del ruido va a la tabla de la entrega como «cambia, sin dato», con su causa. No se esconde.
  - Si se quiere juzgarlas, hay dato cualitativo publicado: con menos inhibición de las LN, las PN responden más al olor (Olsen y Wilson 2008). Se puede pedir que el cambio vaya en esa dirección.
- **La medida 4** queda ya fijada en ≤ 0,11 (`puntuacion_red.js:90`), con su derivación. Con eso, la Full callada (5–6 %) está dentro. Resuelto.

### 2.4 P2-12: «no puede salir con la Full actual porque…»: ver 2.1 y el bloqueo (§3.1)

### 2.5 P2-10: C con las 7 de la hoja
Bien, con la condición de la revisión de la tanda 0, punto 12: lo activo tiene n = 2 y las bandas de C tienen que llevar el error de medida.

## 3. Lo que bloquea (solo esto)

### 3.1 «No sobra ninguna entrada; la red no se cambia» (P2-12) no está demostrado
**Dónde:** `informes/PLAN-2.md:63-65`; `informes/tanda1-red.md:20, 59-65`; DIARIO 21:43 «Sobra ganancia en la Full, no entrada de la red».

**Por qué no está demostrado.** El diagnóstico mide bien que la Full recibe 85 pA y que, con R 1200 MΩ, eso es demasiado. Elegir «baja la R» y no «baja la entrada» descansa en tres cosas:
1. **La R de Salman frente a la de la 3C.** P2-14 lo deja abierto, pero apoya a Salman en que es «ex vivo» (`PLAN-2.md:73`). **Es falso:** Salman registra con el cerebro expuesto en la mosca, «same as in Ca²⁺ imaging experiments», que es la preparación «in vivo» de su artículo (`~/proyectos/mosca-lecturas/fable_ln/Salman_2026.txt`, métodos, «Patch clamp electrophysiology recordings»). La 3C también es in vivo. Con la R de la 3C (≈ 430 MΩ), los mismos 85 pA la subirían ≈ 35 mV: entonces sobraría entrada, entre 4 y 9 veces.
2. **El peso por sinapsis hacia las LN es un número heredado sin poner a prueba:** 0,99 pA, medido en receptor→PN y extendido a receptor→LN, PN→LN y LN→LN ⚪; la inhibición, copiada de la excitadora ⚪ (`ingenieria-tanda1.md:35, 39`). «Ningún factor de escala heredado» (`tanda1-red.md:60`) es cierto en la letra, pero ese 0,99 hace de factor de escala sin dato. `t1_red.js` tiene la opción `K_ORN` preparada y no se ha corrido.
3. **Choque con C (cuenta mía, no simulada).** Con R 46 MΩ, para dar 90 Hz con el pico de entrada de la red (≈ 250 pA), el umbral tiene que estar a ≈ 2–4 mV del reposo (38–81 pA, según τ). Las Full de Salman, con esa misma R, **no disparan ni con +350 pA en 5 de 7** y tienen el umbral ≈ 40 mV por encima de su base (`lecturas/salman-7full.md:26-30`; la reobase «100–300 pA» de `tanda1-red.md:20, 61` es de 2 de las 7). La N5, la más excitable, da ≈ 6–12 Hz con +250 pA. Con la entrada de hoy, una neurona puntual no puede tener a la vez la R de Salman, el F–I y el umbral de Salman (C) y A2. Algo de lo supuesto falla:
   - la entrada de olor a la Full es varias veces mayor de lo que pone la red;
   - o la entrada sináptica llega más cerca de la zona de disparo que el escalón del soma (V2);
   - o los escalones de Salman no reflejan el estado de la célula con olor.

   El encargo «R de Salman + 84–100 Hz con +4→+11 mV» (`PLAN-2.md:65`) persigue un blanco que la C, tal como está, va a suspender.

**Para levantar el bloqueo (barato):**
- (a) Reescribir P2-12 como **decisión provisional de trabajo**: «con la R de Salman no sobra entrada; con la R de la 3C sí sobra; sin resolver (P2-14)». Corregir «ex vivo» en `PLAN-2.md:73` y la reobase en `tanda1-red.md:20, 61` («100–300 pA en 2 de 7; > 350 en 5»).
- (b) Llevar a la tanda 2, como hipótesis con su predicción, la **familia de red**, y corregir «un integrador simple no puede» (2.1). Hay que correr:
  - R alta (3C) con menos entrada de reposo;
  - R de Salman con más entrada de olor (`K_ORN`, y el 0,99 pA hacia LN contrastado con un dato publicado de EPSC en LN: investigador);
  - y, antes de nada, `uso_R` con **R 46 y τ 28 / 10 ms** (2–4 corridas).

## 4. Correcciones que no bloquean

1. **`PLAN-2.md:63` y `tanda1-red.md:70`, «A1 en la media (0,3 Hz)».** La 7178, que es LA neurona de la misión, está a 1,3 Hz en 2 de 2 semillas: es la única de las 4 que dispara. Escribid «la media de las LN2F_b cumple; la 7178, no». Medir ≤ 1 Hz con 1,5 s de reposo es contar 0, 1 o 2 disparos: para decidir A1 hacen falta más semillas o un reposo más largo (revisión de la tanda 0, punto 1).
2. **Usad los registros continuos de Salman** (`lecturas/salman-7full.md:228-234`: `Opto_odor_stim_new`, in vivo, con voltaje y corriente, espontánea y respuestas a olor de estas mismas Full). Son datos directos de A1–A3 de otro laboratorio, sin el filtro de 1 kHz. Pueden zanjar el choque de §3.1-3, porque dicen si una Full de R ≈ 46 MΩ da 84–100 Hz con olor. Están descargados y no se han abierto: es el error de L-37 / RE-06 §3.7. Encargo al investigador, antes de diseñar V6.
3. **Las lLN2F_a como «LN normales» disparan a 35–43 Hz en reposo** (`ingenieria-tanda1.md`, filas calladaB, usoR*b) y quedan fuera de A1 y de A4. La sobreexcitación no es solo de la Full: parece propia de las LN con muchas sinapsis de ORN y la membrana genérica (R 1200 MΩ ⚪ para todas). Una R que dependa del tamaño de cada LN sería un cambio de red, no de la Full. Medidlo:
   - tasa de reposo frente a número de sinapsis de ORN en todas las LN de la copia;
   - una corrida que guarde la tasa de cada neurona.
4. **Faltan las corridas y la ficha** de la tanda 1 en `banco/presupuesto.md` y en `TABLA.md` (como configuración de trabajo, no como candidato). Ver la revisión de la tanda 0, puntos 8–10.

## 5. Mi lista, en una línea cada punto

| Punto | Estado |
|---|---|
| Supuestos | R 1200 y la corriente propia, retirados. τ 66 y el 0,99 pA hacia LN, sin poner a prueba (§2.1, §3.1). |
| Estrategia | Prueba barata antes que rejilla: sí. Probado en la red: sí. Sin bordes de rejilla relevantes. |
| Puntuación | Juguetes: sí (P2-8). La de red todavía tiene «compatible = cumple» y A4 sin cerrar (tanda 0, puntos 1–5). |
| Conclusiones con las tres frases | «La Full actual no puede ≤ 1 Hz»: demostrado. «Ninguna R da A1 + A2»: demostrado solo con τ 66. «No sobra entrada»: no demostrado (bloqueo). |
| «Acierto» por construcción | El voltaje libre que cuadra con la cuenta es una comprobación de código, no un acierto. Nadie lo vende como tal. |

---

## 6. Segunda mirada, solo al §3 (tras la tanda 1b) · 2026-11-26 22:18

He leído PLAN-2 P2-16 a P2-22, `tanda1-red.md` §5, `lecturas/salman-continuos.md` (§0) y los commits da2c090 y 2677363.

**Veredicto: OK REVISOR tanda 1. El bloqueo se levanta.**

**Se ha cumplido lo que pedía:**
- (a) P2-12 es provisional y está abierta: «red o neurona» (P2-16, P2-19). Corregidos «ex vivo» (`PLAN-2.md:73`) y la reobase (`tanda1-red.md:20, 61`).
- (b) La familia de red se ha corrido con predicción escrita antes (16 corridas, 43 de 60). La frase del integrador queda como «no ha salido con un integrador de umbral fijo (τ 66, 28 o 10 ms)» (`tanda1-red.md` §5 i), que es la forma correcta de MISION §3.6. Mi cuenta de ×3,1 era cierta para la media, y la tanda 1b muestra por qué no basta: con τ corta, las fluctuaciones de la entrada en reposo rompen A1 antes de llegar a A2. Buen resultado.
- La vía de la red NO queda cerrada: hay una propuesta de red para la tanda 3 (LN de GABA grandes: il3LN6 a ≈ 105 Hz), con A4 de árbitro y el permiso de Alberto.

**Las decisiones que me pides examinar:**
- **P2-19:** correcta.
- **P2-22, orden A > B > C ante el choque Salman frente a Barth-Maron:** es el orden de MISION §1.2, así que no es una reinterpretación. Con una condición: un candidato que falle C **nunca se presenta como «terminado»** (MISION §1.2 pide A1–A4, R1–R6 y C). Será «la mejor», con el fallo de C y su cifra en la tabla de `RESULTADO.md`.
- **A1 reforzada por dos laboratorios:** bien.
- **A2–A3 con S6E y no con las subidas de Salman:** correcto, porque esas subidas no tienen marca de estímulo (⚪).
- **Margen ×0,1–×3 del 0,99 pA:** aceptable como margen biológico ⚪. Si se calibra, su línea va en §C ANTES de probar, con un dato que no sea de comprobación (A no vale: sería calibrar con la exigencia).

**Correcciones que no bloquean:**
1. `tanda1-red.md` §5, «Nota añadida»: la frase «esto refuerza que la Full, para la red, no se arregla con la red» va más allá de P2-19, que la deja abierta. Se apoya en subidas sin marca de estímulo y en que la entrada × R de la red cuadra con Salman en orden de magnitud. Reescribidla así: «apoya, sin decidir, que…».
2. `tanda1-red.md` §5, «Qué pasa con P2-12», punto 1 («solo cuenta entrada × R»): está demostrado en ESTE modelo de corriente, con τ y umbral fijos. Con inhibición por conductancia el escalado no es exacto (R 430 × 0,107 dio 0 / 0, frente a 0,3 / 13 con R 46). Añadid «en este modelo».
3. Las LN de excitación que entran en la Full (26 pA) salen de LN que la tanda 1b dice sobreexcitadas. Si la tanda 3 cambia esas LN, la entrada de la Full cambia: la Full final se vuelve a pasar por X4 con la red propuesta.
