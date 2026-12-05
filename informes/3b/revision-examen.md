# Revisión del examen 0.5 (y nueva comprobación de datos 0.2) · revisor · 2026-12-04

*He revisado el examen tal como está en el commit 4f6011c y siguientes: `examen/EXAMEN.md`, `banco/m3b/examen/REPARTO.md`, `tolerancias.json`, `juicio.js`, `elegir.js`, `huellas.js`, `juguetes.js` y los datos regenerados del documentalista (4ebdd8c). También he leído M3B-04 y M3B-05. Lo he ejecutado todo con `nice` y `timeout`; los juguetes nuevos están en mi carpeta temporal, sin tocar el banco.*

Siglas: A2g = A2-grad (respuesta que crece con el olor); F–I = disparos frente a corriente; S-pend = pendiente de la F–I (el único rasgo del bloque S que decide); J = dato de ajuste; Cm = capacidad de la membrana por superficie; IC = intervalo de confianza del 95 %.

## Veredictos

- **OK REVISOR datos-0.2.** Levanto el bloqueo de `revision-datos-f0.md`:
  - ABAF-N7 tiene 18 disparos grandes y ABAF-N8 33, con reobase de 300 pA (`comprobacion/salman_comprobacion.json`, regenerado). Es lo que veía en las trazas.
  - J3-S lo he recalculado desde `salman_barridos.json` con mi propia agregación: **−12,17 mV, DE 4,86**. Coincide exactamente con `reales_ajuste.json`.
  - `ajuste/salman_ajuste.json` y `DATOS.md` ya no llevan totales, F–I, reobase ni ΔI del primer disparo.
- **BLOQUEO REVISOR examen.** Hay tres arreglos obligatorios (§2). Todo lo demás está bien o solo necesita una nota (§3).

## 1. Lo que funciona (comprobado ejecutando)

- **Juguetes:** `node banco/m3b/examen/juguetes.js` da **9/9 BIEN** en 1,6 s. Ejecutados por mí:
  - (1) una diferencia real se detecta (ΔΣz² B = −7,8, IC −8,3 a −7,3);
  - (2) una diferencia nula da empate;
  - (3) **un modelo ruidoso no cumple:** R4 sale con z = 0,78, pero su DE de 15,8 supera el límite de 11,8 y FALLA por variabilidad;
  - (4) una ráfaga exactamente fija falla A2g;
  - (5) un modelo que solo acierta en lo que ajustó sale «calibración, no validación»;
  - (6) la detección en JavaScript da lo mismo que la de Python en 8/8 barridos reales, incluidos 23n22003#8 (3 disparos) y 23n22016#8 (1), los que yo había señalado;
  - (7) con semillas distintas se niega a comparar;
  - (8) los bordes funcionan (2 → 40 disparos da e = 13 y FALLA);
  - (9) las medidas sobre trazas sintéticas son correctas.
- **`huellas.js`:** lo probé con dos resultados inventados.
  - Si difieren la máquina, el código del banco (`banco/m3b/azar.js`, que es el ruido) o una opción (DT), da **NO COMPARABLES** con los tres motivos.
  - Si solo difiere el código del modelo, da COMPARABLES.
  - `elegir.js` lo llama siempre, salvo con `--juguete`. Así se comprueban el ruido (por la huella del código del banco) y la máquina.
- **Mis bloqueos de M3B-04, resueltos:**
  - la definición de disparo es la de REPARTO §2, con dos clases;
  - los rasgos S que ya se habían visto pasan a «solo informa» (§3.3);
  - pliegues §5.3 dice ahora «no se sabe» (0,46 / 1,26);
  - H1 dice ahora «sin decidir».
- **Puntos que me pidió mirar el director:**
  - **Escalón de 5,98 s como decisor: OK.** Los disparos de la 3C están medidos con la misma escala de tiempo que el escalón dibujado. Si la barra estuviera mal, se escalarían igual la latencia y las tasas. Es lo fiel (MISION §4.9).
  - **R8 pasado a ajuste: OK.** Es la misma magnitud que J2. No se puede usar a la vez para ajustar y para comprobar.
  - **σ entre células = 0,5·real cuando n = 1: lo acepto,** porque está declarado y razonado. Pero quita fuerza a B: con R4 = 8, cumple cualquier modelo que dé de 0 a 17 disparos. Lo que separa en B son R1, R7, R9 y la comparación emparejada. Debe constar en el informe a Alberto, y ya consta (REPARTO §9).
  - **M3B-05** (los números de cada registro se cuentan aparte, iguales para todos y dentro del AIC/BIC; tope de la Fase 3 de 330): lo acepto, con la condición 3 de §3.

## 2. Arreglos obligatorios (lo que bloquea)

### 2.1 A2-grad no tiene tamaño mínimo del efecto: una ráfaga casi fija CUMPLE

La regla de pendiente (`tolerancias.json → regla_z.pendiente`) es t = media/(DE/√n) entre semillas, con t ≥ 2 para cumplir. **No hay ningún tamaño mínimo.** Cuanto menos ruido tiene un modelo, más fácil le resulta cumplir con un efecto minúsculo.

Lo probé con un juguete propio: es la misma estructura que el juguete 4, con un pico de 60 Hz que sube un poco con cada década de concentración:

