# Preparaciones de cada fuente (Fase 0.2, columna «preparación») — biólogo, 04/12/2026

*Borrador del biólogo para que el documentalista lo integre en `datos/3b/DATOS.md` (cuando escribí esto, DATOS.md aún no existía). Todo sale de los artículos originales (`~/proyectos/mosca-lecturas/pdf|texto/`) y de las cabeceras de los ABF de Salman (vía `datos/3b/salman_inventario.json`, del documentalista, y las capturas `Capture.PNG` de las carpetas). Nada de misiones anteriores.*

Marcas: 🟢 dicho en el método o en la cabecera del registro · 🟡 leído de figura o de captura de pantalla · ⚪ supuesto o «mi juicio» · **?** no documentado (va a `informes/3b/datos-que-faltan.md`).

Siglas: LN = neurona local del lóbulo antenal; PN = neurona de proyección; ORN = neurona receptora olfativa; LJP = potencial de unión líquida (*liquid junction potential*, el error de voltaje que crea el contacto entre la solución de la pipeta y la del baño); Rin = resistencia de entrada; Gal4 = herramienta genética que marca un tipo de célula.

---

## 1. Ficha por fuente

### 1.1 Barth-Maron et al. 2023 (Curr Biol 33:5109) — la Full (LN2F_b) en el animal vivo

| Campo | Valor | Dónde |
|---|---|---|
| Preparación | **In vivo**: mosca entera sujeta en una lámina; cabeza dorsal bañada en solución salina, antenas secas y sanas (pueden oler); ventana en la cutícula. | STAR Methods, «Fly preparation», líneas 1646–1656 del texto 🟢 |
| Vaina del cerebro / enzima | No se menciona enzima. En la ficha de electrofisiología no dice si se quitó la vaina (sí en la de imagen, «gently disrupted the glial sheath» tras el experimento). | líneas 1658–1665 y 1692–1693 🟢 / **?** |
| Temperatura de registro | **No se dice** (cría a 25 °C). ⚪ mi juicio: temperatura ambiente, como el resto de su laboratorio. | líneas 1513–1517 **?** |
| Animales | Hembras, 16–72 h tras la eclosión; cada célula, una mosca distinta. | líneas 1515–1517, 1665 🟢 |
| Genotipo de la Full (Fig. 2D, 3C, S2) | `w; 20XUAS-mCD8::GFP/+; R78F09-Gal4/+` (R78F09 marca 2,29 ± 0,19 Full por hemisferio). | líneas 1528–1530, 1543–1546, 347 🟢 |
| Genotipo de la Full en S6E | **No figura en la lista** (la lista de «Figure S6» solo da el genotipo de PN). ⚪ mi juicio: R78F09>GFP, como en la Fig. 2. | línea 1590 **?** |
| Baño | 103 NaCl, 3 KCl, 5 TES, 8 trehalosa, 10 glucosa, 26 NaHCO3, 1 NaH2PO4, 4 MgCl2, 1,5 CaCl2 (mM); 95 % O2/5 % CO2; pH 7,1–7,3; 270–275 mOsm; perfusión continua. | líneas 1652–1655 🟢 |
| Pipeta | 140 KOH + 140 ácido aspártico (= aspartato potásico), 10 HEPES, 1 EGTA, 1 KCl, 4 MgATP, 0,5 Na3GTP, 13 biocitina; pH 7,2; 265 mOsm; 6–10 MΩ. | líneas 1658–1661 🟢 |
| Amplificador y filtro | Axopatch 200B, pinza de corriente; Bessel 5 kHz y 10 kHz de muestreo, o 10 kHz y 20 kHz. | líneas 1663–1665 🟢 |
| **LJP** | **Corregido: −13 mV** (todos los voltajes publicados ya están corregidos). | línea 1665 🟢 |
| Corriente de sostén (bias) | **No se menciona** en el método ni en la leyenda de la 3C. | **?** |
| Fig. 3C | «3-s pulses of 50, 75, 100 and 125 pA» es lo que se dio a la **Patchy**; para la Full solo dice «an example response from a Full cell is shown for comparison»: **no dice qué corriente recibió la Full**. n = 1 célula. | leyenda Fig. 3C, línea 459 🟢 |
| Fig. 2D | Δ voltaje (sin disparos: filtro de mediana de 40 ms) frente a la concentración de 2-heptanona (10⁻⁶, 10⁻⁴, 10⁻²); Full n = 6, 14, 17 (**células distintas en cada concentración**, no las mismas). | leyenda Fig. 2D (línea 349–351) y «Electrophysiology data analysis» 🟢 |
| Fig. S6E | Δ tasa de disparo de **6** Full (no 4) frente a 23 LN «al azar», pulso de 2 s de 2-heptanona 10⁻²; tasa con ventana Hanning de 150 ms. S6F: cociente estacionario/pico de las Full ≈ 0–0,05 frente a ≈ 0–0,7 en LN al azar. | `descargas/registros_full/bm_sup_p7.png` (página 7 del suplemento), leyenda S6E–F 🟢; valores de S6F 🟡 |

