# Segunda revisión externa · Juez matemático

*28/11/2026. Perfil: sistemas dinámicos, análisis numérico, ajuste de parámetros y estadística. Solo lectura: no he tocado nada del equipo ni he lanzado ninguna simulación. He hecho tres cálculos ligeros sobre sus archivos ya guardados, con `nice` y tope de tiempo. Los guiones están junto a este informe:*
- *`revision-externa-2/02-juez-matematico-a2.js`: el pico con olor (A2) célula a célula, el remuestreo (bootstrap) de semillas, las semillas de la elección frente a las nuevas, la comparación emparejada V6 frente a V9-A y la elección de K;*
- *`revision-externa-2/02-juez-matematico-d.js`: la distancia D emparejada por semilla y el sesgo de su remuestreo;*
- *`revision-externa-2/02-juez-matematico-sodio.js`: el sodio disponible a −65, −45 y −24 mV.*

*Todas las rutas son relativas a `~/jarvis-hud/fly/fusion/ln/equipo/`.*

**Siglas y nombres que uso**
- **Full**: la neurona lLN2F_b. Hay 4 en la red (la 7178 es una de ellas). Las identifico por su índice en la red: k=172, 1474, 2734 y **2849** (la que casi nunca responde; Fable la llama 115447).
- **Red / copia**: la red del lóbulo antenal. El equipo trabaja siempre en una copia.
- **A1–A4**: las exigencias en la red. A1: callada en reposo. A2: pico con olor de 82–100 disparos/s (Hz). A3: respuesta que dura. A4: el resto de la red no empeora.
- **3C**: Fig. 3C de Barth-Maron 2023, la única Full real registrada con un escalón de corriente (8 disparos). **R1–R6**: sus 6 rasgos. **D**: distancia a la 3C, que sirve de desempate.
- **C / Salman**: los registros de 7 Full de Salman 2026.
- **Semilla**: una repetición de la misma simulación con otro azar. **Emparejar**: comparar dos modelos con las MISMAS semillas, es decir, con el mismo azar.
- **IC 95 %**: intervalo de confianza del 95 %, el margen dentro del cual está el valor verdadero con un 95 % de probabilidad. **Bootstrap**: estimar ese margen remuestreando las semillas que ya hay.
- **g_Na**: cantidad de canales de sodio en la zona de disparo. **Kdr**: el potasio que repolariza. **TEH1**: subunidad que, según Wang 2013, desplaza la inactivación lenta del sodio hasta −60,2 mV. **TEH1-s**: la versión del equipo, que solo toma de TEH1 la inactivación lenta (s∞).
- **s∞, h∞**: fracción del sodio que NO está inactivada en equilibrio (la lenta y la rápida).
- **I_ΔV**: la corriente calculada para que el modelo dé el mismo salto de voltaje que la 3C (≈ 117 pA).
- **V1–V9**: las vías de trabajo de la misión. **V6** es la base entregada; **V9-A** es V6 más una pérdida de sodio por cada disparo (parámetro K).
- **z**: cuántos errores separan al modelo del dato. **⚪**: supuesto sin dato.

---

## 1. Resumen en 10 líneas, sin tecnicismos

1. Las cifras de la entrega salen de sus archivos. Las he recalculado y coinciden. El trabajo es honrado y está mejor ordenado que en la misión 1.
2. El «✓» del pico con olor (A2) es una moneda al aire. Con 20 repeticiones, el valor verdadero del modelo entregado tiene un 49 % de probabilidad de caer en la banda y un 47 % de pasarse.
3. La causa es que cada Full responde a lo bruto (unos 150 Hz) o no responde, y una de las cuatro casi nunca responde. Por eso la «media» la decide cuántas responden, y eso depende muchísimo del sodio: con g_Na 45 sale 11 Hz, con 52 sale 40 y con 60 sale 117.
4. El modelo entregado no se eligió porque su A2 cayera en la banda: en la elección daba 117 Hz, por encima. Entró en la banda después, al añadir semillas. Llamar a eso «confirmado fuera de muestra» es exagerar: es la misma medida repetida, no una predicción.
5. He encontrado un error de estadística que cambia la decisión final. El equipo dijo que el modelo entregado (V6) y la alternativa (V9-A) empatan en D, pero las dos comparten las mismas semillas y su script las trató como independientes. Emparejadas, V9-A es mejor sin duda (D 0,10 menor, IC 95 % 0,05–0,20) y además está más cerca del dato real en A2. Por las reglas de la propia misión, la que habría que entregar es V9-A.
6. Coincido con Fable en lo más grave. En el registro real, la neurona estaba a −45 mV antes del escalón. Con la pieza central del modelo (TEH1), a ese voltaje solo queda el 5 % del sodio lento, 15 veces menos que en la prueba del equipo. Con tan poco sodio, el propio banco del equipo muestra que el modelo no dispara.
7. Esa prueba fiel cuesta 3–6 simulaciones y nadie la ha hecho. Puede deshacer el «choque» entre la 3C y la red que ha consumido media misión.
8. La demostración de que «TEH1 completo no puede» es correcta como cuenta. Pero solo vale con varias elecciones propias del equipo (reposo −65, R 175–250, Kdr atado al sodio), y la frase no las dice todas.
9. El presupuesto de «60 simulaciones por vía» no mide esfuerzo ni información, y el optimizador (V8) tuvo muy pocos puntos para 8 parámetros. Las conclusiones negativas están bien acotadas («no ha salido»); las de «qué parámetro no importa», no.
10. La entrega se puede aceptar como provisional, no como definitiva. Merece la pena una tanda corta de unas 60–80 simulaciones: primero la 3C fiel, después la Full muda y la red, y la elección final con semillas emparejadas.

