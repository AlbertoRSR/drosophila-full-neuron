# Pruebas baratas (MISION §2.4): lectura biológica — biólogo, 04/12/2026

*Mi parte de la Fase 0.3. Las cifras y los intervalos de confianza (IC) los da el matemático en `informes/3b/pruebas-baratas.md`. Por la decisión M3B-02, aquí **no hay ninguna cifra del bloque S** (los resultados de Salman de F–I, umbral frente a voltaje previo y rebote): solo (a) lo que el protocolo y la preparación permiten o no concluir, y (b) qué significa en la célula cada resultado posible. Así el matemático puede citar esta lectura sin que contamine a los modeladores.*

Siglas: F–I = disparos frente a corriente inyectada; R = resistencia de entrada; LJP = potencial de unión líquida; SIZ = zona donde nace el disparo (*spike initiation zone*); Na = sodio; K = potasio; Ca = calcio.
Marcas: 🟢 medido · 🟡 de figura · ⚪ supuesto o «mi juicio».

---

## 0. Antes de nada: en qué estado estaba cada célula (METODO §5)

| | Fig. 3C (Barth-Maron 2023) | Escalones de Salman |
|---|---|---|
| Voltaje de partida | −45,3 mV con el LJP corregido (MISION J2) | el que fijen **−60 pA de sostén** (cabecera ABF, `holding_dac`), desconocido en escala absoluta mientras no se sepa el LJP |
| Duración del escalón | 3 s (leyenda de la Fig. 3C; MISION pide también 6 s) | **0,5 s** (alguno de 0,8 s) |
| Sostén declarado | ninguno | −60 pA (−55/−50 en algunos barridos) |

**Consecuencia biológica 🟢→⚪:** las dos preparaciones no ponen a la célula en el mismo estado. Una célula sostenida con −60 pA (si la R está en el rango de las LN, 1–4 GΩ según Wilson y Laurent 2005) queda decenas de mV por debajo de la que no lleva sostén. A esos voltajes el sodio está casi todo disponible; a −45 mV, no (ver §2). **Cualquier diferencia entre la 3C y Salman puede deberse al estado y no a la membrana.** Esto es exactamente lo que dice H1, y por eso el pliegue de 0.4 debe meter el sostén de cada registro en el modelo, no solo su conductancia de sello.

---

## 1. Umbral frente a voltaje previo (H3)

**Qué se mide:** la pendiente del umbral de cada disparo frente al voltaje medio de los 10–100 ms anteriores.

**Lectura biológica de cada resultado:**

| Resultado | Qué significa en la célula | Grado |
|---|---|---|
| Pendiente claramente > 0 | El umbral «acompaña» al voltaje: algo se acumula al despolarizar y quita excitabilidad. Candidatos con base: **inactivación rápida y lenta del sodio** (las curvas de Wang 2013, Tabla 1, caen justo entre −60 y −40 mV) y **activación de potasio de baja tensión** (Shaker/Shal: Peng y Wu 2007; Ryglewski y Duch 2009; en células de Kenyon, Shal retrasa el primer disparo: Groschner 2018). Con solo voltaje **no se distingue** entre los dos. | 🟢 que existen en la mosca; ⚪ que estén en la Full |
| Pendiente ≈ 0 | Umbral fijo: la célula se comporta como un umbral rígido en esa ventana de tiempo; o el sodio y el potasio de baja tensión pesan poco en el soma. | ⚪ |
| Pendiente < 0 | Raro: haría falta un mecanismo que **aumente** la excitabilidad al despolarizar (por ejemplo, un calcio de tipo T que se activa; Iniguez 2013 lo describe en PN). Revisaría antes la detección del umbral. | ⚪ |

**Trampas de la preparación:**
- **Dónde se mide el umbral.** Si el disparo nace lejos del soma (como en las PN: Gouwens y Wilson 2009 ven disparos de solo 5–15 mV en el soma y deducen que nacen lejos), el «umbral» visto en el soma es el voltaje del soma cuando la SIZ cruza el suyo: la pendiente mezcla membrana y cable. En las LN los disparos llegan al soma mucho más grandes (≈ 40 mV, Wilson y Laurent 2005; 46–62 mV, Seki 2010, Tabla 1), lo que hace **más probable** (no seguro) que la SIZ esté cerca del soma o bien acoplada a él. ⚪
- **Filtro y muestreo.** Los escalones de Salman están a **5 kHz**: con disparos de ~2 ms de semianchura (Seki 2010, Tabla 1) hay ≈ 10 puntos por disparo. La definición del umbral (derivada, por ejemplo 10–20 V/s) debe declararse y probarse a dos valores; con 5 kHz, la derivada es tosca. 🟢 muestreo / ⚪ juicio
- **En la 3C**, la lectura viene de una figura (🟡): el umbral sale de una digitalización con su error de lectura. El matemático lo debe llevar en σ_lectura.

