# Revisión externa · Juez matemático

*26/11/2026. Perfil: sistemas dinámicos, análisis numérico, ajuste de parámetros y estadística. Solo he leído el trabajo del equipo y no he tocado nada suyo. He hecho un único cálculo ligero, sin simular: he vuelto a puntuar las semillas (repeticiones con ruido distinto) que ya existían, con `nice` y tope de tiempo. El guion está en `revision-externa/02-juez-matematico-recalculo.js`; reproduce exactamente sus cifras, −47,36 y −52,24.*

**Siglas que uso:**
- **3C:** Fig. 3C de Barth-Maron 2023, la única célula Full registrada.
- **Seki:** Seki 2010, otras neuronas locales (NP2426) usadas como sustituto.
- **LL:** log-verosimilitud. Mide lo probable que es el dato real según el modelo; cuanto más alta, mejor.
- **Suelo:** nota mínima por diana, −4,1.
- **Penalización:** puntos que se restan por cada número ajustado o cada elección, al estilo del criterio de Akaike (AIC).
- **Fase 1:** el modelo «de umbral», el que se entrega.
- **r4:** el mejor motor 3, con la zona de disparo a 200 µm, g_Na 60 y g_Kdr 30.
- **g_Kdr:** densidad del potasio que repolariza (canal Shab).
- **Pasivo:** el ajuste de la célula sin disparos a la 3C (sello y unión).

---

## 1. Resumen en 10 líneas, sin tecnicismos

1. El equipo ha trabajado con orden y honradez. Escribía las reglas antes de mirar y anotaba cada decisión, cosa poco habitual.
2. La parte de cálculo (cómo avanza la simulación en el tiempo) está bien hecha y bien comprobada.
3. Falla el «árbitro», es decir, la forma de puntuar quién se parece más a la neurona real.
4. Ese árbitro da la misma nota a fallar por poco que a fallar por mucho: 39 disparos y 1 disparo valen lo mismo cuando la real da 8.
5. Además, tiene un sesgo de unos 2 puntos a favor del modelo entregado: es el único que no se examina del reposo. Corregido eso, la ventaja baja de 4,9 a 2,8 puntos, y con el suelo original de la regla v3 (−6,9), a 1,1.
6. El modelo entregado (fase 1) es claramente malo: dispara al instante y 5 veces de más. Que «gane» se debe al árbitro, no a que se parezca a la real.
7. La frase «con los datos publicados no se puede» no está demostrada. Lo demostrado es más estrecho: no se puede con esa rejilla de valores, con esas exigencias exactas y con esa forma de elegir finalistas.
8. Hubo modelos descartados por fallar en 0,05 mV un dato que se lee de una figura con una precisión de 0,25 mV. Y la vía más prometedora del propio ingeniero (más potasio en la zona de disparo, g_Kdr 150–250) nunca llegó a probarse contra la 3C.
9. No recomiendo mandar al mismo equipo a hacer «más rondas». Recomiendo una tarea distinta y corta: arreglar el árbitro (sin simular), y después preguntarle al modelo «¿qué tendría que ser verdad para reproducir la 3C?», en vez de «¿sale con los números medidos?».
10. Lo que más información daría sigue siendo un dato nuevo: pedir al laboratorio de Wilson la corriente del escalón y registros a varias corrientes.

---

## 2. Qué veo bien

- **Integración numérica correcta y comprobada (bien).**
  - Las compuertas de los canales se integran con Rush-Larsen, un método exacto para ecuaciones lineales con τ fija durante el paso. El voltaje se integra con Crank-Nicolson (θ = 0,5) sobre el árbol, resuelto con el algoritmo de Hines, que es exacto y de coste lineal (`motor3/full3.js:15`, `:144–169`). Es lo estándar (NEURON hace lo mismo).
  - La convergencia con el paso de tiempo se midió. El paso de 0,025 ms frente al de 0,0125 ms da las mismas estadísticas de las dianas (`motor3/CAMBIOS-MOTOR3.md:94` y `:152`).
  - La prueba P2 del motor 2 falló en un caso cercano al umbral (15 pA: hasta 17,6 ms de error en el instante de disparo; `motor2/p2_paso.log`). El propio registro muestra por qué: +0,001 pA mueve los disparos 1,85 ms. Cerca del umbral, el instante exacto de cada disparo es caótico por naturaleza, así que tiene sentido pasar a un criterio estadístico. Se hizo, aunque después de ver el fallo (`motor2/CAMBIOS-MOTOR2.md:19`). Lo doy por aceptable.
