# 07 · Juez teórico (sistemas dinámicos) · Tercera revisión externa, misión 3 (Full v3)

*04/12/2026. Juez nuevo. Solo lectura: no he simulado la Full ni la red. Los cálculos pequeños (< 3 s de CPU) están en `revision-externa-3/07-juez-teorico-calculos.py` y su salida en `07-juez-teorico-calculos.salida.txt`. Lo marcado **«Mi juicio»** es opinión razonada; lo demás sale de los archivos que cito o de cuentas que se pueden repetir.*

---

## Resumen en 10 líneas

1. La Full real se porta como un sistema **excitable con «umbral que acompaña al voltaje»**: en reposo calla, a una subida rápida (el olor) responde con una ráfaga graduada, y con una corriente constante **no dispara en serie**: se queda en una meseta estable y solo dispara cuando el ruido la empuja (3C: 8 disparos sueltos en 6 s; Salman: 5 de 7 células no disparan ni con +350 pA).
2. En el lenguaje de las bifurcaciones, eso está cerca de la **«clase 3» de Hodgkin** (neurona que no dispara en serie con corriente constante), o en el borde estable del **bloqueo por despolarización**, con disparos puestos por el ruido. No hace falta biestabilidad ni ráfagas propias.
3. La v3 es otra cosa: un **integrador** (dispara en serie si la corriente basta) con una **banda inestable** entre ≈ −47 y −30 mV. Lo calculo: con las curvas de sodio de la v3, el hueco entre el umbral y el voltaje es de +15 mV en reposo, **negativo (−0,7 a −2,1 mV) entre −46 y −30 mV** y, por encima, el sodio disponible cae al 0,1 %. De ahí salen a la vez R1 (dispara antes del escalón), «dispara de más» (3C y Salman) y disparos bajos.
4. No es mala suerte con los números: la forma de esa curva la fijan las curvas prestadas del ovocito y del embrión. g_Na solo sube o baja la curva entera. Por eso ninguna rejilla podía tener a la vez respuesta al olor desde −65 mV y calma a −45,3. Es el compromiso que el equipo encontró, y es estructural.
5. La meseta baja (R8) es sobre todo **pasiva** (R ≈ 80 MΩ frente a ≥ 174 en la 3C), no un fallo de dinámica.
6. **La analogía de Van der Waals vale a medias. Mi juicio:** vale su espíritu (pocos términos, cada uno con sentido físico y medible), pero no la idea de «pequeñas correcciones a un modelo bueno»: aquí el fallo es de **tipo de dinámica**, no de unos pocos por ciento. Lo que de verdad hizo Van der Waals fue añadir el término mínimo que cambia la forma cualitativa. Eso es justo lo que hacen los modelos reducidos.
7. Hay precedentes claros: FitzHugh–Nagumo, Morris–Lecar, Pinsky–Rinzel (2 compartimentos en lugar de 19), Izhikevich, AdEx y, sobre todo, los **modelos de umbral adaptativo**, que en las competiciones de predicción de disparos igualaron o superaron a modelos de canales mucho más complejos.
8. Propongo dos candidatos: **M1**, integra-y-dispara con umbral dinámico de dos velocidades (5 variables, unos 6–7 números libres), y **M2**, dos compartimentos (soma + zona de disparo) con un sodio reducido (5–6 variables, unos 10–12 números libres). Un juguete de M1 hecho a mano reproduce la forma de la 3C (7–8 disparos repartidos, callada antes). Con las curvas de la v3, el mismo juguete reproduce los fallos de la v3.
9. Se ponen a prueba con un reparto fijado antes entre datos para ajustar y datos para comprobar. Hay tres pruebas que separan las clases y que en parte se pueden hacer con datos que ya tenéis (rebote al soltar un escalón negativo, umbral frente a voltaje previo, F–I frente a R en las 16 Full de Salman), con `juicio.js` y `elegir.js` tal cual.
10. **Recomendación:** camino (2), pero **disciplinado**. Primero M1 como diagnóstico barato, luego M2 como candidato. Si funciona, se **traduce de vuelta** a canales en el modelo de 283 compartimentos: esa sería la «corrección física» bien dirigida. No recomiendo seguir poniendo correcciones a ciegas sobre los 283 compartimentos.

---

## 0. Palabras que uso (se explican aquí una vez)

- **Sistema dinámico:** unas pocas cantidades que cambian con el tiempo según reglas fijas (aquí: voltaje, fracción de canales abiertos o inactivados).
- **Punto fijo (o estado estacionario):** estado en el que nada cambia; es **estable** si, al empujarlo un poco, vuelve.
- **Bifurcación:** valor de un parámetro (por ejemplo, la corriente inyectada) en el que el comportamiento cambia de forma cualitativa: un reposo estable desaparece, o aparece un disparo en serie.
- **Clases de excitabilidad de Hodgkin:**
  - **clase 1:** con más corriente dispara en serie, empezando a frecuencia tan baja como se quiera (bifurcación «silla-nodo»);
  - **clase 2:** empieza a disparar en serie, pero de golpe a una frecuencia mínima (bifurcación de Hopf);
  - **clase 3:** con corriente constante **no** dispara en serie; da uno o pocos disparos al principio, o ninguno, y solo responde a subidas rápidas o al ruido.
