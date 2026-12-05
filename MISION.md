# Equipo Full — MISIÓN 3 bis (fija): torneo de modelos de la Full, empezando de cero

*Escrita el 04/12/2026 por encargo de Alberto, tras la tercera revisión externa (`revision-externa-3/01…07`: auditoría de Fable y seis jueces, entre ellos un teórico de sistemas dinámicos nuevo). Sustituye a la misión 3, que pasa a `archivo/mision-3/` como historia cerrada.*

*Se lee ENTERA al empezar, al reiniciar y antes de cada decisión importante. Lo que no está aquí no está pedido; lo que está aquí no se reinterpreta. Si algo resulta imposible o contradictorio, se apunta en §10 (como mucho una página) y se sigue.*

---

## 0. En doce líneas (lo que Alberto ha decidido)

1. **Borrón y cuenta nueva.** Este equipo empieza **sin nada aprendido** de las misiones 1, 2 y 3. Lo que se sabía puede estar mal. Solo valen los **datos originales** (artículos y registros en bruto) y lo que el propio equipo compruebe desde ellos en esta misión (§1).
2. **La pregunta:** ¿qué modelo explica de verdad cómo funciona la neurona Full (lLN2F_b)? No «qué números hacen que el modelo de siempre falle menos».
3. **Tres familias de modelos compiten** con el mismo examen, escrito **antes** de construir ninguno:
   - **A** · biofísico reconstruido desde la biología: canales en compartimentos, pero rehecho desde la base;
   - **B** · reducido: pocas variables (umbral que se mueve, dos zonas), razonado desde la dinámica;
   - **C** · libre: un modelo razonado **desde cero** por un modelador que no ve el trabajo de A ni de B, con la matemática que haga falta.
4. **Controles:** la Full v3 de la misión 3 (congelada, sin tocar) y la LN genérica del motor.
5. **El examen separa los datos para ajustar de los datos para comprobar.** Gana quien acierte en los de comprobación, que nunca se miran al construir.
6. **Pocos números libres:** cada número ajustado a datos se cuenta, y cada uno tiene que ganarse su sitio.
7. **Cada pieza tiene que explicarse físicamente** (qué es en la célula) y tener su dato o su ausencia declarada.
8. **«Graduada» se mide de verdad:** la respuesta tiene que crecer con la intensidad del olor, célula a célula. Y el acierto no puede depender de un solo número (prueba de robustez).
9. **Un programa decide** el ganador (`banco/m3b/elegir.js`), con semillas nuevas emparejadas. El director no lo argumenta.
10. **La red no se arregla aquí.** Lo que sea de la red se apunta para la misión 4.
11. **Al terminar:** entrega, **informe en PDF enviado al Gmail de Alberto** y **parada** hasta que él decida.
12. **No hay prisa.** La misión acaba cuando la lista de §7 está completa.

---

## 1. Empezar de cero: qué se puede leer y qué no

**Por qué** (Alberto, 04/12): «Asegúrate de que el equipo no tenga nada "aprendido" de la anterior misión; deben comportarse de nuevo, como una reprogramación, para cumplir la misión 3 bis sin interferencias de conocimientos previos que puedan ser erróneos». La revisión 3 lo pide también: el equipo anterior estaba anclado en una sola familia de modelos (quince variantes con la misma forma), con 47 000 caracteres de «lecciones» de esa familia.

### 1.1 Lista blanca: lo único que se lee

| Qué | Dónde | Para qué |
|---|---|---|
| Esta misión, `METODO.md`, `roles/COMUN.md` y tu papel | `equipo/` | Las reglas |
| Lo vigente de esta misión | `informes/3b/ESTADO-3B.md`, `informes/3b/DECISIONES-3B.md`, `DIARIO.md` (empieza vacío el 04/12) | Lo que vale hoy |
| **Artículos originales** (PDF y texto) | `~/proyectos/mosca-lecturas/pdf/` y `texto/` | Datos medidos, con su figura o tabla |
| **Registros en bruto** | `descargas/salman-abf/` (16 Full de Salman, ABF), `descargas/salman-abf-5ht/`, `descargas/registros_full/` | Datos medidos |
| **Digitalizaciones de figuras**, solo después de que el documentalista las compruebe contra el PDF en la Fase 0 | `figuras/bm3C*.json`, `figuras/bm2D.json` y parecidos | Datos leídos de figuras 🟡 |
| La geometría real de la Full (árbol de FlyWire) y la copia de la red | los archivos de datos que use el contrato (§5.1), sin sus informes | Entradas del modelo |
| La **infraestructura** (código) | `banco/`, `remoto/`, `nucleo_v6/`, `motor2/datos_red/` | Usarla, no aprender de ella |
| Los datos de esta misión | `datos/3b/`, `examen/` | Lo comprobado aquí |

### 1.2 Lo que NO se lee (archivo cerrado)

