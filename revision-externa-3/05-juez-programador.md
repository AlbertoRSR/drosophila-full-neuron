# Tercera revisión externa · 05 · Juez programador · 03/12/2026

*Juez de código, reproducibilidad e infraestructura. **Solo lectura:** no he cambiado nada del equipo, no he hecho commits y no he lanzado ninguna simulación. Lo único que he ejecutado: `regenerar.sh` (13 s; solo lee, y su carpeta temporal la he puesto en el espacio temporal de mi sesión con `TMPDIR`), `sha256sum` sobre las huellas, `hacer_tabla.js` en una copia y unos guiones de Python míos que leen JSON. `git status` es el mismo antes y después. Las rutas son relativas a `~/jarvis-hud/fly/fusion/ln/equipo/`.*

**Palabras que uso (para Alberto)**
- **Reproducir:** volver a sacar el mismo número desde los archivos guardados, sin que nadie lo copie a mano.
- **Huella (sha256):** código de 64 letras que resume un archivo. Si cambia una sola letra del archivo, la huella cambia. Sirve para demostrar que un archivo es el mismo que se usó.
- **Commit:** cada cambio guardado en git, el historial del proyecto. **`git archive`:** sacar los archivos tal y como estaban en un commit antiguo.
- **Bit a bit:** idénticos hasta el último decimal que guarda el ordenador.
- **Cola:** el sistema que manda las simulaciones al PC de Alberto (`remoto/`): *cola* (esperan) → *en curso* (las hace el PC) → *hechos* (terminadas). **Latido:** la señal que el PC manda cada pocos segundos para decir «sigo vivo, y llevo N trabajos». **Manifiesto:** la ficha de cada simulación (`banco/manifiestos/`).
- **Trabajador local:** un programa preparado para que servercasa (el servidor de casa) haga simulaciones cuando el PC no esté.
- **Gancho:** el trozo de código del motor que dice «estas 4 neuronas no las calcules tú; las calcula el módulo de la Full».
- **Semilla:** una repetición con otro azar. **Emparejado:** comparar dos modelos semilla a semilla, con el mismo azar.
- **Box-Muller:** la fórmula que convierte números al azar «planos» en ruido con forma de campana. Usa las funciones logaritmo y coseno.
- **Contrato (interfaz):** la lista fija de lo que un modelo recibe y devuelve. Si dos modelos cumplen el mismo contrato, el banco de pruebas los trata igual.

---

## 1. Resumen en 10 líneas

1. **La entrega se reproduce.** He ejecutado `regenerar.sh`: comprueba las 110 huellas, rehace el bloque C de Salman y escribe una `tabla.md` **IDÉNTICA** a la entregada. Tarda 13 s, no 5–10 min como dice su cabecera.
2. **Las 110 huellas de `resultados.sha256` coinciden** con los archivos de hoy y con el commit fijado. La lista de `archivos.json` es exactamente la misma.
3. **`elegir.js` y `juicio.js` hacen lo que dice la misión** (§2.2 y las correcciones de §9). El veredicto guardado usó los mismos 74 archivos, que no han cambiado desde entonces.
4. **La carpeta `nucleo/` es el mismo código que produjo los resultados.** En los 88 resultados, la huella de `v6.js`, `full.js`, `full3.js`, `full2.js` y de los datos de la célula es la de `ORIGEN.sha256`. Los parámetros son los del candidato.
5. **Los 88 resultados se hicieron en el PC** (Windows, Node 20.18.1), y nada se mezcló con servercasa.
6. **La cola ya no pierde trabajos.** Desde el 28/11 hay 306 trabajos hechos y un solo «perdido», el juguete de la prueba, que se perdió a propósito. En las dos caídas del PC del 03/12, los 14 trabajos en curso volvieron a la cola sin gastar intentos.
7. **Lo que más me preocupa (importante):** los resultados en bruto solo están en un disco. No están en git y no tienen copia. Los 88 de la entrega ocupan 41 MB: deberían archivarse.
8. **Otros asuntos importantes:**
   - nada en el código impide comparar resultados de máquinas distintas o con opciones distintas: hoy lo evita una norma de trabajo;
   - el trabajador local tiene una trampa si se arranca sin instalarlo antes;
   - el gancho para el motor real no está congelado dentro de la entrega.
