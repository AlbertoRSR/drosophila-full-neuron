# Revisión externa 05 · Juez programador

*26/11/2026. Perfil: programador sénior de código científico (simuladores numéricos, reproducibilidad, pruebas, rendimiento). Solo he leído el trabajo del equipo. Las pruebas que he hecho están en `/tmp/claude-1000/-home-alberto/9e2d5a4b-b58a-40d8-abe4-5c5573cf7222/scratchpad/juez-prog/`: son dos scripts pequeños, lanzados con `nice` y `timeout`, y ninguno ha pasado por la cola del PC.*

**Siglas y nombres que uso:**
- **3C:** la Fig. 3C de Barth-Maron 2023, el registro real de la Full (una sola célula, 8 disparos).
- **Motor 1 o «fase 1»:** el motor de la red con la Full de umbral, que no dibuja el disparo.
- **Motor 2:** la Full con 3 compartimentos y canales iónicos de verdad (`motor2/full2.js`).
- **Motor 3:** la Full con su árbol real de FlyWire, reducido a 177 tramos (`motor3/full3.js`).
- **Banco:** los scripts que simulan los experimentos y los miden.
- **LL:** log-verosimilitud, la medida de lo bien que cuadra cada diana.
- **gdl:** grados de libertad, es decir, números que se pueden ajustar.
- **Semilla:** el número que fija el ruido aleatorio. Con la misma semilla sale la misma simulación.
- **sha:** la huella de un archivo. Si cambia una sola letra, cambia la huella.
- **Hines:** el método exacto y rápido para resolver los voltajes de un árbol de compartimentos.
- **Crank-Nicolson (θ = 0,5):** el método de integración en el tiempo que usan.
- **X4:** la prueba de la Full dentro de la red.

---

## 1. Resumen en 10 líneas (sin tecnicismos)

1. Los simuladores están bien hechos por dentro. He comprobado la aritmética, las unidades y el método de cálculo, y no he encontrado errores de cuentas.
2. Los resultados se pueden repetir. He recalculado la puntuación final y sale lo mismo que en el informe (−47,36 y −52,24).
3. Lo que falla no es el código: es el planteamiento. El equipo construyó una regla de puntuación y luego la regla eligió una neurona que se ve mal a simple vista: dispara a los 2 ms (la real tarda 0,17 s) y 39 veces (la real, 8).
4. La regla tiene sesgos pequeños, y todos van a favor de la fase 1. Ninguno cambia el ganador, pero agrandan la ventaja.
5. Lo más grave es de enfoque. La prueba en la red se hizo el último día, y dice que la Full falla en la red por culpa de la red, no de la Full. Se pasaron días puliendo una pieza aislada que no podía arreglar lo que Alberto necesita.
6. Se gastaron unas 3 800 simulaciones (≈ 238 horas de PC), 11 enmiendas a la regla (las «adendas»), 62 revisiones y un diario de 196 KB. Hubo más trabajo de papeleo que de ingeniería.
7. El orden de archivos es frágil. No hay control de versiones: en su lugar hay 801 copias `.bak` (50 MB) y casi 4 000 resultados en una sola carpeta. Un archivo de puntuación se sobrescribió con otra versión.
8. Lo entregado (la fase 1) es casi lo que ya había en la red. En la práctica, 5 días han dejado la red igual que estaba.
9. No merece la pena volver a mandar al mismo equipo, con el mismo formato y reglas nuevas.
10. Es mejor un encargo corto y distinto: primero averiguar por qué falla la red, y después contestar con un método automático si existe alguna Full posible con los datos que hay.

---

## 2. Qué veo bien

