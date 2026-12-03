# Mecanismos que la Full puede tener según la biología (Fase 0.7, adelanto) — biólogo, 04/12/2026

*Lista **neutral**, la misma para los modeladores A, B y C. No recomienda ninguna familia ni dice qué ha elegido nadie. Cada pieza lleva su fuente (artículo, figura o línea) y su **grado de certeza para la Full**. Todo sale de artículos originales de `~/proyectos/mosca-lecturas/`; nada de misiones anteriores.*

**Grados de certeza (para la Full, no para «una neurona de mosca»):**
- **A** — medido en la Full.
- **B** — medido en LN de la mosca (no en la Full) o deducible sin duda de un dato de la Full.
- **C** — medido en otras neuronas de la mosca o en LN de otro insecto: existe en el animal; en la Full, sin dato.
- **D** — plausible, sin fuente en la biblioteca: se marca «mi juicio».

Siglas: LN = neurona local; PN = neurona de proyección; ORN = neurona receptora olfativa; SIZ = zona donde nace el disparo; R = resistencia de entrada; V½ = voltaje de media activación o inactivación; LJP = potencial de unión líquida; GABA = el transmisor inhibidor de las LN.

---

## 1. Lo que sabemos de la Full misma (grado A)

| # | Hecho | Fuente | Certeza |
|---|---|---|---|
| F1 | La Full (LN2F_b) es una LN «Broad» de árbol muy denso que llena todo el lóbulo salvo el glomérulo VL1. ≈ 2 por hemisferio (R78F09-Gal4 marca 2,29 ± 0,19). | Barth-Maron 2023, texto líneas 130–134 y leyenda Fig. 2B | A 🟢 |
| F2 | Las LN no tienen axón: entradas y salidas están mezcladas por todo el árbol. | Barth-Maron 2023, líneas 140–141 | B (general de LN) 🟢 |
| F3 | La mayoría de sus entradas son de ORN y PN (excitadoras). | Barth-Maron 2023, Fig. 2C y S1 | A 🟢 (conectoma) |
| F4 | **Dispara potenciales de acción**: con olor llega a decenas de Hz (Fig. S6E, Δ tasa, n = 6). | Barth-Maron 2023, suplemento Fig. S6E | A 🟢 |
| F5 | Su respuesta al olor es **muy transitoria**: cociente estacionario/pico ≈ 0–0,05, más bajo que en LN al azar (≈ 0–0,7). **No se sabe** si es de la célula o de la red (las sinapsis ORN→LN se deprimen con fuerza: Nagel y Wilson 2016, Discusión). | Barth-Maron 2023, Fig. S6F (🟡 leído de figura) | A el hecho; D el mecanismo |
| F6 | Se despolariza más cuanto más concentrado es el olor (Δ voltaje sin disparos, filtro de mediana de 40 ms). | Barth-Maron 2023, Fig. 2D | A 🟢 |
| F7 | Señal de calcio **global**: una entrada focal (farnesol, solo glomérulo DC3) da calcio por todo el árbol; la Full está **mucho menos compartimentada** que las Patchy. | Barth-Maron 2023, Fig. 3D–G; texto líneas 848–851 | A 🟢 |
| F8 | Con disparos en el soma de ≈ 55–60 mV de altura y espontáneos en reposo libre (una célula de Salman, captura de pantalla). | `descargas/salman-abf/extraido/ABAF/N5/Capture.PNG` | A 🟡 (una célula, captura) |

**Lo que NO está medido en la Full:** ningún canal concreto, ni dónde está el sodio, ni su R con un sello conocido, ni su LJP en Salman.

---

## 2. Sodio

