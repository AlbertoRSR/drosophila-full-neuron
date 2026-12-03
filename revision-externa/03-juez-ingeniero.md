# Revisión externa 03 · Juez ingeniero (sistemas, control, circuitos equivalentes, verificación y validación)

*26/11/2026. Solo lectura sobre el trabajo del equipo. No he lanzado simulaciones: solo he leído archivos y he sumado los tiempos de la cola del PC con un script pequeño (`nice`, tope de 60 s).*

**Siglas que uso:**
- **Full:** lLN2F_b, neurona 7178.
- **3C:** Fig. 3C de Barth-Maron 2023, el registro de una sola Full con un escalón de corriente.
- **SIZ:** zona donde nace el disparo (en inglés, *spike initiation zone*).
- **Na:** sodio; **h∞ / s∞:** fracción del sodio disponible (no inactivado) a cada voltaje, para la inactivación rápida y la lenta.
- **V½:** voltaje al que la mitad del canal está inactivado.
- **V&V:** verificación (¿el programa calcula bien lo que dice?) y validación (¿lo que calcula se parece a la realidad?).
- **gdl:** grados de libertad, es decir, números que se ajustan.
- **LL:** log-verosimilitud, la puntuación que usó el equipo.

---

## 1. Resumen en 10 líneas, sin tecnicismos

1. El equipo ha sido muy ordenado y honrado. Ha construido tres versiones de la neurona y ha comprobado bien que los programas calculan lo que deben.
2. Ninguna de las tres reproduce el registro real. La que entregan dispara 39 veces donde la real dispara 8. La «buena por dentro» dispara solo 1 vez.
3. El fallo de fondo no es de programación. Es de planteamiento.
4. El registro real enseña algo que las piezas usadas dicen que es imposible: la neurona da disparos grandes estando a −24 mV.
5. Eso, más que un hueco en los datos, es una medida. Dice que en la Full el sodio funciona a voltajes algo distintos de los de los artículos (medidos en otras células).
6. Las reglas «anti-parche» prohibían sacar ese dato del propio registro, y el equipo se pasó días buscando en otros artículos un número que el registro ya da.
7. Además, el dato que mejor delataba el fallo (la altura del disparo, unos 28 mV en la real y 1 mV en el modelo) se dejó fuera de la puntuación.
8. La puntuación tenía un tope que castiga igual 39 disparos que 1. Por eso «ganó» el peor modelo físico.
9. Mucho esfuerzo se fue en papeleo (62 revisiones, 86 reglas selladas) y poco en el análisis de ingeniería que habría señalado el problema el primer día.
10. Recomiendo no volver a lanzar el mismo equipo tal cual. Sí recomiendo una misión corta y distinta, con un equipo pequeño, que permita estimar declarando 1–2 números del sodio a partir del registro y los compruebe con datos apartados. Antes conviene escribir al laboratorio de Wilson y revisar la red, que hoy falla igual con cualquier Full.

---

## 2. Qué veo bien