| Qué | Prueba |
|---|---|
| **Cálculo del árbol correcto.** El método de Hines está bien escrito. | Lo he comparado con una resolución directa en el árbol real de 177 tramos: diferencia máxima 1,1·10⁻¹⁶, es decir, exacto (`juez-prog/hines_test.js`). |
| **Unidades correctas.** | La conductancia axial `gax = 1000/(Ri·intA·1e-2)` nS (`motor3/full3.js:56`) equivale a 10⁵/(Ri·∫dx/A), que es lo correcto con Ri en Ω·cm y la longitud en µm. La capacidad `C_pF = Cm·área·1e-2` (`full3.js:44`) también lo es. Recalculada: 594,98 pF, que es el valor declarado (595). |
| **Integrador comprobado.** Usan Rush-Larsen para las compuertas y Crank-Nicolson en el árbol. | Han hecho la prueba de paso a mitad: de 0,025 a 0,0125 ms el resultado no cambia, con disparos emparejados por semilla. Además compararon con Euler implícito y decidieron con datos (`motor3/CAMBIOS-MOTOR3.md`, apartados M3-3 y «M3-3 estadística»). Es un trabajo de buen taller. |
| **Los tres motores son coherentes entre sí.** Cada motor nuevo reproduce al anterior cuando se le apagan las piezas nuevas. | Motor 3 con 3 compartimentos frente a motor 2: 9·10⁻¹¹ mV (`motor3/m3_1.log`). Motor 2 frente al motor real: idéntico bit a bit, también en la red (`motor2/igualdad_I0a.log`, `motor2/igualdad_red.log`: IGUALDAD_RED_OK). |
| **Azar reproducible.** El generador tiene semilla y las semillas están emparejadas entre modelos. | El generador es `azar(s)` (mulberry32, `banco/f2/f2lib.js:57`). Las corridas usan las semillas 1…30 y la calibración, 1001…1004. |
| **Cada resultado guarda la versión del código.** | `SHAS()` guarda el sha de full2, de la tabla, de full3, del árbol y de los parámetros (`f2lib.js:8`, `motor3/banco3.js:16`). Así se sabe con qué código salió cada resultado. |
| **Puntuación recalculable.** | La he recalculado en mi carpeta, con `--reposo -61.8`, y sale exactamente la tabla de `banco/registros/fase3/final.md` (−47,36 / −52,24 / −53,18 / −53,70…). |
| **Honradez.** | Los fallos están en primer plano en `ENTREGA-FULL.md`. Los supuestos ⚪ están listados, y lo que se decidió viendo resultados está declarado. |
| **Diagnóstico físico útil.** | `informes/ingenieria-junta-final.md` §1 explica con números por qué el motor 3 da un solo disparo: el sodio de la zona de disparo se queda inactivado porque el voltaje se mantiene alto (bloqueo por despolarización, h ≈ 0,06). Lo prueba quitando y poniendo piezas de una en una. Es el mejor documento técnico de todo el trabajo. |
| **Validación de la reducción del árbol.** | El árbol reducido (177 tramos) se comparó con el completo (121 671 nodos): error < 2 % en la resistencia de entrada y en el escalón (`motor3/m3_0_164.log`). |

---

## 3. Qué veo mal o dudoso

### 3.1 · GRAVE · Se eligió y se entregó un modelo que falla lo básico
- **Qué pasa:** la regla da como ganadora a la fase 1, con el primer disparo a 0,002 s (real 0,169) y 39 disparos (real 8).
  - El suelo de −4,1 por diana (`banco/f3/puntuacion.js:18`) hace que fallar por mucho cueste lo mismo que fallar por poco.
  - El ganador lo decide la penalización por número de piezas, no el parecido con la real. Lo reconoce el propio matemático: −36,26 frente a −35,8 sin penalizar (`informes/matematicas-junta-final.md` §1).
- **Contradicción interna:**
  - `LECCIONES.md` L-11 dice que la fase 1 «gana por puntuación pero NO es entregable».
  - `ENTREGA-FULL.md` la entrega y la recomienda para la red.
  - El §14.33 del PLAN permite entregarla como «mejor hasta ahora», pero esa misma regla mandaba entonces abrir otra ronda.
- **Lo que debería haber:** filtros de sentido común ANTES de la puntuación (primer disparo entre 0,05 y 0,5 s; entre 4 y 16 disparos). Si ningún modelo los pasa, la respuesta honrada es «no hay Full válida», no «gana el menos malo».

### 3.2 · GRAVE (de enfoque) · La prueba en la red se hizo al final, y dice que el problema está en la red
- `banco/registros/fase3/x4.md` es del 26/11, el último día. Dice:
  - con la fase 1, la Full da 18–47 Hz en reposo;
  - la Full actual del motor real da 26–46 Hz;
  - el motor 3 da 0 Hz con olor.
