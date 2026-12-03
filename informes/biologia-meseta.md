# ¿Qué sostiene la entrada de olor a la Full durante 1–2 s? (meseta de S2A, P2-73)

*Biólogo, 27/11/2026. Solo lectura, sin simulaciones. Marcas: 🟢 medido o escrito · 🟡 figura · ⚪ cálculo mío o conocimiento general de fisiología.*

**Siglas:**
- ORN = receptores olfativos;
- PN = neuronas de proyección;
- LN = interneuronas locales;
- eLN = LN excitadoras (de acetilcolina);
- meseta = subida media del voltaje de la Full entre 0,3 y 2 s de olor;
- S2A y 2D = figuras de Barth-Maron 2023;
- FlyWire = el conectoma.

## 0. Respuesta corta

**El hueco:** la copia da una meseta pasiva de **+4 mV** (+7,4 con el cansancio compatible con Nagel, descartado). La Full real da **+14…+16 mV** (S2A 🟡), y en la 2D sube con la concentración: **+7 / +11 / +14 mV** a 10⁻⁶ / 10⁻⁴ / 10⁻², con n = 6 / 14 / 17 🟡.

**Lo que dice la literatura de las LN en general** (no de la Full):
- las respuestas al olor son **pasajeras**: «Most LNs did not respond in a sustained manner to long odor pulses» (Nagel 2015 🟢);
- la excitación hacia las LN **se cansa mucho** y la inhibición **crece**: «excitatory synapses onto LNs are fast and depressing, whereas inhibitory synapses are slow and facilitating» (Nagel y Wilson 2016 🟢).

Es decir, la copia hace bien lo general. **La Full es la excepción.** Barth-Maron 🟢: «Patchy and Full cells receive most of their synaptic input from ORNs and PNs… they should be excited by odor», y su meseta crece con la concentración. Las LN que reciben sobre todo de otras LN (NP1227, R24C12) se quedan en +5 o bajan (2D 🟡).

**Las 3 hipótesis mejor apoyadas, por orden:**

1. **H1. Faltan la mitad de las sinapsis ORN→Full y PN→Full en la copia**, por el corte «≥ 5 sinapsis por pareja» (⚪, `ingenieria-tanda1.md` §3). En FlyWire, la 7178 recibe **8 531** sinapsis de ORN y **1 740** de PN (`lecturas/h10-red-espontanea.md` 🟢). La copia usa **3 923** y **892**: pierde el 54 % y el 49 %. De las LN pierde solo el 19 % (excitadoras) y el 25 % (inhibidoras). El corte castiga justo la entrada directa: cada ORN da una mediana de 4 sinapsis. Así cambia el reparto que, según Barth-Maron, define a la Full.
2. **H2. Con tasas altas, el cansancio ORN→LN es menor que el de un solo depósito.** El dato de Nagel 2016 es solo a 10 Hz. Extrapolado a 73 Hz, el modelo deja la sinapsis al 3,4 % y la corriente media solo sube un 19 % sobre el reposo (`ingenieria-a3.md` §5).
   - Con un depósito saturado, la corriente sostenida apenas cambia con la tasa de los ORN: la meseta sería casi igual a 10⁻⁴ que a 10⁻² y la 2D da +11 → +14.
   - El propio motor ya reconoce que un depósito falla a ≥ 20 Hz en ORN→PN y por eso usa dos (cabecera del cansancio de `flybrain-real.js`; Kazama y Wilson 2008).
   - **Ojo: esta pieza NO es el «suelo» probado y descartado en P2-66/68/69.** El suelo cambiaba también el ajuste a 10 Hz. Aquí hablo de un segundo depósito de reposición rápida que solo pesa a tasas altas y deja intacto el ajuste a 10 Hz.
