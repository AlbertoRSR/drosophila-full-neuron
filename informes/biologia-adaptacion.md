# La parte LENTA de la adaptación de la Full: qué mecanismo biológico la produce (biólogo)

*22/11/2026. Encargo 1 del director (PLAN §12.24–12.26). Marcas: 🟢 medido o escrito en un artículo · 🟡 leído de una figura · ⚪ razonamiento mío o «conocimiento general de fisiología». No ajusto ningún número ni toco el motor. No he abierto nada sellado (X1–X5, R1, `examen-*.md`). Las lecturas de la 3C que cito son las ya publicadas en `figuras/bm3C.md` y `PLAN.md`; las uso para RAZONAR qué mecanismos son posibles, no para fijar valores: toda predicción numérica que salga de aquí debe registrarse en `banco/examen/reglas/` antes de mirar.*

**Siglas.** LN = interneurona local del lóbulo antenal. Full = lLN2F_b (7178). SIZ = zona donde nace el disparo. Na/K = bomba de sodio-potasio (ATPasa). SK = potasio activado por calcio de conductancia pequeña (en mosca, dSK). BK = el de conductancia grande (dSlo). KNa = potasio activado por sodio (Slack/Slo2; en mosca, dSlo2). Ih = corriente catiónica que se abre al hiperpolarizar (HCN). KCNQ = potasio lento de voltaje (corriente M; la pieza B del motor). NaP = sodio persistente. AHP = hiperpolarización tras disparos. sAHP = AHP lenta (segundos). SFA = adaptación de la frecuencia de disparo.

---

## 0. Respuesta corta

1. **Mi candidato principal para la parte lenta es la inactivación LENTA (y la «intermedia») del propio canal de sodio Para, acumulada por el uso, con un suelo de sodio que no se inactiva (NaP).** Es el único mecanismo que explica a la vez cinco cosas que ya están medidas: (a) el soma NO se hiperpolariza tras los disparos (D5 −0,69 mV) ni deriva durante la meseta (−0,05 ± 0,15 mV/s); (b) la célula de la 3C llega a −17,6 mV a 1,43 s sin disparar (el umbral está alto, no el voltaje bajo); (c) en Seki los disparos de la ráfaga se encogen (acomodación de amplitud 81 % 🟢) y luego salen «espiguillas» (disparos fallidos); (d) todas las LN dan rebote tras hiperpolarizar y crece con la duración de la hiperpolarización (Nagel y Wilson 2016 🟢); (e) la adaptación lenta de Seki es fuerte justo encima del umbral y casi desaparece 10 mV más arriba (≈ 0 Hz a −25 y 7,5 Hz a −15, sin corregir), que es lo que da un umbral que sube hasta un TECHO fijado por el NaP. El sodio de mosca TIENE ese estado medido: tras inactivación lenta se recupera con 0,23 s (81 %) y 5,1 s (19 %) 🟢 (Wang 2013, ovocito). Lo que falta es su velocidad de ENTRADA a −30/−20 mV y durante el pico del disparo.
2. **Segundo candidato, complementario y no suficiente solo: la bomba Na/K.** Es lo único lento MEDIDO en neuronas de mosca (Pulver y Griffith 2010 🟢). Pero en la 3C cualquier corriente de salida lo bastante grande para callar la célula ≈ 1 s se vería como hiperpolarización del soma, y no se ve (D5, deriva nula). Su sitio natural es el **después**: el poso hiperpolarizado tras el olor (S2A, −4/−5 mV 🟡) y la bajada lenta tras el escalón (D15: −46,1 → −47,4 mV 🟡). Ojo: la bomba no la mueven solo los disparos; la mueve TODO el sodio que entra (NaP en la meseta, receptores de acetilcolina con olor).
3. **Descarto como parte lenta de la 3C:** Ih (cerrada a −45), KCNQ/M (daría deriva de la meseta y no la hay), calcio T (en mosca es un freno indirecto, Iniguez 2013, y no es lento por sí mismo). **Dejo muy abajo:** SK lento (en LN de cucaracha no hay SK y el BK no hace la adaptación 🟢; el calcio de la Full con olor vuelve casi a la base en ≈ 1 s 🟡) y KNa (dSlo2 parece solo de neuronas colinérgicas y glutamatérgicas 🟡; la Full es de GABA).
4. **Una advertencia de biólogo sobre la parte RÁPIDA.** La pieza A (potasio activado por calcio, 2–3 nS, τ del calcio 150 ms) cubre bien el número, pero su identidad biológica es débil: en las únicas LN de insecto medidas el potasio activado por calcio es BK, rápido (2–3 ms) y **bloquearlo no quita la adaptación** 🟢 (Schleicher 2014, cucaracha). La recuperación de 0,23 s del sodio es una alternativa con la misma escala de tiempo. Lo dejo escrito como riesgo, no como propuesta de cambio.

