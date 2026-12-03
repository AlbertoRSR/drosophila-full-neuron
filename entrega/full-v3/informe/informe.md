<div class="portada" markdown="1">

# Informe de la misión 3

## La neurona Full del lóbulo antenal de la mosca: qué hemos hecho, qué ha salido y qué no

<p class="sub">Equipo Full · para Alberto · redactado por el bibliotecario con el director; revisado por el biólogo y el matemático · 3 de diciembre de 2026</p>

<p class="sub">Misión 3 (`MISION.md`), del 28/11 al 03/12/2026. Entrega: `entrega/full-v3/`. Este PDF lo hace el guion `entrega/full-v3/informe/hacer_informe.py`.</p>

</div>

### Cómo leer este informe

- **Las palabras técnicas** se explican la primera vez que salen. Hay un glosario al final del apartado 2.
- **Los datos medidos** van con su artículo entre corchetes, por ejemplo [Barth-Maron 2023, Fig. 3C]. La referencia completa está en la bibliografía, al final.
- **Lo que afirma el equipo** va con el archivo o el *commit* que lo respalda, por ejemplo `informes/m3-f4.md` o `cc960f9`. Un *commit* es una versión guardada del trabajo con su fecha: con ese código se puede volver a ver el archivo tal como estaba. Las decisiones del director llevan su número, por ejemplo M3-16, y están en `informes/DECISIONES-3.md`.
- **Marcas de los números:** 🟢 medido · 🟡 leído de una figura · ⚪ supuesto o calibrado (ajustado por nosotros).
- **Veredicto de cada exigencia:** **CUMPLE**, **SIN DECIDIR** o **FALLA**, según la «regla z» (apartado 4.1).

---

## 1. Resumen y recomendación

**Te recomendamos quedarte con la Full v3 «g45 sin KCNQ»** (carpeta `entrega/full-v3/`; nombre de trabajo `f2r_0_g45`) como la mejor Full que tenemos hoy. Llevarla a la red real lo decides tú. Te recomendamos hacerlo cuando pase las pruebas P0–P4 (la P3 ya está hecha; la P4, medida en la copia) de `portar-al-motor-real.md`, porque **en la red es mejor que la Full de hoy**: la de hoy dispara sola, a unos 42 disparos por segundo, y la v3 se calla. El simulador iría unas 1,9 veces más lento (`entrega/full-v3/RESULTADO.md`).

**Lo que cumple** (20 repeticiones nuevas, que no se usaron para elegir):
- dentro de la red se **calla en reposo**, como la real;
- **responden al olor las 4 Full**, también la que recibe menos entrada (la 115447), que con la versión anterior (v2) callaba en 18 de 20 repeticiones;
- el pico medio con olor es de 74 Hz, frente a 83,5 Hz en las células reales (CUMPLE).

**Lo que no cumple, y hay que tenerlo presente:**
- **No reproduce la Fig. 3C**, el único registro real de una Full con un escalón de corriente [Barth-Maron 2023, Fig. 3C]. Entre los dos candidatos finales gana porque **falla menos**, no porque la reproduzca (M3-16).
- Con olor da **una ráfaga casi fija** en cada célula, no una respuesta graduada como la real.
- Con la corriente de Salman **dispara de más** (77 disparos frente a 4,5) [Salman 2026].
- El biólogo deja escrito que la Full lleva **más calibración que biología** (M3-17, `informes/m3-biologia-mecanismo.md`).

**Cómo te llega:** este PDF se te envía también a tu Gmail, adjunto, con el asunto «Equipo Full · Informe de la misión 3» (regla de `CLAUDE.md` del 03/12, `0a0f743`).

**Qué sigue:** según §11 de la misión, el equipo **se para aquí** hasta que leas esto y decidas. Hay dos caminos preparados: la **misión 3 bis**, un modelo nuevo de la Full con correcciones con sentido físico (`archivo/MISION-3BIS-MODELO-NUEVO-esbozo.md`), y la **misión 4**, que arreglaría la red (`entrega/full-v3/para-mision-4.md`).

---

## 2. Qué se buscaba y por qué

### 2.1 La neurona

El **lóbulo antenal** es la primera estación del olfato en el cerebro de la mosca (*Drosophila melanogaster*). Allí llegan las **ORN** (neuronas receptoras del olor, en la antena) y salen las **PN** (neuronas de proyección, que llevan la señal hacia dentro del cerebro). Entre ellas trabajan las **LN** (interneuronas locales), casi todas inhibidoras: frenan y moldean la señal.