---

## 2. Qué veo bien

- **Las cifras de la entrega se reproducen.** Con un código propio (la misma ventana Hanning que `banco/f3/puntuacion_red.js`, de 150 ms) me salen exactamente el pico medio de 98,6 Hz (finalista, 20 semillas) y de 84,0 Hz (V9-A). También el ± 17,9 y el ± 16,3, el desglose por célula (27 callan, 4 en 82–100, 45 por encima de 100) y la D de 2,44 y 2,34.
- **La puntuación de la 3C ya no tiene los defectos que señalé en la misión 1.** No hay suelo, todos los modelos pasan el mismo examen, se puntúa siempre sobre 6 y los recuentos se rehacen desde los tiempos de cada disparo (`banco/f3/puntuacion_directa.js:8-35`, `:82`). La prueba de los juguetes se repitió con cada cambio (`informes/matematicas-puntuacion.md` §2–§9).
- **Las tolerancias están documentadas y razonadas**, con su origen (`informes/matematicas-tolerancias.md`). Destaco dos puntos:
  - el error de muestreo del propio modelo (√(10·r/n) para la Hanning) y los tres estados ✓ / ✗ / «sin decidir», que impiden que correr pocas semillas salga a cuenta (§1);
  - la regla para C con n = 2: el equipo calcula y declara que tiene un 33 % de falsos «fuera» (§4). Es estadística honrada.
- **El error de D se estimó antes de desempatar** (P2-84). El equipo también vio que la D remuestreada sale sesgada hacia arriba (`matematicas-tolerancias.md` §6). Falló en un detalle, el emparejamiento (§3.1), pero la idea es la correcta.
- **La identificabilidad de V3 está bien razonada** (`informes/matematicas-v3.md` §1). En la meseta solo cuenta el producto g_Na × sodio disponible, y lo que separa a los dos es el arranque. Es exactamente el tipo de análisis que pedía en la revisión anterior.
- **La cuenta de estado estacionario de TEH1 completo es correcta como método** (`informes/matematicas-v3.md` §8). Cuenta los ceros de la curva corriente-voltaje del árbol con el soma fijado, usa el mismo método numérico (Newton) del ajuste pasivo y se corrigió cuando salió un hueco («con Rm 8 y g_Na 20–23 sí hay reposo único»). Lo que critico es el alcance de la frase, no la cuenta (§3.5).
- **Las frases negativas están acotadas.** «No ha salido con V8: 60 evaluaciones en g_Na 20–160…» (`informes/matematicas-v8.md` §4) dice exactamente lo que se hizo, y el matemático añade: «No es “no puede”».
- **Las predicciones se escribieron antes de correr y se dijo cuando fallaron.** Por ejemplo, V9-A sobre v8_t3_02: «la predicción falla en la 3C» (`matematicas-v8.md` §5).

---

## 3. Qué veo mal o dudoso, por gravedad

### 3.1 El «empate» en D es un error de estadística: con las semillas emparejadas, V9-A gana — ALTA (cambia la decisión)

- **Lo que hizo el equipo.** `matematicas/bootstrap_D.js:22` dice: «remuestreo independiente de cada uno (las semillas de los dos modelos no están emparejadas)». Con eso sale una diferencia de −0,11 [−0,68 a +0,47] y se declara empate (P2-85, P2-89).
- **Lo que hay en los archivos.** Las dos corridas (`f2c_v6_v6t_R200_na60_k150_pdV_dur3_…ac1a99.json` y `f2c_v6_v9a_K70_t230_pdV_dur3_…490892.json`) usan las semillas 1 a 20. Además, V9-A es V6 con una pieza más. Los disparos de cada semilla van juntos en los dos modelos (correlación 0,78):
  - V6: 24 18 17 26 17 27 28 29 24 26 …
  - V9-A: 19 15 14 19 13 19 18 23 17 19 …
