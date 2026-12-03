# Revisión 33 · Fase 2: biología, regla del matemático e independencia del examen

*Revisor, 22/11/2026 ~12:55. Antes de programar o medir nada con `motor2/`. Leído: `CLAUDE.md`, `MISION.md`, `PLAN.md` §13 (13.1–13.4), `informes/biologia-fase2.md`, `informes/matematicas-fase2-regla.md`, `matematicas/fase2_dinamica.py` (lo he EJECUTADO: todas las cifras de sus tablas §2.3, §6.2, §6.3, §6.4 y §6.5 salen iguales), `informes/tabla-dianas.md`, reglas `032237` (criterio global), `032337` (H12 v3) y `064501` (H13 v3), `lecturas/pieza-E-shaker.md`, `lecturas/h7-ruido-crece.md`, `full_membrana/bloqueo_despolarizacion.md`, DIARIO 254–265. **No he abierto nada de `banco/examen/`** (ni .md ni .json), para seguir siendo un lector limpio.*

**Siglas.** HH = Hodgkin-Huxley (canales con compuertas). SIZ = zona donde nace el disparo. NaP = sodio persistente. gdl = grados de libertad (números fijados mirando datos). CAL / COMP = diana de calibración / de comprobación. OU = ruido con memoria. KCa = potasio activado por calcio (pieza «A»). F = margen sin dato que se recorre y no se calibra.

---

## 0. Veredicto en cinco líneas

1. **La regla del matemático es buena en lo esencial** (clases de números, prohibiciones, criterio global, potencia previa, parches contados en gdl y juzgados por el examen). Se puede adoptar **con 9 correcciones obligatorias** antes de congelarla.
2. **Hay un parche disfrazado en la regla:** el margen del sodio persistente P {0; 0,015; 0,05} se recortó porque «con P ≥ 0,015 se perdía D7» (resultado de H12). Deja fuera los valores MEDIDOS (10 % en DmNav9-1, el mismo canal de la s de Wang; 20,5 % in situ). Eso es elegir un margen mirando una diana. Corrección 1.
3. **El biólogo separa bien en general**, pero hay tres cosas que hay que cerrar: los desplazamientos de curva «fluoruro + potencial de unión» sin cifra (mando libre), la densidad de Shal sin dato (gdl no contado) y una cita mal etiquetada (Lin 2009, «10–20 % en neuronas»).
4. **Biólogo y matemático se contradicen en tres piezas** (A/KCa, Q10 y Shaker/E), y dos de ellas tocan decisiones de Alberto en vigor (MISION §3: «A, B y E se mantienen»). El director tiene que decidir por escrito ANTES de congelar la v1.
5. **Independencia:** lo que hizo el matemático NO anula el examen sellado (no fija ningún número del modelo con él, y el director ya tenía acceso por diseño), pero sí deja «contaminadas» las piezas que escribió sabiendo las cifras. Medidas en §3: el banco certifica a ciegas para el equipo, el matemático queda fuera de todo lo del examen y de los parches, y ciertas predicciones suyas no cuentan como aciertos ciegos.

---

## 1. Biología (`informes/biologia-fase2.md`)

### 1.1 Lo que está bien

- **Separación «plausible / parche» clara y escrita antes** (§3, §4, §5). La lista del §4 es buena y la hago mía: sodio en el soma, mover curvas curva a curva, elegir la entrada de I_M/I_S con la pausa, el suelo con la tardía de Seki, reglas de umbral, un tercer estado, ruido inyectado en la SIZ, la KCa sin identidad, la geometría como mando, retocar lo pasivo.
- **Sitio del sodio con fuentes de mosca** 🟢: Ravenscroft 2020 (DAS), Schenk y Gaudry 2022 (LN), Gouwens y Wilson 2009 (PN). Coincide con la arquitectura adoptada (PLAN §13.4).
- **Números comprobados:** h∞ de O'Dowd −40/6 da 0,70 · 0,061 · 0,023 a −45 · −23,6 · −17,6 mV (rehecho: correcto). λ en continua con Rm 20,8 kΩ·cm², Ri 266 Ω·cm y Ø 1,4 µm = 0,52 mm; 60 µm = 0,12 λ (correcto). λ a 300 Hz ≈ 0,13 mm (dice ≈ 0,1; vale como orden).
- **Predicciones escritas antes y refutables** (§5), incluida la que tumbaría el núcleo (§5.7) y dónde mirar primero (geometría, no curvas).
- Declara que no ha abierto nada sellado. Sus 🟡 de resúmenes de búsqueda están marcados como tales.

