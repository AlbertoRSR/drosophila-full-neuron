# Método del Equipo Full (misión 3 bis)

*Reescrito el 04/12/2026, empezando de cero. Son **procedimientos**: cómo se trabaja. No contiene ningún resultado de misiones anteriores. Si algo de aquí choca con `MISION.md`, manda la misión.*

## 1. Predicción antes de probar

Antes de cada prueba se escribe una nota `hipotesis` en la pizarra con:
- **Qué se prueba y por qué:** la hipótesis, en una frase.
- **Qué saldrá, con números:** valor esperado y margen.
- **Qué la tumbaría:** el resultado que la refutaría.
- **Con qué datos se juzga:** de ajuste o de comprobación (MISION §2.2–2.3).

Sin predicción escrita, el resultado no cuenta para decidir nada.

## 2. Una cosa cada vez, con su control

- Se cambia **una sola pieza** y se compara con el mismo modelo sin ella: quitar y poner, mismas semillas, misma máquina.
- **Lo barato antes que lo caro:**
  1. cuentas sin simular (estado estacionario, estabilidad, plano de fases, cálculo pasivo);
  2. 2–5 corridas de quitar y poner;
  3. solo después, una rejilla.
- Una rejilla no se cierra con menos de 3 valores, con el mejor en el borde (se amplía) ni con más de la mitad de su presupuesto sin gastar, salvo razón escrita.

## 3. Ajuste frente a comprobación

- Los números de un modelo se fijan **solo** con los datos de ajuste (MISION §2.2).
- Los datos de comprobación (§2.3) **no se miran** al construir. Se usan una vez, en el torneo.
- Repetir la misma medida con otras semillas **no** es comprobación: comprueba que el resultado no fue suerte, no que el modelo sea bueno. Comprobar es acertar en **otra** observable.
- Si un modelo solo acierta en lo que se ajustó, es una calibración, no un modelo validado, y se dice así.

## 4. Sentido físico

- Cada término de un modelo dice **qué es en la célula** (qué canal, qué trozo de geometría, qué propiedad de la membrana) y **qué dato lo respalda**, o declara que no hay dato.
- Un término que solo sirve para que salga el número, sin interpretación, no se admite.
- Un número que se toma de otra preparación (otra célula, otro animal, otro voltaje) es «⚪ de origen 🟢» en su uso.

## 5. Estado del sistema antes que estímulo

Un registro es una célula **en un estado**: voltaje de partida, canales inactivados, conductancia del electrodo. Para replicarlo hay que replicar ese estado, no solo el estímulo. Antes de comparar, se escribe en qué estado estaba la célula real y en cuál está el modelo.

## 6. Estadística

- **Regla z** (MISION §2.1) para todo lo numérico; nadie juzga a mano.
- **Emparejar:** dos modelos con las mismas semillas se comparan por la diferencia semilla a semilla, con IC por bootstrap.
- **Desglose antes que media:** toda media sobre células va célula a célula.
- **Todo o nada no es Poisson:** la variación entre semillas se mide, no se supone.
- **Robustez como prueba de física:** si un cambio pequeño (±10 %) lleva de 2 a 40 disparos, el modelo es un interruptor, y eso es un fallo.
- **Pendientes, no bandas,** para las formas («crece con la intensidad»).

## 7. Conclusiones negativas

Solo con las tres frases de MISION §4.12 y con **todas** las condiciones escritas: supuestos, rejilla, reposo, piezas fijadas.

## 8. Trazas antes que tablas

Cada resultado que decide algo va con su figura: la traza del modelo encima del dato real. La tabla resume; la figura enseña. Quien revisa mira las dos.

## 9. Rastro

- Una línea de DIARIO por cosa hecha, de ≤ 160 caracteres.
- Una nota de pizarra por hito, decisión, resultado o idea descartada.
- Un commit por cambio.
- Cada resultado se puede repetir: commit, huellas del código, opciones, semillas y máquina.