- **La diferencia emparejada** (remuestreando las mismas semillas en los dos; `02-juez-matematico-d.js`) es **D(V6) − D(V9-A) = +0,105, con IC 95 % [+0,046, +0,203]**. V9-A sale mejor en el 100 % de los 2 000 remuestreos.
- **En la red pasa lo mismo.** El pico por semilla de los dos modelos tiene una correlación de 0,78 en las 19 semillas comunes. La diferencia emparejada de A2 es **V6 − V9-A = +17,3 ± 11,8 Hz** (IC 95 %): V6 está por encima de verdad, y V9-A es la que coincide con el dato real (83,5 ± 1,5).
- **Consecuencia.** Con el orden de la misión (A, luego B, luego C y por último D) y con las reglas del propio equipo (A empata por la banda, B 5/6 en los dos, C fuera en los dos), **D desempata a favor de V9-A**. La sencillez (Ockham) no figura en el orden de la misión. Solo se podía usar con un empate verdadero, y este empate no existe.
- **Matiz justo.** La ventaja de V9-A en D sale casi entera del número de disparos (z del total: 3,43 frente a 2,63). Es lógico, porque V9-A lleva un freno. El parámetro K de V9-A se eligió mirando A2 y está declarado. Aun así, la regla dice lo que dice. Si se quiere entregar V6 por sencillez, hay que escribirlo como excepción a la regla, no como desempate.

### 3.2 A2 no está demostrado: «✓» con un IC que cubre los dos lados de la banda — ALTA

- **Los números** (`02-juez-matematico-a2.js`, 2 000 remuestreos de semillas del pico de la media):

| Modelo | Semillas | Pico de la media | IC 95 % | P(en 82–100) | P(> 100) | P(< 82) |
|---|---|---|---|---|---|---|
| V6 finalista, las 20 de la tabla | 20 | 98,6 | 79,8–114,9 | **0,49** | 0,47 | 0,04 |
| V6 finalista, solo las 17 nuevas | 17 | **95,5** | 75,3–114,7 | 0,56 | 0,35 | 0,09 |
| V6 finalista, las 3 de la elección (P2-56) | 3 | **116,6** | 93,7–137,8 | 0,04 | 0,96 | 0 |
| V9-A K 70 | 20 | 84,0 | 67,0–99,7 | 0,57 | 0,03 | 0,40 |

- **Lo que dice la tabla:**
  - **Ninguno de los dos cumple A2 con seguridad.** Con la regla original del matemático (valor ± 1,96·error dentro de la banda; `matematicas-tolerancias.md` §1), los dos serían «sin decidir», no ✓.
  - El ✓ sale de P2-18, que pasó a mirar solo el valor central con 16 semillas o más. P2-18 se decidió antes de ver los resultados, cosa que es correcta. Pero se apoyaba en que el pico «baila ≈ ± 7 Hz» con 16 semillas. **En la realidad baila ± 18 Hz**, unas 2,5 veces más, porque la respuesta es de todo o nada (ver abajo) y no de Poisson. Con el error real, P2-18 da por cumplida una moneda al aire.
- **La causa es mecánica, no de azar** (desglose por célula del finalista, 20 semillas):

| Célula | Calla en | Cuando responde |
|---|---|---|
| k=172 (la 7178) | 4 de 20 | 92–235 Hz (mediana 143) |
| k=1474 | 4 de 20 | 59–206 Hz (172) |
| k=2734 | 1 de 20 | 53–211 Hz (149) |
| **k=2849** | **18 de 20** | 110–147 Hz |

- **Qué se deduce del desglose.** Cuando una Full responde, lo hace a 100–200 Hz. La «media» es, en la práctica, unos 150 Hz × (fracción de células que responden). Ajustar A2 a la banda es ajustar esa fracción a ≈ 0,6, y es un ajuste de filo:
  - con las mismas 3 semillas, g_Na 45 da **11 Hz**, g_Na 52 da **40 Hz** y g_Na 60 da **117 Hz**;
  - la pendiente es de ≈ 10 Hz por cada nS/pF de g_Na;
  - la banda entera (18 Hz) corresponde a ≈ 2 nS/pF, el **3 % del g_Na**.

  Es el mismo tipo de franja frágil que el propio matemático señaló en V3 («la franja de dh mide ≈ 0,25 mV: ajuste frágil, no rasgo robusto», P2-57).
- **No es robusto ante la red.** Cualquier arreglo de la red que haga responder a la k=2849 mueve A2 en decenas de Hz. Con las sinapsis pequeñas añadidas, responden las 4 y la media sube a 130 Hz (P2-75).
- **Sobre «confirmado fuera de muestra»** (`RESULTADO.md`, apartado «Por qué se entrega»; P2-88):
  - el finalista se escogió cuando su A2 era 116,6 Hz, **fuera de la banda** (P(en banda) = 0,04). Entró en la banda al añadir semillas;
  - las «20 semillas nuevas» son 17 (Fable ya lo dijo, y lo confirmo: 95,5 Hz con las 17);
  - y sobre todo: **repetir la misma medida con otro azar no es validar fuera de muestra.** Comprueba que el número no era suerte, no que el modelo prediga algo. Fuera de muestra sería otra observable que no se miró al elegir: la forma de S2A, la 3C fiel, otro olor o la F–I de Salman.