3. **H3. Entrada sostenida de las PN a la Full** (química, de acetilcolina; y quizá eléctrica). 🟢: «Drosophila LNs receive excitatory input from PNs» (Wilson y Laurent 2005); cada eLN recibe excitación de casi todas las PN (Yaksi y Wilson 2010). En la copia, la PN aporta solo ≈ 5 pA en reposo, y las PN saturan bajo: 105–140 Hz frente a 160 Hz reales con ORN fuerte (`red-validacion-actual.md`, medida 9). Las PN reales, en cambio, «accommodate rapidly» (Bhandawat 2007 🟢). Por eso queda la tercera.

**Descarto como principal la amplificación PROPIA de la Full** (una corriente de entrada persistente). La curva corriente–voltaje de las 7 Full de Salman es RECTA de −100 a +350 pA, es decir, hasta ≈ −33 mV corregido (`salman_metodos.md` §3.1 🟢). La meseta de S2A está en −45/−50 mV, dentro de ese tramo lineal. Puede aportar algo, pero no ×2–4.

## 1. Lo que tiene la copia frente a lo medido

| Pieza | Copia | Dato | ¿Hueco? |
|---|---|---|---|
| Sinapsis ORN → 7178 | 3 923 (pares ≥ 5) | **8 531** (FlyWire, todas) 🟢 | **×2,2** |
| Sinapsis PN → 7178 | 892 | **1 740** 🟢 | **×2,0** |
| LN exc → 7178 | 2 072 (y × 0,4 por D13) | 2 551 🟢 | × 1,2 (el × 0,4 manda) |
| LN inh → 7178 | 2 451 | 3 273 🟢 | × 1,3 |
| Otras de acetilcolina (termo, higro, centrales) | — | 1 027 🟢 | no están ⚪ |
| Moduladoras (serotonina, octopamina) | — | 1 528 🟢 | no están ⚪ |
| Cansancio ORN→LN | 1 depósito, f 0,75, τ 1 566 ms (Nagel a 10 Hz) | solo a 10 Hz 🟢 | sin dato a 30–100 Hz |
| ORN con olor (X4) | todos los glomérulos a +62 Hz (73,9 Hz) | la 2-heptanona 10⁻² activa a muchos, no a todos ⚪ | — |
| PN con olor | 21 Hz de media (X4); satura en 105–140 | hasta 160 (Olsen 2010 🟢) | algo bajo |
| Inhibición hacia LN | rápida (≈ 10 ms) | lenta y que **crece** (Nagel 2016 🟢) | en contra de la meseta |

## 2. Cada hipótesis con su número y lo que la tumbaría

### H1 · El corte de ≥ 5 sinapsis quita la mitad de la entrada directa — **la mejor apoyada**

- **Número ⚪ (servilleta):**
  - En reposo, la parte de ORN es ≈ 44 pA de 85 (`tanda1-red.md` §1).
  - Con todas las sinapsis, ORN × 2,2 y PN × 2,0. Con el mismo cansancio, el incremento sostenido de la parte directa se duplica: la meseta pasiva pasaría de **+4 a ≈ +8–10 mV** (R 200), si la inhibición no crece igual.
  - Pero el reposo también sube: A1 y D13 piden volver a calibrar el resto (el × 0,4 de LN exc), declarado en §C.
- **Biología:** los ORN hacen pocas sinapsis con cada célula (mediana 4). Un corte pensado para quitar falsos positivos del conectoma borra conexiones reales y débiles que, sumadas, son la mitad de la entrada (⚪, conocimiento general del uso de FlyWire). Barth-Maron basan su predicción («should be excited by odor») en el reparto con TODAS las sinapsis (Fig. 2C).
- **Prueba barata (ingeniero, en la copia):** poner las sinapsis ORN→LN2F_b y PN→LN2F_b con umbral ≥ 1 (y ≥ 3 de sensibilidad), solo hacia las 4 Full. Medir la meseta pasiva y A1, sin tocar el resto de la red. 2–3 corridas.
- **La tumba:** que con todas las sinapsis (y el reposo devuelto a D13) la meseta pasiva siga por debajo de +7 mV; o que los pares de 1–4 sinapsis sean mayoritariamente de LN y no de ORN/PN (se comprueba con el conectoma sin simular).

