# Tercera revisión externa · Juez matemático (estadística y modelado)

*04/12/2026. Solo lectura: no he tocado nada del equipo, no he hecho commits ni he lanzado simulaciones. He hecho un único cálculo ligero (2,7 s) sobre los archivos en bruto de la Fase 3, con código propio que no reutiliza el del equipo: `revision-externa-3/02-juez-matematico-recalculo.js` (orden: `nice -n 15 timeout 60 node revision-externa-3/02-juez-matematico-recalculo.js`). Todas las rutas son relativas a `~/jarvis-hud/fly/fusion/ln/equipo/`.*

**Siglas y nombres que uso**
- **Full**: la neurona lLN2F_b. Hay 4 en la red: 7178, 58146, 110077 y **115447** (la que recibe un 13–17 % menos de entrada).
- **Final** = `f2r_0_g45` (sodio g_Na 45, sin KCNQ). **Alternativa** = `f2k_g45_k16` (lo mismo más un potasio lento KCNQ de 1,6). **Solo se diferencian en ese parámetro.**
- **3C / B-fiel**: la Fig. 3C de Barth-Maron 2023, el único registro real de una Full con un escalón de corriente, simulado con la célula a −45,3 mV como se registró. **R1–R8**: sus rasgos (R1 callada antes del escalón, R4 número de disparos, R6 altura del disparo, R8 voltaje de la meseta…).
- **Salman**: 7 Full reales de Salman 2026. **F–I**: disparos frente a corriente.
- **A1, A2-r, A2-m, A2-g**: en la red, callada en reposo, cada Full responde, pico medio y «respuesta graduada» (la 115447, entre el 40 % y el 100 % de las otras).
- **Semilla**: repetición con otro azar. **Emparejar**: comparar dos modelos con las mismas semillas.
- **z**: cuántos errores separan al modelo del dato. **σ**: un error (una desviación típica, DE). **Exceso** = max(0, |z| − 2).
- **IC 95 %**: intervalo de confianza del 95 %. **Bootstrap**: estimar ese intervalo remuestreando las semillas. **Wilson**: intervalo para una proporción.
- **Hanning**: la ventana de 150 ms con la que se calcula la tasa de disparo, como en la figura real S6E.
- **AIC / BIC**: criterios de información de Akaike y de Bayes. Puntúan un modelo por lo bien que ajusta, pero le restan por cada parámetro libre.
- **Validación cruzada**: ajustar con una parte de los datos y juzgar con otra que no se ha mirado.
- **⚪**: supuesto o calibrado. **🟢**: medido.

---

## 1. Resumen en 10 líneas

1. **He recalculado la elección desde los archivos en bruto con código propio y sale idéntica:** B-fiel, final 50,375 frente a alternativa 77,063. Diferencia +26,69, IC básico [22,7 a 28,4] con otro generador de azar y 5 000 remuestreos. La estadística está bien hecha y bien ordenada.
2. **La elección del final es robusta:** en **80 de 80** pares semilla × condición, el final está más cerca de la 3C que la alternativa. Gana también con otras σ y quitando rasgos.
3. **Pero es una elección entre dos modelos refutados que solo se diferencian en un parámetro (el KCNQ).** Dice que el KCNQ 1,6 empeora la 3C. No dice que el final sea bueno.
4. **El «CUMPLE» de A2-g (0,96) es un artefacto de la regla, no un acierto.** Dentro de la banda la regla da z = 0 haga lo que haga el error. En disparos, la 115447 da **+0,28 disparos más** que las otras, no menos (IC [−0,15 a +0,71]). Las cuatro dan una ráfaga fija de 7,2 ± 0,6 disparos, toda en los primeros 300 ms.
5. **Esto no se puede arreglar con más semillas:** hoy apenas varían (DE 0,5–0,7 disparos). «¿Es graduada?» se responde variando la entrada (olor más fuerte o más débil), no repitiendo el azar.
6. **Veinte semillas bastan para las medias de esta fase, pero no para demostrar proporciones.** 20 de 20 solo dice que la proporción verdadera no baja del 84 %. Con la regla actual, un modelo que responde en el 85 % de las semillas sale «CUMPLE» en A1 el 40 % de las veces.
7. **El orden de bloques A → B → C → D es defendible** porque se fijó antes y lo aplicó un programa. Pero con «B decide, C iba en contra» lo honrado es decir que **ninguno domina al otro**, y así lo dice la entrega.
8. **Lo que se ajustó cumple (A, la R y la τ de Salman) y lo que no se ajustó falla (R1, R4–R6, R8, F–I).** Es un modelo mal especificado, no un modelo sobreajustado. Unos 6–7 parámetros ⚪ calibrados y unos 15 ⚪ fijados por supuesto, frente a unos 10–12 datos de verdad independientes.
9. **La mitad del exceso de B (R8, la meseta) es casi solo la R que se eligió.** Con los 80 MΩ de Salman, la ley de Ohm ya da −37 mV, y la 3C (≥ 174 MΩ) daría −28 a −24. Es el choque entre conjuntos de datos, más que un fallo de canales.
10. **Para seguir:** ningún modelo nuevo debería tener más de **4–5 parámetros libres** ajustados a estos datos. Propongo comparar los dos caminos (3 bis y modelo nuevo) con el **mismo protocolo prerregistrado**: datos reservados por conjunto, Σz² con σ honestas, penalización tipo AIC/BIC y el modelo v3 como referencia emparejada (§6).

