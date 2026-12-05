# Equipo Full · Informe de la misión 3 bis

## Un torneo de modelos para la neurona Full del lóbulo antenal de la mosca

*Generado por `entrega/full-3b/informe/generar_informe.py` (documentalista, 04/12/2026) al cerrar la Fase 3 y la Fase 4. Cada cifra lleva su archivo o decisión (M3B-xx = decisión n.º xx de `informes/3b/DECISIONES-3B.md`).*

**Siglas y nombres que salen en el informe** (cada una se explica también la primera vez que aparece):

| Sigla | Qué es |
|---|---|
| Full (LN2F_b, lLN2F_b) | La neurona que estudiamos: una neurona local inhibidora del lóbulo antenal cuyo árbol llena casi todo el lóbulo. Hay unas 2 por lado. |
| LN | Neurona local del lóbulo antenal: no sale del lóbulo; casi todas inhiben (GABA). |
| PN | Neurona de proyección: lleva la información del lóbulo antenal a otras partes del cerebro. |
| ORN | Neurona receptora olfativa, la que tiene el receptor del olor en la antena. |
| GABA | El neurotransmisor inhibidor de las LN. |
| FlyWire / FAFB | El conectoma (mapa de todas las neuronas y sinapsis) del cerebro de una mosca hembra adulta, reconstruido con microscopía electrónica. |
| 3C, 2D, S6E | Figuras de Barth-Maron et al. 2023: la 3C es el registro de una Full con un escalón de corriente; la 2D, el voltaje de las Full con tres concentraciones de olor; la S6E, su tasa de disparo con olor. |
| Salman | Registros en bruto de 16 neuronas que el laboratorio de Dacks identifica como Full (Salman et al. 2026), con otra herramienta genética. |
| LJP | Potencial de unión líquida: un error de voltaje fijo (≈ −13 mV aquí) que crea el contacto entre la solución de la pipeta y la del baño. |
| R, τ | Resistencia de entrada (cuánto sube el voltaje por cada pA) y constante de tiempo (lo rápido que se carga la célula). |
| pA, nS, mV, ms, Hz | Picoamperio (corriente), nanosiemens (conductancia), milivoltio, milisegundo, disparos por segundo. |
| z | Distancia entre el modelo y el dato, medida en «errores» del dato (MISION §2.1). |
| Σz² | Suma de los z al cuadrado: cuanto menor, mejor se parece el modelo al dato. |
| AIC, BIC | Criterios que castigan a un modelo por cada número ajustado. |
| IC | Intervalo de confianza (aquí, del 95 %). |
| Na, K, Ca | Sodio, potasio, calcio. Para = el canal de sodio de la mosca. Kdr = potasio retardado; KA = potasio de tipo A. |
| 🟢 🟡 ⚪ | Marcas de origen de cada dato: medido · leído de una figura · supuesto o calibrado. |


# 1. Resumen y recomendación

**Te recomendamos no cambiar todavía el modelo de la Full en la red y pedir primero un dato: las curvas del sodio medidas en la Full** (o en otras neuronas locales, LN, del lóbulo antenal), al laboratorio de Rachel Wilson. Si la misión 4 necesita probar otra Full en la red antes de tener ese dato, la pieza más cercana es **full-B-sinJ4**, rotulada «calibración, no validación», con **full-v3** (la que usa hoy la red) como referencia.

**Por qué.** El torneo se hizo completo (318 de 330 simulaciones, todas en servercasa, semillas nuevas 121–140), pero **no hay ganador**. Veredicto oficial (decisión M3B-38, `informes/3b/resultado-f3.md`, «OK REVISOR fase 3»): **«ningún candidato cumple MISION §2.6»**, la regla de como mucho 8 números libres (números que el equipo ajusta o elige sin un dato que los fije):
- **full-A2** (familia A, modelo de canales; fuera de concurso por decisión tuya, M3B-35): **6 números ajustados + 4–5 que dependen de valores sin dato, recuento ≈ 10–11, medido en full-A y no en A2**;
- **full-B-sinJ4** (familia B, modelo reducido): **B = 10 con VT en el rango de Wang; B = 6 si sale.** VT es el umbral del disparo; el margen (−58 ± 8,5 mV, la mitad de la dispersión medida por Wang et al. 2013) lo fijó el matemático **a las 23:03**, cuando los resultados en bruto ya existían (**22:48**), con una razón física previa y sin mirar ningún dato de comprobación;
- **full-C** (familia C): **13**.

**Frase acotada** (MISION §4.12): «no ha salido un modelo de la Full con ≤ 8 números libres cuyo ajuste no dependa de valores sin dato … **No puede salir con los datos publicados** (falta: las curvas del sodio y del potasio medidas en la Full o en LN del lóbulo, su Cm y la temperatura de los registros)». Cm es la capacidad de la membrana por unidad de área.

**Además, ninguno reproduce la Full.** En el anexo informativo de `elegir.js` los cinco modelos (los tres candidatos y los dos controles) fallan la puerta en tres bloques del examen: B (la Fig. 3C), A (el olor en la red) y R (robustez). full-B-sinJ4 es el más cercano en todo, pero dispara una ráfaga y se calla, mientras la Full real reparte sus disparos durante los 6 s del escalón (figura 1, §5).

**Lo que lo decidiría:** el sodio de la Full (lo más rentable), su potasio, su Cm y la temperatura de los registros (§8). **A A. M. Dacks no se le vuelve a contactar.**


# 2. Qué se buscaba y por qué empezamos de cero

**La pregunta.** ¿Qué modelo explica de verdad cómo funciona la neurona Full? No «qué números hacen que el modelo de siempre falle menos», sino qué idea de la neurona aguanta un examen escrito de antemano (MISION §0).

**Por qué de cero.** Al terminar la misión 3, una revisión externa (una auditoría y seis jueces, entre ellos un teórico de sistemas dinámicos) vio que el equipo anterior estaba anclado en una sola forma de modelo: quince variantes con la misma estructura y muchas «lecciones» que podían estar mal. Alberto lo dijo así: «Asegúrate de que el equipo no tenga nada "aprendido" de la anterior misión; deben comportarse de nuevo, como una reprogramación». Por eso (MISION §1):

- **Equipo nuevo.** Todos los agentes de esta misión son nuevos; ninguno conserva memoria de las misiones 1–3.
- **Solo datos originales.** Se trabaja con artículos (PDF y texto) y registros en bruto. Todo dato que se usa se ha vuelto a comprobar en su fuente durante esta misión (`datos/3b/DATOS.md`); lo que no se pudo comprobar no se usa.
- **Archivo cerrado.** Las misiones anteriores, sus informes y sus números no cuentan como datos. La versión 3 del modelo (v3) solo entra como control, congelada.
- **Las sospechas de los jueces son hipótesis, no hechos.** Se ponen a prueba como cualquier otra idea:
  - H1: la 3C y Salman son preparaciones distintas.
  - H2: el disparo nace lejos del soma.
  - H3: es una célula de umbral que acompaña al voltaje.
  - H4: faltan un potasio A y un freno lento.
  - H5: en la 3C la célula está al borde de la zona de bloqueo.

**El método, en cuatro ideas.**
1. **Tres familias de modelos compiten con el mismo examen**, escrito antes de construir ninguna (§3 y §4).
2. **Datos de ajuste y datos de comprobación separados.** Los números se fijan con unos; los otros están guardados bajo llave (sellados) hasta el torneo, y gana quien acierta en ellos.
3. **Pocos números libres.** Cada número ajustado se cuenta y tiene que ganarse su sitio: el objetivo es 5 y el tope, 8.
4. **Un programa decide** (`banco/m3b/elegir.js`), con semillas nuevas emparejadas y en una sola máquina. El director no lo argumenta.

**Las fuentes de datos.**
- **Barth-Maron et al. 2023** (Current Biology), del laboratorio de Wilson: una Full con escalones de corriente (Fig. 3C), las Full con tres concentraciones de olor (Fig. 2D) y su tasa de disparo con olor (Fig. S6E).
- **Los registros en bruto de Salman** (Salman et al. 2026, J Neurophysiol; datos en su OSF), del laboratorio de Dacks: 16 neuronas con escalones de corriente. Marcan las células con otra línea genética (VT043679, frente a la R78F09 de Barth-Maron). No se ha podido comprobar que sean el mismo tipo de neurona (M3B-13), y todo lo que se concluye con Salman lo lleva dicho.
- **Otras LN**, como comprobación de otra observable: Nagel y Wilson 2016 y Seki et al. 2010.
- **Los canales de la mosca:** Wang et al. 2013 (sodio Para) y O'Dowd y Aldrich 1988, entre otros.
- **La forma real de las 4 Full**, del conectoma FlyWire.


# 3. Las tres familias: qué idea de la neurona encarna cada una

*Fuentes:*
- *los planes v2:* `informes/3b/plan-A.md`, `plan-B.md` y `plan-C.md`;
- *los informes de cada familia:* `informes/3b/familia-A.md`, `familia-B.md` y `familia-C.md`;
- *el LEEME y el `parametros.json` de cada candidato,* en `modelos/`.

*Las ecuaciones completas, término a término, están en el anexo F.*

Las tres familias tienen que cumplir lo mismo:
- **mismo contrato**, es decir, la misma forma de enchufarse al banco y a la copia de la red;
- **mismos datos de ajuste**;
- **mismo registro**: las condiciones de cada experimento (sello, corriente de sostén, potencial de unión) las fija un guion común, no cada modelador (M3B-05);
- **mismo tope de números libres**;
- **cada término explicado físicamente**: qué es en la célula.

## 3.1 Familia A · la Full biofísica, rehecha desde la biología

**Sin fórmulas.**
- La Full es **una sola membrana sana**, la misma en la figura 3C, en los registros de Salman y en la red.
- Lleva **canales de mosca medidos en otras preparaciones**, puestos en sitios concretos de **su árbol real** de FlyWire.
- El árbol se reduce a 4 trozos: el soma con su tronco, y las partes proximal, media y distal del árbol.
- El disparo lo hacen:
  - el sodio Para, en la variante DmNav22, con un 10 % que no se inactiva y una inactivación lenta de segundos;
  - un potasio retardado de tipo Shab.
- **El potasio A se probó y no entra:** no mejora ningún dato de ajuste.
- Lo que cambia entre registros es **el registro**, no la célula.

**Con fórmulas.** Es un modelo de Hodgkin-Huxley en 4 compartimentos, con estos términos:
- C·dV/dt: la membrana;
- gL·(E_fuga − V): la fuga;
- el acoplamiento axial entre trozos;
- g_Na·m³·((1 − p)h + p)·s·(E_Na − V): el sodio;
- g_K·n⁴·(E_K − V): el potasio;
- las entradas del electrodo y de las sinapsis.

**Candidatos.**
- **full-A:** 11 números libres (para full-A2, el rótulo oficial es «6 números ajustados + 4–5 que dependen de valores sin dato, recuento ≈ 10–11, medido en full-A y no en A2», M3B-38). Son 6, más 5 que lo son porque el resultado depende de ellos en la prueba de sensibilidad (del Kdr, de Cm y de τ_Na), números sin dato en la Full. Como pasa del tope de 8, va al torneo **marcado «calibración, no validación»** (M3B-20).
- **full-A2:** cambia solo el supuesto del reposo. La fuga se fija con el reposo libre de Salman, en vez de suponer que la 3C no llevaba corriente de sostén (M3B-23). Entra solo si se admite.

**Qué la tumbaría.**
- Que una sola membrana no dé a la vez la carga de Salman y la de la 3C.
- Que el umbral visto desde el soma no cuadre con el dato.

**Hallazgo ya escrito (es de ajuste, no del torneo):**
- con la entrada tónica de la copia de la red (≈ 80 pA), full-A queda en **bloqueo por despolarización** y no responde al olor (M3B-26);
- el umbral visto desde el soma sale unos 14 mV por debajo del dato de Salman con cualquiera de las 9 variantes del sodio (`familia-A.md`).

## 3.2 Familia B · la Full reducida, desde la dinámica

**Sin fórmulas.**
- La Full es una célula de **umbral que acompaña al voltaje** (hipótesis H3).
- El umbral es **la cantidad de sodio que queda disponible**: al despolarizarse, el sodio se inactiva y el umbral sube.
- Un **soma pequeño**, donde nace el disparo, cuelga de un **árbol grande y pasivo**. Las áreas salen de FlyWire: el soma es ≈ 0,6 % del total.
- Eso explica la carga en dos tiempos que se ve en los registros: ≈ 80 % en pocos milisegundos y el resto en ≈ 60–90 ms.

**Con fórmulas.** Es un integra-y-dispara exponencial con dos compartimentos.
- En el soma, la subida del sodio es un término Gs·ΔT·exp((Vs − θ)/ΔT).
- El umbral es θ = VT − ΔT·ln(s·(p + (1 − p)·h)), siendo h y s el sodio libre de inactivación rápida y lenta, con las curvas de Wang 2013 y O'Dowd 1988.
- El árbol es pasivo y está unido al soma por una conductancia γ·Gd.

**Candidato: full-B-sinJ4** (6 números libres al admitirlo, M3B-25; **10 en el recuento final** con el procedimiento de A: + ΔT, variante del sodio, τ de su inactivación lenta y fracción persistente; «B = 10 con VT en el rango de Wang; B = 6 si sale», M3B-37).
- No lleva el «freno por disparo» δ, que solo se ponía para el dato J4. Con J6 en la cuenta, δ no se ganaba su sitio.
- Avisos que ya están escritos:
  - la constante de tiempo de la membrana sale larga (τm ≈ 88 ms, 3–5 veces la de las PN);
  - su umbral se apoya en Salman, que es de tipo no verificado;
  - en el soma, con corriente constante, es **biestable** entre 30 y 35 pA.

**Qué la tumbaría.** Que no haya una sola curva de umbral que dé a la vez la 3C, Salman y el olor. Si no la hay, eso ya es un resultado: los datos son de estados distintos.

## 3.3 Familia C · libre y a ciegas: «árbol de sodio con soma satélite»

**Sin fórmulas.**
- El modelador C trabajó **sin ver** nada de A ni de B.
- Su idea: la Full **dispara en su árbol**, que llena el lóbulo y se comporta casi como un solo punto eléctrico.
- El soma, donde se pone el electrodo, es **un satélite pasivo** colgado de una neurita.
- El umbral no es un número del modelo: sale de **cuánto sodio Para queda libre** de inactivación, rápida y lenta, con las curvas medidas del canal.

**Con fórmulas.** Son dos compartimentos (soma y árbol) con fuga común, C/τ_m.
- El sodio, solo en el árbol, es ḡ_Na·m∞·[(1 − p)·h·s + p]·(E_Na − V_d), con m∞, h y s de Wang 2013.
- El disparo es una plantilla de 1 ms; el soma lo ve a través de la neurita (g_c).

**Candidato: full-C (C1 v2,** 6 números libres al admitirlo, M3B-17, M3B-24 y M3B-27; **13 en el recuento final**: + E_Na, Cm, curvas del sodio, τ de la inactivación lenta, escala de τ del sodio, V_r y criterio de despegue, M3B-37).
- C2 (con un potasio sostenido) y C3 (con disparo natural) **no se admitieron**: no bajaban la Σz² de ajuste lo bastante (> 2,5).
- Fallos declarados antes del torneo:
  - sin un sello de ≥ 0,71 nS, que no es creíble, no tiene reposo estable a −45,3 mV;
  - con la entrada de la red no responde al olor (J6).