| # | Mecanismo | Qué es en la célula | Fuente | Certeza para la Full |
|---|---|---|---|---|
| Na1 | **Canal de sodio dependiente de voltaje (gen *para*)**: el que hace el disparo | Es el único canal de sodio de disparo de la mosca; la Full dispara (F4) | O'Dowd y Aldrich 1988 (neuronas de embrión en cultivo, sensibles a TTX); Wang 2013 | **B**: que lo tiene, sin duda (dispara); su cinética, **C** |
| Na2 | **Curvas del sodio** (activación, inactivación rápida y lenta) | — | Wang 2013, Tabla 1 (ovocito de rana): activación V½ −25 a −41 mV; inactivación rápida −34 a −52 mV; lenta −44 a −60 mV, según variante y subunidad | **C**, ⚪ de origen 🟢 |
| Na3 | **La variante importa mucho:** *para* tiene muchas variantes de corte y empalme y edición de ARN, con propiedades distintas | — | Wang 2013, Introducción y Discusión | **C** |
| Na4 | **Subunidades auxiliares TipE y TEH1:** TEH1 desplaza activación e inactivación 9–16 mV hacia voltajes más negativos, acelera la entrada en inactivación y frena la salida | Proteínas de membrana que acompañan al canal; TEH1 se expresa solo en el sistema nervioso central | Wang 2013, Tabla 1, Fig. 5–6, Discusión | **C** (no se sabe si la Full tiene TEH1) |
| Na5 | **Inactivación lenta** (segundos) | Estado estable del canal tras despolarización larga; regula la adaptación | Wang 2013, Fig. 6 y Tabla 2 (entra con prepulsos de hasta 25–60 s; recuperación seguida 0–30 s) | **C** |
| Na6 | **El sodio de disparo puede faltar en algunas LN**: las LN «patchy» sin disparo apenas tienen corriente de sodio, por regulación de la traducción de *para* | Es decir: la cantidad de sodio se regula **por tipo de LN** | Schenk y Gaudry 2022 (eNeuro), Abstract | **B** (en otra LN; para la Full, que dispara, dice que su cantidad es propia de su tipo) |
| Na7 | **Sodio de fuga** (no sensible a TTX; candidato: el homólogo de NALCN) que sube el reposo | Canal abierto en reposo | Gouwens y Wilson 2009 (PN, in vivo) | **C** |

**Dónde está el sodio (SIZ):**

| # | Hecho | Fuente | Certeza |
|---|---|---|---|
| Z1 | En las PN el disparo nace **lejos del soma**: en el soma solo se ven 5–15 mV. | Gouwens y Wilson 2009 | C (PN, no LN) 🟢 |
| Z2 | En LN, los disparos llegan al soma **grandes**: ≈ 40 mV (Wilson y Laurent 2005, GH298), 46–62 mV (Seki 2010, Tabla 1), ≈ 55–60 mV en una Full de Salman (F8). Compatible con una SIZ cercana al soma o muy bien acoplada a él. **No lo demuestra**: un árbol grueso con poco filtrado también lo daría. | ídem | **B** el hecho; **D** la interpretación (mi juicio) |
| Z3 | Las LN no tienen axón (F2): no hay un «segmento inicial del axón» clásico donde poner la SIZ. | Barth-Maron 2023 | B 🟢 |
| Z4 | La Full integra de forma global (F7): una entrada en cualquier rama llega a todo el árbol. | Barth-Maron 2023, Fig. 3D–G | A 🟢 (calcio, no voltaje) |

---

## 3. Potasio

| # | Mecanismo | Qué hace | Fuente (preparación) | Certeza |
|---|---|---|---|---|
| K1 | **Shaker** (Kv1): potasio transitorio de tipo A, rápido | Retrasa el primer disparo, frena la frecuencia | Peng y Wu 2007 (neuronas gigantes de embrión en cultivo); Ryglewski y Duch 2009 (motoneurona MN5, in situ: bloqueado por α-dendrotoxina) | **C** |
| K2 | **Shal** (Kv4): potasio de tipo A del soma y las dendritas | En células de Kenyon controla cuánto suman las entradas en el tiempo y la **latencia del primer disparo** | Ryglewski y Duch 2009 (bloqueado por fitrotoxina-2); Groschner et al. 2018 (células de Kenyon αβc, in vivo) | **C** |
| K3 | **Shab** (Kv2): rectificador retardado, sostenido | Repolariza; su falta cambia el patrón de disparo | Peng y Wu 2007 (bloqueo con quinidina) | **C** |
| K4 | Shaw (Kv3) | Sostenido | Peng y Wu 2007 (nombrado como el resto de IK) | **C** (débil) |
| K5 | **Potasio activado por calcio** (BK = *slowpoke*/dSlo; SK = dSK) | Freno que depende de la actividad | Ryglewski y Duch 2009: MN5 tiene un transitorio y un sostenido activados por calcio; Li et al. 2019: BK y SK en fotorreceptores y su circuito | **C** |