### 1.2 Salman et al. 2026 (J Neurophysiol, doi 10.1152/jn.00571.2025; registros en bruto ABF de `descargas/salman-abf/` y `descargas/salman-abf-5ht/`) — «ILN2F»

*Actualizado el 04/12/2026 con dos fuentes nuevas:*
- *el **artículo publicado**, texto completo de PMC (PMC13361993) en `~/proyectos/mosca-lecturas/fable_ln/Salman_2026.txt` y `.xml`. Es el original de la revista; de esa carpeta solo leo este archivo;*
- *la **comunicación personal de A. M. Dacks** (autor de correspondencia), del 04/12/2026: `datos/3b/comunicacion-dacks-2026-12-04.md`.*

*Marcas: «🟢 art.» = lo dice el artículo; «🟢 Dacks» = lo dice el autor por correo; «🟢 ABF» = cabecera del registro.*

| Campo | Valor | Dónde |
|---|---|---|
| Artículo | Salman F., Jonaitis J. et al., Dacks A.M. 2026, «Connectivity of serotonin neurons reveals a constrained inhibitory subnetwork within the olfactory system», J Neurophysiol. Laboratorio de Dacks (West Virginia University y Case Western Reserve University). Datos en OSF (doi 10.17605/OSF.IO/PFBEA). | 🟢 art. |
| Preparación | **In vivo**: mosca anestesiada en hielo, pegada con plástico UV, antenas secas; se abre la cutícula dorsal y se retira el tejido que cubre el cerebro. | «Fly preparation for in vivo Ca²⁺ imaging»; los registros, «exposed same as in Ca²⁺ imaging experiments» 🟢 art. |
| **Enzima** | **Contradicción entre las dos fuentes.** El artículo dice: «additionally prepared by cleaning the tissue using a 2 % collagenase IV solution filled glass electrode». Dacks, por correo: «We did not apply collagenase/protease». **No se puede decidir**: lo dejo como **?** y va a `datos-que-faltan.md`. ⚪ Mi juicio: aplicar colagenasa con una pipeta, de forma local, es una forma habitual de limpiar la vaina; si se usó, puede afectar a la membrana del soma (la R y la fuga), no al árbol. | 🟢 art. frente a 🟢 Dacks |
| Temperatura | ≈ 22 °C (Dacks); «room temperature» (artículo). Coherente con O'Dowd (≈ 21,6 °C). | 🟢 Dacks, 🟢 art. |
| **Línea Gal4 de la Full** | **VT043679-Gal4 > UAS-GFP** (Tabla 1, Fig. 3A: «lLN2F_b Gal4 driving GFP for targeted whole cell patch recording»). Marca **un par de LN** de morfología parecida a las lLN2F_b, que **no inervan VL1 ni DL4** (Fig. 2B). La LexA y la Gal4 de VT043679 marcan el mismo par (Fig. 2C). **Es distinta de la de Barth-Maron (R78F09-Gal4)** y nunca se ha comprobado que las dos marquen las mismas neuronas; el fondo genético también puede influir (Dacks). | 🟢 art., 🟢 Dacks |
| Sexo y edad | **No consta en la parte de electrofisiología.** Machos y hembras «combinados» en la imagen de calcio. Edad, no dicha. Barth-Maron: solo hembras de 16–72 h. | 🟢 art. (ausencia) |
| Baño | **Idéntico al de Barth-Maron** (103 NaCl, 3 KCl, 5 TES, 8 trehalosa, 10 glucosa, 26 NaHCO3, 1 NaH2PO4, 1,5 CaCl2, 4 MgCl2), pH 7,2. Cámara de ≈ 3 mL. **No dice que haya perfusión** (Barth-Maron sí perfunde con carbógeno). | 🟢 art. |
| **Pipeta** | Aspartato potásico 140, KCl 1, HEPES 10, EGTA 0,5, Na3GTP 0,1, MgATP 4 (mM), pH 7,3 con KOH (citan a Yaksi y Wilson 2010). 7–9 MΩ. **Prácticamente la misma que la de Barth-Maron y Gouwens y Wilson** (allí: EGTA 1, Na3GTP 0,5, más biocitina). | 🟢 art. |
| **LJP** | El artículo **no lo menciona**. Con esta pipeta y este baño, la diferencia con la solución en la que Gouwens y Wilson 2009 **midieron** el LJP (y con la que Barth-Maron corrige −13 mV) está en componentes de ≤ 1 mM. Así que el **valor es ≈ −13 mV** (🟢 de origen; ⚪ que sea el mismo, mi juicio: la diferencia sería de décimas de mV). **Lo que no se sabe es si se aplicó.** Los ABF guardan el voltaje del amplificador; mi juicio es que **no está corregido** (no lo dicen y no hay rastro en la cabecera). | 🟢 art. (pipeta), ⚪ (aplicación) |
| Equipo | Axopatch 200B, Digidata 1550B, pCLAMP 10.6 y Clampex 11. Compensación de capacidad «probablemente cuando hacía falta» (Dacks). El puente (compensación de la resistencia del electrodo): **sin respuesta**. | 🟢 art., 🟡 Dacks |
| **Protocolo de escalones** | El artículo: «current clamp **without clamping Vm to a fixed holding potential**»; se deja estabilizar el reposo («typically around −50 mV or more negative») y se **excluyen** las células con reposo > ≈ −40 mV; 10 escalones de −100 a +350 pA, en pasos de 50 pA. Las cabeceras ABF muestran que esos escalones van **sobre −60 pA de sostén** (niveles absolutos de −160 a +290 pA). **El artículo no menciona el sostén.** ⚪ Mi lectura: el «−50 mV» del artículo es, probablemente, el voltaje **con** el sostén puesto; la captura de N5 con sostén 0 está a ≈ −38 mV. | 🟢 art., 🟢 ABF, ⚪ lectura |
| Duración del escalón | 0,5 s (alguno de 0,8 s), barridos de 1 s. | 🟢 ABF |
| Bloqueo sináptico | **No** («Pharmacological synaptic blockade was not used»): la célula recibe su entrada espontánea de la red, como en Barth-Maron. | 🟢 art. |
| ¿Llegan los escalones a todo el árbol? | «No sabemos» (Dacks). | 🟢 Dacks (ausencia) |
| Células | Fig. 3D del artículo: **lLN2F_b, n = 17 células de 17 animales**. En los ABF hay 16 con escalones (ABAF: N2, N4–N8; 5HT-Pre: N1–N10) más ABAF N1, que solo tiene continuos y un `Spikes.abf` ilegible: **17**. Fig. 4D (serotonina): n = 10, que casa con la carpeta 5HT. ⚪ la correspondencia la deduzco por recuento. | 🟢 art., 🟢 ABF |
| Serotonina | Solo hay registros «Pre» (antes de los 10⁻⁴ M de 5-HT). | 🟢 carpetas |
| Dos tandas | ABAF (otoño de 2023) y 5HT-Pre (primavera de 2024), más N9 y N10 (diciembre de 2023). | 🟢 ABF |
| Pista sobre el reposo libre | Captura de ABAF N5 (sostén 0): ≈ −38 mV (sin el LJP corregido, mi juicio), con disparos espontáneos de ≈ 55–60 mV de altura. | `ABAF/N5/Capture.PNG` 🟡 |