- `archivo/` (misiones 1, 2 y 3), `informes/` salvo `informes/3b/`, `lecturas/`, `LECCIONES` y `CATALOGO` (archivados), `pizarra/` anterior al 04/12, `candidatos/`, `entrega/full-v2/`, `entrega/full-v3/` (salvo su código, para envolverla como control), `revision-externa*/` y los `parametros.json` antiguos.
- **Los números de modelos anteriores no son datos.** Que la v3 usara g_Na = 45 o Rm = 50 kΩ·cm² no dice nada de la Full real.
- **Si alguien necesita algo del archivo** (por ejemplo, cómo se leyó una figura), se lo pide al **documentalista**. El documentalista lo **vuelve a comprobar en la fuente original** antes de pasarlo y lo marca «re-comprobado (fuente, fecha)» o «no comprobable». Lo que no se pueda re-comprobar no se usa.
- **Nunca se reanuda a un agente de misiones anteriores** (SendMessage a identificadores viejos): conservan su memoria. Todos los agentes de esta misión son nuevos. `.sync/ids-sesion.txt` empieza vacío.

### 1.3 Las sospechas de los jueces son hipótesis, no hechos

La revisión 3 dejó varias **sospechas**. Se dan aquí para que el equipo las ponga a prueba, **no** para que las crea. Cada una se juzga con el examen, como cualquier otra idea:

| # | Sospecha | Cómo se pone a prueba |
|---|---|---|
| H1 | Los registros de Salman y la Fig. 3C son de **preparaciones distintas**. Una sola membrana sana podría explicar los dos si cada registro lleva su propia conductancia (sello en la 3C, fuga de potasio en Salman). | Fase 0.4 (pliegues) y familia A |
| H2 | El disparo nace en una **zona separada del soma**. Eso explicaría que con olor (entrada por las ramas) llegue a 80 Hz y con corriente en el soma casi no dispare. | Familias A y B, prueba F–I frente a R en Salman |
| H3 | La Full es una célula de **umbral que acompaña al voltaje**: calla en reposo; ante una subida rápida da una ráfaga graduada; con una meseta mantenida da disparos sueltos de ruido. | Familia B, pruebas de §2.4 |
| H4 | Faltan un **potasio A** y un **freno lento** (calcio + potasio activado por calcio, o inactivación lenta del sodio), que harían la respuesta graduada en vez de todo o nada. | Familia A |
| H5 | En la 3C la célula está en el **borde estable** de la zona de bloqueo: tiene que quedar sodio disponible a −23,6 mV sin que haya ninguna banda de voltaje en la que dispare sola. | Las tres familias (R1 y R7) |

Si el equipo encuentra otra explicación mejor, se prueba igual. Ninguna de estas sospechas se puede usar como argumento («lo dijo un juez»).

---

## 2. Qué queremos: el examen (se escribe en la Fase 0, antes de construir nada)

**Objetivo:** un modelo de la Full que, con los números fijados solo con los **datos de ajuste**, acierte en los **datos de comprobación**:
- aislado, como en los registros reales (la 3C y Salman);
- y dentro de la COPIA de la red, en las 4 Full, con respuesta graduada.

Además, cada pieza tiene que tener sentido físico.

### 2.1 Regla de cálculo (la escribe el matemático como código: `banco/m3b/juicio.js`)

```
z = (modelo − real) / σ
σ = √(σ_lectura² + σ_entre_células² + σ_modelo²)
  σ_lectura      = error de lectura o de medida del dato
  σ_entre_células = variación entre células reales. OBLIGATORIA cuando el dato es una sola célula
                   (la 3C es n = 1): se estima con las otras células disponibles o con la literatura,
                   y se declara
  σ_modelo       = error de la MEDIA del modelo entre semillas (DE/√n)
|z| ≤ 2  → CUMPLE · 2 < |z| ≤ 3 → SIN DECIDIR · |z| > 3 → FALLA
```

- **Un modelo no puede cumplir por ser ruidoso.** Si el modelo varía entre semillas mucho más que lo real, eso es un fallo aparte (rasgo «variabilidad»), no una σ más ancha.
- **Recuentos:** σ_lectura = max(1, √real). **Rasgos de sí o no:** proporción de semillas con su intervalo de Wilson.
- **«Graduada» y otras formas se juzgan como pendientes, no como bandas** (por ejemplo, disparos frente a intensidad de entrada: pendiente con IC > 0).

### 2.2 Datos de AJUSTE (con ellos se fijan los números)

Reparto por defecto. El matemático puede cambiarlo en la Fase 0, por escrito y con su razón, **antes** de que exista ningún modelo. Después queda congelado.