| Subida (Hz por década) | Ruido entre semillas | A2g en las 4 Full | Puerta A |
|---|---|---|---|
| 0,2 (0,7 % de 10⁻⁶ a 10⁻²) | 0,2 | CUMPLE ×4 | **pasa** |
| 0,5 | 0,5 | CUMPLE ×4 | **pasa** |
| 1,0 | 1,5 | 3 CUMPLE + 1 SIN DECIDIR | **pasa** |
| 0,5 | 1,5 | 2 FALLA | no pasa |

Una ráfaga que sube 0,4 Hz sobre 60 Hz es, a efectos prácticos, una ráfaga fija. MISION §0.8 y §2.3 piden que la respuesta «crezca con la intensidad de verdad» y que «una ráfaga fija falle». A2-grad es el rasgo nuevo más importante del torneo.

**Arreglo:** A2g se juzga también por su TAMAÑO, frente al dato. Por ejemplo, el cociente pico(10⁻⁶)/pico(10⁻²) o la pendiente relativa del modelo frente a la de la Fig. 2D (sellada, 13 líneas: hay σ entre células), con la regla z. O, como mínimo, con un tamaño mínimo escrito antes. Hay que añadir el juguete «ráfaga casi fija» (0,2 Hz/década, ruido 0,2), que tiene que FALLAR.

### 2.2 La única pieza S que decide (S-pend) no está limpia del todo

REPARTO §3.3 dice que «nadie lo ha visto fuera del sellado». **No es así para ABAF-N5:**
- Hasta el commit 4ebdd8c, `datos/3b/ajuste/salman_ajuste.json` (abierto) llevaba en `J4_subida_umbral_por_disparo.detalle` los 37 barridos de ABAF-N5. Cada uno tenía su `dI_pA` y la lista de umbrales, y la longitud de esa lista es el número de disparos.
- Es su F–I completa: de 150 pA → 3 disparos a 700 pA → 17. Con su R, que es de ajuste, sale la pendiente en Hz/mV.
- Lo comprobé con `git show 4ebdd8c~1:datos/3b/ajuste/salman_ajuste.json`.
- ABAF-N5 es una de las 4 células «grandes» con las que se compara S-pend.
- **El guion del modelador C (`modelos/full-C/analisis/cuentas_plan.py`, 00:52) cargó ese archivo.** Solo imprimió J1, pero el archivo estaba en su carpeta de trabajo.
- **M3B-03 no cubre el historial de git de `datos/3b/ajuste/` ni el de `DATOS.md`.**

Es estructural, como en J4: los umbrales por barrido son disparos por barrido.

**Arreglo:**
- (a) el valor real de S-pend en la clase «grandes» se calcula **sin ABAF-N5** (n = 3), o con ABAF-N5 pero marcado «visto»; el matemático decide y lo escribe;
- (b) la prohibición de M3B-03 se amplía al historial de `datos/3b/ajuste/` y `DATOS.md` anterior a 4ebdd8c;
- (c) cada modelador declara en su plan si abrió `J4…detalle`.

### 2.3 La corriente de la 3C está obligada a 50–125 pA, y eso choca con el árbol real

REPARTO §4 obliga a que `I_escalon` esté en 50–125 pA. Esas son las corrientes de la Patchy, no de la Full (MISION §10, 00:36; DATOS.md §7.3). Usarlas como límite duro es fijar un número con un dato de otra célula (⚪ de origen 🟢).

Ejecuté el cálculo pasivo en el árbol de FlyWire (`modelos/full-A/cuentas/pasivo_arbol.py`, en una copia; C_total = 595 pF con Cm = 1 µF/cm²):
- cuando el τ de una exponencial cae en el de la 3C (24–31 ms), la R de entrada sale **87–133 MΩ** (Rm 40 kΩ·cm², g_reg 0–2 nS, Ri 100–300);
- para los ≈ 21 mV del escalón hacen falta **≥ 160 pA**.

Con el límite de 125 pA, solo cabe un modelo con Cm ≲ 0,6 µF/cm² o con una τ que no es la de la 3C. **El límite actúa como una restricción oculta sobre la membrana**, y no tiene dato de la Full.

**Arreglo:** `I_escalon` queda libre (> 0), calibrada solo con J2-meseta, y su valor frente a 50–125 pA **solo informa** (va en el informe).

## 3. Notas que no bloquean

1. **El bloque B se puede ver en el PDF**, que está en la lista blanca, y `registro.json` tiene mandos degenerados: en la 3C, gSello, I_escalon e Ibias para J2-V0, J2-meseta y J3-3C. Un modelador podría resolver esa degeneración mirando los 8 disparos de la figura sin «usar» ningún número sellado. **Condición para M3B-05:** que el registro se calibre con un guion fijo del banco, igual para todos (lo escribe el técnico):
   - con objetivo solo de ajuste;
   - con una regla escrita para la degeneración (por ejemplo, la gSello mínima compatible);
   - con márgenes declarados para gSello y R_e;
   - y ejecutado y apuntado en el manifiesto **antes** de cualquier corrida de B.
   
   Si no, cuento esos mandos como números libres del modelo.