- **Bloqueo por despolarización:** con mucha corriente la célula deja de disparar y se queda quieta en un voltaje alto, porque el sodio está inactivado. Es la bifurcación «de arriba» del disparo en serie.
- **Umbral dinámico (o acomodación):** el voltaje que hay que cruzar para disparar no es fijo; **sube cuando la célula pasa tiempo despolarizada**, porque se inactiva el sodio o se abre algún potasio. Lo llamo **θ** («zeta» no; *theta*), y **hueco** a la diferencia θ − V entre el umbral y el voltaje en ese momento. Si el hueco es positivo, la célula calla salvo que el ruido lo salve; si es negativo, dispara sola.
- **Variable lenta:** algo que cambia en cientos de ms o segundos (la inactivación lenta del sodio *s*, con 161 ms y 3,58 s en el modelo) y modula la parte rápida.
- **Modelo reducido:** pocas ecuaciones que reproducen la *forma* de la dinámica (el tipo de bifurcación) sin describir cada canal ni cada rama.
- **Integra-y-dispara (IF):** modelo en el que el voltaje se integra hasta un umbral, se cuenta un disparo y se reinicia. Variantes: cuadrático (QIF), exponencial (EIF), con adaptación (AdEx), Izhikevich.

---

## 1. Qué tipo de sistema dinámico es la Full real

### 1.1 Los rasgos, con su dato

| Rasgo | Dato | Lectura dinámica |
|---|---|---|
| Calla en reposo | Salman 0,01 Hz; S6E; A1 | Punto fijo estable con el umbral bastante por encima (hueco de ~10 mV o más). |
| Ráfaga al olor, graduada, que se apaga | S6E: pico ≈ 83 Hz, ≈ 10 Hz a 0,3 s, ≈ 4 a 0,55 s, 0–1 desde 1,3 s; Fig. 2D: meseta +14,5 mV que se mantiene | Responde a la **subida** de la entrada. Cuando la entrada se queda en la meseta, el disparo se apaga **aunque la célula siga despolarizada**: el umbral ha alcanzado al voltaje. |
| 3C: escalón desde −45,3 a una meseta de −23,6 mV | 8 disparos en 6 s, irregulares (intervalos de 0,13 a 1,8 s), 4 en la segunda mitad; el primero a 0,17 s, sin ráfaga inicial; máximo sin disparo −17,6 mV; sin AHP visible (≈ 0,3 mV); la meseta no deriva (`figuras/bm3C.md` §2 y §5) | **Punto fijo estable y despolarizado, justo por debajo del umbral.** Los disparos son de ruido, no de un ritmo propio. Se van espaciando poco a poco: hay una variable lenta, pero débil. |
| Salman: corriente constante en el soma | 5 de 7 Full no disparan con +350 pA (≈ +23 mV); N5 da 9 disparos y N8, 0–1. Los disparos «salen de una meseta de ≈ −20 mV» con umbral −15 → −7,6 mV (sin corregir el potencial de unión, ≈ −13 mV: unos −28 → −21 corregidos), y **el umbral sube 1–1,5 mV con cada disparo** (`lecturas/salman-7full.md` §0 y §4.2; `informes/biologia-veto-seki.md` §1) | **Con corriente constante, casi nunca hay disparo en serie: clase 3, o clase 1 con un umbral que corre detrás del voltaje.** El umbral alto a voltajes altos es el mismo fenómeno que en la 3C. |
| Tras quitar la corriente (3C) | Vuelve a −45 sin disparar | No hay biestabilidad: no se queda «encendida». |

### 1.2 Diagnóstico

**Mi juicio:** la Full real es una célula **excitable de umbral que acompaña al voltaje** (acomodación fuerte). Con corriente constante, en la mayoría de las células no se cruza ninguna bifurcación hacia el disparo en serie (o se cruza tarde y con poco margen). Las tres «caras» que veis son la misma dinámica en tres situaciones:

- **En reposo:** el hueco umbral–voltaje es grande, así que calla.
- **Ante una subida rápida (olor):** el voltaje sube más deprisa de lo que el umbral lo sigue (el umbral va con decenas o cientos de ms), así que dispara una ráfaga. Su tamaño depende de lo grande y lo rápida que sea la subida: es **graduada**.
- **Con la meseta mantenida (olor sostenido, 3C, Salman):** el umbral alcanza al voltaje y deja un hueco pequeño y positivo (en la 3C, unos 2–6 mV; el ruido tiene σ ≈ 1,7–2 mV). Solo dispara cuando el ruido salva el hueco: **disparos sueltos, irregulares**, cada vez algo más espaciados porque una parte lenta del umbral sigue subiendo.

