# Tercera revisión externa · 03 · Juez ingeniero (biofísica de membranas, modelos de compartimentos, canales iónicos) · 04/12/2026

*Solo lectura sobre el trabajo del equipo. No he simulado la neurona ni la red. He hecho **cuentas lineales del árbol pasivo** de la 7178 (283 compartimentos, sin canales; < 6 s, con `nice` y un solo hilo) y he dejado escrito, **sin ejecutar**, un guion para el PC. Rutas relativas a `fly/fusion/ln/equipo/`.*

**Mis guiones** (en `revision-externa-3/`):
- `03-juez-ingeniero-pasivo.py` → `03-juez-ingeniero-pasivo.json`: R de entrada, τ lenta y atenuaciones soma ↔ zona de disparo para varias membranas; el escenario «sello en el soma»; cuánta conductancia extra hace falta para bajar la R a la de Salman. **Ejecutado** (lee `ingenieria/m3_f1_arbol.json`, el árbol que exportó el equipo).
- `03-juez-ingeniero-pc.js`: escribe los parámetros de 7 variantes para la prueba que propongo en §7 e imprime qué hacer con ellas. **No ejecutado**; es para el PC.

**Siglas y nombres** (las de las revisiones anteriores siguen valiendo):
- **Full**: la neurona lLN2F_b, una LN de GABA (inhibidora) del lóbulo antenal; 4 en la red (7178, 58146, 110077, 115447). **LN**: neurona local. **PN**: neurona de proyección.
- **3C**: Fig. 3C de Barth-Maron 2023, la única Full real con un escalón de corriente. **3C fiel / B-fiel**: la 3C repetida con el soma llevado a −45,3 mV, como se registró. **R1–R8**: sus rasgos (R1 callada antes del escalón; R4 número de disparos, 8; R6 altura del disparo en el soma, 29,1 mV; R8 meseta, −23,6 mV).
- **Salman**: registros públicos de 7 Full de otro laboratorio. **Seki**: Seki 2010, LN parecidas en cerebro aislado.
- **HH**: modelo de Hodgkin-Huxley, es decir, la membrana como condensador más conductancias que se abren y cierran según el voltaje. **Cable**: el árbol partido en compartimentos unidos por la resistencia del citoplasma. «HH en cable» es el marco que usa el equipo.
- **R**: resistencia de entrada en el soma. **Rm**: resistencia de la membrana por superficie (kΩ·cm²; con Cm = 1 µF/cm², Rm en kΩ·cm² = τ de esa membrana en ms). **τ**: constante de tiempo.
- **Para**: el canal de sodio de la mosca. **h**: inactivación rápida. **s**: inactivación lenta (s1, 81 %, 161 ms; s2, 19 %, 3,58 s). **h·s**: sodio disponible. **Corriente de ventana**: corriente de sodio que queda abierta de forma continua en el voltaje en el que la activación y la inactivación se solapan.
- **Kdr**: potasio que repolariza el disparo. **KCNQ**: potasio lento que abre al despolarizar. **AHP**: hiperpolarización tras el disparo, que da un potasio activado por calcio o lento; es lo que espacia los disparos. **Kir**: potasio rectificador entrante.
- **F–I**: número de disparos frente a la corriente inyectada.
- **Membrana A**: la del final, Rm 1,0 kΩ·cm² hasta 66 µm del soma y 50 en el resto. **g45**: el final (g_Na 45 nS/pF, sin KCNQ). **k16**: la alternativa (g45 + KCNQ 1,6).
- **Autovalor**: número que dice si un reposo es estable (negativo) o se escapa (positivo); 1/autovalor es el tiempo en que se escapa. **Silla**: reposo inestable en una dirección.
- **Zona**: la zona de disparo del modelo, tramos 20–40, 40–66 (tronco) y 66–100, 100–150 µm (neuritas primarias).

---

## Resumen en 10 líneas