| Código | Dato | Fuente original |
|---|---|---|
| J1 | Pasivo de Salman, célula a célula: R de entrada y las dos constantes de tiempo de la carga | registros en bruto ABF (`descargas/salman-abf/`) |
| J2 | Pasivo de la 3C: el salto de voltaje con el escalón, la subida y el voltaje de partida (−45,3 mV, con el potencial de unión corregido) | Barth-Maron 2023, Fig. 3C |
| J3 | Umbral visto desde el soma: el máximo sin disparo en la meseta de la 3C, y el umbral del primer disparo en Salman (con el potencial de unión en la misma escala) | ídem |
| J4 | Subida del umbral con cada disparo (Salman, la célula que más dispara) | registros en bruto |
| J5 | Curvas de los canales como **valores de partida con margen**, no como números libres: sodio Para (Wang 2013), inactivación rápida (O'Dowd), y lo que el biólogo justifique | artículos |
| J6 | **Solo al final y solo una escala** (por ejemplo, la intensidad global de la entrada o g_Na): el pico medio de las 4 Full con olor (S6E) | Barth-Maron 2023, Fig. S6E |

### 2.3 Datos de COMPROBACIÓN (no se miran al construir; deciden el torneo)

**Bloque B · La Fig. 3C, por su forma.** La célula se lleva a −45,3 mV durante ≥ 12 s, con la conductancia propia de ese registro (sello), y se le aplica el escalón con las corrientes probables (50, 100 y 125 pA; 3 s y 6 s).

| Código | Qué | Real |
|---|---|---|
| R1 | Callada antes del escalón | 0 disparos (≥ 95 % de semillas) |
| R3 | Latencia del primer disparo | la de la figura (con su escala) |
| R4 | Disparos durante el escalón | 8 |
| R5 | Frena con el tiempo | los de la figura tras la mitad |
| R7 | Disparos repartidos, no ráfaga y silencio | último disparo en el último 25 %; ≥ 2 en la segunda mitad |
| **R9 (nuevo)** | **Responde al escalón:** la tasa durante el escalón es mayor que la de antes | durante > antes, con IC |
| R6, R8 | Altura del disparo y meseta (en mV) | **Solo informan** mientras no se sepa la corriente que se inyectó |

**Bloque S · Salman, lo que no se usó para ajustar.**
- **F–I de cada célula:** disparos frente a corriente. Se juzga la distribución entre células (cuántas no disparan, cuánto disparan las que sí), no una media.
- **Umbral frente a voltaje previo:** pendiente del umbral de cada disparo frente al voltaje medio de los 10–100 ms anteriores.
- **Rebote:** disparos al soltar los escalones negativos.
- **F–I frente a R:** ¿disparan más las células de R alta?

**Bloque N · Otros datos de la Full o de LN, de otra observable.**
- Rebote tras hiperpolarizar en LN (Nagel y Wilson 2016, Fig. 7–8).
- Adaptación y forma del disparo en LN (Seki 2010, Tabla 1), con su etiqueta de preparación (cerebro aislado).

**Bloque A · En la COPIA de la red** (protocolo X4: 2 s de reposo + 1 s de olor; ventana Hanning de 150 ms; cada Full por separado).

| Código | Qué | Se exige |
|---|---|---|
| A1 | Cada Full en reposo | ≤ 1 disparo/s en ≥ 95 % de semillas |
| A2-r | Cada Full responde al olor | pico ≥ 20 Hz en ≥ 90 % de semillas, célula a célula |
| **A2-grad (nuevo)** | **Respuesta graduada:** el olor a **tres intensidades** (las tres concentraciones de la Fig. 2D de Barth-Maron 2023, traducidas a tasa de los receptores) | la respuesta de cada Full crece con la intensidad: pendiente con IC > 0, célula a célula. Una ráfaga fija **falla** |
| A2-cel | La Full que recibe menos entrada responde algo menos | se enseña, con IC; no decide sola |
| A3-n | Full aislada con la meseta real (+14,5 mV sobre el reposo) más ruido sináptico | disparos sueltos ocasionales sin agotarse |
| A3, A4 | Forma en el tiempo y resto de la red | se miden y se enseñan; **no deciden** (son de la red) |

**Bloque R · Robustez: el acierto no puede depender de un solo número.**
- Con el parámetro más sensible de cada modelo a ±10 % y la entrada a ±15 %, A1 y A2-r se mantienen y A2-grad sigue creciendo.
- Si un ±10 % cambia el pico de 2 a 40 disparos, el modelo **falla** este bloque: es un interruptor.

### 2.4 Pruebas baratas con los datos que ya hay (Fase 0, sin simular)

Separan hipótesis antes de construir nada:
1. **Umbral frente a voltaje previo** en los disparos de Salman y de la 3C (H3).
2. **¿Hay rebote** en Salman al soltar los escalones negativos? (H3, H4)
3. **F–I frente a R** en las 16 células de Salman (H2).
4. **Potencial de unión:** Salman y la 3C en la misma escala.

### 2.5 Cómo se decide el ganador (`banco/m3b/elegir.js`; lo escribe el matemático en la Fase 0)

1. **Puerta absoluta:** para cada candidato y cada bloque de comprobación (B, S, N, A, R), ¿todas sus exigencias tienen |z| ≤ 3 o sí/no cumplido? Si **ningún** candidato pasa la puerta, se dice antes de ordenar: «ninguno pasa», con la frase acotada de §4.12.
2. **Puntuación de comprobación:** Σz² por bloque, con las σ de §2.1. Comparación **emparejada por semilla** con IC 95 % por bootstrap (2 000 remuestreos), todos contra todos, la v3 incluida.
3. **Gana** el de menor Σz² en comprobación si el IC de la diferencia excluye el 0. Orden de bloques: B → S → A → R → N.
4. **Si empatan en comprobación:** AIC/BIC sobre los datos de ajuste (Σz² + 2k o + k·ln n; k = todos los números y elecciones ajustados mirando datos). Si siguen empatados, **gana el de menos números libres**.
5. **Se informa también por pliegues** (§3, Fase 0.4): si un candidato solo cumple con el conjunto con el que se ajustó, se marca «calibración, no validación».
6. El programa escribe su veredicto en `banco/registros/m3b/eleccion_<fecha>.json`. El director lo copia. **No lo argumenta de nuevo.**

### 2.6 Cuántos números libres

- **Objetivo: como mucho 5 números ajustados a datos por modelo.**
- Todo lo demás, **fijado antes** con su margen de la literatura y con un **análisis de sensibilidad** que demuestre que el resultado no depende de él. Si depende, cuenta como libre.
- **Tope duro: 8.** Un modelo con 6–8 solo se admite si cada número de más baja Σz² de ajuste en más de 2,5 (listón de BIC). Se declara en `ESTADO-3B.md`.
- **Las elecciones discretas también cuentan** (dónde poner un canal, qué canal añadir, atar un número a otro) si se tomaron mirando los datos.

---

## 3. El plan: fases fijas, en este orden

### Fase 0 — Datos, examen y andamiaje (sin simular; 1–3 días)

| # | Qué | Quién | Cierre |
|---|---|---|---|
| 0.1 | **Puesta a cero:** fichas, `ESTADO-3B.md`, `DECISIONES-3B.md`, nota `objetivo` en la pizarra. Comprobar las dos máquinas: el PC (`remoto.py estado`) y el trabajador local de servercasa. | director | archivos y commit |
| 0.2 | **Datos de partida re-comprobados desde la fuente:** para cada dato de §2.2 y §2.3, valor, σ_lectura, σ_entre_células y dónde está en el original (página, figura o archivo y canal). Incluye volver a comprobar las digitalizaciones de la 3C y la 2D contra el PDF, y extraer de los ABF de Salman lo que haga falta. | documentalista (+ biólogo) | `datos/3b/DATOS.md` + `datos/3b/*.json`; el revisor comprueba 3 datos al azar contra el original |
| 0.3 | **Las pruebas baratas de §2.4.** | matemático + biólogo | `informes/3b/pruebas-baratas.md` |
| 0.4 | **¿La 3C y Salman son la misma población?** Validación cruzada por conjuntos de datos (pliegues: ajustar con uno y comprobar con otro) sobre un modelo pasivo sencillo. Si no lo son, el examen lo dice: membrana común y conductancia propia de cada registro. | matemático | `informes/3b/pliegues.md` |
| 0.5 | **El examen, como código y congelado:** `examen/EXAMEN.md` (una página para Alberto), `banco/m3b/tolerancias.json`, `juicio.js`, `elegir.js`, el reparto ajuste/comprobación, el protocolo de A2-grad (tres intensidades) y el de robustez. **Juguetes:** casos con y sin diferencia real, un modelo ruidoso que no debe cumplir por serlo y una ráfaga fija que debe fallar A2-grad. | matemático | commit con la etiqueta `examen-3b`; OK REVISOR examen |
| 0.6 | **Andamiaje para comparar de forma justa** (§5.1): contrato de neurona único y carpetas `modelos/<nombre>/`; la v3 envuelta como `modelos/full-v3` (congelada) y la LN genérica como `modelos/ln-generica`; el banco congelado con la etiqueta `banco-3b`; el ruido generado por el banco, igual para todos y portable; semillas de comprobación nuevas (121–140); `elegir.js` comprueba que una comparación es de una sola máquina y con las mismas opciones; prueba de coste; pruebas numéricas (paso de tiempo a la mitad, deriva en reposo); copia de seguridad de los resultados en bruto. | técnico | `informes/3b/andamiaje.md`; las pruebas pasan; el revisor ejecuta una |
| 0.7 | **Cada modelador escribe su plan de familia** (§3, Fase 2): qué hipótesis prueba, qué piezas lleva, cada una con su sentido físico, cuántos números libres y qué lo tumbaría. El de C lo escribe **sin ver** los de A y B. | modeladores | `informes/3b/plan-A.md`, `plan-B.md`, `plan-C.md`; el revisor los ataca |

**Cierre de la Fase 0:** «OK REVISOR examen», con los juguetes ejecutados, 3 datos comprobados contra el original y el plan de cada familia revisado. Informe de una página a Alberto con `examen/EXAMEN.md`: es informativo y no hay que esperar su respuesta.

### Fase 1 — El listón: los controles con el examen nuevo (≤ 60 corridas×semilla)

- `modelos/full-v3` y `modelos/ln-generica`, con **todo** el examen de comprobación y 5 semillas `_elegir_`.
- Así se sabe dónde está el listón y que el examen distingue (la v3 debería fallar R9 y A2-grad; si no, el examen está mal y se revisa antes de seguir).
- **Revisión «con otra pregunta»:** el revisor **mira las trazas**, no solo la tabla: ¿se ve lo que la tabla dice?

### Fase 2 — Construir las tres familias, en paralelo (tope total ≤ 360 corridas×semilla, contando las dos máquinas, §5.2)

Cada familia trabaja **solo con los datos de ajuste**. La puntuación de comprobación **no se ejecuta** sobre un candidato hasta la Fase 3 (el técnico lo impide en el código: el banco de comprobación necesita una orden de la Fase 3).

**Familia A · Biofísica reconstruida** (modelador A, con el biólogo; ≤ 180)

Canales en compartimentos, pero **rehecho desde la base, no sobre la v3**:
1. **Membrana sana común + conductancia propia de cada registro** (sin simular, cálculo pasivo con el árbol real): una sola membrana que dé J1 y J2, cada registro con su conductancia.
2. **Dónde está el sodio:** estado estacionario y estabilidad a −45,3 mV **antes** de simular; después, pocas variantes de dónde nace el disparo.
3. **Sodio con cinética coherente:** un esquema que cumpla a la vez las medidas de Wang (entrada, recuperación y s∞), y una fracción que no se inactive si el dato lo pide.
4. **Potasio A, freno lento (calcio + potasio activado por calcio, o el que justifique el biólogo) y Kdr propio**, una pieza cada vez, con su control (quitar y poner).
5. **Toda pieza nueva, primero en un modelo reducido de 2–3 compartimentos** (estabilidad, bifurcaciones), y después en el árbol.
6. Se puede usar el árbol completo o uno simplificado de 4–6 compartimentos: lo decide el modelador A con el biólogo, por escrito y con su razón.

**Familia B · Reducida, desde la dinámica** (modelador B; en servercasa; ≤ 60 de la cola para la red)
1. **Primero, diagnóstico:** un integra-y-dispara exponencial con umbral que se mueve (rápido y lento) y que sube con cada disparo. Pregunta: **¿hay una sola curva de umbral que dé a la vez la 3C, Salman y el olor?** Si no la hay, es un resultado: dice que los datos son de estados distintos.
2. **Después, candidato:** dos compartimentos (soma casi pasivo y zona de disparo con un sodio reducido), si el diagnóstico pide separar soma y zona.
3. Cada término con su traducción física (qué canal o qué trozo de geometría es).
4. Análisis de plano de fases y de bifurcaciones antes de simular.

**Familia C · Libre, desde cero** (modelador C; ≤ 60 de la cola para la red, más lo que necesite en servercasa)
1. **Ciego:** no lee los planes, los informes ni el código de A y B hasta la Fase 3. Solo lee los datos, el examen, el contrato y la biología de los artículos.
2. **Empieza por escribir cómo cree que funciona la neurona y por qué**, con los datos en la mano. Después propone el modelo, con la matemática que haga falta: no tiene por qué ser un modelo de canales ni un integra-y-dispara.
3. Mismas reglas: sentido físico de cada término, números contados, tope de §2.6 y el mismo contrato.

**Reglas comunes de la Fase 2:**
- **Predicción escrita antes** de cada prueba (pizarra, nota `hipotesis`).
- **Una pieza cada vez, con su control** (quitar y poner).
- **Cada familia entrega 1 candidato** (como mucho 2) con su `parametros.json` (origen y uso de cada número) y su recuento de números libres.
- **Regla de cierre de una variante:** no se cierra con menos de 3 valores, ni con el mejor en el borde, ni con más de la mitad de su presupuesto sin gastar, salvo razón escrita.
- **Revisión del revisor** de cada plan antes de empezar, y de cada candidato antes de la Fase 3.

### Fase 3 — El torneo (≤ 200 corridas×semilla)

1. Candidatos: los de A, B y C, más `full-v3` y `ln-generica` como controles.
2. **20 semillas de comprobación NUEVAS (121–140)**, las mismas para todos, en **una sola máquina**: servercasa, que está siempre encendida, o el PC si así se decide antes. Todos los candidatos en la misma.
3. Todo el examen de comprobación (B, S, N, A, R) sobre cada candidato.
4. `elegir.js` decide. Informe también por pliegues.
5. **Revisión con los datos y las trazas.** Al terminar, el modelador C puede leer A y B y escribir una página comparando las explicaciones.

### Fase 4 — Traducir, si hace falta (≤ 60 corridas×semilla)

- **Si gana B o C:** cada término se traduce a un mecanismo con nombre (qué canal, dónde) y se escribe la **propuesta** de qué habría que cambiar en un modelo de canales para imitarlo. Si el modelo de canales no lo puede imitar, se entrega el reducido como pieza para la red, con su coste.
- **Si gana A:** se escribe qué hace cada pieza desde el punto de vista de la dinámica (qué tipo de umbral tiene, dónde están sus bifurcaciones).
- **Si no gana nadie:** frase acotada, y la lista de los datos que lo decidirían (para los laboratorios).

---

## 4. Reglas fijas

1. **Puntuar solo con los programas del examen** (`juicio.js`, `elegir.js` y los de cada bloque), congelados con la etiqueta `examen-3b`. Si se cambia una regla, se vuelve a juzgar a **todos**, la v3 incluida, y se escribe en §10.
2. **Tolerancia = error del dato** con la regla z de §2.1. Prohibido exigir igualdad exacta con datos leídos de figuras.
3. **Ajuste y comprobación no se mezclan.** Usar un dato de comprobación para elegir una pieza invalida al candidato en ese bloque. El revisor lo comprueba en los manifiestos (qué protocolo se corrió y cuándo).
4. **Calibrar está permitido** con datos de ajuste, declarándolo antes en `ESTADO-3B.md` («Calibraciones»): qué número, con qué dato y en qué margen.
5. **Marcas de origen Y uso:** 🟢 medido · 🟡 leído de figura · ⚪ supuesto o calibrado. 🟢 en el uso solo si se usa en las mismas condiciones en que se midió; si no, «⚪ de origen 🟢».
6. **Comparar siempre emparejado** cuando hay semillas comunes. Lo firma el matemático.
7. **Toda media sobre varias células va con su desglose célula a célula.**
8. **Semillas:** mínimo 3 emparejadas para cualquier elección dentro de una familia; 20 nuevas (121–140) para el torneo. Las de búsqueda llevan `_elegir_` en el nombre y las del torneo, `_comprobar_`.
9. **Replicar el protocolo real:** voltaje de partida, corriente, duración y ventana. Si se compara de otra forma, se corre también la versión fiel.
10. **Lo barato antes:** cuenta de estado estacionario, plano de fases y prueba de quitar y poner antes de cualquier rejilla.
11. **Presupuesto en corridas×semilla,** contado por `banco/presupuesto.js` a partir de los manifiestos. Los topes son los de cada fase. Pasarse se decide y se escribe en `ESTADO-3B.md`.
12. **Conclusiones negativas, solo con tres frases,** con TODAS sus condiciones escritas:
    - «no ha salido con X (condiciones: …)»;
    - «no puede salir con X porque Y (demostrado; condiciones: …)»;
    - «no puede salir con los datos publicados (falta: …)».
13. **«Decidido = hecho»:** cada decisión que cambia un protocolo lleva una casilla en `ESTADO-3B.md`, y el técnico la marca con el archivo de resultados que la cumple.
14. **Código congelado con trabajos en cola.**
15. **Sin inventar datos.** Lo que no se pueda conseguir va a `dudas/` con el enlace exacto. Lo que haría falta pedir a un laboratorio se apunta en `informes/3b/datos-que-faltan.md`: Alberto está escribiendo a laboratorios.
16. **No se toca:** el motor real, la red real (`al_noche/`), la app, el puente, Hermes, los secretos, `sudo`, el cortafuegos, SSH, las cuentas ni nada que cueste dinero. Todo se hace en copias.
17. **Revisiones sin prisa:** ninguna revisión de cierre dura menos de lo que cuesta mirar las trazas. El revisor escribe qué figuras miró.

---

## 5. Andamiaje (lo prepara el técnico en la Fase 0)

### 5.1 Contrato de neurona

Cada modelo vive en `modelos/<nombre>/` con:
- `modelo.js`, que expone:
  - `crearPoblacion(idx, parametros, {dt, dtSub})`;
  - `paso(entradas) → disparos`, donde las entradas son la excitación, la inhibición (corriente y conductancias con su E), la unión eléctrica, la corriente inyectada y la conductancia del registro;
  - `v()` y `describir()`;
- `parametros.json`, con origen y uso de cada número y el recuento de números libres;
- `LEEME.md`: qué hipótesis encarna, cada término con su sentido físico.

El gancho actual de la Full en la copia de la red sirve de base. **Nada de opciones nuevas dentro de `v6.js`.** Un modelo matemáticamente distinto cabe si cumple el contrato.

### 5.2 Dónde corre cada cosa (Alberto, 04/12: «ahora podrán hacer simulaciones en el mini PC»)

Hay **dos máquinas para simular**, las dos por la cola (`./banco/turno.sh`):
- **El PC de Alberto** (Ryzen 7, RTX 3060), cuando está encendido.
- **Servercasa**, el mini PC donde vive el equipo (24 hilos, 32 GB compartidos con Jarvis y otras sesiones; nuestro usuario tiene ≈ 13 GB protegidos). Simula con el **trabajador local** (`remoto/trabajador_local.py`, `LOCAL=1`), con `nice` y un tope de trabajos a la vez que fija el técnico (de partida, 8). Está siempre encendido, así que **el equipo ya no se queda parado si el PC está apagado**.

Las cuentas ligeras (ajustes de modelos reducidos, planos de fase, análisis) se pueden hacer directamente en servercasa con `nice`, dejando su manifiesto.

**Reglas:**
- Cada resultado lleva `maquina` en su huella y `presupuesto.js` cuenta las dos máquinas.
- **Una comparación = una sola máquina,** comprobado por el código. La red sale igual bit a bit en las dos máquinas, pero el ruido de B-fiel y A3-n todavía no (el `Math.cos` del ruido). En la Fase 0 el técnico hace el ruido portable y lo demuestra con la prueba de igualdad. Hasta entonces no se mezclan máquinas en nada que use ese ruido.
- Si el PC está apagado, el trabajo va a servercasa. Ya no hace falta esperar al PC ni avisar a Alberto salvo que sea imprescindible para algo concreto.

### 5.3 Coste

Cada modelo pasa una prueba fija de coste: segundos de cálculo por célula y por segundo simulado, y memoria. **No decide el torneo**, pero va en la entrega, porque el modelo tiene que poder ir a la red de 162 000 neuronas.

---

## 6. Papeles

| Papel | Encargo | Archivo |
|---|---|---|
| **Director** | Orden de las fases, reparto, presupuesto, `ESTADO-3B.md`, avisos a Alberto. Decide después de la revisión, una vez. No escribe modelos ni bancos. | `DIRECTOR-SESION.md` |
| **Modelador A** (biofísico) | Familia A | `roles/modelador-a.md` |
| **Modelador B** (dinámica) | Familia B | `roles/modelador-b.md` |
| **Modelador C** (libre, ciego) | Familia C | `roles/modelador-c.md` |
| **Biólogo** | Abogado de la biología: que cada pieza exista en la célula; firma los `parametros.json`; veta piezas sin base | `roles/biologo.md` |
| **Matemático** | El examen, la regla z, `elegir.js`, los pliegues, la identificabilidad, el recuento de números libres; firma cada comparación | `roles/matematico.md` |
| **Técnico** | Andamiaje, contrato, cola, servercasa, corre las pruebas, presupuesto, entrega reproducible | `roles/tecnico.md` |
| **Documentalista** | Datos desde la fuente original, digitalizaciones, inventario, «datos que faltan», informe PDF | `roles/documentalista.md` |
| **Revisor** | Abogado del diablo con los datos y las trazas en la mano; ataca planes y cierres | `roles/revisor.md` |

Ocho papeles más el director (la misión 3 tenía diez). Como mucho **4 agentes vivos a la vez**.

---

## 7. Criterio de fin (la misión acaba cuando TODO esto está, no antes)

- [ ] Examen congelado (`examen-3b`) con «OK REVISOR examen» **antes** de la primera corrida de la Fase 2.
- [ ] Datos de partida re-comprobados desde la fuente (`datos/3b/DATOS.md`).
- [ ] Listón de la Fase 1 (v3 y LN genérica) con todo el examen.
- [ ] Un candidato por familia (A, B, C), cada uno con `LEEME.md` (sentido físico de cada término), `parametros.json` firmado por el biólogo y recuento de números libres firmado por el matemático. Si una familia no llega, se dice con la frase acotada.
- [ ] `elegir.js` ha decidido con las semillas 121–140, en una máquina, y el veredicto está en `banco/registros/m3b/`.
- [ ] Informe por pliegues y prueba de robustez del ganador.
- [ ] Fase 4 hecha (traducción o frase acotada).
- [ ] `entrega/full-3b/`:
  - `RESULTADO.md`, una página que empieza por «Te recomendamos…»;
  - `tabla.md`;
  - `regenerar.sh` (el revisor lo ejecuta y sale idéntica);
  - `resultados.sha256`;
  - `figuras/`: trazas de cada candidato encima de la 3C, de Salman y de S6E/2D;
  - `modelos/` (el ganador y los finalistas, cada uno funcionando solo);
  - `para-mision-4.md`;
  - `datos-que-faltan.md`.
- [ ] El revisor ha recalculado al menos un número de cada tabla y ha mirado las trazas.
- [ ] `git status` limpio y «OK REVISOR entrega».
- [ ] **Informe final en PDF** (§9), con «OK REVISOR informe-pdf», **enviado al Gmail de Alberto**, aviso por el chat del laboratorio, y **parada**.

---

## 8. Lo que NO es de esta misión (va a `para-mision-4.md`)

Se apunta todo lo que se encuentre, con cifras, pero no se arregla aquí:
- la entrada que recibe cada Full;
- las LN de GABA sobreexcitadas;
- el freno presináptico;
- la excitación sostenida (A3);
- el olor realista;
- las pruebas de callar o activar las Full (Barth-Maron, Fig. 5–6);
- A4 con su error.

**Probar otros modelos de neurona (AdEx, Izhikevich, cuadrático, Hodgkin-Huxley de un compartimento) en las LN de la red que fallen** también es de la misión 4 (punto 7 de su esbozo). Si el ganador de este torneo es un modelo reducido, se apunta como candidato natural para esas LN.

---

## 9. Informe final en PDF, envío por correo y parada (regla permanente de Alberto, 03/12/2026)

- **Qué:** `entrega/full-3b/INFORME-MISION-3B.pdf`, generado por un guion que se queda en la entrega. Para Alberto, que no es programador: en español claro, con cada sigla y nombre de neurona explicados la primera vez.
- **Cuerpo:**
  1. resumen y recomendación («Te recomendamos…»);
  2. qué se buscaba y por qué empezamos de cero;
  3. las tres familias: qué idea de la neurona encarna cada una, explicada sin fórmulas y después con ellas;
  4. el examen (ajuste y comprobación);
  5. los resultados del torneo, con tablas y trazas;
  6. qué cumple, qué no y qué no se sabe, sin esconder lo que contradice;
  7. cómo funciona la Full según el ganador;
  8. qué datos lo decidirían (para los laboratorios);
  9. qué queda para la misión 4.
- **Anexos:**
  - (A) cada simulación usada;
  - (B) los parámetros con origen y uso;
  - (C) las comparaciones emparejadas con IC;
  - (D) el presupuesto;
  - (E) los informes y commits que respaldan cada afirmación;
  - (F) las ecuaciones de cada modelo.
- **Citas:** cada dato medido, con su artículo y figura; cada afirmación del equipo, con su archivo o commit; bibliografía completa.
- **Cómo:**
  - lo redacta el documentalista con el director;
  - los modeladores, el biólogo y el matemático revisan su parte;
  - el revisor comprueba cada cita y recalcula un número por sección.
- **Envío:** con el conector de Gmail, adjunto, desde la cuenta de Alberto a sí mismo (`<gmail de Alberto>`). Asunto: «Equipo Full · Informe de la misión 3 bis». Cuerpo: un resumen de cinco líneas con la recomendación.
- **Después:** aviso por el chat del laboratorio y **parada**. La misión 4 no empieza sin su decisión.

---

## 10. Correcciones a esta misión (como mucho una página)

*Si algo resulta imposible, contradictorio o claramente mejorable con un dato, el director lo apunta aquí en una línea (qué, por qué, con qué dato, fecha) y sigue. No se usa para ampliar la misión ni para relajar exigencias sin dato. Alberto lo lee en cada informe.*

- 2026-12-04 00:36 · director · **S6E: n = 6 Full, no 4** (biólogo, informes/3b/… y datos/3b/preparaciones.md; lo re-comprueba el documentalista en el suplemento). J6 usa el pico medio con su n real; el bloque A sigue siendo «las 4 Full de la copia de la red».
- 2026-12-04 00:36 · director · **3C: las corrientes 50/75/100/125 pA son de la Patchy**; de la Full no se dice la corriente (Barth-Maron 2023, leyenda Fig. 3C, texto l.459). Ya lo recoge §2.3 («corrientes probables»; R6 y R8 solo informan); el examen lleva la corriente como incertidumbre.

- 2026-12-04 03:06 · director · **Números de registro** (sello, corriente 3C, ruido 3C, LJP de Salman, electrodo, escala de olor) se cuentan aparte del tope de §2.6 (que es de la neurona), iguales para todas las familias y dentro del AIC/BIC (M3B-05).
- 2026-12-04 03:06 · director · **Tope de la Fase 3: 330 corridas×semilla** en vez de 200: el examen completo de §2.3 sobre 5 modelos × 20 semillas cuesta ≈ 66 por modelo (M3B-05).
- 2026-12-04 05:25 · director · **Descongelado mínimo de examen-3b** (217766d → 7f3878e, matemático): «sensibles» = [] para un control sin parámetros propios y regla fija de elección de sensibles (REPARTO §3.3). Ninguna regla de juicio cambia y nadie había sido juzgado; el revisor lo comprueba.
- 2026-12-04 05:54 · director · **Fallo en examen-3b:** la red corría sin olor (clave `…_1e-2` leída como resta). Descongelado para arreglarlo, con juguete nuevo y OK del revisor; tope de F1 de 60 a 67 para repetir las 18 corridas de red (M3B-09).
- 2026-12-04 06:10 · director · **Segundo descongelado de examen-3b tras el listón** (M3B-11): asentar 2 s antes del reposo en la red, bloques deterministas con umbral |ΔΣz²| ≥ 4, calibración y fidelidad de A3n; tope de F1 de 67 a 97 para repetir red, R y A3n de los controles. El examen ya distinguía (v3 falla R9 y A2-grad).
- 2026-12-04 10:25 · director · **Descongelados r5 y r6 de examen-3b** (M3B-12, M3B-13): A3n fiel (ruido calibrado con 3 semillas en la ventana del examen; máscara de ráfagas; no fiel → sin decidir); ruido del dato y del modelo con la misma definición (mediana de DE en trozos de 0,5 s); Salman como «identidad no verificada» (S fuera de la puerta, orden B→A→R→S→N) con regla de vuelta si la comprobación de glomérulos sale compatible; pieza solo por J4 = elección discreta. Tope F1 a 119 (6 recalibraciones invalidadas por el cambio de definición).
- 2026-12-04 11:16 · director · **A3n pide irregularidad** (M3B-22): la regla solo ponía techo a la tasa y un reloj o unos dobletes rítmicos cumplían; se añade CV mínimo de intervalos y un máximo de disparos por suceso, por teoría, antes de juzgar candidatos.
- 2026-12-04 16:25 · director · **Fallo en calibrar_registro.js** (M3B-30): el atajo de ruido 0 dejaba la 3C sin ruido cuando cambiaba el Ibias; descongelado para arreglarlo antes de la Fase 3.

---

## 11. Orden de Alberto que sigue en pie

«Vuestro trabajo es entregarme esa neurona: haced TODO LO QUE NECESITÉIS.» Si un modelo no sirve, se hace otro. Se entrega la mejor posible, con sus diferencias medidas. Nada técnico se le pregunta. Sin inventar datos.
- 2026-12-04 21:41 · **Excepción a §2.6 (decisión de Alberto, M3B-35):** full-A2 supera el tope duro de 8 números libres (≈ 10–11). Corre en la Fase 3 **fuera de concurso**: se juzga e informa, no puede ganar ni desempatar; elegir.js oficial sin A2 y anexo con A2.