## 3.4 Controles

- **full-v3:** el modelo de la misión 3, **congelado y sin tocar**, envuelto en el contrato.
- **ln-generica:** la neurona genérica del motor de la red.

Sirven para saber dónde está el listón y para comprobar que el examen distingue. En la Fase 1, la v3 falló donde se esperaba (M3B-12).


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


# 5. Resultados del torneo (tablas y trazas)

**Cómo se hizo** (M3B-34, M3B-35; `datos/3b/comprobacion/f3/LEEME.md`): todo el examen de comprobación (bloques B, S, N, A y R) sobre los tres candidatos y los dos controles, con las 20 semillas nuevas 121–140, en una sola máquina (servercasa). 318 corridas×semilla de 330, todas terminadas con código 0. La parte 1 (full-B-sinJ4, full-C, full-v3, ln-generica) y la parte 2 (full-A2, fuera de concurso) usan el mismo banco y las mismas opciones; el examen pasó de la versión r12 a la r13 a mitad del torneo, pero solo para tratar a A2 como «fuera de concurso», y el revisor comprobó que no cambiaba ninguna medida (M3B-36).

**Resultado oficial:** ningún candidato cumple §2.6 (§1). Lo que sigue es el **anexo informativo** de `elegir.js` (`banco/registros/m3b/eleccion_anexo_M3B37_202612042205.json`), con los tres candidatos como «calibración, no validación».


*Generada por `hacer_tabla.py` desde `banco/registros/m3b/eleccion_anexo_M3B37_202612042205.json` (semillas 121–140, servercasa, examen-3b r13) y los recuentos de M3B-37/38. Σz² = suma de errores al cuadrado en unidades del error del dato; k = números libres usados por `elegir.js` en el AIC (criterio que penaliza los libres).*

**Resultado oficial: ningún candidato cumple MISION §2.6 (≤ 8 números libres). No hay ganador** (M3B-38). Lo de abajo es el anexo informativo de `elegir.js`, con los tres como «calibración, no validación».

| Modelo | Familia | Números libres (oficial) | Puerta B · S · A · R · N | Σz² B | Σz² S | Σz² A | Σz² R | Σz² N | Σz² ajuste | k | AIC |
|---|---|---|---|---|---|---|---|---|---|---|---|
| full-A2 | A (canales; fuera de concurso) | ≈ 10–11 (6 ajustados + 4–5 sin dato; medido en full-A, no en A2) | ✘ · ✔ · ✘ · ✘ · ✔ | 26,9 | 3,5 | 467,7 | 498,9 | 12,9 | 38,3 | 11 | 60,3 |
| full-B-sinJ4 | B (reducido) | 10 (6 si VT sale del rango de Wang) | ✘ · ✔ · ✘ · ✘ · ✔ | 57,9 | 1,0 | 9,1 | 39,6 | 9,1 | 6,7 | 10 | 26,7 |
| full-C | C (C1 v2) | 13 | ✘ · ✔ · ✘ · ✘ · ✔ | 96,0 | 0,2 | 372,8 | 355,8 | 13,5 | 35,8 | 13 | 61,8 |
| full-v3 | control | — (control) | ✘ · ✔ · ✘ · ✘ · ✔ | 163,0 | 4,3 | 50,4 | 81,5 | 14,0 | 16,3 | — | — |
| ln-generica | control | 0 (control) | ✘ · ✔ · ✘ · ✘ · ✔ | 75,5 | 6,3 | 168,8 | 72,0 | 11,0 | 91,0 | 0 | 91,0 |

✔ pasa · ✘ falla. S está fuera de la puerta por M3B-13 (identidad de las células de Salman sin verificar).

**Pares** (primer bloque, en el orden B → A → R → S → N, cuyo IC del 95 % excluye el 0): full-B-sinJ4 gana a todos (a full-A2 en A; a full-C, full-v3 y ln-generica en B). Lectura del revisor: eso no lo hace buen modelo; ninguno reproduce la Full (`informes/3b/revision-f3.md`).


*Σz² = suma de errores al cuadrado en unidades del error del dato (cuanto más pequeña, más cerca del dato); AIC = criterio de Akaike, que suma la Σz² de ajuste y castiga cada número libre (k).*

**Cómo se ejecutó `elegir.js`.** Se negó a comparar porque un archivo ajeno estaba sin guardar (`modelos/full-C2/registro.json`, de un modelo que no compite). El matemático comprobó aparte que, sin ese archivo, todo es comparable (una máquina, mismo código, mismas opciones) y lo ejecutó saltando esa comprobación; el revisor lo repitió sobre las 318 fuentes (`informes/3b/revision-f3.md` §1).

**Avisos de fidelidad** (corridas en las que el estado de partida no era el del dato): full-C, voltaje antes del escalón en 10 semillas; full-v3, en las 20; ln-generica, en las 20. full-A2 y full-B-sinJ4, ninguno.

**Pliegues** (si el modelo acierta en datos que no usó para ajustarse): la marca «validación» solo sale por el bloque N (el único sin fuente de ajuste), que no distingue entre modelos (lo pasan hasta los controles y tiene poca potencia): no valida nada.

## Trazas

Figura 1 (`entrega/full-3b/figuras/trazas-3C.png`, dibujada con `figuras/dibujar.py` desde los brutos, semilla 121). Azul: el modelo en el protocolo de la 3C (escalón de 5,98 s, en gris). Rojo: los 8 disparos de la Full real de la Fig. 3C de Barth-Maron 2023.

<img src="trazas-3C.png" width="470"/>

Lo que se ve, y coincide con lo que escribió el revisor tras mirar las trazas (`revision-f3.md` §2):
- **full-A2:** un disparo al arrancar y después una meseta plana, pegada a la de la 3C, sin más disparos (falla R7, el reparto de disparos);
- **full-B-sinJ4:** callada antes; una ráfaga de unos 13 disparos en el primer medio segundo; después, silencio y una meseta unos 5 mV más baja (falla R7);
- **full-C:** no reposa: salta entre unos −55 y −25 mV antes y durante el escalón (falla R3, R7 y R9);
- **full-v3:** dispara en salvas antes del escalón y se queda plana durante él; **ln-generica:** no responde al escalón.

Recálculo del revisor desde el bruto (full-B-sinJ4, semilla 121): 0 disparos antes, 13 en el escalón, 0 en la segunda mitad, R9 = 2,175 Hz, idéntico a `rasgos_full-B-sinJ4_202612042203.json`.

Figura 2 (`figuras/trazas-salman.png`): los primeros escalones del protocolo de Salman (solo el modelo; los barridos reales están en `datos/3b/comprobacion/figuras/salman_todos_barridos.png`). Las corridas de la red (bloque A, Fig. 2D y S6E) no guardan la traza, solo sus rasgos; sus números están en la tabla.

<img src="trazas-salman.png" width="470"/>


# 6. Qué cumple, qué no y qué no se sabe

**Cumple** (los cinco modelos): el bloque S (escalones de Salman; está fuera de la puerta porque no está verificado que las células de Salman sean Full, M3B-13) y el bloque N (datos de Nagel y Wilson 2016 y Seki et al. 2010).

**No cumple:**
- **la regla de números libres** (§2.6), ninguno de los tres candidatos (§1);
- **la puerta en B, A y R**, ninguno de los cinco. full-B-sinJ4 está por debajo de todos en Σz² (B 57,9; A 9,1; R 39,6), pero su forma de disparar (ráfaga y silencio) contradice lo más característico de la 3C. Lectura del revisor, que el matemático suscribe: «**ningún candidato reproduce la Full**» (`revision-f3.md` §5);
- **la respuesta al olor en la red** (bloque A): full-A2 falla J6, A1, A2r y A2-grad; con la entrada tónica que da la copia de la red (≈ 80 pA en reposo), los modelos de canales se quedan bloqueados despolarizados (M3B-26).

**Lo que contradice y no escondemos:**
- el margen de VT que decide si B tiene 10 o 6 números libres se fijó **después** de que existieran los brutos (23:03 frente a 22:48). Tenía una razón física previa y no se miró comprobación, pero el orden no fue el ideal (condición del revisor, M3B-37 firme);
- B y C se contaron al principio de otra forma que A (6 y 6 frente a 11). El juez matemático externo lo señaló y el matemático los volvió a contar con el mismo procedimiento (M3B-37): pasaron a 10 y 13;
- el recuento de A2 se midió en full-A, no en A2; el juez biofísico avisa de que en A2 podría salir más alto.

**No se sabe:**
- si con el sodio y el potasio reales de la Full alguna familia bajaría a ≤ 8 y pasaría la puerta;
- si las células de Salman son Full (M3B-13);
- la temperatura y la corriente exacta del registro de la 3C, que es una sola célula leída de una figura.


# 7. Cómo funciona la Full según el ganador

**No hay ganador, así que esta misión no puede decir cómo funciona la Full.** Lo que sí se puede decir es por qué fallan los modelos (Fase 4, `informes/3b/fase-4.md`), según el juez biofísico externo (`revision-externa-3b-A2/02-juez-biofisico.md`, 93756c7). Son hipótesis de un experto, no hechos medidos en la Full:

1. **El sodio es de ovocito.** full-A2 usa la variante del canal de sodio DmNav22 medida en ovocitos de rana (Wang et al. 2013). Su inactivación lenta (la parte del canal que se cierra poco a poco cuando la célula está despolarizada) provoca el «pliegue» del reposo, el punto en el que el reposo deja de ser estable, y con él los fallos de J6 y J3-S. Es el fallo principal.
2. **El sodio está en el sitio equivocado.** El modelo lo pone en el soma (el cuerpo de la célula); en la mosca, el canal de sodio Para se concentra en un segmento parecido al inicio del axón, lejos del soma (Ravenscroft et al. 2020).
3. **Un potasio hace dos trabajos.** El potasio retardado (Kdr), que debería solo devolver el voltaje tras cada disparo, hace también de fuga por debajo del umbral: en la meseta conduce ≈ 25,7 nS (nanosiemens), más que toda la membrana pasiva (22,9 nS).
4. **El margen de la capacidad de membrana era demasiado ancho.** Se usó 0,8–2,6 µF/cm²; la medida directa da ≈ 0,9 en muchas neuronas (Gentet et al. 2000) y la motoneurona MN5 de la mosca usa 1,15 (Ryglewski y Duch 2009). Margen honrado: 0,9–1,3.

**La pieza más cercana, full-B-sinJ4**, es un modelo reducido de dos compartimentos (soma y árbol) con un disparo de tipo exponencial (el voltaje se dispara solo al pasar un umbral VT) y una inactivación lenta del sodio. Reproduce bien los datos de ajuste (Σz² 6,7), pero en la 3C su inactivación lenta lo silencia tras la primera ráfaga. Sus ecuaciones y el sentido físico de cada término están en el anexo F.


# 8. Qué datos lo decidirían (para los laboratorios)

Fase 4, caso «no gana nadie» (MISION §3): la frase acotada y la lista de los datos que lo decidirían, por orden de valor. Se reproduce `entrega/full-3b/datos-que-faltan.md`: primero la lista priorizada (`informes/3b/fase-4.md`), después la tabla completa con la fuente de cada punto. **A A. M. Dacks (autor de Salman et al. 2026) no se le vuelve a contactar** (Alberto, 04/12/2026).


*Primero, la lista priorizada de la Fase 4 (`informes/3b/fase-4.md` §3, con la frase acotada y el diagnóstico biofísico); después, la tabla completa con su fuente, copia de `informes/3b/datos-que-faltan.md` del 04/12/2026.*

### 1. Frase acotada (copiada tal cual de `resultado-f3.md`)

«no ha salido un modelo de la Full con ≤ 8 números libres cuyo ajuste no dependa de valores sin dato (condiciones: recuento de MISION §2.6 con sensibilidad en los extremos de cada margen y reajuste de los libres por sus reglas; candidatos full-A2, full-B-sinJ4 y full-C; datos de ajuste J1–J6). **No puede salir con los datos publicados** (falta: las curvas del sodio y del potasio medidas en la Full o en LN del lóbulo, su Cm y la temperatura de los registros)».

Recuentos: **full-A2 ≈ 10–11** («6 números ajustados + 4–5 que dependen de valores sin dato, recuento ≈ 10–11, medido en full-A y no en A2»); **full-B-sinJ4 = 10** («B = 10 con VT en el rango de Wang; B = 6 si sale»; el margen de VT, −58 ± 8,5 mV, lo fijó el matemático a las 23:03, después de que existieran los brutos de las 22:48, con una razón física previa y sin mirar comprobación); **full-C = 13**. Además, en el anexo informativo **los cinco modelos fallan la puerta en B, A y R**; lectura del revisor: «ningún candidato reproduce la Full» (`revision-f3.md` §5).

### 2. Por qué falla: diagnóstico del juez biofísico externo (sobre full-A2)

Fuente: `revision-externa-3b-A2/02-juez-biofisico.md` (commit 93756c7; leído con permiso de Alberto, M3B-35). Son hipótesis de un juez, no hechos medidos en la Full (MISION §1.3):
1. **El sodio es de ovocito.** A2 usa la variante DmNav22 medida en ovocitos de rana (Wang et al. 2013), con una inactivación lenta que provoca el pliegue del reposo (el punto en que el reposo deja de ser estable) y los fallos de J6 y J3-S. El juez lo considera el fallo principal, y el dato n.º 1 de abajo, el más rentable.
2. **El sodio está en el soma.** En la mosca, el canal de sodio (Para) se concentra en un segmento parecido al AIS, lejos del soma (Ravenscroft et al. 2020, J Neurosci 40:7999).
3. **Un solo potasio hace dos trabajos.** El Kdr de A2 repolariza y, a la vez, es una fuga escondida bajo el umbral: en la meseta (−24 mV) conduce ≈ 25,7 nS, más que toda la membrana pasiva (22,9 nS).
4. **El margen de Cm es demasiado ancho.** El equipo usó 0,8–2,6 µF/cm² (3 neuronas de proyección, Gouwens y Wilson 2009). La Cm medida directamente es ≈ 0,9 µF/cm² en varias clases de neurona (Gentet, Stuart y Clements 2000, Biophys J 79:314), y en la motoneurona MN5 de la mosca se usa 1,15 (Ryglewski y Duch 2009, J Neurophysiol 102:3673). Margen honrado: **0,9–1,3**.

El juez matemático externo (`revision-externa-3b-A2/01-juez-matematico.md`) señaló además que B y C no se habían contado con el mismo procedimiento que A; el matemático lo rehízo (M3B-37) y por eso B y C también pasan de 8.

### 3. Datos que lo decidirían, por orden de valor (para los laboratorios)

