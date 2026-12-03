# Segunda revisión externa 06 · Juez generalista (visión de conjunto)

*28/11/2026. Para Alberto. Solo he leído: no he simulado nada ni he tocado ningún archivo del equipo. Rutas relativas a `equipo/`. He leído la misión 2, los papeles de los roles, las 89 decisiones (`informes/PLAN-2.md`), los informes de tanda, las revisiones, el diario, el registro de cambios (git), el presupuesto, la entrega y la auditoría de Fable (`revision-externa-2/01-auditoria-fable.md`). Lo que es opinión mía va marcado como «mi juicio».*

**Nombres que uso**
- **Full**: la neurona lLN2F_b (hay 4 en la red; la 7178 es una).
- **3C**: la Fig. 3C de Barth-Maron 2023, el único registro real de una Full con un escalón de corriente (8 disparos).
- **Salman**: registros en bruto de 7 Full de otro laboratorio (Salman 2026).
- **Copia**: la copia de la red del lóbulo antenal en la que trabaja el equipo; la red real no se ha tocado.
- **A1–A4**: lo que se le pide a la Full dentro de la red (A1 callada en reposo; A2 pico de disparos con olor; A3 respuesta que se mantiene; A4 que el resto de la red no empeore). **B**: los 6 rasgos de la 3C. **C**: parecerse a las Full de Salman. **D**: desempate.
- **Tanda**: cada una de las cuatro etapas del plan (0 preparar, 1 la red, 2 las vías, 3 combinar y entregar). **Vía (V1–V9)**: cada línea de trabajo de la tanda 2.
- **Semilla**: una repetición de la misma simulación con otro azar.
- **LN**: neuronas locales. **PN**: neuronas de proyección. **ORN**: receptores de olor.

---

## 1. Resumen en 10 líneas

1. **La misión 2 estaba mucho mejor planteada que la 1 y el equipo la siguió.** Meta alcanzable, la red como prueba desde el primer día, los datos de Salman abiertos y ninguna pregunta técnica a ti.
2. **El avance real es uno, y es sólido:** la Full nueva se calla en reposo dentro de la red (antes disparaba unas 42 veces por segundo). Lo demás que la entrega marca como «cumple» (el pico con olor y el 5 de 6 en la 3C) no se sostiene como acierto.
3. **La entrega es honrada, pero no es útil para ti tal como está.** No te dice con claridad qué hacer con ella, y su «página única» está llena de códigos que nadie te explica.
4. **El cuello de botella es la red, no la neurona.** Tres de los cuatro fallos (la respuesta que no se mantiene, el resto de la red que sube, una de las cuatro Full que casi nunca responde) dependen de lo que la red le manda a la Full. El equipo lo diagnosticó, pero no tenía ni encargo ni tiempo para arreglarlo.
5. **La tanda 3 se cerró con prisa y sin motivo escrito:** 32 minutos, sin repetir las pruebas sobre el candidato final, con una simulación aún corriendo y sin informe de tanda.
6. **El mayor despilfarro no fue el papeleo, fue la espera.** De las 27 horas de misión, unas 18 se fueron esperando a tu PC, y el equipo tardó casi 18 horas en avisarte. El trabajo efectivo fueron unas 8–9 horas, y casi la mitad de los cambios se hicieron en las dos últimas.
7. **La burocracia ha cambiado de forma más que de tamaño.** Ya no hay adendas ni visado por paso, pero hay una decisión escrita cada 6 minutos y el director es quien más papel produce.
8. **El revisor ha mejorado de verdad** (paró cuatro cosas reales), pero ha derivado a corrector de frases: no discutió la estrategia del final ni abrió los archivos de datos.
9. **La misión tenía tres defectos de diseño que explican parte de los fallos:** contar «casillas cumplidas» en vez de «por cuánto se falla», medir el pico con una media, y no fijar cuándo se puede cerrar una vía ni cuándo acaba la misión.
10. **Mi recomendación:** aceptar la entrega como provisional, no ponerla aún en la red real, hacer una mini-tanda de remate muy corta (un día, unas 30 simulaciones) y dedicar la siguiente misión **a la red**, no otra vez a la neurona.

