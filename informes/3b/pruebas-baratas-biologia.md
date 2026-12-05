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
- Salman: **actualizado el 04/12** con el artículo publicado (Salman et al. 2026, J Neurophysiol, Métodos). La pipeta es de aspartato potásico, prácticamente la misma que la de Barth-Maron y Gouwens y Wilson (EGTA 0,5 frente a 1 y Na3GTP 0,1 frente a 0,5 mM), y el baño es idéntico. Por tanto, **el LJP vale ≈ −13 mV** (🟢 de origen: medido por Gouwens y Wilson con la solución casi igual; ⚪ que la diferencia sea despreciable). **El artículo no dice si se aplicó**; los ABF guardan el voltaje del amplificador y, en mi juicio, **no está corregido**. 🟢 / ⚪

**Lectura:**
- Si Salman usó la misma pipeta (aspartato potásico, típica de los laboratorios de LN de la mosca) y no corrigió, hay que **restar ≈ 13 mV** a sus voltajes para ponerlos en la escala de la 3C. Si ya corrigió, nada. Si usó otra pipeta (gluconato o cloruro potásico), el valor cambia en varios mV. ⚪
- Propuesta (actualizada el 04/12): **valor principal −13 mV** (restar 13 mV a los voltajes de los ABF de Salman), con **0 mV como sensibilidad** mientras los autores no confirmen que no lo aplicaron (⚪ mi juicio). Y que todo lo que compare voltajes absolutos entre Salman y la 3C (J3, el umbral) se juzgue **con los dos** o pase a «no se sabe». Las comparaciones **dentro** de Salman (pendientes, diferencias) no dependen del LJP. ⚪
- **Por qué importa tanto:** 13 mV mueven el sodio disponible de forma enorme en esta zona. Con las curvas de Wang 2013 (Tabla 1, ovocito, ⚪ de origen 🟢), la fracción de canales sin inactivar (rápida × lenta, suponiendo que son independientes ⚪) a **−45,3 mV** va del **1 % (DmNav9-1 + TEH1) al 46 % (DmNav26)**; a −58,3 mV (13 mV más abajo), del 32 % al 92 %. Es decir: según qué variante de sodio y qué subunidad tenga la Full, la 3C puede estar en una célula con casi todo el sodio inactivado o con la mitad disponible. **H5 (borde estable) es biológicamente posible, pero su verdad depende de un dato que no tenemos** (la variante de *para* y la subunidad de la Full). A −23,6 mV (MISION H5), la inactivación rápida deja entre el 0,4 % y el 7 % disponible según la variante. 🟢 Tabla 1 / ⚪ cálculo y uso

---

## 5. Resumen para el matemático (lo que puede citar)

1. **Salman y la 3C no están en el mismo estado**: sostén de −60 pA frente a ninguno declarado; 0,5 s frente a 3 s; LJP de Salman desconocido. Comparar voltajes absolutos entre ellos exige el LJP; comparar formas (pendientes, recuentos dentro de Salman) no.
2. **Umbral frente a voltaje previo**: pendiente > 0 = algo que se acumula al despolarizar (inactivación de sodio o potasio de baja tensión), sin distinguir cuál. Cuidado con el muestreo de 5 kHz.
3. **Rebote**: si no sale, no se puede concluir que la Full no lo tenga (0,5 s es poco y parte de un sostén negativo).
4. **F–I frente a R**: una correlación positiva no prueba H2; el sello confunde. Covariable propuesta: el reposo libre de cada célula (registros continuos con sostén 0); y comprobar dentro de cada tanda.
5. **LJP de Salman** (actualizado el 04/12): la pipeta ya se conoce y es la misma, así que el LJP vale ≈ −13 mV. Valor principal −13 (probablemente no aplicado en los ABF), con 0 como sensibilidad.
6. **Identidad de las células de Salman** (nuevo, §6): la línea Gal4 es otra (VT043679 frente a R78F09) y nadie ha comprobado que marquen las mismas neuronas. Es probable que sean el mismo tipo (mi juicio), pero no está demostrado. Esto cambia lo que puede concluir la prueba de 0.4 (pliegues).

---

## 6. H1 tras la respuesta de Dacks (04/12/2026): ¿son las células de Salman Full (lLN2F_b)?

*Fuentes nuevas:*
- *Salman et al. 2026, J Neurophysiol, texto completo de PMC (`~/proyectos/mosca-lecturas/fable_ln/Salman_2026.txt`): Métodos, Tabla 1 y Fig. 2–3;*
- *el correo de Dacks (`datos/3b/comunicacion-dacks-2026-12-04.md`).*

*Sin cifras del bloque S.*