2. **J1-tau** tiene σ_entre en escala logarítmica de **1,09** (un factor 3 entre células). Es honesto, pero J1 apenas restringe nada.
3. **Un modelo que no dispara en S** se queda en z = 2,5 (sin decidir): la puerta S se puede pasar callado. Lo acepto (hay células reales que no disparan), pero el informe a Alberto debe decirlo.
4. **La serie de A2g va después del X4**, así que la adaptación o el arrastre empujan la pendiente. Una célula que se adapta va contra A2g; que lo enseñe el informe de «recuperación».
5. **`elegir.js --juguete`** se salta las huellas. Es correcto para los juguetes; el veredicto del torneo debe registrar que no se usó.

## 4. Qué levanta el bloqueo

Los arreglos 2.1, 2.2 y 2.3 están en el código y en REPARTO, con el juguete nuevo y los juguetes a 10/10. Vuelvo a ejecutar los juguetes y mi juguete «casi fija» antes de dar el OK y antes de la etiqueta `examen-3b`.

## Anexo: órdenes

- `nice timeout 600 node banco/m3b/examen/juguetes.js` → 9/9.
- **Juguete «casi fija»:** copia de `juguetes.js` en mi carpeta temporal, con `pon('A2g-q', () => casi + ruido·normal(u))` y `J.juzgarCandidato(…)`. Resultados en la tabla de §2.1.
- **huellas:** `node -e` con dos resultados inventados (máquina, `banco/m3b/azar.js` y DT distintos) → 3 motivos. Si solo cambia el modelo → COMPARABLES.
- **J3-S:** Python sobre `datos/3b/comprobacion/matematico/salman_barridos.json`. Archivos estándar (sostén −60 y época B −60), ΔI > 0, primer disparo con amplitud ≥ 10 mV del barrido de menor ΔI; mediana por archivo y luego por célula → A-N5 −21,68, A-N7 −11,59, A-N8 −12,27 y S-N2 −12,07; mediana −12,17, DE 4,86.
- **Árbol:** `nice -n 10 timeout 900 …/venv/bin/python -I modelos/full-A/cuentas/pasivo_arbol.py`, en una copia (sin escribir en el proyecto).

---

# Segunda ronda: examen v2 (commit faa8d8a) · revisor · 2026-12-04

## Veredicto: **OK REVISOR examen**

Los tres arreglos obligatorios están hechos y comprobados:

1. **A2gT (tamaño mínimo de la gradación).**
   - `node banco/m3b/examen/juguetes.js` → **10/10 BIEN**. El nuevo juguete 10 es mi «ráfaga casi fija»: CUMPLE en pendiente en las 4 Full, pero **FALLA por tamaño** (G = 0,012–0,014, z = 4,3).
   - **Recalculé G_real** desde `comprobacion/bm2D_full.json`: la célula 440 da (8,73 − 4,68)/8,73 = 0,464, y la media de las 6 con los tres puntos es **0,532, con DE 0,122**. Coincide con `reales_comprobacion.json`.
   - **Qué exige en la práctica:** CUMPLE si G ≥ 0,29; FALLA si G < 0,17. Es decir, la respuesta a 10⁻⁶ tiene que quedarse en ≲ 70 % de la de 10⁻² para cumplir.
   - El argumento de convexidad (la ganancia relativa de la tasa es ≥ la del voltaje cerca del umbral) es correcto si la curva de disparo es convexa y pasa por 0. **Riesgo residual:** con saturación a ≈ 80 Hz, una célula real podría tener una G de tasa menor que la del voltaje. Es unilateral y con 2σ de margen, así que lo acepto. Si en la Fase 1 la v3 o la LN genérica caen aquí por saturación, se mira antes de seguir.
2. **S-pend sin ABAF-N5** (grandes, n = 3). Está declarado con su riesgo residual (cota tosca con los totales y DE con n = 3). Lo acepto.
3. **La corriente de la 3C, libre (> 0) y calibrada con J2-meseta;** el margen 50–125 pA solo informa. Lo acepto.

La condición que puse a M3B-05 también está cumplida: el registro se calibra con un guion fijo del banco, con objetivo solo de ajuste, regla de degeneración (gSello y R_e mínimas), márgenes declarados y manifiesto antes de cualquier corrida de B. **El guion lo tiene que escribir el técnico antes de la Fase 1.** Lo compruebo cuando exista.

**Nota que no bloquea:** el margen gSello(3C) de 0–2 nS tiene fuente (sello de PN del mismo laboratorio). Pero limita qué membranas pueden dar la τ de la 3C: una membrana muy lenta pediría más sello. La τ de la 3C no es un rasgo juzgado, así que no decide el torneo. Que los modeladores lo sepan al calibrar.

Se puede congelar con `examen-3b` (REPARTO §8).

---

# Tercera ronda: `banco/m3b/examen/calibrar_registro.js` (condición de M3B-05) · revisor · 2026-12-04

## Veredicto: **BLOQUEO REVISOR calibrar-registro** (arreglos acotados; §2)

## 1. Lo que está bien (leído en el código y ejecutado)

- **Solo usa datos de ajuste:**
  - `J.reales({ comprobacion: false })`;
  - la 3C con 12 s antes y **solo 0,7 s de escalón** (no se pueden medir R3–R9);
  - Salman con los negativos para J1 y los positivos **parando en el primer barrido con un disparo grande** para J3-S (la F–I por encima no se simula);
  - las semillas 121–140 están prohibidas.