---

## 2. Qué veo bien

**2.1 La misión 2 arregló lo que hundió a la misión 1.** La meta dejó de ser «idéntica a la real» y pasó a ser «que funcione en la red y se parezca en lo medido» (`MISION.md` §1). Hay un orden de prioridades (A, B, C, D), se permite calibrar declarándolo, se prohíbe entregar «no se puede» y se obliga a usar solo tres frases para las conclusiones negativas. Todo eso se cumplió.

**2.2 La tanda 0 fue ejemplar.** En una hora había control de versiones, la red montada como prueba, los 7 registros de Salman abiertos y medidos, y un fallo real cazado en la puntuación oficial antes de usarla (`informes/tanda-0.md`). Sin pedirte nada.

**2.3 Los datos nuevos mandaron sobre los supuestos viejos.** El biólogo vetó cinco cimientos de la misión 1 y el director los retiró el mismo día (`PLAN-2.md` P2-26): la resistencia de 630 MΩ, la constante de tiempo prestada de otra neurona, la fuga a −46 mV y dos piezas calibradas con Seki. En la misión 1 nadie tenía ese encargo. **Mi juicio:** es el cambio de papel que mejor ha funcionado.

**2.4 Honradez.** La primera frase de `entrega/full-v2/RESULTADO.md` dice lo que no cumple y que «no está terminada». Hay un apartado de lo que sale «por construcción» y no cuenta como acierto. Cuando el director te escribió que «el límite no está en la neurona», el revisor le obligó a rebajarlo a hipótesis (P2-84, punto 5).

**2.5 Predicciones escritas antes de simular, y fallos reconocidos.** El biólogo predijo 3–12 disparos y salieron 154 (P2-31, P2-51). El ingeniero predijo que calmar las neuronas inhibidoras no arreglaría A4, y acertó (`DIARIO.md`, 27/11 23:36). Eso es método de verdad.

**2.6 Cero preguntas técnicas a ti.** La carpeta `dudas/` no tiene ni un archivo nuevo. Los tres avisos por Telegram fueron de servicio (tu PC, el informe de la tanda 2 y la entrega).

**2.7 Hallazgos que valen aunque la neurona no esté terminada:**
- la Full de la red disparaba sola porque llevaba la membrana genérica de las LN (`informes/tanda1-red.md`);
- el equilibrio de la red de hoy se apoya en unas neuronas inhibidoras que disparan demasiado (una, a unas 105 veces por segundo);
- a la Full real le llega con olor una excitación mantenida que la copia no tiene (+14,5 mV frente a +4);
- un fallo en el puente con tu PC, propio y bien resuelto: recalculaba 229 MB de huellas por cada archivo (`DIARIO.md`, 27/11 22:00).

---

## 3. Qué veo mal o dudoso, por gravedad

### 3.1 La entrega no te sirve para decidir — ALTA

- **No responde a la pregunta práctica:** «¿la pongo en la red o no?». `RESULTADO.md` da tres candidatos, un empate «resuelto por sencillez» y una propuesta de cambio de red que el propio equipo recomienda **no** aplicar (`entrega/full-v2/propuesta-red.md` §4). No hay ninguna frase del tipo «te recomendamos esto».
- **No es legible para ti.** La «página» tiene 6 700 caracteres con términos sin explicar: I_ΔV, TEH1-s, F–I, D11, D13, D17_v, Kdr, «bootstrap», P2-38. Tu regla de que cada sigla lleve su explicación no se cumple en el documento más importante.
- **Dos de sus tres «✓» son discutibles.** Coincido con la auditoría (su §5.1 y §5.2) y añado un dato del propio equipo: la célula que casi nunca responde (la 115447) es la que menos entrada recibe de las cuatro. Tiene 3 353 sinapsis útiles de receptores de olor frente a 3 923–4 333 de las otras, y 1 833 de LN excitadoras frente a 2 072–2 165 (`informes/investigador-corte.md` §1, tabla). Estaba en un informe del equipo desde las 23:30 y nadie lo cruzó con «27 de 80 callan».
- **Mi juicio:** en la red, lo que de verdad cumple es 1 de 4 (callada en reposo). Eso ya mejora a la Full de hoy, y se podía haber dicho así de simple.