La **Full** es un tipo de LN, **lLN2F_b**. En el conectoma, el mapa completo de conexiones que usa la red de Jarvis, hay 4 Full: 2 por lado, como en la mosca real, donde hay «only two Full cells per hemisphere» [Barth-Maron 2023]. Sus números de identidad son 7178, 58146, 110077 y 115447. Se llama Full porque sus ramas cubren todo el lóbulo. En la red de Jarvis, la Full que hay hoy es una LN genérica y dispara sola en reposo. Una Full real se calla en reposo y responde con fuerza al olor [Barth-Maron 2023, Fig. S6E y Fig. 2D].

### 2.2 Qué se pidió (MISION §2)

Una Full que, **dentro de la copia de la red** (la versión del simulador con la que trabaja el equipo; la red real no se toca), **se calle en reposo y responda al olor como la real en cada una de las 4 células**, y que, **aislada, reproduzca la Fig. 3C partiendo del estado en que se registró**. Todo con piezas que sean física y biología, no calibraciones que se compensan entre sí.

Las exigencias van en cuatro bloques (detalle en MISION §2.1):

| Bloque | Qué mide | Dato real |
|---|---|---|
| **A** (red) | A1 callada en reposo; A2-r responde cada Full; A2-m pico medio; A2-g la que recibe menos responde algo menos | 6 Full con olor, pico 83,5 Hz [Barth-Maron 2023, Fig. S6E] 🟡; reposo 0,01 Hz [Salman 2026] 🟢 |
| **B** (aislada) | La Fig. 3C «fiel»: la célula llevada a −45,3 mV y un escalón de corriente; rasgos R1–R8 | 8 disparos repartidos, meseta −23,6 mV, altura 29,1 mV [Barth-Maron 2023, Fig. 3C] 🟡 |
| **C** (aislada) | Las 7 Full de Salman: resistencia, tiempos, disparos frente a corriente | registros en bruto [Salman 2026] 🟢 |
| **D** | Distancia global a la 3C | — |

### 2.3 Por qué hacía falta la misión 3

La misión 2 entregó la Full v2. La segunda revisión externa, con cinco jueces (`revision-externa-2/01…06`), encontró que **se callaba en reposo, pero era un interruptor**: o daba 13–24 disparos en 0,1 s, o ninguno. La Full 115447 callaba en 18 de 20 repeticiones (MISION §1, S3–S4). Además, la 3C se había repetido desde −65 mV, no desde los −45,3 mV en que estaba la célula registrada (S8).

### 2.4 Glosario

- **Semilla:** una repetición de la simulación con otro azar (el ruido cambia). **Emparejadas:** las mismas semillas para los dos candidatos, para comparar cosa por cosa.
- **Sodio (Para), inactivación lenta, TEH1:** el canal de sodio de la mosca (Para) se cierra solo si la célula se queda despolarizada; a eso se le llama inactivación. Una parte de esa inactivación es lenta, de segundos. **TEH1** es una proteína acompañante que, en el ovocito de rana, desplaza a la vez la activación, la inactivación rápida y la lenta hacia voltajes más negativos [Wang 2013, Tabla 1]. No se sabe si la Full la tiene. La Full v2 usaba solo uno de esos tres efectos; la v3 ya no la usa.
- **g_Na, Kdr:** cantidad de canales de sodio y de potasio (el que repolariza) por superficie de membrana. «g45» = g_Na de 45 nS/pF.
- **KCNQ:** un potasio lento que se abre al despolarizar. Su curva está medida en células HEK, no en neuronas [Cavaliere y Hodge 2011, Tabla 1]; en las LN no hay medida. Solo lo lleva la alternativa.
- **Rm:** resistencia de la membrana por superficie (cuanto más alta, menos «gotea» la célula). **R:** resistencia de entrada de la célula entera, en MΩ.
- **Zona de disparo:** la parte del árbol de la neurona donde está el sodio, a 20–150 µm del cuerpo (soma).
- **Sello / corriente constante:** las dos maneras de llevar la célula a −45,3 mV en la simulación: una pequeña fuga en el soma hacia 0 mV, como un sello flojo de la pipeta, o una corriente fija.
- **F–I:** número de disparos frente a la corriente inyectada.
- **IC:** intervalo de confianza del 95 %. Si el IC de una diferencia no contiene el 0, la diferencia es real.

---

## 3. Qué se hizo, fase a fase

El plan era fijo (MISION §3): **Fase 0** (arreglar sin simular) → **Fase 1** (la prueba decisiva: la 3C desde −45,3 mV) → **2A** (rematar) si la Full v2 pasaba, o **2B** (construir una Full «física») si no → **Fase 3** (elegir con 20 semillas nuevas y entregar).

### 3.1 Fase 0 — arreglar sin simular (28/11)