- **Errores de cálculo cazados y arreglados.**
  - El estado de reposo (`estacionario()`) podía no converger sin avisar. Se detectó, ahora da un error explícito y los 46 puntos afectados se rehicieron (LECCIONES L-21; `motor2/CAMBIOS-MOTOR2.md:32–33`).
- **Disciplina con el sobreajuste.**
  - Las reglas se congelaban con su huella (sha) antes de simular, y cada decisión tomada mirando la 3C se cobraba en la penalización (L-02, L-06).
  - Hubo validación quitando bloques de dianas, y un examen sellado que se abre una sola vez.
  - El matemático del equipo reconoce que, tras tanto buscar, la 3C «ya no puede confirmar nada» (`informes/matematicas-junta-final.md:27`). Es la conclusión correcta.
- **Diagnóstico dinámico de calidad.**
  - El análisis de «adaptación sustractiva frente a divisiva» (`informes/matematicas-dinamica.md` §1) es fino. Que la curva tardía de Seki sea la inicial desplazada unos 13 mV descarta de forma general cualquier mecanismo lineal por disparo.
  - El ingeniero identificó el fallo del r4 como un **bloqueo por despolarización** (h ≈ 0,06 a −23 mV; `informes/ingenieria-junta-final.md` §1), probando a quitar y poner piezas una a una. Es exactamente el tipo de análisis que hace falta.
- **El ruido de las semillas no es un problema.** Con 300 remuestreos (bootstrap), la diferencia fase 1 − r4 sale 4,97, con un intervalo del 5 al 95 % de [4,60; 5,36]. Las 240 semillas bastan; el problema no es de azar.

---

## 3. Qué veo mal o dudoso (con prueba y gravedad)

### 3.1 El árbitro no mide distancia: el suelo iguala «mal» y «muy mal» — GRAVE

- **Cómo se calcula.** Los recuentos de disparos (D8, D9, D10, pausa) se puntúan con la frecuencia exacta del recuento real en el histograma de semillas, más 0,5 (`banco/f3/puntuacion.js:24`), y después se recortan a −4,1 (`:18`, `:54`).
- **Por qué no distingue.** Con 240 semillas, cualquier modelo que acierte el recuento exacto (8) en menos de unas 4 semillas cae al suelo. Así, 1 disparo y 39 disparos puntúan igual.
- **Qué sale al desglosar** (mi cálculo, a partir de `modelos_final.json`):
  - la fase 1 tiene 14 de 27 dianas en el suelo, y el r4, 15 de 28;
  - las dianas que deciden (D10, D9, D8, D4, D14 y la anchura de Seki) están en el suelo en los dos modelos.
- **Conclusión.** La clasificación la deciden unas pocas dianas secundarias y la penalización, no el parecido con la neurona. El propio matemático lo dice (`matematicas-junta-final.md:36`), pero la regla no se cambió.
- **Unidades mezcladas.** Las dianas continuas usan la densidad normal en mV, incluida la constante −ln(σ√2π) (`puntuacion.js:25`). Se suma a probabilidades de recuentos, que no tienen unidades. Si los voltajes se expresaran en voltios, cada diana continua sumaría +6,9 y las relaciones entre bloques cambiarían. Los pesos efectivos dependen, pues, de las unidades elegidas.

### 3.2 Sesgo de ≈ 2 puntos a favor de la fase 1 por la diana del reposo — GRAVE

