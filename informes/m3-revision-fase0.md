# Revisión de la Fase 0 y del plan de la Fase 1 (revisor, 28/11/2026)

*Siglas: 3C = Fig. 3C de Barth-Maron 2023; S6E = su Fig. S6E; B-fiel = la 3C desde −45,3 mV; TEH1 = la versión del sodio con solo la inactivación lenta de TEH1; z = la regla de `banco/m3/juicio.js`; IC = intervalo de confianza del 95 %; ⚪ = supuesto o calibrado. Todo lo que sigue sale de ejecutar las órdenes o de abrir los archivos que se citan.*

## Veredictos

- **OK REVISOR fase 0.** Las cuatro cosas que pide MISION §3 están hechas y las he comprobado: `regenerar.sh` da IDÉNTICA, los juguetes dan 34/34, el resultado de 0.2 tiene todas sus huellas y la igualdad de 0.3 se cumple bit a bit. Quedan **8 correcciones (§3) que no bloquean**. Dos de ellas hay que hacerlas antes de que `elegir.js` decida nada (C2), y otra antes de lanzar la Fase 1 (C1).
- **BLOQUEO REVISOR plan fase 1**, en **3 puntos baratos** (§5.1). Si no se arreglan, la rama puede salir «no pasa» por un detalle de montaje o de recuento, y la decisión de rama no se reabre. Con esos 3 puntos escritos en el plan, el plan queda en OK y no hace falta otra revisión: me basta con ver el commit. Las 4 líneas de §9: **sí a las cuatro** (§4).

---

## 1. Lo que he recalculado (número, orden y resultado)

| # | Qué | Orden | Resultado |
|---|---|---|---|
| 1 | `tabla.md` de la v2 | `nice -n 10 timeout 1200 entrega/full-v2/regenerar.sh` (11 min 16 s en el servidor) | **IDÉNTICA (commit 05d9ffd05435, 74 huellas comprobadas)**, salida 0 |
| 2 | Juguetes de 0.5 | `nice -n 10 timeout 900 node banco/m3/juguetes_m3.js --cobertura` (2 min) | **TODO BIEN: 34 bien, 0 mal**. Cobertura: 8 falsos «gana» de 100 |
| 3 | D emparejada de la v2 (dentro de los juguetes, §5) | ídem | D(V6) − D(V9-A) = **+0,105**, percentil [0,046–0,203], básico [0,007–0,164]: igual que `tabla.md` y que RESULTADO.md |
| 4 | **Desglose A2 célula a célula, con un programa mío** (Hanning de 150 ms en Python, sin usar `puntuacion_red.js`) sobre los 20 + 20 JSON de red de `hacer_tabla.js` | `python3 -I scratchpad/recalc_a2.py` | Finalista: 7178 16/20, 58146 16/20, 110077 19/20, **115447 2/20** (18 callan). V9-A: 15, 16, 18, **3/20**. **Coincide con `tabla.md`, célula a célula** |
| 5 | A2-r con 20 Hz en vez de 40 (propuesta c) | ídem | **No cambia nada en la v2**: ningún pico cae entre 5 y 40 Hz salvo uno (V9-A, 58146: 36,4 Hz). Cada Full da 0 o > 50 Hz |
| 6 | R4 de la v2 (B-ΔV, 3 s) desde `tiempos` | Python sobre `f2c_v6_v6t…ac1a99.json` y `f2c_v6_v9a…490892.json` | mediana **24,0** (17–31) y **17,5** (13–23): coincide con `tabla.md` |
| 7 | **R7 en la v2 (B-ΔV)** semilla a semilla | ídem | **5 de 20 semillas dan disparos tardíos** (seeds 1, 9, 10, 11 y 16, en grupos de 2 a 4 a 0,77–2,96 s). **La semilla 9 cumple R7** en los dos candidatos. Ver §5.1 |
| 8 | h∞·s∞ a −45,3 con TEH1 (ingeniero, 0.7 §2) | a mano: h = 1/(1+e^((V+40)/6)), s = 1/(1+e^((V+60,2)/5)) | h 0,7075 · s 0,0483 = **0,0342** (informe: 0,708 · 0,048 = 0,034). A −65: 0,9847 · 0,7231 = 0,712 ✓. s∞ de Wang a −45,3: 0,5357 ✓ |
| 9 | Huellas del resultado de 0.2 | `git show 8e6ccae:<f> \| sha256sum` para los 10 archivos de código y datos; `sha256sum` de la salida | **Las 10 coinciden** con `huella.codigo` y `huella.datos`; la salida da a4c6b18a…, igual que `escritos_sha256` del manifiesto |
| 10 | Igualdad de 0.3 | abrir los 3 JSON `igualdad_nucleo_*` | antes y después: misma `sha_traza` en red, 3C y Salman en las 4 células. Las 3 v2 son distintas: 24 / 17 / 17 disparos en red, con huellas y voltajes finales distintos (−32,53 / −32,63 / −37,72 mV) |