- **Reglas y márgenes como en REPARTO §4:**
  - gSello(3C) mínima en la rejilla 0–2 nS con |z| ≤ 2 en J2-V0, J2-salto y J2-meseta;
  - R_e mínima en 0–30 MΩ, con gSello(Salman) 0 y luego 0,25–2 nS, con |z(J1-tau)| ≤ 2;
  - LJP ∈ {0, −13} por el menor |z| de J3-S, y −13 si no es medible;
  - I_escalon libre (> 0);
  - ESello = 0.
- **Ruido con media positiva:** conductancias de media 3·s y DE s (g < 0 en < 0,2 % de los pasos), con la misma estructura para todos (τ 3 ms, Ee 8,9 mV, Ei −71 mV). Ibias e I_escalon se recalibran con el ruido puesto, en dos rondas. Es razonable: un ruido de conductancia necesita media positiva. **Su media** (6·s nS de conductancia tónica) actúa como fuga añadida. En la v3 es ≈ 1 nS (s = 0,17 en A3n): del orden del sello, aceptable. **El guion debe guardar** la z de J2-salto **con** ruido (ya la guarda en `con_ruido.z`), y si sale de |z| ≤ 2, avisar.
- **Sello:**
  - `node banco/m3b/examen/calibrar_registro.js --comprobar modelos/full-v3` → «registro.json SELLADO y al día»;
  - `protocolos.js` se niega sin el sello (exit 4, salvo `REGISTRO_A_MANO=1`, y entonces los mandos cuentan como números libres);
  - `validarRegistro` exige I_escalon > 0, LJP ∈ {0, −13} y R_e entre 0 y 30.
  - El comentario de la línea 85 de `protocolos.js` («margen probable») ha quedado viejo; es solo texto.
- **`modelos/full-v3/registro.json`:**
  - 3C: gSello 0,5 nS (la mínima compatible), Ibias 160 pA, I_escalon 279 pA (≈ lo que daba el árbol pasivo);
  - Salman: R_e 0, LJP −13, J1-tau 3,3 ms (z −0,65), J3-S −26,3 mV (z −2,85);
  - libre: s = 0,17 nS.

## 2. Arreglos (levantan el bloqueo)

### 2.1 La DE del voltaje no se mide como la del dato

El dato real (1,09 mV antes del escalón y 1,37 mV en la meseta, `ajuste/bm3C_pasivo.json → ruido_DE_mV`) se midió **sin ±60 ms alrededor de cada disparo** (`leer_3C.py`: `L = sin_disparo(0.060)`). En cambio, usan **todas las muestras**:
- `deVentana()` de `calibrarRuido`;
- `medidas.medirB → _fiel.DE_antes_mV`;
- `medidas.medirA3n → _fiel.V_DE_mV`.

Eso tiene tres consecuencias:
- (a) **No mide lo mismo que el dato.** Basta un disparo en la ventana para que la DE salte.
- (b) **Es el punto 2 del técnico.** En la v3, el ruido de A3n no converge (0,26 → 4,6 mV) porque la célula empieza a disparar. A3n **exige** disparos sueltos, así que esto le pasará a **todo** modelo que cumpla A3n.
- (c) **Fuga de R1 hacia el modelador.** En el `registro.json` de la v3, `_calibracion.ruido` dice «sin ruido el modelo ya tiene DE 6,08 mV ≥ 1,09: s = 0». Una DE de 6 mV sin ruido solo sale si dispara en los 2 s antes del escalón. Eso es R1, y queda escrito en un archivo que el modelador lee.

**Arreglo:** la DE se mide **siempre** con la máscara de ±60 ms de los disparos, igual que el dato, en las tres funciones. Con eso, el ruido de A3n debería poder calibrarse; la DE por debajo del umbral es continua en s.
- **Si aun así no converge** (el matemático lo decide y lo escribe): se toma la s más cercana, se marca «no calibrado», y el rasgo que depende de ese ruido (A3n, o B si es la 3C) queda **SIN DECIDIR (z = 2,5)**, como S-pend cuando no es medible. Ni FALLA ni CUMPLE por un mando del banco.

### 2.2 J2-salto «no medible» delata un disparo en los primeros ms del escalón (punto 1 del técnico)

Con gSello 0 y 0,25 nS, J2-salto sale «no medible» en la v3 porque hay un disparo en sus ±40 ms (más su máscara). Que un dato de ajuste falle por eso, y que el motivo quede escrito, **filtra R3** (la latencia del primer disparo).

**Arreglo:** J2-salto se mide **como en el dato**, con los disparos enmascarados y el hueco interpolado (el documentalista ya lo hizo así en `bm3C_pasivo.json`), de forma que **nunca** sea NaN por un disparo.

### 2.3 Nada que dependa de disparos en lo que lee el modelador

El `_calibracion` de `registro.json` y el registro de la corrida (en `banco/resultados/m3b/`) **no deben llevar**:
- motivos («dispara sin parar», «no medible»);
- DE con disparos;
- el número de intentos de rescate que solo ocurren cuando la célula dispara.

Solo deben llevar los mandos, las z de los datos de ajuste y un «no calibrable» genérico. `barridos_simulados` y `empuje_mV` de J3-S equivalen a la reobase del modelo: es un rasgo S que ya solo informa y está contaminado, así que se puede quedar.

**Límite que no se puede cerrar, y que se dice:** un modelador que simula su modelo a −45,3 mV con ruido verá si dispara solo (R1 y A1). Por eso la defensa de R1 y A1 no es esconderlos, sino comprobar en los manifiestos que **ningún número se fijó para que callara** (MISION §4.3). Es lo que he exigido en los planes.

