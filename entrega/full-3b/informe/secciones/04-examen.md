# 4. El examen: ajuste y comprobación

*Fuentes:*
- *la página para Alberto:* `examen/EXAMEN.md`;
- *las reglas completas:* `banco/m3b/examen/REPARTO.md`;
- *el código:* `banco/m3b/juicio.js` y `elegir.js`, congelados con la etiqueta git `examen-3b`;
- *los cambios posteriores:* en `informes/3b/DECISIONES-3B.md`, cada uno con su descongelado escrito.

El examen se escribió y se congeló **antes** de que existiera ningún modelo, para que nadie pudiera hacerlo a la medida de su modelo.

## 4.1 Dos montones de datos

**Datos de ajuste.** Con ellos cada familia fija sus números (todos están en `datos/3b/ajuste/`):

| Código | Qué es | De dónde sale |
|---|---|---|
| J1 | La carga pasiva de las células de Salman: R y constantes de tiempo, y su reposo libre | Registros en bruto ABF |
| J2 | El voltaje de partida, el salto y la meseta de la 3C | Figura 3C, leída del dibujo vectorial del PDF |
| J3 | El umbral visto desde el soma: en Salman, y una cota en la 3C | Salman y figura 3C |
| J4 | La subida del umbral con cada disparo | La célula de Salman que más dispara |
| J5 | Las curvas de los canales, como valores de partida con margen | Wang 2013, O'Dowd y Aldrich 1988 |
| J6 | El pico medio de la tasa de disparo con olor, como única escala del olor | Figura S6E |

**Datos de comprobación.** Están sellados en `datos/3b/comprobacion/`. Los modeladores no los leen hasta la Fase 3, y tienen prohibido mirar su historial en git (M3B-02, M3B-03 y M3B-04).

## 4.2 Los cinco bloques de comprobación

1. **B · La célula de la figura 3C:**
   - si calla antes del escalón;
   - si responde al escalón;
   - cuándo da el primer disparo y cuántos da;
   - si frena con el tiempo;
   - si reparte los disparos.
2. **S · Las células de Salman:** cuánto crecen los disparos al empujar más fuerte.
   - Como no está verificado que sean Full (M3B-13), S **no deja fuera a nadie**: informa y desempata.
   - Algunos rasgos se vieron antes de tiempo (si hay rebote, qué células disparan) y pasaron a «solo informa» (M3B-04).
3. **A · Dentro de la copia de la red de la mosca:**
   - cada Full calla en reposo;
   - responde al olor;
   - y, sobre todo, **responde más cuanto más fuerte es el olor**. Son tres intensidades, las de la Fig. 2D, convertidas a tasa de los receptores con Hallem y Carlson 2006. Una respuesta de todo o nada suspende.
   - Además, A3n pide «disparos sueltos ocasionales» de verdad: irregulares y sueltos (M3B-22).
4. **R · Robustez:** con el número más sensible a ±10 % y la entrada a ±15 %, la respuesta debe mantenerse. Si un ±10 % lleva de 2 a 40 disparos, el modelo es un interruptor y suspende.
5. **N · Otras LN:**
   - el rebote tras hiperpolarizar (Nagel y Wilson 2016);
   - la adaptación y la forma del disparo (Seki et al. 2010).

## 4.3 Cómo se pone la nota

Cada medida se compara con el dato real teniendo en cuenta su error:
- el error de lectura;
- lo que varían unas células de otras;
- el error de la media del modelo.

Con ese error, z = (modelo − real)/error:

| z | Nota |
|---|---|
| \|z\| ≤ 2 | cumple |
| 2 < \|z\| ≤ 3 | sin decidir |
| \|z\| > 3 | falla |

Tres trampas están cerradas:
- un modelo **muy ruidoso** no aprueba por tener un margen enorme;
- **una ráfaga fija** que apenas crece con el olor suspende;
- **un modelo que solo acierta en lo que ajustó** sale marcado «calibración, no validación».

## 4.4 Cómo decide el programa

1. **Puerta:** quien falla un bloque que decide no pasa.
2. **Comparación emparejada.** Se comparan los modelos dos a dos con las mismas 20 semillas nuevas (121–140) y en la misma máquina, con un intervalo de confianza del 95 % por remuestreo.
   - El orden de los bloques es **B → A → R → S → N** (M3B-13: S baja de puesto mientras la identidad de Salman no se verifique).
3. **Si empatan:** AIC/BIC sobre los datos de ajuste. Si siguen empatados, gana el de menos números libres.

## 4.5 Reglas que se fijaron por el camino (todas por escrito y antes de mirar)

- **Disparo.** Una sola definición para el dato y para los modelos (M3B-04). En el soma de Salman hay dos clases, pequeños (2–10 mV) y grandes (≥ 10 mV), y se cuentan por separado.
- **Números del registro** (sello, sostén, electrodo, LJP, escala del olor). Se fijan con un guion común, igual para todos, y se cuentan aparte del tope de la neurona, aunque entran en AIC/BIC (M3B-05).
- **Ruido de la 3C.** Mediana de la desviación típica en trozos de 0,5 s (M3B-13).
- **J6 entra en la Σz² de ajuste** de todos los candidatos (M3B-19).
- **J3-3C sale de la Σz² de admisión,** porque no se puede medir sin dejar ver rasgos del bloque B (M3B-24).
- **La escala de la corriente de Salman** (el β del amplificador) no afecta a ningún rasgo puntuado (M3B-28).

## 4.6 Lo que el examen no puede hacer (dicho de antemano)

- La 3C es **una sola célula**: su margen es ancho (50 %), así que sola no separará a dos modelos parecidos.
- **No se sabe qué corriente recibió la Full de la 3C:** los 50–125 pA de la leyenda son de otra neurona, la Patchy. Cada modelo la fija con un dato de ajuste.
- **De Salman no se conocen** ni el LJP aplicado ni la escala de la corriente: se tratan como bandas o con las dos ramas (`datos/3b/DATOS.md` §8).