**Qué NO hace falta:**
- **Biestabilidad:** no hay ningún dato de una célula que se quede encendida.
- **Ráfagas propias:** la ráfaga del olor la pone la entrada.
- **Una meseta «activa»:** la meseta de −23,6 mV es la corriente por la resistencia. 21,7 mV con 100–125 pA da R ≈ 174–217 MΩ, y no deriva. **R8 es sobre todo una cuestión pasiva**, de qué R tenía esa célula.

**¿Bloqueo por despolarización?** En parte sí, en sentido amplio: a −23,6 mV la célula está quieta *por* la inactivación del sodio. Pero **no es un bloqueo completo**: allí todavía puede dar disparos de 29 mV. Es decir, la célula vive en el **borde estable** de la zona de bloqueo, no dentro. Esto es lo más exigente para un modelo: hace falta **sodio disponible a −23,6 mV** y, a la vez, **ninguna banda de voltaje con hueco negativo** por debajo.

---

## 2. Por qué el modelo actual no puede (y por qué no es cuestión de afinar)

### 2.1 Una cuenta: el umbral que imponen las curvas del sodio de la v3

He usado la aproximación de Platkiewicz y Brette (2010), que relaciona el umbral con la fracción de sodio disponible: θ∞(V) ≈ θ_ref − k_a·ln(h∞·s∞(V) / h∞·s∞(−65)). Las curvas son las de `parametros.json`: h de O'Dowd (−40/6), s de Wang (−44,5/5,6) y activación con k_a = 4,3. Fijo θ_ref = −50 mV, el pliegue que el equipo calcula desde −65 (`m3-estado-estacionario.md` §5). Es una cuenta de un solo compartimento: orientativa, no exacta.

| V (mV) | sodio disponible h·s | umbral θ∞ | **hueco θ∞ − V** | pendiente del umbral |
|---|---|---|---|---|
| −65 | 0,96 | −50,0 | **+15,0** | 0,03 |
| −50 | 0,61 | −48,1 | +1,9 | 0,32 |
| −45,3 | 0,38 | −46,0 | **−0,7** | 0,57 |
| −40 | 0,15 | −42,1 | **−2,1** | 0,89 |
| −35 | 0,047 | −37,0 | **−2,0** | 1,15 |
| −30 | 0,011 | −30,8 | −0,8 | 1,32 |
| −23,6 | **0,0014** | −22,0 | +1,6 | 1,42 |

*(Salida completa en `07-juez-teorico-calculos.salida.txt`, parte 1.)*

**Lectura:**
1. **Hay una banda de hueco negativo entre ≈ −46 y −30 mV.** Ahí la v3 no tiene reposo estable y dispara sola. Coincide con lo que el ingeniero encontró con los autovalores de la célula entera: a −45,3 mV, g45 tiene un autovalor real **+0,087 /ms**, es decir, una **silla** (`m3-f2-sodio.md` §9). Dos cálculos independientes dicen lo mismo, así que **R1 no puede salir**: la célula de la 3C se sostiene a −45,3 en una banda donde la v3 dispara.
2. **Dentro y cerca de esa banda la v3 es un integrador:** dispara en serie mientras la corriente la mantenga ahí. Por eso **dispara de más** en la 3C (13–15 frente a 8) y en Salman (77 frente a 4,5).
3. **Por encima de −30 mV, el umbral sube más deprisa que el voltaje** (pendiente → k_a/k_h + k_a/k_s = **1,48**, mayor que 1) y el sodio disponible cae al **0,14 %** a −23,6 mV. La aproximación dice que habría «umbral», pero con un 0,1 % del sodio no sale un disparo entero: sale uno abortado. Es lo que veis en R6 (12–16 mV frente a 29) y en «el disparo llega bajo». La zona de disparo repartida hasta 150 µm lo empeora (atenuación × 0,02 desde el tramo lejano, `m3-f2-sodio.md` §1).
4. **El compromiso del equipo es geométrico:** cambiar g_Na desplaza toda la curva θ∞ arriba o abajo, sin cambiar su forma.
   - Si la bajáis (g_Na 30), el hueco a −45 se hace positivo (estable), pero el de reposo crece y la Full **no responde en la red** (A2-m 15 Hz).
   - Si la subís (g_Na 60), responde de más y aparece la banda inestable.

   Es exactamente lo que dio la rejilla de F2 (`m3-f2-sodio.md` §8, «margen a −45,3 frente a respuesta desde −65»). Mover la V½ de *s* entre −49,5 y −39,5 tampoco arregla la **forma**: con estas pendientes, el hueco siempre se hace negativo en algún tramo si el de reposo es pequeño.

### 2.2 El «interruptor» y la falta de gradación

El equipo ya lo describió bien (`m3-estado-estacionario.md` §5 y §7): con la *s* lenta congelada, la corriente necesaria para cruzar el pliegue cae «como un acantilado» cuando *s* baja a ≈ 0,66 de la de partida.

**En lenguaje rápido-lento** (una variable lenta *s* que va recorriendo el sistema rápido de disparo): la ráfaga se acaba cuando *s* cruza un **valor fijo** de bifurcación, y ese valor no depende de cuánta entrada llegue. Por eso cada Full da casi el mismo número de disparos (72–76 Hz de pico en las cuatro, «ráfaga casi fija»).