### 1.2 Problemas (por gravedad)

1. **Mando libre disfrazado en §3.3:** «TEH1 10–16 mV 🟢 + fluoruro de la pipeta "unos mV" ⚪ + criterio de cada laboratorio para el potencial de unión». El fluoruro va sin fuente («conocimiento general; en mosca no está medido») y sin cifra; el potencial de unión, sin cifra. Juntos dan un desplazamiento continuo de ≈ 15–25 mV sin dato: es exactamente el tipo de mando que el §4.2 del propio informe prohíbe. → Corrección B1.
2. **Shal: densidad sin dato y papel en una diana gastada.** No hay ninguna medida de IA, Shal ni Shaker en LN de mosca (`pieza-E-shaker.md` §42, 🟢 ausencia). El informe pone a Shal en soma y ramas como el responsable del retraso del primer disparo (D7), pero no dice de dónde sale su densidad. Si se elige para que salga el retraso, es un parche sobre D7 (que además está gastada). Y su base es 🟡 de resúmenes con autoría «por confirmar» (PMC2944697, póster BMC 2010). → Corrección B2.
3. **Cita mal etiquetada:** «NaP 10–20 % en neuronas de mosca 🟢, Lin 2009». Lo que dicen nuestras notas (`h7-ruido-crece.md` l.143; `bloqueo_despolarizacion.md` l.16 y 177): **20,5 ± 2,4 % en motoneuronas aCC/RP2 de embrión in situ; 1,5–9,5 % en ovocito según variante; 10 % en DmNav9-1 (Wang 2013)**. No es «10–20 % en neuronas». → Corrección B3 (y enlaza con la corrección 1 del matemático).
4. **«Coherente con los 25–30 mV del soma» (§2) no está comprobado y choca con lo ya escrito.** PLAN §10 (l.431) dejó que con la geometría medida el soma vería ≈ 40–45 mV; el ingeniero da ahora disparo en el cuerpo ≈ 0,57 del de la SIZ (0,26–0,97). Con un disparo de SIZ de ≈ 70–90 mV eso son ≈ 40–50 mV. Además D14 está «SIN APROBAR» y puede estar recortada por la pluma (`tabla-dianas.md` §4). No puede usarse como apoyo. → Corrección B4.
5. **Choques con decisiones de Alberto en vigor (MISION §3: «A, B y E se mantienen»).** El biólogo saca la KCa A (§4.8: «abstracción sin identidad») y KCNQ (B), y dice que Shaker (E) es el más prescindible y «se puede quitar». El PLAN §13.2 lista KCa (A) y KCNQ (B) en el motor. No digo que el biólogo no tenga razón (la identidad de A ya era débil en `biologia-adaptacion.md`), pero el director tiene que decidirlo él, con dato, y contárselo a Alberto (MISION §3 lo permite así). → Corrección C1 (conjunta).
6. **Menores:**
   - §0.5 y tabla: «meseta a −17,6 mV sin disparar». D11 no es la meseta (−23,57), es el máximo de una loma a 1,43 s. Cambiar la palabra.
   - §0.5/§1.2: «las dos velocidades medidas de recuperación (0,23 y 5,1 s) son precisamente dos» como apoyo de los dos estados. Son tiempos de RECUPERACIÓN, no de entrada; coincidir en «dos» es un apoyo ⚪ débil, no 🟢. Marcarlo ⚪.
   - Predicción del §1.4 (desde −60, primer disparo MÁS tarde) frente a la P4 del matemático (desde el reposo, ráfaga MAYOR). No se contradicen necesariamente, pero conviene escribirlas juntas como una sola predicción conjunta (retraso y tamaño de la ráfaga) antes de correr.

---

## 2. Regla del matemático (`informes/matematicas-fase2-regla.md` + `matematicas/fase2_dinamica.py`)

### 2.1 Lo que está bien