---

## 2. Lo que he recalculado (`revision-externa-3/02-juez-matematico-recalculo.js`)

| Cifra | Equipo | Mi recálculo (código propio) | Fuente en bruto |
|---|---|---|---|
| Exceso B del final (media de 4 condiciones) | 50,37 | **50,375** | 16 `banco/resultados/f2c_bfiel_f2r_0_g45_*_comprobar_*ttx45*.json` |
| Exceso B de la alternativa | 77,06 | **77,063** | 16 `f2c_bfiel_f2k_g45_k16_*` |
| Diferencia emparejada B, IC básico | +26,69 [22,88 a 28,37] | +26,69 **[22,67 a 28,45]** (otro azar, 5 000 remuestreos); percentil [24,9 a 30,7] | ídem |
| z de cada rasgo por condición (R1 −19,49; R8 −26,64…) | `entrega/full-v3/tabla.md` | **idénticos al segundo decimal** | ídem |
| A2-m final / alternativa | 74,3 / 93,8 Hz | **74,34 / 93,77 Hz** | 20 + 20 `integrar_*_o1000_s1xx_comprobar_*.json` |
| A2-g final / alternativa | 0,96 / 1,32 | **0,959 / 1,322** | ídem |
| Veredicto | `banco/registros/m3/eleccion_20261203-220617_fase3.json` | mismo ganador, mismo bloque | — |

**Mi juicio:** las cifras de la entrega son exactas. `elegir.js`, `juicio.js` y `bootstrap.js` hacen lo que dicen.

---

## 3. Qué veo bien

- **Se adoptó lo que pedí en la revisión 2** (`revision-externa-2/02-juez-matematico.md` §5):
  - comparaciones siempre emparejadas (`banco/m3/bootstrap.js`);
  - A2 partido en reclutamiento (A2-r) y pico (A2-m), con σ_dato 9 Hz por el error de una media de 6 células (`banco/m3/tolerancias.json`, A2m);
  - regla |z| > 3 con la tabla «qué pieza produce cada rasgo» (`informes/m3-tolerancias.md` §3);
  - semillas `_elegir_` y `_comprobar_` separadas, y el programa rechaza las mezclas (`banco/m3/elegir.js`, `comprobarArchivo`);
  - presupuesto en corridas × semillas, contado por programa;
  - y, sobre todo, **la 3C fiel primero**.