1. El trabajo es serio y honrado: quitaron la pieza TEH1, midieron la estabilidad con autovalores (acertaron 5 de 5) y escriben los fallos como fallos. Mi propuesta de la revisión 2 se aplicó al pie de la letra.
2. **Pero mi propuesta de la revisión 2 era en parte mala, y lo digo yo primero.** La «membrana por zonas» (soma y tronco muy conductores) mete en la red una neurona de R ≈ 80 MΩ calibrada con Salman, y eso hunde la meseta de la 3C (R8) por construcción.
3. **«No caben en una membrana» solo es cierto si se prohíbe que cada registro tenga su propia conductancia de soma.** Con mis cuentas, **una membrana sana uniforme (Rm ≈ 50, R ≈ 260 MΩ)** da a la vez la R de la 3C con un sello (184 MΩ, meseta pasiva −22 mV con 125 pA) y la R y la τ lenta de Salman con una conductancia de potasio propia de su preparación (46 MΩ, 43 ms). La membrana A, en cambio, da τ 22–31 ms.
4. **R1 (dispara antes del escalón): el diagnóstico «al borde del disparo» se queda corto.** g45 no está al borde: a −45,3 mV **no tiene reposo estable** (silla, autovalor +0,087/ms). La causa es la corriente de ventana del sodio de Wang en el tronco (20–66 µm), que sigue al soma al 93–95 % en cualquier membrana. Mientras haya ese sodio en el tronco y nada que frene, R1 no puede salir.
5. **R6 (disparos bajos en el soma): el mecanismo que da la entrega está mal atribuido.** «Nace lejos y llega atenuado» lo desmiente el propio equipo (`m3-f2-sodio.md` §4): con la zona repartida, el primer disparo llega con 35–43 mV. Lo que los encoge en la 3C fiel es que, con el soma despolarizado, queda poco sodio y el potasio está abierto.
6. **Lo que la 3C real exige y este sodio no puede dar:** 8 disparos de 29 mV desde una meseta de −23,6 mV. Con las curvas usadas, a −24 mV queda un 0,14 % del sodio. O la zona de disparo está 15–20 mV por debajo del soma (separada de él, con el sello en el soma), o el sodio real se inactiva menos.
7. **La ráfaga fija de 7 disparos (no graduada) es de la s1 de 161 ms**, que no está medida: se fabricó con el reparto de la *recuperación*, cuando Wang mide la *entrada* en un solo tiempo (3,58 s). Y faltan las corrientes que hacen que una LN real se adapte (Seki: 88 %) y que la F–I de Salman no se dispare (77 frente a 4,5): **AHP de potasio activado por calcio, calcio y potasio tipo A en la zona**.
8. Uniones eléctricas y artefactos de potencial de unión no son lo que falta (la 7178 tiene 0 uniones; el potencial de unión está corregido).
9. **El marco HH en cable es el correcto.** No hay razón física para cambiar de ecuaciones; lo que falla son piezas, sitios y de qué preparación sale cada número. La analogía de Van der Waals sirve como disciplina (una corrección física cada vez, medible aparte), pero el «gas ideal» aquí no es el marco: son las piezas.
10. **Plan:** una misión 3 bis «HH en cable, reconstruida desde los datos»: (1) membrana sana más la condición de cada registro, (2) zona de disparo fuera del tronco y sodio con cinética coherente, (3) AHP y calcio, con un modelo reducido de 3 compartimentos para pensar barato y el árbol entero para comprobar. Tope ≈ 150 corridas×semilla. Detalle en §7.

---

## 1. Qué veo bien

| # | Qué | Prueba |
|---|---|---|
| B1 | **Análisis de estado estacionario y de estabilidad antes de simular.** Es lo que pedí en la revisión 2, y lo han llevado más lejos: autovalores del jacobiano de la célula entera (283 voltajes + 1 088 compuertas). La estabilidad lineal acertó 5 de 5 casos sin ruido. Cuando una predicción falló, se escribió y se buscó la causa (el «pliegue» que no era un disparo). | `informes/m3-estado-estacionario.md` §11; `informes/m3-f2-sodio.md` §7, §9.1, §10.1 |
| B2 | **TEH1 refutado limpiamente** con la prueba decisiva, y con la causa física: el sodio disponible y la despolarización estaban en sitios distintos. | `informes/m3-prueba-decisiva.md`; `m3-estado-estacionario.md` §11 |
| B3 | **El sodio usa ahora la curva y los tiempos de la misma preparación** (DmNav9-1 sola, Wang 2013), sin desplazar. | `entrega/full-v3/parametros.json` («para_s») |
| B4 | **Quitar y poner** de cada pieza: sodio cercano frente a zona completa; s1 sí o no en A3-n; KCNQ en 4 valores. | `m3-f2-sodio.md` §3–4, §11; `m3-f3-a3n.md` §6 |
| B5 | **La 115447 responde** (20 de 20). El interruptor *entre células* ha desaparecido. | `entrega/full-v3/tabla.md` §A2 |
| B6 | **Los fallos de fondo están escritos como tales** y la elección dice «el que menos falla». | `entrega/full-v3/RESULTADO.md`; `informes/m3-biologia-mecanismo.md` |

---

## 2. Hallazgos, por gravedad

### G1 · GRAVE. «La R de la 3C (≥ 174 MΩ) y la de Salman (46 MΩ) no caben en una membrana» solo es verdad con una regla que yo mismo propuse, y esa regla era mala

**Lo que dice el equipo.** «La resistencia de la 3C (≥ 174 MΩ) y la de Salman (46 MΩ) no caben en una misma membrana: posiblemente son preparaciones distintas» (`entrega/full-v3/RESULTADO.md`, «Fallos de fondo»). La membrana A se calibró con Salman, y por eso R8 falla por construcción (`informes/m3-f1-membrana.md` §4, condición 4).