| Prioridad | Dato | A quién | Qué decidiría |
|---|---|---|---|
| 1 | **Curvas del Na medidas en la Full o en LN del lóbulo** (activación, inactivación rápida y lenta, corriente persistente), en pinza de voltaje; o, al menos, qué variante de *para* y qué subunidad (TipE/TEH1) expresa la Full | Laboratorio de Rachel Wilson (Harvard); laboratorios con secuenciación célula a célula del lóbulo; laboratorio de Ke Dong (Wang 2013) | El pliegue del reposo, J6 y J3-S de A2; VT y la variante de B (B = 6 o 10); las curvas de C. Con este dato dejan de contar 2–4 números en cada familia |
| 2 | **Curvas del K sostenido de la Full o de LN** (V½, pendiente, τ) **a temperatura conocida** | Laboratorio de Wilson | La forma del Kdr (2–3 números de A2), la fuga bajo el umbral, el bloque R |
| 3 | **Cm de la Full** (o una capacidad total medida, p. ej. el «Membrane Test» de cualquier Full) | Cualquier laboratorio que registre la Full | Cm deja de contar en A y C; fija las densidades |
| 4 | **Temperatura de los registros** de la Fig. 3C (Barth-Maron 2023: no consta) | Laboratorio de Wilson | Escala de los τ del Na y del K (en MN5, el pico del K tarda el doble a 21 °C que a 25 °C; Ryglewski y Duch 2009) |
| 5 | **Registro en bruto de la Full de la Fig. 3C**, con la corriente inyectada, sostén, R, sello y duración real del escalón (dibujo 5,98 s, leyenda 3 s); y otras Full con escalones (la 3C es n = 1) | Laboratorio de Wilson («data shared upon request») | Todo el bloque B, que hoy se apoya en una sola célula leída de una figura |
| 6 | **Dónde nace el disparo en la Full** (registro soma + rama, tinción de Para o imagen de voltaje) | Laboratorios de imagen de voltaje o inmunotinción | Si hace falta separar soma y zona de disparo (diagnóstico 2) |
| 7 | **Métodos de Salman et al. 2026 que siguen abiertos**: si VT043679 y R78F09 marcan las mismas neuronas, colagenasa sí o no, LJP corregido o no, origen de los −60 pA de sostén, β del Axopatch | Fuentes públicas solamente. **A. M. Dacks: NO VOLVER A CONTACTAR** (Alberto, 04/12; ya contestó dos veces) | La identidad de las células de Salman (bloque S en la puerta) y la escala de J1 |
| 8 | Rebote tras hiperpolarizaciones largas, bloqueo farmacológico (TTX, 4-AP, Cd²⁺, ouabaína) y uniones eléctricas de la Full | Laboratorio de Wilson y otros | Las piezas lentas (H3, H4) y la traducción de cada término a un canal |

Detalle de cada punto, con su fuente: `informes/3b/datos-que-faltan.md` (n.º 1–13).


---

### Tabla completa (copia de `informes/3b/datos-que-faltan.md`)

*Lo mantiene el biólogo (roles/biologo.md §6). Alberto lo usa para escribir a laboratorios. «Valor» = cuánto decidiría el torneo o cuánto incertidumbre del examen quitaría. Empezado el 04/12/2026, Fase 0.*

Siglas: LJP = potencial de unión líquida (error de voltaje entre la solución de la pipeta y la del baño); R = resistencia de entrada; Gal4 = línea genética que marca un tipo de célula; Full = LN2F_b, la neurona local que estudiamos.

| # | Qué falta | A quién | Por qué vale tanto | Qué decidiría |
|---|---|---|---|---|
| 1 | **Salman: lo que sigue abierto tras el artículo y el correo de Dacks (04/12)** — ✅ **respondido:** pipeta (aspartato potásico, la misma que la de Wilson → LJP ≈ −13 mV), baño (idéntico al de Barth-Maron), in vivo, ≈ 22 °C, línea Gal4 (VT043679), sin bloqueo sináptico (Salman et al. 2026, Métodos; Dacks, com. pers.). ❓ **Abierto, por orden:** (a) **si VT043679 y R78F09 marcan las mismas neuronas** (coexpresión en la misma mosca, o tinción con biocitina de las células registradas y comparación con FlyWire), y si DL4 está inervado o no; (b) **si se aplicó colagenasa**: el artículo dice colagenasa IV al 2 % con una pipeta y Dacks dice que no; (c) si el LJP se corrigió en los ABF; (d) por qué hay −60 pA de sostén en los escalones, que el artículo no menciona; (e) sexo y edad de las moscas registradas; (f) el «Membrane Test» o la R del sello de cada célula, y el equilibrado del puente; (g) qué marcan los canales IN 4 e IN 5 de los registros «Opto_odor_stim» (¿olor? ¿luz?). | A. M. Dacks (Case Western Reserve University), autor de correspondencia de Salman et al. 2026 — **NO VOLVER A CONTACTAR** (Alberto, 04/12: ya contestó dos veces; `datos/3b/comunicacion-dacks-2026-12-04.md`). Lo abierto lo investiga el documentalista en fuentes públicas: ver `datos/3b/DATOS.md` §8 | (a) es ahora **lo más importante**: si no es el mismo tipo, la comparación 3C ↔ Salman (H1, pliegues) mezcla preparación y tipo celular (`pruebas-baratas-biologia.md` §6). (b)–(d) deciden el estado de la célula. | H1, J1, J3, bloque S; la identidad de la población de Salman. |
| 2 | **El registro en bruto de la Full de la Fig. 3C** (Barth-Maron 2023), con la corriente que se le inyectó a ella (la leyenda solo da las de la Patchy), su corriente de sostén si la hubo, su R, su sello y la temperatura del registro (no consta en el método); y, si existen, **otras Full con escalones de corriente** (la 3C es n = 1). | Laboratorio de Rachel Wilson (Harvard); el artículo dice «All data reported in this paper will be shared by the lead contact upon request» | El bloque B entero se apoya en **una sola célula leída de una figura**, sin saber la corriente. Con el registro, R6 y R8 dejarían de «solo informar», la σ entre células dejaría de ser estimada y la latencia y los recuentos saldrían sin error de lectura. | Bloque B; H5 (borde estable); σ_entre_células de la 3C. |
| 3 | **El canal de sodio de la Full**: qué variante de *para* y si lleva la subunidad TEH1 o TipE (por ejemplo, de datos de expresión célula a célula de LN del lóbulo); o, mejor, la **curva de inactivación del sodio medida en la Full** (pinza de voltaje in situ). Incluida la **corriente de sodio persistente** de la Full: un modelo funciona solo si es ≈ 0 y falla con el ≈ 10 % del ovocito (Wang 2013, Fig. 2A). | Laboratorios con secuenciación de ARN célula a célula del lóbulo antenal; laboratorio de Ke Dong (Wang 2013) para variantes; laboratorio de Wilson para pinza de voltaje | Con las curvas de Wang 2013, el sodio disponible a −45,3 mV va del **1 % al 46 %** según variante y subunidad (`informes/3b/pruebas-baratas-biologia.md` §4). Es la diferencia entre una célula que no puede disparar desde la meseta de la 3C y otra que dispara sola. | H5, H3, J5 (márgenes del sodio); robustez (bloque R). |
| 3 bis | **Corriente de K sostenida de la Full, o de LN del lóbulo, en pinza de voltaje**: V½, pendiente y τ de activación, **a temperatura conocida**; y la **Cm** (capacidad por unidad de área) de la Full. | Laboratorio de Wilson (pinza de voltaje in vivo de LN); Dacks (lLN2F_b, VT043679) | Hoy el potasio de todos los candidatos sale de neuronas de embrión en cultivo (Peng y Wu 2007: solo el V½ del pico de las T4, sin pendiente ni τ), y las densidades usadas son 25–300 veces las medidas en cultivo. La temperatura pesa mucho: en MN5, el tiempo hasta el pico del K se dobla de 25 a 21 °C (Ryglewski y Duch 2009, Fig. 1). La Cm de la mosca va de 0,8 a 2,6 µF/cm² (Gouwens y Wilson 2009, Tabla 1) y cambia todas las densidades. Sin estos datos, el candidato biofísico depende de números sin dato y queda como **calibración, no validación**. | Kdr, potasio A y potasio sostenido de las tres familias; τm y Rm frente a Cm; bloque R (robustez); traducción de la Fase 4. |
| 4 | **Rebote de la Full con hiperpolarizaciones largas** (como Nagel y Wilson 2016: −20 pA durante 10 s, varias duraciones), con el mismo sostén y LJP que la 3C. | Laboratorio de Wilson (Salman/Dacks: **no volver a contactar**, Alberto, 04/12) | Los escalones de Salman duran 0,5 s; el rebote de las LN crece con la duración (Nagel y Wilson 2016, Fig. 7B). Hoy no se puede decir si la Full rebota. | H3, H4 (piezas lentas: calcio T, sodio que se desinactiva). |
| 5 | **Dónde nace el disparo en la Full**: registro simultáneo de soma y rama, o tinción del canal de sodio en el árbol, o imagen de voltaje. | Laboratorios de imagen de voltaje o de inmunotinción de *para* | Decide si hace falta separar soma y zona de disparo (H2). Hoy solo hay indicios (disparos grandes en el soma de las LN). | H2; el número de compartimentos de las familias A y B. |
| 6 | **Disparos de la Full a las tres concentraciones de la Fig. 2D** (la Fig. 2D da voltaje sin disparos y con células distintas en cada concentración: n = 6, 14 y 17). Mejor: las mismas células a las tres concentraciones. | Laboratorio de Wilson | A2-grad se juzga «célula a célula», pero el dato real no es célula a célula. | A2-grad, A2-cel. |
| 7 | **Bloqueo farmacológico en la Full**: TTX (¿queda algo?), 4-AP (potasio A), Cd²⁺ o bloqueo de calcio, ouabaína (bomba de sodio-potasio) durante los escalones. | Cualquier laboratorio que registre la Full | Cada pieza candidata (mecanismos.md: K1–K5, Ca2, S1) pasaría de «existe en la mosca» (grado C) a «medida en la Full» (grado A). | Familias A, B y C (traducción de la Fase 4). |
| 8 | **Uniones eléctricas de la Full**: registros pareados Full–PN o Full–LN, o la Full en el mutante *shakB²*. | Laboratorio de Wilson; laboratorio de Zuoren Wang (Huang 2010) | Hoy solo hay uniones en LN excitadoras (Yaksi y Wilson 2010; Huang 2010). | Si el contrato necesita la entrada «unión eléctrica» para la Full. |

### Notas
- Los n.º 1 y 2 son preguntas, no experimentos: son los más baratos de pedir.
- Si Alberto consigue alguno, el documentalista lo vuelve a comprobar y el matemático decide si entra como ajuste o como comprobación **antes** de mirarlo con ningún modelo (MISION §4.3).