---

## 2. Rebote al soltar los escalones negativos (H3, H4)

**Qué se mide:** disparos tras el final de los escalones hiperpolarizantes.

**Lo que dice la biología:**
- En **todas** las LN probadas por Nagel y Wilson 2016 (8 de 8, LN GH298, in vivo) hay rebote tras −20 pA durante **10 s**, y **crece con la duración** de la hiperpolarización (Fig. 7A–B, eje en escala logarítmica). 🟢
- Ellos lo atribuyen a «conductancias intrínsecas dependientes de voltaje» y, al hablar del reposo, a que la hiperpolarización «desinactiva canales de sodio y de calcio» (Discusión, Fig. 8). **No identifican el canal.** 🟢
- Candidatos con fuente en la mosca: **desinactivación del sodio** (Wang 2013: la inactivación lenta tiene V½ de −44 a −60 mV y entra y sale en escala de segundos: se induce con prepulsos de hasta 25–60 s y su recuperación se sigue durante 0–30 s, con dos exponenciales; Métodos, Fig. 6, Tabla 2) y **calcio de tipo T** (Cav3/α1T, en PN; Iniguez 2013). Una corriente activada por hiperpolarización (Ih) también daría rebote, pero **no tengo fuente** de Ih en LN de mosca en la biblioteca. 🟢 / ⚪

**Cómo leer el resultado en Salman:**

| Resultado | Lectura |
|---|---|
| Hay rebote | La Full tiene al menos un mecanismo de rebote que actúa en < 0,5 s. Compatible con sodio que se desinactiva y con calcio T; apoya que H4 (piezas lentas) existan. |
| No hay rebote | **No demuestra que la Full no tenga rebote.** Los escalones de Salman duran 0,5 s, veinte veces menos que los 10 s de Nagel, y el rebote crece con la duración. Además parten de −60 pA de sostén, es decir, la célula ya estaba hiperpolarizada antes del escalón: el «alivio» al soltar es menor. Frase correcta: «no sale rebote con escalones de 0,5 s desde −60 pA de sostén (condiciones: …)». |
| Rebote solo en los escalones más negativos | Mecanismo con umbral de desinactivación profundo (tipo T o sodio lento), lectura graduada; útil para fijar dónde está su curva. |

---

## 3. F–I frente a R (H2)

**Qué se mide:** si las células de R más alta disparan más con la misma corriente.

**Lectura biológica:**
- **Lo esperable en cualquier neurona, con o sin SIZ separada:** a más R, la misma corriente despolariza más (ley de Ohm), luego más disparos. Una correlación positiva **no prueba H2 por sí sola**. 🟢 física / ⚪ consecuencia
- **Lo que haría la prueba útil para H2:** que la relación dependa de **cómo** se reparte la R. Si el disparo nace lejos, lo que cuenta es la parte de la corriente que llega a la SIZ (el cable) y no la R medida en el soma. Con solo 16 células y una R por célula, esto no se separa; necesita el modelo con el árbol (familia A) o los dos compartimentos (familia B). ⚪
- **Gran confusor: el sello.** En células de mosca la R de entrada se acerca a la del sello. Gouwens y Wilson 2009 miden sellos de 10,1 ± 1,6 GΩ con PN de ≈ 0,6 GΩ y calculan que solo el sello despolariza la célula varios mV; en las LN (1–4 GΩ, Wilson y Laurent 2005) el efecto será mayor. **Una R baja puede ser un sello malo, no una célula distinta**; y un sello malo además despolariza e inactiva sodio (§2), con lo que la célula dispara menos. Así, una correlación F–I/R positiva puede salir **solo de la calidad del registro**. 🟢 datos de PN / ⚪ extrapolación a la Full
- **Cómo romper el confusor sin datos nuevos:** usar los registros continuos con sostén 0 de cada célula (`Opto_odor_stim_new`): el voltaje en reposo libre y la tasa espontánea son un indicador de la calidad del sello (sello peor → reposo más despolarizado). Si F–I sigue a R **también** después de tener en cuenta ese reposo, la relación es más probablemente de la célula. Lo propongo al matemático como covariable. ⚪
- **La tanda** (otoño de 2023 frente a primavera de 2024) es otro factor que puede crear una correlación falsa entre células: que se compruebe dentro de cada tanda. ⚪

---

## 4. Potencial de unión: Salman y la 3C en la misma escala