Una respuesta graduada necesita que **lo que corta la ráfaga dependa de la entrada**. Con un umbral que persigue al voltaje, la ráfaga dura lo que tarda el umbral en alcanzar a *ese* voltaje: más entrada, más disparos. Con una corriente de adaptación proporcional a la tasa, el efecto es parecido (es la «linealización de la curva F–I por adaptación» de Ermentrout, 1998).

### 2.3 La comprobación con un juguete

Para ver si lo anterior es el corazón del problema, he hecho un **juguete** de una sola variable de voltaje. Es un integra-y-dispara exponencial con umbral dinámico: parte rápida F (τ 10 ms), parte lenta S (200 ms y 3 s), y +0,5 mV de umbral por disparo, que se van con τ 1 s. Lleva ruido de σ ≈ 1,7 mV en el voltaje y R = 200 MΩ. Lo he corrido con tres formas del umbral estacionario:
- **FIJO:** umbral constante, el integrador clásico.
- **SODIO_V3:** la curva de la tabla de §2.1.
- **PERSIGUE:** un umbral que apenas se mueve en reposo, sube entre −55 y −45 y luego acompaña al voltaje con pendiente ≈ 0,45, dejando un hueco de 1–9 mV.

**Los números de PERSIGUE los he puesto a mano, y el umbral de reposo lo elegí entre cuatro tanteos mirando la 3C: es un ajuste, no una prueba.**

| | FIJO | SODIO_V3 | PERSIGUE | Real |
|---|---|---|---|---|
| Hueco a −62 / −45,3 / −23,6 mV | 12 / −4,7 / −26,4 | 12,1 / **−0,7** / 1,6 | 8,4 / 8,9 / 1,2 | — |
| Reposo, 3 s | 0 | 0 | 0 | 0 |
| 3C: disparos en el último segundo antes del escalón | 9–12 | **3–4** | **0** | 0 |
| 3C: disparos en 6 s (en la segunda mitad) | 246 (115) | 21–25 (4–6) | **7–8 (2–3)** | 8 (4) |
| Escalones de 0,5 s, R 67 MΩ, +100/+200/+350 pA | 0 / 6,3 / 20,3 | 0 / 3,7 / 14,3 | 0 / 2,0 / 7,3 | 0,17 / 0,54 / 1,36 |
| «Olor» de +5…+30 mV: disparos en los primeros 150 ms | 3 → 9 | 2,7 → 8 | 3 → 8,7 | graduado |

**Lo que enseña el juguete:**
1. **Con las curvas de la v3, un modelo de 5 variables reproduce los fallos de la v3 de 283 compartimentos:** dispara antes del escalón, da unas 3 veces demasiados disparos en la 3C y dispara de más en Salman. Así que **el fallo está en la forma del umbral, no en el árbol**.
2. **Con un umbral que acompaña, la misma estructura da la 3C:** callada antes, 7–8 disparos repartidos y 2–3 en la segunda mitad.
3. **Lo que el juguete NO consigue:**
   - la F–I de Salman: sigue unas 5 veces alta;
   - la cola del olor: se apaga demasiado pronto.

   Las dos cosas apuntan a lo mismo: **la corriente que entra por el soma y la que entra por las ramas no llegan igual a la zona de disparo**. Eso pide dos compartimentos (candidato M2) o reconocer que las células de Salman están en otro estado (R de 46 MΩ frente a ≥ 174), cosa que el equipo ya sospecha.
4. En el juguete, la gradación de la ráfaga inicial sale en las tres variantes. Ahí no es lo que las distingue: lo que las separa es R1, el recuento de la 3C y la F–I.

---

## 3. ¿Es buena la analogía de Alberto (gas ideal → gas real)?

### 3.1 Qué hizo de verdad Van der Waals

El gas ideal es exacto en un límite: gas muy diluido, moléculas sin tamaño y que no se atraen. Van der Waals le añadió **dos términos**, cada uno con un significado físico y **un solo número medible**: *b*, el volumen de las moléculas, y *a*, su atracción.

Funcionó por dos razones:
- **el modelo base era correcto en un límite**, y las correcciones eran pequeñas cerca de ese límite;
- más importante, con esos dos términos **la ecuación cambió de forma**: aparece un «pliegue» en las isotermas, y con él la condensación (líquido y gas) y un punto crítico. Ningún retoque del gas ideal da un líquido. Van der Waals acertó porque metió **el término mínimo que cambia la cualidad**.

### 3.2 Qué sería el «gas ideal» en una neurona