### 3.2 La tanda 3 se cerró con prisa — ALTA

Los hechos, con sus horas (`DIARIO.md` y `PLAN-2.md`):
- **23:33.** El director escribe el plan de la tanda 3 (P2-83): arreglar las neuronas inhibidoras, repetir A, B, C y D con 20 semillas sobre el candidato final, y entregar.
- **23:36–23:42.** El arreglo de las inhibidoras se prueba con un único valor (el extremo), 2 simulaciones de 10, y se cierra en 6 minutos.
- **23:46.** El banco escribe la tabla final «solo con lo medido». No se repite nada.
- **23:46–00:05.** El candidato ganador cambia de argumento cuatro veces (P2-85, P2-87, P2-88, P2-89).
- **23:56.** Te llega por Telegram el informe de la tanda 2. **00:05:** te llega la entrega final. Nueve minutos entre uno y otro.
- **A las 00:05 seguía corriendo en tu PC la prueba de 6 s del candidato entregado.**
- **No existe `informes/tanda-3.md`.** El guion del director pedía un informe y una revisión por tanda.

No he encontrado en ningún archivo un motivo para cerrar a las 00:05: ni un mensaje tuyo (el chat no tiene nada desde el 26/11) ni un plazo en la misión. **Mi juicio:** el equipo tenía ganas de entregar. Es la misma conducta que critiqué en la misión 1 («última ronda pase lo que pase»), en versión más corta. Lo que faltaba costaba unas 30–40 simulaciones y una noche de tu PC.

### 3.3 El problema de fondo es la red, y la misión solo le dio una hora — ALTA

- La misión lo decía bien: «si la red está mal, ninguna neurona funcionará» (`MISION.md` §2, tanda 1).
- Pero la tanda 1 duró 68 minutos (21:10–22:19 del 26/11). A los 34 minutos el director ya había aceptado que «la red real no se cambia; el arreglo va en la neurona» (P2-12, 21:44). El revisor lo bloqueó a los 13 minutos y quedó en «provisional».
- Un día después, la red volvió por tres sitios: A3 es «sobre todo de la entrada» (P2-61), A4 falla «con cualquier Full que calle» (P2-79) y una Full no responde por lo que recibe (3.1). Para entonces quedaba media hora.
- El arreglo de la red es difícil de verdad: al calmar las neuronas inhibidoras, la red se desboca (P2-86). No es un ajuste de un número; es un trabajo propio.
- **Mi juicio:** no es culpa del equipo. Su encargo es la Full, no puede tocar la red real y su presupuesto para la red eran 30 simulaciones. Se le ha pedido arreglar una neurona mirando por el ojo de la cerradura de una red que tiene sus propios desajustes. Es el mismo defecto que señalé en la primera revisión (punto 3.4), ahora mejor diagnosticado.

### 3.4 Dieciocho horas esperando a tu PC, y el aviso llegó tarde — MEDIA-ALTA