---

## 1. Lo que la biología tiene que explicar (lo ya medido, sin números nuevos)

| Observación | Dónde | Qué dice de la parte lenta ⚪ |
|---|---|---|
| Ráfaga ≈ 10 en 0,3 s, luego espiguillas y un disparo suelto a 1,2 s (+50 pA) | Seki Fig. 2D1 🟡 | El sodio deja de dar disparos completos: espiguilla = disparo que nace pero no invade bien el soma, o que nace con poco sodio. |
| 6.º disparo 19 % más pequeño que el 1.º (a 10 mV sobre el umbral) | Seki Tabla 1 🟢 | Firma clásica de sodio que se va quedando sin disponible. Un potasio no encoge el pico. |
| Tardía ≈ 0 Hz a −25, 2,5 a −20, 7,5 a −15 (sin corregir), frente a 10,5 · 20 · 31,9 al principio | Seki Fig. 2D4 🟡 (gastada para calibrar; aquí solo se mira la forma) | La adaptación lenta es casi total cerca del umbral y relativamente menor arriba. Encaja con un umbral que sube hasta un techo (Na con suelo NaP) o con una corriente restadora pequeña. NO encaja con un mecanismo que crezca sin techo con el voltaje. |
| Soma sin hiperpolarización tras cada disparo: −0,69 mV | D5 🟡 | Con R efectiva ≈ 435 MΩ, −0,69 mV son ≈ 1,6 pA. Una conductancia de potasio sostenida tras el disparo cabe en ≈ 0,02 nS (fuerza de empuje ≈ 74 mV con EK −97,9). Muy poco para callar la célula por corriente. |
| Meseta sin deriva: −0,05 ± 0,15 mV/s | `figuras/deriva_extra.json` 🟡 | Ninguna corriente de salida crece de forma apreciable durante los 6 s (< ≈ 1 mV en total). |
| −17,6 mV a 1,43 s SIN disparo (6 mV sobre la meseta) | D11 🟡 | En ese momento el umbral efectivo está por encima de −17,6. Lo que lo sube no es un voltaje bajo, es la falta de sodio (o un umbral que sigue a las subidas lentas, ver §3). |
| Disparos tardíos sin subida previa del soma | D12 🟡 | Los disparan sucesos rápidos (o nacen lejos), no rampas lentas. |
| Los picos NO se encogen en la 3C (27,5–30,7 mV) | `bm3C.md` 🟡 | En contra de un sodio agotado *en el soma*; pero el soma no tiene sodio (Ravenscroft 2020 🟢) y lo que se ve es la cola de un disparo lejano, recortada por la pluma. Pesa poco. |
| Tras el escalón: −46,1 (0,05–0,4 s), loma de −35,7 a 0,43 s, −45,9 (0,8–1,8 s), «después» −47,4 | D15 🟡 | Un poso que **crece** en segundos tras quitar la corriente es la firma de la bomba o de una sAHP. La loma a 0,43 s parece un rebote: recuperación de algo inactivado durante la meseta, en una escala de ≈ 0,2–0,4 s. (Un solo trazo; puede ser un suceso sináptico.) |
| Con olor: ráfaga ≈ 20 y silencio con el voltaje ALTO; al quitarlo, 4–5 mV por debajo del reposo | Fig. 3B, S2A 🟡 | Silencio con voltaje alto = umbral alto (sodio). Poso tras el olor = bomba o sAHP (o GABA_B de la red: in vivo no se puede separar). |
| Calcio de la Full con olor: pico 1,6 ΔF/F a 0,15 s, ≈ 0,15 a 1,1 s con el olor todavía puesto | S2B 🟡 (n = 1) | El calcio sigue a los disparos y no se acumula durante segundos. Un potasio activado por calcio no puede dar por sí solo una adaptación que dure más que el propio calcio. |

---

## 2. Los mecanismos, uno a uno