- **El trato desigual.** La adenda 6 añade el reposo (−61,8 ± 3 mV) como diana, pero la fase 1 queda exenta por tener un «reposo de construcción» (`puntuacion.js:46`; `banco/f3/final.js:14`, `reposoConstruccion: true`).
- **Por qué cuesta puntos aunque se acierte.** Con σ ≥ 3 mV, la nota máxima posible de esa diana es −ln(3·√(2π)) = −2,02. Acertar el reposo cuesta 2 puntos.
- **Comprobación.** El r4 tiene un reposo de −62,82 mV (sd 0,35), un acierto casi perfecto, y paga 2,08: su suma pasa de −33,74 a −35,82 (`banco/registros/fase3/final.md`, líneas 7 y 24). La fase 1 no paga nada.
- **Recálculo** (guion de arriba, con `F1REPOSO=1`; `SUELO=-6.9` en la última fila):

| Escenario | Fase 1 − r4 | Intervalo 5–95 % | ¿Empate (< 2)? |
|---|---|---|---|
| Regla aplicada (fase 1 exenta del reposo) | 4,88 | 4,60–5,36 | no |
| Las dos puntuadas en el reposo | **2,80** | 2,51–3,28 | no |
| Igual, con el suelo de la regla v3 original (−6,9; `matematicas-fase3-regla.md`, §2) | **1,14** | 0,38–1,64 | **sí**: decide el desempate «menos gdl» |

- **Lo que se deduce.**
  - La frase de la entrega «Con la otra lectura (−74,8 mV) sigue ganando la fase 1» (`ENTREGA-FULL.md:89`) es trivialmente cierta: la fase 1 no tiene esa diana.
  - Hay además un fallo de trazabilidad: la corrida de sensibilidad (−74,8) sobrescribe el archivo de la puntuación que decide. Los dos se llaman `modelos_final_adenda6_puntuacion.json` (`puntuacion.js:79`), y el JSON guardado muestra el reposo del r4 en −4,1 en vez de −2,08.
  - La clasificación depende de elecciones arbitrarias (el suelo y la constante de normalización) más que de los datos.

### 3.3 Penalización asimétrica: la historia de la fase 1 sale gratis — MODERADA

- **Lo que paga cada uno.** La fase 1 paga 10 números y una sola elección, ln 3 (`puntuacion.js:71`). El motor 3 paga, además, ln 31, ln 3, ln 2, ln 3, … por cada ronda.
- **Lo que no se cobra.** La fase 1 es el resultado de las fases anteriores: H1–H13, las variantes V1–V8, calibraciones de A y la H12 con 56 combinaciones (LECCIONES L-02, L-17). Nada de eso se cobra.
- **Escala del umbral de empate.** La penalización «de escala Akaike» resta k a LL, pero el umbral de empate «< 2» equivale a ΔAIC < 4, no a 2.
- **Validez de las fórmulas.** AIC y ln k solo valen para una verosimilitud de verdad, con datos independientes. Aquí la LL está ponderada (0,6, 0,5, 0,3), las dianas salen de los mismos 8 disparos y tienen suelo. Los «puntos de penalización» no tienen, por tanto, una escala calibrada.

### 3.4 Exigencias exactas sobre datos con error: «pasivo imposible» por centésimas — GRAVE para la conclusión

- **Cómo funciona el filtro.** El ajuste pasivo pide que el voltaje antes del escalón y el salto ΔV coincidan con la lectura de la figura con una tolerancia de 1e-5 mV (`motor2/full2.js:416–423`). Si la función salta y no puede tocar el objetivo, el modelo se declara «imposible» y queda FUERA.
- **Por qué es excesivo.** La figura se digitalizó a 0,25 mV por píxel (MISION/PLAN §1.1).
- **Casos concretos:**
  - el finalista **r6 60/90** se eliminó porque «ΔV SALTA de 21,77 a 21,70 mV» (`final.md`, Ronda 6), cuando el objetivo, 21,75, está entre los dos valores, a 0,02–0,05 mV;
  - en los registros hay 12 líneas «V antes SALTA de −45,30 a −45,30», con un salto invisible a 0,01 mV;
  - otras 12 dicen «ΔV ya es 21,70 < 21,75: imposible»;
  - en total, ≈ 150 mensajes de exclusión fallan por ≤ 0,5 mV y unos 20 por ≤ 0,1 mV. Es un conteo de líneas de registro con repeticiones, no de modelos distintos, pero el orden de magnitud basta.