- **La cola de simulaciones del PC:** un trabajo perdido ahora falla y avisa, en vez de quedarse esperando para siempre (técnico).
- **Huellas:** cada resultado guarda la versión exacta del código y de los datos con que salió (técnico, `banco/huella.js`).
- **Código y candidatos separados:** código común en `nucleo_v6/`; cada candidato es solo una lista de parámetros. Se comprobó que los resultados salen idénticos bit a bit (técnico).
- **Reglas de cálculo como programas:** la regla z (`banco/m3/juicio.js`), la comparación emparejada (`banco/m3/bootstrap.js`) y el programa que elige solo (`banco/m3/elegir.js`), probados con modelos de juguete (matemático, `informes/m3-reglas-calculo.md`).
- **Errores de los datos (tolerancias):** el lector midió en las figuras el error de cada dato real; por ejemplo, el error del pico medio es de 9 Hz, no de 5 (`informes/m3-lectura-tolerancias.md`, `informes/m3-tolerancias.md`).
- **La entrega v2 corregida** según la revisión externa (`entrega/full-v2/RESULTADO.md`, `2223667`), con sus etiquetas de origen y uso (biólogo, `c66bda9`).
- **Cuentas sin simular del sodio disponible a −45,3 mV** (ingeniero, `informes/m3-estado-estacionario.md`).
- Cerrada con «OK REVISOR fase 0» (M3-02, `informes/m3-revision-fase0.md`).

**Correcciones a la misión, apuntadas en §9 y decididas en M3-03:**
1. En la 3C hay **2 disparos de 8 tras la mitad**, no 4.
2. Se añade el escalón de **50 pA**, la corriente más probable de la 3C (≈ 55 %).
3. El umbral de «responde al olor» pasa a **20 Hz**, porque con 40 Hz se podría suspender a una célula real (la más baja da 25–47 Hz).
4. El control con el sodio de Wang no se puede mantener a −45,3 mV, así que solo informa.

Las demás líneas de §9 (reglas de `elegir.js`, papel de la 3C en F2, tope de la Fase 3) están en `MISION.md` §9.

### 3.2 Fase 1 — la prueba decisiva (28/11)

Se repitió la 3C **como se registró**: la célula llevada a −45,3 mV durante 20 s y luego un escalón de 50, 100 o 125 pA, con las dos maneras de llevarla (sello o corriente). Se probaron la Full v2 y su variante V9-A, con 3 semillas.

- **Resultado: 0 disparos en las 14 condiciones (42 semillas). La real da 8.** NO PASA → Fase 2B (M3-04; `informes/m3-rama-fase1.md`, `informes/m3-prueba-decisiva.md`; recalculado por el revisor en `informes/m3-revision-fase1.md`).
- **Por qué:** a −45,3 mV, el sodio que queda está lejos del soma, a 100–150 µm, y el escalón solo lo sube unos 9 mV (`informes/m3-estado-estacionario.md` §11). La pieza «TEH1 solo en la inactivación lenta» queda **refutada**.
- Nuestras predicciones acertaron la rama, pero no el número de disparos: esperábamos 6–9 y salieron 0. La revisión externa decía 0–2 y acertó.

### 3.3 Fase 2B — la Full «física» (28/11–03/12; 194 de 300 corridas×semilla)

Plan en `informes/m3-plan-2B.md` (M3-05). Un cambio cada vez, cada uno con su prueba de quitarlo y ponerlo.

- **F1, la membrana (M3-06):** «membrana A», más permeable cerca del soma (Rm 1,0 kΩ·cm² hasta 66 µm) y poco permeable en el resto (50 kΩ·cm²). Calibrada con la resistencia y el tiempo lento de Salman: da R ≈ 80 MΩ (`informes/m3-f1-membrana.md`). El tiempo rápido de Salman no sale (FALLA).
- **F2, un sodio que no haga de interruptor (M3-07…M3-11; `informes/m3-f2-sodio.md`):**
  - (ii) la inactivación lenta entre −49,5 y −39,5 mV, con g_Na de 30 a 120: **«no ha salido»**. Con g_Na 45 y −44,5 mV cumple A, pero con una ráfaga fija de 7 disparos.
  - Antes de seguir se calibró el ruido de la prueba B con el sodio bloqueado (M3-08), porque daba disparos que no eran de la neurona.
  - (iii) cambiar la pieza que corta la ráfaga: **«no puede salir»**. Se demostró sin simular que la célula es inestable a −45,3 mV (M3-10).
  - (iv) añadir KCNQ, de 0 a 4,8 nS/pF: **«no ha salido»**. La mejor, g45 · KCNQ 1,6, cumple el objetivo de F2 a la letra, pero no la regla de parada.
  - **Finalistas:** g45 · KCNQ 1,6 y g45 sin KCNQ (M3-11).