### 1.3 Nagel y Wilson 2016 (J Neurosci 36:4325) — rebote en LN (bloque N)

| Campo | Valor | Dónde |
|---|---|---|
| Preparación | In vivo, mismo método que Wilson y Laurent 2005; **vaina perineural quitada con pinzas**; sin enzima. | «LN recording» 🟢 |
| Animales | Hembras de 1–3 días, cría a 25 °C. | «Fly stocks» 🟢 |
| Genotipo (Fig. 7–8) | **GH298-Gal4, UAS-CD8:GFP**: LN GABAérgicas de varios tipos, **no identificadas como Full**. | «Fly stocks», última frase 🟢 |
| Baño y pipeta | Los mismos que Barth-Maron (mismo laboratorio); pipeta 5–7 MΩ. | «LN recording» 🟢 |
| LJP | **No se dice** si está corregido. | **?** |
| Temperatura | No se dice. | **?** |
| Sostén | **Sí:** corriente negativa constante, elegida en cada célula para que la tasa espontánea en célula entera igualara la del registro sin romper la membrana («loose-patch»): compensa el sello. | «A caveat associated with our measurements of resting potential…» 🟢 |
| Protocolo de rebote | −20 pA durante **10 s** (Fig. 7A); 8 de 8 LN con rebote; el rebote crece con la duración de la hiperpolarización (Fig. 7B, escala logarítmica). | leyenda Fig. 7 🟢 |
| Filtro | 2 kHz, muestreo 10 kHz. | 🟢 |

