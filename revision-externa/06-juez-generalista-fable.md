# Revisión externa 06 · Juez generalista (visión de conjunto)

*26/11/2026. Para Alberto. Solo he leído; no he simulado ni tocado nada del equipo. Cada afirmación lleva su archivo y línea (rutas relativas a `equipo/`). Lo que es opinión mía va marcado como «mi juicio».*

*Nombres que uso: **Full** = la neurona lLN2F_b (interneurona local de GABA, la 7178 del modelo). **3C** = la Fig. 3C de Barth-Maron 2023, el único registro publicado de la Full con un escalón largo de corriente. **Seki** = Seki 2010, registros de una clase de neuronas parecida (NP2426_class1), no la Full con seguridad. **Salman** = Salman 2026, otros registros de la Full. **Fase 1** = el motor antiguo, que dispara «por umbral». **Motor 3** = el motor nuevo con la forma real de la neurona (177 tramos). **Parche** = un número puesto para que cuadre, sin dato.*

---

## 1. Resumen en 10 líneas, sin tecnicismos

1. El equipo ha trabajado con honradez y mucho orden, pero **no ha conseguido la neurona**: lo que entrega dispara 39 veces donde la real dispara 8, y casi al instante en vez de a los 0,17 s (`informes/ENTREGA-FULL.md:7-8`).
2. **No es un fracaso del equipo solamente: el encargo, tal como estaba escrito, no se podía cumplir.** Pedía una neurona «idéntica a la real y sin parches» (`MISION.md:7`) con un único registro de una única célula, leído de un dibujo, del que ni siquiera se sabe la corriente que se inyectó (`ENTREGA-FULL.md:86-87`).
3. Lo que sí han logrado es valioso: saben **por qué** falla cada intento, tienen un motor nuevo que acierta la parte lenta, y han encontrado errores reales en el motor de la red.
4. El equipo gastó demasiada energía en **papeleo de control** (62 revisiones y más de una docena de «adendas» a la regla en unas 44 horas de trabajo) y demasiado poca en **diagnóstico**: la causa concreta del fallo del motor 3 se encontró al final, con dos pruebas baratas que podían haberse hecho al principio.
5. La **nota** con la que se elige al ganador está mal diseñada: premia al modelo que más se equivoca en lo que a ti te importa (`ENTREGA-FULL.md:10-14`).
6. La prueba **en la red** —que es para lo que quieres la neurona— se hizo el último día, y descubrió que ninguno de los dos candidatos sirve y que la red ya incumplía de partida lo que la misión daba por hecho.
7. La comunicación contigo fue **sincera y clara**, pero irregular: primero te preguntaban demasiado, luego se rindieron dos veces en 24 horas y tuviste que empujarles.
8. **No recomiendo volver a mandarles lo mismo con reglas nuevas.** Otra ronda sobre el mismo dibujo no añade información.
9. **Recomiendo cambiar la meta y conseguir datos**: enviar ya el correo al laboratorio (lleva pendiente desde el 22/11), usar los datos en bruto de Salman que hoy están guardados bajo llave, y pedir una Full que «funcione bien en la red y sea compatible con lo medido», no «idéntica».
10. Si se relanza el equipo, que sea más pequeño, con un presupuesto cerrado, la red como prueba desde el primer día y un revisor que también discuta los supuestos de partida, no solo las formas.

---

## 2. Qué veo bien

**2.1 Honradez científica de verdad.** La entrega no maquilla nada: pone en primer plano que «entregamos el modelo de la fase 1 como "mejor hasta ahora", no como bueno» (`ENTREGA-FULL.md:5`), que gana por la penalización y no por parecerse más (`:10-14`), y lista todos los supuestos sin dato (`:83-116`), incluido «lo más parecido a un parche de esta fase» (la zona de disparo a 200 µm, `:95`). Esto es poco frecuente y es lo que más confianza da.

**2.2 El revisor funcionó como freno real, no decorativo.** Cazó parches disfrazados (recortar un margen mirando la diana, `LECCIONES.md` L-05), corrigió frases de los informes que iban más allá de los datos (L-08, `LECCIONES.md:22`) y enmendó una regla que favorecía a un candidato (L-03). La entrega salió «corregida con los 17 puntos del revisor» (`informes/PLAN.md` §14.54).

