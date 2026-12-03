# Equipo Full · Informe de la noche (rondas 5 y 6, 22/11/2026, 02:00–06:30)

*Para Alberto. Escrito por el director. Detalle en `informes/PLAN.md` §12, en las revisiones 17 a 29 y en los informes de los especialistas nuevos.*

## En tres frases

1. Esta noche hemos probado, una a una y con reglas escritas antes de mirar, las piezas con datos medidos que hemos ENCONTRADO (falta H13; dSK, KNa y la inactivación lenta a −30/−20 mV no tienen cinética publicada) que podrían dar el comportamiento de la Full: el ruido de la red, la pieza A calibrada por fin con Seki, el sodio que se gasta lentamente y la bomba de sodio-potasio.
2. **Ninguna consigue a la vez lo esencial de la Fig. 3C:** el primer disparo a 0,17 s, solo 8 disparos, la pausa entre 1 y 2 s y los disparos sueltos del final. El modelo sigue disparando de más, o se apaga.
3. Hemos llegado al límite de los datos publicados que hemos encontrado. Queda una última hipótesis por probar (H13), y si cae, la conclusión honesta es «atasco por falta de datos», con lo que habría que medir (abajo).

## Lo que se ha hecho y lo que ha salido

- **Ruido de la red (H10):** las 1.914 neuronas que conectan con la Full, con su frecuencia de disparo medida.
  - **Cae:** para dar el ruido de la meseta, la red tendría que aportar entre 3 y 10 veces más conductancia que toda la célula, lo cual es imposible (con estas frecuencias y sucesos independientes).
- **Calcio de tipo T (con tus artículos de Iniguez y Husch):**
  - **Descartado** como origen de la ráfaga: en las neuronas de proyección (PN) de mosca frena las ráfagas en vez de producirlas.
- **Pieza A (potasio que depende del calcio), calibrada por fin:** **2–3 nS**.
  - Se hizo imitando a Seki con 6 neuronas modelo de umbrales distintos, como hizo él.
  - El valor depende de cuánto varíen los umbrales entre neuronas, y es un margen optimista.
  - **Choca con tu decisión «A × 0,5»**, que equivalía a ≈ 4 nS. Manda el dato, así que te lo cuento.
- **Hallazgo del matemático:** la neurona de Seki se frena como si el umbral subiera ≈ 13 mV con el tiempo, casi sin depender de cuántas veces dispare. Cualquier freno que crezca con cada disparo (como la bomba) tiene la forma equivocada.
- **Frenado lento (H12), 56 combinaciones con valores medidos sin ajustar nada con la figura de la Full (el umbral y A se calibraron con Seki y el primer disparo eligió el umbral, como estaba escrito antes):**
  - **Sodio lento con una parte que nunca se cierra: con sus valores medidos no puede dar el primer disparo** (falla ya en la calibración), y el modelo dispara aún más. Aviso: la prueba tiene poca potencia (el modelo de referencia también cumple 3 de 4).
  - **Bomba de sodio-potasio:** solo pasa en el extremo en que la bomba es casi nula.
- **Saltos de ≈ 15 mV** al poner y quitar la corriente en la figura de la Full: casi seguro son de la propia neurona (su parte rápida). No está demostrado: se acota con la práctica del mismo laboratorio (Gouwens y Wilson 2009: amplificador compensado), que suponemos ⚪ que Barth-Maron siguió. El posible error de la pipeta (±1,5 mV) queda como incertidumbre: la resistencia podría ser hasta un 7 % menor.

## Decisiones que he tomado sin preguntarte, y por qué

- **Tres especialistas nuevos**, como pediste: matemático, biólogo e ingeniero. Sus aportes han cambiado el rumbo:
  - el matemático, con la cuenta de qué datos están gastados y con los criterios de acierto;
  - el biólogo, con los mecanismos posibles y los supuestos frágiles;
  - el ingeniero, con el diagrama del sistema y el diagnóstico barato.
- **Criterio de «cumple» nuevo:** con 15 comprobaciones, incluso un modelo perfecto falla unas 2 por azar. «Todas las dianas», leído al pie de la letra, es imposible; ahora se compara con cuántas falla un modelo verdadero.
- **Las dianas de la figura de la Full ya no son ciegas:** las hemos mirado muchas veces, y de las 15 quedan ≈ 6 comprobaciones de verdad. Por eso:
  - **ninguna pieza nueva se adopta sin un dato ciego**;
  - **para el frenado lento no existe ninguno publicado**: lo hemos buscado y el único candidato (Schenk 2022) tiene escalones de solo 0,5 s.
- **Cuando Seki y la Fig. 3C chocan, manda la 3C.** El supuesto más frágil del modelo es que la célula de Seki sea como la Full: donde la de Seki aún da ≈ 7,5 disparos por segundo pasados 2 s, la Full da 1,3 de media; parte puede ser el protocolo (la Full estaba sostenida en −45 por la pipeta).

## Lo que haría falta medir (el atasco, dicho claro)

1. **Registros de la Full con escalones largos (≥ 3 s) a varias corrientes**, idealmente desde su reposo y sin la fuga de la pipeta. Es lo que de verdad decidiría el frenado lento. Los tiene el laboratorio de Wilson / Barth-Maron. El de Salman también, pero esos datos son nuestro examen sellado y no los abrimos.
2. **Cómo se hicieron los registros de Barth-Maron:** si compensaron la pipeta con el amplificador («bridge») y qué resistencia de acceso tenían. Cerraría la incertidumbre de ±1,5 mV.
3. **Curvas del sodio en interneuronas de mosca** (inactivación rápida y lenta, con sus velocidades a −40/−20 mV). Hoy solo hay medidas en huevos de rana, en cucaracha o en mamífero.
4. **Confirmar si NP2426_class1 (la de Seki) es la Full.**
5. **El escalón de la Fig. 3C:** su corriente (suponemos 50 pA ⚪) y su duración (el texto dice 3 s y la figura 6 s). Todos nuestros tiempos dependen de eso.

Escribir al laboratorio es algo que solo puedes hacer tú. Si quieres, te preparo el correo en inglés con las preguntas exactas.

## Siguiente paso

- **H13, la última hipótesis biológica con base:** una corriente de sodio persistente que se va apagando despacio. Es la única que predice también la ligera bajada de voltaje que se ve en Seki, pero sus números serían casi todos prestados de otras células.
- Si cae, cierro la fase de la Full aislada con el informe final de atasco. Ahí iría la propuesta de qué sí se puede pasar ya al motor real (la resistencia de la neurona coherente con el registro, A 2–3 nS con el aviso de que sale de Seki, que es lo más frágil, y la estructura de dos partes con su aviso; la fuga de la pipeta NO, porque es del experimento, no de la neurona) y qué no.