- **F3 (M3-12):** la Full aislada con la meseta real del olor (+14,5 mV) da **6–8 disparos/s, en grupos de 2–4** («a medias»; `informes/m3-f3-a3n.md`).
- **F4 (M3-15; `informes/m3-f4.md`):** los dos finalistas cumplen A en la red y **fallan B en todas las combinaciones**. Cerrada con «OK REVISOR» (`informes/m3-revision-2B.md`).
- **Pausa** del 29/11 al 03/12 por orden tuya (M3-14).

### 3.4 Fase 3 — elegir y entregar (03/12; 240 de 240)

- **Las reglas de la elección se fijaron antes de ver ningún resultado nuevo** (`informes/m3-expediente-fase3.md`; M3-12, M3-13). 20 semillas nuevas, de la 101 a la 120, las mismas para los dos candidatos.
- **El PC se cayó dos veces** por saturación, con 14 trabajos a la vez. No se perdió nada, y desde entonces van como mucho 10 a la vez.
- **Veredicto de `elegir.js`** (M3-16, `banco/registros/m3/eleccion_20261203-220617_fase3.json`, firmado por el matemático en `17f1d25`, OK del revisor en `informes/m3-revision-eleccion.md`, `c6dd13e`): **gana g45 sin KCNQ (`f2r_0_g45`)**. En A empatan. En B los dos fallan, y la alternativa falla más: +26,7 [22,9 a 28,4].
- **Reservas del biólogo, aceptadas** (M3-17).
- **Entrega montada y revisada:** «OK REVISOR entrega» en `986fcf9`. Al rehacer la tabla con `regenerar.sh` sale idéntica, con 110 huellas.

---

## 4. Resultados de cada exigencia

### 4.1 La regla z

Para cada exigencia numérica (`banco/m3/juicio.js`; MISION §2.1):

<p class="formula">z = (valor del modelo − valor real) / √(error del dato² + error de la media del modelo²)</p>

|z| ≤ 2 **CUMPLE**; 2 < |z| ≤ 3 **SIN DECIDIR**; |z| > 3 **FALLA**, y la pieza que lo produce queda refutada. En los rasgos de sí o no (por ejemplo, «callada en reposo») se usa la proporción de semillas que lo cumplen, con el intervalo de Wilson: con pocas semillas esta regla es indulgente (con 3, «0 de 3» todavía no falla), y por eso se elige con 20. Los errores de los datos están en `informes/m3-tolerancias.md`.

### 4.2 La tabla principal (20 semillas nuevas; `entrega/full-v3/RESULTADO.md`)

<!--TABLA_RESULTADO-->

La tabla completa, generada por programa (`entrega/full-v3/tabla.md`), está en el **Anexo A.1**.

### 4.3 Figuras

<!--FIG traza_3C_bfiel.svg | Figura 1. La 3C «fiel»: el modelo (final y alternativa) encima del registro real, con la célula llevada a −45,3 mV antes del escalón [Barth-Maron 2023, Fig. 3C]. Semilla 101, corriente de 100 pA. El modelo da más disparos y más bajos que la real, y su meseta queda por debajo; con el ruido, además, dispara antes del escalón en todas las semillas (R1, tabla A.1).-->

<!--FIG traza_3C_bdv.svg | Figura 2. La 3C desde −65 mV, como se hacía en la misión 2 (B-ΔV, solo informa).-->

<!--FIG tasa_S6E_final.svg | Figura 3. Disparos por segundo de las 4 Full del final en la red con olor, encima de la Fig. S6E real [Barth-Maron 2023, Fig. S6E]. Responden las 4, con una ráfaga al empezar el olor.-->

<!--FIG tasa_S6E_alternativa.svg | Figura 4. Lo mismo con la alternativa (g45 · KCNQ 1,6).-->

---

## 5. Qué cumple, qué no y qué no se sabe

**Cumple** (con 20 semillas nuevas, `entrega/full-v3/tabla.md`):
- A1: se calla en reposo, cada una de las 4 Full, en 20 de 20 semillas.
- A2-r: responden las 4 en 20 de 20 semillas, también la 115447.
- A2-m: pico medio 74,3 Hz frente a 83,5 (z −0,96).
- A2-g: la 115447 da el 96 % de las otras. Cumple por la regla, pero las cuatro dan casi lo mismo, así que **no es una respuesta graduada**.
- Algunos rasgos de la 3C fiel: R2 (voltaje de partida, impuesto), R3 (primer disparo a tiempo) y R7 (disparos repartidos, 20 de 20).

**No cumple** (escrito como fallo de fondo, M3-17):
- **R1:** a −45,3 mV la célula está al borde del disparo; con el ruido real **dispara antes del escalón** (0 de 20 semillas calladas).
- **R6:** el disparo llega bajo al soma, 12–16 mV frente a 29,1.
- **R8:** la meseta queda baja, −33 a −37 mV frente a −23,6.
- **R4:** 13–15 disparos frente a 8 (sin decidir o falla).
- **C (F–I):** con 250–350 pA dispara mucho más que las Full de Salman: 77 frente a 4,5 (z 16).
- **A3:** no mantiene la respuesta tras la ráfaga (0 Hz a 0,3 s). Es sobre todo de la red: falta excitación sostenida.