- **Cuatro clases de números** (M medidos, R recalibrados con el mismo dato, N nuevos ≤ 2, F sin dato que se recorren y nunca se calibran). Es la forma correcta de contar.
- **Calibración conjunta R4–R6 con log-prob y margen −2** para que D7 no fije dos cosas a la vez (cierra el fallo de contabilidad de la fase 1). La ampliación única de la malla, escrita antes.
- **g_fuga ≥ 0 como condición física**, y la combinación imposible se tira sin tocar nada. Muy bien.
- **Exigidas previas** incluidas la numérica (dt/2) y los 10 s a −62 mV sin disparar: bien pensado para un motor HH, que puede disparar solo.
- **Prueba de potencia obligatoria** con el motor de la fase 1, y «no decide» si aprueba. Idea correcta (ver 2.2.5 para reforzarla).
- **Límite de versiones:** v1 congelada con sha, como mucho una v2 por razón independiente de la 3C, y cada revisión motivada por la 3C cuenta como camino publicado.
- **Regla de parches:** lista completa antes, orden por gdl, de uno en uno, tope 3 gdl, penalización ln m por búsqueda, el parche entra como MARGEN y no como punto, «tras parchear la 3C ya no juzga», examen abierto a ciegas UNA vez, ln k por elegir entre candidatos tras abrir, máximo 2 aperturas. **Esto sí cierra en lo principal la puerta a ajustar hasta cuadrar.**
- **Cuenta de la pausa** (§2.3) rehecha: a 2,69/s, τ 3,72 s; log-verosimilitud −4,88 frente a −5,70; P(0 en 1,01–2,0 s) 0,17; P(algún hueco ≥ 1,08 s) 0,85. Correcto, y el «algún hueco» corrige bien el mirar después dónde está el hueco.
- **Dinámica (§6):** el marco de disponibilidad h·s + Hopf subcrítica + ruido es coherente, está declarado como cuenta cuasiestática y no como simulación, y las condiciones C1–C5 y predicciones P1–P9 se comprueban en el motor sin usar la 3C. Los avisos (a) D11 exige que la conductancia total crezca ×1,27–2,81 y (b) una sola s no puede dar Seki y los tardíos a la vez, salen de las cuentas (comprobadas).
- **Honestidad:** reconoce que D8–D16 valen ≈ 6 comprobaciones efectivas y que el motor dedicado es el diseño n.º ≈ 9; avisa de que la tardía de Seki se usa para DISEÑAR y no puede citarse como apoyo.

### 2.2 Problemas

1. **Margen de P recortado con un resultado (parche disfrazado).** Clase F: «P {0; 0,015; 0,05}. Ojo: en H12, con P ≥ 0,015 se perdía D7». Los valores medidos son 10 % (DmNav9-1, el canal cuya s∞ se usa, Wang 2013 🟢), 1,5–9,5 % (ovocito, Lin 2009 🟢) y 20,5 % (motoneurona in situ, Lin 2009 🟢). En la regla H12 v3 los CENTRALES eran 0,10 y 0,205. Quitar los medidos del margen porque fallaban D7 es elegir el margen mirando una diana (MISION §2), y además con una diana gastada. Además el biólogo avisa de que parte del «NaP» sale gratis de la ventana m³h: hay que decir cómo se evita contarlo dos veces. → Corrección 1.
2. **R5 contradice la propia regla del §1.1.** El §1.1 dice: si hay varias series medidas, entran TODAS como margen F o se elige una por un criterio fijado antes, «nunca por el resultado». R5, en cambio, calibra la V½ de s como número CONTINUO entre −60,2 y −44,5 con D7, y deja fuera la serie DUM (−70/10,5) que el §1.1 declara. En la v3b (el precedente invocado) D7 elegía dentro de un conjunto CERRADO de curvas medidas, no un número continuo. Interpolar entre dos curvas medidas (una con TEH1, otra sin él) no es una curva medida. → Corrección 2.
3. **A (KCa) en R6 frente al biólogo (§4.8 la llama parche).** El matemático la recalibra y la usa en su dinámica (dientes de sierra, C5); el biólogo la saca del núcleo. No pueden ir los dos a la v1. → Corrección C1.
4. **Q10:** el matemático propone 3 (compuertas) y 1,5 (conductancias); el biólogo dice que corregir con un Q10 inventado NO sería razonable y propone no corregir. Si se elige mirando resultados, es una elección discreta (ln 2 gdl). → Corrección C2.
5. **La prueba de potencia es necesaria pero no suficiente.**
   - El motor de la fase 1 falla de forma grosera (D9 en 0–1 frente a 4; D7 0,00 s). Que suspenda solo demuestra que la prueba detecta fallos gordos.
   - El riesgo real es el contrario: la MEZCLA (≤ 27 combinaciones F × admisibles × 40/50/60 pA) es ancha, y «una semilla hace de real» sobre una mezcla ancha aprueba por ANCHURA. El criterio 032237 ya prohíbe «cae dentro» para elegir variantes, pero el veredicto sobre la mezcla tiene el mismo problema.
   - La regla de la fase 2 ha **perdido** la condición que tenían H12 v3 y H13 v3: «se apoya solo si cumple en ≥ 1/3 de la sub-malla CENTRAL; solo extremos = compatible solo en el borde». → Corrección 3 (y recomendación R1: segunda referencia de potencia «casi buena», p. ej. el propio motor dedicado con UNA sola s, que la P9 predice que falla).