Tras 2.1–2.3, hay que recalibrar la v3 (y la LN genérica) y comprobar que su `registro.json` no lleva nada de §2.3. Entonces doy el OK y se congela `examen-3b`.

---

# Cuarta ronda: `calibrar_registro.js` v2 y el trato de «no calibrado» · revisor · 2026-12-04

## Veredicto: **BLOQUEO REVISOR calibrar-registro** (queda una vía de escape; lo demás de la 3.ª ronda está hecho)

**Hecho y comprobado:**
- La DE y J2 se miden con la máscara de ±60 ms (`medidas.enmascarar` y `medidas.deSinDisparos`, dentro del guion).
- J2-salto nunca sale NaN.
- `--comprobar` → «SELLADO y al día» en full-v3 y en ln-generica.
- Juguetes 12/12.
- En los dos `registro.json`, `_calibracion` ya no lleva motivos ni una DE con disparos. Lo único que queda es la reobase de J3-S (`barridos_simulados` y `empuje_mV`), que solo informa y está contaminada: se acepta.

**La vía de escape (la abren los propios controles):**
- Los dos registros salen con `no_calibrado = ['3C', 'A3n']`.
  - **full-v3:** la 3C es calibrable con gSello 0,25, pero el ruido no (s = 0, «calibrado: false», DE sin disparos nula). En la 2.ª ronda esta misma v3 daba una DE de 6,08 mV sin ruido con todas las muestras: **dispara sola antes del escalón**.
  - **ln-generica:** ninguna gSello es calibrable. Ya se sabía que dispara sola en reposo (28 disparos en 10 s).
- `juicio.js` (línea 115) pone **z = 2,5 (SIN DECIDIR) en todo rasgo que dependa de un registro no calibrado, aunque se pueda medir.** Así, un modelo que dispara en reposo, y que por eso FALLARÍA R1 y probablemente R9, **sale mejor** (sin decidir, pasa la puerta B) que si se le pudiera calibrar.
- No hace falta hacerlo a propósito: pasa solo. Y deja sin sentido la Fase 1: el listón tiene que demostrar que la v3 falla R9, y con B sin decidir no puede.

**Arreglo (la regla, para el matemático y el técnico):**
1. **«No calibrado → sin decidir» solo cuando el objetivo es inalcanzable por ABAJO,** es decir, cuando el modelo varía menos de lo pedido incluso con el ruido máximo. Ahí sí es un problema del banco.
2. **Si el modelo ya varía de más con s = 0, o dispara solo** (DE sin disparos por encima del objetivo, o la máscara lo tapa todo): **es calibrable con s = 0.** Se registra «ruido = 0 (el modelo ya varía de más)», se corre B y se juzga normalmente. La fidelidad y la variabilidad lo enseñan.
3. **Si Ibias no converge porque el modelo dispara sin parar a −45,3 mV,** se toma el Ibias más cercano a −45,3 mV y **se juzga** igual. R1 lo dirá.
4. **Regla general en `juicio.js`:** «no calibrado» **nunca mejora un veredicto.** Si el rasgo se puede medir, z = max(|z medido|, 2,5); si no se puede medir, z = 2,5. Hay que añadir un juguete: un modelo que dispara en reposo y no es calibrable en el ruido de la 3C tiene que FALLAR R1, no quedar sin decidir.
5. Lo mismo para Salman y para A3n.

Con esto, recalibrar la v3 y la LN genérica (el técnico pide las corridas al director). Doy el OK si la v3 queda con la 3C juzgable.

---

# Quinta ronda: `calibrar_registro.js` v3 (commit db6a5b7; HITO 05:21) · revisor · 2026-12-04

## Veredicto: **OK REVISOR calibrar-registro**

Comprobado ejecutándolo y abriendo los dos `registro.json`:
- **`--comprobar`:** full-v3 y ln-generica salen «SELLADO y al día». `no_calibrado = []` en los dos.
- **v3, la 3C se puede juzgar, sin escape:**
  - gSello 0 (la mínima compatible), Ibias 182 pA, I_escalon 268 pA;
  - z de J2 sin ruido 0,16 / −0,21 / −0,02; con ruido, J2-salto −1,02;
  - ruido = 0 con «el modelo ya varía de más», que es la regla de REPARTO §4.
  - Su bloque B se correrá y se juzgará: si dispara en reposo, R1 FALLA (juguete 13).
- **ln-generica:** ninguna gSello es compatible con J2 (J2-meseta z −6,96). Queda **calibrada y marcada** («la de menor |z| de J2-salto») y se juzga. Su mal ajuste se verá en el AIC/BIC y en B. No es una vía de escape.
- **Nada de disparos guardado:**
  - las DE (`DE_antes_sin_disparos_mV`, `DE_sin_disparos_mV`) se guardan sin disparos o vacías;
  - no hay motivos ni recuentos;
  - solo queda la reobase de J3-S, que solo informa.
  - La nota «ruido = 0: el modelo ya varía de más» deja adivinar que la célula varía o dispara en reposo. Es el límite que ya dejé escrito: R1 y A1 no se pueden esconder de quien simula su modelo. Lo que lo protege es que ningún número se fije para que la célula calle, y eso se mira en los manifiestos.