9. **Al portar al motor real:** el motor real es otro archivo (680 líneas frente a 1 033), así que la prueba P1 (copia = real) casi seguro no sale bit a bit. El «× 1,9» es relativo a la red pequeña del equipo. Lo útil es el coste absoluto: **≈ 0,85 s de cálculo por cada Full y cada segundo simulado** en servercasa.
10. **Para seguir:** antes de elegir entre la «3 bis» y un modelo nuevo, conviene 1–2 días sin simular para fijar un **contrato de neurona** y congelar el banco. Así los dos caminos se pueden comparar con las mismas reglas, semillas y máquina, y con su coste medido (§6).

---

## 2. ¿Se puede reproducir la entrega? Sí, y lo he comprobado

| Comprobación | Cómo | Resultado |
|---|---|---|
| `regenerar.sh` completo | `TMPDIR=<mi temporal> timeout 60 nice -n 10 entrega/full-v3/regenerar.sh` | **IDÉNTICA** (commit 5b1c37e, 110 huellas). Los dos C de Salman rehechos son iguales a los guardados. 12,8 s. `git status` sin cambios |
| Huellas, contra la carpeta de trabajo | `sha256sum -c entrega/full-v3/resultados.sha256` | las 110 coinciden |
| Huellas, contra el commit fijado | `git archive 5b1c37e` de los 22 archivos de código y datos + los 88 resultados | coinciden; con esos 22 archivos basta para rehacer la tabla, así que la lista está completa |
| `archivos.json` frente a `resultados.sha256` | conjunto de rutas | 90 rutas, sin que falte ni sobre ninguna |
| Veredicto guardado frente a la tabla | `eleccion_20261203-220617_fase3.json` → `archivos_leidos` | los mismos 74 archivos y las mismas huellas que hoy; gana `f2r_0_g45` en B: +26,69 [22,88 a 28,37] |
| Las opciones de las corridas son iguales en los dos candidatos | `huella.entorno` de A y B, quitando candidato, semilla y corrida | A: idénticas; B: las mismas 4 condiciones (corriente/sello × 100/125 pA, 3 s, ruido `ttx45`) |
| Máquina | `huella.donde/plataforma/node` | los 88 en el PC (win32, Node 20.18.1) |

**Mi juicio:** en reproducibilidad, esta entrega está a otro nivel que la v2. Entonces tuve que elegir a mano 23 archivos de entre 4 343 y no había ninguna orden que rehiciera la tabla. Ahora basta con una orden, y la cadena resultado → huella → commit está cerrada.

## 3. ¿`nucleo/` es el código que produjo los resultados? Sí

- `nucleo/ORIGEN.sha256` (commit 355ab04) coincide con los archivos de `nucleo/`, y cada uno es igual byte a byte al del equipo (`nucleo_v6/`, `motor3/`, `motor2/`).
- **La prueba fuerte:** cada uno de los 88 resultados guarda en `huella.codigo` y `huella.datos` las huellas de lo que cargó de verdad. Las de `v6.js`, `full3.js` y `full2.js` (88 de 88), `nucleo_v6/full.js` (46) y los árboles y tablas de `motor3/` coinciden todas con `ORIGEN.sha256`, sin ninguna diferencia. No es «la copia se parece»: es «la copia es lo que corrió».
- Los `valores` de `entrega/full-v3/parametros.json` y `alternativas/f2k_g45_k16/parametros.json` son iguales a los de `candidatos/f2r_0_g45` y `candidatos/f2k_g45_k16`. Las huellas de los `parametros.json` de los candidatos son las de los resultados (1dd47128…, 74ece4fa…).
- **La carpeta funciona sola:** `nucleo/` solo se llama a sí misma (rutas con `__dirname`), y `full.js` solo carga `./nucleo/`.
- **`pruebas/`:**
  - igualdad con la copia y en una carpeta suelta: IGUAL;
  - red, semilla 101: IGUAL;
  - B-fiel en el PC: IGUAL;
  - B-fiel entre máquinas no da igual, y está declarado. No he vuelto a correr ninguna (son simulaciones).