## 2. Lo que está bien (punto por punto del encargo)

1. **0.4 (regenerar):** la orden fija el código con `git archive` en el commit 05d9ffd, comprueba las 74 huellas y rehace la tabla. Es la plantilla correcta para la v3.
2. **0.5 (reglas):**
   - `juicio.js` sigue MISION §2.1 tal cual: z = (modelo − real)/√(σ_dato² + σ_modelo²), σ_modelo = DE/√n, recuentos con max(1, √real), estados 2 y 3 y exceso max(0, |z| − 2).
   - La regla de sí/no es exactamente «p0 dentro del intervalo de Wilson al nivel z». Lo he comprobado con la fórmula: |p̂ − p0| ≤ z·√(p0(1 − p0)/n).
   - `elegir.js` compara por bloques A → B → C → D, empareja por semilla con las semillas comunes, usa 2 000 remuestreos (semilla de azar 7), para en el primer bloque cuyo IC no contiene el 0 (el signo está bien: si A − B > 0, gana B) y desempata por menos parámetros ⚪.
   - `bootstrap.js` es el único guion de intervalos. Los dos guiones viejos quedan marcados como historia.
3. **0.2 (huellas):**
   - el JSON guarda el commit al recoger el trabajo (8e6ccae; el commit al encolar, e5712c2, está en el manifiesto);
   - guarda el sha de los 8 archivos de código cargados y de los 4 de datos, y el entorno (CANS_LN_TAU, K_LNEXC_FULL) dentro del JSON y en el nombre (`_opc-CANS_LN_TAU1566-K_LNEXC_FULL1`);
   - el manifiesto guarda el sha de la salida y `todo_igual_al_commit: true`;
   - el `candidato` del JSON es `candidatos/v6t_R200_na60_k150`, y su sha_full es el mismo que el del archivo.
4. **0.1 (cola):**
   - `prueba_cola.log` da 6/6 casos OK;
   - el trabajo 3bfa96 tiene el manifiesto con `estado: perdido` y el motivo «tiempo máximo agotado: 62 s, tope 60 s»;
   - en `.sync/eventos.log` están la línea `ERROR cola` (17:38:28) y el `AVISO` de devuelto tarde (17:41:32).
5. **0.3:** igual bit a bit, y las células son distintas entre sí (tabla 1, fila 10).
6. **0.6:**
   - `RESULTADO.md` y `tabla.md` dicen todo lo que pide MISION 0.6: V9-A gana en D emparejada; A2 SIN DECIDIR con su IC y P(en banda); B con sus condiciones (5/6 solo con I_ΔV, 3 s y desde −65; 4/6 con 6 s; B-fiel sin probar); C sin P2-38; A4: las medidas 7–10 son de otro modelo y la 3 está fuera en los dos lados; la prueba de 6 s sí se corrió (corregido en §9).
   - Ya no aparecen «EN CURSO» ni «confirmado fuera de muestra».
   - En `parametros.json`, el bloque «uso» pone `para_s` y `para_tauLenta_ms` como «⚪ de origen 🟢», y ningún número sale 🟢 en el uso.
7. **0.7–0.10:** los informes están y las cuentas que he rehecho cuadran (tabla 1, fila 8). Las figuras SVG llevan las condiciones en el título (B-ΔV, desde −65, semilla 1). Las tolerancias del lector están pasadas a `tolerancias.json` (A2-m 9, R2 0,5, R3 0,003/0,006, R6 29,1 ± 2, R8 0,4).
8. Casillas de `ESTADO-3.md`: la n.º 2 (σ de A2-m = 9) está en `tolerancias.json` (`A2m.sigma_dato: 9.0`). La 1 y la 3 se ven en C1 y en el plan.