### Añadido por el documentalista (04/12/2026, al cerrar 0.2; detalle en `datos/3b/DATOS.md` §7)
| # | Qué falta | A quién | Por qué vale | Qué decidiría |
|---|---|---|---|---|
| 9 | **Duración real del escalón de la Full en la 3C**: la figura dibuja 5,98 s según su barra «1 sec» y la leyenda dice 3 s. | Laboratorio de Wilson | La latencia, el recuento por mitades y R7 dependen de la duración. | Bloque B (R3, R5, R7). |
| 10 | **Corriente medida de Salman**: los escalones solo graban el voltaje; la corriente es la orden del DAC. Escala del DAC y equilibrado del puente («bridge balance»). | Salman/Dacks: **no volver a contactar** (Alberto, 04/12); ver DATOS.md §8 | Las R de Salman (mediana 43 MΩ) salen de la ORDEN de corriente: si la escala o el puente estuvieran mal, R y τ1 cambiarían. | J1, F–I frente a R, H1. |
| 11 | **Texto del suplemento de Barth-Maron 2023** (PDF), para confirmar la ventana del histograma de S6E y leer S6E/F en vector y no en ráster. | Descarga pública de Current Biology (Alberto o el equipo, sin coste) | Sube la precisión de J6 y da la σ entre células del pico. | J6, A3. |
| 12 | **Glomérulo de cada sinapsis de entrada de las 4 Full** (para la identidad de Salman, M3B-13, comprobación 1). Lo que existe en público: (a) las mallas de los glomérulos del lóbulo antenal de FAFB, Data S1 de Bates et al. 2020 Curr Biol (https://pmc.ncbi.nlm.nih.gov/articles/PMC7443706/, archivo mmc2.zip, en espacio FAFB14); la descarga automática desde PMC devuelve una página de verificación y desde Europe PMC no terminó en el tiempo dado. (b) Las coordenadas de las sinapsis de entrada de las 4 Full (en la red solo hay las de la 7178, `descargas/geometria/sinapsis_7178.csv`), de la tabla pública de sinapsis de FlyWire v783 (Zenodo), y la transformación FlyWire ↔ FAFB14 (navis-flybrains). | Descarga pública, sin cuentas (Alberto o el equipo, sin coste), o un laboratorio de FlyWire | Es lo único que decidiría con el criterio del matemático (f_G por neuropilo, umbrales 0,5 y 1 %, control DC3). Con los sustitutos por parejas sale «no se puede decir» (el control DC3 no pasa). | La identidad de las células de Salman (opción c de M3B-13 → volver a poner S en la puerta). |
| 13 | **β (ganancia) del Axopatch 200B en los registros de Salman** (U4, `datos/3b/DATOS.md` §8): las cabeceras dan un mando de 20 000 pA/V, que solo es correcto con β = 0,1; si era β = 1, la corriente real fue 10 veces menor. Alternativa: **una medida independiente de la capacidad de la Full** (por ejemplo, el «Membrane Test» o la capacidad de cualquier Full en otro laboratorio). | Salman/Dacks: **NO VOLVER A CONTACTAR** (Alberto, 04/12); para la capacidad, cualquier laboratorio que registre la Full (p. ej., Wilson) | Decide si la carga rápida de 18–27 MΩ es el electrodo o la célula (`informes/3b/salman-escala.md`, M3B-28). | J1 (R y τ de Salman), U3–U4, y la escala de toda la comparación 3C ↔ Salman. |



# 9. Qué queda para la misión 4


*Documentalista, 04/12/2026 (cerrado tras la Fase 3, M3B-38). Cada punto lleva su fuente.*

**Siglas.** LN = neurona local del lóbulo antenal; PN = neurona de proyección; ORN = neurona receptora olfativa; Full = LN2F_b, la LN que estudiamos; pA = picoamperio; nS = nanosiemens.

### 1. Hallazgos de esta misión, con cifras

1. **Entrada tónica de la copia de la red.** La copia de la red da a cada Full una excitación tónica de **≈ 80 pA en reposo** y de **≈ 145 pA con olor**. Con esa entrada:
   - full-A, C1 v2 (full-C) y C2 se quedan en **bloqueo por despolarización**;
   - la v3 y el modelo de juguete sí disparan.

   La entrada llega igual a todos los modelos: el banco no es el problema. Ningún modelador ha ajustado números mirando el reposo en la red.

   *Fuente:* DECISIONES-3B M3B-26; diagnóstico del técnico `diag_red_s9501`.
2. **La entrada de la red se satura.** En la familia B, el olor medido como J6 se queda en ≈ 51 Hz desde ≈ 275 Hz de olor, y sale igual con 414 que con 6441 Hz de olor.
   - El modelo podría pasar de 83 Hz, pero necesitaría ≳ 300 pA en el árbol.
   - El árbol real es grande (≈ 68 000 µm²) y tiene poca resistencia de entrada.

   *Fuente:* `informes/3b/familia-B.md` (punto «J6»); nota de pizarra `n-20261204-1110-modelador-b-J6`; `modelos/full-B-sinJ4/LEEME.md`.
3. **Un sello creíble en el examen.** Propuesta del biólogo: que en el examen pese un sello creíble, de ≈ 0,1 nS. Gouwens y Wilson 2009 miden sellos de ≈ 10 GΩ en PN de la mosca in vivo. Hoy, en la familia C, el reposo de −45,3 mV solo es estable con un sello ≥ 0,71 nS, que no es creíble.

   *Fuente:* `informes/3b/firma-biologo-C-f2.md` (adenda); M3B-15.

4. **Ningún candidato sirve todavía para la red** (M3B-38). Si se prueba una Full nueva en la red, la más cercana es full-B-sinJ4 («calibración, no validación»; 10 números libres, 6 si VT sale del rango de Wang), con full-v3 de referencia. Cuidado: con la entrada tónica de la red (punto 1) full-A (la base de A2) y full-C se bloquean (M3B-26); full-B-sinJ4 satura (punto 2). *Fuente:* `informes/3b/resultado-f3.md`, `informes/3b/fase-4.md` §4.
5. **Diagnóstico biofísico del juez externo** (sobre full-A2; `revision-externa-3b-A2/02-juez-biofisico.md`, 93756c7; hipótesis, no hechos):
   - el sodio de ovocito DmNav22 (Wang 2013), de inactivación lenta, provoca el pliegue del reposo y los fallos de J6 y J3-S;
   - el sodio está en el soma, cuando en la mosca se concentra en un segmento tipo inicio de axón (Ravenscroft et al. 2020);
   - el Kdr hace también de fuga bajo el umbral (≈ 25,7 nS en la meseta, más que toda la membrana pasiva, 22,9 nS);
   - la Cm se puede acotar a 0,9–1,3 µF/cm² (Gentet et al. 2000; Ryglewski y Duch 2009), no 0,8–2,6.

   Un A2′ solo merece la pena si ataca el sodio y el pliegue (desplazamiento único de las curvas del Na, Cm 0,9–1,3, sodio en una zona de disparo), no el recuento.

### 2. Lo que MISION §8 deja para la misión 4 (sin arreglar aquí)
- La entrada que recibe cada Full (ver 1.1 y 1.2).
- Las LN de GABA sobreexcitadas.
- El freno presináptico.
- La excitación sostenida (A3).
- El olor realista.
- Las pruebas de callar o activar las Full (Barth-Maron 2023, Fig. 5–6).
- A4 con su error.
- **Probar otros modelos de neurona** (AdEx, Izhikevich, cuadrático, Hodgkin-Huxley de un compartimento) en las LN de la red que fallen. Si gana un modelo reducido, es el candidato natural para esas LN.

### 3. Datos que harían falta (resumen)
La lista completa, ordenada por lo que decidiría, está en `datos-que-faltan.md` (copia de `informes/3b/datos-que-faltan.md`). Las que afectan a la red:
- la identidad de las células de Salman: si VT043679 y R78F09 marcan el mismo tipo (M3B-13, en «no se puede decir»);
- el glomérulo de cada sinapsis de las Full (n.º 12);
- la escala de corriente de Salman, es decir, el β del Axopatch 200B (n.º 13).

**A Salman y a Dacks no se les vuelve a contactar** (Alberto, 04/12).

### 4. Lecciones de procedimiento para la misión 4
- **`elegir.js` y los archivos sucios ajenos** (sugerencia del revisor, `informes/3b/revision-f3.md` §1): `elegir.js` se negó a comparar por un solo archivo sin guardar que no cargaba ninguna corrida (`modelos/full-C2/registro.json`), y hubo que saltarse todas las huellas con «juguete». Que acepte una **lista explícita de archivos sucios ajenos**, en vez de saltarse la comprobación entera.
- **Regla nueva: no se editan archivos congelados durante una fase.** Ni registros de modelos, ni el examen, ni el banco mientras haya corridas en cola o sin juzgar. El cambio de examen r12 → r13 a mitad de la F3 (M3B-36) fue inocuo, pero obligó a una revisión extra.
- **Recuento de números libres con el mismo procedimiento para todas las familias, antes del torneo** (juez matemático externo, `revision-externa-3b-A2/01-juez-matematico.md`; M3B-37): en esta misión B y C se volvieron a contar al final y pasaron de 6 a 10 y 13.
- **Los márgenes que deciden un recuento se fijan antes de que existan resultados** (el de VT se fijó a las 23:03, con los brutos de las 22:48).



# Anexo A. Cada simulación usada

Simulaciones del torneo (Fase 3): todas en servercasa, semillas de comprobación 121–140, con el trabajador local (`LOCAL=1`). Cada una tiene su manifiesto en `banco/manifiestos/<id>.json` (orden, guion, semilla, máquina y huellas del código) y su resultado en bruto en `datos/3b/comprobacion/f3/<modelo>/` (sellado; 316 MB, fuera de git). Órdenes firmadas: `banco/m3b/ORDEN-FASE3.json` (M3B-34) y la parte 2 de full-A2 (M3B-35); guion de la cola: `banco/m3b/ordenes_f3.sh`. Las simulaciones de las Fases 0–2 (andamiaje, listón y construcción) se cuentan en el anexo D.

«aislada» = la neurona sola con el electrodo; «red» = dentro de la copia de la red del lóbulo; «robustez» = el modelo con un número cambiado un 10 % o la entrada un 15 % (bloque R). B-3c-5977 = la Fig. 3C; S-salman = escalones de Salman; N-nagel y N-seki = datos de Nagel y Wilson 2016 y de Seki et al. 2010; A3n = excitación sostenida.


| Modelo | Protocolo (familia) | Corridas×semilla |
|---|---|---|
| full-A2 | aislada_A3n | 5 |
| full-A2 | aislada_B-3c-5977 | 20 |
| full-A2 | aislada_N-nagel | 1 |
| full-A2 | aislada_N-seki | 1 |
| full-A2 | aislada_S-salman | 1 |
| full-A2 | red_A | 20 |
| full-A2 | robustez_entradax0.85 | 3 |
| full-A2 | robustez_entradax1.15 | 3 |
| full-A2 | robustez_gKdr_nSx0.9 | 3 |
| full-A2 | robustez_gKdr_nSx1.1 | 3 |
| full-A2 | robustez_gNa_nSx0.9 | 3 |
| full-A2 | robustez_gNa_nSx1.1 | 3 |
| full-B-sinJ4 | aislada_A3n | 5 |
| full-B-sinJ4 | aislada_B-3c-5977 | 20 |
| full-B-sinJ4 | aislada_N-nagel | 1 |
| full-B-sinJ4 | aislada_N-seki | 1 |
| full-B-sinJ4 | aislada_S-salman | 1 |
| full-B-sinJ4 | red_A | 20 |
| full-B-sinJ4 | robustez_dT_mVx0.9 | 3 |
| full-B-sinJ4 | robustez_dT_mVx1.1 | 3 |
| full-B-sinJ4 | robustez_entradax0.85 | 3 |
| full-B-sinJ4 | robustez_entradax1.15 | 3 |
| full-B-sinJ4 | robustez_gammax0.9 | 3 |
| full-B-sinJ4 | robustez_gammax1.1 | 3 |
| full-C | aislada_A3n | 5 |
| full-C | aislada_B-3c-5977 | 20 |
| full-C | aislada_N-nagel | 1 |
| full-C | aislada_N-seki | 1 |
| full-C | aislada_S-salman | 1 |
| full-C | red_A | 20 |
| full-C | robustez_entradax0.85 | 3 |
| full-C | robustez_entradax1.15 | 3 |
| full-C | robustez_gNa_nSx0.9 | 3 |
| full-C | robustez_gNa_nSx1.1 | 3 |
| full-C | robustez_tau_m_msx0.9 | 3 |
| full-C | robustez_tau_m_msx1.1 | 3 |
| full-v3 | aislada_A3n | 5 |
| full-v3 | aislada_B-3c-5977 | 20 |
| full-v3 | aislada_N-nagel | 1 |
| full-v3 | aislada_N-seki | 1 |
| full-v3 | aislada_S-salman | 1 |
| full-v3 | red_A | 20 |
| full-v3 | robustez_entradax0.85 | 3 |
| full-v3 | robustez_entradax1.15 | 3 |
| full-v3 | robustez_para_kax0.9 | 3 |
| full-v3 | robustez_para_kax1.1 | 3 |
| full-v3 | robustez_rm_cerca_kOhmcm2x0.9 | 3 |
| full-v3 | robustez_rm_cerca_kOhmcm2x1.1 | 3 |
| ln-generica | aislada_A3n | 5 |
| ln-generica | aislada_B-3c-5977 | 20 |
| ln-generica | aislada_N-nagel | 1 |
| ln-generica | aislada_N-seki | 1 |
| ln-generica | aislada_S-salman | 1 |
| ln-generica | red_A | 20 |
| ln-generica | robustez_entradax0.85 | 3 |
| ln-generica | robustez_entradax1.15 | 3 |

**Total: 318 corridas×semilla** (tope de la F3: 330; M3B-05).

# Anexo B. Los parámetros de cada candidato, con su origen y su uso

*Generado de `modelos/<candidato>/parametros.json`. Marcas: 🟢 medido · 🟡 leído de figura · ⚪ supuesto o calibrado. Los textos largos se cortan (…): el original completo está en el archivo.*

## full-A2

*Números del candidato A2 de la familia A (full-A2, M3B-23): full-A con un solo cambio, el supuesto del reposo. E_fuga ya no se fija con J2-V0 («3C sin sostén»), sino con el reposo libre de Salman. Todo lo demás, igual que full-A y por las mismas reglas (cuentas/calibrar_a2.jsonl).*

| Parámetro | Valor | Origen | Uso |
|---|---|---|---|
| areas_um2 | [6413.7, 17811.1, 20560.2, 14686.0] | 🟢 árbol de FlyWire de la Full 7178 (descargas/geometria/720575940609282825.swc), área escalada a la malla (neuronas_fusion.csv.gz); grupos por área acumulada: soma+neurita+tronco (0–10 %), 10–40 %, 40–75 %, 75–100 % (cu… |  |
| g_axial_nS | [94.886, 4.906, 0.942] | ⚪ calibrado a la respuesta del ÁRBOL en el soma (no a datos de la Full): cuentas/salida/reducido_6c.json, Ri = 200 Ω·cm |  |
| Rm_kohm_cm2 | 26.0 | ⚪ calibrado: forma pasiva de la 3C (J2-salto/J2-meseta, ajuste) con gSello 0 → 26 (z ≈ 0); dentro de PN (Gouwens y Wilson 2009: Rm·Cm 17–31 ms). cuentas/salida/ajuste/pasivo3c_Rm*.json |  |
| Cm_uF_cm2 | 1.0 | ⚪ de origen 🟢: Gouwens y Wilson 2009 Tabla 1 (0,8–2,6); fijado en 1 (no identificable sin la corriente real) |  |
| E_fuga_mV | -64.6 | ⚪ calibrado: la que deja el reposo estacionario ESTABLE más cerca del reposo libre de Salman (datos/3b/ajuste/salman_reposo_libre.json: −44,25 mV del archivo → −57,25 con LJP −13 supuesto; σ entre células 17 mV; ⚪ de us… |  |
| sitio_Na | soma | elección discreta: bloque del soma (variante b ≡ c del plan: soma, neurita y tronco son isopotenciales en el árbol). La variante uniforme (a) se probó y se descartó (umbral no sube, reposo inestable) |  |
| gNa_nS | 200.0 | ⚪ calibrado con J3-S, reajustado con el E_fuga de A2: mínimo \|z\| otra vez en 200 nS (cuentas/calibrar_a2.jsonl) |  |
| gKdr_nS | 150.0 | ⚪ regla física (calibración declarada): el mínimo de la rejilla que repolariza el disparo por debajo de −40 mV en ≤ 5 ms con E_fuga en su margen |  |
| E_Na_mV | 70.0 | ⚪ de origen 🟢: baño ≈ 130 mM Na⁺, interior 5–15 mM (biólogo) → +70; margen +55…+113 |  |
| E_K_mV | -98.0 | 🟢 calculado: K⁺ 3 mM fuera, ≈ 141 mM en la pipeta (Barth-Maron 2023), kT/e 25,4 → −98; coincide con −97 de Gouwens y Wilson 2009 |  |
| Na | {"variante": "DmNav22", "act_V12": -26.7, "act_k": 5.8, "inr_V12": -4… | ⚪ de origen 🟢: variante DmNav22 de Wang 2013 Tabla 1 (elegida por la regla frente a O'Dowd 1988: 1,95; cuenta como elección discreta); cinéticas de DmNav9-1 (Wang Fig. 5B/5D, prestadas; cuentas/salida/canales.json; erro… |  |
| Kdr | {"act_V12": -10.0, "act_k": 9.0, "tau_n_min": 1.0, "tau_n_amp": 4.0, … | ⚪ de origen 🟢: Shab, V½ = −10 mV (margen −14…−6): Peng y Wu 2007 Tabla 2, neuronas T4 silvestres «mostly Shab» (CORRECCIÓN del veto P7 del biólogo, firma-biologo-A-f2.md; la v1 usaba −15, de la IP de pico, que no vale);… |  |
| escala_tau_Na | 1.0 | sensibilidad de temperatura ×/÷1,4 (biólogo, Q2); 1 por defecto |  |
| escala_tau_K | 1.0 | ídem |  |
| umbral_disparo_mV | -20.0 | numérico: cruce de −20 mV en el soma para contar disparos (contrato) |  |
| rearme_mV | -35.0 | numérico |  |
| dtSub_ms | 0.0025 | numérico (no es de la célula): 0,0025 ms. El reposo de A2 está al borde de un pliegue y el esquema (Euler implícito + Rush-Larsen) es de primer orden; con 0,025 el paso a la mitad oficial daba 1,96 mV. Réplica local: 0,… |  |
| gA_nS | 0.0 |  |  |
| KA | {"act_V12": -20.3, "act_k": 9.0, "inact_V12": -72.9, "inact_k": 6.0, … | ⚪ de origen 🟢: par de Groschner 2018 (−20,3 / −72,9; τ_b 37 ms) firmado; PROBADO Y NO ENTRA (gA_nS = 0): no mejora J3-S (ΔΣz² ≈ 0 < 2,5). cuentas/salida/ka_*.jsonl |  |

**Números libres:** {"n": 11, "cuales": ["Rm_kohm_cm2 (J2, forma pasiva)", "E_fuga_mV (reposo libre de Salman, M3B-23)", "gNa_nS (J3-S)", "gKdr_nS (regla física; se cuenta)", "variante de Para DmNav22 (elección discreta con O'Dowd, M3B-06 opción c)", "sitio_Na = bloque del soma (elección discreta tomada mirando J3-S y la estabilidad en el sostén de Salman; matemático)", "Kdr act_V12 (por sensibilidad, M3B-20)", "Kdr act_k (por sensibilidad)", "Kdr tau_n (por sensibilidad)", "Cm_uF_cm2 (por sensibilidad)", "escala_tau_Na (por sensibilidad)"], "no_cuentan": ["reducido de 4 compartimentos: regla fijada antes de mirar disparos (plan-A §6)", "gA_nS = 0: la pieza no entró"], "depende_de_J4": [], "nota": "sin piezas añadidas solo por J4: la inactivación lenta es parte del canal de Wang; J4 se cumple con y sin ella (control)", "sensibles": ["gKdr_nS", "gNa_nS"], "firma_matematico": "pendiente para A2: mismas regla…

## full-B-sinJ4

| Parámetro | Valor | Origen | Uso |
|---|---|---|---|
| variante | B2s | elección discreta: zona de disparo en el SOMA (B2-s) frente al árbol (B2-d) y 1 compartimento (B1), elegida con datos de ajuste (informes/3b/familia-B.md §4) | ver LEEME.md |
| dtSub_ms | 0.025 | subpaso numérico (⚪) | ver LEEME.md |
| Cm_uF_cm2 | 1.0 | 1 µF/cm² (⚪; margen 0,8–2,6 de Gouwens y Wilson 2009, Tabla 1; sensibilidad sin efecto en el ajuste) | ver LEEME.md |
| areas_um2 | {"7178": [477.5, 76351.0], "58146": [375.3, 62866.0], "110077": [325.… | FlyWire/FAFB, área del soma y del árbol de cada Full (datos/3b/ajuste/geometria_full.json) 🟢 | Cs y Cd de cada Full (en la red, por indice_cerebro; aislada, la 7178) |
| areas_um2_media | [409.1, 67799.8] | media de las 4 Full 🟢 | ver LEEME.md |
| tau_m_ms | 87.7 | J1 (τ1, τ2, w de 16 células de Salman, «tipo no verificado») + J2 (forma de la carga de la 3C), con ρ fijo por la geometría (familia-B-cuentas/f2/pasivo.py) ⚪ calibrado | Gs = Cs/τm, Gd = Cd/τm |
| gamma | 0.187 | Gc/Gd, con la fracción rápida de la carga (J1, J2) ⚪ calibrado | Gc = γ·Gd |
| EL_mV | -46.133 | J2-V0 (reposo calculado = −45,3 mV) ⚪ de origen 🟡 | fuga de los dos compartimentos |
| VT_mV | -58 | J3-S (familia-B-cuentas/f2/umbral.js) ⚪ calibrado | θ = VT − ΔT·ln(s·(p+(1−p)h)) |
| dT_mV | 5.5 | pendiente de activación de DmNav9-1, Wang 2013 Tabla 1 ⚪ de origen 🟢 (margen 3–7,5) | ver LEEME.md |
| p_persist | 0.1 | Wang 2013 Fig. 2A (10 %) ⚪ de origen 🟢 (margen 0–14 %) | ver LEEME.md |
| dNa_mV | 0.0 | variante de Para: DmNav9-1 + O'Dowd (0); perfil plano con el ajuste (M3B-06) | ver LEEME.md |
| h_V12_mV | -40.0 | O'Dowd y Aldrich 1988 Tabla 1 ⚪ de origen 🟢 | ver LEEME.md |
| h_k_mV | 6.05 | O'Dowd y Aldrich 1988 (z = 4,2 → k 6,05) ⚪ de origen 🟢 | ver LEEME.md |
| tau_h_puntos_ms | [[-100, 0.96], [-90, 1.11], [-80, 1.4], [-70, 2.18], [-60, 3.3], [-50… | Wang 2013 DmNav9-1, Fig. 5D (−100…−60) y 5B (−50…−40) 🟡; 1 ms a −10 mV ⚪ supuesto | ver LEEME.md |
| con_lenta | true | inactivación lenta de Para (Wang 2013) | ver LEEME.md |
| s_V12_mV | -44.5 | Wang 2013 Tabla 1 DmNav9-1 ⚪ de origen 🟢 | ver LEEME.md |
| s_k_mV | 5.6 | ídem | ver LEEME.md |
| tau_s_puntos_ms | [[-120, 1160], [-10, 3580]] | Wang 2013 Tabla 2 (media ponderada 1,16 s a −120 mV) y Tabla S1 (3,58 s a −10 mV), en segundos; interpolación ⚪ | ver LEEME.md |
| factor_tau | 1.0 | 1 (sensibilidad ×/÷1,4, Q2 del biólogo) | ver LEEME.md |
| delta | 0.0 | 0: sin la pieza puesta por J4 (segundo candidato de B, M3B-13: se informa sin las piezas de J4) | s ← (1−δ)s en cada disparo |
| Vcut_mV | 0.0 | caricatura del disparo ⚪ | ver LEEME.md |
| Vpico_mV | 20.0 | caricatura ⚪ | ver LEEME.md |
| tpico_ms | 1.0 | caricatura ⚪ (sensibilidad 0,5–2 ms sin efecto) | ver LEEME.md |
| tref_ms | 2.0 | caricatura ⚪ (no sale de Seki) | ver LEEME.md |
| Vr_mV | null | null = EL ⚪ | ver LEEME.md |
| factor_gap | 0.0 | 0: sin dato de uniones eléctricas en la Full (firma del biólogo) | ver LEEME.md |
| lenta_forma | canal | «canal»: sin dato (grado D); con δ = 0 la eligen J3-3C (cota: Σz² 9,2 frente a 31,7) y J4 | ver LEEME.md |

**Números libres:** {"n": 6, "cuales": ["tau_m_ms (J1, J2)", "gamma (J1, J2)", "EL_mV (J2-V0)", "VT_mV (J3-S)", "elección: zona de disparo en el soma (B2-s), con ajuste", "elección: inactivación lenta sobre el canal entero (J3-3C, J4)"], "nota": "Igual que full-B pero sin δ (la pieza puesta solo por J4). Δ_Na, ΔT, p, τs: absorbidos por VT (ver full-B). Registro aparte."}

## full-C

| Parámetro | Valor | Origen | Uso |
|---|---|---|---|
| dtSub_ms | 0.003125 | ⚪ numérico: 0,003125 ms con el integrador acoplado (como full-C2). Paso a la mitad en local: RMS 0,18 mV, 4 = 4 disparos; \|Δz\| de ajuste ≤ 0,15 (familia-C.md §17) | integración |
| Cm_uF_cm2 | 1.0 | ⚪ 1 µF/cm² (margen del biólogo 0,8–2,6, Gouwens y Wilson 2009 Tabla 1). Con ḡ_Na en densidad fija no cambia el ajuste (sens2.jsonl) | C = área × Cm |
| A_soma_um2 | 477 | 🟢 FlyWire, esqueleto 720575940609282825 (índice 7178): radio del soma 6,16 µm → 4πr² | capacidad del soma (C_s) |
| A_arbol_um2 | 58994 | 🟢 FlyWire: superficie medida de la 7178 (59 471 µm², motor2/datos_red/neuronas_fusion.csv.gz) menos el soma | en el árbol |
| tau_m_ms | 25 | ⚪ AJUSTADO, C1 v2 (M3B-17): 25 ms. Es el control anidado gK = 0 reajustado de la rejilla de C2 (informes/3b/familia-C-analisis/c2_rejilla1.jsonl): Σz² 6,58, frente a 8,6 de C1 v1 | fuga = C/τ_m en soma y árbol (misma membrana) |
| g_c_nS | 32 | ⚪ de la geometría: suma, segmento a segmento, de Ri·l/(πr²) a lo largo del tronco de 66 µm (radios del esqueleto, media 1,62 µm, mediana 0,74 µm) con Ri = 100 Ω·cm → 31 MΩ ≈ 32 nS. Con el radio mediano uniforme salen 38… | conductancia soma–árbol (neurita) |
| E_L_mV | -61.122 | ⚪ CALIBRADO (C1 v2): -61.122 mV, la regla de C1 («−45,3 es raíz sin sostén»); esa raíz es INESTABLE (pliegue, familia-C.md §7.5); sin sostén reposa a −57,15 mV | reposo de la fuga en soma y árbol |
| gNa_nS | 400 | ⚪ AJUSTADO, C1 v2: 400 nS (0,68 nS/pF ≈ 6,8 mS/cm²; unas 14 veces el sodio medido en neuronas de embrión en cultivo, O'Dowd 1988, «500 pS/pF»: biólogo) | en el árbol |
| dVNa_mV | 0 | ⚪ AJUSTADO, C1 v2: 0 mV (la media de Wang, dentro del rango) | en el árbol |
| Na_act_V12_mV | -27.13 | 🟢 componentes, ⚪ la media: media de DmNav9-1, DmNav26 y DmNav22 sin subunidad (Wang 2013, Tabla 1). La media no es ningún canal medido (biólogo) | ⚪ de origen 🟢 componentes · en el árbol |
| Na_act_k_mV | 4.9 | 🟢 componentes, ⚪ la media: media de DmNav9-1, DmNav26 y DmNav22 sin subunidad (Wang 2013, Tabla 1). La media no es ningún canal medido (biólogo) | ⚪ de origen 🟢 componentes · en el árbol |
| Na_inact_V12_mV | -38.73 | 🟢 componentes, ⚪ la media: media de DmNav9-1, DmNav26 y DmNav22 sin subunidad (Wang 2013, Tabla 1). La media no es ningún canal medido (biólogo) | ⚪ de origen 🟢 componentes · en el árbol |
| Na_inact_k_mV | 4.57 | 🟢 componentes, ⚪ la media: media de DmNav9-1, DmNav26 y DmNav22 sin subunidad (Wang 2013, Tabla 1). La media no es ningún canal medido (biólogo) | ⚪ de origen 🟢 componentes · en el árbol |
| Na_lenta_V12_mV | -46.43 | 🟢 componentes, ⚪ la media: media de DmNav9-1, DmNav26 y DmNav22 sin subunidad (Wang 2013, Tabla 1). La media no es ningún canal medido (biólogo) | ⚪ de origen 🟢 componentes · en el árbol |
| Na_lenta_k_mV | 4.77 | 🟢 componentes, ⚪ la media: media de DmNav9-1, DmNav26 y DmNav22 sin subunidad (Wang 2013, Tabla 1). La media no es ningún canal medido (biólogo) | ⚪ de origen 🟢 componentes · en el árbol |
| p_persistente | 0 | ⚪ AJUSTADO (elección mirando J2-V0, dato de ajuste): 0, borde físico del margen del biólogo (0–14 %). Control (informes/3b/familia-C-analisis/control_p.jsonl): p ≤ 0,015 da el mismo ajuste (Σz² 8,6–9,4); p ≥ 0,06 lo rom… | en el árbol |
| E_Na_mV | 65 | ⚪ +65 mV (Na⁺ interno 5–15 mM en el árbol lejano: +55…+83, biólogo). +113 (junto a la pipeta) no aplica al árbol; 55 y 85 mueven J3 < 1σ | en el árbol |
| tau_Na_escala | 1.0 | ⚪ 1 (sin corrección de temperatura, biólogo Q2); ×/÷1,4 mueve J3-S < 1σ | en el árbol |
| w_a | 0.81 | 🟢 Wang 2013 Tabla 2 (DmNav9-1, recuperación a −120 mV). Fuera de −120 mV ⚪; 0,59/0,41 (TEH1) mueve < 1σ | ⚪ de origen 🟢 (ovocito/neurona de embrión → Full adulta) · en el árbol |
| w_b | 0.19 | 🟢 ídem | en el árbol |
| tau_lenta_rec_a_ms | 230 | 🟢 Wang 2013 Tabla 2: 0,23 s (en segundos, biólogo) | ⚪ de origen 🟢 (ovocito/neurona de embrión → Full adulta) · en el árbol |
| tau_lenta_rec_b_ms | 5100 | 🟢 ídem: 5,1 s (7,1 con TEH1: < 1σ) | en el árbol |
| tau_lenta_entrada_ms | 3580 | 🟢 Wang 2013 Tabla S1: 3,58 s a −10 mV (en segundos, biólogo). Forma de τ_s(V) sigmoide ⚪ | ⚪ de origen 🟢 (ovocito/neurona de embrión → Full adulta) · en el árbol |
| V_pico_mV | -45 | ⚪ −45 mV: solo excluye artefactos por debajo del reposo | en el árbol |
| V_espiga_mV | 20 | ⚪ +20 mV, plantilla; 0 y +40 no mueven el ajuste | en el árbol |
| w_espiga_ms | 1.0 | ⚪ 1 ms; 0,5–2 ms no mueven el ajuste. NO sale de Seki 2010 (condición del revisor) | en el árbol |
| V_r_mV | -50 | ⚪ −50 mV tras el disparo (repolarización por Kdr, grado C); −60 y −40 mueven J3 < 1σ | en el árbol |
| dVdt_disparo_mV_ms | 20 | ⚪ 20 mV/ms: despegue regenerativo (como el umbral por pendiente de los fisiólogos y del examen). 10–40 mueve J3-S < 1σ (con V_techo) | en el árbol |
| V_techo_mV | 0 | ⚪ 0 mV: un despegue lento que llega a 0 mV también es disparo | en el árbol |
| Na_soma_factor | 0 | Control de la elección «sodio solo en el árbol» (M3B-17): 0 = solo en el árbol. Con 1 (misma densidad en el soma), reajustado, Σz² 6,01 frente a 6,58: la elección NO se gana su sitio (familia-C.md §10) | soma (solo para el control) |

**Números libres:** {"n": 6, "cuales": ["tau_m_ms (J2)", "gNa_nS (J3-S, J2-V0)", "dVNa_mV (J3-S, J2-V0)", "p_persistente = 0 (J2-V0)", "E_L_mV (calibrado con J2-V0)", "g_c_nS (geometría; cuenta por sensibilidad)"], "contingentes_que_no_cuentan": "Cm (con densidad de ḡ_Na fija), E_Na 55–85, τ ×/÷1,4, pesos y τ de la inactivación lenta, plantilla (0,5–2 ms; 0/+40 mV), V_r −60…−40, dVdt 10–40: mueven J3/J4 < 1σ (informes/3b/familia-C-analisis/sensibilidad.jsonl, sens2.jsonl)", "registro": "aparte (M3B-05): registro.json lo calibra banco/m3b/examen/calibrar_registro.js; olor_Hz con calibrar_olor.js", "nota_M3B24": "6 libres (M3B-24): la elección «sodio solo en el árbol» deja de contar porque su control anidado no la distingue (familia-C.md §10)"}

## full-v3

*Candidato f2r_0_g45 (misión 3, 2B, F2-(ii) rejilla; técnico por encargo del ingeniero, informes/m3-f2-sodio.md §5, 28/11/2026): membrana A (f1s_margen), toda la zona (20–150 µm), s∞ de Wang con V½ -44.5 mV, g_Na 45 y Kdr 112.5 nS/pF (2,5·g_Na). Punto añadido entre 30 y 60 (margen de la rejilla, informes/m3-f2-sodio.md §5; M3-08).*

| Parámetro | Valor | Origen | Uso |
|---|---|---|---|
| R_objetivo_MOhm | null | no se usa (null): la R sale de la Rm por clases (≈ 80 MΩ en el soma; se mide en pasivo.R_medida_MOhm) | no se usa (null) |
| reposo_objetivo_mV | -65 | ⚪ calibrado (PLAN-2 §C, P2-31) con dato 🟢 de Salman 2026 (sin comando ≈ −67 corregido; base de los escalones −65), otro laboratorio; la Full de Barth-Maron (la de S6E y 3C) reposa a −61,8 🟡 (S13: −65 frente a −61,8 camb… | ⚪ de origen 🟢: medido en Salman (otro laboratorio, sin comando); usado como reposo de la … |
| Cm_uFcm2 | 1 | ⚪ 1 µF/cm² (conocimiento general); sensibilidad 0,77 (Gunay 🟢) | ⚪ (conocimiento general, no medido en la Full) |
| Ri_Ohm_cm | 164 | 🟢 Gouwens y Wilson 2009, medida en PN (164; 103–266), extendida a la Full ⚪ | ⚪ de origen 🟢: medida en PN (Gouwens y Wilson 2009), usada en la Full |
| gNa_nSpF | 45 | ⚪ sin dato de densidad de Para en LN; elegido en la rejilla de la Fase 2B (F2-(ii) y (iv), informes/m3-f2-sodio.md) entre 30 y 60 nS/pF | ⚪ calibrado mirando exigencias (A1, A2, R1/R2 de B-fiel) |
| gKdr_nSpF | 112.5 | ⚪ atado a 2,5·g_Na (no es un número libre), sin dato de densidad en LN | ⚪ (atado) |
| shaker_cuerpo_nSpF | 0.041 | 🟢 Peng y Wu 2007 (neuronas «gigantes» de embrión en cultivo; freno E); en la zona × 1,11 de Para (⚪ de la tabla) | ⚪ de origen 🟢: neuronas de embrión en cultivo, usado en una LN adulta |
| shal_cuerpo_nSpF | 0.0975 | ⚪ tabla (PLAN §13.9); margen 0,065–0,13 | ⚪ (tabla) |
| kcnq_nSpF | 0 | ⚪ 0: sin KCNQ (sin dato de cantidad en LN; es una ausencia de dato, no un cero medido) | ⚪ 0 por falta de dato |
| kca_A_nSpF | 0 | 0: número vetado (P2-26) | ⚪ 0 (número vetado, P2-26) |
| kca_Al_nSpF | 0 | 0: sin dato | ⚪ 0 por falta de dato |
| kvD_nSpF | 0 | 0: sin dato | ⚪ 0 por falta de dato |
| para_h | ODowd | 🟢 O'Dowd y Aldrich 1988, neuronas de embrión de mosca en cultivo (V½ −40, k 6; τ de recuperación a −70 4,6 ms); segunda medida Ping 2011 −48,3/6,1 (lecturas/fase2-canales.md l. 34) | ⚪ de origen 🟢: neuronas de embrión en cultivo (con fluoruro en la pipeta), usada en una L… |
| para_ka | 4.3 | 🟡 O'Dowd (activación −25/4,3) | ⚪ de origen 🟡 (O'Dowd, embrión) |
| para_P | 0 | ⚪ supuesto 0 (sin sodio persistente). Dato 🟢 en contra: Wang 2013 (ovocito de rana, DmNav9-1; ~/proyectos/mosca-lecturas/texto/Wang_2013.txt) l. 96, persistente ≈ 10 % del pico en ovocito; Lin 2009 0,205 en embrión. Sen… | ⚪ supuesto (0 frente a ≈ 10 % medido en ovocito) |
| para_s | Wang | 🟢 Wang 2013 (ovocito de rana, DmNav9-1; ~/proyectos/mosca-lecturas/texto/Wang_2013.txt), Tabla 1, l. 124: s∞ de la inactivación lenta de DmNav9-1 SOLA, V½ −44,5 ± 1,8 / k 5,6 (prepulsos de 60 s); sin desplazar (para_ds_… | ⚪ de origen 🟢: ovocito con prepulsos de 60 s, usada en una LN adulta junto a la h de O'Do… |
| para_tauLenta_ms | 3580 | 🟢 Wang 2013 (ovocito de rana, DmNav9-1; ~/proyectos/mosca-lecturas/texto/Wang_2013.txt), Tabla S1: τ de ENTRADA en la lenta 3,58 ± 0,81 s, DmNav9-1 SOLA (la misma preparación que la s∞ usada), medida solo a −10 mV desde… | ⚪ de origen 🟢: coherente con la s∞ (misma preparación), pero medida a −10 mV y usada a −6… |
| derivacion_soma_nS | null | no se usa (null): la membrana A (Rm por clases) sustituye a la derivación de P2-38; la misma membrana va en red, 3C y Salman, sin derivación especial (MISION §2.1 C) | no se usa (null) |
| ruido_sd_objetivo_mV | 1.71 | 🟡 D6 de la 3C 1,71 mV tal como se ve (figuras/bm3C.md); real ≈ 2,0 mV quitando el suavizado de la pluma (m3-lectura-tolerancias.md §3.4). Se ajusta la escala del ruido para esa sd en la meseta con I_ΔV desde −65 (no es … | ⚪ de origen 🟡: 1,71 mV (D6 tal como se ve) escala el ruido solo en B-ΔV, que informa (des… |
| ruido_tau_ms | 20 | ⚪ 20 ms, de la ronda 5 de la misión 1 (malla del ruido sináptico), sin recalibrar | ⚪ |
| ruido_theta_grados | 45 | ⚪ 45°, de la ronda 5 de la misión 1, sin recalibrar | ⚪ |
| dtSub_ms | 0.025 | numérico | numérico (no es biología) |
| zona | repartida | ⚪ reparto de la zona de disparo (tronco 20–66 µm y primarias 66–150 µm, uniforme por superficie), apoyado en un dato 🟢 cualitativo (Schenk y Gaudry 2022, «mostly in the primary neurites») | ⚪ apoyado en un 🟢 cualitativo (Schenk y Gaudry 2022) |
| zona_tronco_desde_um | null | null = no se usa; 40 para la variante «40–66 µm» (P2-40) ⚪ | no se usa (null) |
| para_dh_mV | 0 | V3 (P2-44): desplazamiento de h∞ (mV); 0 = apagado | no se usa (0) |
| para_kh_mV | null | V3: pendiente de h∞ (null = la de la serie) | no se usa (null) |
| para_ds_mV | 0 | 0 = sin desplazar: la V½ usada (−44,5) es la medida de Wang 2013 para Para sola; es el punto elegido de la rejilla de F2-(ii) (margen −49,5…−39,5 ⚪) | ⚪ (elección dentro de la rejilla) |
| para_ks_mV | null | V3: pendiente de s∞ (null = la de la serie). Solo se mueven las curvas de equilibrio; las τ no ⚪ | no se usa (null) |
| zona_banda_um | null | null = no se usa. Variantes de zona (P2-40, P2-49): [20, 66.5] = tronco 20–66 µm; [40, 66.5] = 40–66 µm; [60, 68] = ≈ 64 µm (fin del tronco); [90, 110] = ≈ 100 µm (primarias) ⚪; manda sobre «zona» | no se usa (null) |
| rm_cerca_kOhmcm2 | 1.0 | ⚪ calibrada con la R y la τ lenta de Salman 2026 (7 Full 🟢; ESTADO-3, Calibraciones): conductancia de reposo de la membrana cerca del soma (≤ 66 µm), hacia K / reposo. En contra: Gouwens y Wilson 2009, el soma de una PN… | ⚪ calibrado mirando C (R y τ de Salman salen por construcción) |
| rm_resto_kOhmcm2 | 50 | ⚪ 50 kΩ·cm², en el borde del margen: lo más alto que probaron Gouwens y Wilson 2009; las PN medidas tienen 8,3–20,8 🟢 (2,4 veces la más alta); sin Rm medida en ninguna LN (firma 1f1358a) | ⚪ de origen 🟢 (PN, otra célula), en el borde del margen; calibrado con la τ lenta de Salm… |
| rm_cerca_hasta_um | 66 | ⚪ geometría: fin del tronco del árbol de la 7178 (66 µm), el neurito principal sin entradas (lecturas/geometria-7178.md l. 70) | ⚪ (geometría del árbol, no una medida biofísica) |

## ln-generica

*Control ln-generica: la neurona de umbral del motor con los datos de la red de la propia célula. No tiene números propios: todos vienen de las tablas de la red (lab/motor/*.gz, motor2/datos_red/), que no se tocan.*

Origen: {"*": "tablas de la red (membrana2, adapt, propia) y regla de disparo de motor2/datos_red/opciones_al.js, por célula; ver modelo.js"}

**Números libres:** {"n": 0, "cuales": [], "nota": "control: no se ajusta nada aquí (lo que se ajustó al hacer la red es de la red, no de este torneo)"}


# Anexo C. Comparaciones emparejadas con IC

Salida de `banco/m3b/elegir.js` (anexo informativo, M3B-37): para cada par de modelos y cada bloque, la diferencia de Σz² con las mismas semillas y su intervalo de confianza del 95 % (IC) por remuestreo. Decide el primer bloque, en el orden B → A → R → S → N, cuyo IC no contiene el 0. **No es un veredicto**: el oficial es «ningún candidato cumple §2.6».


| Par (a − b) | B: dif. [IC 95 %] | A: dif. [IC 95 %] | R: dif. [IC 95 %] | S: dif. [IC 95 %] | N: dif. [IC 95 %] | Decide |
|---|---|---|---|---|---|---|
| full-A2 − full-B-sinJ4 | -31,0 [-33,4; 5,4] | 458,6 [434,3; 507,9] | 459,3 [459,3; 459,3] | 2,5 [2,5; 2,5] | 3,8 [3,8; 3,8] | full-B-sinJ4 gana en A |
| full-A2 − full-C | -69,1 [-69,1; -69,1] | 94,9 [69,8; 143,7] | 143,1 [143,1; 143,1] | 3,3 [3,3; 3,3] | -0,6 [-0,6; -0,6] | full-A2 gana en B |
| full-A2 − full-v3 | -136,1 [-140,9; -117,6] | 417,3 [390,7; 466,6] | 417,4 [417,4; 417,4] | -0,9 [-0,9; -0,9] | -1,1 [-1,1; -1,1] | full-A2 gana en B |
| full-A2 − ln-generica | -48,6 [-48,6; -48,6] | 298,9 [271,8; 349,8] | 426,9 [426,9; 426,9] | -2,8 [-2,8; -2,8] | 1,9 [1,9; 1,9] | full-A2 gana en B |
| full-B-sinJ4 − full-C | -38,1 [-74,4; -35,6] | -363,7 [-365,9; -363,7] | -316,2 [-316,2; -316,2] | 0,8 [0,8; 0,8] | -4,4 [-4,4; -4,4] | full-B-sinJ4 gana en B |
| full-B-sinJ4 − full-v3 | -105,0 [-145,7; -87,0] | -41,3 [-52,7; -37,8] | -41,9 [-41,9; -41,9] | -3,3 [-3,3; -3,3] | -4,9 [-4,9; -4,9] | full-B-sinJ4 gana en B |
| full-B-sinJ4 − ln-generica | -17,6 [-54,0; -15,1] | -159,7 [-166,7; -154,9] | -32,4 [-32,5; -32,5] | -5,2 [-5,2; -5,2] | -1,9 [-1,9; -1,9] | full-B-sinJ4 gana en B |
| full-C − full-v3 | -67,0 [-71,8; -48,5] | 322,4 [311,9; 326,2] | 274,3 [274,3; 274,3] | -4,1 [-4,1; -4,1] | -0,5 [-0,5; -0,5] | full-C gana en B |
| full-C − ln-generica | 20,5 [20,5; 20,5] | 204,0 [198,4; 208,8] | 283,7 [283,7; 283,7] | -6,0 [-6,0; -6,0] | 2,5 [2,5; 2,5] | ln-generica gana en B |
| full-v3 − ln-generica | 87,5 [69,0; 92,3] | -118,4 [-124,5; -108,0] | 9,5 [9,5; 9,5] | -1,9 [-1,9; -1,9] | 3,0 [3,0; 3,0] | ln-generica gana en B |

*Fuente: `banco/registros/m3b/eleccion_anexo_M3B37_202612042205.json` (dif. = Σz²(a) − Σz²(b), negativa si a se acerca más al dato; IC por remuestreo de las semillas; R, S y N son deterministas).*

# Anexo D. Presupuesto (corridas×semilla)

*Generado con `node banco/presupuesto.js` el 04/12/2026 23:15, contando las dos máquinas (PC de Alberto y servercasa). Topes: F1 ≤ 119 (M3B-09/11/12/13) · F2 ≤ 360 (A ≤ 180, B ≤ 60, C ≤ 60) · F3 ≤ 330 (M3B-05) · F4 ≤ 60. El montaje (andamiaje) va aparte y no gasta tope.*

- Fase 0: 0 corridas×semillas en 0 trabajos (válidas 0; perdidos 0; con error 0; sin acabar 0; semillas sin declarar en 0)
    - partes: andamiaje: 34 de 36
    - montaje (aparte, no gasta tope): 34 corridas×semillas en 28 trabajos
- Fase 1: 119 de 119 corridas×semillas en 109 trabajos (válidas 119; perdidos 0; con error 0; sin acabar 0; semillas sin declarar en 0); rechazadas por la puerta sin simular (no gastan, M3B-08): 23
    - partes: F1-calib: 5, F1: 114, C: 1, A: 1
    - montaje (aparte, no gasta tope): 35 corridas×semillas en 15 trabajos
- Fase 2: 119 de 360 corridas×semillas en 68 trabajos (válidas 113; perdidos 1; con error 2; sin acabar 3; semillas sin declarar en 5)
    - partes: A: 38 de 180, B: 32 de 60, C: 58 de 60
    - montaje (aparte, no gasta tope): 9 corridas×semillas en 9 trabajos
- Fase 3: 318 de 330 corridas×semillas en 318 trabajos (válidas 318; perdidos 0; con error 0; sin acabar 0; semillas sin declarar en 0); rechazadas por la puerta sin simular (no gastan, M3B-08): 32
    - partes: F3-1: 252, F3-2: 66
    - partes: otras: 923, F2-ii: 68, F2: 98, F2-iv: 32, F3: 258, F4: 56
    - montaje (aparte, no gasta tope): 43 corridas×semillas en 43 trabajos


# Anexo E. Informes y commits que respaldan cada decisión

*Generado de `informes/3b/DECISIONES-3B.md`: cada decisión con su fecha, su título y el primer commit que la escribió. Después, los informes de `informes/3b/` con su último commit.*

| Decisión | Fecha | Qué | Commit |
|---|---|---|---|
| M3B-01 | 2026-12-04 00:25 | Arranque de la misión 3 bis con equipo nuevo; Fase 0 en dos tandas (DIRECTOR-SESION §3). Agentes nuevos; ids en .sync/ids-sesion.txt. | f5f5d57 |
| M3B-02 | 2026-12-04 00:25 | Sobre sellado de los datos de comprobación. | c447ac2 |
| M3B-03 | 2026-12-04 00:44 | Fuga de cifras S en el historial de git | 0ea624c |
| M3B-04 | 2026-12-04 02:56 | Bloqueos del revisor sobre 0.2 y 0.3/0.4 | f6da8d3 |
| M3B-05 | 2026-12-04 03:06 | Dos decisiones del examen que me pide el matemático | 707fdb3 |
| M3B-06 | 2026-12-04 03:10 | Veto del biólogo aceptado | 77f2f9b |
| M3B-07 | 2026-12-04 05:24 | Fase 1 con R a 1 semilla por variante | 2ba733b |
| M3B-08 | 2026-12-04 05:40 | Corridas rechazadas por la puerta antes de simular no gastan tope. | 416a5c6 |
| M3B-09 | 2026-12-04 05:54 | Fallo en el examen congelado: la red corría sin olor | 44de4a6 |
| M3B-10 | 2026-12-04 06:06 | El listón de F1 se guarda sellado. | f17b936 |
| M3B-11 | 2026-12-04 06:10 | Listón F1: el examen distingue (v3 falla R9 y A2-grad, trazas comprobadas), pero se arregla antes de construir | c8dae25 |
| M3B-12 | 2026-12-04 06:39 | Fase 1 cerrada con OK del revisor: el examen distingue | 225d3dc |
| M3B-13 | 2026-12-04 10:22 | Salman y la línea Gal4 (Dacks): se adopta la propuesta del revisor | d18745d |
| M3B-14 | 2026-12-04 10:39 | Veto del biólogo aceptado (número, no pieza): | 973d23c |
| M3B-15 | 2026-12-04 10:52 | Familia C: se autoriza una variante C2 | 2f95eb3 |
| M3B-16 | 2026-12-04 11:01 | Familia C: se autoriza una C3 | 1f2117e |
| M3B-17 | 2026-12-04 11:01 | Recuentos de la Fase 2 | 8ef1a66 |
| M3B-18 | 2026-12-04 11:03 | Sensibilidad de las constantes de tiempo del potasio a ×/÷ 2 en las tres familias | 553f167 |
| M3B-19 | 2026-12-04 11:07 | J6 cuenta en la Σz² de ajuste de todos los candidatos | 4e5902d |
| M3B-20 | 2026-12-04 11:09 | full-A = 11 libres (6 + 5 por sensibilidad: Kdr V½/k/τ_n, Cm, τ_Na) > 8 → va al torneo como «calibración, no validación» | 57e1d3e |
| M3B-21 | 2026-12-04 11:15 | Listón de F1 cerrado sin repetir B | 2fbe814 |
| M3B-22 | 2026-12-04 11:16 | A3n exigirá «sueltos ocasionales» de verdad | aba52fb |
| M3B-23 | 2026-12-04 11:20 | Se autoriza A2 | 764ad6d |
| M3B-24 | 2026-12-04 11:21 | Rehace M3B-17 con las z oficiales del guion del técnico | 0c6c85f |
| M3B-25 | 2026-12-04 11:22 | Candidato de la familia B: full-B-sinJ4 | 6a29bcb |
| M3B-26 | 2026-12-04 11:27 | El 0 Hz en la red no es del banco | 6764b67 |
| M3B-27 | 2026-12-04 15:41 | Candidato de la familia C: solo C1 v2 (full-C, 6 libres). | 6593e11 |
| M3B-28 | 2026-12-04 15:44 | La escala de corriente de Salman (β del Axopatch, U4) no afecta al examen | 562d583 |
| M3B-29 | 2026-12-04 16:23 | Candidato de la familia A: A2 solo | cb50a01 |
| M3B-30 | 2026-12-04 16:25 | Fallo del banco en calibrar_registro.js | 840f9a4 |
| M3B-31 | 2026-12-04 16:27 | Las 15 recalibraciones de registro forzadas por el arreglo del banco (M3B-30) se cuentan como montaje | 04cf51f |
| M3B-32 | 2026-12-04 17:07 | Arreglo de la calibración del ruido, opción (a) | a6c0e37 |
| M3B-33 | 2026-12-04 20:57 | Petición de Alberto: full-A2 congelado hasta que decida si entra con 11 números libres | 58e7f11 |
| M3B-34 | 2026-12-04 21:13 | Orden de la Fase 3, parte 1, firmada | 3cbaa2d |
| M3B-35 | 2026-12-04 21:41 | Decisión de Alberto: opción (c) para full-A2 | 1f85b02 |
| M3B-36 | 2026-12-04 21:47 | Examen r13 a mitad de la F3 | 06c14f7 |
| M3B-37 | 2026-12-04 23:03 | Recuento de B y C con el procedimiento de A (M3B-35.3): los dos pasan de 8 | 29eb469 |
| M3B-38 | 2026-12-04 23:08 | Veredicto de la Fase 3, tal cual | 14a2dc7 |

## Informes de la misión

| Informe | Último commit |
|---|---|
| `informes/3b/DECISIONES-3B.md` | 14a2dc7 04/12 23:08 |
| `informes/3b/ESTADO-3B.md` | 8e420db 04/12 21:42 |
| `informes/3b/INDICE.md` | 96608c4 04/12 23:14 |
| `informes/3b/LEEME.md` | 4bd6eb2 04/12 00:23 |
| `informes/3b/andamiaje.md` | 38d5b4a 04/12 05:21 |
| `informes/3b/datos-que-faltan.md` | 3629e33 04/12 15:44 |
| `informes/3b/familia-A.md` | 4fe070b 04/12 16:26 |
| `informes/3b/familia-B.md` | 3d24a90 04/12 17:05 |
| `informes/3b/familia-C.md` | f8ba6ae 04/12 15:43 |
| `informes/3b/fase-0.md` | 8bb9e9b 04/12 05:22 |
| `informes/3b/fase-1.md` | e568013 04/12 10:18 |
| `informes/3b/fase-2.md` | dbfcdd4 04/12 21:14 |
| `informes/3b/fase-3.md` | 14a2dc7 04/12 23:08 |
| `informes/3b/fase-4.md` | 42c630e 04/12 23:10 |
| `informes/3b/firma-biologo-A-f2.md` | 031821c 04/12 11:29 |
| `informes/3b/firma-biologo-A.md` | ad393c1 04/12 03:09 |
| `informes/3b/firma-biologo-B-f2.md` | 656aaab 04/12 11:03 |
| `informes/3b/firma-biologo-B.md` | ad393c1 04/12 03:09 |
| `informes/3b/firma-biologo-C-f2.md` | bde83f3 04/12 11:02 |
| `informes/3b/firma-biologo-C.md` | ad393c1 04/12 03:09 |
| `informes/3b/firma-matematico-A.md` | 04279d2 04/12 11:00 |
| `informes/3b/informe-A2-numeros-libres.md` | 626ad7a 04/12 20:59 |
| `informes/3b/liston-f1.md` | f6b9935 04/12 11:19 |
| `informes/3b/mecanismos.md` | e15958b 04/12 00:36 |
| `informes/3b/plan-A.md` | 9c28086 04/12 03:19 |
| `informes/3b/plan-B.md` | 6d8dfd7 04/12 03:18 |
| `informes/3b/plan-C.md` | cfdd6c5 04/12 03:15 |
| `informes/3b/pliegues.md` | 1146d40 04/12 15:44 |
| `informes/3b/propuesta-salman-gal4.md` | c8d002c 04/12 10:20 |
| `informes/3b/pruebas-baratas-biologia.md` | a82f17e 04/12 10:20 |
| `informes/3b/pruebas-baratas.md` | 1146d40 04/12 15:44 |
| `informes/3b/recuentos-f2-A.md` | 13e926a 04/12 21:12 |
| `informes/3b/recuentos-f2-B.md` | a68eb7c 04/12 23:03 |
| `informes/3b/recuentos-f2-C.md` | a68eb7c 04/12 23:03 |
| `informes/3b/recuentos-f2.md` | 947f7ba 04/12 11:08 |
| `informes/3b/resultado-f3.md` | b0f0b0a 04/12 23:08 |
| `informes/3b/revision-candidato-A.md` | 1a8e7f5 04/12 21:13 |
| `informes/3b/revision-candidato-B.md` | 49854d0 04/12 23:04 |
| `informes/3b/revision-candidato-C.md` | b9520f5 04/12 15:43 |
| `informes/3b/revision-datos-f0.md` | ae6210d 04/12 02:55 |
| `informes/3b/revision-examen.md` | dbf6aa3 04/12 21:47 |
| `informes/3b/revision-f1.md` | 5160103 04/12 11:16 |
| `informes/3b/revision-f3.md` | 5e3b1da 04/12 23:07 |
| `informes/3b/revision-plan-A.md` | 2a23106 04/12 03:23 |
| `informes/3b/revision-plan-B.md` | a795baa 04/12 03:21 |
| `informes/3b/revision-plan-C.md` | a795baa 04/12 03:21 |
| `informes/3b/revision-salman-gal4.md` | 033cc70 04/12 10:22 |
| `informes/3b/salman-escala.md` | 1146d40 04/12 15:44 |


# Anexo F. Las ecuaciones de cada modelo

*Copiado del `LEEME.md` de cada candidato (`modelos/<candidato>/LEEME.md`): ecuaciones y sentido físico de cada término.*

## full-A2

### full-A2 — la Full biofísica, con el reposo libre de Salman (familia A, segundo candidato, M3B-23)

**Única diferencia con full-A:** E_fuga = −64,6 mV, fijada con el reposo libre de Salman (−57,25 mV con LJP −13; σ 17 mV), en vez de con «la 3C no llevaba sostén». El reposo propio es −58,9 mV, estable por poco (al borde de un pliegue). En la 3C, el guion del banco calibra un sostén (Ibias) para llegar a −45,3 mV. Motivo: full-A está bloqueada por despolarización desde −45,3 y da J6 = 0 (informes/3b/familia-A.md §11–§12).

---


*Modelador A, Fase 2. Plan: `informes/3b/plan-A.md`. Informe: `informes/3b/familia-A.md`. Números, origen y uso: `parametros.json`. Cuentas que los fijan (todas ligeras, con `nice`, reproducibles): `cuentas/`.*

**Siglas.** Na = sodio; K = potasio; Kdr = potasio retardado; KA = potasio tipo A; LJP = potencial de unión; SIZ = zona donde nace el disparo.

#### Hipótesis que encarna
La Full es **una sola membrana sana**, la misma en la 3C, en Salman y en la red, con **canales de mosca medidos en otras preparaciones**, puestos en sitios concretos de **su árbol real**. Lo que cambia entre registros es el registro (sello, sostén, electrodo, LJP: `registro.json`, calibrado por el guion fijo del banco), no la célula.

#### Geometría: 4 compartimentos sacados del árbol de FlyWire
| Compartimento | Qué es en la célula | Área (µm²) |
|---|---|---|
| 0 | soma + neurita primaria + tronco hasta la entrada al neuropilo (en el árbol, isopotenciales: atenuación 1,000) | 6 414 |
| 1 | árbol proximal (10–40 % del área) | 17 811 |
| 2 | árbol medio (40–75 %) | 20 560 |
| 3 | árbol distal (75–100 %) | 14 686 |

Los acoplamientos (94,9 · 4,91 · 0,94 nS) se ajustaron a la respuesta del **árbol completo** en el soma (sin datos de la Full). Igualan R (±1 %), la τ de 1 exponencial (±3,5 %) y τ2 (≤ 9 %). **No** igualan la componente rápida de igualación (τ1) ni la atenuación hasta lo más distal (−10…−30 %): lo que entra por las ramas finas llega al soma algo más atenuado que en el árbol.

#### Términos (cada uno, qué es en la célula)
| Término | Qué es | Dato |
|---|---|---|
| C·dV/dt | bicapa de la membrana, Cm = 1 µF/cm² | Gouwens y Wilson 2009 (PN; ⚪ de origen 🟢) |
| gL·(E_fuga − V) | canales abiertos en reposo (mezcla de K⁺ y Na⁺ de fuga), Rm = 26 kΩ·cm² | Rm por la forma de la 3C (J2); E_fuga por J2-V0 (supuesto: la 3C sin sostén) |
| gax·(V_j − V_i) | corriente por el citoplasma entre trozos del árbol | árbol de FlyWire, Ri = 200 Ω·cm |
| g_Na·m³·((1−p)h + p)·s·(E_Na − V) | canal de sodio Para (variante DmNav22), en el bloque del soma; p = 10 % que no se inactiva; s = inactivación lenta (segundos) | Wang 2013 (ovocito), O'Dowd 1988 (cultivo); ⚪ de origen 🟢 |
| g_K·n⁴·(E_K − V) | potasio retardado tipo Shab, en el bloque del soma | Peng y Wu 2007 (cultivo); ⚪ de origen 🟢 |
| g_A·a³·b·(E_K − V) | potasio A (Shal) — **probado y no entra** (g_A = 0): no mejora ningún dato de ajuste | Groschner 2018 |
| gSello·(ESello − V), Iel | electrodo: sello y corriente inyectada, en el bloque del soma | registro (banco) |
| entradas sinápticas, ruido, unión eléctrica | sinapsis de la red (excitadoras e inhibidoras), repartidas en los 3 compartimentos de árbol según su área: las sinapsis de la Full están en el neuropilo | Barth-Maron 2023 (F2–F3 de mecanismos.md); unión eléctrica de la Full sin dato (I_gap la da la red) |

**Disparo:** el voltaje del bloque del soma cruza −20 mV hacia arriba. **Arranque:** `crearPoblacion` y `reposo()` ponen la célula en su estado estacionario calculado (todas las compuertas, también la inactivación lenta), sin simular (M3B-11).

#### Lo que este modelo dice de la Full (y lo que no cumple)
- Reposo estable a −45,3 mV con la 3C sin sostén (autovalores). Con el sostén de Salman, estable si el LJP es −13 mV e inestable si es 0 (lo elige el guion del banco con J3-S; aquí es una observación).
- **J3-S queda en z ≈ −2,9 (sin decidir):** el umbral visto desde el soma sale unos 14 mV por debajo del dato, con cualquiera de las 9 variantes de Wang, con Na uniforme y con potasio A.
- J4: con los empujes del examen sale ≈ 0 (+0,03 mV/disparo; z −1,88, cumple solo por su σ ancha). Con empujes genéricos, +0,91, pero un ±10 % en g_Na, g_Kdr o Rm lo lleva a ≈ 0: no hay freno por disparo estable.
- La corriente que pide la meseta de la 3C (≈ 1,8 nA) es enorme: el pie del Kdr (k = 9, sin dato) está abierto a −24 mV. Solo informa.

#### Números libres (5)
Rm, E_fuga, g_Na, g_Kdr y la variante de Para (elección discreta). Detalle en `parametros.json → numeros_libres`. Sensibles para el bloque R: g_Kdr y g_Na.

#### Coste
4 compartimentos, 5 compuertas por compartimento, subpaso de 0,025 ms: 0,10 s de cálculo por célula y segundo simulado, 0,21 MB por célula (prueba de coste del banco, servercasa).


## full-B-sinJ4

### full-B-sinJ4 — segundo candidato de la familia B: B2-s SIN el freno por disparo (δ = 0)

*Modelador B, 04/12/2026. Mismo modelo, ecuaciones y números que `modelos/full-B` (ver su `LEEME.md`), con una sola diferencia: **δ = 0**, es decir,
sin la pieza que se puso solo para dar J4 (la subida del umbral con cada disparo en una célula de Salman, «tipo no verificado», M3B-13).*

**Por qué existe:** en la red, `full-B` se queda en J6 ≈ 51 Hz (z −2,0) porque la entrada de la copia de la red se satura y δ frena la ráfaga;
sin δ el techo sube (cuenta en `informes/3b/familia-B.md` §8). Este candidato pone a prueba esa tensión entre J4 (Salman) y J6 (la Full in vivo).

**Ajuste sin δ** (solo datos de ajuste; `informes/3b/familia-B-cuentas/f2/salida/umbral_sinJ4_canal.json`): J3-S z 0,01; J4 −1,92; J2-salto −2,00;
cota J3-3C −1,23 (primer disparo tónico en equilibrio con el soma a −22 mV); Σz² 9,2. VT = −58 mV y EL = −46,13 mV, como `full-B`.
La inactivación lenta sobre el canal entero se mantiene: sin ella la cota J3-3C falla (z −4,9).

**Números libres de la neurona: 6** (τm, γ, EL, VT + zona de disparo en el soma + forma de la inactivación lenta). Ninguna pieza depende solo de J4.

**Integración (v3, 04/12):** Runge-Kutta 4 sobre (Vs, Vd, h, s) en subpasos de 0,025 ms; el subpaso se parte en el instante del disparo
(interpolado) y en el final exacto del pico y del refractario. Cambiado porque con Euler exponencial el paso a la mitad fallaba (desfase mediano
1,21 ms; `numericas_full-B-sinJ4_…-f7511b.json`). El ajuste no cambia (Σz² 9,20 frente a 9,19). Coste ≈ 0,022 s por célula y segundo simulado.

**Dinámica (P4 rehecho, 04/12; `informes/3b/familia-B.md` §12):** **no es fásica** (lo que dice `modelos/full-B/LEEME.md` sobre la dinámica es de
la versión con δ). Con corriente constante en el soma: callada hasta ≈ 25 pA (soma ≈ −28 mV); entre 30 y 35 pA, **biestable** (callada
despolarizada, con el soma a −24…−20 mV y el sodio inactivado, o en tónico a 8–66 Hz, según de dónde venga); desde 40 pA, solo tónica
(97 Hz con 40 pA; 167 con 60; 269 con 120). En el árbol, tónica desde 150–200 pA.


## full-C

### full-C — familia C: «árbol de sodio con soma satélite» (modelador C, Fase 2, 04/12/2026)

**Hipótesis que encarna.** La Full dispara en su árbol, que llena el lóbulo y se comporta casi como un solo punto eléctrico. El soma, donde va el electrodo, es un satélite pasivo colgado de una neurita. El umbral no es un número del modelo: sale de cuánto sodio Para queda libre de inactivación (rápida y lenta), con las curvas medidas del canal. Plan: `informes/3b/plan-C.md` (v2). Construcción y resultados: `informes/3b/familia-C.md`.

#### Ecuaciones
```
Soma:  C_s·dV_s/dt = −(C_s/τ_m)(V_s−E_L) − g_c(V_s−V_d) + I_el + gSello(ESello−V_s)
Árbol: C_d·dV_d/dt = −(C_d/τ_m)(V_d−E_L) − g_c(V_d−V_s) + ḡ_Na·m∞(V_d)·[(1−p)·h·s + p]·(E_Na−V_d) + I_sin + ruido
       dh/dt = (h∞−h)/τ_h(V_d);  s = w_a·s_a + w_b·s_b;  ds_x/dt = (s∞−s_x)/τ_x(V_d)
Disparo: dV_d/dt ≥ 20 mV/ms (o V_d ≥ 0 mV) → cuenta 1; plantilla de 1 ms a +20 mV en el árbol (el soma la ve por g_c);
         h y s evolucionan con su cinética durante la plantilla; después V_d = V_r.
```

#### Cada término, con su sentido físico

| Término | Qué es en la célula | Dato |
|---|---|---|
| C_s | soma (radio 6,16 µm) | FlyWire 🟢 × Cm 1 µF/cm² ⚪ |
| C_d | todo el árbol (59 000 µm²) | FlyWire 🟢 × Cm ⚪ |
| C/τ_m | fuga pasiva de la membrana, la misma en soma y árbol | τ_m = 20 ms, ajustado (J2) |
| g_c | la neurita que une soma y árbol (66 µm, radio ≈ 0,74 µm) | geometría + Ri = 100 Ω·cm ⚪ → 32 nS |
| E_L | reposo de la fuga | calibrado: reposo sin sostén a −45,3 mV (J2-V0) |
| gSello, ESello, I_el | el electrodo y su sello, **en el soma** | registro (calibrar_registro.js) |
| m∞ | activación de Para, instantánea | Wang 2013 Tabla 1 (media de 3 variantes) + ΔV_Na |
| h, τ_h | inactivación rápida de Para | Wang Tabla 1 y Fig. 5B/5D; O'Dowd 1988; τ_h interpolado en la tabla medida |
| s_a, s_b | inactivación lenta (segundos): la memoria de la célula | Wang Tablas 1, 2 y S1 |
| ΔV_Na | desplazamiento común de las curvas de Para (variante, subunidad, preparación) | ajustado: +2,5 mV, dentro del rango de Wang |
| ḡ_Na | cantidad de sodio en el árbol | ajustado: 500 nS (0,85 nS/pF) |
| p | sodio que no se inactiva | ajustado a 0 (J2-V0; O'Dowd 1988) |
| plantilla, V_r | el pico del disparo y la repolarización por potasio (Kdr, sin modelo explícito) | ⚪, sin efecto en el ajuste dentro de su margen |
| I_sin, ruido | entradas de la red y ruido del banco, **en el árbol** | anatomía (Barth-Maron 2023) |
| I_gap | unión eléctrica | **peso 0**: sin dato en la Full (biólogo) |

#### Arranque
En su primer paso, y tras `reposo()`, la célula se coloca en su **estado estacionario** con las entradas constantes de ese paso: la raíz estable más baja de la corriente total, con h = h∞ y s = s∞. Así arranca sin transitorio (M3B-11).

#### Números libres
Son 7: τ_m, ḡ_Na, ΔV_Na, p, E_L, g_c y la elección «sodio solo en el árbol». El detalle está en `parametros.json`. El registro va aparte (M3B-05). Ninguna pieza depende de J4.


## full-v3

### full-v3 — CONTROL congelado (la Full de la misión 3)

**Qué es:** la Full v3 tal como se entregó en la misión 3 (`entrega/full-v3/`), envuelta en el contrato de la misión 3 bis
(`modelos/CONTRATO.md`) para que compita en las mismas condiciones que los candidatos A, B y C (MISION §0.4 y §3, Fase 1).
No es un candidato: es el listón. **No se cambia ningún número** (roles/tecnico.md).

**Qué hipótesis encarna y el sentido físico de cada término:** no lo escribe el técnico (empezamos de cero, MISION §1: los números
de la v3 no son datos). Su código está aquí entero (`nucleo/`); lo que haga falta explicar lo hará el equipo con el examen nuevo (Fase 1).

#### Archivos
| Archivo | Qué | Origen |
|---|---|---|
| `full.js`, `parametros.json`, `nucleo/` | código y números de la v3 | copia byte a byte de `entrega/full-v3/` (sha256 en `nucleo/ORIGEN.sha256`; `parametros.json` igual que el de la entrega) |
| `modelo.js` | envoltorio del contrato | técnico, 04/12/2026 |
| `numeros_libres.json` | recuento de números libres | pendiente: lo cuenta el matemático (Fase 1) |

#### Cómo traduce el contrato (y sus límites, declarados)
- **Red:** el mismo paso que el gancho de siempre (`nucleo/nucleo_v6/full.js`): igualdad bit a bit en `banco/m3b/pruebas/igualdad_v3.js`.
- **Conductancia del registro** (`gSello`, `ESello`): corriente gS·(ES − V) con el voltaje al empezar el paso, sumada al electrodo
  (explícita; la v3 no tenía sello). Es una elección del envoltorio, igual para cualquier valor del sello.
- **Ruido del banco:** con `conRuido` se construye con la variante de ruido de la propia v3 (`v6_ruido`) y recibe `ge`, `gi` del banco;
  usa sus propios potenciales de inversión del ruido, no los `Ee`/`Ei` del banco (limitación del control congelado).
- **`registro`** ('3c' | 'salman'): la v3 cambiaba su EK en la 3C (variante `EK_3C` de su tabla); se respeta tal cual.
- `dtSub`: el de su `parametros.json` (o 0,025 ms) salvo que el banco lo imponga (prueba numérica de paso a la mitad).


## ln-generica

### ln-generica — CONTROL: la LN genérica del motor

**Qué es:** la neurona de umbral que la copia del motor (`motor2/flybrain-real.js`) usa para todas las LN de la red, con los datos de
la propia célula (membrana de dos partes, adaptación, corriente propia y regla de disparo de la red). Es el segundo control del torneo
(MISION §0.4). No tiene números propios y no se cambia nada.

**Hipótesis que encarna:** que la Full sea una LN cualquiera de la red. El sentido físico de cada término es el del motor (comentarios de
`motor2/flybrain-real.js`); el técnico no lo resume aquí (empezamos de cero, MISION §1).

#### Cómo cumple el contrato
- **En la red:** `banco/m3b/red.js` no instala el gancho: las Full se quedan con la neurona del motor tal cual (`nativoRed: true`).
- **Aislada:** un motor de UNA neurona (la fila de la célula; por defecto la 7178, lLN2F_b) sin conectoma, con las mismas opciones por
  neurona que en la red. El electrodo, el sello y el ruido del banco entran como corriente al empezar cada paso del motor
  (I = Iel + gS·(ES − V) + ge·(Ee − V) + gi·(Ei − V); explícito). Aislada no admite entradas sinápticas (en la red las pone el motor).
- El paso es el del motor (dt del banco); no tiene subpasos.
- **No funciona sola si se copia a otro sitio:** usa el motor (`motor2/`) y las tablas de la red (`lab/motor/*.gz`, solo lectura).



# Bibliografía

**Datos de la Full**
- Barth-Maron A, D'Alessandro I, Wilson RI (2023). Interactions between specialized gain control mechanisms in olfactory processing. *Current Biology* 33: 5109–5120. doi:10.1016/j.cub.2023.10.041. Figuras 2D, 3C y S6E (suplemento).
- Salman F, Jonaitis J, Ralston JD, Cook OM, Bennett MM, Sizemore TR, Guarniere CJ, Ramachandra KL, Coates KE, Fox JL, Dacks AM (2026). Connectivity of serotonin neurons reveals a constrained inhibitory subnetwork within the olfactory system. *Journal of Neurophysiology*. doi:10.1152/jn.00571.2025 (PMC13361993). Datos: OSF doi:10.17605/OSF.IO/PFBEA.

**Canales y membrana de la mosca**
- Wang L, Nomura Y, Du Y, Dong K (2013). Differential effects of TipE and a TipE-homologous protein on modulation of gating properties of sodium channels from *Drosophila melanogaster*. *PLoS ONE* 8(7): e67551. doi:10.1371/journal.pone.0067551.
- O'Dowd DK, Aldrich RW (1988). Voltage-clamp analysis of sodium channels in wild-type and mutant *Drosophila* neurons. *Journal of Neuroscience* 8(10): 3633–3643.
- Peng I-F, Wu C-F (2007). Differential contributions of Shaker and Shab K⁺ currents to neuronal firing patterns in *Drosophila*. *Journal of Neurophysiology* 97: 780–794. doi:10.1152/jn.01012.2006.
- Ryglewski S, Duch C (2009). Shaker and Shal mediate transient calcium-independent potassium current in a *Drosophila* flight motoneuron. *Journal of Neurophysiology* 102: 3673–3688. doi:10.1152/jn.00693.2009.
- Groschner LN, Chan Wah Hak L, Bogacz R, DasGupta S, Miesenböck G (2018). Dendritic integration of sensory evidence in perceptual decision-making. *Cell* 173: 894–905. doi:10.1016/j.cell.2018.03.075.
- Gouwens NW, Wilson RI (2009). Signal propagation in *Drosophila* central neurons. *Journal of Neuroscience* 29(19): 6239–6249.
- Iniguez J, Schutte SS, O'Dowd DK (2013). Cav3-type α1T calcium channels mediate transient calcium currents that regulate repetitive firing in *Drosophila* antennal lobe PNs. *Journal of Neurophysiology* 110: 1490–1496.
- Pulver SR, Griffith LC (2010). Spike integration and cellular memory in a rhythmic network from Na⁺/K⁺ pump current dynamics. *Nature Neuroscience* 13(1): 53–59. doi:10.1038/nn.2444.
- Zhao M-L, Wu C-F (1997). Alterations in frequency coding and activity dependence of excitability in cultured neurons of *Drosophila* memory mutants. *Journal of Neuroscience* 17(6): 2187–2199.

**Otras LN y el lóbulo antenal**
- Nagel KI, Wilson RI (2016). Mechanisms underlying population response dynamics in inhibitory interneurons of the *Drosophila* antennal lobe. *Journal of Neuroscience* 36(15): 4325–4338. doi:10.1523/JNEUROSCI.3887-15.2016.
- Seki Y, Rybak J, Wicher D, Sachse S, Hansson BS (2010). Physiological and morphological characterization of local interneurons in the *Drosophila* antennal lobe. *Journal of Neurophysiology* 104: 1007–1019.
- Wilson RI, Laurent G (2005). Role of GABAergic inhibition in shaping odor-evoked spatiotemporal patterns in the *Drosophila* antennal lobe. *Journal of Neuroscience* 25(40): 9069–9079. doi:10.1523/JNEUROSCI.2070-05.2005.
- Yaksi E, Wilson RI (2010). Electrical coupling between olfactory glomeruli. *Neuron* 67: 1034–1047. doi:10.1016/j.neuron.2010.08.041.
- Huang J, Zhang W, Qiao W, Hu A, Wang Z (2010). Functional connectivity and selective odor responses of excitatory local interneurons in *Drosophila* antennal lobe. *Neuron* 67: 1021–1033. doi:10.1016/j.neuron.2010.08.025.
- Hallem EA, Carlson JR (2006). Coding of odors by a receptor repertoire. *Cell* 125: 143–160. doi:10.1016/j.cell.2006.01.050.
- Schlegel P, Bates AS, Stürner T, Jagannathan SR, Drummond N, Hsu J, Serratosa Capdevila L, Javier A, Marin EC, Barth-Maron A, Tamimi IFM, Li F, Rubin GM, Plaza SM, Costa M, Jefferis GSXE (2021). Information flow, cell types and stereotypy in a full olfactory connectome. *eLife* 10: e66018. doi:10.7554/eLife.66018.
- Bates AS, Schlegel P, Roberts RJV, Drummond N, Tamimi IFM, Turnbull R, Zhao X, Marin EC, Popovici PD, Dhawan S, Jamasb A, Javier A, Serratosa Capdevila L, Li F, Rubin GM, Waddell S, Bock DD, Costa M, Jefferis GSXE (2020). Complete connectomic reconstruction of olfactory projection neurons in the fly brain. *Current Biology* 30: 3183–3199. (Mallas de glomérulos; datos que faltan n.º 12.)

**Datos del conectoma usados por la red** (FlyWire/FAFB, versión 783): las tablas de neuronas y clasificación de `motor2/datos_red/` y los esqueletos de las Full de `descargas/geometria/`. Las citas formales de FlyWire se completan al cerrar, con la versión exacta que use la entrega.

- Gentet LJ, Stuart GJ, Clements JD (2000). Direct measurement of specific membrane capacitance in neurons. *Biophysical Journal* 79: 314–320. https://pmc.ncbi.nlm.nih.gov/articles/PMC1300935 (citada por el juez biofísico externo, que la comprobó en la fuente; no comprobada en PDF por el documentalista).
- Ravenscroft TA et al. (2020). *Drosophila* voltage-gated sodium channels are only expressed in active neurons and are localized to distal axonal initial segment-like domains. *Journal of Neuroscience* 40: 7999–8024. https://pmc.ncbi.nlm.nih.gov/articles/PMC7574647 (ídem).
- Juez externo biofísico (04/12/2026), `revision-externa-3b-A2/02-juez-biofisico.md` (commit 93756c7); juez externo matemático, `revision-externa-3b-A2/01-juez-matematico.md` (ídem).

*Nota del documentalista:* cada referencia está comprobada en su PDF o texto de `~/proyectos/mosca-lecturas/` (título, revista, páginas y doi de la primera página o de los metadatos), salvo Gouwens y Wilson 2009 (texto de PMC) y Bates et al. 2020 (página de PMC, PMC7443706), que se confirman al cerrar.