**Lo que dicen mis cuentas** (`03-juez-ingeniero-pasivo.py`, árbol real, sin canales):

| Membrana | R en el soma | τ lenta | 3C con sello hacia 0 mV para dejar el soma a −45,3: R / meseta con 100 y 125 pA | Salman: conductancia extra en soma y tronco para R 46 MΩ / τ lenta resultante |
|---|---|---|---|---|
| **A (1/50), la del final** | 79,5 MΩ | 43,5 ms en lineal (22–31 con canales y ajuste de Salman) | — (con corriente, −37 mV con 100 pA; R ≈ 80) | ya está en 80 por construcción |
| Uniforme 26,5 (la v2) | 192,9 | 26,5 | 134 MΩ / −31,9 y −28,5 mV | 17,8 nS / 24,5 ms |
| **Uniforme 50** | **263,6** | **50,0** | **184 MΩ / −26,9 y −22,3 mV** | **19,0 nS / 43,3 ms** |
| Real | 3C ≥ 174 (100 pA: 217; 125 pA: 174) · Salman 46 de mediana | Salman 43 de mediana | 3C: −23,6 mV | Salman: R 46, τ 43 |

- **Una membrana sana uniforme de Rm ≈ 50 kΩ·cm²** reproduce en pasivo **la R de la 3C y su meseta** si el soma lleva el sello flojo hacia 0 mV que el biólogo ya consideraba la lectura más probable (`informes/m3-prueba-decisiva.md`, «Mi juicio de biólogo»: sello de ≈ 0,6–0,8 GΩ; mi cuenta da 1,65 nS ≈ 0,6 GΩ).
- **La misma membrana** da **la R y la τ lenta de Salman** si su soma y su tronco llevan ≈ 19 nS más. Y esa conductancia tiene firma de **estado del registro**, no de la célula: en N4 invierte hacia −84 mV (potasio) y **cambia a lo largo del registro** junto con la base (r 0,72; `informes/m3-investigador-salman-pasivo.md` §0.6). Una conductancia de potasio que crece durante el registro es la firma típica del lavado del interior de la célula por la pipeta (canales de potasio que se abren al perderse ATP o al cambiar el calcio). ⚪ Conocimiento general; no lo puedo comprobar con estos datos.
- **Tres datos más empujan hacia una R sana de cientos de MΩ:** las LN de Seki tienen 0,74 ± 0,17 GΩ (`lecturas/seki-detalle.md` l. 19); en el mismo panel de Barth-Maron, la Patchy da 280–430 MΩ frente a 23–165 en Salman (`informes/biologia-choque-R.md` §0, punto 4); y Salman trata con colagenasa (ídem, §1).
- **La membrana A va además en contra del único dato de la mosca:** el soma de las PN conduce poco (Gouwens y Wilson 2009; `entrega/full-v3/informe/informe.md` §6, punto 1).

**Por qué es grave.**
- R8 falla por construcción (−33 a −37 mV frente a −23,6): con R ≈ 80 MΩ, 100–125 pA solo pueden subir 8–10 mV desde −45,3.
- La red ve una Full con R ≈ 80 MΩ en lugar de 200–260, y g_Na 45 se ha elegido para compensarlo. Si la R es la equivocada, **g_Na también**.
- **Me toca a mí:** en la revisión 2 (M3 y §5, punto 1) pedí «Rm no uniforme, **sin derivación especial para Salman**». Con lo que se ha medido después (E_x −84 que cambia durante el registro; Seki; la Patchy), esa regla era un error: obligó a meter en la red una conductancia que probablemente es del registro de Salman. La derivación de la v2 (P2-38), puesta solo en el protocolo de Salman, estaba más cerca de la física de lo que yo dije. Lo que fallaba de ella era que empujaba hacia el reposo y no hacia el potasio; N4 dice que el potasio está a ≈ −84, que en reposo es casi lo mismo.

**Mi juicio.** Las R de la 3C y de Salman **caben en una membrana**, a condición de modelar **cada registro con su propia conductancia de soma** (sello hacia 0 mV en la 3C; potasio en Salman). Es la física normal de un registro de célula entera: la pipeta forma parte del circuito. La membrana de la red debe ser la sana, la que no lleva ninguna de las dos. Esto **no es un ajuste más**: cada conductancia de registro se fija con un dato de ese registro (el voltaje de partida de la 3C; la R de Salman) y no se usa en ningún otro sitio.

### G2 · GRAVE. R1: g45 no está «al borde del disparo»; a −45,3 mV no tiene reposo, y el porqué está en el tronco

