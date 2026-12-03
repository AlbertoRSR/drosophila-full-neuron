# Equipo Full · Informe final de la fase «Full aislada» (22/11/2026)

*Para Alberto. Escrito por el director y revisado por el revisor (revisión 32). Detalle técnico en `informes/PLAN.md` §10–§12 y en las revisiones 07 a 32.*

## Veredicto, en claro

**La misión no está cumplida.** Es un atasco por falta de datos, y posiblemente también porque el generador de disparos del motor es demasiado simple para esta célula: dispara por umbral, sin un sodio transitorio de verdad, y F y C son abstracciones.

- Con las piezas cuyos números hemos encontrado medidos (o prestados de otras células y declarados), el modelo **no reproduce a la vez** lo esencial de la Fig. 3C:
  - el primer disparo a 0,17 s;
  - solo 8 disparos;
  - la pausa entre 1 y 2 s;
  - los disparos sueltos tardíos;
  - el cuerpo que sube a −17,6 mV sin disparar.
- No lo hemos forzado con parches.

## Lo que hemos probado y cómo ha caído

| Hipótesis | Qué proponía | Resultado |
|---|---|---|
| H1 | El disparo nace lejos del cuerpo | Con la forma medida, el tallo va pegado al cuerpo en lo lento |
| H7b | Ruido de una fuga de potasio | Descartada (el canal medido casi no hace ruido; Seki queda por debajo) |
| H8 | Sodio «gastado» a −45 mV | Con curvas de huevo de rana, cae. Con la lenta de cucaracha, solo retrasa el primer disparo, en el borde del margen y con una velocidad no medida |
| H9 | Corrección del voltaje de Seki | −13,8 mV, casi igual; no explica nada |
| H10 | Ruido de la red (1.914 neuronas) | Imposible con estas frecuencias y sucesos independientes: haría falta de 3 a 10 veces la conductancia de la célula |
| H11 | Calcio de tipo T | Descartado: en las PN de mosca frena las ráfagas |
| H12 | Sodio lento con parte persistente / bomba Na-K | Con sus valores medidos no da el primer disparo; la bomba solo encaja cuando es casi nula |
| H13 | Corriente persistente de sodio que se apaga despacio | No se apoya (1 de 12; centrales 0 de 4). Mejora la deriva de la meseta y, con algunos valores, la célula se vuelve biestable; no da la ráfaga ni los disparos tardíos |
| — | Ráfaga inicial de las células de Seki | Sin mecanismo con datos |

## Lo que queda sólido

- **Lectura de la Fig. 3C**, del dibujo vectorial del PDF, confirmada con un segundo método:
  - escalón de 6,0 s en la figura;
  - **8 disparos**, no 7;
  - voltaje de partida −45,3 mV y subida de 21,75 mV.
- **El producto R × I** que da esa subida (R efectiva 435 MΩ a 50 pA con el sello).
- **Anatomía:** el cuerpo y el tallo (≈ 60 µm) no reciben sinapsis; todas llegan a las ramas.
- **La subida rápida de ≈ 15 mV** al poner la corriente la explica probablemente la parte rápida de la célula; no está demostrado.
- **Hallazgos de método:**
  - en las células de Seki el umbral sube ≈ 13 mV con el tiempo, a dos velocidades;
  - la meseta de la Full es plana, y el modelo, cuando dispara, la tuerce hacia arriba.

## Calibrado, pero frágil

- **Resistencia de la Full ≈ 613 MΩ (de cuerda) a 50 pA.** Depende del escalón de 50 pA ⚪ (si fuera 40 o 60 pA saldría 768 o 510), del reposo y de la deducción del sello. Margen de −7 % si la pipeta añadiera 1,5 mV, supuesto que se apoya en la práctica de otro trabajo del mismo laboratorio (Gouwens y Wilson 2009) ⚪.
- **Pieza A (potasio activado por calcio): 2–3 nS.** Sale de las células de Seki, el supuesto más frágil, y su comprobación tardía falló: una sola A no da las dos frecuencias.
- **Equilibrio del potasio** según las soluciones de cada experimento, a 22 °C supuestos ⚪: −97,9 mV (Barth-Maron) y −84,9 mV (Seki).

