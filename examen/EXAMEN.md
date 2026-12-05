# El examen del torneo de la Full, explicado en una página

*Para Alberto. Matemático del Equipo Full, 4 de diciembre de 2026. Las reglas completas están en `banco/m3b/examen/REPARTO.md`.*

**Para qué sirve.** Tres equipos (A, B y C) van a construir cada uno un modelo de la neurona Full. El examen decide cuál explica mejor la neurona de verdad. Lo escribimos **antes** de que exista ningún modelo, para que nadie pueda hacer el examen a la medida de su modelo.

**La idea central: dos montones de datos.**
- **Datos de ajuste:** los modeladores los usan para fijar los números de su modelo. Por ejemplo, el voltaje de reposo de la célula de la figura 3C de Barth-Maron, o lo rápido que se carga la célula en los registros de Salman.
- **Datos de comprobación:** están guardados bajo llave y nadie los mira hasta el final. Gana quien acierte en ellos. Acertar en lo que uno ya usó para ajustar no tiene mérito; acertar en lo que no ha visto, sí.

**Qué se comprueba (cinco bloques).**
1. **B · La célula de la figura 3C:** si calla antes del estímulo, cuántos disparos da, cuándo da el primero, si frena con el tiempo y si los reparte.
2. **S · Las 16 células de Salman:** cuánto aumentan los disparos cuando se empuja más fuerte a la célula. *Su autor nos ha dicho que usaron otra herramienta genética para marcar la célula, así que no está garantizado que sean Full: mientras no se compruebe, este bloque informa y desempata, pero no deja fuera a nadie.*
3. **A · Dentro de la red de la mosca:** que cada Full calle en reposo, que responda al olor y, sobre todo, **que responda más cuanto más fuerte es el olor** (tres intensidades). Una respuesta de todo o nada suspende.
4. **R · Robustez:** si mover un 10 % el número más delicado del modelo cambia la respuesta de 2 a 40 disparos, el modelo es un interruptor y suspende.
5. **N · Otras neuronas parecidas**, de otros artículos (Nagel y Wilson 2016, Seki 2010): el rebote tras una hiperpolarización larga y la forma del disparo.

**Cómo se pone la nota.** Cada medida se compara con el dato real, teniendo en cuenta su error: el de leerlo de una figura y lo que varían unas células de otras. Si el modelo cae dentro de 2 errores, **cumple**; entre 2 y 3, **sin decidir**; más allá de 3, **falla**. Hay tres trampas cerradas:
- un modelo **muy ruidoso** no puede aprobar por tener un margen enorme;
- **una ráfaga fija o casi fija** que apenas crece con el olor suspende: no basta con que suba un poco; tiene que subir al menos tanto como sube el voltaje de las Full reales en la figura 2D;
- **un modelo que solo acierta en lo que ajustó** sale marcado «calibración, no validación».

**Cómo se decide el ganador.** Lo decide un programa (`banco/m3b/elegir.js`), no una persona:
1. Primero, una puerta: quien falla algo de un bloque no pasa.
2. Después se comparan los modelos dos a dos, con las mismas 20 semillas (repeticiones con distinto ruido) y en el mismo ordenador. Solo gana uno si la diferencia es clara (intervalo de confianza del 95 %). El orden de los bloques es B, S, A, R y N.
3. Si empatan, gana el que menos números ha tenido que ajustar.

**Lo que hemos tenido que decidir (y por qué).**
- **De los registros de Salman no sabemos la escala de la corriente,** ni si su voltaje está corregido por el potencial de unión (el pequeño error de voltaje entre la pipeta y el baño). Por eso solo usamos de ellos lo que no depende de esa escala. El potencial de unión se trata con sus dos valores posibles (0 y −13 mV).
- **En el soma de Salman hay dos clases de disparo:** pequeños (2–10 mV) y grandes (más de 10 mV). Las contamos por separado, con la misma regla en las células y en los modelos.
- **Algunos resultados de Salman se vieron antes de tiempo** (si hay rebote y qué células disparan). Esos pasan a «solo informa». De Salman solo decide lo que nadie ha visto: cuánto aumentan los disparos al empujar más, y sin la célula cuya curva se vio. Un modelo que no dispara en Salman queda «sin decidir» ahí, porque algunas células reales tampoco disparan.
- **No sabemos qué corriente recibió la célula de la 3C.** Los 50–125 pA de la leyenda son de otra neurona (la Patchy). Cada modelo fija esa corriente con un dato de ajuste (el voltaje de la meseta), nunca mirando sus disparos.
- **La 3C es una sola célula,** así que su margen de error es ancho (50 %). Es honesto, pero quiere decir que la 3C sola no separará a dos modelos parecidos.

**Lo que falta para cerrar el examen:** que el revisor lo ataque y ejecute los juguetes (hoy salen 13 de 13 bien) y ponerle la etiqueta `examen-3b`. Desde ese momento no se puede cambiar sin volver a juzgar a todos.