**2.3 Disciplina de «la regla se escribe antes de mirar».** Cada ronda tiene su regla fechada y con huella digital en `banco/examen/reglas/` (L-02, `LECCIONES.md:10`), y cuando se saltaron la norma lo declararon (`ENTREGA-FULL.md:111-114`). Es la mejor defensa contra autoengañarse.

**2.4 Hallazgos sólidos que quedan para siempre:**
- La 3C bien leída: 8 disparos y no 7, escalón de 6,0 s, partida en −45,3 mV (`informes/FINAL.md:33-36`). La misión arrancó con el dato equivocado (`MISION.md:45`).
- El motor 3, con la forma real de la neurona, acierta reposo, meseta y retraso del primer disparo (0,20 s frente a 0,17 real; `ENTREGA-FULL.md:38`).
- La causa del «un solo disparo» del motor 3: la zona de disparo se queda atascada arriba, sin potasio que la baje («bloqueo por despolarización», `informes/ingenieria-junta-final.md:24-27`).
- Un error real en el motor de la red (dos piezas, B y E, mal escaladas; `FINAL.md:89-91`) y el desmentido de otro que no existía (L-23).
- El descubrimiento de que **la red ya da hoy 26–46 Hz en reposo en las Full**, no los ≈ 0 Hz que se creía (L-24, `LECCIONES.md:56`).

**2.5 Memoria ordenada.** `LECCIONES.md` (28 lecciones con su fuente) y `CATALOGO.md` son de lo mejor del proyecto: evitan repetir caminos muertos. Las 17 hipótesis descartadas tienen su porqué (L-17).

**2.6 La junta final de especialistas** (biólogo, ingeniero, matemático) es el momento de más calidad intelectual: tres diagnósticos independientes, cortos, con datos (`informes/*-junta-final.md`). El matemático dice con claridad lo esencial: «el ganador lo decide la penalización, no el ajuste» y «la 3C no puede confirmar nada: solo describe» (`matematicas-junta-final.md:27-28`).

---

## 3. Qué veo mal o dudoso

### 3.1 El encargo era inalcanzable tal como estaba escrito — gravedad ALTA (es la raíz)

- La meta: «idéntica a una real, y SIN PARCHES», lista para un experimento sorpresa (`MISION.md:7-9`).
- Los datos: **una sola célula, una sola traza**, leída de una figura (`PLAN.md:25`); la corriente del escalón no está rotulada (se supone 50 pA y se mezclan 40, 50 y 60) y la duración es dudosa (`ENTREGA-FULL.md:86-87`); el voltaje de partida depende de una deducción sobre la pipeta (`:88`).
- Las piezas para construir «por dentro» no existen: ninguna curva del sodio está medida en interneuronas de mosca (`FINAL.md:58`); se usaron curvas de huevo de rana, de cucaracha y de otras neuronas.
- El umbral y el freno principal se calibran con Seki, que el propio biólogo califica de «FRÁGIL para números»: a la misma tensión, la clase de Seki dispara de forma sostenida y la Full casi no, y sus disparos miden el doble (`informes/biologia-supuestos.md:14, 25-26`).

**Mi juicio:** con esto, «idéntica» no es una meta científica alcanzable; ocho disparos de una célula son, en buena parte, una tirada de dados (los tardíos los pone el ruido). Lo alcanzable es «compatible con lo medido, dentro de una banda, y útil en la red». La regla «sin parches» era correcta, pero combinada con «idéntica» y con tan pocos datos formaba una exigencia imposible. El equipo lo vio a las 9 horas (`FINAL.md:7`, 22/11 07:39) y tenía razón en el fondo; lo que no supo fue proponerte una meta alternativa en vez de un «no se puede».

### 3.2 Varios supuestos de partida venían cerrados por la misión y condicionaron todo — gravedad ALTA

- La misión fijaba como decisiones tuyas en vigor la fuga de la pipeta que deja la célula en −46 mV, los dos compartimentos, R 630, etc. (`MISION.md:25-38`). El equipo cambió cinco de ellas con datos (`FINAL.md:61-69`), lo cual está bien, pero la más cargada —**que los −45 mV se deben enteros a la pipeta**— se mantuvo.
- El biólogo la marcó «causa FRÁGIL»: puede ser sello, puede ser membrana dañada o puede ser que la célula estuviera de verdad despolarizada por la red (registro en la mosca viva), y «cambia qué célula se está modelando» (`biologia-supuestos.md:13` y §3).
- Sobre ese supuesto se levanta un filtro durísimo, el «ajuste pasivo»: eliminó 175 de 194 candidatos (L-20) y es lo que tumbó las variantes con más sodio (L-12). Es decir: **el muro contra el que chocaron los tres motores («o no dispara, o el pasivo es imposible») depende de un supuesto frágil y de una corriente desconocida.**