- Ya en `LECCIONES.md` L-24 (PLAN §14.9, día 23) el equipo sabía que en la red las Full fallan «por la red y no por estos arreglos».
- **Consecuencia:** el objetivo que de verdad le importa a Alberto (reposo ≈ 0 Hz y 84–100 Hz con olor) no podía cumplirse optimizando la célula aislada contra una sola figura. Esto debió verse el primer día, con una prueba de red de 10 minutos.

### 3.3 · MEDIA · La puntuación tiene sesgos que favorecen a la fase 1
No cambian el ganador, pero inflan su ventaja:
- **La diana del reposo (adenda 6) no se aplica a la fase 1:**
  - `puntuacion.js:46`: `if (REPOSO != null && !m.reposoConstruccion)`, y la fase 1 lleva `reposoConstruccion: true` en `modelos_final.json`.
  - Como la LL de una normal nunca es 0, aunque se acierte (con error ±3 mV, el máximo es −ln(3·√(2π)) ≈ −2,0), **el motor 3 pierde 2,08 puntos por acertar el reposo** (−62,9 frente a −61,8) y la fase 1 no pierde nada.
  - Comprobado: el motor 3 r4 pasa de −50,16 sin la adenda 6 a −52,24 con ella.
  - El informe dice «gana con y sin la adenda 6». Es cierto, pero la adenda no es neutral.
- **La penalización de la fase 1 no cuenta su propia búsqueda:**
  - Se le cobran 9 continuos + 1 + ln 3 = 11,1 (`puntuacion.js:71`).
  - La fase 1 salió de las búsquedas H8–H13: `banco/h12_combos.txt` tiene 60 combinaciones y hay 1 058 registros en `banco/registros/h12/`.
  - A los motores 2 y 3 sí se les cobra cada bifurcación (ln 31, ln 33…).
- **Las dianas no son las mismas para todos:**
  - la fase 1 no tiene anchura ni altura del disparo (NaN, que va al suelo);
  - el reposo solo puntúa en unos modelos.
  - Comparar sumas de LL con conjuntos de dianas distintos no es comparar lo mismo.

### 3.4 · MEDIA · Reproducibilidad de los archivos
- **Un resultado sobrescrito:**
  - `banco/registros/fase3/modelos_final_adenda6_puntuacion.json` (19:43) dice −54,26 para el motor 3 r4, mientras que `final.md` y `ENTREGA-FULL.md` dicen −52,24.
  - Lo he reproducido: −54,26 sale con `--reposo -74.8` y −52,24 con `--reposo -61.8`.
  - Causa: el nombre del archivo de salida no lleva el valor del reposo (`puntuacion.js:79`), así que la segunda corrida pisó a la primera.
  - El número del informe se puede recuperar, pero el archivo guardado no lo respalda.
- **Sin control de versiones:**
  - la carpeta no es un repositorio git (un programa que guarda cada versión del código con su historia);
  - en su lugar hay 801 copias `.bak` (≈ 50 MB), una para cada edición;
  - el PC de Alberto llegó a intentar leer un `.bak` (`parametros-full2.json.bak-20261123-0028`, fallo en `remoto/hechos/`).
- **Lo que guardan los trabajos del PC:**
  - cada trabajo guarda el script y sus variables (`remoto/remoto.py:19`), pero no la versión del código con la que se ejecutó;
  - si alguien edita un archivo mientras hay trabajos en cola, el PC ejecuta la versión nueva;
  - los sha que guarda el propio script mitigan esto en el banco, pero no en todos los scripts.
- **Trabajos fallidos:** 96 de 3 803 fallaron. 35 se deben a rutas de Windows sin permiso (`motor/h10_grupos.js`), que es un error de montaje repetido.
- **Desorden:** 3 956 archivos en una sola carpeta (`banco/resultados/`), sin un índice de qué corrida produjo qué.