| # | Qué | Prueba |
|---|---|---|
| B1 | **Verificación de los motores, de nivel profesional.** Usan igualdad bit a bit al apagar la pieza nueva (también en la red), prueban la convergencia con el paso de tiempo (P2) y comparan el árbol reducido de 177 compartimentos con el completo de 121 671 nodos: la resistencia de entrada (Rin) se desvía un 0,6–1,7 % y el escalón ≤ 1,8 %. | `motor3/CAMBIOS-MOTOR3.md` (apartado «Pruebas», M3-0); `PLAN.md` §13.12 (P0–P3; P2 falla por mal condicionamiento del instante del disparo, y lo explican bien) |
| B2 | **Han hecho bien el presupuesto de errores de los datos.** Han visto que la 3C es una sola realización con ruido, que la escala de tiempo tiene un conflicto 3 s / 6 s (factor 2), que no se sabe la corriente del escalón (40/50/60 pA) y que la corrección de unión líquida (el desfase de voltaje entre pipeta y baño) es de −13 ± 4 mV. Usan 30 semillas y piden que la real caiga dentro del 5–95 % del modelo. | `informes/ingenieria-precision.md:11-27, 69-99` |
| B3 | **La réplica del protocolo es cuidadosa.** El sello de la pipeta se modela como una fuga a 0 mV que deja a la célula en −46. La resistencia total (con los canales incluidos) se calcula sin contar nada dos veces. El I·Ra (la caída de voltaje en la resistencia de acceso de la pipeta) se acota en ≤ 1,5 mV con Gouwens y Wilson. La temperatura se trata con una regla Q10 fijada antes (Q10: cuánto se aceleran los procesos por cada 10 °C) y se comprueba que no hace falta corregir ninguna fuente. | `informes/fuga-calculada.md:20-60`; `DIARIO.md:227-228`; `informes/revision-36-montaje-motor2.md:35` |
| B4 | **El diagnóstico físico final es correcto y está bien hecho.** Quitan y ponen piezas una a una y ven que el disparo único es un bloqueo por despolarización (h ≈ 0,06 a −23 mV), no la inactivación lenta s ni la pieza A. | `informes/ingenieria-junta-final.md:11-45` |
| B5 | **La morfología es real.** El árbol sale de FlyWire, con las 19 228 sinapsis colocadas en su sitio y los artefactos de la malla del soma quitados y declarados. | `motor3/CAMBIOS-MOTOR3.md` (supuestos 1, 7 y 8) |
| B6 | **El uso de la cola del PC funcionó.** Hubo 3 802 trabajos, unas 238 h de PC, una mediana de 48 s por trabajo y 96 fallidos (2,5 %). Tras el apagón del 22/11 pusieron tandas ≤ 16 (≤ 8 en el motor 3) y no se ha repetido. | conteo de `remoto/hechos/*.json`; `LECCIONES.md:60` |
| B7 | **Honradez en la entrega.** Dicen en primer plano que la fase 1 «no gana por parecerse más a la real» y que la zona a 200 µm es casi un parche. | `informes/ENTREGA-FULL.md:7-14, 101-103` |

---

## 3. Qué veo mal o dudoso

Gravedad: **ALTA** = explica por sí solo el fracaso · **MEDIA** = costó mucho tiempo o sesga la decisión · **BAJA** = mejora menor.

### M1 · ALTA. El problema se trató como «faltan datos» cuando era un problema de identificación que el propio registro resuelve

- **El conflicto lo escribe el propio equipo:** «con las curvas de sodio medidas, en la meseta de −24 mV el sodio está inactivado y la zona no dispara nunca; con más sodio disponible el pasivo se hace imposible» (`LECCIONES.md:32`; `PLAN.md` §14.39).
- **Pero la real dispara desde esa meseta, y con disparos grandes.** Los picos llegan a +3,1 … +7,9 mV, es decir, 27–31 mV sobre −23,4 mV, sin que los tardíos se encojan (`informes/tabla-dianas.md:122`; `informes/matematicas-fase2-regla.md:401`).
- **Desde la ingeniería, eso es una medida del sistema:** a −24 mV, cerca del soma, esta célula tiene sodio disponible. Las curvas h∞/s∞ usadas vienen de ovocitos y de otras neuronas, y dan casi 0. La conclusión directa es que en la Full esas curvas están desplazadas a la derecha. Desfases de 5–15 mV entre un canal expresado en ovocito y el mismo canal en su neurona son habituales.
- **El propio biólogo lo propuso como explicación «más probable»:** «variante de Para propia de la LN con la activación y la inactivación desplazadas a la derecha… umbral "remarkably high" de NP2426 🟢» (`DIARIO.md:451`). Para es el gen del canal de sodio de la mosca.
- **Solo se probó la variante DmNav15** (de ovocito y elegida de una lista). Nunca se probó un desplazamiento único de V½, estimado con la 3C y Seki y validado con datos apartados.
- **La lista de parches de la fase 3 solo admitía desplazar la activación** («P5 V½ de m de Para −20/−30», `DIARIO.md:338`), no la inactivación. No encuentro en `banco/registros/fase3/final.md` que se probara ninguno de los parches P1–P5.
- **Consecuencia:** pasaron días buscando en la bibliografía un número que el registro ya contiene, con 5–6 comprobaciones efectivas disponibles (`ingenieria-precision.md:42-52`). Un solo parámetro bien elegido cabía de sobra.