- **Lo que dice la entrega:** «A −45,3 mV la célula está al borde del disparo, y con el ruido real dispara antes del escalón» (`RESULTADO.md`).
- **Lo que dicen los datos del propio equipo:**
  - g45 tiene a −45,3 un autovalor real de **+0,087/ms** (una silla: se escapa en ≈ 11 ms). **Sin ruido** ya no se queda: baja a −47,7 mV y da 31 disparos en la espera (`m3-f2-sodio.md` §9 y §9.1).
  - El que está al borde es k16 (margen de 0,4 mV con KCNQ 1,6; §11), y con el ruido también dispara.
  - En la tabla de la entrega, R2 da «−44,8, CUMPLE» para g45, pero en ese mismo segundo la célula dispara en 20 de 20 semillas (R1 0/20; `tabla.md` §B). Es un voltaje medio con disparos, no un reposo.
- **La causa física:** a −45,3 mV, la corriente de ventana del sodio de Wang (−103 pA en la cuenta del equipo con g60) iguala a la de la fuga (`m3-estado-estacionario.md` §6). El modo inestable es rápido (≈ 11 ms: sodio y potasio), y por eso cambiar s1 no lo arregla (`m3-f2-sodio.md` §10.1). Ese sodio está **en el tronco de 20–66 µm**, y el tronco sigue al soma: **0,93 en continua con la membrana A y 0,95 con una uniforme de 50** (`03-juez-ingeniero-pasivo.json`, «soma_a_tramo_0Hz»). **Ninguna membrana separa el tronco del soma.**
- **Consecuencia:** con sodio de Wang en el tronco, sin sodio persistente (P = 0) y sin un potasio que abra a −45, **R1 no puede salir con ninguna membrana ni con ningún g_Na que responda en la red**. Es la misma pinza que el equipo vio en F2 («margen a −45,3 frente a respuesta a la red desde −65», §11).

**Mi juicio.** El diagnóstico tiene que ser «sin reposo estable a −45,3 por la corriente de ventana del sodio en el tronco», no «al borde». Hay dos salidas físicas, y se pueden probar aparte:
- (a) **Sacar el sodio del tronco** y ponerlo en las neuritas primarias (66–150 µm). Es lo que sugiere el dato cualitativo de Schenk y Gaudry («mostly in the primary neurites»). Con el sello en el soma, ese tramo se queda a −50…−55 mV antes del escalón (mi cuenta, uniforme 50: −50,3 y −55,3 mV).
- (b) **Un potasio que abra a −45 sin pesar a −65**: KCNQ con una curva menos extrema, o el potasio tipo A (Shal) en la zona, que hoy solo está en el cuerpo y es diminuto (0,0975 nS/pF).

Lo que no sirve es mover g_Na: eso ya se ha probado de 30 a 120.

### G3 · IMPORTANTE. R6: la entrega atribuye la altura baja a «nace lejos y llega atenuado», y el propio equipo lo desmintió

- **Lo que se escribe:**
  - «La refuta el conjunto zona repartida hasta 150 µm + membrana A con el soma muy conductor: el disparo nace lejos y llega atenuado» (`informes/m3-biologia-mecanismo.md` l. 18);
  - «la zona de disparo repartida de 20 a 150 µm […] y por eso los disparos llegan bajos al soma (R6)» (`entrega/full-v3/informe/informe.md` l. 213).
- **Lo que midió el ingeniero del equipo:** con la s∞ de Wang y la zona completa, el primer disparo en Salman llega con **35–43 mV** sobre el umbral. Los 3–4 mV de F1 «no eran de la membrana: eran del sodio TEH1» (`m3-f2-sodio.md` §4, «Por qué fallé», punto 1). Con la membrana A, un disparo que nace en el tramo de 20–40 µm llega al soma ×0,90 (mi cuenta: 0,90; la del equipo, igual).
- **Lo que de verdad encoge los disparos en la 3C fiel:** el soma está despolarizado (−45 → −35 mV). Queda poco sodio disponible (h·s ≈ 0,38 a −45 y ≈ 0,05 a −35 con las curvas usadas) y el Kdr está abierto. Además, R6 es la media de un tren: el primero llega con 19–32 mV y los siguientes, más bajos (`m3-f2-sodio.md` §9.1).
- **Lo que pide la 3C real,** y que no sale con estas curvas en ningún reparto: disparos de 29 mV, sueltos, desde una meseta de **−23,6 mV**. Con h de O'Dowd y s∞ de Wang, a −23,6 queda **un 0,14 %** del sodio (`m3-estado-estacionario.md` §2). Solo hay dos maneras físicas de tener disparos así:
  1. **la zona está muy por debajo del soma.** Con el sello en el soma y la membrana sana, mi cuenta da el tramo de 100–150 µm a −44…−46 mV y el de 66–100 a −33…−37 mientras el soma está a −22…−27. Desde 66–100 µm, un disparo llega al soma ×0,37: unos 30 mV. Es justo de tamaño, pero allí queda poco sodio. Está en el límite;
  2. **el sodio real se inactiva menos que el de las curvas usadas.** La h de O'Dowd se midió con fluoruro en la pipeta (`parametros.json`, «para_h» en «uso»), y el fluoruro desplaza la inactivación hacia voltajes negativos (⚪ conocimiento general; no tengo la cifra en las lecturas del equipo). Y la s∞ de Wang es un Boltzmann que acaba en 0. Muchas inactivaciones lentas medidas dejan un resto que no se inactiva.