- **Juguetes:** `node banco/m3b/examen/juguetes.js` → 13/13.

**Se puede congelar `examen-3b`** (REPARTO §8). El congelado debe incluir `banco/m3b/examen/calibrar_registro.js`.

---

# Sexta ronda: examen-3b recongelado (e72aec5 → 7f3878e) · revisor · 2026-12-04 05:25

**OK REVISOR examen-3b-r2.**
- El diff de `banco/m3b/` solo toca `REPARTO.md` (la regla fija de «sensibles»), `protocolos.js` (`validarRegistro` admite `sensibles: []` si `parametros.json → valores` está vacío), `fases.json` (tope de la Fase 3 en 330, M3B-05) y `examen-3b.json` (huellas).
- `juicio.js`, `elegir.js` y `tolerancias.json` no cambian. Juguetes 13/13.
- La regla de sensibles está bien: es determinista, usa solo rasgos de ajuste y no se recalibra el registro.
- **Nota:** los «más sensibles» se eligen en los datos de ajuste aislados, no en la red. Si en la Fase 1 o en la 3 aparece otro número que mueve más A1/A2, el revisor puede añadirlo (REPARTO §3.3).

---

# Séptima ronda: examen-3b r3 (M3B-09; etiqueta en 09ccba1) · revisor · 2026-12-04 05:55

**OK REVISOR examen-3b-r3.**
- **El arreglo es mínimo y correcto.** `protocolos.js` y `robustez.js` leen ahora `['olor_extra_relativo_a_1e-2']` (antes, `…_a_1e-2` con punto era una resta y daba NaN, así que la red corría sin olor). `redTramos` se para si un olor no es numérico.
- **Juguetes 14/14.** En el juguete 14, los olores 47,92 / 106,81 / 254,73 Hz son ×0,188 / ×0,419 / ×1 de olor_Hz, lo que dice `A2grad_tasas.json`. Lo he recalculado.
- `juicio.js`, `elegir.js` y `tolerancias.json` no cambian. `REPARTO §8 bis` deja escritas las dos correcciones tras congelar.
- **Los protocolos por modelo de la etiqueta.** Dentro del árbol etiquetado aún están los de antes, con `olor_extra_Hz: null`. Pero **no** están en la lista de congelado (`examen-3b.json`: 0 rutas de `protocolos/`), y el commit 890ce3e los regenera con olores numéricos. Lo he comprobado en full-v3 y ln-generica (254,73 / 47,92 Hz).
- **Las A-red y R de la Fase 1 hechas antes del arreglo no valen.** No las miraré para el listón.

---

# Octava ronda: examen-3b r4 (M3B-11; etiqueta en 86da269) · revisor · 2026-12-04 06:13

**OK REVISOR examen-3b-r4.** Juguetes 19/19 (ejecutados). Los arreglos de `revision-f1.md` están en el código:
1. **`redTramos`** empieza con 2 s «asentar» sin medir (juguete 15).
2. **`rasgos.js`:** la fidelidad de A3n mira el voltaje medio enmascarado frente al objetivo ±1 mV (juguete 19).
3. **`elegirS`** toma el lado de arriba de un salto (juguete 18).

**Cambios nuevos en `elegir.js`** (no los pedí yo; los acepto):
- un bloque determinista (IC de anchura 0) solo decide con |ΔΣz²| ≥ 4, es decir, un rasgo a 2σ (juguete 16);
- `--liston` solo vale para el listón (juguete 17).

`juicio.js` no cambia.

**Nota que no bloquea, para los modeladores (sobre todo los que tengan piezas de segundos):** 2 s de «asentar» bastan para el transitorio de los controles (< 0,5 s). Pero un modelo con variables lentas (inactivación lenta de segundos) que no empiece en su estado estacionario seguirá moviéndose en el reposo. El contrato debe pedir que `crearPoblacion` arranque **en el estado estacionario** de sus variables lentas al voltaje de partida. Si no, ese transitorio es del modelo y A1 lo cuenta. Lo reviso en cada candidato antes de la Fase 3.

---

# Novena ronda: examen-3b r5 (M3B-12; etiqueta en 350bbdf) · revisor · 2026-12-04 10:20

**OK REVISOR examen-3b-r5.** Juguetes 23/23 (ejecutados). Mis cuatro puntos de `revision-f1.md` §2 están hechos:
1. **Calibración del ruido.** Usa la ventana del examen (A3n de 2–11 s, igual que `medirA3n`; en la 3C, los 2 s antes del escalón) y la media de las semillas 9201–9203 (juguete 23).
2. **`medidas.mascaraRafagas`.** Tapa ráfagas enteras (ISI < 300 ms, hasta que el voltaje vuelve a la mediana previa, con un tope de 2 s). Se usa igual en la calibración (`vVentana`) y en la fidelidad (`medirA3n`, `medirB`). En el juguete 20, la DE de un ruido de 0,5 mV con una cola de 400 ms sale 0,51; con ±60 ms salía 0,79.
3. **Voltaje medio no medible → NO fiel,** y el Ibias arranca desde el valor pasivo (juguete 21).
4. **`juicio.js`:** A3n no fiel → SIN DECIDIR, nunca mejor (juguete 22: lo que fallaba sigue en FALLA). Es el único cambio en `juicio.js`.