### M2 · ALTA. El dato más discriminante, la altura del disparo en el soma (D14), quedó fuera de la decisión

- D14 se dejó «SIN APROBAR» y «no medible en el modelo» (`tabla-dianas.md:38, 97, 120-122`). Luego quedó como «cota inferior débil» (`matematicas-fase2-regla.md:100`).
- **En la puntuación final, D14 recibe el suelo en los dos modelos** (`matematicas-fase3-regla.md:191`). La fase 1 no dibuja el disparo y el motor 3 da ≈ 1 mV (`final.md:225`; `PLAN.md` §14.47: «D14 ≈ 1,4 mV»).
- **Un error de 20 a 1 en una magnitud eléctrica básica falsa la arquitectura**: un disparo nacido a 200 µm que llega al soma pasivo y muy atenuado. El ingeniero lo había predicho (`ingenieria-ronda4.md:38`: «×0,002–0,02 desde 250 µm»).
- Aun así, esa arquitectura se mantuvo tres rondas más (4, 5 y 6).
- **En V&V, la observación con más poder para tumbar un modelo es la primera que se mira, no la última.**

### M3 · ALTA. La función de puntuación no medía lo que importaba, y se obedeció aun sabiéndolo

- Cada diana puntúa max(LL, −4,1) (`matematicas-fase3-regla.md:201-204`). Ese suelo sale de tener solo 30 semillas, no de la física.
- **El efecto:** fallar por poco y fallar por mucho cuestan lo mismo. 39 disparos y 1 disparo pesan igual (`ENTREGA-FULL.md:12-14`).
- **Resultado:** «gana» el modelo que el propio director llama «MALO» (`PLAN.md` §14.31). Encima, la penalización por piezas (tipo AIC, con «+ ln 33» y similares) favorece al modelo más simple, aunque esté peor.
- **El argumento para integrar la fase 1 es circular:** «tiene el mismo patrón de fallos que la Full que ya usa el motor real» (`ENTREGA-FULL.md:24-27`). Parecerse a lo que ya falla no es un mérito.

### M4 · ALTA (en cuanto a utilidad). La prueba en red muestra que el cuello de botella no está en la Full aislada

- **Las tres Full fallan igual en la red** (la entregada, el motor 3 y la actual del motor real; `banco/registros/fase3/x4.md`).
- **La entrada de la red deja al motor 3 a −36 mV en reposo**, cuando la Full real reposa a −60/−62 in vivo.
- **Eso es un desajuste de interfaz:** los pesos sinápticos se pensaron para una neurona puntual del motor antiguo y se meten tal cual en un árbol de 177 compartimentos (`CAMBIOS-MOTOR3.md`, supuesto 8: «la entrada del motor se reparte con esos pesos»).
- **Mientras la red empuje así, ninguna Full aislada perfecta funcionará en la red.** Esa comprobación se hizo al final (26/11). Debió hacerse el primer día, con la Full actual, para saber si el objetivo aislado era el que limitaba.

### M5 · MEDIA. Orden de ataque invertido

**El orden correcto en ingeniería es:**
1. Fijar el dato de referencia: qué corriente, qué duración, puente, Ra, y si hay más células.
2. Fijar la estructura pasiva con la morfología, que existía desde el principio.
3. Hacer un análisis de la dinámica a mano (diagrama de fases en la meseta: ¿puede existir disparo repetido a −24 mV con estas curvas?).
4. Solo entonces lanzar mallas de simulación.

**Lo que se hizo:**
- **Fase 1:** motor de umbral, que no dibuja el disparo.
- **Fase 2:** 3 compartimentos.
- **Fase 3:** el árbol (`PLAN.md` §14.12, el 23/11).
- El análisis de «pliegue/Hopf» del matemático existe (`matematicas-fase2-bloqueo.md`), pero llegó tarde y no cambió las reglas.
- **El correo a Wilson** (los datos del punto 1) sigue siendo un borrador el último día (`entrega-5-datos-y-pdf.md`).

### M6 · MEDIA. Burocracia desproporcionada frente al trabajo técnico