### 3.5 · MEDIA · Motores a medida, difíciles de revisar, y validados solo contra sí mismos
- Han escrito tres simuladores propios en JavaScript (`full2.js` 469 líneas y `full3.js` 286), con líneas de hasta 354 caracteres y varias instrucciones por línea. `puntuacion.js` llega a líneas de 759 caracteres. Un revisor humano no puede leer esto con garantías.
- La validación de la morfología (M3-0) compara el árbol reducido con el completo, pero **calculado con su propio código**. No hay ninguna comparación con un simulador establecido (NEURON, Arbor o Brian2: programas públicos muy probados para simular neuronas), que es lo normal en neurociencia computacional.
- `motor3/banco3.js:13` sustituye `fs.readFileSync/writeFileSync/existsSync` para TODO el proceso, cambiando las rutas con una expresión regular. Funciona, pero es un truco frágil: cualquier lectura de `resultados/f2…` se desvía sin avisar.
- **Detalles menores:**
  - el ruido y la corriente del sello se calculan una vez por ms y se mantienen fijos dentro de ese ms (`f2lib.js:105`), con un paso de integración de 0,025 ms. Es aceptable, porque el ruido es lento (τ 20–40 ms), pero no está declarado como aproximación;
  - el ruido sináptico de la ronda 5 permite conductancias negativas, que no existen físicamente. El propio equipo lo midió con `motor3/fisico3.js`.

### 3.6 · MEDIA · Tiempo y simulaciones malgastados
- **Simulaciones en el PC:** 3 803 trabajos, ≈ 238 horas sumando la duración de cada trabajo. 2 993 de ellos solo el 22/11, sobre todo mallas de la fase 1 y 2, muchas acabadas en «obsoletos».
- **Papeleo:**
  - 11 adendas a la regla, 62 revisiones y 86 archivos de reglas en `banco/examen/reglas/`;
  - un PLAN que llega al §14.52;
  - un DIARIO de 196 KB con 10 copias.
  - El esfuerzo en regular el proceso superó con mucho al de entender la física.
- **Búsquedas que una cuenta rápida habría evitado:**
  - el conflicto de fondo («con el sodio medido, la meseta de −24 mV no puede disparar; con más sodio, el pasivo a 40 pA es imposible») se vio en el motor 2 y se repitió en las rondas 3b, 3c, 4, 5 y 6 (`matematicas-junta-final.md` §3);
  - ejemplo: la ronda 3b se lanzó con el ingeniero prediciendo por escrito 0 disparos, y dio 0 en 240 semillas (PLAN §14.34 y §14.39).

### 3.7 · BAJA · Sobre «arreglar el motor real» como paso 1
- El error de B y E escalados con 1/R existe, pero **no actúa en la red de uso**: nadie cambia allí la resistencia (`informes/tecnico-motor-real-f3.md` §2, `LECCIONES.md` L-23).
- Para usar la fase 1 con A en nS sí hace falta el cambio, pero no corrige ningún comportamiento actual de la red. No se debe vender como un arreglo.

---

## 4. ¿Volver a mandar al equipo con reglas nuevas, o hay algo mejor?

**Mi respuesta: no repetiría el mismo formato. Hay una opción mejor, en dos pasos cortos.**

**Por qué no repetir:**
1. **El cuello de botella no es el código ni las reglas: son los datos y el enfoque.** Hay una sola célula con 8 disparos, y no se sabe si el escalón era de 40, 50 o 60 pA. Tres motores distintos chocan con el mismo conflicto físico. Más reglas producirían más adendas, no una Full mejor.
2. **El objetivo útil para Alberto es la red, y ahí el fallo es de la red** (§3.2). Ninguna ronda sobre la célula aislada lo arregla.
3. **El coste del proceso es desproporcionado:** 9 agentes, 62 revisiones y 3 800 simulaciones para elegir entre «39 disparos al instante» y «1 disparo».

**Lo que haría en su lugar:**
- **Paso A (lo primero, barato): diagnóstico de la red.**
  - Medir qué corriente le llega a cada Full en reposo en la red (excitación, inhibición, uniones eléctricas) y por qué la lleva a 18–47 Hz.
  - Si la causa es la entrada de la red (pesos, ruido de fondo, la fuga del sello copiada al modelo de red…), se arregla allí, y cualquiera de las Full se comportaría mejor.
  - Lo haría un solo agente con la red y la prueba X4 que ya existen (`banco/f3red/red_candidato.js`).