## 4. `juicio.js` y `elegir.js` frente a la misión

**Hacen lo que piden §2.1, §2.2 y §9:**
- regla z con σ del dato y error de la media del modelo (`juicio.js:40-46`);
- σ = max(1, √real) para recuentos (`:48`);
- puntuación de Wilson para el sí/no, que solo castiga quedarse corto (`:61-64`);
- exceso = max(0, |z| − 2), sin el recorte de antes (`:35`);
- bloques en el orden A → B → C → D;
- B como media de las 4 condiciones y D sin exceso (§9, M3-03);
- bootstrap emparejado de 2 000 remuestreos, con IC «básico», que decide si no contiene el 0 (`bootstrap.js:213-218`);
- con menos de 3 semillas comunes, el bloque queda INCOMPLETO;
- el desempate por parámetros ⚪ calibrados;
- el registro con commit, huellas y archivos leídos;
- el modo estricto de la Fase 3: solo archivos `_comprobar_`, semillas 101–120, las 4 condiciones y el ruido `ttx45` (`elegir.js:52-58, 89-94`).

El veredicto se reproduce desde la tabla con la lista congelada.

**Hallazgos:**
- **Importante · No se comprueba que los dos candidatos se corrieran en la misma máquina ni con las mismas opciones** (`elegir.js:77` y `:83`, donde se leen los archivos; nunca se mira `huella.plataforma`, `huella.node` ni `huella.entorno`).
  - Hoy está bien: lo he comprobado yo, y todo es del PC con opciones iguales.
  - Pero la condición 1 del revisor (`informes/m3-revision-trabajador.md`: «una comparación, una máquina») depende solo de una norma de trabajo (`LOCAL=1` en `trabajador_local.py:27,112`), no del código.
  - El día que se arranque servercasa, o que alguien lance un candidato con `K_LNEXC_FULL` o `SIN_CORTE_FULL`, `elegir.js` compararía sin avisar.
  - **Arreglo (unas 15 líneas):** en `preparar()`, juntar `plataforma + node` (y `maquina` cuando exista) y el `entorno` sin CANDIDATO/CORRIDA/SEMILLA/MANT_PA/SELLO_NS. En `comparar()`, rechazar si los dos candidatos no coinciden.
- **Menor · Con una sola semilla, el error del modelo cuenta como 0** (`juicio.js:43`: con n = 1 la desviación típica sale 0). Eso exagera las z de lo informativo con pocas semillas. No afecta a lo que decide, que usa 20.
- **Menor · `estado()` llama «SIN DATO» a un z que no es un número, pero `exceso()` lo cuenta como el tope** (`juicio.js:32` frente a `:35`). Es coherente para elegir (lo no medible penaliza), pero la tabla lo pinta distinto de lo que cuenta.

## 5. La cola: ya no pierde trabajos

Lo que pedía mi informe anterior (05 §3.2) está hecho, y bien:
- solo vuelve a la cola con un latido **posterior** a la recogida (`remoto.py:114`);
- si el PC desaparece, el trabajo vuelve **sin gastar intento** (`:110-113`);
- hay un tiempo máximo (`:108`, 5 × el último trabajo igual, o 2 h);
- al agotarse, falla con ERROR en `eventos.log` y queda «perdido» en el manifiesto (`:81-97`);
- los ya fallados se ponen detrás en la cola (`puente_pc.py:92-96`);
- si un resultado llega tarde, se marca (`puente_pc.py:129-140`);
- hay un tope de 10 trabajos a la vez en el PC (`puente_pc.py:97-107`).

