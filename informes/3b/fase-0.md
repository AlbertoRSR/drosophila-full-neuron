# Misión 3 bis · Fase 0 cerrada: datos, examen y planes (04/12/2026)

**Qué significa para ti.** El torneo ya tiene reglas fijas y limpias antes de que exista ningún modelo. El examen está congelado (etiqueta git `examen-3b`), los datos están comprobados en sus fuentes originales y los tres equipos de modelos (A, B y C) tienen su plan aprobado por el revisor. **Todavía no se ha simulado ningún modelo de la Full.** Siguiente paso: la Fase 1, que mide a los dos modelos de control (la Full v3 y la LN genérica) con el examen nuevo para comprobar que el examen distingue.

**El examen, en una página:** `examen/EXAMEN.md`. Lo esencial: dos montones de datos (los de **ajuste**, para fijar números, y los de **comprobación**, guardados bajo llave hasta el torneo); cinco bloques (la célula de la Fig. 3C, las 16 células de Salman, la red con tres intensidades de olor, robustez y otras neuronas locales); y un programa que decide el ganador, no una persona.

**Lo que hemos aprendido de los datos (sin simular).**
- **Los registros de Salman tienen un problema de escala:** la corriente no está medida, solo la orden del aparato, y la resistencia sale 10–100 veces más baja que en la Fig. 3C. Tampoco sabemos su potencial de unión (el error de voltaje entre pipeta y baño). Por eso de Salman solo usamos lo que no depende de esa escala.
- **En el soma hay dos clases de disparo:** pequeños (2–10 mV) y grandes (más de 10 mV). Se cuentan por separado, con la misma regla en células y modelos.
- **La corriente que recibió la Full de la Fig. 3C no está publicada:** los 50–125 pA de la leyenda son de otra neurona (la Patchy). Con el árbol real de la Full harían falta unos 220–300 pA.
- **Dos equipos, por separado, ven lo mismo en los datos pasivos:** el soma es casi pasivo y el disparo nacería en las ramas (sospecha H2). Es una cuenta, no una prueba; lo decidirá el torneo.

**Los tres planes.**
- **A (biofísico):** una membrana común a todos los registros, con canales reales en un modelo de 5 compartimentos sacado del árbol de FlyWire (el mapa del cerebro de la mosca). 5–7 números libres.
- **B (dinámica):** el modelo más pequeño posible: soma pasivo unido a una zona de disparo cuyo umbral depende del sodio disponible. 5–6 números.
- **C (libre, a ciegas):** disparo en las ramas; el umbral no es un número, sale de cuánto sodio queda sin inactivar. 6 números.

**Lo que salió mal y cómo se arregló (sin esconderlo).**
- **Se colaron cifras de comprobación** (cuántas células de Salman disparan, que no hay rebote) en archivos que leían los modeladores. Esos rasgos pasan a «solo informa»; de Salman solo decide lo que nadie ha visto. Decisiones M3B-02 a M3B-04.
- **El revisor bloqueó 7 veces** (datos, pruebas, examen, dos planes y dos veces la calibración del registro). Cada bloqueo se arregló con datos antes de seguir.
- **Límite que no se puede cerrar del todo:** un modelador que simule su modelo en reposo verá si dispara solo (un dato de comprobación). La defensa es que el revisor mira en los registros de cada simulación que ningún número se fijó para que la célula callara.

**Decisiones del equipo** (`informes/3b/DECISIONES-3B.md`): 6 en total. Dos cambian la misión y van en MISION §10: los números del montaje del registro (sello, corriente, electrodo) se cuentan aparte del tope de números libres, iguales para todos; y el tope de la Fase 3 sube de 200 a 330 simulaciones, porque el examen completo lo pide.

**Presupuesto:** 34 simulaciones de prueba de las herramientas (tope 36); 0 del examen.

**Lo que más falta (para los laboratorios):** los métodos de los registros de Salman, el registro en bruto de la Full de la Fig. 3C y qué canal de sodio lleva la Full. Lista completa en `informes/3b/datos-que-faltan.md`.

No hace falta que respondas nada: seguimos con la Fase 1.