- Para una neurona: 62 revisiones, 86 archivos de reglas sellados con sha256, 129 informes y «adendas» 1 a 11a.
- Hubo adendas duplicadas que había que desempatar (`PLAN.md` §14.15, §14.51) y penalizaciones logarítmicas discutidas (ln 8 → ln 2, §14.35-36).
- El control de parches es sano, pero aquí consumió el ancho de banda que debía ir al modelo. Y no impidió los defectos M1–M3, que son de diseño del experimento.

### M7 · MEDIA. Cadena de supuestos pasivos prestados

- **Pieza a pieza:**
  - C = 595 pF sale de un ajuste de 2 compartimentos con τ 66 ms prestado de otra neurona (MBON-α3);
  - de C se deduce Cm = 1,1955 µF/cm² dividiendo por la superficie de FlyWire, con un radio mínimo de 0,1 µm ⚪;
  - Ri se toma de las PN (164 Ω·cm);
  - Rm se despeja (`CAMBIOS-MOTOR3.md`, supuestos 2-4; `ENTREGA-FULL.md:85-90`).
- **El problema:** cada eslabón es razonable por separado, pero el resultado (la atenuación soma–SIZ) depende de todos a la vez y no se ha hecho un análisis de sensibilidad conjunto.
- **El dato que lo habría acotado es D14** (M2).

### M8 · MEDIA. Ruido no físico aceptado

- El potencial de inversión del ruido de conductancia sale en E_n −97,8 … −101,8 mV, fuera del margen que ellos mismos fijaron (−90…0) y más negativo que el del potasio (`ENTREGA-FULL.md:92-96`).
- Es una corriente sin soporte biofísico.
- En el examen sellado, la autocorrelación del ruido en reposo falla en los dos modelos (`ENTREGA-FULL.md:56-69`).

### M9 · BAJA. Varios ganadores en el borde de su malla

g_r = 4 (el máximo), g_Kdr 30 y τ 20 ms (`ENTREGA-FULL.md:98-100`). Que el mejor punto caiga en el borde indica que la malla no rodeaba el óptimo. Lo declaran, pero se debió ampliar antes de puntuar.

### M10 · BAJA. El objetivo de partida era inalcanzable tal como se escribió

- «Idéntica a una real, sin parches, que acierte un experimento desconocido» (`MISION.md:7-11`), con una sola traza de una sola célula digitalizada a 19 ms por píxel.
- **No hay información para identificar un modelo mecanístico completo.** El propio ingeniero lo cuantificó: «quedan ≈ 5–6 comprobaciones efectivas» (`ingenieria-precision.md:49`).
- Esto no es culpa del equipo, pero nadie lo dijo con esta claridad al principio.

---

## 4. ¿Merece la pena volver a mandar al equipo con reglas nuevas?

**No tal cual. Sí con una misión distinta, corta y de identificación. Y, antes, dos cosas que no son de la Full.**

**Razones:**
- **La parte de software está terminada y verificada** (B1). Rehacer motores no aporta.
- **La causa del fallo está localizada** (M1 y M2): el sodio disponible a −24 mV en la Full. Es un problema de 1 o 2 parámetros, no de arquitectura nueva. Volver a soltar a 9 agentes con las mismas reglas repetiría la búsqueda de un dato bibliográfico que no existe.
- **Para la red, la Full aislada hoy no es lo que limita** (M4). Aunque saliera perfecta, la red la pondría a −36 mV.

**Lo que haría, en este orden:**

1. **Alberto (no lo puede hacer nadie más):** enviar el correo de `informes/entrega-5-datos-y-pdf.md` §A.
   - Saber la corriente real del escalón, la duración (3 o 6 s) y si hay más células cambia las dianas por completo.
   - Cuesta un correo.