**Lo que sale por construcción** (no cuenta como acierto): la resistencia y el tiempo lento de Salman, porque la membrana se calibró con ellos, y el voltaje de partida de la 3C fiel, que se impone.

**Lo que contradice la elección, y no se esconde:**
- En el bloque C (Salman) **iba por delante la alternativa**: −7,90 [−8,24 a −7,67]. Es sobre todo por la F–I: 42 disparos frente a 77, y los dos fallan. Pero B decide antes, como fija la regla de la misión (`tabla.md`; matemático `9c5e05b`). **Los bloques no van en la misma dirección**: el final falla menos la 3C y la alternativa falla menos Salman.
- Con la escala de 50 pA, la más probable para la 3C, el final es donde **menos falla**: 17–22 disparos y altura 22,6 mV (sin decidir). Pero esa prueba solo informa: lleva 3 semillas (101–103) y no entra en la elección.

**Lo que no se sabe:**
- **Si la célula de la 3C y las de Salman están en el mismo estado.** Su resistencia (≥ 174 MΩ frente a 46 MΩ) no cabe en una misma membrana; puede ser una diferencia de preparación (`para-mision-4.md` §7).
- Si la Full real tiene una inactivación lenta del sodio como la del ovocito de rana: **no hay ninguna curva medida en neuronas de mosca** (`informes/m3-investigador-lecturas.md`).
- Qué pieza física hace que la real dé disparos sueltos y graduados: es la pregunta de la misión 3 bis.

---

## 6. Supuestos ⚪ y calibraciones declaradas

Cada número del final, con su origen y su uso, está en el **Anexo B** (`entrega/full-v3/parametros.json`, firmado por el biólogo en `e0dce1d`). **Ningún número se usa en las mismas condiciones en que se midió**, así que ninguno es 🟢 en su uso.

**Calibraciones declaradas antes de usarlas** (MISION §4.3, `informes/ESTADO-3.md`):
1. **Membrana A**, Rm 1,0 kΩ·cm² hasta 66 µm del soma y 50 en el resto, calibrada con la R y el tiempo lento de Salman. En las PN se midió Rm de 8,3 a 20,8 kΩ·cm², y 50 es lo más alto que se probó en ese trabajo [Gouwens y Wilson 2009]: el resto del árbol está en el borde del margen. La parte cercana al soma, tan conductora, **va en contra** del único dato de la mosca (en las PN, el soma conduce poco [Gouwens y Wilson 2009]); a favor solo hay una célula de Salman (N4). Firma del biólogo en `1f1358a`.
2. **Ruido de la prueba B:** desviación típica de 1,4 mV a −45,3 mV con el sodio bloqueado, como la real (M3-08). La F3 y la C llevan su propia calibración de ruido, hecha igual.
3. **Parámetros de búsqueda ⚪** («ajustados mirando la exigencia», que no son calibraciones): g_Na 45 y la posición de la inactivación lenta (−44,5 mV, que coincide con el valor medido de Para sola, sin desplazar [Wang 2013, Tabla 1]), elegidos en la rejilla de F2; el KCNQ de la alternativa.