## 3. Lo que hay que corregir (no bloquea la Fase 0)

- **C1 · R5 en `banco/m3/tolerancias.json` (`R5.origen`) y `banco/f3/puntuacion_directa.js:121-122 y 130` (`tras: x > 2*DUR/6`).**
  - Hoy cuenta «tras el primer tercio» frente a 4. Es una decisión propia del matemático que cambia la letra de MISION §2.1.
  - Con la decisión (a) del plan hay que cambiarlo a «tras la mitad», con el dato real 2 (σ = √2), repetir los juguetes y hacer commit **antes** de la Fase 1.
  - Hay que anular la casilla 1 de `ESTADO-3.md`.
- **C2 · Tres decisiones propias del matemático que cambian MISION §2.2.** Cada una va a una línea de §9, o se quita. **Antes de que `elegir.js` decida algo (Fase 3)**; para la rama de la Fase 1 no se usa.
  1. **|z| recortado a 10 en las sumas** (`juicio.js:35`, `z_tope`). Puede **invertir** una elección. Ejemplo: X con un solo fallo de z = −50 y Y con dos de z = −7. Sin recorte, X suma 48 e Y suma 10, y gana Y. Con recorte, X suma 8 e Y suma 10, y gana X. Propuesta: recortar solo lo infinito o lo que no se puede medir.
  2. **D sin exceso** (`elegir.js`, bloque D). MISION §2.2.1 pide exceso también para D. La elección del matemático es razonable, pero hay que escribirla.
  3. **El bloque B es la media de las condiciones.** La misión no dice nada; también hay que escribirlo.
- **C3 · Lo indulgente de la regla de sí/no con pocas semillas.** Es la regla de la misión, pero hay que decirlo cada vez que se use:
  - con p0 = 0,9, A2-r con 16/20 CUMPLE (z −1,49; el juguete «perfecta» lo hace así con la 115447) y con 2/3 también (z −1,35);
  - **con 3 semillas, R7 con 0/3 da CUMPLE en `rasgosM3`** (z −1,73). El bloque B de la Fase 1 no debe leerse nunca como «R7 cumple». La rama no tiene este problema, porque usa la mayoría.
- **C4 · `entrega/full-v2/RESULTADO.md`, fila «A2 · célula a célula».** Pone «cuando responden, ≈ 140–165 Hz (mediana)». Las medianas son 141 / 164 / 149 / **128** (115447): debe poner ≈ 128–164.
- **C5 · `informes/ESTADO-3.md` está viejo** (versión de las 17:53):
  - pone 0.4 y 0.6 como pendientes, pero se cerraron a las 18:11–18:12;
  - dice «`presupuesto.js` aún no existe», pero existe.
- **C6 · `banco/presupuesto.js` / `fases.json` cuentan por fase, no por los subtopes de la Fase 1** (1.1 ≤ 54, 1.2 ≤ 20, 1.3 ≤ 12). Hay que añadir la etiqueta de subtarea o contarlos aparte.
- **C7 · Pizarra (DIARIO ↔ notas).**
  - Faltan notas de: el resultado de 0.7 (solo está la predicción); las 4 líneas de §9 pendientes (director); 0.10 (bibliotecario); el apoyo del biólogo a §9; `presupuesto.js`; «Fase 0 completa / plan de la Fase 1».
  - `n-20261128-1741-lector-corriente` está como «decidida», pero lo de los 50 pA no se ha decidido: debe estar «abierta» hasta hoy, y «decidida» después de esta revisión.
- **C8 · La predicción del ingeniero (0.7 §8).** Dice «R7 = no en el 100 % de las semillas… no hay pliegue al que el ruido pueda llevar la célula». Con la misma célula desde −65 (B-ΔV), **5 de 20 semillas dan grupos tardíos de 2 a 4 disparos y la semilla 9 cumple R7** (tabla 1, fila 7). La predicción queda escrita como está, porque es una predicción. Pero el informe de la prueba decisiva tiene que contar los disparos tardíos que dé el ruido.
- Menor: `puntuacion_directa.js:123` dice en el comentario «R6 … 27,5 ± 3», pero el código usa 29,1 ± 2 de `tolerancias.json`.