- **Mi predicción de la revisión 2 se cumplió:** con TEH1-s desde −45,3 mV daría 0–2 disparos, y salieron 0 de 42 (`informes/m3-revision-fase1.md` l. 18). El equipo lo reconoce (`entrega/full-v3/informe/informe.md` l. 112).
- **Reglas escritas como código antes de ver los datos**, con juguetes que las prueban. Hay incluso una prueba de cobertura: 8 de 100 falsos «gana» con IC del 95 % (`informes/m3-reglas-calculo.md` §3.6). Es estadística seria.
- **El intervalo «básico» como oficial**, para corregir el sesgo hacia arriba de los excesos remuestreados. Mi recálculo confirma ese sesgo: el percentil queda desplazado hacia arriba (24,9–30,7 frente al punto 26,7).
- **Honradez en el texto:**
  - «el que menos falla» (`informes/m3-revision-eleccion.md`);
  - «los bloques no van en la misma dirección» (`entrega/full-v3/RESULTADO.md`);
  - la τ lenta inflada por la semilla 102 (`informes/m3-eleccion-fase3.md`, nota final);
  - «ráfaga casi fija, no graduada».

---

## 4. Hallazgos, por gravedad

### 4.1 GRAVE (para la recomendación, no para la elección): lo que pasa es lo que se ajustó; lo que no se ajustó, falla

- **Lo que se ajustó mirando las exigencias** (`entrega/full-v3/parametros.json`, campo `ajustado_mirando_exigencia`):
  - g_Na y la V½ de la inactivación lenta se eligieron «mirando A1, A2 y B-fiel R1/R2»;
  - las dos Rm se calibraron con la R y la τ lenta de Salman.
- **Lo que cumple** en la tabla: A1, A2-r, A2-m, la R y la τ de Salman, R2 (que se impone) y R3.
- **Lo que no se miró al ajustar y falla con |z| > 3:**
  - R1: dispara antes del escalón en 20 de 20 semillas;
  - R5, R6 y R8 de la 3C;
  - la F–I de Salman: 77 disparos frente a 4,5, z +16 (`entrega/full-v3/tabla.md`, bloques B y C).
- **Lo único fuera de la muestra que sale a medias** es A3-n (disparos sueltos con la meseta real), y con 3 semillas.
- **Mi juicio:**
  - Esto es la firma de un **modelo mal especificado**, no de uno sobreajustado: los parámetros libres alcanzan para lo que se les pidió, pero la estructura no generaliza.
  - La frase «en la red es mejor que la Full de hoy» (`RESULTADO.md`) es cierta para A1 y A2, que son justo lo que se ajustó. No hay **ninguna predicción acertada fuera de la muestra** que la respalde.
  - Para llevarla a la red real es un argumento débil. No lo invalida: es la mejor disponible para A. Pero Alberto debe saber que el «cumple» de la red es **calibración**, no validación.
  - Es la regla de MISION §1: «fuera de muestra es otra observable que no se miró al elegir».

### 4.2 IMPORTANTE: el «CUMPLE» de A2-g (0,96) es un artefacto de la regla

- **Cómo juzga la regla** (`banco/m3/juicio.js`, `zBanda`): «z = 0 dentro de la banda». Un cociente de 0,96 con su error rozando el 1 sale CUMPLE igual que un 0,6 bien medido. La banda [0,4; 1,0] incluye además «responde igual» (1,0), así que **no puede distinguir una respuesta graduada de un interruptor**.
- **Lo que dan los datos en bruto** (`integrar_f2r_0_g45_o1000_s1xx_comprobar_*.json`, mi guion §3):

| Full (final) | Disparos en 1 s de olor: media (DE), mín–máx | En los primeros 300 ms |
|---|---|---|
| 7178 | 7,15 (0,67), 6–9 | 7,15 (todos) |
| 58146 | 7,15 (0,49), 7–9 | 7,15 |
| 110077 | 7,20 (0,62), 7–9 | 7,20 |
| **115447** | **7,45 (0,60), 7–9** | 7,45 |

  - **Cociente de picos:** 0,959, IC bootstrap 95 % [0,911 a 1,007]. P(cociente ≥ 1) = 0,05.
  - **Emparejado por semilla, en disparos:** la 115447 da **+0,28 disparos más** que la media de las otras tres (IC t [−0,15 a +0,71]).
  - El 0,96 sale de la *forma* del pico Hanning (la ráfaga es un poco más apretada o más tarde), **no de la cantidad de respuesta**.