### H2 · El cansancio ORN→LN a tasas altas es más suave que un depósito — **segunda**

- **Número:**
  - Para cerrar el hueco con esta pieza sola, la corriente sostenida ORN→Full tendría que ser ≈ 3–4 veces la del modelo a 50–75 Hz ⚪: la meseta, de +4 a +14 con R 200, pide ≈ 50 pA más.
  - Con H1, bastaría ≈ × 1,5–2.
- **Argumento de datos:** la 2D sube con la concentración (+11 → +14 de 10⁻⁴ a 10⁻²) 🟡. Un depósito saturado da casi la misma corriente a cualquier tasa alta.
- **La tumba:** el dato que la decide es Nagel 2016, Fig. 5E 🟢: la corriente neta inducida por olor en LN a −60 mV durante 2 s (media de 14 células, con SEM). Si a 0,5–2 s la corriente de entrada neta es ≈ 0 en la media, la excitación sináptica sostenida no existe en las LN y H2 cae. Ojo: es la media de LN, no la Full. **Pido al lector que la lea** (curva y escala de 10/20 pA).

### H3 · Las PN sostienen la entrada (química y quizá eléctrica) — **tercera**

- **Número ⚪:** las PN aportan ≈ 5 pA en reposo (892 sinapsis, ≈ 3 Hz). Con 1 740 sinapsis (H1) y PN sostenidas a 20–40 Hz, sin cansancio fuerte en PN→LN (sin dato: el 0,99 pA de PN→LN es ⚪, P2-22), serían ≈ +30–70 pA → +6–14 mV con R 200.
- **En contra** 🟢: las PN se acomodan deprisa (Bhandawat 2007). No hay dato de uniones eléctricas en las LN de GABA: en Yaksi y Wilson 2010, las uniones son eLN–PN.
- **La tumba:** que en la copia, con las 1 740 sinapsis PN→Full, el componente PN medido en 0,3–2 s (con el «amperímetro» de `t1_red.js`) sea < 10 pA.

## 3. Otras cosas que encajan, sin peso todavía

- **Moduladores** (1 528 sinapsis de serotonina y octopamina, no están en la copia): la serotonina cambia la excitabilidad de estas LN (ese es el tema de Salman 2026). Sin dato del efecto durante el olor.
- **Termo- e higrosensoriales** (1 027 sinapsis): no cambian con el olor.
- **El estímulo:** X4 pone todos los glomérulos a +62 Hz. Un olor real activa una parte; la Full suma todos, así que la meseta depende de cuántos activa la 2-heptanona 10⁻². Comprobable con las tablas de ORN de la red (DoOR) si el banco quiere una variante «olor real».

## 4. Lo que pido (sin cola, por orden de coste)

1. **Conectoma (sin simular):** de los pares de 1–4 sinapsis hacia la 7178, cuántos son ORN, PN y LN. Lo puede sacar el bibliotecario o el ingeniero de la tabla de FlyWire.
2. **Lector:** Nagel y Wilson 2016, Fig. 5E y 5A: corriente neta sostenida en LN a 0,5–2 s.
3. **Ingeniero, 2–3 corridas en la copia:** sinapsis ORN y PN → LN2F_b sin el corte (≥ 1 y ≥ 3), meseta pasiva, A1 y corriente por componente en 0,3–2 s.

## Fuentes

- `~/proyectos/mosca-lecturas/texto/Barth-Maron_2023.txt:142–148`;
- `Nagel_Wilson_2016.txt:851–1010, 1240–1250`;
- `Wilson_Laurent_2005.txt:842`;
- `Yaksi_Wilson_2010.txt:337–360`;
- `hz_ln/INFORME.md` §4 (Nagel 2015, Chou 2010, Yaksi 2010 Fig. 2D/3D);
- `lote9-frecuencias-reales.md` §5 (Bhandawat 2007);
- `lecturas/h10-red-espontanea.md` §1 (FlyWire);
- `informes/ingenieria-tanda1.md` §3;
- `informes/ingenieria-a3.md` §5–§7;
- `informes/red-validacion-actual.md`;
- `full_membrana/salman_metodos.md` §3.1.