- **Matiz justo.** La mayoría de los casos sí fallan por más de 1 mV, así que el conflicto «más sodio ⇒ pasivo imposible» (L-12, L-20) es real en lo grueso.
- **Lo que es incorrecto.** Usar una restricción dura, de igualdad exacta, con un dato leído de una figura. Lo correcto es una tolerancia del orden del error de lectura, o meter el pasivo como una diana más con su error.

### 3.5 La vía más prometedora quedó sin probar — GRAVE para la conclusión «no se puede»

- **Lo que midió el ingeniero.** Sin ruido, g_Kdr 150 da 7 disparos con el pasivo posible (`ingenieria-junta-final.md:39–40`), y propuso {60, 90, 150, 250}.
- **Lo que se hizo.** Los finalistas de la ronda 6 se eligieron con Seki: la anchura estaba en el suelo y el empate se rompió con «el umbral más cercano a −36, y después menos g_Na», una decisión tomada viendo el empate (§14.44). Salieron 60/90 y 60/60; el 150 y el 250 nunca se corrieron contra la 3C (`final.md`, Ronda 6).
- **Lo que se concluyó.** Con 60/60 (F = 23/240) y 60/90 (eliminado por la exigencia del §3.4), la entrega afirma que la vía del potasio «ya se probó en la ronda 6 y no bastó» (`ENTREGA-FULL.md:18`). No es cierto en el sentido fuerte: se probaron los dos valores menos favorables según el propio diagnóstico.
- **Agravante.** Seki es otra clase de célula, y el equipo la pondera ×0,5 por ser «el supuesto más frágil» (`matematicas-fase3-regla.md`, §2), pero aquí se usó como filtro para elegir finalistas.

### 3.6 «No se puede» no está demostrado — GRAVE (de interpretación)

- **Lo que se ha hecho.** Una afirmación de inexistencia («ningún modelo con datos reproduce la 3C») exige recorrer todo el espacio permitido o dar un argumento analítico. Aquí hubo:
  - rejillas discretas y pequeñas (≈ 1 500 puntos en total, en espacios de 10 o más dimensiones);
  - varios ganadores en el borde de su rejilla: g_r = 4, g_Kdr 30 y τ 20 ms (`ENTREGA-FULL.md:107–110`); la regla permite ampliar una vez y «se informa, no se amplía»;
  - filtros duros (§3.4) y preselección por otra célula (§3.5);
  - ningún optimizador continuo, ningún análisis de sensibilidad o de identificabilidad, y ninguna continuación de bifurcaciones (no he encontrado nada parecido en `informes/`, `matematicas/` ni `METODO.md`).
- **El mejor argumento que tienen.** El de la ventana de sodio (L-12, §14.34) es cualitativo y sólido para la zona proximal. La zona distal lo esquiva en parte, y entonces aparece el bloqueo por despolarización, que es justo lo que el potasio no inactivante podría resolver (§3.5).
- **Formulación honrada:** «Con las cinéticas de sodio medidas en ovocito y otras células, los valores probados y estas exigencias, no ha salido.» La entrega lo dice a medias (L-08), pero el punto 4 de las «cinco frases» lo vuelve a dar por demostrado.

### 3.7 Identificabilidad: demasiado modelo para tan poco dato — MODERADA, estructural