### 1.4 Seki et al. 2010 (J Neurophysiol 104:1007) — Tabla 1 (bloque N)

| Campo | Valor | Dónde |
|---|---|---|
| Preparación | **Cerebro aislado** (sacado de la cabeza; antenas, ojos y probóscide quitados): **sin entrada de los receptores**; vaina (neurilema) del lóbulo quitada con pinzas; sin enzima. | «Isolated brain preparation» 🟢 |
| Baño | 130 NaCl, 5 KCl, 2 MgCl2, 2 CaCl2, 36 sacarosa, 5 HEPES; pH 7,3. **Sin bicarbonato, otro K⁺ (5 frente a 3 mM) y otro Ca²⁺ (2 frente a 1,5 mM).** | 🟢 |
| Pipeta | 140 aspartato potásico, 10 HEPES, 1 KCl, 4 MgATP, 0,5 Na3GTP, 1 EGTA, 1 amarillo Lucifer; 6–11 MΩ. | 🟢 |
| LJP | **No se dice** (no aparece «junction» en el texto). ⚪ Con esta pipeta, del orden de −13 mV si no se corrigió. | **?** |
| Temperatura | No se dice. | **?** |
| Sostén | Sí: se llevó la membrana a ≈ −50 mV con corriente. Escalones de 3 s, de 3 a 20 pA (para mover 5–10 mV). | «Electrophysiology and staining» 🟢 |
| Animales | Hembras de 2–12 días. | 🟢 |
| Tipos de LN | Krasavietz (clases 1 y 2), NP1227 (clase 1), NP2426 (clase 1). **Ninguna es la Full**: según Barth-Maron, NP1227 marca LN1 (línea 347). | Tabla 1 🟢 |

### 1.5 Wang et al. 2013 (PLoS One 8:e67551) — canal de sodio de la mosca (ajuste J5)