**Mi juicio.** R6 y R8 se explican juntos si el soma de la 3C está despolarizado *por el registro* (sello) y la zona de disparo no lo está tanto. El equipo debe corregir la frase de la entrega, porque señala la pieza equivocada (la zona repartida) como culpable de R6.

### G4 · IMPORTANTE. La ráfaga fija (7 disparos, no graduada) sale de una s1 que no está medida y que contradice el dato del que dice salir

- **s1 (81 %, 161 ms)** se construye así: 230 ms × 3 580/5 100 (una regla de escala), con el reparto 81/19 de la **recuperación** de DmNav9-1 (`parametros.json`, «para_tauLenta_ms»; `motor2/full2.js:486`). Pero Wang mide la **entrada** en la inactivación lenta como **un solo tiempo**: «all exhibited a monophasic time course», 3,58 s a −10 mV (`~/proyectos/mosca-lecturas/texto/Wang_2013.txt` l. 169).
  - Dos tiempos de recuperación no implican dos tiempos de entrada, ni el mismo reparto.
  - Un esquema en el que s1 y s2 tengan la misma s∞ y solo cambien sus τ es una suposición de independencia de compuertas, no un dato.
- **Lo que hace s1 en el modelo:** marca un reloj. En la red, la ráfaga dura lo que tarda s en caer al ≈ 63 % (≈ 100 ms con τ 161; `m3-f2-sodio.md` §10). Por eso cada Full da **7 disparos en 18–100 ms, sea cual sea su entrada** (`m3-f2-sodio.md` §9.1). Un limitador que gasta «recurso» por tiempo despolarizado da ráfagas de duración fija. Un limitador que se activa con cada disparo (un AHP) da tasas que dependen de la entrada, es decir, graduadas.
- En A3-n, s1 «mantiene la cola» (`m3-f3-a3n.md` §8): hace de freno negativo y evita que s2 se agote. Es un papel físico razonable, pero **ese papel lo hace en la célula real, casi seguro, un potasio** (Seki: adaptación del 88 % y acomodación del 81 %, `lecturas/seki-detalle.md` l. 19). El sodio no se lo puede permitir sin apagar la célula.

**Mi juicio.** La pieza que hace no graduada la respuesta ya no es TEH1: es s1. Se debe sustituir por una cinética de inactivación lenta ajustada **a la vez** a la entrada (3,58 s, un tiempo), a la recuperación (dos tiempos) y a la s∞ de Wang. Un esquema de estados de Markov con 2 estados inactivados lentos lo hace sin parámetros inventados (§7, fase 3bis-2). Es un ajuste a curvas de ovocito, no a la neurona: cabe en el servidor.

### I5 · IMPORTANTE. Faltan las corrientes que espacian los disparos: AHP (potasio activado por calcio), calcio y potasio tipo A en la zona

Las pruebas de que faltan:
- **F–I de Salman: 77 disparos frente a 4,5** (z 16; `tabla.md` §C). Las Full reales casi no disparan con 250–350 pA aun con su R baja.
- **A3-n:** los disparos salen **en grupos de 2–4** (del 25 al 77 % de los intervalos por debajo de 20 ms; `m3-f3-a3n.md` §6, `tabla.md` §A3-n). Sin una corriente que se active con cada disparo, el ruido cerca del umbral da grupos.
- **Seki** (LN parecidas): adaptación del 88 % y acomodación del 81 % (`lecturas/seki-detalle.md` l. 19).
- **En el modelo:** el potasio activado por calcio está a 0 («número vetado», P2-26), no hay calcio, el Shal (tipo A) es diminuto y solo está en el cuerpo, y el Kdr va atado a 2,5·g_Na (`parametros.json`).
- **Nagel y Wilson 2016** (8 de 8 LN): rebote que crece con la duración de la hiperpolarización hasta 10 s (`informes/m3-investigador-lecturas.md` l. 10). Es la firma de algo que se desinactiva en segundos *en reposo*. Con la s∞ de Wang, a −65 mV ya está disponible el 97,5 %, así que el modelo no puede dar ese rebote. Es un **dato de comprobación fuera de muestra** que el equipo no ha usado.

**Mi juicio.** De la lista que pide Alberto, **el AHP con calcio y el potasio tipo A en la zona** son, con la membrana (G1) y el sitio del sodio (G2), la física que falta de verdad. Las tres tienen dato cualitativo en mosca y firma medible aparte: la F–I, la adaptación y los intervalos entre disparos.

