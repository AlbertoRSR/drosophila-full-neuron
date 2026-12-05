# Propuesta: qué hacer con Salman en el examen tras el correo de Dacks — matemático, 04/12/2026

*Propuesta escrita para el director. No toca nada hasta que decida. Fuente: `datos/3b/comunicacion-dacks-2026-12-04.md` (comunicación personal de A. M. Dacks, autor de correspondencia de Salman et al., J. Neurophysiol. 2026; 🟢 de origen). La lectura biológica la hará el biólogo.*

Siglas: Gal4 = herramienta genética que marca un tipo de neurona; J = dato de ajuste; S = bloque de comprobación de Salman; LJP = potencial de unión.

## 1. Qué cambia

**Lo que dice Dacks:** sus registros se hicieron con **otra línea Gal4** que la del laboratorio de Wilson (la de la 3C), y **nunca han comprobado que las dos marquen las mismas neuronas**. Hasta ahora, el examen suponía que las 16 células de Salman eran Full (lLN2F_b) por el nombre de la carpeta («ILN2F»).

**Lo que ya habíamos visto en los registros** (es compatible con una mezcla de tipos, pero no la demuestra):
- hay dos clases de disparo en el soma, y cada célula tiene una sola;
- parte de las células no dispara;
- la R y la τ varían mucho entre células (`informes/3b/pliegues.md`).

**H1** («preparaciones distintas») pasa a tener una tercera lectura: **tipo celular distinto o mezclado**, además de otra preparación y de otra conductancia de registro.

**De paso, Dacks responde a otras preguntas:**
- sin enzima;
- unos 22 °C;
- la solución de la pipeta está en los métodos de su artículo. Hay que conseguirlo: con él se resuelve el LJP de Salman (`datos-que-faltan` n.º 1);
- no sabe si los escalones negativos llegaban a todo el árbol.

## 2. Qué partes del examen dependen de que Salman sea la Full

| Pieza | Uso hoy | Riesgo si no son Full |
|---|---|---|
| J1-tau | ajuste (registro de Salman) | Ajustar la membrana de la Full con la de otra célula. Bajo, porque σ_entre ya es muy ancha (DE log ≈ 1,1). |
| J3-S | ajuste (umbral, 4 células) | Medio: fija el LJP de Salman de cada modelo y puede empujar el umbral. |
| J4 | ajuste (subida del umbral por disparo, ABAF-N5) | Medio-alto: es el **único** dato de «freno por disparo» (H4), y viene de una sola célula de identidad no comprobada. |
| S-pend | comprobación (decide; n = 3 por clase) | Alto: juzgar a un modelo de la Full con la F–I de otras células. |
| Pliegues B ↔ S | «validación» si se acierta con la fuente no usada | El pliegue deja de ser «misma célula, otra preparación». Sería otra población. |

## 3. Opciones

- **(a) Dejarlo como está.** El examen supone que son Full, y eso ya no está garantizado. No lo recomiendo.
- **(b) Sacar Salman del examen.** Se pierden J4 (el único dato de freno por disparo) y la única F–I con muchas células. Es demasiado, sin saber que no son Full.
- **(c) Recomendado: Salman pasa a «LN de identidad no verificada», como Nagel y Seki en el bloque N.**
  1. **S-pend** ya no decide en la puerta y deja de estar en segundo lugar del orden. Decide en el **último** lugar, junto a N, con su σ entre células tal como está.
     - Si dos candidatos empatan en B, A y R, Salman todavía desempata.
     - Un modelo que falla S-pend no queda fuera del torneo: lo dice el informe.
     - Orden nuevo: B → A → R → S → N.
  2. **J1-tau, J3-S y J4** siguen siendo de ajuste, pero con marca **⚪ de origen 🟢 («tipo no verificado»)**.
     - Un modelo puede usarlos, y si los usa, lo declara (`ajustado_con`).
     - **AIC/BIC** se calcula también **sin** ellos, y se informa de los dos. Si el orden cambia, se dice.
  3. **Pliegues:** se mantienen, pero el informe llama «otra población» al pliegue con Salman, no «misma célula».
  4. **Lo que lo resolvería** (a `informes/3b/datos-que-faltan.md`):
     - la línea Gal4 de Salman y su solapamiento con R78F09;
     - si tienen rellenos con biocitina o imágenes de la morfología de las células registradas;
     - el artículo de Salman et al. 2026, para la solución de la pipeta y el LJP.

**Si se elige (c), el cambio en el examen sería pequeño:**
- `elegir.js`: el orden de bloques, y S sale de la puerta absoluta;
- REPARTO: las marcas y el doble AIC.

Sería otro descongelado escrito, antes de calibrar ningún candidato. Ninguna regla de juicio (z) cambia.

## 4. Mi juicio

Lo más importante no es el bloque S, sino **J4**: si la célula ABAF-N5 no es una Full, el freno por disparo de los modelos A y B se apoyaría en otra neurona. Propongo que cada modelador diga en su plan si J4 condiciona una pieza de su modelo, para saber qué queda en el aire si Salman resulta no ser la Full.