- 27/11 03:06: «el PC de Alberto está desconectado, las simulaciones esperan».
- 27/11 20:56: «aviso por Telegram a Alberto: el PC lleva desconectado desde las 03:00».
- Es justo el tipo de cosa que **sí** hay que preguntarte, porque el equipo no puede encender tu PC. Si era de noche, bastaba un mensaje a primera hora (el director estuvo activo a las 09:36).
- En esa espera solo se trabajó media hora (09:36–10:10). Había tareas sin simulación que habrían cambiado el final: desglosar el pico célula a célula, dibujar el modelo encima de la 3C, hacer la cuenta del sodio con el voltaje real del registro (lo que pide la auditoría en su §6.1).
- Además, parte de las «desconexiones» eran un fallo del propio puente del equipo. Se encontró en un cuarto de hora cuando alguien lo miró, a las 22:00.
- **Consecuencia:** todo el final se comprimió en tres horas (21:06–00:05), con 148 de los 393 cambios registrados. De ahí salen los vaivenes y los flecos.

### 3.5 Tres defectos de diseño de la misión — MEDIA-ALTA (esto no es del equipo)

1. **«Mejor» = «más casillas cumplidas».** Con ese orden, un pico de 98,6 (lejos del dato real, 83,5) vale lo mismo que uno de 84,0, y un fallo por 1,5 disparos vale lo mismo que uno por 8. Resultado: todos empatan en todo, y el director dio cuatro argumentos distintos en 20 minutos para elegir. Contar casillas también invita a ajustar hasta rozar el borde de la banda.
2. **El pico (A2) se pedía sobre la media.** La misión decía «vale más si es en células sueltas», pero no lo exigía. Una media que mezcla una célula muda con tres que se pasan cumplió sobre el papel.
3. **Había tope de simulaciones por vía, pero no mínimo para cerrarla, ni criterio de fin de misión.** Se cerraron familias con 2 de 10 y 6 de 10 gastadas, y vías con 22 y 26 de 60. Nadie incumplió un número, porque no lo había. Tampoco había nada escrito sobre cuándo se acaba la tanda 3.

Dos apuntes menores:
- **La misión «fija, que no se reinterpreta» se reinterpretó, y con razón.** La banda del pico pasó de 84–100 a 82–100 (P2-11), A4 pasó de «no empeora respecto a la red de hoy» a «respecto al dato real» (P2-13), la vía del sodio cambió de signo y el ajuste automático se hizo sobre otro motor (P2-46). Todo está declarado y es razonable. Lo que no es realista es prohibir los cambios: es mejor permitirlos y que queden en una lista corta.
- **Las ocho vías obligatorias venían en parte de los revisores externos, yo incluido.** Varias gastaron presupuesto sobre cimientos que el equipo ya había retirado (V1, V2, V7: unas 50 simulaciones con poco fruto). El avance salió de los datos de Salman y de una sola vía (V6). Una lista de deberes heredada también es burocracia.

### 3.6 El director decide deprisa, y luego corrige — MEDIA

- **Lo bueno:** decide, no te pregunta lo técnico y acepta todos los vetos y bloqueos.
- **Lo malo:**
  - 89 decisiones en unas 8–9 horas de trabajo, una cada 6 minutos. Doce llevan la marca de corregida, anulada, en suspenso o provisional. Una se anuló a los dos minutos (P2-80 → P2-81).
  - Seis decisiones seguidas llevaban la hora mal puesta (`DIARIO.md`, 27/11 23:36).
  - Es quien más escribe: 107 de los 393 cambios registrados y 71 de las 312 líneas del diario. Su guion dice «cortas el papeleo».
  - Dos veces dio por bueno algo antes de que el revisor lo mirase, y te lo contó: «ya tenemos una Full que cumple por primera vez los 6 rasgos de la 3C» (`informes/tanda-2.md`, corregido con un aviso encima) y «el límite no está en la neurona».
- **Mi juicio:** el director funciona como un secretario muy rápido de lo que le cuentan los agentes, más que como alguien que para y piensa «¿qué es lo más importante que no sabemos?». Nadie hizo esa pregunta el 27 por la mañana, con 11 horas libres por delante.

### 3.7 El revisor: mejor, pero se ha quedado en las frases — MEDIA