## 4. Las cuatro líneas de MISION §9

| | Propuesta | Mi postura | Por qué, con el dato |
|---|---|---|---|
| a | R5 «tras la mitad», con el dato real 2 | **Sí** | Tiempos del lector (§3.3): 4,222 y 5,981 s tras los 3 s. Es el cambio más pequeño que respeta la letra de la misión. Ojo: con σ = 1,41, un modelo de «ráfaga y silencio» (0 tras la mitad) **CUMPLE** R5 (z −1,41). R5 deja de medir el frenado; ese papel lo hace R7. Hay que hacer C1 |
| b | Añadir 50 pA, solo con finalista y V9-A | **Sí** | Es la lectura vectorial del esquema (50,0 ± 0,03 pA) y está dentro del protocolo 50/75/100/125. Dos condiciones a cumplir en el informe: (1) **si pasa solo con 50 pA, se dice**, porque con R ≈ 200 MΩ el modelo sube ≈ 10 mV y no 21,7, y no repite la 3C en voltaje; (2) para cada condición se da R8 y la R efectiva, para saber qué condición iguala el salto real. La condición que más se acerca es (b) a 100 pA: R efectiva 190–238 MΩ → 19–24 mV |
| c | A2-r con 20 Hz | **Sí** | Con la Hanning de 150 ms, un disparo suelto da 13,3 Hz de pico, y 20 Hz son 2 disparos a menos de 50 ms. Sigue separando una Full muda. Con la v2 no cambia nada (tabla 1, fila 5), y por eso no es relajar a medida. Importará en la 2B (respuesta graduada). Se enseña también con 40 Hz |
| d | Control Wang desde donde se quede, solo informativo | **Sí, pero con 6 corridas y no 12** | Que no se tiene a −45,3 ya está demostrado sin simular (0.7 §3: pendiente negativa, −78 MΩ). Correrlo da poca información nueva. Propongo solo la manera b × 100/125 pA (6 corridas). Así quedan 6 corridas para las 3 semillas más de §5.2 |

## 5. El plan de la Fase 1 (`informes/m3-plan-fase1.md`)

### 5.1 Lo que bloquea (3 puntos baratos; pueden cambiar una rama que no se reabre)

1. **R7 está justo en el borde del dato, y la regla de pase no tiene «sin decidir» para R7.**
   - La 3C real tiene **exactamente 2** disparos en la segunda mitad, que es el mínimo de R7, y su último disparo (5,981 s) cae en el último 25 %.
   - Cuenta: un modelo **perfecto**, con la misma tasa que la real y con ruido de Poisson, cumple R7 en una semilla con p ≈ 0,50. P = P(≥ 2 en [3,6] s y ≥ 1 en [4,5, 6] s), con Poisson(1) en cada cuarto. Con «mayoría de 3» pasa con **P ≈ 0,50**: la rama de un modelo bueno se jugaría a cara o cruz.
   - El juguete «perfecto» pasa porque usa los tiempos reales con 0,02 s de ruido; no lo pone a prueba.
   - Hoy `ramaFase1` (`puntuacion_directa.js:156-166`) solo da SIN DECIDIR por R4 o R6.
   - **Cambio:** si R7 se cumple en 1 de 3 semillas (y R1, R4 y R6 no fallan), sale **SIN DECIDIR** → 3 semillas más, una vez, y pasa con ≥ 3 de 6 (≥ 50 %, MISION §2.1 R7). Con eso el perfecto pasa con P ≈ 0,65. Una ráfaga y silencio (0/3) sigue en NO PASA.
   - Lo escribe y lo prueba el matemático: un juguete nuevo, «perfecto con Poisson», y los juguetes repetidos.