- **El dato.** Una sola célula, 8 disparos, la corriente del escalón sin conocer (40, 50 o 60 pA), la duración dudosa (3 o 5,8 s) y el sello deducido.
- **El modelo.** El motor 3 tiene 177 compartimentos y entre 14 y 17 grados de libertad (gdl, números o elecciones ajustados) declarados, más muchos supuestos fijos: Ri, Cm, radio mínimo y reparto de canales.
- **Qué falta.** No hay ningún estudio de qué combinaciones de parámetros determina de verdad la 3C. Probablemente solo unas 4 o 5 cosas: el pasivo, la meseta, el primer disparo, el número de disparos y la pausa. Con tan poco dato, el modelo grande no puede quedar determinado, y los fallos se «mueven» de una diana a otra entre rondas, como ellos mismos describen (`matematicas-junta-final.md:68`).
- **Varianza entre células.** La verosimilitud solo usa la variabilidad del ruido entre semillas, no la que hay entre células. Un modelo con poca varianza queda penalizado por desvíos pequeños, como D5 o el reposo. Es un error de modelado estadístico de grado medio.

### 3.8 Selección de la neurona entregada — GRAVE (consecuencia)

- **Lo que se entrega.** Un modelo que dispara a los 2 ms, 39 veces, sin pausa y con la meseta 5 mV baja (`ENTREGA-FULL.md:9`, `:48–51`). Es así porque la regla «Puntuación global + suelo» lo permite, aunque el propio equipo escribió que «no es entregable» (L-11).
- **Lo que haría una regla bien construida.**
  - Exigir antes los rasgos cualitativos clave, uno detrás de otro (orden lexicográfico): el primer disparo entre 0,05 y 0,5 s y entre 4 y 16 disparos. Eso ya existe como §14.33, pero solo sirve para poner una etiqueta.
  - Después, puntuar con una distancia continua: por ejemplo, una Poisson para los recuentos, o la distancia en z sin suelo con una cota razonable.
- **Ejemplo.** Con una Poisson, log P(8 | media 39) ≈ −20,3 y log P(8 | media 1) ≈ −11,6. Solo en D10, el r4 saca 8,7 puntos de ventaja (5,2 con su peso de 0,6), más que toda la diferencia actual.

### 3.9 Detalles menores

- Hay dos adendas «11a» escritas a la vez (§14.51) y se resolvió con «manda la del matemático». Funciona, pero indica que el mismo documento tiene dos dueños.
- El ruido «de sinapsis» tiene su potencial de inversión E_n en −101,8 mV, fuera del margen −90…0 que fijaron (`ENTREGA-FULL.md:101–105`). Es un parámetro de ajuste en el borde que se declaró y se aceptó. Debería contar como ⚪ con gdl.

---

## 4. ¿Merece la pena volver a mandar al equipo con reglas nuevas, o hay algo mejor?

**Respuesta corta: no tal cual, con más rondas del mismo tipo. Sí, con una tarea distinta, corta y en este orden.**

Las razones:
- Otra ronda de «rejilla + regla + adenda» rinde cada vez menos: cada ronda cuesta más penalización y vuelve a usar la misma figura.
- Pero el trabajo tampoco está agotado. Hay tres huecos concretos y baratos: el árbitro sesgado (§3.1–3.3), las exclusiones por centésimas (§3.4) y la vía de g_Kdr 150–250 sin probar (§3.5).

Lo que propongo:

1. **Arreglar el árbitro sin simular (unas horas, coste de máquina casi nulo).**
   - Puntuar a todos con las mismas dianas, o quitar la constante −ln σ de las continuas.
   - Usar una distancia continua para los recuentos y tolerancia de medida en las exigencias.
   - Contar los gdl de la historia de la fase 1.
   - Volver a puntuar las semillas existentes. Mi guion ya lo hace en segundos.
   - Si con eso cambia el orden, la entrega actual cambia sin una sola simulación nueva.