- **El error del dato también está mal contado.** La tolerancia de A2 usa ± 1,5 Hz, que es solo el error de lectura del dibujo (`matematicas-tolerancias.md` §2: «NO la dispersión entre células, porque se compara media con media»). Eso no es correcto. Una media de 6 células reales tiene su propio error de muestreo, que hay que sumar.
  - Lo que se sabe: al menos 2 de las 6 llegan al techo del eje (≥ 99,6 Hz) y la media es 83,5 (`figuras/bmS6E_tolerancias.md` §4). Eso pide una dispersión entre células de unos 13 Hz o más.
  - Con eso, el error de la media de 6 es de ≈ ± 10 Hz al 95 % (cuenta mía ⚪).
  - El dato admite, pues, unos 73–94 Hz, no 82–85. Con esa banda, V9-A queda en el centro y V6 en el borde o fuera. El límite de 100 sigue sin ser un dato, como dijo el lector.

### 3.3 La 3C se puntúa en un estado que no es el del registro, y la cuenta del sodio lo hace casi seguro — ALTA

- **Compruebo la cuenta de Fable** (`02-juez-matematico-sodio.js`). Uso las curvas reales del modelo: `motor2/parametros-full2.json`, con la s TEH1 −60,2/5 que pone `variantePara` (`motor2/full2.js:484`). El sodio lento tiene dos componentes, de 0,16 s y de 3,58 s, y los dos con la misma s∞.