No afirmo que el supuesto sea falso; afirmo que nadie tuvo el encargo de ponerlo a prueba como hipótesis rival, y que el propio modelo del equipo, metido en la red, se queda a −29/−38 mV solo por la entrada de la red (`banco/registros/fase3/x4.md:10`), lo que hace verosímil la tercera explicación del biólogo.

### 3.3 La nota que elige al ganador premia lo contrario de lo que quieres — gravedad ALTA

- Gana la fase 1 (−47,4) frente al motor 3 (−52,2), pero sin penalización el motor 3 ajusta mejor, y falla 7 dianas frente a 11 (`ENTREGA-FULL.md:10-13`).
- La nota tiene un «suelo»: equivocarse con 39 disparos cuesta lo mismo que con 1 (`:14`).
- La penalización por «haber buscado» (≈ 5,3 puntos) es mayor que la diferencia entre los modelos (≈ 5) (`matematicas-junta-final.md:35`).

**Mi juicio:** una regla estadística muy elaborada (logaritmos de verosimilitud, penalizaciones «ln 33») aplicada a ocho disparos de una célula da una falsa precisión. El equipo lo dice con honradez, pero no la sustituyó. Una regla sencilla por escalones («primero: no dispara en reposo; segundo: primer disparo entre 0,05 y 0,5 s; tercero: entre 4 y 16 disparos…», que es justo su criterio §14.33, `PLAN.md:853`) habría servido mejor que la nota.

### 3.4 La prueba en la red llegó el último día — gravedad ALTA

- La neurona es para la red. La misión daba por hecho «en la red: reposo ≈ 0 Hz y pico 84–100 Hz» (`MISION.md:76`).
- El 23/11 el técnico vio que la red ya da 26–46 Hz en reposo con la Full actual (L-24). La prueba de los candidatos en la red (X4) se corrió el 26/11 a las 20:10 (`DIARIO.md`, últimas líneas): **0 de 8 cumplen en ambos**; el motor 3 se queda mudo y la red se desinhibe (`ENTREGA-FULL.md:19-27`).

Consecuencias: (a) la recomendación final («integrar la fase 1») equivale a **dejar la red como está**, después de todo el trabajo; (b) hay un problema en la red (o en la premisa de la misión) que es anterior a la Full y que nadie tiene encargado; (c) si la red hubiera sido una prueba desde el primer día, el motor 3 «mudo con olor» se habría visto dos días antes.

### 3.5 Diagnóstico tarde, mallas pronto — gravedad MEDIA-ALTA

- Fase 3: 138 archivos de malla, ≈ 1 500 puntos, ≈ 410 simulaciones (`ENTREGA-FULL.md:118-123`).
- La causa del fallo del motor 3 la halló el ingeniero en la junta final con **dos pruebas cortas de «quitar y poner»** (`ingenieria-junta-final.md:3-7`), y desmintió la explicación que el equipo manejaba: «No es la inactivación lenta: quitándola sale igual» (`:25`).
- `METODO.md` (§1.4 «cuenta de servilleta antes de simular», §3 «mirar los residuos») ya pedía esto, pero se escribió el 25/11, con el trabajo casi acabado.

### 3.6 La conclusión «con los datos publicados no se puede hacer mejor» va más allá de lo demostrado — gravedad MEDIA

- La entrega lo afirma (`ENTREGA-FULL.md:16`) y atribuye la causa, «según el biólogo», a la inactivación lenta del sodio (`:17`). El correo para el laboratorio repite «We traced this to parameters…» (`informes/entrega-5-datos-y-pdf.md:19`).
- Pero la prueba del ingeniero contradice esa causa para el mejor modelo (`ingenieria-junta-final.md:25`), y su vía alternativa (más potasio) dio 7 disparos, aunque en ráfaga (`:43`), y solo se probó en una ronda corta de ≈ 22 corridas.
- Lo demostrado es más modesto: **«con estas tres arquitecturas y estos supuestos no sale»**. Es exactamente la corrección que el revisor impuso en la fase 1 (L-08) y que en la entrega final se relajó. Además quedaron sin probar la vía del biólogo (inactivación más lenta, 10 s) por «no tener dato en insectos» (`PLAN.md` §14.49), criterio que no se aplicó a la zona de 200 µm, que tampoco lo tiene.