- **El candidato natural es el cable pasivo:** la membrana como resistencia más condensador. Es exacto por debajo del umbral, y sus «correcciones» son los canales activos. Esto ya es Hodgkin-Huxley (HH), y ya lo tenéis.
- **En vuestro caso, el «gas ideal» funcional es otro:** HH con compuertas independientes y **curvas prestadas** (Para del ovocito de rana, la *h* del embrión en cultivo, el potasio atado al sodio), puesto sobre el árbol real. Y ese modelo **no es correcto en ningún límite relevante para la Full**:
  - falla en reposo frente a la red, si no se calibra;
  - falla a −45 mV (R1);
  - falla a −23 mV (R6, R8).

  No es un modelo bueno con errores pequeños. Es un modelo cuya **clase dinámica** (integrador con una banda inestable) no es la de la célula (umbral que acompaña).

### 3.3 Mi juicio sobre la analogía

- **Lo que vale:** el espíritu. Pocos términos, cada uno con sentido físico, medible por separado y añadido de uno en uno con su control. Las reglas del esbozo de la misión 3 bis (`archivo/MISION-3BIS-MODELO-NUEVO-esbozo.md`) son buenas y las mantendría todas.
- **Lo que no vale:** la idea de **«corrección pequeña sobre un modelo base correcto»**. Cerca de una bifurcación, una corrección pequeña cambia el comportamiento de golpe: A2-m pasa de 15 a 155 Hz entre g_Na 30 y 60. Y una corrección grande ya no es corrección. Añadir parches de uno en uno sobre 283 compartimentos y una veintena de números ⚪ es como corregir el gas ideal sin saber si estás cerca del punto crítico. Cada parche cambia la forma de la curva de umbral de manera difícil de prever, y la identificación se hace imposible: hay más números que datos.
- **La analogía física mejor:** cerca de un cambio de fase, los físicos no corrigen el gas ideal término a término. Escriben la **forma mínima** de la ecuación que tiene el cambio cualitativo correcto (las «formas normales» o la teoría de Landau) y miden sus pocos coeficientes. En neurociencia, eso son los **modelos reducidos**:
  - el integra-y-dispara cuadrático es la forma normal de la bifurcación silla-nodo (clase 1);
  - los modelos «resonate-and-fire» lo son de la de Hopf (clase 2);
  - el umbral dinámico captura la clase 3 y la acomodación.

  Visto así, **Van der Waals es un precedente de la opción (2), no de la (1)**: es el modelo mínimo que reproduce el pliegue, con parámetros con sentido físico.

### 3.4 Precedentes de modelos «nuevos» que rindieron tanto o más que HH

*(Cito de memoria; no los he comprobado en `~/proyectos/mosca-lecturas/`. El bibliotecario debería confirmarlos antes de usarlos como argumento formal.)*

| Modelo | Qué hizo | Lección para la Full |
|---|---|---|
| **FitzHugh (1961) – Nagumo (1962)** | 2 variables: explican umbral, refractariedad, bloqueo por despolarización y clase 2 de HH con un plano de fase dibujable | Lo cualitativo cabe en 2 variables |
| **Morris–Lecar (1981)** | 2 variables de conductancias reales (Ca, K) en la fibra muscular del percebe; según los parámetros, clase 1 o 2 | Un modelo reducido puede seguir siendo «de canales» |
| **Pinsky–Rinzel (1994)** | 2 compartimentos (soma y dendrita) sustituyen al modelo de Traub de 19 compartimentos de una neurona CA3 y reproducen sus ráfagas | **Lo espacial esencial cabe en 2 compartimentos y un acoplamiento**: es el M2 |
| **Ermentrout–Kopell (1986), QIF / theta** | Forma normal de la clase 1 | — |
| **Izhikevich (2003)** | 2 variables, 4 números: 20 patrones de disparo | Flexible, pero sus números no tienen sentido físico directo (peligro de sobreajuste) |
| **AdEx, Brette y Gerstner (2005)** | IF exponencial con adaptación: predice el ≈ 90 % de los disparos de un modelo de conductancias detallado | — |
| **Modelos de umbral adaptativo** (Kobayashi, Tsubo y Shinomoto 2009, «MAT»; Jolivet y otros 2008; Pozzorini y otros 2015, «GIF») | En la competición de predicción de disparos del INCF (2007–2009), un umbral que sube con cada disparo y se relaja **igualó o superó a modelos de conductancias** al predecir los tiempos de disparo de neuronas reales con corriente fluctuante | **El umbral dinámico es la pieza que más rinde con pocos datos** |
| **Platkiewicz y Brette (2010, 2011); Fontaine, Peña y Brette (2014)** | El umbral dinámico **se deduce** de la inactivación del sodio (θ ≈ θ₀ − k_a·ln h) y en registros *in vivo* sigue al voltaje previo | **Un puente directo entre M1 y los canales:** cada número de M1 se lee como «cuánto sodio queda» |
| **Prescott, De Koninck y Sejnowski (2008)** | Explican con un modelo de 2 variables por qué una célula es de clase 1, 2 o 3: depende de una corriente de **potasio de bajo umbral** que se opone al sodio por debajo del umbral | La «corrección física» candidata para el modelo grande: un potasio rápido de bajo umbral, no el KCNQ lento |

### 3.5 Cuándo conviene un modelo reducido y cuándo no