| Voltaje | h∞ (O'Dowd) | s∞ TEH1 | h·s |
|---|---|---|---|
| −65 (reposo del modelo) | 0,985 | **0,723** | 0,712 |
| −45,3 (antes del escalón en la 3C real) | 0,708 | **0,048** | 0,034 |
| −43 (meseta del modelo) | 0,622 | 0,031 | 0,019 |
| −23,6 (meseta real, desde donde dispara) | 0,061 | 0,00066 | 0,00004 |

  - Las cifras de Fable son exactas: 72 %, 5 % y 0,1 %. La proporción es ×15.
  - **Si se cuenta también la h rápida, es peor:** en la meseta real queda 1/18 000 del sodio que hay en reposo.
- **Mi refuerzo, con los datos del propio banco.** Con g_Na 60, partir de −45,3 deja un sodio lento «efectivo» de 60 × 0,048 = **2,9 nS/pF**. Desde −65, el propio banco ya vio que:
  - V6 con g_Na 15 «no dispara» (P2-54; efectivo ≈ 14,6, con Kdr más bajo);
  - TEH1-s con g_Na 45 (efectivo 32,5) da 6/6 en la 3C pero 11 Hz en la red.

  Es decir, el finalista puesto como estaba la célula real tiene **5 veces menos sodio disponible que un modelo que ya no disparaba**. No está simulado, pero la conclusión es casi segura: en la 3C fiel, el finalista da 0 disparos, cuando la real da 8. Para igualar desde −45 el sodio que hoy tiene desde −65, haría falta g_Na ≈ 900.
- **El tiempo no salva al modelo.** La componente lenta (3,58 s) llega al 89 % de su equilibrio en 8 s y al 96 % en 12 s. La 3C muestra al menos 1,8 s de base estable antes del escalón, y la célula vuelve a −45/−47 mV al acabar (`figuras/bm3C.md`, D1 y D15). Lo normal es que llevara mucho rato así.
- **El dilema que no se ha resuelto.** El biólogo argumenta que la célula de la 3C pudo estar dañada: a −33 mV sin corregir, Salman la habría descartado (`informes/biologia-veto-pasivo.md` §3). Eso deja dos salidas, y ninguna es la que se hizo:
  - **(a) Si la 3C es una Full representativa**, hay que simularla desde −45, y entonces refuta TEH1-s, o al menos su V½ de −60.
  - **(b) Si es una Full dañada**, sus disparos (8, el primero a 0,169 s) no informan de una Full sana, y B no debería pesar tanto como pesa.

  Lo que se hizo fue usar los disparos como dato de una célula sana y, a la vez, olvidar el estado en que se registró. Es incoherente.
- **Consecuencia para la estrategia.** El «choque» que motivó V9 era: lo que acierta la 3C no responde en la red, y al revés (P2-70; `matematicas-v8.md` §4). Pero ese choque existe porque se simula la 3C con el sodio disponible al máximo. Desde −45, un modelo que en la red da ≈ 100 Hz puede dar pocos disparos en la 3C de forma natural, sin freno añadido.
  - Además, las dos pruebas juntas **identifican** dos números que hoy no se separan. La red (desde −65) fija g_Na × s∞(−65); la 3C fiel (desde −45) fija g_Na × s∞(−45). Son dos ecuaciones con dos incógnitas: g_Na y la V½ de s.
  - Es la mejor jugada de la misión que no se ha hecho.

### 3.4 Elegir con 1 o 3 semillas en algo que es «todo o nada» — MEDIA-ALTA

- La dispersión del pico por semilla es de 37–43 Hz. Aun emparejando (con el mismo azar), la diferencia entre dos variantes con una semilla tiene una dispersión de ≈ 26 Hz.
- **K de V9-A** (semilla 12345; lo he comprobado): K 35 → 75,6 Hz; **K 50 → 0** (las 4 callan); K 70 → 96,3; K 100 → 86,6. No hay tendencia. Elegir K 70 fue elegir sobre ruido (coincido con Fable).
- **g_Na del finalista**: se eligió con 3 semillas que daban 116,6 Hz (fuera de la banda), frente a 40 Hz con g_Na 52. El orden 45 < 52 < 60 sí es claro (la pendiente es grande), pero el valor no.
- **V8 y V9 pasaron a la red con 1 semilla** (`matematicas-v8.md` §1 y §3). Con un ruido de ± 40 Hz, «98 Hz con 1 semilla» (v8_t3_02) no informa de nada.
- **Cuántas semillas harían falta.** Para fijar A2 con ± 5 Hz serían ≈ (1,96·40/5)² ≈ 250. Emparejando bajan a ≈ 100. **A2, tal como está definido, no se puede decidir con este diseño.** Hay que redefinirlo (§5) o arreglar antes la célula muda.

### 3.5 El «no puede» de TEH1 completo: la cuenta está bien, pero el alcance de la frase no — MEDIA

- **Lo que está bien:** el método (los ceros de la curva corriente-voltaje del árbol) y la corrección cuando apareció la excepción (§2).
- **Lo que no está dicho en la frase** («no puede salir TEH1 completo con reposo −65 mV y R de entrada en el cimiento a la vez con y sin TTX», P2-65):
  1. **Depende de supuestos ⚪ que no aparecen.** Kdr está atado al sodio (= 2,5·g_Na). No hay más potasios de reposo (KCNQ, KvD y K(Ca) están a 0 en `parametros.json`), y la Rm es la misma en todo el árbol. Precisamente un potasio de reposo es lo que puede compensar la corriente de ventana del sodio sin bajar tanto la R. La regla 3.6 pide que «X» lleve todo lo que se fijó; aquí faltan esos tres supuestos.
  2. **Es una rejilla, no una demostración continua.** Son unos pocos valores de Rm (8–29) por g_Na (10–45). La frase da por hecho que el umbral de biestabilidad sube con la fuga de forma monótona. Es razonable, pero no está comprobado.
  3. **Se le exige más que al ganador.** A TEH1 completo se le descarta porque su R con sodio sale de 400–1 300 MΩ, «fuera de todo» comparada con Salman. Pero el finalista entregado tiene R 193 MΩ, también fuera de Salman (34–116), y se acepta «por construcción». La regla tiene que ser la misma para los dos.
  4. **La misma herramienta habría visto lo de §3.3.** Con la cuenta de estado estacionario del sodio a −45 mV, unos minutos de cálculo, el problema de TEH1-s se habría visto el 27/11.
- **Lo que yo escribiría:** «con TEH1 completo, reposo −65, Kdr = 2,5·g_Na, sin otros potasios de reposo y Rm uniforme, no hay ningún punto de la rejilla [lista] que cumpla a la vez la R con TTX de 175–250 MΩ y un reposo único (cuenta de estado estacionario)». Así es «no ha salido» con condiciones, más que «no puede».

### 3.6 La regla de los tres márgenes (MISION §3.4) no tiene definición y se aplica a medias — MEDIA

- **Se usa con dos sentidos distintos:**
  - **un factor ×3 sobre el valor:** R6 «< 15/3 = 5 mV» (`informes/ingenieria-v2.md:48`), o la R de 605 MΩ «falla ×2–3»;
  - **tres veces el error del dato:** la meseta de A3, «≥ 5 mV, más de 3 veces el error» (`ingenieria-a3.md:39`).

  Dan resultados muy distintos.
- **Se aplicó para retirar cimientos heredados, pero no a los nuevos.** En el finalista entregado:
  - D4 a 100 ms está a z = 6,8 y el primer disparo a z = −2,9 (`02-juez-matematico-d.js`);
  - D11 está a z = 3,3, aunque se declara «por construcción» porque I_ΔV se calibra con él. Si un número calibrado falla por 3 errores, la calibración no ha funcionado (seguramente porque I_ΔV se calibró con el sodio casi a 0, P2-44);
  - la F–I de Salman da 22–33 disparos frente a un máximo de 4.

  Nada de esto se trata como «hipótesis refutada», sino como «otro fallo», que es justo lo que la regla prohíbe.
- **Propuesta.** «Falla por más de 3 márgenes» = |z| > 3, con z = (modelo − dato) / √(error del dato² + error del modelo²). Además, una tabla que diga qué hipótesis produce cada rasgo. Sin esa tabla la regla no se puede aplicar.

### 3.7 Tolerancias: varias bandas son mucho más anchas que el error del dato — MEDIA

La misión dice «tolerancia = error del dato» (§3.2), pero varias bandas son más anchas. Las bandas vienen de la propia misión, así que el equipo no tiene la culpa. Aun así, esto hace que «5/6» diga poco:

| Rasgo | Banda | Dato y su error | Ancho de la banda en errores del dato |
|---|---|---|---|
| R3 (escalón de 3 s) | 0,025–0,25 s | 0,085 ± 0,01 s | de −6 a +16 |
| R6 | ≥ 15 mV | 28 ± 3 mV | hasta 4 errores por debajo |
| R5 | blando (lo cumple un modelo sin disparos tardíos) | 4 de 8 tras la pausa | no discrimina (lo dice el equipo) |
| A2 | 82–100 Hz | 83,5 ± 1,5 (y ± ≈ 10 por las 6 células, §3.2) | el 100 no es un dato |

- **Consecuencia.** Con bandas iguales al error del dato, el finalista cumpliría 3 de 6, no 5:
  - fallaría R3 (z = −2,9);
  - fallaría R4;
  - y R5 solo lo cumple porque es blando.
- **Coincido con Fable:** con el escalón de 6 s, R3 falla (0,031 < 0,05 s) y queda 4/6. El primer disparo no depende de cuánto dure el escalón, así que no hace falta simularlo.

### 3.8 Diseño de las vías y del presupuesto — MEDIA

- **La unidad del presupuesto no mide nada estable.** Una «simulación» es un trabajo de la cola (`banco/presupuesto.md`, cabecera), y puede llevar 1 semilla o 20. El tope de 60 por vía no limita ni el tiempo de cálculo ni la información. Una vía «cerrada con 22» puede haber costado menos que una sola corrida de 20 semillas.
- **Las vías no son independientes.** Todas se juzgaron con la misma 3C desde −65 (§3.3) y en la misma red con la célula muda (§3.2). El fallo de fondo era común a todas, y repartir el presupuesto en nueve vías no lo iba a encontrar. Antes de buscar había que comprobar que la prueba era fiel.
- **V8, el optimizador:**
  - **Demasiado pocos puntos.** Fueron 48 puntos de la 3C, más 12 de la red con 1 semilla, en 8 dimensiones: 24 en hipercubo latino y 3 tandas de 8 alrededor de los 6 mejores. Lo habitual para empezar es unas 10 por dimensión, unos 80 puntos.
  - **Un objetivo que no ayuda a buscar.** Se ordena primero por rasgos (un número entero) y después por D. Es una función a escalones, y con 8 puntos por tanda la búsqueda local apenas tiene gradiente que seguir.
  - **Lo bueno:** el matemático no lo vendió como «no puede». **Lo malo:** sí escribió «pesa poco o no se ha visto: R, la τ de recuperación de h y el sodio persistente» (`matematicas-v8.md` §4). Con ese diseño no hay análisis de sensibilidad que sostenga «pesa poco», así que esa línea sobra.
  - **El motor.** La misión pedía hacerlo «en el motor 2 (el barato)» (MISION V8). Se hizo en V6, que es mucho más caro, por buenas razones (el motor 2 lleva cimientos retirados). Pero eso dejó el presupuesto en 60 evaluaciones. Un sustituto barato (un modelo reducido, o un ajuste de superficie de respuesta) habría permitido cientos de puntos.
- **La familia GABA** se cerró con un solo valor en el borde (f 0,17), con 8 corridas sin gastar (coincido con Fable).
  - Matemáticamente, el freno de la red se calcula como p = 4,6 / (tasa media de esas LN), y eso tiene un punto neutro claro: la tasa media = 4,6 Hz.
  - Encontrar el f que deja la tasa ahí es buscar un solo número (una raíz). Con 3 corridas por bisección (partir el intervalo por la mitad cada vez) se habría encontrado.
  - Además, esa normalización (4,6 / tasa) es un supuesto del modelo de red. Hace que el freno se dispare cuando la tasa baja, y eso habría que mirarlo antes de concluir que «la red se desboca».

### 3.9 Detalles de trazabilidad — BAJA

- **Los intervalos no son del mismo tipo.** Hay dos guiones de bootstrap que dan cosas distintas: `banco/m2/d_bootstrap.js` (percentiles del 95 %, el que cita la tabla) y `matematicas/bootstrap_D.js` (del 90 %, que guarda `bootstrap_D_p2-84.json`). El IC 95 % de la tabla es de percentiles sobre una D sesgada hacia arriba: el punto, 2,44, queda junto al borde bajo de [2,21–3,26]. Un IC «básico» o corregido da ≈ [1,73–2,69]. No cambia nada, pero conviene usar uno solo.
- **El origen escrito no es el de los valores.** En los JSON de la red del finalista, `parametros.origen.para_s` dice «Wang 2013 (−44,5/5,6)», pero el valor que se usa es TEH1 (−60,2/5). Es un texto copiado de la carpeta v6 central (`integrar_v6t_R200_na60_k150_*.json`, campo `parametros`). `entrega/full-v2/parametros.json` sí está bien.
- **La batería A4 no se corrió con el modelo entregado.** Se corrió con `candidatos/v6`, con otra huella (b6af7bd…, frente a e9604e5…; `a4_v6_k1_20261127-223458-747ea2.json`, campo `copia.candidato`). Lo confirmo, igual que Fable.

---

## 4. Coincidencias y discrepancias con la auditoría de Fable (`revision-externa-2/01-auditoria-fable.md`)

**Coincido, y en varios casos lo he comprobado con cifras propias:**
- Las cifras de la entrega cuadran con los archivos (Fable §3).
- A2 por célula: 18 de 20 calladas en la k=2849 (su 115447); 128 Hz sin ella. Me salen las mismas cifras.
- Solo 17 de las 20 semillas son nuevas, y con ellas el pico es 95,5 Hz. Lo confirmo.
- K elegido sobre ruido con 1 semilla. Lo confirmo.
- **La cuenta del sodio a −45/−24 mV es correcta** (72 %, 5 %, 0,1 %; ×15) y es la prueba que falta. La refuerzo con el propio banco: el finalista desde −45 tendría 5 veces menos sodio que un modelo que ya no disparaba (§3.3).
- Con 6 s, R3 falla y queda 4/6, sin necesidad de simular.
- La familia GABA se cerró con un solo valor en el borde. La batería A4 se corrió con otro modelo.
- Hay que aceptar la entrega como provisional, y merece la pena una tanda corta con la 3C fiel en primer lugar.

**Discrepo, o añado algo que cambia la lectura:**
1. **D no empata.** Fable ejecutó `d_bootstrap.js` y dio el empate por bueno («Se sostiene: empate»). Pero los dos modelos comparten semillas, y emparejados V9-A es mejor con claridad (§3.1). Por las reglas de la misión, la entrega debería ser V9-A. Es el único punto en que mi conclusión difiere de la suya.
2. **«Espejismo de la media»: de acuerdo en el fondo, con un matiz.** La exigencia A2 está definida sobre la media, igual que la figura real, que también promedia células desiguales (2 de 6 en el techo). Usar la media no es trampa. Lo que falla es:
   - la estadística: el IC cubre los dos lados de la banda;
   - el error del dato: está infravalorado, porque falta el error de una media de 6 células;
   - la fragilidad: la media es una probabilidad de reclutamiento ajustada al filo.

   Por eso yo no diría «A2 ✗», sino **«A2 sin decidir»**, que es lo que daba la regla original del matemático antes de P2-18. Para el recuento de A, el resultado práctico es el mismo que dice Fable: solo A1 es firme.
3. **«Confirmado fuera de muestra».** Fable señala que 3 de las 20 semillas no son nuevas. Yo añado algo más de fondo: aunque fueran 20 nuevas, repetir la misma medida no es validar fuera de muestra (§3.2). Y en la elección el finalista estaba fuera de la banda (116,6 Hz).
4. **TEH1 «no puede».** Fable no lo juzga. Yo doy la cuenta por buena, pero la frase es demasiado amplia (§3.5).
5. **V8 y el presupuesto.** Fable no entra en el diseño del optimizador ni en la unidad del presupuesto. Yo creo que son la razón de fondo de que «no saliera» (§3.8).
6. **La regla de los tres márgenes y las tolerancias** (§3.6, §3.7): Fable no las trata. Aplicadas con rigor, el finalista tendría varias hipótesis refutadas que hoy figuran como fallos sueltos.
7. **La il3LN6 y Salman como dato débil** (Fable §5.5): de acuerdo. Desde la estadística añado algo más: la F–I de C no es independiente de la R elegida. Con R 193 MΩ frente a 34–116, la misma corriente despolariza 2–5 veces más, así que «C fuera por la F–I» es en buena parte la misma decisión de R contada otra vez.

---

## 5. Respuestas

### ¿Se puede aceptar la entrega?

**Provisional, sí. Tal cual, no.**
- **Lo firme:** A1. La Full se calla en reposo en la red, con 20 semillas. Y el diagnóstico de por qué disparaba antes (la membrana genérica, unas 6 veces más sensible).
- **Lo que hay que corregir antes de darla por buena:**
  1. **El candidato.** Con las semillas emparejadas, D no empata: por las reglas de la misión toca **V9-A** (o bien declarar que se aparta de la regla por sencillez, y decirlo así).
  2. **A2: «sin decidir» en los dos**, con su IC y su P(en banda) de ≈ 0,5. Quitar «confirmado fuera de muestra».
  3. **B, con su condición:** «5/6 con I_ΔV, escalón de 3 s y desde −65 mV; con 6 s, 4/6; en el estado real del registro (−45 mV), sin probar y muy probablemente 0 disparos».
  4. **La frase de TEH1**, con todas sus condiciones (§3.5).
- **No la pondría en la red real todavía.** En eso coincido con Fable y con el propio equipo.

### ¿Merece la pena otra misión o tanda? ¿Con qué objetivo y presupuesto?

**Sí: una tanda corta, no una misión nueva.** El presupuesto se cuenta en **corridas × semillas** y no en trabajos de la cola. Calculo unas **60–80 corridas, unas 250–300 corridas-semilla**. Por orden:

0. **Arreglar la estadística, sin simular (medio día del matemático).**
   - Comparaciones siempre emparejadas, con las mismas semillas, y su IC de la diferencia.
   - A2 en dos partes:
     - **reclutamiento:** cada una de las 4 Full responde en ≥ 80 % de las semillas;
     - **pico condicionado:** el pico cuando responde, comparado con el de las células reales.
   - La banda del dato de A2, con el error de una media de 6 células.
   - La regla 3.4 como |z| > 3, con la tabla de qué hipótesis produce cada rasgo.
   - Todo escrito antes de correr.
1. **«3C fiel» (12–18 corridas × 3 semillas).** Es la primera porque decide qué neurona se lleva a todo lo demás.
   - **Diseño:** 3 modelos (el finalista TEH1-s, V9-A y uno con la s de Wang sin desplazar) × 2 formas de llegar a −45,3 mV (una corriente fija, o una fuga en el soma hacia 0 mV) × 12 s de espera antes del escalón.
   - **Predicción que escribo yo:** TEH1-s da 0–2 disparos. Me tumba que dé 4 o más.
   - **Si cae TEH1-s:** una rejilla pequeña de 3 × 3 (V½ de s × g_Na) en la 3C fiel y en la red. Es la identificación con dos ecuaciones de §3.3.
2. **«La Full muda» (0 corridas para el análisis + 3–6 para comprobar).**
   - Comparar las entradas de la k=2849 con las de las otras tres (conectoma, corte de ≥ 5 sinapsis).
   - Si la falta tiene dato, corregirla en la copia y volver a medir el reclutamiento.
3. **«Red» (6–9 corridas × 3 semillas emparejadas).**
   - GABA: buscar el f que deja la tasa media de esas LN en ≈ 4,6 Hz (3 corridas por bisección).
   - Y revisar la normalización del freno antes de concluir nada.
4. **Elección final (2 finalistas × 20 semillas emparejadas).**
   - A con los dos criterios del punto 0, la batería A4 completa sobre el modelo entregado, la 3C fiel y la de 3 s, 6 s y C.
   - Una sola decisión, tomada después de la revisión.

A3 (la respuesta que dura) lo dejaría como pregunta abierta declarada. Solo lo atacaría si el punto 2 cambia la entrada de forma apreciable.

### ¿Cómo mejoraría al equipo?

1. **Un responsable de estadística que firme cada comparación** («A es mejor que B», «cumple», «empata») con su prueba emparejada y su IC. El revisor recalcula una cifra desde los archivos en bruto antes de firmar. Con eso se habrían cazado el «empate» de D y las «20 nuevas».
2. **Antes de buscar, validar la prueba.** Para cada exigencia, preguntarse: ¿se simula el mismo estado y protocolo que el registro (voltaje de partida, corriente, duración)? Si se cambia algo (ΔV en vez de voltaje real), se corre también la versión fiel y se enseñan las dos. Es la regla de Alberto de replicar el protocolo exacto.
3. **Separar las semillas de elegir de las de comprobar**, ya en el nombre del archivo. Y reservar «fuera de muestra» para observables que no se miraron al elegir.
4. **Toda media, con su desglose por célula y su probabilidad de estar en la banda.** Nada de ✓ con un IC que se sale por los dos lados.
5. **El presupuesto, en corridas × semillas, y llevado por un programa**, no a mano.
6. **El optimizador, con un objetivo continuo y suficientes puntos** (≥ 10 por dimensión), o sobre un sustituto barato. Las frases sobre «qué no importa» solo con un análisis de sensibilidad.
7. **Las reglas con definición operativa** (3.4, «empate», «cumple») escritas como fórmula. Así no se interpretan de forma distinta según convenga.
8. **Menos decisiones numeradas y una sola por asunto.** El candidato final cambió de argumento cuatro veces en 20 minutos (P2-85 a P2-89). Con una regla de desempate calculada por un programa, la decisión sale sola.

---

## Límites de este informe

- No he simulado nada. Que el finalista no dispararía desde −45 mV es una cuenta de equilibrio comparada con corridas que el propio banco ya tiene, no un resultado.
- Mi curva Hanning reproduce la del equipo hasta el primer decimal en todos los casos que he comparado. No he revisado `motor3/full3.js` ni `v6.js` línea a línea.
- El error de la media real de A2 (≈ ± 10 Hz) es una estimación mía ⚪ a partir de lo que dice la lectura de S6E (2 de 6 células en el techo). Con la tabla por célula de la figura se puede afinar.
- La diferencia emparejada de D supone que la misma semilla da el mismo azar en los dos modelos. Lo apoya la correlación de 0,78 entre sus recuentos, pero no lo he comprobado en el código del ruido.