- **En la alternativa** la 115447 da **+3,55 disparos más** (IC [2,5 a 4,6]), aunque recibe menos entrada. La respuesta la decide la propia célula (su árbol, su sodio), no la entrada: lo contrario de «graduada».
- **Además, el error del cociente está sobrestimado.** El método delta con suelo de Poisson (`banco/f3/puntuacion_red.js`, A2-g) da σ ≈ 0,11 para la alternativa (z 2,90, «SIN DECIDIR»). El bootstrap de semillas da ≈ 0,07, es decir, z ≈ 4,6: FALLA.
  - Con eso el bloque A probablemente habría decidido ya, **con el mismo ganador**. El «A empata» también es en parte un artefacto de esa σ. No cambia la elección, pero sí la frase «en la red empatan».
- **Mi juicio:**
  - A2-g del final debería figurar como «**dentro de la banda, pero no graduada: la 115447 dispara igual o más**», no como CUMPLE.
  - La entrega ya lo avisa en palabras («pero las 4 dan casi lo mismo»), y eso es correcto. Pero la casilla dice CUMPLE y suma 0 al bloque A.
  - Para la próxima misión, la exigencia tiene que ser una **pendiente**: disparos frente a intensidad de entrada, por célula, con su IC. Debe excluir el 1 por abajo.

### 4.3 IMPORTANTE: elegir entre dos refutados, y el orden A → B → C → D

- **Lo que hace el procedimiento:**
  - `elegir.js` **ordena**; no tiene una salida «ninguno es aceptable» (MISION §2.2 no la prevé);
  - los dos finalistas fallan R1, R6 y R8 con |z| > 3, y la regla 4.4 los declara refutados;
  - la elección dice «el que menos falla», y el texto lo dice.
- **Los dos finalistas son el mismo modelo con y sin KCNQ** (M3-11, `informes/DECISIONES-3.md`). La Fase 3, con sus 240 corridas × semilla, contestó en realidad **una pregunta de un parámetro**: «¿mejora la 3C un KCNQ de 1,6?». Respuesta: no.
- **El orden lexicográfico** (decide el primer bloque que separa a los dos):
  - **es defendible** porque se fijó antes y no lo aplicó nadie a mano. Ordenar por importancia (red > 3C > Salman) es una elección de valores legítima de Alberto y la misión;
  - **lo que no se debe decir** es que el final «es mejor». Con B a favor del final y C a favor de la alternativa (−7,90 [−8,24 a −7,67]), **ninguno domina al otro**: los dos están en el frente de Pareto (el conjunto de modelos en que ninguno es mejor que otro en todo), y el orden elige un punto de ese frente;
  - la entrega lo dice («los bloques no van en la misma dirección»). Bien.
- **Mi juicio:** la elección es correcta según la regla, robusta y honrada en el texto. El defecto está en la regla, no en su uso. Para la próxima: primero una **puerta absoluta** («¿algún candidato cumple el bloque B?»; si no, se dice «ninguno»), y después el orden.

### 4.4 IMPORTANTE: la suma de excesos mezcla escalas y la dominan dos rasgos

- **Peso de cada rasgo en el exceso B del final** (mi guion §1):
  - R8 (meseta) 25,8 de 50,4, el 51 %;
  - R1, 17,5 (el 35 %, idéntico en los dos, así que no decide);
  - R6, 5,7;
  - R4 y R5, 1,4 entre los dos.
- **Por qué pesan así:**
  - R8 pesa tanto porque su σ_dato es **0,4 mV: el error de lectura de un único barrido de una única célula** (`banco/m3/tolerancias.json`, R8_fiel). R3 lleva 0,003 s.
  - Esas σ no incluyen la variación entre células, que es la que importa cuando el modelo representa «una Full típica». El lector lo advirtió («un solo barrido», `informes/m3-tolerancias.md` §2.2).
  - **Incoherencia:** para Salman sí se usa la variación entre células (SEM o DE de 7 o de 3 células; `informes/m3-tolerancias.md` §4–§5). La filosofía de σ cambia de un conjunto de datos a otro.
- **¿Cambia la elección? No.** Sensibilidad (mi guion §2):