**Datos:**
- 307 manifiestos desde el 28/11: 306 hechos y 1 perdido (el juguete `3bfa96`, que se perdió a propósito y salió como ERROR y luego AVISO, como se quería);
- ninguno en curso ni «lanzado» colgado;
- las dos caídas reales del PC del 03/12 se resolvieron sin pérdidas (DIARIO, 17:43 y 21:32);
- `presupuesto.js` da la Fase 3 con 240 de 240, 0 perdidos y 0 sin acabar.

**Hallazgos:**
- **Importante · Trampa del trabajador local.**
  - El `remoto.py` que funciona hoy es el **viejo** (28/11): `remoto_nuevo.py` no se ha instalado.
  - El viejo vigila **todos** los trabajos con el latido del PC y cuenta el sobrante con todos los que hay en curso (`remoto.py:103, 117-125`).
  - Si alguien arranca `trabajador_local.py` sin pasar antes por `instalar_trabajador_local.sh`, el viejo daría por perdidos o devolvería a la cola los trabajos que servercasa está haciendo: trabajos repetidos y falsas pérdidas.
  - Además, hasta la instalación, `huella.js` pondría `donde: 'PC'` en lo que corra servercasa, porque usa la misma variable `LAB_ESPEJO`.
  - **Arreglo:** que `trabajador_local.py` se niegue a arrancar si `remoto.py` no contiene `latido_de` (2 líneas).
- **Menor · Escrituras que no son atómicas en el puente** («atómica» quiere decir que el archivo aparece de golpe, entero, y nunca a medias).
  - `puente_pc.py:131` escribe `hechos/<id>.json` directamente, y `remoto.py:155-156` lo lee en cuanto existe, fuera de un `try`.
  - Si lo pilla a medias (la salida puede ocupar 400 kB), el proceso que espera se cae y el manifiesto queda sin completar.
  - Lo mismo pasa al reescribir en curso tras la recogida (`puente_pc.py:115`).
  - En `trabajador_local.py` ya se arregló (`:119, :154`). **Arreglo:** escribir en un temporal y luego `os.replace`, como allí.
- **Menor · Cuando un trabajo acaba bien, se pierde su historial de reintentos.**
  - `resultado()` crea `hechos` de nuevo y borra el de en curso, donde estaba el `historial`. El manifiesto solo lo guarda si se pierde (`manifiesto.py:109`).
  - Para saber si una corrida necesitó dos intentos (por ejemplo, tras una caída del PC), habría que leer la salida del proceso.
- **Menor · `CLAUDE.md` sigue diciendo «1 CPU y 1,8 GB»**, y servercasa tiene 24 hilos y 29 GB (condición 3 del revisor; `COMUN.md` sí se cambió).
- **Menor · `presupuesto.js` cambió su regla a las 22:46 (09c0db4), justo cuando la Fase 3 llegaba al tope.**
  - He mirado los 12 trabajos que pasan a «montaje»: son pruebas de igualdad, de reproducción y de tiempo, así que es legítimo.
  - Pero una regla de contabilidad no debería cambiarse en el momento en que da el número justo. Habría que fijarla antes de la fase.

## 6. Otros detalles de la entrega

- **Importante · Los resultados en bruto no tienen copia.**
  - `banco/resultados/` (482 MB) está fuera de git (`.gitignore`) y no he encontrado ninguna copia: el espejo del PC excluye `resultados` (`puente_pc.py:11`).
  - `regenerar.sh` y todo el informe dependen de **88 archivos que ocupan 41 MB**. Si ese disco falla, la entrega pierde su respaldo.
  - **Arreglo:** un `tar.xz` con esos 88 archivos, más su huella, en la entrega o en otra máquina (el PC). No hace falta meterlos en git.