2. **Cambiar la pregunta: de «¿sale con lo medido?» a «¿qué haría falta?».**
   - Hacer un ajuste exploratorio declarado, en el que los parámetros mal medidos (inactivación lenta del sodio entre −40 y −20 mV, g_Kdr de la zona, distancia de la zona, corriente del escalón) se mueven dentro de márgenes amplios y biológicamente posibles.
   - Usar un optimizador global (por ejemplo, CMA-ES, que busca en muchas direcciones a la vez) o inferencia basada en simulación, sobre el modelo reducido de 2 o 3 compartimentos, no sobre el árbol de 177. Así cabe en el servidor o en el PC.
   - El resultado no es un parche, sino un **mapa de requisitos**, por ejemplo: «la 3C solo sale si la τ de inactivación lenta a −30 mV es mayor que X» o «si g_Kdr en la zona es mayor que Y».
   - Cada requisito es una predicción que se puede refutar y que Wilson o la literatura pueden confirmar o tumbar. Es justo lo que pide la regla de Alberto: predecir lo no medido con hipótesis refutables.
   - Si el optimizador, con todo libre dentro de lo biológico, tampoco reproduce la 3C, entonces sí habrá un «no se puede» demostrado de verdad.
3. **Para la red, que es lo urgente, usar un sustituto fenomenológico pequeño y honesto.**
   - Por ejemplo, un integra-y-dispara con adaptación de dos escalas, al estilo de la `matematicas-dinamica.md` §2 que ya escribieron. Se ajusta a los rasgos de la 3C con pocos parámetros y se etiqueta como tal.
   - La fase 1 actual es casi eso, pero mal ajustada (dispara a los 2 ms): el problema está en el ajuste, no en la forma del modelo.
4. **Pedir los datos en paralelo** (`entrega-5-datos-y-pdf.md`): la corriente del escalón y registros a varias corrientes. Es lo que más reduce la incertidumbre, y solo puede hacerlo Alberto.

---

## 5. Cómo mejoraría al equipo (concreto)

1. **Un estadístico «abogado del diablo» con un único encargo:** antes de congelar cada regla, puntuar modelos de juguete conocidos, uno muy malo, uno malo y uno bueno, y comprobar que la regla los ordena bien. El suelo, que hace empatar «muy mal» con «mal», se habría visto en 10 minutos.
2. **Toda exigencia lleva una tolerancia igual a su error de medida.** Ninguna igualdad exacta con datos digitalizados. Debería quedar escrito en METODO.md.
3. **Prohibido preseleccionar con un dato secundario** (Seki, ×0,5) los candidatos que propone un diagnóstico sobre el dato principal. Si el diagnóstico dice que un valor es prometedor, ese valor se corre.
4. **Una regla de bordes automática:** si el ganador cae en el borde de la rejilla, se amplía. «Se informa, no se amplía» deja preguntas abiertas que después se presentan como cerradas.
5. **Tres frases distintas para las conclusiones negativas:**
   - «no ha salido» (búsqueda limitada);
   - «no puede salir si…» (argumento de forma, como el de la ventana de sodio);
   - «no puede salir» (búsqueda exhaustiva u optimizador global).
   El revisor debería exigir la etiqueta.
6. **Menos ceremonia y más herramienta.**
   - Hay 62 revisiones, más de 30 adendas y unas 120 copias de seguridad, pero ni un optimizador ni un análisis de sensibilidad.
   - Dedicar una parte del presupuesto de simulaciones a herramientas matemáticas estándar: sensibilidad local (cuánto mueve cada parámetro cada diana), continuación de bifurcaciones del compartimento de la zona de disparo (dónde aparece y desaparece el bloqueo según g_Kdr y la corriente) y un optimizador global sobre el modelo reducido.
7. **Un solo dueño por documento normativo.** Nada de dos adendas «11a» en paralelo.
8. **Nombres de archivo únicos por corrida de puntuación**, con fecha o sha, para que la sensibilidad no sobrescriba la puntuación que decide (§3.2).

---

**Archivos de esta revisión:**
- `revision-externa/02-juez-matematico.md`: este informe.
- `revision-externa/02-juez-matematico-recalculo.js`: vuelve a puntuar sin simular y reproduce sus cifras. Se usa así: `node revision-externa/02-juez-matematico-recalculo.js banco/registros/fase3/modelos_final.json --reposo -61.8`, con `F1REPOSO=1` y `SUELO=-6.9` como variantes.