6. **D14 para calibrar el acoplamiento (N2).** D14 está «SIN APROBAR», leída con pluma y posiblemente recortada (`tabla-dianas.md` §4). Además el ingeniero ya fija el tallo por la anatomía: 51 MΩ [32–82]. Calibrar con una diana que puede estar recortada sesga hacia acoplamientos débiles. → Corrección 4.
7. **Parches: falta decir QUÉ dianas se comen.** «Cada gdl de parche se come una» diana de la 3C, pero no dice cuál ni quién la elige. Si se elige después de ver qué diana falla, el parche se ajusta justo con la diana que tenía que demostrar algo. Y la «lista completa» de parches tiene que congelarse (sha) antes de ajustar el primero, con lo que no esté en la lista prohibido. → Corrección 5.
8. **Excepción de R1 («suspende igual con y sin parche → no se atribuye al parche»).** Razonable en lógica, pero (a) la escribió quien ha visto R1, y (b) P7 dice que D9 depende de forma exponencial del ruido: si el OU falla R1, el ruido que hace los tardíos está mal y el aprobado de la 3C queda tocado. «Cumple salvo el ruido» no puede usarse como aprobado para pasar a la propuesta a Alberto. → Corrección 6 (junto con §3).
9. **Menores:**
   - §2.1: D15 «nadie la ha usado». Decidió en H12 v3 y en H13 v3; está vista. Corregir la frase (no cambia su papel).
   - §1.3: «≤ 8 gdl frente a ≈ 10» no cuenta las elecciones estructurales (una o dos s, sitio de la SIZ con 2 variantes, Q10 sí/no, Shal sí/no). Si alguna se decide tras ver la 3C, suma ln k. Escribirlo.
   - §1.4: la elección de qué 3 márgenes F van a la mezcla principal y qué va «en su valor central» es también una decisión: tiene que estar escrita antes y no puede cambiarse después.
   - §2.3: dejar la pausa «solo información» se entiende (no tiene potencia), pero el recuento «entre 1,025 y 2,07 s» era COMP en la tabla y es lo que distinguía a los modelos que disparan de forma continua (la fase 1 daba 3–14). Con el criterio «una semilla hace de real», una diana sin potencia frente a un modelo tipo Poisson no penaliza (su intervalo incluye el 0), y sí la conserva frente a uno que dispara seguido. Recomendación R2.

### 2.3 ¿La regla de parches cierra la puerta a ajustar hasta cuadrar?

**Sí, en lo grueso, si se aplican las correcciones 5 y 6.** Quedan dos rendijas: (i) elegir después qué diana de la 3C se «come» cada parche (corrección 5) y (ii) que la lista de parches se escriba tras ver el diagnóstico y se amplíe sin coste (corrección 5: lista congelada, y toda adición posterior suma ln m con m = total de parches considerados, también los de la lista inicial).

---

## 3. Independencia: el matemático abrió X2.md, X5.md y R1.md

**Hechos.** Él mismo lo declara (informe l.7; DIARIO 12:47). Los .md del examen contienen las cifras (él dice «conozco las cifras»). No abrió los .json ni los guiones. El matemático no construye el motor, pero escribe la regla que lo juzga y la parte del examen (§5.5). Yo no he abierto el examen, así que no puedo comprobar directamente que nada esté «a medida».

**¿Compromete el examen?** **No lo anula; lo debilita en puntos concretos.**
- El examen sigue valiendo como juez porque ningún número del modelo se fija con él: las clases M/R/N salen de la 3C, de Seki y de la anatomía, y ninguna cifra del §1 ni del §2 cita Salman ni la 3B.
- El acceso ya era «banco y director»: el director, que decide el diseño, conocía las cifras por diseño. El matemático añade un segundo lector con influencia en el diseño, no crea el problema de cero.
- Pero quedan **contaminadas** las piezas que escribió sabiéndolas, y que pueden mover el resultado del examen: el procedimiento del §5.5 (sobre todo la «escala de corriente a igual ΔV» de X2 y la excepción de R1), los márgenes F que pesan en escalones desde el reposo (τ_s, k_a, P, el recorte de P), el Q10, y la predicción P4 (desde el reposo, que es justo X2).