2. **Revisar la entrada de la red a la Full (otro equipo, o el principal).** Con la Full actual en la red, ¿qué conductancia tónica recibe en reposo? ¿Es compatible con un reposo de −60 mV? Si no, la integración fallará con cualquier Full.
3. **Misión corta de identificación (2–3 días, 3 agentes)**, sobre el motor 2 (3 compartimentos, rápido) y luego confirmada en el motor 3:
   - **Declarar ANTES dos números libres**, con su motivo biofísico (desfase entre ovocito y neurona): un desplazamiento ΔV de h∞ y s∞ del sodio, y la resistencia soma–SIZ (o la distancia de la SIZ).
   - **Calibrarlos con:** meseta + D7 (primer disparo) + **D14 (altura del disparo en el soma, como diana DURA)** + el umbral de Seki.
   - **Validarlos con lo que quede apartado:** D8–D10 (el tren de disparos), D15 (la caída al quitar la corriente), X2 y la autocorrelación del ruido.
   - **Estudiar la identificabilidad:** con un mapa de puntuación en la malla de los dos números, ver si el óptimo es un punto, una cresta o no existe. Si no existe, queda demostrado con números que la estructura es incorrecta, no «que faltan datos».
   - **Puntuación:** sin suelo que iguale errores grandes y pequeños. Usar el error en unidades físicas (disparos, mV, s), con el margen de error de cada dato.
4. **Si no basta, la alternativa pragmática:** un modelo reducido de comportamiento (por ejemplo, integrar-y-disparar adaptativo de 2 compartimentos) calibrado a declaradas. Es lo que hace la ingeniería cuando el fin es la red y los datos no permiten un modelo mecanístico completo. Se declara «modelo de comportamiento, no de mecanismo» y se valida con datos apartados.

---

## 5. Cómo mejoraría al equipo (concreto)

1. **Una «hoja de ingeniería del primer día» antes de cualquier malla** (≤ 1 día):
   - análisis de orden de magnitud y diagrama de fases a mano;
   - lista de las observaciones que pueden tumbar cada arquitectura, ordenadas por poder (aquí: D14, disparo desde −24 mV, reposo en red);
   - la arquitectura que falle una de ellas por un factor > 3 no pasa a mallas.
2. **Prueba de integración en la red el primer día**, con la neurona actual, para saber si el objetivo aislado es el que limita.
3. **Reglas anti-parche que distingan «ajustar a ciegas» de «identificar»:**
   - se permite estimar hasta k parámetros (k ≤ la mitad de las comprobaciones efectivas) si se declaran antes, tienen base biofísica y se validan con datos apartados;
   - lo prohibido sigue siendo tocar una diana de comprobación para que cuadre.
4. **La función de puntuación pasa por una prueba de cordura antes de sellarla:** se puntúan 3 modelos de juguete (perfecto, con 1 disparo, con 40 disparos) y deben quedar en ese orden con diferencias proporcionadas. Con el suelo de −4,1 esto habría fallado.
5. **Menos roles y menos papeleo:**
   - director + ingeniero/modelador + banco + revisor bastan; el biólogo, el investigador, el lector y el bibliotecario, a demanda;
   - una revisión por ronda, no por adenda;
   - nada de sellos sha256 en decisiones menores (basta con fecha y DIARIO).
6. **Datos primero:** el correo al laboratorio autor se prepara y se manda en la primera ronda, no en la entrega. Es lo único que solo Alberto puede hacer, y era lo más rentable.
7. **Criterio de parada por información, no por cansancio:** si el mejor punto de dos rondas seguidas está en el borde de la malla o la diana dura falla por más de 3×, se para y se replantea la estructura, en vez de abrir otra ronda sobre la misma estructura (rondas 4 → 5 → 6).
8. **Tope de coste por pregunta**, no por fase. «¿Desplazar h∞ arregla D14 y D10?» debería costar unas 20 corridas en el motor 2, no 450.

---

*Archivos principales consultados:*
- `MISION.md`, `informes/PLAN.md` (§1, §13, §14), `informes/ENTREGA-FULL.md` y `informes/entrega-5-datos-y-pdf.md`;
- `LECCIONES.md`, `DIARIO.md` y `informes/tabla-dianas.md`;
- `informes/ingenieria-precision.md`, `informes/ingenieria-junta-final.md`, `informes/ingenieria-ronda4.md`, `informes/biologia-junta-final.md`, `informes/fuga-calculada.md`, `informes/matematicas-fase3-regla.md` y `informes/matematicas-fase2-regla.md`;
- `motor3/CAMBIOS-MOTOR3.md`, `banco/registros/fase3/final.md`, `banco/registros/fase3/x4.md` y `remoto/hechos/`.