### 2.1 Inactivación lenta / intermedia del sodio (Para), acumulada por el uso — **PRINCIPAL** ⚪ con base 🟢

**Base.**
- Mosca, ovocito (Wang 2013 🟢): s∞ V½ −44,5, k 5,6; entrada τ 3,58 s **medida solo a −10 mV**; recuperación en dos tiempos, **0,23 s (81 %) y 5,1 s (19 %)**. TEH1 mueve la curva 13–16 mV hacia negativo.
- Cucaracha, neurona DUM (Lapied 2001 🟢): lenta V½ −70, k 10,5 (con el aviso del investigador: 2 ms de separación contaminan con la rápida).
- Neuronas de mosca en cultivo «de un solo disparo» al inicio de escalones de 5 s (Hodges 2002 🟢): la célula necesita repolarizar para volver a disparar.
- LN del lóbulo antenal con menos sodio «se apagan antes del final del escalón» (Schutte 2014 🟢); NaP medido en LN de GABA (Sun 2012 🟢).
- Mamífero, la prueba directa de que este mecanismo hace SFA lenta: **Fleidervish, Friedman y Gutnick 1996** (J Physiol 493:83 🟢): adaptación lenta y acumulativa con pulsos de 1 s, **sin cambio de la conductancia de reposo y sin calcio**; entrada de la inactivación lenta τ 0,86–2,33 s; su modelo de un compartimento reproduce la adaptación. **Mickus, Jung y Spruston 1999** (Biophys J 76:846 🟢): inactivación acumulativa que depende de la FRECUENCIA y del voltaje. **Colbert y otros 1997** (J Neurosci 17:6512) y **Jung y otros 1997** (J Neurosci 17:6639) 🟢: los disparos se encogen en las dendritas durante los trenes por recuperación lenta del sodio. Revisión: Vilin y Ruben 2001 (Cell Biochem Biophys 35:171), conocimiento general.

**Por qué encaja con la Full y Seki ⚪.**
- No da corriente: el soma no se hiperpolariza ni deriva (D5, deriva nula). ✔
- Sube el umbral: permite −17,6 mV sin disparo (D11). ✔
- Encoge el disparo y produce espiguillas (Seki). ✔
- Con un suelo NaP (10–20 % en neuronas de mosca 🟢, Lin 2009) el umbral tiene TECHO (≈ k_a·ln(1/p) ≈ 9–13 mV sobre la base con k_a 5,5): justo encima del umbral la célula se calla; 10 mV más arriba vuelve a disparar. Es la forma de la tardía de Seki y el «could be forced to fire throughout the current pulse at 10 mV above threshold» 🟢. ✔
- La recuperación de 0,23 s explica pausas de ≈ 0,5–1,5 s con disparos sueltos que vuelven cuando una fluctuación coincide con sodio parcialmente recuperado. ✔
- El rebote de todas las LN (Nagel y Wilson 2016) y la loma a 0,43 s tras el escalón (D15) son la otra cara: al bajar el voltaje, el sodio se recupera y la célula queda «cargada». ✔ (débil)

**Lo que el motor tiene hoy y lo que la biología dice distinto (para el director; no lo cambio).** La pieza C entra con 3,58 s a CUALQUIER voltaje y no depende de los disparos. Biológicamente, la entrada en la inactivación lenta depende mucho del voltaje: es más lenta a −45/−25 que a −10, y más rápida durante el pico del disparo (+20/+40 mV). Por tanto, la biología predice:
- a −23,6 mV, **menos** entrada por tiempo que la que pone hoy C (por eso C apaga los tardíos: PLAN §2 H5, prueba 32);
- **un componente por disparo** (uso) que hoy no existe. El cálculo del investigador (2 ms / 3,58 s ≈ 0,06 % por disparo) usa la τ de −10 mV; a +30 mV la entrada puede ser varias veces más rápida (Mickus 1999: depende de la frecuencia) ⚪. Sin medida en mosca, no hay número.
- El estado de 0,23 s es en realidad un estado **intermedio** (en mamífero se llama inactivación intermedia o acumulativa; conocimiento general): entra con decenas a cientos de ms de despolarización fuerte. Es candidato a la parte RÁPIDA de la adaptación tanto como a la lenta.