## 5. Resultado: Nagel y Wilson 2016, Fig. 5E (lector, 2026-11-27 23:11; `lecturas/nagel2016_5E.md`, commit 35c8045)

- **Corriente neta media de 14 LN de tipos variados, olor de 2 s:**
  - a −60 mV: pico −31 ± 6 pA a los 26 ms; −2,3 ± 1,6 pA en 0,2–0,5 s; **−1,0 ± 1,4 pA en 0,5–2 s** (el 3 % del pico);
  - a −40 mV: pasa a corriente de salida a los 68 ms y se queda en +2,9 ± 2,3 pA.
- **Con mi criterio escrito antes, H2 cae para la LN media:** la entrada neta sostenida no se distingue de cero desde ≈ 0,5 s. Frase: «no ha salido con un cansancio ORN→LN más suave: en la LN media la entrada neta sostenida es ≈ 0 (Nagel 2016, 5E)».
- **Matices, para no ir más allá del dato:**
  - (a) la figura no separa si la excitación desaparece o si la compensa la inhibición;
  - (b) son LN mezcladas, no Full.
- **Qué cambia:**
  - **H1 sube.** Para tener +14 mV con R 200, la Full necesitaría ≈ 70 pA netos sostenidos, frente a ≈ 1 pA en la LN media. Eso solo cabe si la Full tiene un REPARTO de entradas distinto: más ORN y PN directos y menos LN, que es lo que dice Barth-Maron y lo que el corte de ≥ 5 sinapsis estropea.
  - **H3 queda igual.**
  - **Aviso:** con la meseta de la LN media en ≈ 0, el hueco de la Full es grande. Si H1 no lo cierra, habrá que revisar si la meseta de S2A (2 células) es representativa: la 2D, con n = 17, da +14 de media a 10⁻², pero no dice en qué ventana. El lector puede comprobarlo.

**Ventana de la 2D (lector, `figuras/bmS2A_forma.md` §4):** Barth-Maron no la declara 🟢 (ausencia). +14 mV coincide con la media de 0,3–2 s de S2A (+12,4…+15,8 en 2 células × 2 pulsos) o con la de todo el olor (≈ 1–2 mV más); el pico (+20…+26) queda excluido ⚪. **La meseta de S2A es representativa de la 2D (n = 17)**: el hueco +4 → +14 es real y no un caso raro de 2 células.

**Fig. 2D entera (lector, `lecturas/barthmaron2023_2D.md`, commit 68c1ea9):** 13 Full sueltas a 10⁻²: **14,5 ± 2,6 mV** (mediana 14,8; rango 8,7–18,1) 🟡. Las 2 de S2A caen en el centro; hasta la más baja queda > 4 mV por encima de la meseta de la copia (+4). **El hueco es general, no de 2 células.** Detalle del estímulo: pulsos de 2 s cada 3,58 s (0,28 Hz) es el protocolo general de electrofisiología de los métodos 🟢 y el que se ve en S2A; que la 2D salga de ahí es lo más probable, pero no está escrito ⚪ (tampoco cuántos pulsos ni ensayos). La red X4 da un solo olor desde el reposo; si se quiere comparar fino, la meseta real se midió con pulsos repetidos (con cansancio arrastrado de los anteriores), lo que haría el hueco, si acaso, MAYOR ⚪.

## 6. H1 tumbada (P2-75): siguiente hipótesis para los ≈ 70 pA sostenidos (2026-11-27 23:16)

**H1:** sin el corte, la meseta pasiva sube solo de +4,1 a +4,4 mV (`ingenieria-a3.md` §9). «No ha salido con las sinapsis de 1–4 añadidas.»