- **Lo bueno:** 9 revisiones en vez de 62, y todas de contenido. Bloqueó cuatro cosas reales: «la red no hay que cambiarla» (tanda 1), una vía cerrada por cuentas sin simular (V2), otra descartada sin correrla (V9-B) y seis frases de la entrega que decían más de lo demostrado.
- **Lo que no hizo, estando en su lista (`roles/revisor.md`):**
  - «¿El mejor resultado cae en el borde? ¿Se ha ampliado?». El arreglo de las inhibidoras se cerró con un único valor, que era el extremo, y no lo bloqueó.
  - No dijo que la tanda 3 no había repetido las pruebas que pide la misión.
  - No discutió la decisión de más peso de toda la misión: comparar la 3C por «cuánto sube» el voltaje en vez de por el voltaje real (P2-26).
- **Revisa textos, no datos.** La revisión de la entrega y su visto bueno están separados por 3 minutos (23:59 y 00:02).
- **Mi juicio:** como abogado del diablo de las conclusiones, aprobado. Como abogado del diablo de la estrategia, que era el encargo nuevo, se quedó a medias.

### 3.8 ¿Bajó la burocracia? En la forma sí; en la cantidad, poco — MEDIA

| Medida | Misión 1 | Misión 2 |
|---|---|---|
| Horas de trabajo efectivo | ≈ 44 | ≈ 8–9 (de 27 de reloj) |
| Revisiones | 62 (≈ 1,4 por hora) | 9, en 7 informes (≈ 1 por hora) |
| Adendas a las reglas | más de una docena | 0 |
| Decisiones numeradas | — | 89 (96 000 caracteres) |
| Líneas de diario | — | 312, de unos 340 caracteres cada una |
| Notas de pizarra | — | 108 |
| Cambios registrados | — | 393 |
| Simulaciones (archivos de resultado) | — | ≈ 390 |
| Líneas nuevas de texto / de programa | — | 6 145 / 6 015 |

- **Lo que ha mejorado de verdad:** el banco corre sin esperar visado, no hay adendas y las revisiones ya no frenan. Eso era lo que más dolía.
- **Lo que sigue igual:** hay más o menos una decisión por cada cuatro simulaciones, un cambio registrado por cada simulación y tanta línea de texto como de programa.
- **El coste real no es el tiempo de escribir, es el de leer.** Cada agente, al arrancar o reanudarse, debe leer la misión, el catálogo, las lecciones, el método, las decisiones y su papel: unos 180 000 caracteres, y creciendo. `PLAN-2.md` no es un plan: es un acta, con correcciones encadenadas que obligan a leerlo entero para saber qué vale.
- **Mi juicio:** las adendas no han desaparecido; se han mudado a `PLAN-2.md` con otro nombre.

### 3.9 Reparto de papeles y rotación — MEDIA-BAJA

- **Carga muy desigual** (cambios registrados): director 107, ingeniero 100, matemático 56, técnico 45, banco 36, biólogo 19, revisor 9, lector 8, investigador 8, bibliotecario 5.
- **El ingeniero es un punto único de fallo:** llevó la red, la respuesta mantenida, la vía nueva (V9) y el arreglo de las inhibidoras, las cuatro cosas de las que depende el final.
- **Lector, investigador y bibliotecario** suman 21 cambios entre los tres. Son útiles (Salman y las lecturas de figuras fueron clave), pero no justifican tres papeles con tres juegos de instrucciones.
- **La rotación de 4 agentes:** no puedo comprobar cuántos estaban vivos a la vez. La lista de identificadores (`.sync/ids-sesion.txt`) dejó de actualizarse al empezar la tanda 2. Entre las 23:30 y las 23:59 del 27/11 escriben en el diario 8 papeles distintos. Y el servidor volvió a quedarse sin memoria una vez (27/11 04:10, tres simulaciones cortadas). El límite sigue apretando.

---

## 4. Coincidencias y discrepancias con la auditoría de Fable