### I6 · IMPORTANTE. La elección final la decidió el bloque que los dos fallan por la pieza

- Decidió B-fiel, con z de −19 (R1) a −27…−42 (R8) en los dos; C (Salman) iba al revés (`tabla.md`, «Elección»). La revisión 2 pedía usar la 3C «como comprobación, no como molde» mientras la célula sea dudosa (`revision-externa-2/03-juez-ingeniero.md` §5, punto 3).
- **Mi juicio:** la regla se fijó antes y se cumplió; eso está bien. Pero **físicamente, entre g45 y k16 no hay un ganador**: los dos tienen el mismo defecto de fondo (G1–G4), y el KCNQ solo cambia de qué lado se falla. Para la red da igual cuál se lleve. Para la misión 3 bis, lo importante es no tomar g45 como «base buena» a la que añadir correcciones (ver §6).

### M7 · MENOR. Uniones eléctricas, potencial de unión y temperatura no son lo que falta

- **Uniones eléctricas:** la 7178 tiene 0 en el conectoma del motor (`informes/ingenieria-fase2.md` l. 48). Las medidas en el lóbulo son entre LN excitadoras y PN (Yaksi y Wilson 2010; `informes/biologia-meseta.md` l. 73). No explican ni R1 ni R6.
- **Potencial de unión:** Barth-Maron lo corrige con −13 mV medidos (`lecturas/ljp-seki.md` l. 8). No es la causa del −45,3.
- **Temperatura:** las curvas vienen de ovocito y de embriones a temperatura ambiente. Afecta a los tiempos, no a las curvas de equilibrio; es secundario frente a G1–G4.

### M8 · MENOR. Detalles

- La τ rápida de Salman (1–3 ms, el 70 % de la respuesta) no sale con ninguna membrana (`m3-f1-membrana.md` §2, punto 4). Puede ser en parte de la pipeta (puente sin compensar). Hacen bien en que solo informe.
- La τ lenta de C con la semilla 102 (511 ms) es un ajuste perdido, con solo 2 escalones por semilla (`tabla.md` §C). Para la 3 bis: más escalones por semilla.
- En mi primera ejecución, `03-juez-ingeniero-pasivo.py` usó varios hilos de cálculo (5 s de reloj). La segunda la hice con un solo hilo. El encabezado del guion lo avisa.

---

## 3. ¿Se aplicó bien mi propuesta de la revisión 2?

| Lo que propuse (`revision-externa-2/03-juez-ingeniero.md` §5) | ¿Se aplicó? | ¿Salió? | Mi juicio hoy |
|---|---|---|---|
| Rm no uniforme, sin derivación especial para Salman | Sí, a la letra (membrana A, la misma en red, 3C y Salman) | La R de Salman sí (por construcción). La τ lenta, al borde (22–31 ms frente a 43). R8, imposible | **La propuesta era mala en su segunda mitad** (G1). La primera (fuga hacia el potasio o el reposo, no hacia 0) sigue en pie |
| Sustituir TEH1 por un sodio que no haga de interruptor | Sí (Wang −44,5) | Entre células sí (la 115447 responde). En el tiempo no: ráfaga fija de 7 | Bien hecho. Lo que queda de interruptor es s1 (G4) |
| Respuesta graduada por célula; robustez al reposo ±3 mV < 10 % | La robustez se midió (−1,7/+1,2 %). La respuesta graduada se midió y no salió | 72–76 Hz en las 4 | Escrito con honradez (`m3-biologia-mecanismo.md`) |
| La 3C como comprobación, no como molde | **No**: B-fiel decidió la elección | — | I6 |
| A2 siempre por célula, traza sobre la real | Sí | — | Bien |
| Estado estacionario antes de cada criba | Sí, y mejor que lo que pedí (autovalores, tramos, frecuencia) | 5 de 5 | Lo mejor de la misión |

---

## 4. ¿Qué física falta de verdad? (orden de importancia, con la prueba que la separa)