**Decisión del revisor (qué hacer):**
1. **No se re-sella ni se cambia el examen.** Se sigue con X2, R1 y X5 como juez.
2. **Certificado a ciegas del banco** (que tiene acceso legítimo): antes de congelar la regla, el banco compara con las fichas X2/R1/X5 (a) el §5.5, (b) los márgenes F y el recorte de P, (c) el Q10, (d) la excepción de R1, y escribe en `banco/examen/reglas/` una nota que diga solo «ninguna de estas decisiones favorece ni perjudica de forma visible el resultado del examen» o «la decisión N lo hace (sin dar cifras)». Si señala alguna, la reescribe el director con el lector sin el matemático.
3. **El matemático queda fuera** de: definir o cambiar nada del examen, escribir o ordenar la lista de parches, elegir márgenes nuevos a partir de ahora, y evaluar el examen. Puede seguir con la dinámica, la potencia y la contabilidad de gdl (lo que no depende del examen). Él mismo ya se apartó de los parches (§5, l.7): se mantiene y se amplía a los márgenes.
4. **Etiqueta en el informe final:** la P4 del matemático (y cualquier predicción suya sobre escalones desde el reposo o sobre ruido en reposo) se marca «escrita con el examen visto»: si X2 o R1 la confirman, NO cuenta como acierto ciego. La predicción del biólogo §1.4 sí es ciega (declara no haber abierto nada).
5. **Registro de accesos:** desde ahora, cada apertura de `banco/examen/*.md|*.json` se apunta en el DIARIO (quién, qué, para qué). Recomiendo que el banco ponga un `LEEME` de advertencia en la cabecera de la carpeta y no deje cifras en archivos `.md` de nombre tan visible (el `.md` era la puerta).

---

## 4. Correcciones obligatorias (numeradas; antes de congelar la regla y la v1)

**Matemático / regla:**
1. **Margen de P:** rehacerlo con los valores MEDIDOS (como mínimo {0; 0,10; 0,205}, o {0,015; 0,10; 0,205}), sin recortarlo por D7. Si P alto rompe D7 en el motor nuevo, eso es un resultado que se informa (y lo resuelve la calibración conjunta R4–R6, que es donde D7 vive), no un motivo para quitar el valor medido. Escribir cómo se separa el NaP explícito de la corriente de ventana m³h para no contarla dos veces.
2. **R5:** que la s se elija dentro de un conjunto CERRADO de series medidas (Wang DmNav9-1 · Wang + TEH1 · DUM lenta) con el criterio de prioridad del §1.1 o como margen F, igual que en la v3b; no como V½ continua. Si se quiere continua, cuenta como 1 gdl nuevo de clase N y se declara.
3. **Veredicto sobre la mezcla:** recuperar la condición de H12 v3/H13 v3: «cumple» exige que cumpla en ≥ 1/3 de la sub-malla CENTRAL de los márgenes F (central declarado antes); solo en los extremos = «compatible solo en el borde». Se da también la log-prob por combinación como información.
4. **N2 / D14:** si el tallo queda fijado por la anatomía (51 MΩ [32–82], ingeniero), D14 NO calibra: va como comprobación débil, y como cota inferior (posible recorte de la pluma). Solo si la anatomía no lo fija, N2 se calibra con D14 dentro de [32–82] y con D14 tratada como cota inferior, no como valor.
5. **Parches:** (a) la lista completa de candidatos con su gdl se congela con sha y la firma el revisor ANTES de ajustar el primero; lo que no esté en la lista, prohibido; añadir después suma ln m con m = total de candidatos considerados; (b) para cada parche se declara ANTES qué diana(s) de la 3C pasa(n) a CAL, por una regla fijada ahora (propuesta: la diana cuya física toca el parche según la firma del §6.4, escrita en la lista, no la que mejor salga); (c) la lista la escriben el director y el biólogo, no el matemático (§3.3).
6. **R1 / «cumple salvo el ruido»:** se mantiene como etiqueta, pero no permite proponer nada a Alberto como aprobado; obliga a informar la sensibilidad de D9 al ruido (P7) junto al veredicto. El texto final del §5.5 lo firman banco y director tras el certificado del §3.2.