### (b) ¿Los ORN de la copia sostienen menos tasa que los reales? — **NO: TUMBADA sin simular**

- **Copia** (corrida existente `integrar_v6t_R200_na60_k150_o2000_s18_…ae48d0.json`, histograma de 10 ms, 2 279 ORN): 11,8 Hz en reposo; **69,0 Hz en 0–0,1 s, 73,7 en 0,1–0,3 s, 73,7 en 0,3–2 s y 73,7 en 1,5–2 s**. Es una tasa constante: X4 pone TODOS los glomérulos a espontánea + 62 Hz, sin adaptación (`integrar.js:242`, `setRate`).
- **Mosca real:**
  - los ORN se adaptan durante el pulso: «adaptation… was most prevalent when responses were strong» (Nagel y Wilson 2011 🟢);
  - la 2-heptanona activa con fuerza solo una parte de los receptores (Hallem y Carlson 2006, conocimiento general; no tengo sus tablas aquí).
- **La copia da MÁS entrada sostenida de ORN que la mosca, no menos.**
- Además, en el modelo de un depósito la corriente apenas depende de la tasa por encima de ≈ 10 Hz ⚪: tasa × x = r/(1 + 0,39 r) da 2,07 a 10,7 Hz y 2,44 a 73,7 Hz (+18 %). Ni duplicando la tasa cambiaría la meseta.
- Frase: **«no puede salir la meseta subiendo la tasa de los ORN, porque la copia ya los tiene a 73,7 Hz constantes en todos los glomérulos y la sinapsis está saturada (demostrado con la corrida existente y la fórmula del depósito)».**

### (a) ¿La sinapsis ORN→Full cansa menos que la ORN→LN genérica? — posible, pero con datos EN CONTRA

- **Dato por tipo:** no hay para la Full 🟢 (ausencia). Sí hay pruebas de que el cansancio depende de la célula que recibe: con los mismos axones de ORN, Nagel y Wilson 2016 miden f 0,75 y τ 1 566 ms en LN, frente a 0,78 y 893 ms en PN 🟢.
- **Número ⚪:** con 3 923 sinapsis × 73,7 Hz × 5,1 fC × freno presináptico 0,63, la corriente SIN cansancio sería ≈ 0,93 nA. Para ≈ +70 pA sobre el reposo (≈ 115 pA de ORN en total) haría falta una disponibilidad x ≈ **0,12 a 74 Hz, frente a 0,034** del modelo (× 3,6).
  - Con los parámetros de PN (893 ms) en un depósito, x ≈ 0,064 (× 1,9): no basta.
  - Y no cabe en un solo depósito ajustado a 10 Hz: Nagel da 0,205 a 10 Hz, y τ ≈ 400 ms daría 0,5.
- **En contra** 🟢: en ORN→PN la sinapsis real cansa MÁS a tasas altas de lo que da el modelo de la red (a 50 Hz, ≈ 0,02 real frente a 0,40 del modelo de dos poblaciones; cabecera del cansancio de `flybrain-real.js`, Kazama y Wilson 2008). Lo medido va en contra de «cansa menos a tasa alta».
- **Predicción:** con el cansancio ORN→Full con parámetros de PN, la meseta pasiva sube a **≈ +5–6 mV**, no a +14.
- **La tumba** (o la confirma): 1 corrida. Si da ≥ +10 mV, me equivoco y (a) vive.

### (e) NUEVA, y la que propongo medir primero: la inhibición LN→Full de la copia sobra

- **Por qué:** en la LN media, la entrada neta sostenida es ≈ 0 (Nagel 5E). La Full real llega a +14,5 ± 2,6 mV (2D). Según Barth-Maron, la diferencia es el reparto: «Full… receive most of their synaptic input from ORNs and PNs», y las LN que reciben de LN se quedan en +5 o bajan 🟢.
- **En la copia:**
  - la inhibición hacia la Full lleva un peso COPIADO del excitador (11,4 pS por sinapsis ⚪), E_Cl −71 ⚪ y 2 451 sinapsis de LN inhibidoras;
  - con el olor, las LN pasan de 7,7 a 18–19 Hz sostenidos (× 2,4; misma corrida).
  - Si esa inhibición crece tanto como la parte excitadora sostenida, se come la meseta.