## Avisos que siguen abiertos

- **«La célula de Seki es la Full»:** es el supuesto más frágil; de él salen el umbral y A.
- **El escalón de la 3C:** 50 pA es supuesto ⚪, y el texto dice 3 s mientras la figura dice 6 s.
- **El ruido:** sigue siendo un ruido provisional, sin origen resuelto. La reserva para comprobarlo sigue sellada.
- **τ 66 ms** está prestada de otra neurona (MBON-α3). **La estructura de dos partes** no cuadra con un árbol pasivo según el ingeniero, aunque la subida rápida medida la apoya.
- **El sello de la pipeta** es una deducción ⚪ y cambia con la hipótesis: entre 1,5 y 2,8 GΩ.
- **Unos 10 datos gastados en calibrar.** El primer disparo se usó como calibración. De las dianas de la figura quedan unas 6 comprobaciones de verdad.
- **Ninguna curva del sodio** está medida en interneuronas de mosca.
- **Reglas de decisión:** casi todas se guardaron con su hora antes de medir, en `banco/examen/reglas/`. Varias se reescribieron después de ver resultados, y quedó declarado: la H8 v3, la A de la v3 a la v6d y la regla de la resistencia de la pipeta.

### Tus decisiones que el equipo ha cambiado (con sus datos)

| Decisión tuya | Ahora | Por qué |
|---|---|---|
| A × 0,5 (≈ 4 nS) | 2–3 nS | Calibrada con Seki |
| R 630 MΩ | Cifra derivada (≈ 613 a 50 pA) | Se calcula a partir de dos medidas de la figura |
| B ≤ 10 % | Fuera en el caso principal | Sospecha de parche |
| C con c 1,35 | La curva absoluta medida, como variante | Es la curva medida del canal |
| E en toda la célula | Solo en la parte cercana | Es una densidad medida en el cuerpo celular |

## Qué haría falta medir (por orden de valor)

1. **Registros de la Full con escalones largos (≥ 3 s) a varias corrientes**, desde su reposo y sin fuga de pipeta. Laboratorio de Wilson / Barth-Maron.
2. **Los detalles del registro de la Fig. 3C:**
   - la corriente real del escalón y su duración;
   - si compensaron la pipeta con el amplificador y con qué resistencia de acceso.
3. **Corrientes de sodio de interneuronas del lóbulo antenal de mosca**, en fijación de voltaje: inactivación rápida y lenta con su velocidad a −40/−20 mV, y la corriente persistente.
4. **Confirmar la identidad de NP2426_class1** frente a la Full.

**Solo tú puedes escribir al laboratorio.** Si quieres, te preparo el correo en inglés con estas preguntas.

## Propuesta para el motor real (NO aplicada; necesita tu aprobación)

1. **No cambiar el comportamiento de disparo de la Full.** Ninguna versión nueva acierta mejor que la actual de forma robusta.
2. **No pasar ni la R ni la A del equipo.**
   - **R:** un 5 % de diferencia con tu 630 es menos que su incertidumbre (510–768).
   - **A:** sale de lo más frágil, falló su comprobación y se calibró en una configuración que no es la del motor real.
   - Quedan como resultado, no como cambio.
3. **Lo que sí propongo arreglar, porque son ERRORES DE APLICACIÓN que siguen en el motor real:**
   - B y E se escalan con 1/R, de modo que E queda ≈ × 1,9 de su densidad medida;
   - la doble inactivación del sodio cuando se dibuja el disparo (prueba 11 del técnico).

   Se arreglarían en una copia, con su comprobación de igualdad y comprobando en la red que se mantienen el reposo ≈ 0 Hz y el olor a 84–100 Hz. Te lo enseño antes de tocar el motor real.
4. **Nada más de la red** hasta comprobarlo allí.

## Lo que queda guardado

- **Examen sellado sin abrir:** los escalones de Salman y la altura de los disparos con olor.
- **Reserva del ruido sin abrir.**

Quedan para cuando haya un candidato que merezca examen.