| # | Pieza | Qué arregla | Firma propia (con qué se comprueba aparte) | Peso |
|---|---|---|---|---|
| 1 | **Membrana sana + conductancia propia de cada registro** (sello hacia 0 mV en el soma de la 3C; potasio hacia ≈ −84 en Salman) | R8, la R de la 3C, la τ lenta de Salman; la R de la red pasa de 80 a 200–260 MΩ | La R y la τ de Salman con su conductancia; el voltaje de partida de la 3C; Seki (0,74 GΩ) como cota | **Alto** (mis cuentas, G1) |
| 2 | **Zona de disparo fuera del tronco** (neuritas primarias), sin sodio de Wang en 20–66 µm | R1 (reposo a −45,3), parte de R6 (la zona queda por debajo del soma) | Estabilidad lineal a −45,3 *antes* de simular; altura del primer disparo en Salman | **Alto** |
| 3 | **Inactivación lenta con cinética coherente** (un esquema de estados ajustado a la entrada, la recuperación y la s∞ de Wang), y **sodio persistente** del ≈ 10 % medido | La ráfaga de duración fija; A3-n. El persistente empuja contra R1, así que va con la 2 o la 4 | Las curvas de Wang (ajuste en el servidor); el rebote de Nagel y Wilson 2016 | Medio-alto |
| 4 | **AHP: calcio (Cac) + potasio activado por calcio**, y **Shal (tipo A) en la zona**; Kdr desatado de g_Na | La F–I de Salman, los grupos de 2–4, la respuesta graduada, R4 (8 frente a 13–15) | Adaptación y acomodación de Seki; intervalos entre disparos de la 3C; F–I | Medio-alto |
| 5 | Una inactivación rápida menos negativa (si el fluoruro de O'Dowd la desplazó) o con resto | R6 a −24 mV | Solo con una medida nueva en LN; hasta entonces, sensibilidad ⚪ | Medio (sin dato) |
| — | Uniones eléctricas, potencial de unión, temperatura | — | — | Bajo (M7) |

---

## 5. ¿HH en cable, o cambiar de marco?

**Mi juicio: el marco es el correcto, y no hay razón física para cambiarlo.**
- HH en cable es la conservación de la carga en un árbol: condensador, resistencia del citoplasma y conductancias que dependen del voltaje y del tiempo. No es un modelo «ideal» que haya que corregir. Es la ecuación general, y en ella caben todas las piezas de §4: Markov para el sodio, calcio, potasio activado por calcio, sello y fuga de cada registro.
- Ninguno de los fallos de la misión 3 apunta a un límite del marco (por ejemplo, efectos de concentración iónica, que en una LN de 500 pF con disparos sueltos no pesan). Todos apuntan a **qué piezas hay, dónde están y de qué preparación sale cada número**.

**Sobre la analogía de Van der Waals.**
- Sirve como **disciplina**: cada corrección con su mecanismo, medible aparte y añadida de una en una. Eso es exactamente el «quitar y poner» que el equipo ya hace bien.
- No sirve como **imagen** de lo que pasa. En Van der Waals, el gas ideal es una buena primera aproximación y las correcciones son pequeñas. Aquí el «modelo de partida» (g45 con membrana A) **no es una buena primera aproximación**: tiene la membrana de otra preparación (G1), el sodio en un sitio que impide el reposo a −45 (G2) y un reloj inventado (G4). Corregir encima de g45 sería añadir términos a una ecuación con los coeficientes mal puestos.

**¿Un modelo «matemáticamente distinto» desde cero?** Hay dos versiones de la idea, y las valoro distinto:
- **Para pensar, sí:** un **modelo reducido de 2–3 compartimentos** (soma, tronco, zona) con las mismas corrientes HH. Ahí se puede estudiar en minutos, en el servidor, con análisis de bifurcaciones (dónde aparece y desaparece el reposo, qué tipo de umbral tiene), qué combinación de sitio del sodio, AHP y membrana da a la vez R1, R4, R6 y R8. Es lo que el teórico de sistemas dinámicos (juez 07) sabrá hacer mejor que yo.
- **Para el producto, no:** un modelo fenomenológico (integrar y disparar, o de tasas) perdería justo lo que hace valiosa a la Full: el árbol de FlyWire, la entrada por las ramas a 10–50 Hz y la separación entre la zona y el soma, que es la raíz de G2 y G3. Y no tendría sitio para «el sello de la 3C» ni para «la conductancia de Salman», que son física del registro.

**Mi recomendación:** ni la (1) tal cual ni la (2) tal cual. Una **3 bis «reconstruida desde los datos», dentro de HH en cable**: se rehace la base (membrana sana y condiciones de cada registro, el sitio del sodio y su cinética), se piensa con el reducido y se comprueba con el árbol. Las correcciones al estilo Van der Waals se añaden después **sobre esa base**, no sobre g45.

---

## 6. Qué no hacer en la 3 bis

1. **No partir de g45 + membrana A** como base a corregir (G1–G4).
2. **No ajustar a la 3C** piezas que la 3C no puede separar: es 1 célula y 1 barrido. Se ajusta con la 3C *solo* la conductancia de su registro (el sello). Lo demás se comprueba con ella.
3. **No dejar ningún número «por regla de escala»** (s1), y no atar el Kdr al sodio.
4. **No elegir g_Na mirando A2** hasta que la membrana y el sitio del sodio estén fijados con datos de célula sola. Si no, g_Na vuelve a compensar a la membrana.

---

## 7. Plan concreto para la misión 3 bis

**Objetivo medible:** una Full en HH en cable, con **una membrana y unos canales** comunes a todos los usos y **una conductancia de soma propia de cada registro** (y solo de él), que cumpla a la vez:
- B-fiel R1, R2, R4, R6 y R8, con la manera a (sello);
- la F–I de Salman con su conductancia;
- A1, A2-r y A2-m en la red;

y que se compruebe fuera de muestra con:
- la adaptación y la acomodación de Seki;
- el rebote de Nagel y Wilson 2016;
- A2-g graduada y A3-n con disparos sueltos.

**Ajuste y comprobación, fijados antes** (regla 3 del esbozo):

| Se ajusta con | Se comprueba con |
|---|---|
| Curvas de Wang (cinética del sodio) | B-fiel R4, R5, R7 |
| Voltaje de partida de la 3C (el sello) | F–I de Salman |
| R de Salman (su conductancia de registro) | Adaptación de Seki |
| A2-m en la red (solo g_Na, al final) | Rebote de Nagel y Wilson 2016 |
| | A2-g, A3-n |

**Fases (presupuesto orientativo ≈ 150 corridas×semilla; todo lo que se pueda, sin simular):**

| Fase | Qué | Cómo | Coste | Qué la tumba |
|---|---|---|---|---|
| **3bis-0** (sin simular) | Membrana sana y conductancias de registro | Ampliar mi `03-juez-ingeniero-pasivo.py`: Rm uniforme 20–80 y Rm por clases con el soma **poco** conductor, contra la R y la τ de Salman (con su conductancia) y la subida y la R de la 3C (con su sello) | 0 | Que ninguna Rm sana dé la τ lenta de Salman (43 ms) y la R de la 3C a la vez |
| **3bis-1** | Sitio del sodio | Estado estacionario y autovalores a −45,3 con el sello (los guiones del equipo); luego las 7 variantes de `03-juez-ingeniero-pc.js` (zona en primarias 66,5–150 µm frente a zona repartida; R 200/260; g 45/58/75) | 49 | Que la zona en primarias siga inestable a −45,3 con el sello (R1 imposible: hay que pasar a un potasio que abra a −45) |
| **3bis-2** (sin simular) | Sodio coherente | Esquema de Markov para Para ajustado a la vez a la entrada (3,58 s), a la recuperación (dos tiempos) y a la s∞ de Wang; persistente del 10 %. Fuera s1 | 0 | Que no ajuste las tres medidas a la vez: entonces el ovocito no basta y se declara ⚪ |
| **3bis-3** | AHP y tipo A | Primero en el modelo reducido (bifurcaciones y F–I), luego en el árbol: Cac + potasio activado por calcio + Shal en la zona; Kdr desatado; 2–3 valores cada uno, una pieza cada vez con su control | ≈ 60 | Que con la F–I de Salman dentro, A2-r falle (la Full deja de responder en la red) |
| **3bis-4** | Elegir y comprobar | g_Na mirando solo A2-m; comprobación fuera de muestra (Seki, Nagel-Wilson, A2-g, A3-n) con 20 semillas emparejadas | ≈ 40 + elección | Que solo cumpla en lo ajustado (regla 3 del esbozo) |

**Reglas añadidas:**
- **Toda pieza nueva, primero en el reducido**, con su estado estacionario y su estabilidad, y **después** en el árbol.
- **Toda conductancia de registro** se marca en `parametros.json` como «del registro X» y **no puede viajar a la red** (comprobación automática, como `comprobarSoloFull`).
- **Cada número con su origen**. Las cuentas de este informe (las 3 conductancias de registro) entran como ⚪ de cálculo hasta que el equipo las rehaga.

**Si nada de esto sale**, la frase acotada sería: «no ha salido una Full HH en cable con membrana sana común, sodio de Wang con cinética coherente, AHP y tipo A, y conductancia propia de cada registro». Y entonces **sí** tendría sentido preguntarse por el marco: por ejemplo, que el disparo de la 3C no sea de sodio (calcio) o que haya una segunda zona de disparo. Hoy no hay ninguna prueba de eso.

---

## 8. Límites

- Mis números de §2 (G1, G2, G3) son **cuentas pasivas lineales** del árbol del equipo, sin canales. Con canales, la R efectiva a −45 cambia (en el modelo del equipo, 172 frente a 200 MΩ con la v2: `m3-estado-estacionario.md` §11). Indican el orden de magnitud, no sustituyen a la simulación.
- Lo de la conductancia de Salman como estado del registro (lavado del interior) es una **hipótesis física ⚪**, apoyada en 1 célula (N4) y en las diferencias entre laboratorios. Lo del fluoruro en la h de O'Dowd también es conocimiento general ⚪, sin cifra en las lecturas del equipo.
- No he revisado el código de `nucleo_v6` línea a línea, ni la puntuación de B-fiel.
- No he leído los informes de los otros jueces de esta tercera revisión: lo que digo es independiente.