| Escenario | Final | Alternativa | Diferencia (IC básico) |
|---|---|---|---|
| σ del equipo (de lectura) | 50,4 | 77,1 | 26,7 [22,7 a 28,4] |
| σ «entre células» ⚪ (R3 0,03 s; R6 4,4 mV, la DE de Salman; R8 3 mV) | 22,2 | 39,2 | 17,0 [14,2 a 18,8] |
| sin R8 | 24,6 | 40,8 | 16,2 [12,5 a 17,9] |
| sin R8 ni R4 | 24,3 | 32,6 | 8,3 [5,0 a 9,3] |
| solo los «fallos de fondo» R1, R6, R8 | 49,0 | 61,1 | 12,1 [11,2 a 12,8] |

- **Las refutaciones también aguantan con σ entre células:**
  - R8: (−35 − (−23,6))/3 ≈ −3,8;
  - R6: (15,5 − 29,1)/4,4 ≈ −3,1.
- **Mi juicio:**
  - El veredicto no depende de las σ.
  - Pero un exceso de «50» no significa nada en absoluto: no es «el doble de malo» que 25.
  - El exceso con umbral en 2 tira la información de todo lo que está dentro de la tolerancia.
  - Para comparar modelos en la misión siguiente propongo Σz² con σ honestas, es decir, con la variación entre células cuando se compara con una sola célula (§6.3).

### 4.5 IMPORTANTE: R8, la meseta, es sobre todo la R que se eligió

- **Cuenta de Ohm** (aproximada ⚪, sin corrientes activas; la meseta es −45,3 + I·R):

| R | Meseta con 100 pA | Meseta con 125 pA |
|---|---|---|
| 80 MΩ (el modelo, calibrado con Salman) | −37,3 | −35,3 |
| 174–217 MΩ (la R de la 3C, S20) | −27,9 a −23,6 | — |

  El modelo da −34,7 y −32,9 (corriente, `tabla.md`). **La mayor parte del fallo de R8 la explica la elección de la membrana**, no los canales.
- **Mi juicio:**
  - R8 es el síntoma estadístico del choque de datos que el equipo ya apuntó: la R de la 3C (≥ 174 MΩ) frente a la de Salman (67 ± 33 MΩ).
  - Ninguna Full única puede cumplir los dos. Pide un modelo **jerárquico**: parámetros pasivos por célula o por preparación, alrededor de una media común, y los canales compartidos.
  - Si no, cualquier modelo nuevo «fallará la 3C» por construcción.

### 4.6 IMPORTANTE: ¿bastan 20 semillas para respuestas de todo o nada?

- **Para las medias de esta fase, sí y de sobra:**
  - los disparos por célula varían 0,5–0,7 entre semillas;
  - la diferencia en B es de 26 con un IC de ± 3;
  - el problema de la v2 (cada Full callaba o daba 150 Hz al azar) ha desaparecido.
- **Para demostrar proporciones, no.**
  - 20 de 20 da un Wilson del 95 % de [0,84; 1]: no se puede afirmar «≥ 90 %», solo que no se refuta.
  - La regla de Wilson del equipo solo castiga quedarse corto, con la p0 en el denominador. Su potencia con 20 semillas (mi guion §4):

| p verdadera | P(CUMPLE) con p0 = 0,95 (A1, R1) | P(CUMPLE) con p0 = 0,90 (A2-r) |
|---|---|---|
| 0,95 | 0,92 | 1,00 |
| 0,90 | 0,68 | 0,96 |
| 0,85 | **0,40** | 0,83 |
| 0,80 | 0,21 | **0,63** |

  Con 20 semillas, «CUMPLE» en un sí/no quiere decir «no refutado», no «demostrado». Debería escribirse así.
- **Lo de «todo o nada» ya no está en el azar, sino en la entrada.** Las Full dan ~7 disparos o ninguno según la entrada pase o no un umbral. Eso se mide con una **curva dosis–respuesta**: 5–6 intensidades de olor × 3–5 semillas emparejadas. Esa prueba no se ha hecho.

### 4.7 MENOR

- **C con 5 semillas.**
  - Un bootstrap con n = 5 solo tiene 126 remuestras distintas e infravalora el error (un factor √(4/5)). El IC [−8,24 a −7,67] es demasiado estrecho.
  - La τ de la semilla 102 (511 ms) muestra que un ajuste suelto con 2 escalones no es fiable.
  - No cambia nada, porque C no decidió.