| Campo | Valor | Dónde |
|---|---|---|
| Preparación | **Ovocitos de rana (*Xenopus*)** con el canal de sodio de la mosca (DmNav9-1, DmNav22, DmNav26, variantes de corte y empalme del gen *para*), solo o con TipE o TEH1 (subunidades auxiliares). Pinza de voltaje con dos electrodos. | Abstract y métodos 🟢 |
| Temperatura | No se dice. | **?** |
| LJP | No aplica (dos electrodos). | — |
| Lo que da | Tabla 1: V½ y pendiente de activación, inactivación rápida y lenta, para cada combinación (p. ej. DmNav9-1: −29,0 / −41,4 / −44,5 mV; con TEH1: −41,1 / −51,7 / −60,2 mV). Cinética de entrada en inactivación a −45 mV (Fig. 5A–B). | Tabla 1, Fig. 5 🟢 |
| Comparabilidad | **Ninguna directa**: célula de rana, no neurona; no se sabe qué variante de *para* ni qué subunidad lleva la Full. Uso en modelos: **⚪ de origen 🟢**, con el rango entre variantes como margen. | — |

### 1.6 O'Dowd y Aldrich 1988 (J Neurosci 8:3633) — sodio en neuronas de mosca (ajuste J5)

| Campo | Valor | Dónde |
|---|---|---|
| Preparación | **Neuronas de embrión en cultivo**, 24 h tras sembrar; pinza de voltaje en célula entera. | Abstract 🟢 |
| Temperatura | **Temperatura ambiente** (cría y cultivo a 22 °C). | Abstract, «Fly stocks», «Cell culture» 🟢 |
| Comparabilidad | Neurona de mosca, pero **embrionaria y sin árbol**: sirve para la forma de la inactivación rápida, no para su posición exacta en la Full adulta. **⚪ de origen 🟢**. | — |

### 1.7 Otras fuentes que citaré en `mecanismos.md` (solo su preparación)

| Fuente | Preparación | Células |
|---|---|---|
| Gouwens y Wilson 2009 | In vivo, misma pipeta (aspartato potásico); LJP **medido y corregido**; sello medido (10,1 ± 1,6 GΩ). | PN, no LN |
| Wilson y Laurent 2005 | In vivo, GH298>GFP. | LN (Rin 1–4 GΩ, disparo ≈ 40 mV en el soma) |
| Iniguez et al. 2013 | **Cerebro aislado**, temperatura ambiente, LJP corregido (5 mV, otra pipeta). | PN (GH146) |
| Schenk y Gaudry 2022 (eNeuro) | — | LN «patchy» sin disparo (R32F10) |
| Peng y Wu 2007; Zhao y Wu 1997 | Neuronas «gigantes» de embrión en cultivo. | no identificadas |
| Ryglewski y Duch 2009 | In situ. | motoneurona de vuelo MN5 |
| Groschner et al. 2018 | In vivo. | células de Kenyon αβc |
| Pulver y Griffith 2010 | Larva. | motoneuronas |
| Husch et al. 2009 | **Cucaracha** (*Periplaneta*). | LN del lóbulo antenal |

---

## 2. Columna «preparación» para cada dato del examen (MISION §2.2–2.3)