**Biólogo:**
7. **(B1) Desplazamientos de curvas:** un ÚNICO desplazamiento conjunto de la familia de Para, con valores DISCRETOS y fuente: {0; TEH1 (cifra de Wang 2013)}. El fluoruro y el «criterio del potencial de unión» solo entran si se aporta una cifra con fuente (el potencial de unión ya está corregido en nuestros datos: −13,8 mV de Seki, −13 de Barth-Maron); si no, se quitan.
8. **(B2) Shal y densidades de potasio:** para cada canal (Shal, Shaker, Shab) y compartimento, decir de dónde sale la densidad (medida, préstamo declarado con su célula —p. ej. MN5 ≈ 0,16 nS/pF de IA total 🟡—, o margen F). La densidad de Shal no se calibra con D7 (gastada) ni con la 3C. Confirmar en texto completo, no en resumen, la base de «Shal hace el retraso» (PMC2944697; Schaefer y otros 2010) antes de usarla como argumento.
   **(B3)** Corregir la cita «NaP 10–20 % en neuronas, Lin 2009» por: 20,5 ± 2,4 % in situ en motoneurona de embrión; 1,5–9,5 % en ovocito; 10 % DmNav9-1 (Wang). **(B4)** Quitar «coherente con los 25–30 mV» como apoyo; dejar la altura en el soma como predicción con el número del ingeniero (0,57 [0,26–0,97] del disparo de la SIZ) y con el aviso del PLAN §10 (40–45 mV).

**Director (decisiones que solo él puede tomar, escritas antes de congelar la v1):**
9. **(C1–C3) Tres choques a resolver por escrito, con dato:**
   - **A (KCa):** dentro (R6, matemático; PLAN §13.2) o fuera (biólogo §4.8). Si entra, que sea con su identidad (cac + BK) o declarada como abstracción ⚪ con su gdl; si sale, decirlo como cambio de una decisión de Alberto (MISION §3) y contárselo.
   - **B (KCNQ):** el PLAN §13.2 la lista; matemático y biólogo la dejan fuera. Decidir y escribir.
   - **E (Shaker):** 0,041 nS/pF es densidad de SOMA (`pieza-E-shaker.md` §70) y el matemático la pone «solo en la parte cercana»; el biólogo y el ingeniero ponen Shaker en la SIZ. Decidir dónde y con qué densidad; y cambiar su k de inactivación 5 ⚪ (sin origen) por la leída de Ryglewski y Duch Fig. 3F (k 9–13 🟡), como pide el biólogo.
   - **Q10:** ninguno (biólogo) o 3/1,5 (matemático). Una sola opción fijada antes; si luego se cambia mirando resultados, ln 2 gdl.

---

## 5. Recomendaciones (no bloquean)

- **R1. Segunda referencia de potencia «casi buena»:** además del motor de la fase 1, puntuar el motor dedicado con UNA sola s (la P9 predice que falla). Si la prueba no distingue esa variante, no tiene potencia para lo que importa.
- **R2.** Conservar el recuento «1,025–2,07 s» como COMP dentro del criterio global (no penaliza a un modelo de tasa suave y sí a uno que dispara seguido).
- **R3.** Escribir juntas, antes de correr, la predicción del biólogo §1.4 (desde −60 el primer disparo más tarde) y la P4 del matemático (ráfaga mayor desde el reposo), como una sola predicción conjunta de retraso y tamaño; recordando que la P4 está «escrita con el examen visto».
- **R4.** Potencia también para el examen: que el banco (con acceso) estime con 10 semillas si X2 y R1 distinguen el motor de la fase 1, y que informe solo «tiene / no tiene potencia», sin cifras.
- **R5.** Que el investigador cierre `lecturas/fase2-canales.md` (aún no existía) antes de la v1: el biólogo remite a él para todos los números.
- **R6.** El técnico ya está montando `motor2/` (DIARIO 12:48). Bien que empiece por la estructura y las pruebas P0–P2, pero **ningún número de canal entra en la v1 hasta que estén hechas las correcciones 1, 2, 7, 8 y 9**.

---

## 6. Estado

- **Regla de la fase 2: NO congelable todavía.** Lo será con las correcciones 1–6 (matemático/director), 7–8 (biólogo) y 9 (director), y el certificado del banco del §3.2.
- **Sin visado «OK REVISOR» en esta revisión.** Lo daré al ver la versión corregida.