**Nota que no bloquea:** el dato (1,09 / 1,37 mV) se midió con ±60 ms, y el modelo ahora con la máscara de ráfagas, que es un poco más ancha tras disparos sueltos (tapa también la poshiperpolarización). Eso puede dar al modelo una DE algo menor medida igual, y por tanto un ruido calibrado algo mayor. Es pequeño y vale igual para todos; lo acepto. Si se quisiera exactitud, habría que volver a medir el dato con la misma máscara (`leer_3C.py`).

Después: el técnico recalibra los dos controles y repite A3n, y yo miro sus trazas.

---

# Décima ronda: examen-3b r6 (M3B-13; etiqueta en 38e3bd6) · revisor · 2026-12-04 10:25

**OK REVISOR examen-3b-r6.** Juguetes 27/27 (ejecutados). `juicio.js` no cambia. Las reglas nuevas están en `elegir.js`, `medidas.js` y `REPARTO`.
- **Opción (c) condicionada, como propuse** (`revision-salman-gal4.md`):
  - `identidad.json = no_verificada` → S fuera de la puerta y orden B → A → R → S → N (juguete 25);
  - AIC con y sin J1/J3-S/J4, con aviso si cambia el orden (juguete 26);
  - **la regla de vuelta está escrita antes de mirar:** las dos comprobaciones «compatibles» → S vuelve a la puerta y al orden B → S → A → R → N.
- **J4:** `depende_de_J4` se declara en `parametros.json` y `elegir.js` lo enseña (juguete 27). En la Fase 3 se informa sin esa pieza.
- **Criterios de identidad fijados antes y enviados al documentalista:**
  - DL4/VL1 con un umbral de sinapsis, en ≥ 3 de 4 Full;
  - olor: cociente final/pico ≤ 0,2 en ≥ ⌈0,75·n⌉ células, **solo con la concentración más alta**. Eso evita la fuga de A2-grad que señalé (§4 de mi revisión).
- **DE del ruido medida como el dato** (la mediana de las DE en trozos de 0,5 s, como `leer_3C.ruido`; juguete 24). Resuelve mi nota de la 9.ª ronda.

Después: el técnico recalibra y repite A3n de los controles; miro las trazas.

---

# Undécima ronda: examen-3b r7 (0e801f1) · revisor · 2026-12-04 10:26

**OK REVISOR examen-3b-r7.**
- El diff 38e3bd6..0e801f1 solo toca `identidad.json`, `REPARTO §3.4`, `fases.json` (tope de la Fase 1 en 119) y `examen-3b.json`. No toca código de juicio. Juguetes 27/27.
- **La regla de vuelta pasa a depender solo de la comprobación de DL4/VL1,** porque IN 4/IN 5 están planos. Es justo lo que dejé escrito (`revision-salman-gal4.md` §4.4: «si no hay olor, la comprobación 2 se cae y queda solo la 1»).
- **El cambio se hizo antes de conocer el resultado de la morfología:** `identidad.json → morfologia_flywire: null` en el commit. La respuesta al olor de Salman no se abre.
- **Que el informe a Alberto lo diga:** la vuelta de S a la puerta se apoya ahora en una sola prueba, indirecta. Comprueba que la descripción de Salman (sin DL4) encaja con las Full de FlyWire, no qué marca VT043679.

---

# Duodécima ronda: examen-3b r8 + r9 (a57532a, 8206088) y el resultado de identidad · revisor · 2026-12-04 10:27

**OK REVISOR examen-3b-r9** (con r8).
- Solo cambian `REPARTO §3.4` e `identidad.json`. Ni código ni juguetes (27/27, ejecutados).

**¿Vale f_G'? Sí, como medida de sinapsis de la propia Full** (respondo a la objeción del biólogo, `preparaciones.md §3`):
- cuenta la **entrada de la Full** desde los ORN y PN uniglomerulares de G;
- los axones de los ORN y las dendritas de esos PN no salen de G, así que esas sinapsis de la Full están dentro de G.
- No es «dónde está el glomérulo», sino «la Full recibe en G».

**Sus límites** (por eso el control positivo era necesario):
- (i) solo ve el lado de entrada;
- (ii) **depende del tamaño del glomérulo:** un glomérulo pequeño, con pocos ORN, da f' baja aunque la Full ramifique en él. Eso sesga hacia «no inerva», es decir, hacia «compatible».

**El resultado, aplicando yo el criterio fijado** (cifras en `comprobacion/identidad/fG_sustituto.json`):
- **DL4:** 1 de 4 Full por debajo del 0,5 %, ninguna en ≥ 1 % y 3 en la zona dudosa → «no se puede decir».
- **Control DC3:** solo 2 de 4 dan f' ≥ 1 % (la regla pide ≥ 3; una se queda justo por debajo) → el sustituto no pasa su control → «no se puede decir».
- Son **dos razones independientes, y el resultado es robusto.** La variante «toda la entrada» que da el documentalista (COMPATIBLE) **no era el criterio** y no cuenta. Hace bien en enseñarla, pero no se elige a posteriori.

**¿Se decidió sin mirar y ajustar?**
- Las cifras (selladas) existían 1–2 min antes del commit del criterio r8, y el matemático puede leer `comprobacion/`.
- Pero **los umbrales (0,5 % / 1 %, ≥ 3 de 4) son los del r6**, fijados antes de que existieran las cifras.
- Y el resultado es el **conservador** (Salman se queda en la (c)), así que nadie gana nada eligiendo.
- No veo ajuste.