- **Menor · La cabecera de `regenerar.sh` (línea 15) dice «≈ 5–10 min»;** tarda 13 s.
- **Menor · La versión de numpy, de la que depende el C rehecho, no se apunta** (`regenerar.sh:20`, venv de atlas: numpy 2.5.4, Python 3.14.9). Si alguien actualiza ese venv, el C podría cambiar en el último decimal. `regenerar` lo detectaría, pero no diría por qué.
- **Menor · `igualdad_copia.js` compara una traza sin disparos:** con 150 pA durante 600 ms, la célula da 0 disparos en los contextos «red» y «3c» (`huellas_esperadas.json`), así que esa prueba no pone a prueba el sodio. Lo cubren `reproducir.js red` y `bfiel`, que sí disparan. Bastaría con añadir un escalón que haga disparar.
- **Menor · Para reproducir la red hace falta el equipo.** La red se rehace con `entrega/full-v2/integrar.js` y con la copia del motor `motor2/flybrain-real.js` (`reproducir.js:30`), y ninguno de los dos está en la entrega. La misión solo pide que la *célula* vaya sola, así que cumple. Pero si alguien toca `full-v2/integrar.js`, ya no se podrá rehacer la red de la v3 desde la entrega.
- **Menor · El PDF no es reproducible del todo.**
  - `hacer_informe.py` llama a `presupuesto.js` en el momento: el anexo D cambiará si se rehace cuando haya más manifiestos.
  - `pdf.js` espera 3 s fijos antes de imprimir.

## 7. Al portar al motor real: qué cuidar (P0–P4)

He comparado los tres motores. Al motor real no lo he tocado; solo lo he leído.

1. **El gancho no está congelado dentro de la entrega.**
   - `portar-al-motor-real.md` §2 da números de línea de `motor2/flybrain-real.js`, un archivo vivo. Hoy coinciden; los he comprobado.
   - **Arreglo:** guardar el parche (`diff motor/flybrain-real.js motor2/flybrain-real.js`) en la entrega, con su huella.
   - **Ojo:** ese parche no es «solo el gancho». Lleva además el suelo del cansancio receptor→LN (`SUELO_LN`, unas 5 líneas, apagado por defecto). La frase «la diferencia es solo esto» (§2) no es exacta.
2. **El motor real no es la base de la copia.**
   - Tiene 680 líneas (sha f9c40173), frente a las 1 033 de la base (1dbde731). Comparten casi todo lo que usa el gancho (`emitir`, `despertar`, `Iprop`, `Igap`, `GLd`, `EClN`, `SOMA`).
   - Pero la copia tiene funciones que el real no tiene: `pasoSeg`, `redPaso`, `NaP`, `segmento`, `rPasivaPara`, `medirProtocoloRT`.
   - **Por eso P1 («copia = real», bit a bit) casi seguro saldrá distinta.**
   - **Mi juicio:** P0 es la que importa (el real + el gancho apagado = el real sin tocar, bit a bit). P2 hay que planearla de entrada como **comparación estadística** (A1/A2 con la regla z, emparejada y en la misma máquina), no esperar a que P1 falle.
3. **Los números de las neuronas.**
   - En la copia, `idx` son posiciones dentro de una **sub-red** (`integrar.js:50-62`, `pos.get(...)`). En el motor real serán otras.
   - Hay que localizar las 4 lLN2F_b por su identificador de FlyWire y su tipo, nunca por posición. Y comprobar que las lLN2F_a **no** reciben el modelo (`fullTipos: 'b'`).
   - Hay que repetir también `o.propia.I[k] = 0` para esas 4 (`nucleo_v6/full.js:16`).
4. **El paso de tiempo.** El gancho supone `dt = 0,1 ms` del motor y `dtSub = 0,025` de la Full. La red del laboratorio usa `dt 0,1` (lo he visto en `al_noche/`), pero conviene comprobarlo en el arranque: con otro `dt`, el acoplamiento cambia.
5. **El coste, en serio.**
   - El «× 1,9» (§4) se midió en la red pequeña del equipo: 11,6 s → 21,8 s por cada 3 s simulados en servercasa.
   - **Lo que añade la Full es un coste fijo:** ≈ 10,2 s / 3 s / 4 células ≈ **0,85 s de cálculo por cada Full y cada segundo simulado**, porque la Full nunca «se duerme».
   - En la red de 162 000 neuronas, el tiempo base es mucho mayor, así que **el × será menor**, pero los 3,4 s por segundo simulado de las 4 Full se suman igual.
   - Si un día se pone un modelo de árbol en 100–200 LN, serían 85–170 s por segundo simulado, y eso domina el coste.
   - **P4 hay que medirla en la red y la máquina donde corra el motor real**, con 2 tiempos: sin la Full y con ella.