2. **R1 solo mira 1,8 s, y la espera es de 20 s con rampa.**
   - `D2_disp_antes` cuenta los disparos con t < 0 de lo grabado (`banco_full.js:242`, «1,8 s antes del escalón»).
   - Si el modelo dispara durante la rampa o en los primeros 18 s de espera, R1 cumple igual. Pero llega al escalón con menos sodio: más inactivación lenta y, en V9-A, la pérdida por disparo. Eso cambia R4, R6 y R7 **por el montaje**.
   - El ingeniero calcula que con la manera b, en 12 s, un 10–20 % de las semillas da un disparo suelto por el ruido (0.7 §3). Con 20 s, más.
   - **Cambio:** el técnico guarda y enseña, semilla a semilla, **los disparos de la rampa y de toda la espera**.
   - R1 se sigue juzgando en la ventana visible de la 3C (1,0 s antes del escalón con 3 s; es lo que se ve del dato).
   - **Montaje OK solo si**, con el ruido apagado, la rampa no da ningún disparo en ningún candidato TEH1. Si hay disparos en la rampa, se alarga la rampa; eso no es ciencia.
   - Y una línea en el informe de la prueba decisiva: cuántas semillas dispararon en la espera.
3. **R6 (σ 2 mV) se mide con el voltaje guardado cada 1 ms** (`banco/m2/v6_banco.js`: pico en k−3…k+6 ms menos el mínimo en k−20…k−3). Con un disparo de ≈ 1–2 ms en el soma, tomar muestras cada 1 ms puede rebajar el pico en varios mV. Eso basta para mover R6, que decide la rama.
   - **Cambio:** antes de lanzar, el técnico mide la altura de una semilla con el voltaje a dt = 0,05 ms y con 1 ms. Si se separan más de 0,5 mV, B-fiel guarda el pico con la resolución fina.
   - En la ráfaga, el mínimo de los 20 ms previos cae en el bajón posterior del disparo anterior. La 3C mide desde la base previa de un disparo suelto. Hay que decir cuál se usa.

### 5.2 Lo que hay que corregir (no bloquea)

- **Presupuesto de la 1.1.** El plan gasta 54, que es el tope de la 1.1, y si sale SIN DECIDIR añade 18 más. La 1.1 quedaría en 72, por encima de su tope de 54 (MISION §3). Dos salidas: (i) Wang con 6 corridas (§4 d) y las 3 semillas más solo en las condiciones dudosas, o (ii) escribir en `ESTADO-3.md` que se pasa del tope, con su porqué (MISION §4.11). La 1.2 (12) y la 1.3 (6) dejan margen dentro de los 90 de la fase.
- **1.3: «hay −65 con semillas 1–3» no es verdad para el finalista.** Sus semillas de red son **12345, 2, 3** y 4–20 (`hacer_tabla.js`, RED.fin). Las de 12345, 2 y 3 son de la misión 2, con otras versiones de `integrar.js` y sin huella (MISION S19), así que no se puede demostrar que sean «mismas condiciones y código». **Hay que correr las 6** (3 a −62 y 3 a −65, con las mismas semillas y el mismo commit). Ya están en el presupuesto.
- **El ruido decide R7.** Lo demuestra la v2 (tabla 1, fila 7: grupos tardíos de 2 a 4 disparos por el ruido). Para cada condición hay que dar la DE del ruido antes del escalón y en la meseta (D13 y D6) frente a la real (≈ 1,4 y ≈ 2,0 mV, lector §1) y declarar que el ruido es ⚪. Si R7 sale «sí», el informe dice si lo dan **disparos sueltos** (como la 3C: intervalos de 0,13–1,76 s) o **grupos** de 2 a 4 a < 20 ms (la forma de la v2). Si la manera a (R 134 MΩ) da menos ruido de voltaje que la b, también se dice.
- **La 1.2 usa 16,8 nS.** S11 y 0.7 dan 16,76 (TEH1) / 16,82 (Wang). Vale, pero hay que citar de dónde sale el número.
- **El pase se mira en 12 condiciones con «o».** Con «finalista o V9-A, cualquier manera y cualquier corriente», el informe tiene que dar las 12 filas, no solo la que pasa.

### 5.3 Lo que está bien del diseño

- Espera de 20 s con rampa ≥ 5 s: es lo que dicen las cuentas (con 12 s, la s queda un 9 % por encima de su equilibrio; con 20 s, un 2 %). Es más que los ≥ 12 s de la misión.
- Maneras a y b, como en la misión. 3 semillas emparejadas y las mismas en todo. Las semillas `_elegir_`. 6 s solo para la mejor de cada modelo.
- Regla de pase sin cambios (orden de Alberto). Las predicciones de ingeniero, matemático y biólogo están escritas **antes**, con números y con lo que las tumbaría.
- V9-B fuera.