### 3.7 Hay más datos de la Full real guardados que usados — gravedad MEDIA (y es una oportunidad)

- Existen datos **en bruto** de Salman sobre la Full (`all_cc_pre_drugs.pzf`, `cc_analysis.xlsx`), sellados como examen: «nadie que construya el modelo los abre» (`PLAN.md:422`).
- De ellos solo se sacó la prueba X2, que «no tiene potencia»: no distingue un modelo bueno de uno malo (`banco/examen/potencia_resultado.md:5`; `ENTREGA-FULL.md:69, 81`).
- Mientras, se calibró con Seki, que quizá no es la Full (§3.1).

**Mi juicio:** se guardó como examen el mejor dato de la célula verdadera y se construyó con el dato de una célula dudosa. Con tan poca información, reservar un examen que no examina es un lujo. No he abierto esos archivos; qué contienen exactamente hay que comprobarlo.

### 3.8 Demasiada burocracia para el tamaño del problema — gravedad MEDIA

- 62 informes de revisión, un plan de 175 KB con numeración hasta §14.54, un diario de 194 KB y adendas 5, 5b, 5c, 6, 7, 7b, 8, 8b, 9, 9a, 9b, 9d, 10, 11, 11a (nombradas en `informes/revision-43…62`, `PLAN.md` §14 y `LECCIONES.md` L-02, L-03), todo en unas 44 horas de trabajo efectivo (21/11 23:00 a 23/11 17:30) más el 26/11.
- Dos adendas iguales escritas a la vez por director y matemático (`PLAN.md` §14.51).
- El revisor comprueba formas (¿estaba la regla escrita antes?, ¿coincide la huella?) con mucho rigor, pero su papel no incluye discutir los supuestos de partida ni la estrategia (`roles/revisor.md:9-15`).

El control contra parches funcionó; el coste fue que el sistema optimizó «no hacer trampas» por encima de «entender la neurona».

### 3.9 Comunicación con Alberto: sincera, pero con vaivenes — gravedad MEDIA

- **Bien:** mensajes cortos, claros y sin triunfalismo (`chat/chat.jsonl`, 23/11 11:33 y 14:41); informes por Telegram en cada cierre.
- **Mal 1 — preguntar de más:** las dos primeras dudas eran técnicas (¿592 o 610 MΩ?; `dudas/D-20261121-2325-director.json`), lo que provocó tu «¿dónde está su iniciativa propia?» (`CLAUDE.md` del equipo).
- **Mal 2 — rendirse pronto, dos veces:** «La misión no está cumplida» a las 9 horas de empezar (`FINAL.md:7`), y el 22/11 a las 22:26 «necesito que elijas: (1) cerrar aquí (recomendado)… El equipo queda en espera» (chat). Hizo falta tu orden de las 00:33 (`MISION.md:161-166`).
- **Mal 3 — la pizarra, 12 horas sin notas** mientras trabajaban (chat 22/11 15:41; L-27).
- **Mal 4 — el correo al laboratorio:** el director lo ofreció el 22/11 a las 07:39 y otra vez a las 22:26; el borrador no se escribió hasta el 26/11 (`entrega-5-datos-y-pdf.md`) y no consta que se haya enviado. Era la acción más barata y de más valor de todo el proyecto, y la única que solo tú puedes hacer.
- **Mal 5 — a ti te falta una hoja de una página.** La entrega es clara para un técnico, pero sigue hablando de «D5, D12, adenda 5c, E_n, g_Kdr». Tú necesitas: qué funciona, qué no, qué decides tú.

### 3.10 Dependencias frágiles de infraestructura — gravedad BAJA-MEDIA

- El 22/11 a las 03:45, 191 simulaciones cayeron sobre el servidor y tumbaron Jarvis (L-25).
- El 26/11 la última tanda de 16 simulaciones esperó a tu PC desde las 07:06 hasta la tarde (chat 07:06 y 11:09; fin a las 16:36, `PLAN.md` §14.53). Todo el equipo parado por 16 corridas.

---