**Qué predice (escrito antes de cualquier prueba).**
1. Disparos tardíos sueltos: al azar (tipo Poisson), cada uno precedido por un suceso RÁPIDO (no una rampa) y, si se mira 100–500 ms antes, con más frecuencia por una pequeña BAJADA del voltaje (ventana de recuperación). La rampa lenta no dispara porque la inactivación rápida (τ 7 ms) la sigue.
2. −17,6 sin disparo: lo permite, y predice que esas subidas máximas caen preferentemente poco después de grupos de disparos (1,43 s está a 0,43 s del grupo 0,59–1,00 s ✔ cualitativo).
3. Segundo escalón tras una pausa: la respuesta se recupera con 0,23 s y 5,1 s; con pausas < 2 s el segundo escalón da menos disparos y el primero más tarde; un pre-pulso HIPERPOLARIZANTE de 0,5–1 s antes del escalón da MÁS disparos y antes (rebote).
4. Con más corriente: primero menos adaptación relativa (techo del NaP); nunca bloqueo total mientras haya NaP.
5. En fijación de voltaje: la corriente de sodio cae con trenes de pulsos y se recupera en 0,2 y ≈ 5 s, sin cambio de la conductancia de reposo.
6. Temperatura: la inactivación lenta es muy sensible (Q10 alto, conocimiento general); Seki y Barth-Maron no declaran temperatura.

**Lo que la tumbaría.** Que la adaptación lenta vaya con aumento de conductancia o hiperpolarización clara del soma; que no cambie con un pre-pulso hiperpolarizante; que desaparezca sin calcio.

### 2.2 Bomba Na/K electrogénica — **SECUNDARIO, complementario** 🟢 en mosca

**Base.** Pulver y Griffith 2010 (motoneurona de larva 🟢): ≈ 0,07–0,08 mV por disparo, ≈ 20 mV tras 5 s a 100 pA, 15–20 s de vuelta; proporcional al número de disparos; sin cambio de R; ouabaína la quita. Mamífero: Gulledge y otros 2013 (J Neurosci 33:13025 🟢): la sAHP de piramidales tras trenes cortos es sobre todo bomba, no potasio (a 35 °C; a 23 °C aparece un componente de potasio activado por calcio; King 2015 lo discute).

**Por qué no basta en la 3C ⚪.** Es una corriente de salida: para callar ≈ 1 s una célula que está en el filo del umbral con ruido de 1,7 mV de sd haría falta bajar la meseta ≥ 1–2 mV, y eso no se ve (D5 −0,69 tras cada disparo; deriva nula). Y no explica −17,6 sin disparo: la bomba no sube el umbral.

**Por qué sí importa ⚪.**
- **La carga de sodio no es solo de disparos.** En la meseta entra sodio por el NaP durante 6 s; con olor entra mucho por los receptores de acetilcolina (52 % de las entradas de la Full son colinérgicas, `geometria-7178.md`). En ramas finas (radio 0,2–0,3 µm; ≈ 28 mm de cable) la relación superficie/volumen es enorme y el sodio interno sube deprisa (conocimiento general). La escala «mV por disparo» de la motoneurona no se traslada.
- Su firma está en el DESPUÉS: el poso tras el olor (−4/−5 mV, S2A) y la bajada que crece tras el escalón (D15: −46,1 → −47,4). Es comprobación, no calibración: si se programa, D15 y el poso de S2A predicen, no ajustan.

**Qué predice.** Disparos tardíos: cada vez más espaciados según se acumula el sodio (intervalos 0,80 · 1,34 · 1,76 s en la 3C, cualitativamente ✔, pero también lo da el ruido); poso tras el escalón proporcional a (disparos + tiempo despolarizado); sin cambio de R durante el poso; no se invierte cerca de EK; quitarlo (ouabaína) haría disparar más en pulsos repetidos.

**Lo que la tumbaría.** Poso que cambia la R de entrada o se invierte cerca de EK (sería un canal).

### 2.3 Potasio activado por calcio lento (SK/dSK, sAHP) — **BAJO**

- Base en mosca: dSK da una corriente lenta en fotorreceptores (Abou Tayoun 2011 🟢, sin cinética). En LN de cucaracha **no hay SK** (apamina sin efecto) y el BK es rápido y **no** hace la adaptación 🟢 (Schleicher 2014).
- En contra ⚪: haría AHP visible y bajada de R tras los grupos (D5 pequeña); el calcio de la Full no se acumula en segundos (S2B); a temperatura de laboratorio una parte de la sAHP de mamífero sí es de calcio (Gulledge 2013), pero en mosca no hay nada medido.
- Predice: AHP tras cada grupo con aumento de conductancia, que se invierte cerca de EK (−98 en la 3C) y desaparece con cadmio o sin calcio.
- Veredicto: plausible como parte RÁPIDA (es lo que representa A), poco plausible como parte lenta.