**Lo que se sabe:**
- Barth-Maron 2023: voltajes **corregidos por −13 mV** (STAR Methods, «Electrophysiology», línea 1665 del texto). 🟢 Lo mismo en Gouwens y Wilson 2009, que lo **midieron** con su pipeta de aspartato potásico. 🟢
- Salman: **no consta** la solución de pipeta ni si hubo corrección. 🟢 (ausencia)

**Lectura:**
- Si Salman usó la misma pipeta (aspartato potásico, típica de los laboratorios de LN de la mosca) y no corrigió, hay que **restar ≈ 13 mV** a sus voltajes para ponerlos en la escala de la 3C. Si ya corrigió, nada. Si usó otra pipeta (gluconato o cloruro potásico), el valor cambia en varios mV. ⚪
- Mientras no lo sepamos, propongo que el examen lleve el LJP de Salman como **incertidumbre declarada**: los dos valores extremos plausibles, 0 y −13 mV (⚪ mi juicio; ampliar si aparece otra pipeta), y que todo lo que compare voltajes absolutos entre Salman y la 3C (J3, el umbral) se juzgue **con los dos** o pase a «no se sabe». Las comparaciones **dentro** de Salman (pendientes, diferencias) no dependen del LJP. ⚪
- **Por qué importa tanto:** 13 mV mueven el sodio disponible de forma enorme en esta zona. Con las curvas de Wang 2013 (Tabla 1, ovocito, ⚪ de origen 🟢), la fracción de canales sin inactivar (rápida × lenta, suponiendo que son independientes ⚪) a **−45,3 mV** va del **1 % (DmNav9-1 + TEH1) al 46 % (DmNav26)**; a −58,3 mV (13 mV más abajo), del 32 % al 92 %. Es decir: según qué variante de sodio y qué subunidad tenga la Full, la 3C puede estar en una célula con casi todo el sodio inactivado o con la mitad disponible. **H5 (borde estable) es biológicamente posible, pero su verdad depende de un dato que no tenemos** (la variante de *para* y la subunidad de la Full). A −23,6 mV (MISION H5), la inactivación rápida deja entre el 0,4 % y el 7 % disponible según la variante. 🟢 Tabla 1 / ⚪ cálculo y uso

---

## 5. Resumen para el matemático (lo que puede citar)

1. **Salman y la 3C no están en el mismo estado**: sostén de −60 pA frente a ninguno declarado; 0,5 s frente a 3 s; LJP de Salman desconocido. Comparar voltajes absolutos entre ellos exige el LJP; comparar formas (pendientes, recuentos dentro de Salman) no.
2. **Umbral frente a voltaje previo**: pendiente > 0 = algo que se acumula al despolarizar (inactivación de sodio o potasio de baja tensión), sin distinguir cuál. Cuidado con el muestreo de 5 kHz.
3. **Rebote**: si no sale, no se puede concluir que la Full no lo tenga (0,5 s es poco y parte de un sostén negativo).
4. **F–I frente a R**: una correlación positiva no prueba H2; el sello confunde. Covariable propuesta: el reposo libre de cada célula (registros continuos con sostén 0); y comprobar dentro de cada tanda.
5. **LJP de Salman**: llevarlo como incertidumbre (0 y −13 mV) hasta que se sepa la pipeta. Está en `informes/3b/datos-que-faltan.md` como dato n.º 1.

## Fuentes
- Barth-Maron A. et al. 2023, Curr Biol 33:5109 — STAR Methods (preparación, pipeta, LJP), leyendas de las Fig. 2D y 3C; suplemento, Fig. S6E–F (`descargas/registros_full/bm_sup_p7.png`).
- Gouwens N.W., Wilson R.I. 2009, J Neurosci 29:6239 — sello, LJP medido, disparos de 5–15 mV en el soma de las PN, sodio de fuga.
- Groschner L.N. et al. 2018, Cell 173:894 — Shal en células de Kenyon.
- Iniguez J. et al. 2013, J Neurophysiol 110:1490 — calcio de tipo T (α1T) en PN.
- Nagel K.I., Wilson R.I. 2016, J Neurosci 36:4325 — Fig. 7–8, rebote en LN.
- Peng I-F., Wu C-F. 2007, J Neurophysiol 97:780 — Shaker y Shab.
- Ryglewski S., Duch C. 2009, J Neurophysiol 102:3673 — Shaker y Shal en MN5.
- Seki Y. et al. 2010, J Neurophysiol 104:1007 — Tabla 1.
- Wang L. et al. 2013, PLoS One 8:e67551 — Tabla 1 (V½ y pendientes del sodio de la mosca).
- Wilson R.I., Laurent G. 2005, J Neurosci 25:9069 — R y altura del disparo en LN.
- Registros de Salman: cabeceras ABF vía `datos/3b/salman_inventario.json` (documentalista).