- **Recuento de parámetros ⚪ incoherente.**
  - El expediente cuenta 6 frente a 7 (`banco/m3/expedientes/fase3_*.json`) y el revisor escribe «8 frente a 9» (`informes/m3-revision-eleccion.md` l. 30).
  - Además el recuento deja fuera el ruido calibrado con TTX y la relación Kdr = 2,5·g_Na. Es un número que puede decidir una elección: debería salir de un solo programa.
- **R3 «CUMPLE»** con σ_dato 0,003 s sobre un único barrido. Con la variación real entre barridos, cualquier primer disparo de 0,05–0,15 s cumpliría. Informa poco.
- **El intervalo básico puede salir de rango**: [−0,10 a 1,80] en A, para una diferencia de excesos que el punto pone en +0,90. Inofensivo, pero conviene dar también el de percentiles en el texto para Alberto (sí está en el JSON).

---

## 5. ¿Identificabilidad? ¿Sobreajuste? El recuento

**Parámetros del final** (`entrega/full-v3/parametros.json`; el biólogo firma que ninguno es 🟢 en su uso, `informes/ESTADO-3.md`):

| Tipo | Cuántos | Cuáles |
|---|---|---|
| Ajustados mirando exigencias | 4 independientes | g_Na (con Kdr atado), V½ de la s∞, Rm cercana, Rm del resto |
| Calibrados con otro dato | 3 | reposo −65, ruido ttx45 (DE 1,4 mV), límite de la zona cercana (66 µm, geometría) |
| Fijados por supuesto | ≈ 15 | Cm, Ri, Shaker, Shal, ceros de KCNQ / K(Ca) / KvD / sodio persistente, curvas de O'Dowd y de Wang, τ lenta 3,58 s, ruido (τ, θ), reparto de la zona, Kdr = 2,5·g_Na |
| Elecciones discretas de la búsqueda | — | F1 (membranas), F2 (ii) rejilla de 10 puntos, (iii) cerrada, (iv) 4 puntos de KCNQ. Gastan grados de libertad aunque no figuren como parámetros |

**Datos realmente independientes que hay:**

| Fuente | Qué aporta |
|---|---|
| 3C | Una sola célula y un solo barrido: voltaje de partida, meseta, número y reparto de disparos, altura y subida pasiva. Unas 6–8 cifras, sin réplica |
| Salman | 7 células: R, τ rápida y lenta, % rápida, linealidad. La F–I solo dispara en 2 de 7; altura y umbral, en 3. Unas 5–6 cifras de población con su dispersión |
| S6E y Fig. 2D | Pico medio de 6 células y forma en el tiempo (pero A3 es de la red), meseta +14,5 ± 2,6 mV (13 células). Unas 3–4 cifras útiles para la neurona |

Total: **unas 10–12 cifras independientes** que informan sobre la neurona sola. Además, dos de ellas se contradicen (la R).

**Mi juicio:**
- **Identificabilidad.**
  - Las dos Rm se ajustan a dos cifras de Salman (R y τ): **exactamente identificadas y sin grados de libertad sobrantes**. Su «CUMPLE» es por construcción, como dice la entrega.
  - g_Na y la V½ solo se separan con dos voltajes de partida (−65 en la red y −45,3 en la 3C). Esa era la idea de la prueba fiel, y la rejilla mostró que ningún punto cumple las dos cosas (M3-09).
  - Es decir: **estos dos parámetros son identificables y la familia queda refutada.** No es un problema de identificación, es de estructura.
- **Sobreajuste.**
  - En sentido clásico, poco: 4 parámetros activos frente a unas 6 exigencias ajustadas.
  - El riesgo real es el **jardín de los senderos que se bifurcan** (elegir entre muchas variantes mirando los mismos datos). Las elecciones discretas de F1–F2 se hicieron mirando A y R1/R2, y por eso A no es una validación.
- **Lo que domina es el subajuste:** la estructura no puede dar a la vez reposo estable a −45,3, disparos repartidos, meseta alta y F–I baja.

---

## 6. Cómo seguir: mi opinión sobre la «3 bis» y el «modelo desde cero»

### 6.1 ¿Cuántos parámetros puede sostener un modelo nuevo?