- **Conviene cuando:**
  - hay pocos datos (aquí: una traza de la 3C, 7–16 células de Salman de otra preparación y 6 tasas de S6E);
  - lo que falla es cualitativo;
  - hay más números ⚪ que rasgos;
  - el destino es una red, donde lo que cuenta es la salida de la célula.
- **No conviene cuando:** hay que predecir el efecto de manipular un canal concreto (un mutante de Shaker, TTX) o un efecto de dónde caen las sinapsis en el árbol. Para eso hay que volver al modelo de canales. Por eso propongo traducir de vuelta (§6).

---

## 4. Dos candidatos concretos

### 4.1 M1: integra-y-dispara exponencial con umbral dinámico de dos velocidades

**Ecuaciones (esquema):**

```
τ_m dV/dt = −(V − E_L) + Δ_T · exp((V − θ)/Δ_T) + R · I(t) + ruido
θ = θ₀ + F + S + A
τ_F dF/dt = F∞(V) − F          (parte rápida: inactivación rápida h del sodio)
τ_S dS/dt = S∞(V) − S          (parte lenta: inactivación lenta s; dos τ, 161 ms y 3,58 s, 81/19)
dA/dt = −A/τ_A ;  en cada disparo: A ← A + δθ ;  V ← V_reinicio
```

Disparo cuando V pasa de un tope. En el soma se pega una forma de disparo fija de ≈ 29 mV: no se ajusta, solo se dibuja.

**Variables:** V, F, S₁, S₂, A. Son 5, o 4 si S lleva una sola τ.

| Término | Qué rasgo explica | Con qué dato se fija | ¿Libre? |
|---|---|---|---|
| E_L, R, τ_m | reposo, meseta pasiva (R8), carga | 3C: D1, salto de 21,7 mV, D4; Salman: R, τ | 3 números, **pero R se da por preparación** (3C ≈ 200 MΩ, Salman la de cada célula): no se fuerza una sola |
| Δ_T | lo brusco del arranque del disparo | 1–3 mV (valor típico) | fijo ⚪ |
| θ₀ | silencio en reposo; facilidad de la ráfaga del olor | A1 y latencia; R1 a −45,3 | 1 libre |
| F∞(V) = a_F·[V − V_a]₊ (suavizado), τ_F | ausencia de ráfaga en el escalón de la 3C; gradación | primer disparo de la 3C (R3) y «máximo sin disparo» (D11) | a_F libre; V_a y τ_F fijados por la *h* de O'Dowd como **forma** (no como número exacto) |
| S∞(V) = A_S·sigmoide((V − V_S)/k_S) | hueco grande a −45,3 (R1) y pequeño a −23,6 (disparos sueltos); la cola que se apaga en el olor | V_S y k_S **de Wang (−44,5/5,6) como valor previo**; A_S libre | 1 libre (+2 con previo) |
| δθ, τ_A | el umbral sube con cada disparo; frenado | Salman N5: +1–1,5 mV por disparo; recuperación entre barridos | 2 libres, **con dato** |
| ruido σ, τ | irregularidad | D6 y D13 de la 3C (medidos) | fijo, medido |

**Total:** unos **6–7 números libres** más 3 pasivos por preparación. Los rasgos que tiene que explicar son más del doble: R1–R8, la F–I de Salman con su variación entre células, A1/A2/A2-g y la forma A3 cuando la red dé la meseta.

**Para qué sirve:** es barato (microsegundos por célula y segundo), se puede correr con cientos de semillas, y sus números se leen como «cuánto sodio queda» (Platkiewicz y Brette). Es la herramienta para responder rápido a la pregunta clave: **¿hay una sola curva θ∞(V) que dé a la vez la 3C, Salman y el olor?** Si no la hay ni en M1, el problema está en los datos (preparaciones distintas), no en el modelo de canales.

### 4.2 M2: dos compartimentos (soma + zona de disparo), de tipo Pinsky–Rinzel, con un sodio reducido

**Ecuaciones (esquema):**

```
Soma (donde está el electrodo; casi pasivo):
 C_s dV_s/dt = −g_Ls (V_s − E_L) − g_c (V_s − V_z) + I_electrodo
Zona de disparo (donde entra el olor y está Para):
 C_z dV_z/dt = −g_Lz (V_z − E_L) − g_c (V_z − V_s) + I_sinapsis(t)
               − g_Na · m∞(V_z)³ · h · [s + P (1 − s)] · (V_z − E_Na)
               − g_K · n⁴ · (V_z − E_K)
               [− g_KL · w · (V_z − E_K)]      ← solo si hace falta: potasio de bajo umbral (Prescott)
 dh/dt = (h∞(V_z) − h)/τ_h ;  dn/dt = (n∞ − n)/τ_n ;  ds/dt = (s∞ − s)/τ_s (dos τ)
```

**Variables:** V_s, V_z, h, n, s (5), y w si entra (6).