| Código | Fuente | Preparación (resumen para DATOS.md) | ¿Comparable con la 3C? | ¿Comparable con Salman? |
|---|---|---|---|---|
| J1 | Salman 2026 + ABF | In vivo; VT043679>GFP (**otra línea Gal4**); misma pipeta y mismo baño que BM; ≈ 22 °C; LJP ≈ −13 mV, probablemente sin aplicar ⚪; enzima: contradicción (artículo: colagenasa local; Dacks: no); sostén −60 pA en los escalones; sexo no dicho; 2 tandas. | **Solo en parte** (otra línea, otro sostén, LJP sin aplicar ⚪) | — |
| J2 | BM 2023 Fig. 3C | In vivo, R78F09>GFP, aspartato K, LJP −13 corregido, sostén no dicho, corriente de la Full no dicha, n = 1. | — | **No directamente** |
| J3 | 3C + Salman | Los dos de arriba. Con la pipeta de Salman ya conocida, el LJP vale ≈ −13 mV; queda por saber si se aplicó (⚪: probablemente no) | sí, restando ≈ 13 mV a Salman (⚪), con 0 mV como sensibilidad | — |
| J4 | Salman ABF | Igual que J1. | — | sí (misma fuente) |
| J5 | Wang 2013; O'Dowd 1988 | Ovocito de rana; neurona de embrión en cultivo a temperatura ambiente. | **⚪ de origen 🟢** | **⚪ de origen 🟢** |
| J6 | BM 2023 S6E | In vivo con olor (2-heptanona 10⁻², 2 s), **n = 6** Full, Δ tasa (se resta la basal), Hanning 150 ms; genotipo probable R78F09 ⚪. | misma preparación y laboratorio que la 3C | no |
| Bloque B (R1–R9) | BM 2023 Fig. 3C | Como J2. La corriente que recibió la Full y el sostén **no constan** (de ahí que R6 y R8 «solo informen»). | — | no |
| Bloque S | Salman 2026 + ABF | Como J1. Nota: los escalones son de **0,5 s** y salen de un voltaje fijado por **−60 pA**, no del reposo libre. | no | — |
| Bloque N (rebote) | Nagel y Wilson 2016, Fig. 7–8 | In vivo, mismo laboratorio y pipeta que BM; vaina quitada; **LN GH298, no Full**; sostén de compensación del sello; −20 pA durante 10 s; LJP **?**. | mismo laboratorio, **otro tipo de LN** | no |
| Bloque N (Seki) | Seki 2010, Tabla 1 | **Cerebro aislado** (sin receptores), baño sin bicarbonato y con más K⁺ y Ca²⁺; sostén a ≈ −50 mV; LJP **?** (probablemente sin corregir); **ninguna clase es la Full**. | **poco comparable** | poco comparable |
| Bloque A | BM 2023 Fig. 2D (intensidades), S6E | In vivo con olor; 2D en voltaje sin disparos y con células distintas en cada concentración. | sí (mismo laboratorio) | no |

### Veredicto del biólogo sobre la comparabilidad

1. **Comparables entre sí (mismo laboratorio, misma pipeta, mismo LJP, in vivo):** Barth-Maron 3C, 2D y S6E, y en el método Nagel y Wilson 2016 (pero con LN que no son Full). 🟢
2. **Salman frente a Barth-Maron: comparables en la química, NO en el estado ni, con seguridad, en la identidad** (actualizado con el artículo de Salman 2026 y el correo de Dacks).
   - Iguales: baño, pipeta (de ahí un LJP de ≈ −13 mV), in vivo, ≈ 22 °C y sin bloqueo sináptico. 🟢
   - Distintos: la **línea Gal4** (VT043679 frente a R78F09, sin comprobar que marquen las mismas neuronas); el sostén (−60 pA frente a ninguno declarado); la duración del escalón (0,5 s frente a 3 s); quizá la colagenasa (contradicción entre fuentes); quizá el sexo (Salman no lo dice para la electrofisiología); la perfusión (Salman no la menciona).
   - Esto apoya que H1 (preparaciones distintas) se pruebe como **hipótesis de partida**. A H1 se le suma ahora un riesgo nuevo, que las células no sean del mismo tipo: ver `informes/3b/pruebas-baratas-biologia.md` §6. 🟢 hechos / ⚪ conclusión.