Nota de mi juicio (D): en la biblioteca no hay **ninguna** medida de canales de potasio en LN del lóbulo antenal de la mosca. Todo lo de esta tabla es «existe en la mosca».

---

## 4. Calcio

| # | Mecanismo | Qué hace | Fuente | Certeza |
|---|---|---|---|---|
| Ca1 | **Canales de calcio en los sitios de liberación** (Cacophony, Cav2) | Liberan GABA; la Full es inhibidora y libera transmisor en todo el árbol (F2) | Ghelani et al. 2023 (unión neuromuscular); que existan en la Full se deduce de que libera transmisor | **B** (por función) |
| Ca2 | **Calcio de tipo T** (Cav3, gen α1T): transitorio, se inactiva al despolarizar y se recupera al hiperpolarizar | Regula el disparo repetido y las ráfagas espontáneas de las PN; candidato a rebote | Iniguez et al. 2013 (PN, cerebro aislado, temperatura ambiente; ARN de interferencia) | **C** |
| Ca3 | **Calcio sostenido** (no T) | Componente que no se inactiva | Iniguez et al. 2013 (PN) | **C** |
| Ca4 | Corrientes de calcio **propias de cada tipo de LN** | En la cucaracha, los subtipos de LN difieren en sus corrientes de calcio | Husch et al. 2009 (*Periplaneta*) | **C** (otro insecto) |
| Ca5 | La Full tiene **calcio que entra con el olor por todo el árbol** | — | Barth-Maron 2023, Fig. 2E y 3D (GCaMP7f) | **A** que entra calcio; **D** por qué canal |

---

## 5. Frenos lentos (de segundos) distintos de los canales

| # | Mecanismo | Qué es | Fuente | Certeza |
|---|---|---|---|---|
| S1 | **Bomba de sodio-potasio** electrógena | Tras una ráfaga de disparos entra sodio; la bomba, al sacarlo, crea una hiperpolarización que dura **segundos**; bloqueada por ouabaína; no es un canal | Pulver y Griffith 2010 (motoneuronas de larva) | **C** |
| S2 | Inactivación lenta del sodio | ver Na5 | Wang 2013 | **C** |
| S3 | Potasio activado por calcio | ver K5 | Ryglewski y Duch 2009 | **C** |

Nota: Pulver y Griffith 2010 recuerdan que el calcio dentro de la célula suele bajar en ≈ 0,5 s tras los disparos, lo que hace difícil justificar con calcio un freno de más de 1 s (su texto, Introducción). 🟢

---

## 6. Rebote y voltaje de reposo

| # | Hecho | Fuente | Certeza |
|---|---|---|---|
| R1 | **Todas** las LN probadas tienen rebote tras hiperpolarizar (8/8; −20 pA, 10 s) y crece con la duración. Canal no identificado. | Nagel y Wilson 2016, Fig. 7 | **B** |
| R2 | Las LN que rebotan y hacen ráfagas reposan más hiperpolarizadas; sus autores lo atribuyen a la desinactivación de canales de sodio y de calcio. | Nagel y Wilson 2016, Fig. 8D–E y su Discusión | **B** el hecho; **D** el canal |
| R3 | Corriente activada por hiperpolarización (Ih): **sin fuente** en LN de mosca en la biblioteca. | — | **D** (mi juicio: posible, no documentada) |

---

## 7. Uniones eléctricas

