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

### 1.2 Salman (registros en bruto ABF, `descargas/salman-abf/` y `descargas/salman-abf-5ht/`) — «ILN2F»

| Campo | Valor | Dónde |
|---|---|---|
| Artículo | **No hay artículo** en la biblioteca: son registros cedidos. Laboratorio, fecha de publicación y métodos, **no documentados**. | **?** |
| Equipo | Clampex (pCLAMP, Molecular Devices); protocolos `Opto_odor_stim_new.pro` y `Stims.pro`; cámara de fluorescencia con soma marcado (GFP u otra proteína fluorescente) en las capturas. Es **otro equipo y otro laboratorio** que Barth-Maron (ellos usaban tarjeta National Instruments y MATLAB). | cabeceras ABF 🟢; `ABAF/N5/Capture.PNG`, `ABAF/N7/Capture.PNG` 🟡 |
| ¿In vivo? | Probablemente sí: el protocolo se llama «Opto_odor_stim» (estímulo de olor u optogenético), lo que exige antenas. ⚪ mi juicio. | nombre del protocolo 🟢; conclusión ⚪ |
| Genotipo / línea Gal4 | **No documentado.** «ILN2F» = lLN2F (la Full); qué Gal4 se usó, no consta. | **?** |
| Solución de pipeta, baño, temperatura, vaina, enzima | **No documentados.** | **?** |
| **LJP** | **No se sabe si está corregido ni con qué valor.** Con la solución tipo Wilson sería ≈ −13 mV (Barth-Maron); con gluconato potásico, del orden de −15 mV; con KCl, unos pocos mV (⚪ orden de magnitud, mi juicio). | **?** |
| Muestreo | Escalones: 5 kHz; registros continuos: 50 kHz, filtro de paso bajo 2 kHz desactivado en la captura. | inventario 🟢; captura 🟡 |
| **Corriente de sostén** | **Todos los escalones parten de −60 pA de sostén** (algunos de −55 o −50 pA en ABAF N2 y N4). Los escalones van de −100 a +350 pA sobre ese sostén (series de 10, en pasos de 50 pA; otras series más anchas). **Los registros continuos («Opto_odor»), con sostén 0.** | `holding_dac` y `niveles_por_barrido` del inventario 🟢 (valor de la cabecera; ⚪ no comprobado en la traza que la corriente real fuera esa) |
| Duración del escalón | 0,5 s (alguno de 0,8 s en ABAF N2), barridos de 1 s. | inventario 🟢 |
| Células | ABAF: N1 (solo continuos), N2, N4–N8 (N3 vacía) → **6 con escalones**; 2023-09-18 a 2023-11-22. 5HT-Pre: N1–N8 (2024-05-27 a 06-25) más N9 y N10 «Plus 5HT» (2023-12-18) → **10 con escalones**. Total con escalones: **16**. | inventario 🟢 |
| Serotonina (5-HT) | En la carpeta 5HT solo hay subcarpetas «Pre»/«Pre 5HT»: **registros ANTES de la serotonina**. ⚪ No se puede descartar que N9/N10 («Plus 5HT») tuvieran algo distinto; el nombre de la subcarpeta dice «Pre». | estructura de carpetas 🟢 |
| Dos tandas | ABAF (otoño de 2023) y 5HT-Pre (primavera de 2024): mismo equipo y mismos protocolos, pero **meses distintos** (otras pipetas, otras moscas). Conviene tratar «tanda» como factor. ⚪ | fechas de las cabeceras 🟢 |
| Pista sobre el estado en reposo | Captura de ABAF N5 (registro continuo, sostén 0): voltaje de base ≈ −38 mV (sin saber si lleva LJP corregido), disparos espontáneos que llegan a ≈ +20 mV (≈ 55–60 mV de altura en el soma). | `ABAF/N5/Capture.PNG` 🟡 |
| Pista sobre el sello | Captura de ABAF N7: «Membrane Test», sostén −60 mV, «Hold −49,4 pA». No se ve en qué fase (baño, sello o célula) se tomó: **no usar** como dato. | `ABAF/N7/Capture.PNG` 🟡 |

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
| J1 | Salman ABF | In vivo probable ⚪; Full por nombre de carpeta; pipeta, LJP, temperatura y genotipo **?**; sostén −60 pA en escalones; 2 tandas (2023 y 2024). | **No directamente** (otro laboratorio, otro sostén, LJP desconocido) | — |
| J2 | BM 2023 Fig. 3C | In vivo, R78F09>GFP, aspartato K, LJP −13 corregido, sostén no dicho, corriente de la Full no dicha, n = 1. | — | **No directamente** |
| J3 | 3C + Salman | Los dos de arriba: **umbral en escalas de voltaje distintas** mientras no se sepa el LJP de Salman. | solo con LJP de Salman | — |
| J4 | Salman ABF | Igual que J1. | — | sí (misma fuente) |
| J5 | Wang 2013; O'Dowd 1988 | Ovocito de rana; neurona de embrión en cultivo a temperatura ambiente. | **⚪ de origen 🟢** | **⚪ de origen 🟢** |
| J6 | BM 2023 S6E | In vivo con olor (2-heptanona 10⁻², 2 s), **n = 6** Full, Δ tasa (se resta la basal), Hanning 150 ms; genotipo probable R78F09 ⚪. | misma preparación y laboratorio que la 3C | no |
| Bloque B (R1–R9) | BM 2023 Fig. 3C | Como J2. La corriente que recibió la Full y el sostén **no constan** (de ahí que R6 y R8 «solo informen»). | — | no |
| Bloque S | Salman ABF | Como J1. Nota: los escalones son de **0,5 s** y salen de un voltaje fijado por **−60 pA**, no del reposo libre. | no | — |
| Bloque N (rebote) | Nagel y Wilson 2016, Fig. 7–8 | In vivo, mismo laboratorio y pipeta que BM; vaina quitada; **LN GH298, no Full**; sostén de compensación del sello; −20 pA durante 10 s; LJP **?**. | mismo laboratorio, **otro tipo de LN** | no |
| Bloque N (Seki) | Seki 2010, Tabla 1 | **Cerebro aislado** (sin receptores), baño sin bicarbonato y con más K⁺ y Ca²⁺; sostén a ≈ −50 mV; LJP **?** (probablemente sin corregir); **ninguna clase es la Full**. | **poco comparable** | poco comparable |
| Bloque A | BM 2023 Fig. 2D (intensidades), S6E | In vivo con olor; 2D en voltaje sin disparos y con células distintas en cada concentración. | sí (mismo laboratorio) | no |