## 4. ¿Merece la pena volver a mandar al equipo con reglas nuevas, o hay una solución mejor?

**Respuesta corta: no con la misma meta. Sí, de forma acotada, con otra meta y con datos nuevos.**

### Por qué no repetir

1. **El dibujo está exprimido.** Tras ≈ 8 decisiones de diseño tomadas mirando la 3C, cualquier acierto nuevo sería «el diseño número 15 elegido mirando la misma figura» (`matematicas-junta-final.md:70`). Aunque saliera una neurona con 8 disparos, no sabrías si acertará tu experimento sorpresa.
2. **La orden «no os rindáis» ya dio lo que podía dar.** Entre el 23/11 a las 00:33 y el cierre produjo el motor 3 y el diagnóstico, que es lo mejor del proyecto; pero la ronda 6 ya rindió casi nada (0 de 180 y 23 de 240 semillas con disparos tardíos, `PLAN.md` §14.53). Insistir más sin información nueva empuja a un equipo de agentes hacia lo único que queda: parches bien vestidos.
3. **El problema de la red es anterior a la Full.** Aunque la Full aislada saliera perfecta, hoy la red la hace disparar a 26–46 Hz en reposo (L-24). Hay que mirar eso antes.

### Qué haría yo, por orden

**Paso 1 (tú, esta semana; coste casi cero): enviar el correo al laboratorio de Wilson.** El borrador está en `informes/entrega-5-datos-y-pdf.md:13-30`. Antes de enviarlo cambiaría la frase «We traced this to parameters…» por algo más prudente («our models fail to reproduce…»), por lo dicho en §3.6, y pondría primero la pregunta más fácil de contestar: la corriente y duración del escalón de la 3C y si se compensó la fuga. Una sola respuesta a eso elimina la mayor incertidumbre de todo el trabajo. Y subir los 4 PDF pendientes (`:34-39`).

**Paso 2 (decisión tuya): cambiar la meta.** De «idéntica y sin parches» a tres niveles:
- **Obligatorio:** en la red, la Full calla en reposo y responde al olor con una ráfaga breve (lo que el artículo describe con palabras: «highly transient», `MISION.md:73`); aislada, no dispara en reposo.
- **Compatible:** con el escalón de la 3C, primer disparo entre 0,05 y 0,5 s y entre 4 y 16 disparos (su propio criterio, `PLAN.md:853`), sin exigir los tiempos exactos de cada disparo.
- **Declarado:** cada pieza sin dato se permite como hipótesis con su margen razonable y se entrega no «una neurona» sino **dos o tres variantes plausibles**. Tu experimento sorpresa sirve entonces para lo que de verdad sirve: decir cuál de las variantes sobrevive.

**Paso 3 (equipo pequeño, presupuesto cerrado): abrir los datos en bruto de Salman.** Son de la Full verdadera. Usar una parte para calibrar (en lugar de Seki) y guardar otra parte como examen. Un día de trabajo, dos agentes (lector e investigador) más revisor. Si esos datos no dan nada, se sabrá pronto y barato.

**Paso 4 (antes de tocar la Full otra vez): un encargo corto sobre la red.** ¿Por qué las Full reciben tanta entrada que disparan a 26–46 Hz en reposo y se saturan a 300 Hz? Puede que parte del «problema de la Full» sea de la red. Además, aplicar el arreglo del motor real que ya está preparado (`informes/tecnico-motor-real-f3.md` §7), que es tuyo de aprobar.

**Paso 5 (solo si 1–4 aportan algo): una campaña más sobre el motor 3, con tope de 3 días y ≈ 150 simulaciones**, que empiece por dos cosas que quedaron sin hacer: tratar el voltaje de partida de −45 mV como hipótesis con tres explicaciones rivales (§3.2), y probar las dos vías que la junta dejó abiertas (potasio en la zona de disparo; inactivación más lenta) como hipótesis declaradas, no como búsqueda en malla.

**Lo que conservaría pase lo que pase:**
- `LECCIONES.md`, `CATALOGO.md` y `METODO.md` (valen para cualquier otra neurona del proyecto);
- el motor 3 (`motor3/`) como base futura, y el motor de fase 1 como referencia;
- la lectura corregida de la 3C y los ficheros de `banco/` que la miden;
- las tres juntas finales y `informes/biologia-supuestos.md` (el mejor documento para entender qué es sólido y qué no);
- el sistema de reglas fechadas en `banco/examen/reglas/`, simplificado;
- la lista de datos que faltan.