6. **Lo que no sale igual en otra máquina.**
   - B-fiel y A3-n no salen bit a bit en el PC y en servercasa; la red, sí.
   - **Mi juicio:** como la red sale igual y la diferencia empieza en el ruido, el culpable más probable es `Math.cos` de Box-Muller (`banco/m2/v6_banco.js:40`). Algunas versiones del motor de JavaScript calculan las funciones trigonométricas con la biblioteca del sistema. No lo he demostrado.
   - **Se arregla de raíz** escribiendo en JS el ruido con operaciones que el estándar del ordenador garantiza iguales en todas partes: + − × ÷ y raíz cuadrada (por ejemplo, un logaritmo y un coseno propios, o un generador normal con tablas guardadas).
   - Con eso, servercasa (24 hilos) podría hacer comparaciones junto con el PC. Hoy no puede.

## 8. ¿Misión 3 bis o un modelo desde cero? Cómo organizar el código para que la comparación sea justa

**Mi juicio, desde la ingeniería** (la decisión científica no es mía): elegir uno u otro camino importa menos que **poder compararlos con las mismas reglas**. Hoy, cualquier modelo nuevo entraría como más opciones dentro de `v6.js`/`full3.js` (43 parámetros en `v6.js`, contextos «red/3c/salman», opciones de zona, KCNQ…). Así, cada modelo arrastra las decisiones del anterior, y un modelo «matemáticamente distinto» no cabe. Propongo 1–2 días **sin simular** antes de cualquiera de los dos caminos:

1. **Un contrato de neurona único.** El gancho `full2` ya es casi un contrato. Recibe:
   - la excitación (3 componentes);
   - la inhibición: corriente y conductancias, cada una con su E;
   - la unión eléctrica y la corriente inyectada.

   Y devuelve el número de disparos del paso y el voltaje.

   Basta con escribirlo como norma. Cada modelo vive en `modelos/<nombre>/`, con `modelo.js` (`crearPoblacion(idx, parametros, {dt, dtSub})`, `paso(entradas) → disparos`, `v()`, `describir()`) y su `parametros.json` con origen y uso.
   - La v3 actual pasa a ser `modelos/full-v3`, congelada: es la línea base contra la que se compara todo.
   - La «3 bis» sería `modelos/full-3bis`, con una corrección por versión.
   - Un modelo distinto (por ejemplo, de pocos compartimentos o de otro tipo) sería otra carpeta con el **mismo contrato**.
   - Nada de opciones nuevas en `v6.js`.
2. **El banco, congelado y separado de los modelos.**
   - Los protocolos (A en la red, B-fiel, B-ΔV, C Salman, A3-n, A4) y las reglas (`juicio.js`, `elegir.js`, `tolerancias.json`) se fijan con una etiqueta de git (`banco-m3bis`) **antes** de ver ningún resultado.
   - Todos los modelos se juzgan con esa misma etiqueta. Si se cambia una regla, se vuelve a juzgar a **todos**, incluida la v3.
3. **El azar, fuera del modelo, el mismo para todos y portable.**
   - El ruido lo genera el banco (como ya hace `v6_banco.js:36-46`), con una cantidad de números al azar por paso que **no** dependa del modelo. Así dos modelos reciben exactamente el mismo ruido, y el emparejamiento tiene sentido.
   - El generador tiene que ser portable (§7.6).
   - Semillas nuevas para la próxima elección (121–140): las de 101–120 ya se han visto.