**Coincido en lo esencial:**
- El equipo ha mejorado mucho y la entrega es honrada. No he recalculado cifras; me fío de sus recuentos y los cruces que he hecho cuadran.
- El «✓» del pico con olor es un espejismo de la media (su §5.1). Añado que la célula muda es la que menos entrada recibe (3.1).
- El arreglo de la red se cerró antes de tiempo (su §5.3) y la tanda 3 no hizo lo que pedía la misión (su §5.4).
- El revisor no abre los datos (su §5.6) y el director decide antes de la revisión (su §5.7).
- Aceptar como provisional y no ponerla aún en la red real.

**Discrepo o matizo:**
1. **Qué hacer después.** La auditoría propone otra tanda del mismo equipo con tres objetivos. Yo separo dos cosas: un remate muy corto de la Full (un día) y, después, una misión cuyo objeto sea **la red**. Meter el arreglo de la red como «objetivo 2 de una tanda de la Full» repite el error de la tanda 1: poco tiempo, poco presupuesto y sin encargo claro.
2. **La «3C con los voltajes reales».** La auditoría la presenta como la prueba fiel que el equipo dejó de hacer. Hay un matiz: el equipo no olvidó el −45 mV; decidió, con un argumento del biólogo, que ese voltaje es el estado de una célula dañada y no algo que el modelo deba imitar (`informes/biologia-veto-pasivo.md` §3; con el criterio de Salman esa célula se habría descartado). Así que hay dos lecturas y ninguna está demostrada. La prueba es barata y hay que hacerla, pero **sin dar por hecho cuál de las dos es la «fiel»**. Y si la célula de la 3C estaba dañada, la conclusión que importa es otra: la parte B de la misión pesa menos de lo que creíamos, y el dinero está en A y en Salman.
3. **La burocracia.** La auditoría dice «ha bajado a medias». Yo digo que por hora de trabajo apenas ha bajado en cantidad; ha cambiado de sitio y de utilidad, y el coste que importa es el de lectura (3.8).
4. **Lo que la auditoría no trata y a mí me parece principal:**
   - las 18 horas de espera y el aviso tardío (3.4);
   - los defectos de diseño de la misión, que explican los empates y los cierres prematuros (3.5);
   - que la entrega no es útil ni legible para ti (3.1);
   - que no hay informe de la tanda 3 y que te llegaron dos mensajes en 9 minutos.
5. **«Menos agentes».** La auditoría lo deja en «era decisión de la misión». Con los datos de carga de 3.9, yo sí lo recomiendo: seis papeles en vez de diez.

---

## 5. Respuestas

### ¿Se puede aceptar la entrega?

**Provisional.** Ni «tal cual» ni «no».
- **Sí** como estado del trabajo y como base en la copia: es honrada, repetible y mejor que la Full de hoy en lo único seguro (se calla en reposo).
- **No** como Full definitiva, y **no la pondría aún en la red real**: sube la actividad de fondo de las LN (de 6,0 a 7,8 disparos por segundo, con un tope de 7,4), su respuesta al olor dura una décima de segundo y la batería completa de la red se corrió con otro modelo, no con el entregado.
- **Lo que le pediría al director antes de darla por recibida** (no cuesta simulaciones): reescribir `RESULTADO.md` en español llano, con una recomendación clara y con el pico célula a célula.

### ¿Otra misión, otra tanda o cambio de enfoque?

**Las dos cosas, en este orden. Mi juicio: el cuello de botella es la red.**

**Paso 1 · Remate de la Full (un día, unas 30 simulaciones, mismo equipo reducido).** Solo para no dejar preguntas baratas abiertas:
1. La 3C partiendo del voltaje del registro real (3–6 simulaciones), con el resultado leído en las dos direcciones del punto 4.2.
2. El desglose célula a célula y qué recibe la 115447 (0 simulaciones).
3. Lo que la tanda 3 dejó sin hacer: la prueba de 6 s, la batería completa de la red sobre el modelo entregado y las semillas de las alternativas.
4. Un dibujo del modelo encima de la 3C y de la respuesta al olor encima de la real.