- **Número que daría el hueco ⚪:** basta con que la inhibición sostenida extra sobre la Full sea ≈ 50 pA y con que en la mosca sea mucho menor. Para saberlo hay que MEDIRLA.
- **Prueba (1 corrida, la de más información):** el «amperímetro» de `ingenieria/t1_red.js` en la 7178, con olor de 2 s, en 0,3–2 s: corriente de ORN, PN, LN exc y LN inh por separado.
  - **Predicción:** la parte excitadora sostenida sobre el reposo será ≥ +30 pA y la inhibidora ≤ −20 pA, de modo que la neta queda en ≈ +20 pA (+4 mV con R 200).
  - **La tumba:** que la inhibidora sostenida sobre el reposo sea < 10 pA. Entonces el hueco es de excitación, y vuelve (a) o una entrada que falta (eléctrica, moduladora).

### Orden que propongo para las 8 corridas que quedan

1. **Amperímetro en la 7178** (1 corrida): decide si el hueco es de excitación o de inhibición.
2. Según salga:
   - si la inhibición se come la meseta, inhibición LN→Full × 0,5 y × 0,25 (2 corridas), calibrada con la meseta de S2A/2D y declarada en §C. Se comprueba con A1 y A3;
   - si no, (a) con el cansancio de PN hacia la Full (1 corrida).
3. Reserva.

### Otras, sin peso todavía

- **Acoplamiento eléctrico Full–PN.** Pasaría la despolarización sostenida de las PN sin cansancio. Haría falta ≈ 6 nS en total con una diferencia de ≈ 11 mV ⚪. No hay dato de uniones eléctricas en LN de GABA 🟢 (ausencia), y FlyWire no las ve.
- **Moduladores** (1 528 sinapsis de serotonina y octopamina): sin dato del efecto durante el olor.

## 7. Corrección de H1 (investigador, `informes/investigador-corte.md`, commit 84f3d61; 2026-11-27 23:31)

- **Mi «54 % / 49 %» estaba mal: mezclaba dos tablas de sinapsis.** Las 8 531 / 1 740 son de la tabla Princeton. La copia usa la de Buhmann (parquet de Shiu), que en el mismo v783 detecta ≈ 1,6 veces menos sinapsis de ORN y PN.
- Con la misma tabla, el corte quita el 26 % de ORN→7178 y el 21 % de PN→7178 (y el 2–3 % de las LN). Sin el corte, la entrada directa crece × 1,36 y × 1,26, no × 2,2 y × 2,0.
- Con esa cifra, mi servilleta da ≈ +5,3 mV, que cuadra con lo que dio la corrida (+4,4). H1 sigue tumbada, ahora con la cuenta bien hecha.
- Los pares de 1–4 sinapsis son de ORN en el 77 % de los casos (de PN, el 13 %; de LN, el 7 %): mi segunda tumba no se cumplía.
- **Sobre pasar a la tabla Princeton** (nivel b del investigador): **lo desaconsejo como prueba de meseta.** El 0,99 pA por sinapsis se obtuvo dividiendo la corriente unitaria ORN→PN medida (Kazama y Wilson 2008) entre las sinapsis por pareja del conectoma que usa la copia (cabecera de `flybrain-real.js`). Con una tabla que cuenta 1,6 veces más sinapsis, el peso por sinapsis tendría que bajar en la misma proporción. Si no se baja, se cuenta dos veces la misma corriente medida ⚪. Solo cambiaría el REPARTO entre clases (ORN y PN suben × 1,6; LN × 1,3), y eso da a lo sumo ≈ +1 mV ⚪.