### Veredicto del biólogo sobre la comparabilidad

1. **Comparables entre sí (mismo laboratorio, misma pipeta, mismo LJP, in vivo):** Barth-Maron 3C, 2D y S6E, y en el método Nagel y Wilson 2016 (pero con LN que no son Full). 🟢
2. **Salman frente a Barth-Maron: NO comparables tal cual.** Otro laboratorio, LJP desconocido, sostén de −60 pA en todos los escalones (la 3C no declara sostén) y escalones de 0,5 s frente a 3 s. Lo mínimo para ponerlos en la misma escala es saber la pipeta de Salman (y si corrigió el LJP). Esto apoya que H1 (preparaciones distintas) se pruebe como **hipótesis de partida**, no como una rareza. 🟢 hechos / ⚪ conclusión.
3. **Seki 2010: la menos comparable** (cerebro aislado, otra solución, sin LJP declarado y ninguna Full). Si se usa, debe ir con etiqueta y, en mi juicio, solo como orden de magnitud de LN genérica. ⚪
4. **Canales (Wang, O'Dowd):** células de otra preparación; en los modelos, siempre **⚪ de origen 🟢**, con margen igual al rango entre variantes y subunidades (Wang, Tabla 1: la inactivación rápida va de −34 a −52 mV según la combinación). 🟢
5. **Bloque N mide «LN», no «Full».** Si el examen lo usa, mide si el modelo se comporta como una LN del lóbulo, no como la Full. ⚪ (lo decide el matemático en 0.5).