4. **Una comparación = una máquina y las mismas opciones, comprobado por el código** (el hallazgo de §4). `elegir.js` ya admite más de 2 candidatos (todos contra todos): v3, 3 bis y el modelo nuevo pueden ir en la misma tanda.
5. **El coste como medida obligatoria, no como nota.**
   - Cada modelo pasa una prueba fija de coste: segundos de cálculo por célula y por segundo simulado, y memoria, en servercasa, con un solo proceso y sin carga. El resultado va en su ficha.
   - Además, conviene fijar **antes** un presupuesto para la red de 162 000 (por ejemplo, «las 4 Full no pueden añadir más de un X % al tiempo de la red»).
   - Si el mejor modelo es caro, se puede hacer una versión reducida (2–3 compartimentos) ajustada al detallado y juzgarla con el mismo banco.
6. **Pruebas numéricas de cada modelo antes de la ciencia:**
   - que al reducir `dtSub` a la mitad no cambien los disparos más allá de un margen;
   - que en reposo no haya deriva;
   - igualdad bit a bit de su copia (como `pruebas/`).

   Un modelo matemáticamente distinto puede ser inestable de otra manera, y esto lo detecta en minutos.
7. **La entrega, como ahora.** El esquema de `regenerar.sh` + `resultados.sha256` + `archivos.json` funciona; se repite tal cual. Y se añade el archivo de resultados en bruto (§6).

**En una frase:** primero el contrato y el banco congelado; después, la 3 bis y el modelo nuevo son dos carpetas que compiten en la misma tanda, con las mismas semillas y la misma máquina, y con el coste medido. Así la elección sale de `elegir.js` y no de cuál llegó primero.

---

## 9. Lista de hallazgos

| Gravedad | Hallazgo | Dónde |
|---|---|---|
| **Importante** | Resultados en bruto sin copia (41 MB de la entrega; 482 MB en total) | `.gitignore`; `puente_pc.py:11` |
| **Importante** | `elegir.js` no rechaza mezclar máquinas ni opciones distintas entre candidatos | `elegir.js:77, 83` |
| **Importante** | Si el trabajador local se arranca sin instalar, el `remoto.py` viejo le quita trabajos; la huella diría «PC» | `remoto.py:103, 117-125`; `trabajador_local.py` (sin comprobación); `huella.js` (`donde`) |
| **Importante** | El gancho del motor no está congelado en la entrega; el «solo el gancho» incluye `SUELO_LN`; P1 casi seguro distinta; `idx` por posición | `portar-al-motor-real.md` §2, §5; `integrar.js:50-62` |
| Menor | `hechos/<id>.json` y en curso escritos de forma no atómica en el puente; lectura fuera de un `try` | `puente_pc.py:115, 131`; `remoto.py:155-156` |
| Menor | Se pierde el historial de reintentos de los trabajos que acaban bien | `puente_pc.py:127-134` |
| Menor | Cabecera de `regenerar.sh`: «5–10 min» (tarda 13 s); versión de numpy sin apuntar | `regenerar.sh:15, 20` |
| Menor | `igualdad_copia.js` compara una traza sin disparos | `pruebas/huellas_esperadas.json` |
| Menor | Con n = 1, σ_modelo = 0; «SIN DATO» frente al exceso del tope | `juicio.js:32-35, 43` |
| Menor | Regla de `presupuesto.js` cambiada justo al llegar al tope (legítimo, pero a destiempo) | commit 09c0db4 |
| Menor | `CLAUDE.md` con 1 CPU / 1,8 GB | `CLAUDE.md` |
| Menor | PDF: anexo D en vivo; espera fija de 3 s | `informe/hacer_informe.py`, `informe/pdf.js` |

**Veredicto del juez programador:** la entrega v3 **es reproducible y es lo que dice ser**. Ninguno de los hallazgos cambia un número de la entrega. Los cuatro importantes son para que siga siéndolo, cuando se use servercasa, cuando se porte y si falla un disco.