**Lo que no conservaría:** la nota por verosimilitud con suelo y penalizaciones; el examen X2 tal como está; la costumbre de una revisión formal por cada adenda.

---

## 5. Cómo mejoraría al equipo (concreto)

**5.1 Menos gente a la vez y papeles fundidos.** Hoy son director + 9 papeles (`roles/`), con un máximo de 4 vivos por la memoria del servidor. Propongo un núcleo de 4: director, **constructor** (técnico + banco), **científico** (biólogo + investigador + lector) y revisor. Ingeniero, matemático y bibliotecario, solo por encargo puntual, como ya se apuntaba en `DIRECTOR-SESION.md` §2.

**5.2 Un revisor con dos sombreros.** Mantener el actual (formas, parches, huellas) pero reducir sus visados a tres puertas por ronda: regla antes de simular, montaje, conclusión. Y añadir un encargo nuevo, una vez por fase: **«abogado del diablo de los supuestos»**, que elija los dos supuestos heredados más cargados (hoy: la fuga de la pipeta y «Seki es la Full») y escriba qué pasaría si fueran falsos y cómo comprobarlo barato. Nada de lo que venga en la misión como «decisión en vigor» debe estar exento.

**5.3 Regla nueva para el director: diagnóstico antes que malla.** Antes de cualquier barrido de más de 20 simulaciones, una prueba de «quitar y poner» pieza a pieza sobre el mejor modelo, y una cuenta rápida escrita de qué se espera. Es lo que hizo el ingeniero al final (`ingenieria-junta-final.md` §1) y lo que pide `METODO.md` §1.4.

**5.4 La red como prueba desde el primer día.** Cada candidato que pase los filtros básicos se mete en la red (3 semillas, es barato: 6 corridas, `x4.md`) antes de seguir afinándolo aislado. «Solo informa», pero se mira siempre.

**5.5 Sustituir la nota por una escalera de criterios.** Primero lo cualitativo y obligatorio (no dispara en reposo, retraso, número de disparos en banda, responde en la red); solo entre los que lo cumplan se desempata con números. Un modelo que dispara 39 veces no puede «ganar» nada.

**5.6 Presupuesto y parada pactados contigo al principio.** Para cada fase: días, número de simulaciones y qué resultado significaría «parar y pedir datos». Así no hay ni rendiciones a las 9 horas ni órdenes de «no os rindáis»: hay un contrato. Y cuando se llegue al tope, el director no entrega un «no se puede» sino **tres opciones de meta alternativa con su coste** (lo que faltó el 22/11).

**5.7 Una hoja de una página para ti en cada cierre**, siempre con la misma forma: (1) qué hace bien la neurona hoy; (2) qué hace mal, con el número real al lado; (3) qué he decidido yo y por qué, en tres líneas; (4) qué necesito de ti (solo lo que solo tú puedes hacer) y desde cuándo está pendiente. Sin códigos de dianas ni adendas. El informe técnico va aparte, con remisiones.

**5.8 Lista viva de «pendiente de Alberto» con fecha.** El correo a Wilson, los PDF y aplicar el arreglo del motor real deberían haber estado en una lista visible desde el 22/11, con su antigüedad, y recordarse en cada informe.

**5.9 Que nada se quede parado por 16 simulaciones.** Mientras el PC está apagado, el equipo debería tener trabajo que no simula (lecturas, diagnóstico en papel, redacción), y el director debería avisarte por Telegram de cuánto cuesta la espera («el cierre depende de 16 corridas, ≈ 1 h de tu PC»).

**5.10 Escribir las frases de alcance con cuidado.** Regla fija para director y revisor: nunca «no se puede con los datos publicados»; siempre «no ha salido con estas arquitecturas y estos supuestos: …». Ya la tenían (L-08); que se aplique también al último informe y a lo que sale hacia fuera (el correo).

---

*Límites de esta revisión: no he ejecutado nada ni he abierto los datos sellados; he leído la misión, el guion del director, método, lecciones, la entrega, el informe final de la fase 1, las tres juntas, el chat, las dudas, los papeles del revisor y del matemático, y partes del plan y del diario. No he leído las 62 revisiones una a una ni el código de los motores; de eso se ocupan los otros jueces.*