| Término | Qué rasgo explica | Con qué dato se fija |
|---|---|---|
| g_Ls, C_s, g_Lz, C_z, g_c | **las dos fases de la carga de Salman** (≈ 4 ms y ≈ 43 ms, `lecturas/salman-7full.md` §4.1); la R de cada preparación | pasivo de Salman y de la 3C (ajuste) |
| g_c frente a C_s | **altura del disparo en el soma**: 29 mV en la 3C, 10–20 mV con olor (S2A) | ajuste: la 3C; comprobación: S2A |
| entrada sináptica en la zona, corriente del electrodo en el soma | **por qué el olor da ráfagas de 80 Hz y el escalón de Salman casi nada**: la corriente del soma se pierde por la fuga del soma antes de llegar a la zona | comprobación: Salman F–I frente a R por célula (§5.2) |
| P (fracción de sodio que no se inactiva del todo; Wang mide ≈ 10 %) | **que todavía haya disparo a −23,6 mV** | ajuste: la 3C (que exista disparo en la meseta) |
| V½ de h y de s (desplazamiento común) | dónde cae la ventana de excitabilidad; **lo que la v3 tiene 15–20 mV demasiado abajo** | ajuste: el umbral de la meseta (3C, D11; Salman, el umbral del primer disparo) |
| g_KL, w (opcional) | quitar la banda de hueco negativo (clase 3) | solo si sin él R1 falla: la regla «una pieza cada vez» |

**Total:** unos **10–12 números libres** (13 con w). Es más caro de identificar que M1, pero **cada número es un canal o un trozo de geometría**, y se traduce directamente al modelo de 283 compartimentos.

### 4.3 ¿Y un modelo de tasa?

Para la Full como célula, no: los datos que decidís son de disparos (3C, Salman). Para la red (misión 4) podría servir una versión de tasa de M1 (tasa = función del hueco θ − V con ruido), pero vuestro motor es de disparos. Lo dejo como nota.

---

## 5. Cómo ponerlos a prueba frente a la v3 sin sobreajustar

### 5.1 Reglas (además de las de `METODO.md` y del esbozo de la 3 bis, que mantengo)

1. **Reparto de datos fijado antes y por escrito:**
   - **Ajuste:**
     - el pasivo de cada preparación (Salman: R y las dos τ; la 3C: D1, el salto y D4);
     - el umbral en la meseta (3C: D11, máximo sin disparo; Salman: umbral del primer disparo, con el potencial de unión corregido);
     - la subida del umbral por disparo (Salman N5).
   - **Comprobación (no se mira al ajustar):**
     - el recuento y el reparto de la 3C (R3, R4, R5, R7) y la distribución de sus intervalos;
     - la F–I de las 16 Full de Salman con su variación entre células;
     - la altura con olor (S2A);
     - A1, A2-r, A2-m y A2-g en la red;
     - A3 cuando la red tenga la meseta.
2. **Previos de canales en lugar de números libres:** V½ y k de Wang y O'Dowd entran como **valor de partida con margen**, no como libres sin límite. Si el ajuste los saca de su margen, se dice.
3. **Una sola curva por célula:** prohibido usar un θ∞(V) para la 3C y otro para Salman. Lo único que puede cambiar entre preparaciones es el pasivo (R, g_c) y, como mucho, el estado lento de partida (S), declarado antes.
4. **Identificabilidad antes de ajustar:** perfil de verosimilitud de cada número (mover uno, reajustar los demás y ver si el error sube). El que no suba se fija a su previo. Si M1 o M2 tienen números no identificables con el conjunto de ajuste, se reducen.
5. **Juicio con el código que ya tenéis:** `juicio.js` (regla z) y `elegir.js` (bloques A → B → C → D, IC emparejado). Si empatan: gana el de menos números libres, como ya dice vuestra regla de sencillez. A M1 y M2 hay que penalizarles **todos** sus números, también los «con previo».

### 5.2 Tres pruebas que separan las clases (dos se pueden hacer ya con datos que tenéis)

| Prueba | Qué predice un umbral que acompaña (M1/M2) | Qué predice la v3 | Datos |
|---|---|---|---|
| **Rebote al soltar un escalón negativo** (excitación al soltar una hiperpolarización) | Tras −100 pA, el umbral ha bajado (sodio recuperado) y al soltar puede salir un disparo de rebote | Pocos o ninguno: en reposo ya tiene el 96 % del sodio y gana poco | **Salman ya los tiene:** escalones de −100 a −20 pA en las 16 Full. Mirad los 3 «disparos fuera del escalón» de N5 (`lecturas/salman-7full.md` §4.2): ¿caen justo al soltar los escalones negativos? |
| **Umbral frente al voltaje previo** | El umbral de cada disparo sube con el voltaje medio de los 10–100 ms anteriores (pendiente 0,4–1) | Umbral casi fijo hasta −45 y después sin disparos | Salman N5 (≈ 50 barridos con disparos) y los 8 de la 3C: pocos, pero bastan para el signo de la pendiente |
| **Rampa lenta frente a rampa rápida** | Con rampa lenta no dispara (el umbral acompaña); con rápida, sí | Dispara con la rampa lenta al cruzar ≈ −48 mV | **No hay dato:** es la petición más útil para los laboratorios con los que habla Alberto. También vale corriente con ruido «congelado» (el mismo ruido repetido varias veces), el protocolo de la competición del INCF |