### 2.4 Potasio activado por sodio (KNa, dSlo2) — **BAJO**

- dSlo2 se expresaría en neuronas colinérgicas y motoneuronas de glutamato 🟡 (resumen de búsqueda del investigador). La Full es de GABA.
- Si estuviera, uniría lo mejor de la bomba (integra el sodio) con conductancia; predice lo mismo que la bomba más una bajada de R.
- Comprobación barata: expresión de *Slo2* en los grupos de LN de GABA de los atlas de transcriptoma (ver §4). Si no se expresa, se descarta.

### 2.5 KCNQ / corriente M (pieza B) — **DESCARTADO como parte lenta de la 3C**

- Es de voltaje, no de uso; con τ de ≈ 1–2 s abriría durante el escalón y haría bajar la meseta (deriva). La meseta no deriva (−0,05 ± 0,15 mV/s). El propio banco vio que B 0,125 nS ya cambia ΔV +0,13 mV. Si existe, es pequeña.

### 2.6 Ih (HCN) — **DESCARTADO para la 3C**

- Se abre por debajo de ≈ −70/−80 mV (conocimiento general); en una célula sostenida en −45 y subida a −24 está cerrada. Podría intervenir en el rebote y en el poso tras el olor (reposo −60), no en la adaptación durante el escalón.

### 2.7 Calcio de tipo T — **DESCARTADO como mecanismo lento**

- En PN de mosca quitarlo hace disparar MÁS (Iniguez 2013 🟢): actúa como freno, probablemente a través de potasio activado por calcio. Su inactivación es de decenas a cientos de ms. Puede contribuir al rebote (loma de D15), no a los segundos.

### 2.8 Mecanismos de la red (GABA_B, autapsis, otras LN) — **NO para Seki; posible in vivo**

- Seki es cerebro aislado sin antenas y también adapta en dos tiempos: lo intrínseco existe. In vivo podrían sumarse inhibición lenta de otras LN (Nagel y Wilson 2016: «facilitating inhibition», lenta 🟢) y las 412 autapsis de FlyWire (el investigador quitó solo las 10 del soma como falsos positivos; el resto es dudoso ⚪). Con un escalón inyectado en una sola Full la red casi no se recluta. Lo dejo fuera.

---

## 3. Los dos detalles que pidió el director

**Disparos tardíos sueltos tras una pausa.**

| Mecanismo | Predicción ⚪ |
|---|---|
| Sodio lento/intermedio + NaP | Sí: al azar, cada uno disparado por un suceso rápido cuando el sodio se ha recuperado algo; más probables tras una bajada del voltaje; no se apagan del todo mientras haya NaP. |
| Bomba | Cada vez más espaciados; con ruido, sueltos sí, pero la meseta debería bajar (no baja). |
| SK lento | Pausa tras cada grupo con AHP visible; después, vuelta a disparar regular. |
| KCNQ | Disparo cada vez menor con meseta que baja. ✘ |

**Soma a −17,6 mV sin disparar (D11).** Solo los mecanismos que **suben el umbral sin corriente** lo explican: inactivación del sodio (lenta/intermedia y la rápida que sigue a la subida) o un sodio lejano que no ve esa subida. Las corrientes de salida (bomba, SK, KNa, KCNQ) bajan el voltaje: con el umbral cerca de la meseta, una excursión de +6 mV dispararía. Pregunta de experimentador para el lector (registrar antes): **¿cuánto dura la excursión de −17,6?** Si es lenta (≥ 30–50 ms) es una rampa que la inactivación rápida sigue; si es tan rápida como la pluma permite, podría ser una **espiguilla** (disparo fallido lejos), igual que las de Seki, y entonces D11 diría «hubo un disparo que no llegó», no «no hubo disparo».

---

## 4. Dónde buscaría un biólogo los datos que faltan