- **Paso B (acotado): ¿existe alguna Full posible con los datos?**
  - Usar el motor 2, que es barato (≈ 0,4 s por cada 3C), y un **método automático de búsqueda**. Por ejemplo, CMA-ES (un optimizador estándar) o inferencia basada en simulación (SBI: una herramienta que deduce qué parámetros son compatibles con unos datos).
  - Cada parámetro solo puede moverse dentro de su margen medido, y hay que pasar los filtros de sentido común de §3.1.
  - La pregunta es de sí o no, en horas y no en días:
    - **si no existe**, falta un mecanismo o un dato, y se pide a Wilson (como ya propone `informes/entrega-5-datos-y-pdf.md`);
    - **si existe**, se comprueba después con el árbol (motor 3), validado contra NEURON.
- **Mientras tanto, para la red:** usar una Full **fenomenológica declarada**, es decir, un modelo que imita el comportamiento sin pretender explicar el mecanismo. Ajustada a lo que la red necesita y con la etiqueta «no mecanística». Es más honesto que llamar «mejor» a una fase 1 que dispara a los 2 ms.

---

## 5. Cómo mejoraría al equipo (concreto)

1. **Equipo pequeño:** 2 o 3 agentes (un ingeniero que programa y simula, un biólogo que da los márgenes de los datos y un revisor) en vez de 9. Con un revisor basta para frenar parches.
2. **La prueba de integración el primer día:** antes de afinar una pieza, se mide si mejorarla cambia lo que Alberto quiere (la red). Si no lo cambia, se para y se avisa.
3. **Filtros de sentido común antes de puntuar:** número de disparos, primer disparo y reposo como condiciones que se aprueban o se suspenden. La puntuación solo ordena a los que aprueban, y **todos los modelos se puntúan con las mismas dianas**. La LL se mide respecto a un modelo perfecto, para que añadir una diana no castigue a quien la acierta.
4. **Un estudio de viabilidad antes de las mallas:** una cuenta rápida (diagrama de fases o búsqueda automática en el motor barato) que diga si el conflicto «meseta excitable frente a pasivo posible» tiene solución. Se hace antes de lanzar ninguna ronda en el motor caro.
5. **Presupuesto con criterio de corte desde el principio:** por ejemplo, 300 simulaciones y 2 días. Si se acaban sin un modelo que pase los filtros, se cierra con «faltan datos». El equipo puso ese corte al final (adenda 11). Tiene que estar en la misión.
6. **Higiene de código:**
   - un repositorio git en vez de copias `.bak`;
   - cada resultado en su propia carpeta, con un manifiesto (archivo que dice qué corrida lo produjo: versión del código, variables, semillas, fecha);
   - nombres de salida que incluyan todos los argumentos, para que nada se sobrescriba;
   - la cola del PC guardando la versión del código de cada trabajo y rechazando trabajos si el código cambió mientras esperaban.
7. **Código legible y con pruebas automáticas:** una instrucción por línea, funciones cortas, y una orden (`npm test`) que pase las pruebas de igualdad, de paso de tiempo y de Hines en un minuto.
8. **No escribir simuladores propios si existe uno probado:** usar NEURON o Arbor para el árbol, o al menos validar contra ellos el pasivo y un disparo. El motor propio solo para lo que la red necesita (velocidad, integración).
9. **Menos papel, más física:** un diario breve y un único documento de decisiones (no PLAN, adendas y reglas por separado). Lo que se lee al empezar cada sesión debe caber en una página.

---

**Pruebas del juez:**
- `/tmp/claude-1000/-home-alberto/9e2d5a4b-b58a-40d8-abe4-5c5573cf7222/scratchpad/juez-prog/hines_test.js`: método de Hines frente a la solución directa, y la capacidad total.
- `/tmp/claude-1000/-home-alberto/9e2d5a4b-b58a-40d8-abe4-5c5573cf7222/scratchpad/juez-prog/mf_-61.8_adenda6_puntuacion.json` y `mf_-74.8_adenda6_puntuacion.json` (misma carpeta): la puntuación final recalculada con los dos valores del reposo.