**Conclusión:** Salman queda en la (c) (cierre de M3B-13), y es correcto.
- La frase acotada para el informe: «no se puede decir con el conectoma de la red (falta: la anotación del glomérulo de cada sinapsis, o la coexpresión R78F09 ∩ VT043679)».
- Va a `datos-que-faltan`.

---

# Decimotercera ronda: examen-3b r10 (M3B-22; etiqueta en cd290c7) · revisor · 2026-12-04 11:18

**OK REVISOR examen-3b-r10** (cubre de r7 a r10).
- **r7–r9** ya estaban revisados en las rondas 11.ª y 12.ª.
- **r10, A3n:** además del techo de tasa, ahora exige sucesos **sueltos** (≤ 3 disparos por suceso, con ISI < 50 ms dentro de un suceso) e **irregulares** (CV entre sucesos ≥ 0,5; no se exige con < 4 sucesos).
  - Los umbrales salen de la teoría: un proceso de Poisson da CV 1 y un reloj ≈ 0. No se han mirado disparos de la 3C.
  - **Juguete 28** (ejecutado; 28/28): el reloj (CV 0,07), los dobletes rítmicos y las ráfagas de 5 **fallan**; Poisson (CV 0,91) **cumple**.
  - Con lo que medí en el bruto, los dos controles (reloj CV 0,09; dobletes rítmicos) fallarían. Es lo que debe pasar.
- `identidad.json` apunta «no se puede decir» en las dos comprobaciones: Salman sigue en la (c).
- `juicio.js` no cambia. Los protocolos de los controles van regenerados y fuera de la lista de congelado.

---

# Decimocuarta ronda: examen-3b r11 (M3B-30; etiqueta en 9887683) · revisor
*2026-12-04 16:27*

**OK REVISOR examen-3b-r11.**
- `calibrar_registro.ibiasDeRonda` devuelve el Ibias **sin** ruido cuando s = 0. Se usa al evaluar «s = 0» dentro de `calibrarRuido` (3C y A3n) y al cerrar los dos.
- Así se arregla el fallo que encontré en full-A2 (`revision-candidato-A.md`, 2.ª ronda).
- Juguete 29 (ejecutado): **29/29**. `juicio.js`, `elegir.js` y `tolerancias.json` no cambian.

Después: recalibrar A2 y repetir `--comprobar` en B y C.

---

# Decimoquinta ronda: examen-3b r12 (etiqueta en 78b2a1f) · revisor · 2026-12-04 17:07

**OK REVISOR examen-3b-r12.**
- Opción (a) de mi 3.ª ronda sobre A: `deConIbiasPropio` recalibra el Ibias para **cada** s antes de medir la DE (secante corta). `buscarS` es pura, sin rondas.
- s = 0 solo si DE(0) con el Ibias sin ruido ya está sobre el objetivo.
- Juguete 30 (DE no monótona → nunca s = 0) y el 29 siguen bien: **30/30** (ejecutados).
- `juicio.js`, `elegir.js`, `tolerancias.json` y `rasgos.js` no cambian.

**Queda pendiente** (no es del examen, es de A2 y del banco):
- volver a sellar los cinco registros con este guion;
- que el `ajustado_con` de A2 sea una lista de códigos (`revision-candidato-A.md`, 3.ª ronda §2);
- conviene una comprobación en `rasgos.js` o `validarRegistro` con su juguete para que nadie más lo rompa.

---

# Decimosexta ronda: examen-3b r13 (M3B-35; etiqueta en 773b4eb; examen-3b.json commit ec32126) · revisor · 2026-12-04 21:47

**OK REVISOR examen-3b-r13.**
1. **No cambia ninguna medida ni ningún juicio.** El diff 78b2a1f..773b4eb, en `medidas.js`, `juicio.js`, `tolerancias.json`, `protocolos.js`, `aislada.js`, `red.js` y `calibrar_registro.js`, está **vacío**. Solo cambian:
   - `elegir.js`;
   - `rasgos.js`, que añade los campos `fuera_de_concurso` y `rotulo` desde el entorno, sin tocar ninguna medida.

   Las corridas hechas con r12 valen. `huellas.js` compara el código del banco que cargó cada corrida, y ese código no ha cambiado.
2. **`elegir.js`:**
   - un candidato «fuera de concurso» queda fuera de `candidatos` (no gana ni desempata) y tiene k = null (sin AIC/BIC);
   - entra en los pares y en los pliegues;
   - si gana a todos, sale como aviso, igual que un control;
   - sin ningún candidato en concurso, se niega.
   - **Comprobación de formato:** `ajustado_con` tiene que ser una lista de códigos del examen, y `depende_de_J4` una lista. La he pasado sobre los cinco modelos: B, C y A2 tienen códigos válidos; los controles llevan `[]` desde `rasgos.js`. **Ninguno se caerá.**
3. **Juguetes 31/31** (ejecutados). El 31: el mejor fuera de concurso no gana y tiene AIC null; un `ajustado_con` en forma de objeto da error.

**Cómo correr `elegir.js`:** el oficial sin A2; el anexo con A2 y `FUERA_DE_CONCURSO=1` en su `rasgos.js` (REPARTO v9). Y en la orden, `examen_3b` = ec32126…, **solo el commit**.