3. **Seki 2010: la menos comparable** (cerebro aislado, otra solución, sin LJP declarado y ninguna Full). Si se usa, debe ir con etiqueta y, en mi juicio, solo como orden de magnitud de LN genérica. ⚪
4. **Canales (Wang, O'Dowd):** células de otra preparación; en los modelos, siempre **⚪ de origen 🟢**, con margen igual al rango entre variantes y subunidades (Wang, Tabla 1: la inactivación rápida va de −34 a −52 mV según la combinación). 🟢
5. **Bloque N mide «LN», no «Full».** Si el examen lo usa, mide si el modelo se comporta como una LN del lóbulo, no como la Full. ⚪ (lo decide el matemático en 0.5).

---

## 3. Glomérulos que cada descripción de la Full excluye (M3B-13, comprobación de identidad) — biólogo, 04/12/2026

| Fuente y línea | Glomérulos **excluidos** | Texto exacto | Dónde | Marca |
|---|---|---|---|---|
| Barth-Maron et al. 2023 · R78F09-Gal4 (LN2F_b, «Full») | **VL1** (solo ese) | «Full cells (LN2F_b), a type of Broad LN with an unusually dense or full morphology that fills the entire antennal lobe **except for glomerulus VL1**» | `~/proyectos/mosca-lecturas/texto/Barth-Maron_2023.txt`, l. 130–133 (Resultados, apartado de Fig. 2A–B). No hay ninguna otra mención de VL1 ni de DL4 en el texto ni en las leyendas. | 🟢 texto (descripción, no una tabla de glomérulos) |
| Salman et al. 2026 · VT043679-Gal4 (lLN2F_b, «ABAF») | **VL1 y DL4** | (a) Resultados: «While there are more than two lLN2F-like neurons in each AL, the two lLN2F_bs **lack branching within two identified glomeruli, VL1 and DL4** (Fig. 2A). Using this morphological trait we identified driver lines that included the lLN2F_bs (Fig. 2B, C)». (b) Leyenda de la Fig. 2B: «The hatched outlines delineate the **VL1 and DL4** glomeruli which are not innervated by the lLN2F_b LNs». (c) Nombre: «two "All-But-A-Few" (ABAF) glomeruli LNs» | `~/proyectos/mosca-lecturas/texto/Salman_2026.txt`, línea 4 (texto en una sola línea; re-comprobado contra PMC por el documentalista, l. 3); Resultados y leyenda de la Fig. 2 | 🟢 texto |

**Glomérulos que se sabe que SÍ inerva** (útil como control positivo):
- **DC3.** Barth-Maron 2023, Fig. 3D–G: la Full responde con calcio en DC3 al farnesol (olor privado de DC3). 🟢
- Ninguna de las dos fuentes da una lista completa de glomérulos.

**Lectura del biólogo (mi juicio):**
1. Para Salman, **la falta de ramas en VL1 y DL4 es el criterio de identidad** con el que eligieron la línea, sacado del conectoma FlyWire (Fig. 2A). Además escriben que **hay más de dos neuronas «parecidas a lLN2F» por lóbulo**: confirman que existe un tipo vecino con el que confundirla.
2. La frase de Barth-Maron es una **descripción**, no un recuento por glomérulo. Que no nombre DL4 **no demuestra** que la R78F09 inerve DL4: DL4 es pequeño y la frase puede ser incompleta.
3. **La prueba que lo decide:** en FlyWire, ¿inervan las lLN2F_b (las 4 Full de la red) VL1 y DL4?
   - Si no inervan ninguno de los dos, la descripción de Salman es la del tipo, y la de Barth-Maron es compatible con ella (solo menos detallada).
   - Si inervan DL4, una de las dos líneas no marca exactamente las lLN2F_b, o la definición difiere.
   - Si se usa un sustituto (pares ORN/PN de cada glomérulo), la exclusión debe medirse **en sinapsis de la Full dentro del glomérulo**, con un umbral declarado antes de mirar. Si el sustituto vale, lo decide el matemático.

---
### Añadido por el documentalista (04/12, orden del director; a Dacks no se le vuelve a preguntar)
Las incertidumbres de Salman que no se pueden decidir (colagenasa, LJP, sostén de −60 pA, escala de la corriente del Axopatch 200B con β, sello y puente, sexo y edad, IN 4/IN 5) y cómo acotar el efecto de cada una están en `datos/3b/DATOS.md` §8 (U1–U7). La novedad de fuente: el OSF del artículo (doi 10.17605/OSF.IO/PFBEA) publica exactamente nuestro `ILN2F.rar` (misma sha256), así que los ABF son los publicados. Las cabeceras dicen Axopatch 200B con mando de 20 000 pA/V, que solo es correcto si β = 0,1.