Una cuarta, barata y con datos que ya tenéis: **F–I frente a R en las 16 Full de Salman**. M2 predice que disparan más las de R alta. En las 7 de la hoja, la que más dispara (N5) tiene la R más alta (116 MΩ), y las de 34–46 MΩ no disparan; pero N6 (107 MΩ) tampoco dispara. Es una correlación que se puede medir hoy, con su IC.

### 5.3 Qué contaría como éxito

- **M1 cumple** si, con los números fijados en el conjunto de ajuste:
  - pasa R1 y R7 y deja R4 con |z| ≤ 2 en la 3C;
  - no dispara de más en Salman (F–I dentro de su variación entre células, con su R);
  - en la red, cumple A1 y A2-r con A2-g graduado (la 115447 por debajo de las otras).
- **Si M1 da la 3C pero no Salman con la misma curva,** el veredicto útil es «son dos estados» y se pasa a M2 para ver si lo explica la geometría.
- **Si nada sale,** la frase acotada: «ni con un umbral que acompaña, en 1 o 2 compartimentos, salen a la vez la 3C y Salman: los datos son de preparaciones incompatibles».

---

## 6. Recomendación de camino

**Mi juicio: camino (2), un modelo razonado desde la dinámica, pero no «desde cero» ni a ciegas.** En este orden:

1. **Antes de modelar (1–2 días, sin simular):**
   - poner el potencial de unión de Salman en la misma escala que la 3C;
   - medir con los datos que ya tenéis los pares (voltaje previo, umbral) y los rebotes de §5.2, y la F–I frente a R;
   - escribir el reparto ajuste/comprobación.
2. **M1 como diagnóstico (barato; cabe en este servidor):** ¿hay una curva de umbral que dé a la vez la 3C, Salman y la red? Su respuesta decide si el problema es del modelo o de los datos.
3. **M2 como candidato** si M1 dice que hace falta separar el soma de la zona de disparo, como sospecho por la F–I de Salman.
4. **Elegir con `elegir.js`** entre v3, M1 y M2, con semillas nuevas emparejadas.
5. **Traducir de vuelta:** si gana M1 o M2, la forma de su θ∞(V) os dice **qué cambio de canales** hay que hacer en el modelo de 283 compartimentos:
   - desplazar la ventana del sodio;
   - darle a Para una inactivación incompleta (P);
   - añadir un potasio de bajo umbral;
   - o acercar la zona de disparo.

   Esa traducción **es** la «corrección física» de la misión 3 bis, pero dirigida por la dinámica y no por tanteo. Si el modelo grande no la puede imitar, os quedáis con el reducido para la red: llevar el modelo reducido a la red es más fácil que llevar el de 283 compartimentos (`portar-al-motor-real.md` habla de × 1,9 de coste con este último).

**Lo que no recomiendo:**
- seguir añadiendo correcciones de una en una sobre los 283 compartimentos sin saber qué forma de umbral buscáis (cada rejilla de F2 ya mostró que el resultado salta de un lado a otro de una bifurcación);
- usar Izhikevich «a pelo», sin traducir sus números a sentido físico: ajusta cualquier cosa y no explica nada;
- usar la 3C (una sola célula) como molde: debe ser ajuste solo en lo que dice del umbral y del pasivo, y comprobación en lo demás.

**Riesgos de mi propuesta, dichos claros:**
- Los modelos reducidos pierden **dónde** caen las sinapsis en el árbol. Para A2-g (la 115447 recibe un 13–17 % menos) basta con la entrada total, pero si la misión 4 necesitara la geometría, habría que volver al modelo grande.
- M1 no describe la forma del disparo.
- Si se deja θ∞(V) como función libre, se sobreajusta: por eso la he limitado a dos piezas con previos de canales.

---

## 7. Lo que he hecho y lo que no

- **Leído:**
  - `entrega/full-v3/` (RESULTADO, tabla, informe, parametros.json, full.js) y MISION §0–§2;
  - `informes/m3-estado-estacionario.md`, `m3-f2-sodio.md`, `m3-f3-a3n.md`, `m3-f4.md` y `m3-biologia-mecanismo.md`;
  - `archivo/MISION-3BIS-MODELO-NUEVO-esbozo.md`;
  - `figuras/bm3C.md`, `lecturas/salman-7full.md`, `lecturas/zona-disparo.md` e `informes/biologia-veto-seki.md`.
- **Calculado:** `revision-externa-3/07-juez-teorico-calculos.py` (Python estándar, < 3 s; salida en `07-juez-teorico-calculos.salida.txt`). El juguete **no** es la Full: sirve para enseñar formas de dinámica, y la variante PERSIGUE está ajustada a mano mirando la 3C.
- **No he hecho:** ninguna simulación de la Full ni de la red; no he tocado archivos del equipo ni hecho commits; no he comprobado en la biblioteca las citas de §3.4 (de memoria).