### 6.1 Lo que se sabe
| | Barth-Maron 2023 (3C) | Salman 2026 (J1, bloque S) | Fuente |
|---|---|---|---|
| Línea | R78F09-Gal4 > mCD8::GFP | **VT043679-Gal4 > UAS-GFP** | BM, STAR Methods; Salman, Tabla 1 (Fig. 3A) 🟢 |
| Células marcadas por hemisferio | 2,29 ± 0,19 | «un par» | BM, Fig. 2B; Salman, Fig. 2B 🟢 |
| Glomérulos que **no** inerva | VL1 | VL1 **y DL4** | BM, l. 132–134; Salman, Fig. 2B 🟢 |
| Comprobación con el conectoma | por comparación con el hemibrain (MCFO) | por morfología frente a FlyWire, e intersección LexA ∩ Gal4 de la misma línea | 🟢 |
| ¿Se ha comprobado que las dos líneas marcan las mismas neuronas? | — | **No**; el fondo genético puede influir | Dacks 🟢 |
| Sexo (electrofisiología) | hembras | no consta | 🟢 / ausencia |
| Química, temperatura, preparación | in vivo; pipeta y baño de aspartato potásico; ≈ 22 °C (⚪) | in vivo; **la misma** pipeta y **el mismo** baño; ≈ 22 °C | `datos/3b/preparaciones.md` |
| Enzima | no consta | **contradicción**: colagenasa local según el artículo; ninguna según Dacks | 🟢 / 🟢 |

### 6.2 Mi lectura (mi juicio)
- **Lo más probable es que las dos líneas marquen el mismo tipo, la lLN2F_b.** Coinciden el número (≈ 2 por hemisferio), la morfología de árbol que llena el lóbulo y la ausencia en VL1. Además, los dos grupos lo comprobaron contra un conectoma.
- **Pero no está demostrado**, y hay tres riesgos concretos:
  1. **Tipo vecino.** Barth-Maron distingue LN2F_a de LN2F_b (Fig. 2, panel de tipos). Una línea podría marcar, en parte o en algunas moscas, la de al lado. La diferencia en DL4 (Salman la excluye; Barth-Maron no la menciona) puede ser de resolución o de tipo: **no se puede decidir con los textos**.
  2. **Fondo genético y sexo** (Dacks). Pueden cambiar la expresión de canales sin cambiar el tipo: sería la misma célula con otra membrana.
  3. **Estado de la preparación**: sostén de −60 pA, escalones de 0,5 s y quizá colagenasa en el soma (§0 y `preparaciones.md`).
- **Consecuencia para H1 y para los pliegues de 0.4:** hasta ahora H1 decía «la misma membrana con otro registro». Ahora hay que leerla como «**el mismo tipo** con otro registro». Si los pliegues 3C ↔ Salman fallan, el fallo no distingue entre «otra preparación», «otra membrana del mismo tipo» y «otro tipo». Propongo que cualquier conclusión negativa que use a la vez la 3C y Salman lleve esta condición escrita: «**suponiendo que VT043679 y R78F09 marcan el mismo tipo celular**» (MISION §4.12). Y lo contrario: que un modelo una las dos **refuerza** que son el mismo tipo, pero no lo prueba.

### 6.3 Qué se puede comprobar con lo que ya tenemos (sin tocar datos de comprobación)
1. **Morfología en el conectoma (barato, cero corridas).** Contar los glomérulos que inervan las 4 Full de FlyWire que usa la red, por número de sinapsis, y ver si faltan VL1 **y** DL4 (lo que describe Salman) o solo VL1 (lo que describe Barth-Maron). Si en FlyWire las lLN2F_b no inervan DL4, las dos descripciones encajan con el mismo tipo. Si sí lo inervan, apunta a que VT043679 marca otra cosa o a un problema de resolución. **Lo puede hacer el técnico o el documentalista con la copia de la red.** Lo propongo como tarea.
2. **Número de células por hemisferio**: ya coincide (≈ 2 y 2). 🟢
3. **La forma de la carga pasiva** (datos de ajuste J1 y J2, ya públicos en los planes): si sale igual en los dos conjuntos, es coherente con el mismo tipo. Es un apoyo **débil**: muchas LN podrían compartirla.
4. **Respuesta al olor como huella del tipo.** Lo más distintivo de la Full que tenemos es lo transitoria que es su respuesta al olor (S6F: cociente estacionario/pico ≈ 0–0,05, frente a ≈ 0–0,7 en LN al azar; Barth-Maron, suplemento). Los registros continuos de Salman se llaman `Opto_odor_stim_new` y tienen dos canales de entrada (IN 4, IN 5) que podrían marcar la válvula del olor o el LED. **No los he mirado.** Si contienen olor, la forma de esa respuesta sería la mejor prueba de identidad disponible. **Pero es un dato nuevo**: el matemático debe decidir **antes** de que nadie lo mire si es de ajuste, de comprobación o solo de identidad (MISION §4.3). Lo propongo; no lo ejecuto.
5. **Lo que no se puede comprobar con nuestros datos** (va a `datos-que-faltan.md`): la coexpresión de las dos líneas (R78F09 ∩ VT043679) en la misma mosca; la tinción con biocitina de las células registradas por Salman; el sexo y la edad; si se usó colagenasa.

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
- Salman F., Jonaitis J. et al., Dacks A.M. 2026, J Neurophysiol (doi 10.1152/jn.00571.2025), Métodos, Tabla 1, Fig. 2–4; texto de PMC en `~/proyectos/mosca-lecturas/fable_ln/Salman_2026.txt`.
- Dacks A.M., comunicación personal, 04/12/2026 (`datos/3b/comunicacion-dacks-2026-12-04.md`).