**Supuestos que quedan:**
- el potasio atado al sodio (Kdr = 2,5 · g_Na);
- el reposo a −65 mV (otro laboratorio; la Full de Barth-Maron reposa a −61,8 🟡);
- la capacidad de 1 µF/cm²;
- la curva del sodio de la mosca medida en el ovocito de rana, sin TEH1 [Wang 2013];
- la inactivación rápida medida en neuronas de embrión en cultivo [O'Dowd y Aldrich 1988];
- sin sodio persistente (P = 0), aunque en el ovocito se mide ≈ 10 % [Wang 2013];
- la zona de disparo repartida de 20 a 150 µm: el dato cualitativo [Schenk y Gaudry 2022] apunta más cerca del soma, y por eso los disparos llegan bajos al soma (R6).

El biólogo no veta, pero lo deja escrito: **más calibración que biología** (`informes/m3-biologia-mecanismo.md`).

---

## 7. Qué queda para la misión 3 bis y para la misión 4

**Misión 3 bis: un modelo nuevo de la Full** (`archivo/MISION-3BIS-MODELO-NUEVO-esbozo.md`; tu idea de los gases ideales y los reales):
- se mantiene el modelo de canales actual y se le añaden **correcciones con sentido físico**, una cada vez y cada una con su control;
- lo que tienen que explicar: disparos repartidos desde −45,3 mV y meseta a −23,6 (R7, R8), que la Full deje de ser un interruptor, y la F–I de Salman;
- se fija antes qué datos se usan para ajustar y cuáles para comprobar.

**Misión 4: la red** (`entrega/full-v3/para-mision-4.md`; todo con sus cifras y su archivo):
1. La Full 115447 recibe un 13–17 % menos de entrada. Con la Full v3 ya responde en 20 de 20 semillas, así que no era solo de la red.
2. Las LN de GABA (el neurotransmisor inhibidor) grandes van sobreexcitadas. La il3LN6 va a ≈ 105 Hz en la copia, frente a 0,026 Hz en el soma en Salman [Salman 2026], que es un dato débil. El argumento fuerte: las LN en reposo van a 4,6 ± 2,8 Hz [Nagel 2015], así que 105 Hz está a más de 30 desviaciones típicas. Las lLN2F_a van a 26–43 Hz.
3. El freno presináptico trabaja con p ≈ 0,66 en reposo cuando debería ser ≈ 1. Eso enmascara un exceso ORN → PN de al menos × 1,4 (`revision-externa-2/03-juez-ingeniero.md` M4).
4. Falta excitación sostenida para la respuesta mantenida: la real se queda +14,5 ± 2,6 mV sobre el reposo [Barth-Maron 2023, Fig. 2D] y la copia +4,1.
5. Un olor realista: 2-heptanona según [Hallem y Carlson 2006], con su pico y su adaptación según [Nagel y Wilson 2011].
6. La batería A4 no puede juzgar a la Full con esta red; por ejemplo, las LN en reposo van a 7,8 Hz frente a un tope de 7,4 [Nagel 2015].
7. El choque de resistencias entre la 3C y Salman.
8. El × 0,4 de la v2 no se aplica.

**Para llevar la Full a la red real** (`entrega/full-v3/portar-al-motor-real.md`): pruebas P0–P4 (la P3, la célula suelta igual bit a bit, ya está hecha; la P4, el coste, medida en la copia: × 1,9). Lo apruebas tú.

<div class="salto"></div>

# Anexos

## Anexo A. Las simulaciones usadas

### A.1 La tabla detallada de la entrega (`entrega/full-v3/tabla.md`, hecha por programa)

<!--TABLA_DETALLE-->

### A.2 Cada simulación de la Fase 3 (las que deciden y las que informan)

Cada fila es un trabajo de la cola del PC. **Id** = el nombre del trabajo; su manifiesto, con el *commit*, las huellas del código y las opciones, está en `banco/manifiestos/<id>.json`. El registro en bruto está en `banco/resultados/`, con el nombre que acaba en el id. El resultado de cada bloque está en la tabla A.1. La lista exacta de archivos es `entrega/full-v3/archivos.json`, y sus huellas, `resultados.sha256`.

<!--ANEXO_A-->

### A.3 Simulaciones de las fases anteriores (no entran en la elección)

| Fase | Registro (tabla por programa) | Qué se corrió |
|---|---|---|
| Fase 1 | `banco/registros/m3/fase1.md` y `.json`; rama `banco/registros/m3/rama_fase1_20261128-1923.json` | B-fiel de la v2 y V9-A (14 condiciones × 3 semillas), Salman 1.2, reposo 1.3 |
| 2B · F1 | `informes/m3-f1-membrana.md`; `banco/m3/ordenes_f1.sh` | membrana A y B en red, Salman y B-ΔV |
| 2B · F2 | `informes/m3-f2-sodio.md`; `banco/registros/m3/f2_rejilla.md`, `f2_iv.md` | rejilla (ii), g45, KCNQ (iv) |
| 2B · F3 | `informes/m3-f3-a3n.md` | A3-n (s1 normal, sin s1, s1 × 3) |
| 2B · F4 | `informes/m3-f4.md`; `banco/registros/m3/f4.md` | A, B-fiel, B-ΔV, C, A4 y sinapsis 1–4 de los dos finalistas (semillas 1–3, `_elegir_`) |

## Anexo B. Parámetros del final con su origen y su uso

Copiados de `entrega/full-v3/parametros.json` (firma del biólogo, `e0dce1d`). «Origen» dice de dónde sale el número; «uso» dice si se usa en las mismas condiciones en que se midió. La alternativa (`alternativas/f2k_g45_k16/parametros.json`) solo cambia `kcnq_nSpF` (1,6).

<!--ANEXO_B-->

## Anexo C. Comparaciones emparejadas con su IC (firma del matemático)

Salen de `banco/registros/m3/eleccion_20261203-220617_fase3.json`, escrito por `banco/m3/elegir.js`:
- bootstrap emparejado con 2 000 remuestreos;
- IC «básico» del 95 %;
- semillas 101–120 en A y B, y 101–105 en C.

Firmadas por el matemático en `17f1d25` (elección) y `9c5e05b` (entrega). Diferencia = alternativa − final; un valor positivo quiere decir que la alternativa falla más.

<!--ANEXO_C-->

`elegir.js` se para en el primer bloque que decide (B), así que no escribe C ni D. Los dos se calculan con el mismo bootstrap emparejado en `hacer_tabla.js` (`entrega/full-v3/tabla.md`, firmado por el matemático en `9c5e05b`):

| Bloque | Alternativa | Final | Diferencia | IC 95 % básico | ¿Excluye el 0? |
|---|---|---|---|---|---|
| C (suma de excesos; semillas 101–105) | 6,25 | 14,15 | −7,90 | [−8,24 a −7,67] | sí, **a favor de la alternativa** (no se llega a mirar) |
| D (distancia a la 3C; 20 semillas) | 3,51 | 3,73 | −0,22 | [−0,84 a 0,76] | no |

Otras comparaciones emparejadas de la misión:
- D de la v2 entre el finalista y V9-A: +0,105, con IC básico [0,007 a 0,164]. El de percentiles, [0,046 a 0,203], es el que dio la revisión externa. Ninguno contiene el 0: gana V9-A (`informes/m3-reglas-calculo.md`).
- Rama de la Fase 1: finalista y V9-A idénticos semilla a semilla, con diferencia 0 (`informes/m3-rama-fase1.md`).

## Anexo D. Presupuesto gastado por fase (corridas × semillas)

<!--ANEXO_D-->

## Anexo E. Informes y *commits* que respaldan cada afirmación

### E.1 Decisiones que cambiaron el rumbo (`informes/DECISIONES-3.md`)

| Decisión | Fecha | Qué | *Commit* |
|---|---|---|---|
| M3-01 | 28/11 | Empieza la misión 3 por la Fase 0 | — |
| M3-02 | 28/11 | Fase 0 cerrada (OK REVISOR) | `94ad081` |
| M3-03 | 28/11 | Plan de la Fase 1 y correcciones de §9 | `94ad081` |
| M3-04 | 28/11 | Fase 1: NO PASA → 2B | `99ba8ed` |
| M3-05 | 28/11 | Plan de la 2B tras la revisión | `7b7c523` |
| M3-06 | 28/11 | F1 cerrada, membrana A | `d13f863` |
| M3-07 | 28/11 | Rejilla de F2-(ii) | `bd0892f` |
| M3-08 | 28/11 | Calibrar el ruido de B-fiel | `d4d18dd` |
| M3-09 | 28/11 | F2-(ii) «no ha salido» | `b7adb85` |
| M3-10 | 28/11 | (iii) «no puede salir»; (iv) se lanza | `66d3702` |
| M3-11 | 28/11 | F2 cerrada; finalistas | `0b3f2f5` |
| M3-12 | 28/11 | F3 cerrada; plan F4; Fase 3 dentro del tope | `9f47daa` |
| M3-13 | 28/11 | C de la Fase 3 con ruido y emparejado | `05d078f` |
| M3-14 | 29/11 | Pausa por tu orden | `ad32c5c` |
| M3-15 | 03/12 | 2B cerrada; arranca la Fase 3 | `568c105` |
| M3-16 | 03/12 | Veredicto: g45 sin KCNQ | `cc960f9` |
| M3-17 | 03/12 | Reservas del biólogo aceptadas | `6042980` |

### E.2 Revisiones del revisor (abogado del diablo, con los datos en la mano)

| Revisión | Archivo | *Commit* |
|---|---|---|
| Fase 0 | `informes/m3-revision-fase0.md` | `2ba18f7` |
| Fase 1 | `informes/m3-revision-fase1.md` | `766a2f6` |
| Plan 2B | `informes/m3-revision-plan-2B.md` | `4ee1f30` |
| F1 | `informes/m3-revision-F1.md` | `d5edf9f` |
| F2 (rejilla, ii, iii/iv, cierre) | `informes/m3-revision-F2.md` | `7ccc9a7` |
| F3 / plan F4 / expediente | `informes/m3-revision-F3F4.md` | `352c38c`, `5198e6b` |
| Cierre de la 2B | `informes/m3-revision-2B.md` | `54b06b7` |
| Elección | `informes/m3-revision-eleccion.md` | `c6dd13e` |
| Entrega | `informes/m3-revision-entrega.md` (y sus 3 frases en `entrega/full-v3/RESULTADO.md`) | `986fcf9` |

### E.3 Informes del equipo en la misión 3

<!--ANEXO_E-->

# Bibliografía

Artículos citados en este informe. Los textos que tenemos guardados están en `~/proyectos/mosca-lecturas/texto/`.

1. **Barth-Maron A, D'Alessandro I, Wilson RI (2023).** Interactions between specialized gain control mechanisms in olfactory processing. *Current Biology* 33:5109. doi:10.1016/j.cub.2023.10.041. Figuras usadas: **Fig. 3C** (escalón de corriente en una Full; B), **Fig. S6E** (tasa de 6 Full con olor; A2), **Fig. 2D** (voltaje de las Full con olor: n = 17 a 10⁻² según el pie; el equipo usó 13 leídas; A3), **Fig. 2B** (2,29 Full por lado), **Fig. S2A** (meseta con olor).
2. **Salman F, Jonaitis J, Ralston JD y otros (2026).** Connectivity of serotonin neurons reveals a constrained inhibitory subnetwork within the olfactory system. *Journal of Neurophysiology* 136:77. doi:10.1152/jn.00571.2025. Registros en bruto de 7 Full (OSF, «Figure 3a» y «Figure 4d»; C y A1) y de 8 il3LN6.
3. **Wang L, Nomura Y, Du Y, Dong K (2013).** Differential effects of TipE and a TipE-homologous protein on modulation of gating properties of sodium channels from *Drosophila melanogaster*. *PLoS One* 8:e67551. Inactivación lenta de Para con y sin TEH1 en ovocito de rana: **Tabla 1** (s∞: −60,2/5 con TEH1; −44,5/5,6 sin TEH1), Tabla 2 y Tabla S1 (tiempos; la v3 usa los de Para sola: entrada 3,58 s a −10 mV, recuperación 0,23 s al 81 %). Persistente ≈ 10 % del pico (texto de la Fig. 1).
4. **O'Dowd DK, Aldrich RW (1988).** Voltage-clamp analysis of sodium channels in wild-type and mutant *Drosophila* neurons. *Journal of Neuroscience* 8:3633–3643. Inactivación rápida del sodio (−40/6), en neuronas de embrión en cultivo.
5. **Ping Y y otros (2011).** *PLoS One* 6:e16043, **Fig. S1**. Segunda medida de la inactivación rápida (−48,3/6,1).
6. **Gouwens NW, Wilson RI (2009).** Signal propagation in *Drosophila* central neurons. *Journal of Neuroscience* 29:6239–6249. doi:10.1523/JNEUROSCI.0764-09.2009. Ri 164 Ω·cm y Rm 8,3–20,8 kΩ·cm² en PN; sello 10,1 ± 1,6 GΩ.
7. **Cavaliere S, Hodge JJL (2011).** *PLoS One* 6:e23898, **Tabla 1**. Curva del KCNQ de la mosca en células HEK (V½ −4,9, k 15,2).
8. **Peng I-F, Wu C-F (2007).** Differential contributions of Shaker and Shab K⁺ currents to neuronal firing patterns in *Drosophila*. *Journal of Neurophysiology* 97:780–794. Potasios Shaker y Shab en neuronas en cultivo.
9. **Nagel KI, Hong EJ, Wilson RI (2015).** Synaptic and circuit mechanisms promoting broadband transmission of olfactory stimulus dynamics. *Nature Neuroscience* 18:56–65. Tasas de LN y PN en reposo (n = 45; A4).
10. **Nagel KI, Wilson RI (2011).** Biophysical mechanisms underlying olfactory receptor neuron dynamics. *Nature Neuroscience* 14:208–216. Dinámica de los ORN con olor (pico y adaptación).
11. **Nagel KI, Wilson RI (2016).** Mechanisms underlying population response dynamics in inhibitory interneurons of the *Drosophila* antennal lobe. *Journal of Neuroscience* 36:4325. **Fig. 6B** (cansancio receptor → LN), Fig. 7B y 8D (rebote en LN).
12. **Chou Y-H, Spletter ML, Yaksi E, Leong JCS, Wilson RI, Luo L (2010).** Diversity and wiring variability of olfactory local interneurons in the *Drosophila* antennal lobe. *Nature Neuroscience* 13:439–449. Tipos de LN y sus tasas.
13. **Hallem EA, Carlson JR (2006).** Coding of odors by a receptor repertoire. *Cell* 125:143–160. doi:10.1016/j.cell.2006.01.050. Respuesta de cada receptor a cada olor (para un olor realista).
14. **Kazama H, Wilson RI (2008).** Homeostatic matching and nonlinear amplification at identified central synapses. *Neuron* 58:401–413. doi:10.1016/j.neuron.2008.02.030. Peso de la sinapsis ORN → PN (freno presináptico).
15. **Schenk JE, Gaudry Q (2022).** Nonspiking interneurons in the *Drosophila* antennal lobe exhibit spatially restricted activity. *eNeuro*. doi:10.1523/ENEURO.0109-22.2022. Para (el canal de sodio) en las LN que disparan, «mostly in the primary neurites» (Discusión, Fig. 2I): dato cualitativo para la zona de disparo (`lecturas/zona-disparo.md`).