### 5.4 Abogado del diablo: lo más importante que no sabemos

1. **¿Decide la prueba la rama de verdad?**
   - R1 es casi siempre sí.
   - R4 cumple de ≈ 3 a 13 disparos (8 ± 2·2,83), así que separa poco.
   - R6 decide si la altura está bien medida (punto 3).
   - **En la práctica, la rama la decide R7**, que es el único rasgo de forma. Y R7 depende del ruido (fila 7).
   - Por eso hacen falta los puntos 1 y 2 y el control del ruido. Si TEH1 da 0/3 en R7, como predicen ingeniero y matemático, el resultado será claro y no dependerá de estos detalles.
2. **¿Puede salir «pasa» por construcción?** Hay dos caminos:
   - R1 sin mirar la espera (punto 2);
   - grupos tardíos de disparos dados por un ruido mal calibrado: el ruido se ajustó en la misión 2, desde −65 y con la DE vista de 1,71 mV, no con la real de ≈ 2,0.
   - R2 sale por construcción (ya declarado).
3. **¿Puede salir «no pasa» por un detalle?** También hay dos caminos:
   - R7 a cara o cruz con 3 semillas (punto 1);
   - la altura con muestras cada 1 ms (punto 3).
4. **La R.** Si la 3C fue a 50 pA (≈ 55 %), la célula tenía R ≈ 434 MΩ, el doble que el modelo y 4–9 veces la mediana de Salman. Ninguna condición de B-fiel repite a la vez la corriente y el salto de voltaje. Esto no lo arregla la Fase 1. Va al informe de la prueba decisiva, en «si la célula era representativa…», y a la F1 de la 2B (membrana por zonas).

## 6. Archivos abiertos

`entrega/full-v2/{regenerar.sh, hacer_tabla.js, tabla.md, RESULTADO.md, parametros.json, figuras/*.svg}` · `banco/m3/{juicio.js, bootstrap.js, elegir.js, tolerancias.json, juguetes_m3.js, igualdad_nucleo.js}` · `banco/f3/puntuacion_directa.js` (rasgosM3, ramaFase1), `banco/f3/puntuacion_red.js` (curva, bloqueA_m3) · `banco/resultados/juguete_huella_…-414efd.json` y `banco/manifiestos/20261128-174647-414efd.json` · `banco/manifiestos/20261128-173725-3bfa96.json`, `remoto/pruebas/prueba_cola.log`, `.sync/eventos.log` · `banco/resultados/igualdad_nucleo_{antes,despues,despues_antiguos}_*.json` · `banco/resultados/f2c_v6_{v6t…ac1a99, v9a…490892}.json` y los 40 de red · `informes/{m3-estado-estacionario, m3-lectura-tolerancias, m3-tolerancias, m3-reglas-calculo, m3-biologia-fase0, m3-plan-fase1, ESTADO-3}.md` · `pizarra/n-20261128-17*–18*`.

## 7. Levantamiento del bloqueo del plan (2026-11-28 18:44)

**OK REVISOR plan fase 1.** Lo he comprobado leyendo los commits, sin ejecutar nada:
- **Bloqueo 1:** resuelto en `ramaFase1` (commit 16ed711). Con menos de 6 semillas: 2 o 3 de 3 → sí; 1 de 3 → SIN DECIDIR; 0 de 3 → NO PASA. Con 6: pasa con ≥ 3. Juguete «perfecto con Poisson» (40/40, según el matemático).
- **Bloqueos 2 y 3:** escritos en el plan, §7 (94ad081, M3-03). `banco/m3/bfiel.js` (51ea499) guarda los disparos de la rampa y de la espera, una corrida sin ruido y las alturas finas. **Queda condicionado** a que el MONTAJE OK fase1 del técnico enseñe: la rampa sin ruido da 0 disparos en los TEH1; la altura con dt de 0,05 ms frente a 1 ms; y R1 juzgado en 1,0 s antes del escalón. Cuando llegue, solo miro ese registro.
- Correcciones C1, C2 (sin recorte salvo lo infinito; D sin exceso y B = media, escritos) y C3: hechas (45fc81e, c6ae12d, f15e48f). Presupuesto de la 1.1: 48 de 54, con 6 de reserva. 1.3: se corren las 6.