- **Regla práctica.** Con unas 10–12 cifras independientes, y reservando al menos un tercio para comprobar (no para ajustar), quedan unas 7–8 para ajustar. Cada parámetro libre necesita al menos 1–2 cifras que lo fijen y que no se dejen compensar por otro.
- **Resultado: como mucho 4–5 parámetros libres ajustados a datos.** Todo lo demás:
  - fijado a priori, con su margen de la literatura (como una distribución previa, no como un número exacto);
  - y con un **análisis de sensibilidad** (cuánto cambia cada salida al mover cada parámetro dentro de su margen) que demuestre que las salidas no dependen de él. Si dependen, ese parámetro cuenta como libre.
- **El recuento incluye las elecciones discretas.** Cada variante probada mirando los datos (zona de disparo, qué canal se añade, atar Kdr) cuenta como un parámetro. La regla 4 del esbozo de la 3 bis («si hay más parámetros libres que rasgos que explicar, se rechaza») es demasiado floja: con 10 rasgos permitiría 10 parámetros y no dejaría nada para comprobar.

### 6.2 La analogía de Van der Waals, desde la estadística

- **Van der Waals funciona porque cumple tres cosas:**
  - el gas ideal ya acierta casi todo y las desviaciones son pequeñas y sistemáticas;
  - cada corrección (a y b) tiene un significado físico;
  - se puede medir con un dato independiente (el punto crítico).
- **Aquí falla lo primero:** las desviaciones no son pequeñas.
  - R1 tiene z −19, R8 z −27 y la F–I z +16.
  - Encima, una parte viene de que dos conjuntos de datos no son compatibles (§4.5).
- **El riesgo de poner correcciones de una en una sobre la v3** es el de los epiciclos (correcciones que se añaden solo para tapar fallos). Cada corrección se ajustaría a la misma y única 3C, y al final tendríamos un modelo que imita un barrido de una célula.
- **Lo que sí aprovecho de la 3 bis:**
  - **«una corrección cada vez, con su control»** es un diseño anidado (cada modelo contiene al anterior), que es estadísticamente limpio;
  - y **«separar ajuste y comprobación»**, que es lo esencial.

### 6.3 Cómo comparar un modelo nuevo con el actual sin engañarse

1. **Prerregistro, antes de mirar nada.**
   - Qué datos ajustan y cuáles comprueban; las σ; el programa de puntuación congelado; las semillas nuevas (por ejemplo, 201–220, nunca usadas).
   - Todo con commit y el OK del revisor antes de la primera corrida, como se hizo con el expediente de la Fase 3, que funcionó bien.
2. **Validación cruzada por conjunto de datos**, no por semillas: dejar un conjunto fuera cada vez. Propuesta:

| Pliegue | Ajusta con | Comprueba con (sin tocar) |
|---|---|---|
| 1 | Salman pasivo + 3C a 100 pA | Salman F–I, umbral y altura; 3C a 50 y 125 pA; Fig. 2D (A3-n); A2-r y A2-m en la red |
| 2 | Salman pasivo + red (A1, A2) | la 3C entera (R1–R8) |
| 3 | 3C + red | Salman (todo) |

   - Si un modelo solo cumple en el pliegue que ajusta, es calibración.
   - Si los pliegues 2 y 3 dan parámetros pasivos muy distintos, queda demostrado el choque de preparaciones. Entonces la membrana tiene que ser por célula: un modelo jerárquico, con la Rm de cada célula alrededor de una media común y los canales compartidos.
3. **Una sola puntuación con sentido estadístico.**
   - −2·log(verosimilitud) ≈ Σz², con σ = √(σ_lectura² + σ_entre_células² + σ_modelo²). La σ entre células es obligatoria cuando el dato es una sola célula.
   - Sobre los datos de **ajuste**, para penalizar la complejidad:
     - **AIC** = Σz² + 2k;
     - **BIC** = Σz² + k·ln n, con n ≈ 10–12, es decir, ≈ 2,4 por parámetro;
     - k = todos los parámetros y elecciones ajustados mirando datos.
   - En la práctica: **un parámetro nuevo solo se queda si baja Σz² en más de 2–2,5** (y más si los rasgos están correlacionados, porque entonces n efectivo es menor).
   - Sobre los datos de **comprobación**: Σz² sin penalización. **Decide la comprobación**; AIC y BIC solo ordenan entre los que aprueban.