| # | Hecho | Fuente | Certeza |
|---|---|---|---|
| G1 | LN **excitadoras** (krasavietz) unidas a PN por uniones eléctricas (gen *shakB*); desaparecen con el mutante *shakB²*. | Yaksi y Wilson 2010; Huang et al. 2010 | **C** para la Full (que es inhibidora) |
| G2 | Entre LN excitadoras e inhibidoras, las conexiones recíprocas son **raras**. | Huang et al. 2010, Resumen | **C** |
| G3 | Uniones de ShakB pueden ser **rectificadoras** (pasan corriente mejor en un sentido). | Phelan et al. 2008 (fibra gigante) | **C** |
| G4 | **No hay dato** de uniones eléctricas en la Full. | — | **D** |

---

## 8. Artefactos de la preparación que todo modelo debe poder representar

No son de la célula, pero están en los datos (MISION §5.1: el contrato ya incluye «la conductancia del registro»).

| # | Artefacto | Fuente | Certeza |
|---|---|---|---|
| P1 | **Conductancia del sello**: en neuronas de mosca la R de entrada se acerca a la del sello (sello 10,1 ± 1,6 GΩ; PN ≈ 0,6 GΩ). En célula entera **despolariza varios mV** respecto al reposo real; el error crece con la R. | Gouwens y Wilson 2009, Fig. 7 | **B** (las LN tienen R aún mayor, 1–4 GΩ: Wilson y Laurent 2005) |
| P2 | **Corriente de sostén**: Nagel y Wilson 2016 la ajustan para compensar el sello; Salman usa −60 pA en todos los escalones; Seki 2010 lleva la célula a ≈ −50 mV; Barth-Maron no la declara. | ver `datos/3b/preparaciones.md` | 🟢 |
| P3 | **LJP**: −13 mV corregido en Barth-Maron (medido por Gouwens y Wilson 2009 con la misma pipeta); desconocido en Salman; no declarado en Seki ni en Nagel. | ídem | 🟢 |
| P4 | **Cerebro aislado frente a in vivo**: sin entrada de los receptores, el reposo y el ruido sináptico cambian (Gouwens y Wilson 2009 estiman ≈ −55 a −60 mV con entrada y ≈ −65 mV sin ella, en PN, tras corregir el sello). | Gouwens y Wilson 2009 | **C** |
| P5 | **Temperatura**: casi ninguna fuente la da; las de canales se hicieron a temperatura ambiente (O'Dowd 1988) o no la dicen (Wang 2013). | ver preparaciones | — |

---

## 9. Lo que esta lista NO dice

- No dice qué combinación tiene la Full: con los datos publicados, **ningún canal está medido en la Full**.
- No ordena las piezas por importancia: eso es trabajo de cada modelador con sus datos de ajuste.
- Cualquier pieza de un modelo que no esté aquí puede entrar igual si trae su fuente: el biólogo la revisa al firmar.

## Fuentes
Barth-Maron A. et al. 2023, Curr Biol 33:5109 (y suplemento, p. 7) · Ghelani T. et al. 2023, Sci Adv · Gouwens N.W., Wilson R.I. 2009, J Neurosci 29:6239 · Groschner L.N. et al. 2018, Cell · Huang J. et al. 2010, Neuron (doi 10.1016/j.neuron.2010.08.025) · Husch A. et al. 2009, J Neurophysiol · Iniguez J. et al. 2013, J Neurophysiol 110:1490 · Li X. et al. 2019, J Neurosci · Nagel K.I., Wilson R.I. 2016, J Neurosci 36:4325 · O'Dowd D.K., Aldrich R.W. 1988, J Neurosci 8:3633 · Peng I-F., Wu C-F. 2007, J Neurophysiol 97:780 · Phelan P. et al. 2008, Curr Biol · Pulver S.R., Griffith L.C. 2010, Nat Neurosci 13:53 · Ryglewski S., Duch C. 2009, J Neurophysiol 102:3673 · Schenk J.E., Gaudry Q. 2022, eNeuro (doi 10.1523/ENEURO.0109-22.2022) · Seki Y. et al. 2010, J Neurophysiol 104:1007 · Wang L. et al. 2013, PLoS One 8:e67551 · Wilson R.I., Laurent G. 2005, J Neurosci 25:9069 · Yaksi E., Wilson R.I. 2010, Neuron (doi 10.1016/j.neuron.2010.08.041).