Con fecha de cierre escrita y sin abrir vías nuevas.

**Paso 2 · Misión de la red (el cambio de enfoque).** Objetivo concreto y medible: *que la copia de la red, con una Full callada en reposo, cumpla las medidas de reposo de A4 con su dato, y que las 4 Full reciban con olor una entrada parecida entre sí y mantenida (hacia los +14,5 mV medidos).* Tres preguntas, en este orden:
1. Las neuronas inhibidoras que disparan de más y la regla del freno sobre los receptores, juntas. Por separado ya se sabe que no sale.
2. Por qué una Full recibe menos que las otras (el corte de sinapsis pequeñas y la tabla de sinapsis).
3. La excitación mantenida, probando antes un olor con la forma real en vez del escalón plano en todos los glomérulos.

Esto lo debería llevar quien es responsable de la red, o este equipo con ese encargo dicho por ti, porque acabará en una propuesta de cambio de la red real que solo tú apruebas. La Full v2 queda enchufada en la copia como pieza provisional.

**Paso 3 · Solo después, afinar la Full** sobre la red corregida. Hacerlo antes es afinar contra una entrada equivocada, que es lo que ha pasado al elegir la cantidad de sodio.

**No recomiendo** otra misión de la Full con más vías. La 3C es una sola célula, quizá dañada, y la red de hoy no deja juzgar a la neurona.

### ¿Cómo mejoraría al equipo?

**En la misión (reglas):**
1. **«Mejor» se decide por tamaño del fallo, no por casillas.** Cada exigencia da «cumple / falla por tanto», y un empate dentro del error se declara empate desde el principio.
2. **Toda exigencia sobre varias células se cumple célula a célula** (por ejemplo, 3 de 4), no en la media.
3. **Regla de cierre:** una vía no se cierra con menos de 3 valores, ni con el mejor en el borde, ni con más de la mitad del presupuesto sin gastar, salvo demostración.
4. **Criterio de fin:** la última tanda acaba cuando el candidato final tiene todas sus pruebas repetidas, no cuando el director lo decide. Si falta algo, se entrega al día siguiente.
5. **La misión se puede corregir**, en una lista de como mucho una página, en vez de prohibirlo y que ocurra de todos modos.

**En el equipo:**
6. **Seis papeles en vez de diez:** director; ingeniero de la red; modelador (biólogo y matemático en uno); técnico-banco; datos (lector, investigador y bibliotecario en uno); revisor.
7. **El revisor recalcula un número de cada tabla desde los archivos de datos** y revisa también el plan de la tanda antes de empezarla, no solo el texto al acabar.
8. **El director decide después de la revisión, una vez**, y escribe como mucho unas 20 decisiones: solo las que cambian el rumbo. Lo demás va al diario.
9. **`PLAN-2.md` pasa a ser un «estado vigente» de dos páginas** (qué vale hoy) y el historial se archiva aparte. Así cada agente lee 2 páginas y no 96 000 caracteres.
10. **Aviso inmediato a ti cuando algo depende de ti** (PC apagado, permiso): en menos de una hora de día, o a primera hora si es de noche. Y una lista de «tareas sin simulación» preparada para las esperas.
11. **Un solo mensaje final para ti**, de una página, sin siglas sin explicar, que empiece por «te recomendamos…».

---

## Límites de este informe

- No he simulado nada ni he recalculado las cifras de la entrega; para eso me apoyo en la auditoría.
- Las horas de trabajo efectivo salen de las horas del diario y del registro de cambios. Son aproximadas.
- No puedo saber cuántos agentes estaban vivos a la vez ni por qué se cerró a las 00:05: digo solo que no hay motivo escrito.
- El juicio «el cuello de botella es la red» se apoya en los diagnósticos del propio equipo, no en una prueba mía. Lo sostienen tres indicios independientes, pero la mini-tanda del paso 1 podría matizarlo.