4. **El modelo v3 como referencia emparejada**, con las mismas semillas y el mismo programa. La diferencia de Σz² en la comprobación lleva su IC bootstrap emparejado (lo que ya tienen, `banco/m3/bootstrap.js`). Un modelo nuevo «gana» si el IC excluye el 0 **en la comprobación**.
5. **Puerta absoluta antes del ranking.** Primero: «¿cumple algún candidato cada bloque de comprobación con |z| ≤ 3?». Si ninguno, se dice «ninguno», con la frase acotada de MISION §4.12, antes de ordenar.
6. **Las exigencias de forma, como pendientes y no como bandas.** «Graduada» es una pendiente: disparos frente a intensidad de entrada, por célula, IC > 0 y < tope. Así no vuelve a pasar lo de A2-g (§4.2).
7. **Explorar con un modelo barato.** Con 1 CPU el modelo morfológico no permite explorar en serio (la revisión 2 ya lo señaló con V8). Antes de gastar corridas en el modelo completo:
   - un modelo reducido (2–3 compartimentos, o uno de disparo simplificado con adaptación) que corra miles de veces;
   - con él, mapear la identificabilidad: perfiles de verosimilitud (cómo empeora el ajuste al mover un parámetro y dejar que los demás se reajusten) y correlaciones entre parámetros;
   - o hacer una inferencia basada en simulación, del tipo ABC (aproximación bayesiana sin verosimilitud explícita);
   - el modelo completo solo para la validación final.

### 6.4 Qué propongo

**Mi juicio:** ni la 3 bis tal como está escrita ni un «desde cero» libre. Propongo **una sola misión con dos candidatos que compiten bajo el mismo protocolo prerregistrado** (§6.3):
1. **Paso 0, sin simular (estadística y datos):**
   - fijar las σ entre células;
   - decidir con la validación cruzada (pliegues 2 y 3) si la 3C y Salman son la misma población. Si no lo son, el modelo es jerárquico desde el principio;
   - escribir la exigencia de «graduada» como pendiente.
2. **Candidato «3 bis»:** la v3 más correcciones anidadas, una cada vez. Cada una se queda solo si mejora la comprobación con IC sin el 0 y pasa el listón de AIC/BIC (ΔΣz² > 2–2,5 por parámetro).
3. **Candidato «nuevo»:** un modelo con como mucho 4–5 parámetros libres, razonado desde la dinámica. El teórico de sistemas dinámicos (informe 07) dirá cuál; desde mi lado, solo pido que cumpla el presupuesto de parámetros y el protocolo.
4. **Decide la comprobación, no la elegancia.** Si los dos fallan la comprobación, la frase es «no ha salido con…», y lo que hace falta son **datos**, no modelos. Por ejemplo:
   - más barridos de la 3C o de otra Full con escalón;
   - la F–I de más células;
   - una curva de respuesta a varias intensidades de olor.

   Esa es la lista que Alberto ya busca con universidades (`informes/necesidades-m2.md`), y desde la estadística es **la palanca más grande**: hoy el dato que más pesa en todo (la 3C) es n = 1.

---

## 7. Límites de este informe

- No he simulado nada. Todo sale de los JSON de la Fase 3 que ya existen.
- Las σ «entre células» de R3 (0,03 s) y R8 (3 mV) son ⚪ mías, solo para medir la sensibilidad. La de R6 (4,4 mV) es la DE de las 3 Full de Salman que disparan (`informes/m3-tolerancias.md` §5).
- La cuenta de Ohm de R8 ignora las corrientes activas durante la meseta: es una aproximación.
- Que «A habría decidido» con la σ bootstrap de A2-g es una estimación (z ≈ 4,6 con DE ≈ 0,07, sacada del ancho del IC). No he rehecho el bootstrap completo del bloque A con esa σ.
- No he revisado el código de los modelos (`motor3/`, `nucleo/`) ni la cola; eso es de los jueces ingeniero y programador.