**Dato que más decide (en orden):**
1. Velocidad de entrada de la inactivación lenta de Para a −40…−20 mV y durante trenes (por pulso). En insecto no existe. Lo más cercano: laboratorio de Ke Dong (canales de mosca y cucaracha en ovocito; protocolos de entrada a varios voltajes en otros trabajos suyos sobre BgNav), Lapied/Grolleau (DUM de cucaracha, Angers) y O'Dowd (neuronas de mosca en cultivo y LN en cerebro aislado: Sun 2012, Schutte 2014, que ya hicieron fijación de voltaje del sodio en LN; sus tesis pueden tener protocolos de pulsos repetidos).
2. Expresión de canales en LN de GABA del lóbulo antenal en atlas de transcriptoma de célula única: Davie y otros 2018 (Cell, cerebro adulto) y Fly Cell Atlas (Li y otros 2022, Science). Genes: *Slo2* (KNa), *SK*, *slo* (BK), *KCNQ*, *Ih*, *Ca-α1T*, **TipE / TEH1–4** (mueven la curva lenta 15 mV), y subunidades de la bomba (*Atpα*, *nrv1–3*). Es una consulta de datos públicos; pide permiso por tamaño (traspaso del investigador).
3. Bomba en LN: no existe. Análogo: motoneuronas de larva (Pulver y Griffith 2010) y la literatura de sanguijuela/renacuajo (bomba que regula la actividad de redes motoras: Zhang, Picton, Sillar y colaboradores, conocimiento general).
4. Tipos celulares análogos con datos de adaptación: LN tipo I de cucaracha (Kloppenburg: «phasic firing with strong SFA» que el BK no explica 🟢 — el mecanismo que ellos no encontraron es justo el nuestro); neuronas de cuerpo fungiforme de mosca (Gu y O'Dowd; Turner y colaboradores); LN de *Manduca* (Mercer y Hildebrand 2002).
5. Revisiones: Benda y Herz 2003 (Neural Comput 15:2523; adaptación restadora frente a divisoria, escalas de tiempo); Vilin y Ruben 2001 (inactivación lenta); Ha y Cheong 2017 (Exp Neurobiol, SFA en el sistema nervioso central); Wilson 2013 (Annu Rev Neurosci, olfato temprano de mosca).

**Experimentos que lo decidirían (para el informe de atasco si llega):** en la Full, en fijación de corriente: (i) dos escalones separados 0,5–20 s (recuperación: 0,23/5 s sodio; 15–20 s bomba; 0,1–1 s SK); (ii) pre-pulso hiperpolarizante; (iii) medir R durante el poso; (iv) ouabaína, cadmio o 0 Ca, TTX. En fijación de voltaje (con el problema de espacio de las LN): trenes de pulsos y recuperación del sodio.

---

## 5. Qué propongo al director (sin números; él decide)

1. Hipótesis **H12 reformulada ⚪: «la parte lenta es inactivación del sodio dependiente del uso + NaP», con la bomba como complemento del después.** Antes de programar nada, el investigador debería buscar (1) del §4. Sin velocidad de entrada medida, la pieza tendría 1–2 números libres: si se calibran, que sea con UNA diana declarada antes, y D8–D11, D16 y la pausa como comprobación.
2. La H12 actual (pieza D, bomba, ×0,5–×2) es razonable como prueba, pero mi previsión escrita es que **por sí sola no da la pausa con −17,6 sin disparo** y que, si da los tardíos, lo hará bajando la meseta (incompatible con la deriva nula).
3. Pedir al lector, con regla escrita antes: duración de la excursión de −17,6 (¿espiguilla o rampa?) y voltaje medio 100–500 ms antes de cada disparo tardío frente a la meseta (¿ventana de recuperación?). Son observaciones nuevas de la 3C: deben declararse COMP antes de medirlas.
4. Que conste el riesgo de identidad de A (§0.4).

## Fuentes nuevas comprobadas por mí (resúmenes en la web; no texto completo)
- [Fleidervish, Friedman y Gutnick 1996, J Physiol 493:83](https://pmc.ncbi.nlm.nih.gov/articles/PMC1158952)
- [Colbert y otros 1997, J Neurosci 17:6512](https://pmc.ncbi.nlm.nih.gov/articles/PMC6573150) · [Mickus, Jung y Spruston 1999, Biophys J 76:846](https://pmc.ncbi.nlm.nih.gov/articles/PMC1300086)
- [Gulledge y otros 2013, J Neurosci 33:13025](https://pmc.ncbi.nlm.nih.gov/articles/PMC3735883)
- El resto, de las lecturas del investigador (`lecturas/*.md`) o conocimiento general, marcado así.
