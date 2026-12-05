# DATOS de partida de la misión 3 bis (Fase 0.2), re-comprobados desde la fuente

*Documentalista, 04/12/2026. Cada número se rehace con un guion de `datos/3b/guiones/` o con una referencia exacta. Nada viene de misiones anteriores: lo antiguo se ha vuelto a leer en el original (§6).*

**Siglas.** LJP = potencial de unión líquida (el error de voltaje que crea el contacto entre la solución de la pipeta y la del baño). R = resistencia de entrada. τ = constante de tiempo. ABF = formato de archivo de los registros de Axon/Clampex. DAC = salida de órdenes del amplificador (la corriente que se manda). Full = LN2F_b. σ_lectura = error de leer o medir el dato. σ_entre_células = variación entre células reales (MISION §2.1).

**Marcas** (MISION §4.5): 🟢 medido · 🟡 leído de figura · ⚪ supuesto o calibrado. Son marcas de ORIGEN. La marca de uso la pone quien use el dato.

**Sellado (DECISIONES M3B-02).** Los VALORES de comprobación (bloques B, S, N y A) NO están aquí. Están en `datos/3b/comprobacion/`, que es una carpeta sellada: los modeladores no la leen hasta la Fase 3. Este archivo solo dice qué existe y dónde. Los valores de ajuste están en `datos/3b/ajuste/`.

**Preparación.** La columna la rellena el biólogo. Su borrador completo está en `datos/3b/preparaciones.md`; aquí se resume en una palabra y se remite a él.

---

## 1. Datos de AJUSTE (MISION §2.2)

| Código | Dato | Valor | Unidad | σ_lectura | σ_entre_células (y cómo) | Fuente exacta | Marca | Preparación (biólogo) |
|---|---|---|---|---|---|---|---|---|
| J1-R | R de entrada de Salman: pendiente de ΔV_ss (voltaje estacionario) frente a ΔI en los escalones negativos | mediana **43** (media 53; rango 20–125; 16 células) | MΩ | < 1 MΩ (ruido; ver `pasivo_por_archivo`) | **DE = 34 MΩ** entre 16 células, medida | ABF «STEPS Stims», canal 0 («INPUT JJ», mV), época C; `ajuste/salman_ajuste.json` → `J1_J3_por_celula.*.R_neg_pendiente_MOhm`; guion `extraer_salman.py` | 🟢 | Salman, ver preparaciones.md §1.2 |
| J1-τ1 | Constante de carga rápida (2 exponenciales; carga media de los negativos) | mediana **1,7** (rango 1,0–7,1); peso de τ1 en la mediana: 0,81 | ms | ver nota (a) | **DE = 1,6 ms** (16 células) | ídem → `tau1_carga_ms`, `peso_tau1_carga` | 🟢 | ídem |
| J1-τ2 | Constante de carga lenta | mediana **66** (rango 15–310) | ms | grande cuando el peso de τ2 < 10 % (nota a) | **DE = 91 ms** (16 células) | ídem → `tau2_carga_ms` | 🟢 | ídem |
| J1-extra | Descarga (al quitar el escalón), τ de 1 exponencial, salto instantáneo (fracción de ΔV_ss en la 1.ª muestra, 0,2 ms) | por célula en el JSON; salto instantáneo: mediana 0,033 | — | — | medida | ídem | 🟢 | ídem |
| J1-Vpre | Voltaje antes del escalón (con el sostén de −60 pA), por célula | mediana **−49,5** (rango −35 a −70; ABAF-N2: **−103**) | mV (escala del archivo; LJP desconocido, §4) | 0,1 | **DE = 16 mV** (con ABAF-N2); medida | ídem → `Vpre_mV_mediana`, `Vpre_mV_por_archivo` | 🟢 | ídem |
| J1-reposo (M3B-23) | Salman: **reposo libre** (sostén 0, registros «Opto_odor_stim_new»): mediana del voltaje con las ráfagas tapadas (`mascaraRafagas` de medidas.js), por célula, y mediana entre células | mediana **−44,3** (17 células: las 16 de escalones + ABAF-N1; rango −67 a −7); con el LJP de −13 supuesto: −57,3 | mV (escala del archivo) | 0,1 | **DE = 17,0 mV** entre células, medida | ABF, canal 1 «10_Vm»; `ajuste/salman_reposo_libre.json`; guion `salman_reposo_libre.py`. **Aviso:** dentro de una misma célula hay archivos con niveles muy distintos (p. ej. ABAF-N2: −14 / −105 / −61 / −63; ABAF-N6 y N8: un archivo a ≈ −7). La regla fija los junta; el desglose por archivo está en el JSON. ABAF-N1 `Spikey.abf` repite `23918041Actual ABAF.abf` | 🟢 de origen, ⚪ de uso: tipo no verificado; LJP −13 supuesto; corriente 0 no comprobable | Salman |
| J2-V0 | 3C: voltaje antes del escalón (toda la ventana: −2,0 a −0,02 s) | **−45,4** (últimos 0,5 s: −45,9) | mV (ya corregido por LJP −13 mV) | 0,16 | n = 1. Sin otras Full con este protocolo. Cotas posibles: la DE de J1-Vpre de Salman (16 mV) o el ruido de la propia traza (DE 1,1 mV). **Decide el matemático** | Barth-Maron 2023, Fig. 3C, traza «Full», pág. 5 del PDF, vector; `ajuste/bm3C_pasivo.json` → `resumen_sin_disparos.mascara_60ms`; guion `leer_3C.py` | 🟡 | in vivo, ver preparaciones.md §1.1 |
| J2-salto | 3C: salto vertical al empezar el escalón | **+17,9** (de −46,3 a −28,3 en ±40 ms) | mV | 0,2 mV; en tiempo ±13 ms (anchura de la pluma ≈ 26 ms) | n = 1 (ídem) | ídem → `flanco_inicio` | 🟡 | ídem |
| J2-subida | 3C: curso del voltaje sin disparos durante el escalón (serie cada 50 ms; mediana 0,2–0,7 s = −24,2; primera mitad −23,4; segunda mitad −24,2) | serie | mV | 0,16 | n = 1 | ídem → `serie_50ms_sin_disparos`, `serie_fina_inicio_escalon`; ventanas de ±40/60/100 ms alrededor de los disparos | 🟡 | ídem |
| J2-ctx | 3C: **duración del escalón dibujado** (barra «1 sec» = 7,197 pt) | **5,98** (la leyenda dice «3-s pulses») | s | 0,03 | — | ídem → `calibracion.duracion_escalon_dibujada_s` | 🟡 | ídem |
| J3-3C | 3C: máximo del voltaje sin disparo en la meseta (quitando ±60 ms alrededor de cada disparo) | **−17,0** (mediana móvil de 10 ms) / −15,5 (columna de 1,4 ms); t = 1,42 s | mV | **0,8** (la mitad de la diferencia entre las dos lecturas) | n = 1 | ídem → `max_sin_disparo_meseta_*` (la máscara de ±40/60/100 ms no lo cambia) | 🟡 | ídem |
| J3-S | Salman: umbral del primer disparo **grande** (≥ 10 mV sobre su umbral; regla de disparo del examen, M3B-04) en el barrido de menor ΔI > 0 que los da; mediana por archivo y luego por célula | por célula: 5HT-N2 −12,07; ABAF-N5 −21,68; ABAF-N7 −11,59; ABAF-N8 −12,27 → mediana **−12,2** | mV (escala del archivo; LJP desconocido) | 1,0 (la fija el matemático) | **DE = 4,9 mV** (entre las células que dan disparos grandes) | `ajuste/salman_ajuste.json` → `J3_S_umbral_primer_disparo_grande`; = `banco/m3b/examen/reales_ajuste.json` → J3-S (coinciden al céntimo) | 🟢 | Salman |
| J4 | Subida del umbral con cada disparo grande (ABAF-N5, la célula que más dispara) | pendiente mediana **+1,04** (IC 95 % 0,76–1,30; 37 barridos con ≥ 3 disparos grandes) | mV/disparo | IC por remuestreo (bootstrap, semilla 20261204) | una sola célula, a propósito (MISION §2.2) | ídem → `J4_subida_umbral_por_disparo`; = `reales_ajuste.json` → J4 | 🟢 | Salman |
| J5-Para | Sodio Para (DmNav): V½ y k de activación, inactivación rápida y lenta, para 3 variantes ± TipE/TEH1 | p. ej. DmNav9-1 sola: activación −29,0 ± 1,1 / 5,5; inactivación rápida −41,4 ± 0,8 / 4,8; lenta −44,5 ± 1,8 / 5,6 (tabla completa en el JSON) | mV | EEM de la tabla | entre ovocitos (12–20) | Wang et al. 2013 PLoS ONE 8:e67551, Tabla 1 (texto PMC, `texto/Wang_2013.txt` l. 108–145; no hay PDF); `ajuste/J5_canales.json` | 🟢 (ovocitos) | ovocito de *Xenopus* |
| J5-OD | Inactivación rápida en neuronas de mosca: V½ y carga; recuperación | V½ = **−40 ± 1**, z = 4,2 ± 0,2 (k ≈ 6,0 mV), n = 15; τ de recuperación a −70 mV = 4,6 ms (1 célula) | mV, ms | EEM de la tabla | n = 15 | O'Dowd y Aldrich 1988 J Neurosci 8:3633, Tabla 1 (pág. 7 del PDF) y Fig. 5B; imagen de comprobación `figuras/odowd1988_tabla1.png` | 🟢 | neuronas de embrión en cultivo, temperatura ambiente |
| J6 | S6E: pico de la Δ tasa media de las Full con olor (2-heptanona 10⁻², 2 s) | **83,0** (techo de las líneas grises, célula más alta: 99,3) | Hz (Δ sobre la basal) | 1,4 | **no medible**: las 6 líneas se solapan en el pico. Cota: célula más alta − media = 16 Hz | Barth-Maron 2023, Suplemento, Fig. S6E «Full LN» (n = **6**), imagen `descargas/registros_full/bm_sup_p7.png` (ráster de 200 ppp); `ajuste/S6E_full.json`; guion `leer_S6E.py` | 🟡 | in vivo |
| J5-cin | Cinéticas del sodio DmNav9-1 (± TipE/TEH1): τ de entrada en la inactivación rápida a −50/−45/−40 mV (Fig. 5B) y τ de recuperación a −120…−40 mV (Fig. 5D), con EEM cuando asoma la barra; niveles finales de las Fig. 5A y 5C (a ojo); **suelo de la inactivación rápida (Fig. 3B, I/Imax a −5 y 0 mV): DmNav9-1 0,096, +TipE 0,079, +TEH1 0,137 (σ_lectura 0,01)**; Tabla 2 (recuperación de la inactivación lenta, 2 exponenciales) y Tabla S1 (entrada en la inactivación lenta) | p. ej. DmNav9-1: τ de entrada 11,5 / 7,75 / 6,5 ms; τ de recuperación 0,96 (−100) a 5,5 ms (−50) | ms (Fig. 5); **s** en las Tablas 2 y S1 (decisión del biólogo, `informes/3b/firma-biologo-A.md`, «Dudas del documentalista»; marca de la unidad ⚪) | 0,03–0,09 ms (2–4 px) | EEM entre ovocitos (n ≥ 10–12) | Wang et al. 2013, PDF abierto descargado el 04/12 a `descargas/articulos/Wang_2013.pdf` (sha256 en el JSON), Fig. 5 de la pág. 9 (ráster), Tabla 2; Tabla S1 en `pdf/Wang_2013_TablaS1.docx`; `ajuste/J5_canales.json` → `Wang2013_cineticas`; guion `leer_wang2013.py`; superposición `figuras/wang2013_fig5_superposicion.png` | 🟡 (figura) / 🟢 (tablas) | ovocito de *Xenopus* |
| G | Geometría de las 4 Full (FlyWire/FAFB): área del soma (esfera con el radio del nodo de soma), área del árbol (troncos de cono), longitud de cable | soma: media **409 µm²** (DE 71; 325–478); árbol: media **67 800 µm²** (DE 5900); cable: **28 600 µm** (DE 950); por célula en el JSON | µm², µm | — (el radio del esqueleto es una estimación de la reconstrucción; con radio constante igual a la mediana, el árbol sale ≈ 34 500 µm²) | DE entre las 4 Full, medida | SWC `descargas/geometria/<root_id>.swc` (navis, nm); correspondencia con el índice de la red: `motor2/datos_red/neuronas_fusion.csv.gz`; `ajuste/geometria_full.json`; guion `geometria_full.py`. Se compara con `superficie_um2` de esa tabla (57 600–61 300 µm²; otra medida) | 🟢 (conectoma) | FAFB, hembra adulta |
| G-glom | Glomérulos de cada Full, medidos por sus parejas: sinapsis con los ORN y los PN uniglomerulares de cada glomérulo (el glomérulo sale del nombre del tipo), en los dos sentidos; casos VL1 y DL4 | recuentos por glomérulo y por Full en el JSON. **Sin conclusión:** el umbral «inerva / no inerva» lo fija el matemático (M3B-13) | sinapsis | recuento exacto del conectoma | 4 Full | `~/jarvis-hud/fly/fusion/salida/conectoma-fusion-todas.bin.gz` (solo lectura) + `motor2/datos_red/neuronas_fusion.csv.gz`; `ajuste/glomerulos_full.json`; guion `glomerulos_full.py` | 🟢 conectoma, indirecto | FAFB |

**(a) Nota sobre las τ de Salman.** Los escalones negativos estándar son pequeños (−50 y −100 pA → de 1 a 6 mV). La τ2 está mal determinada cuando su peso es pequeño (peso de τ1 > 0,9: 5HT-N1, N3, N5, N6, N7, N8 y ABAF-N2). En la descarga, en 3 células, τ2 llega al tope del ajuste (2 s) y queda como «no determinada». Desglose por archivo, con la relación señal/ruido (SNR), en `tau_por_archivo`. Las figuras de las cargas están en `figuras/salman_pasivo_negativos.png`.

**Reglas de extracción de Salman (v2, 04/12, M3B-04).** Las fija la cabecera de `guiones/extraer_salman.py`:
- **Disparo = la definición del examen**, fijada por el matemático en 0.5. Es `detectar()` de `banco/m3b/fase0/salman_leer.py` (huella 7523fa57c534), igual a `banco/m3b/examen/medidas.js` → `detectarSalman()`, copiada literalmente en el guion.
  - Media móvil de 3 muestras.
  - Candidato: máximo local de dV/dt ≥ 2 mV/ms.
  - Pico − pie ≥ 2 mV, con caída ≥ 1 mV en 6 ms; disparo estrecho.
  - Umbral = V en la última muestra con dV/dt ≤ 0,2·máx antes del máximo.
  - Fuera los que nacen 0–10 ms tras el inicio o el fin del escalón.
  - Clase por altura pico − umbral: «pequeño», 2–10 mV; «grande», ≥ 10 mV.
- **Comprobación cruzada:** los 1299 barridos dan **exactamente los mismos disparos** que la lectura del matemático (`comprobacion/matematico/salman_barridos.json`). J3-S y J4 coinciden con `reales_ajuste.json`.
- **La regla v1 queda retirada.** Usaba prominencia ≥ 20 mV y anchura ≤ 10 ms, y perdía disparos grandes porque medía la prominencia desde la base de antes del escalón (revisión `informes/3b/revision-datos-f0.md` §1.2).
- Solo entran los archivos «estándar» (sostén −60 pA y época B −60 pA). ΔI = nivel_C − nivel_B.
- **Pasivo** (igual que la v1; J1 no cambia):
  - escalones negativos con ΔV_ss < −1 mV y sin disparos grandes;
  - R = pendiente con ordenada libre;
  - τ = mediana por célula de los archivos con SNR ≥ 5. Con τ2 en el tope del ajuste, no se usan ni τ2 ni la τ de 1 exponencial de ese archivo.
- La τ de 1 exponencial de 5HT-N7 (64,6 ms) sale de un solo archivo ruidoso: está mal determinada.

**Avisos sobre los registros:**
- En los registros de olor («Opto_odor_stim_new»), el canal «Im_scaled» copia casi siempre el voltaje: **no es corriente** (matemático).
- La base de voltaje salta entre archivos de una misma célula (ABAF-N4: −45 → −58 mV; ABAF-N2: −104 → −58). Por eso se da `Vpre_mV_por_archivo`.

**Ruido de la 3C (`ajuste/bm3C_pasivo.json` → `ruido_DE_mV`: antes 1,09; meseta 1,37; después 1,85 mV). Cómo se midió:**
- **Serie:** la vectorial fina, es decir, el centro (mín + máx)/2 de cada columna de 0,01 pt (≈ 1,39 ms). No es la de 50 ms.
- **Máscara:** ±60 ms alrededor de cada disparo.
- **Ventanas:** antes = desde el inicio de la traza (−2,02 s) hasta −0,02 s; meseta = de 0,2 s a fin − 0,02 s; después = de fin + 0,2 s al final.
- **Cálculo:** cada ventana se parte en trozos de 0,5 s, con paso de 0,5 s. En cada trozo se toma la DE poblacional (dividiendo por n) respecto a la media de ese trozo, y luego la **mediana** de esas DE.
  - Restar la media de cada trozo de 0,5 s equivale a quitar la deriva lenta. No hay otro filtro.
- **Variante «ventana entera»** (DE de todas las muestras no tapadas, sin trozos), que es la definición de `medidas.deSinDisparos`:
  - antes: **1,27 mV** (1343 columnas);
  - meseta: **1,79 mV** (3225 columnas).
- Se rehacen las dos con `python3 -I datos/3b/guiones/ruido_3C_variantes.py`.
- **Decidido por el matemático (M3B-13, examen r6):** valen **1,09 y 1,37 mV**, con la definición de trozos de 0,5 s. La medida del modelo en el examen usa la misma definición. El JSON no cambia.

**Nota sobre J2/R8.** La meseta de la 3C (J2-subida) es la misma magnitud que R8 («meseta en mV», que solo informa en el bloque B). La dejo en ajuste porque J2 la pide. El matemático decide en 0.5 si R8 queda contaminado (M3B-02 c).

---

## 2. Datos de COMPROBACIÓN (MISION §2.3): qué existe y dónde (valores SELLADOS)

| Bloque | Qué | Archivo sellado | Guion | Fuente exacta | Marca | Preparación |
|---|---|---|---|---|---|---|
| B (R1, R3, R4, R5, R7, R9; R6 informa) | 3C: tiempo y pico de cada disparo, antes, durante y después del escalón; recuentos por mitades y por el último 25 %; tasas antes y durante | `comprobacion/bm3C_disparos.json` (+ `comprobacion/figuras/bm3C_disparos_superposicion.png`) | `leer_3C.py` | Barth-Maron 2023, Fig. 3C, pág. 5 del PDF (vector) | 🟡 | in vivo |
| S | F–I de cada célula por clase de disparo (tasa por ΔI, nº de barridos, duración del escalón), totales, reobase por clase, clase de la célula y ΔI del primer disparo grande (declarado contaminado por el matemático) | `comprobacion/salman_comprobacion.json` → `por_celula.*.FI_tasa_Hz_por_dI`, `total_escalon`, `reobase_pA`, `clase_de_la_celula`, `J3_detalle_con_dI` | `extraer_salman.py` | ABF de Salman, 16 células | 🟢 | Salman |
| S | Umbral frente al voltaje previo (media de V en [t_umbral−100, t_umbral−10] ms; pendientes por célula —todos, limpios grandes, limpios pequeños— y cada punto) | ídem → `umbral_vs_previo` | ídem | ídem | 🟢 | ídem |
| S | Rebote al soltar los escalones negativos (disparos en 10–200 ms; despolarización máxima en 0–100 ms) | ídem → `rebote` | ídem | ídem | 🟢 | ídem |
| S | F–I frente a R: R de cada célula junto a su F–I y su reobase | ídem → `R_neg_pendiente_MOhm`, `reobase_pA` | ídem | ídem | 🟢 | ídem |
| N | Rebote tras hiperpolarizar en LN: 8 células × 3 duraciones (0,2, 2 y 10 s), en mV y en disparos/s | `comprobacion/N_nagel2016.json` → `Fig7B` (+ figura) | `leer_nagel2016.py` | Nagel y Wilson 2016 J Neurosci 36:4325, Fig. 7B, pág. 10 del PDF (vector) | 🟡 | in vivo, LN GH298 (no Full) |
| N | Duración de la respuesta a 100 ms despolarizantes, índice de ráfagas y reposo (14 LN) | ídem → `Fig8CDE` | ídem | ídem, Fig. 8C–E, pág. 11 | 🟡 | ídem |
| N | Umbral, R, amplitud y semianchura del disparo, posthiperpolarización, adaptación y acomodación (4 clases de LN) | `comprobacion/N_seki2010_tabla1.json` (+ imagen de la tabla) | `transcribir_tablas.py` | Seki et al. 2010 J Neurophysiol 104:1007, Tabla 1, pág. 2 del PDF | 🟢 (tabla) | cerebro aislado, LN no Full |
| A (A2-grad, A2-cel) | Δ voltaje de cada Full frente a la concentración de 2-heptanona (10⁻⁶, 10⁻⁴, 10⁻²): 13 líneas (6 con los tres puntos y 7 solo con 10⁻⁴ y 10⁻²), media dibujada | `comprobacion/bm2D_full.json` (+ figura) | `leer_2D.py` | Barth-Maron 2023, Fig. 2D fila LN2F_b, pág. 4 del PDF (vector) | 🟡 | in vivo |
| A (A2-grad) | Las tres concentraciones (dilución en aceite de parafina): 10⁻⁶, 10⁻⁴, 10⁻²; leyenda n = 6, 14, 17 | — (son de la leyenda) | — | leyenda Fig. 2D, pág. 4 | 🟢 | — |
| A (A3, informa) | S6F: cociente estacionario/pico de las Full | **no extraído** (§7) | — | Suplemento, Fig. S6F | — | — |

La **traducción de las tres concentraciones a tasa de los receptores** (A2-grad) no es un dato de esta lista: necesita datos de los receptores con 2-heptanona y la decide el biólogo o el técnico, con su fuente. Ver §7.

---

## 3. Inventario de los ABF de Salman

`datos/3b/salman_inventario.json` (guion `inventario_salman.py`): los 122 archivos de las dos tandas, con protocolo, barridos, muestreo, canales, sostén, épocas del DAC y fecha.
- `ABAF/N1/Spikes.abf` no se puede leer (ABF1 con datos en coma flotante; pyabf no lo admite).
- ABAF N3 está vacía.
- Hay 16 células con escalones: ABAF N2, N4–N8 y 5HT N1–N10 (solo las carpetas «Pre»).
- En los resúmenes entran 133 archivos de escalones; de ellos son estándar todos menos 6 de ABAF-N2/N4, que se listan en `archivos_no_estandar`.

## 4. Potencial de unión (LJP) de cada fuente, para poner Salman y la 3C en la misma escala

| Fuente | LJP | Dónde | Estado |
|---|---|---|---|
| Barth-Maron 2023 (3C, 2D) | **Ya corregido, −13 mV**: «Recorded voltages were corrected for a liquid junction potential of −13 mV» | STAR Methods, Electrophysiology, pág. e4 (texto l. 1665) | 🟢 comprobado |
| Salman (ABF) | **No se dice si está corregido.** Lo que el artículo sí da es la pipeta: K-aspartato 140, KCl 1, HEPES 10, EGTA 0,5, Na₃GTP 0,1 y MgATP 4 mM, pH 7,3 (casi la de Barth-Maron). La palabra «junction» no aparece en el texto. Las cabeceras ABF no llevan comentario. | Salman et al. 2026, J Neurophysiol, doi 10.1152/jn.00571.2025, Métodos (**re-comprobado en PMC13361993, 2026-12-04**; texto en `~/proyectos/mosca-lecturas/texto/Salman_2026.txt`, HTML en `descargas/articulos/`) | pipeta 🟢; corrección del LJP **no comprobable** |
| Nagel y Wilson 2016 | No se menciona | texto completo | no comprobable |
| Seki 2010 | No se menciona | texto completo | no comprobable |

Si Salman usara la misma pipeta que Barth-Maron, la corrección sería de −13 mV. Esto es un supuesto ⚪, no un dato. Lo decide el matemático en 0.4 como parámetro libre o como banda.

## 5. Respuestas al matemático (04/12)

1. **Fuente de Salman:** ahora sí la hay. Es Salman et al. 2026, re-comprobado en PMC el 04/12 (§4): da la pipeta, pero no dice si el LJP está corregido.
   - Dos cosas del artículo que no casan con los ABF, que solo se informan: dice «without clamping Vm to a fixed holding potential», pero las cabeceras dan un sostén de −60 pA; y dice «room temperature», sin cifra.
   - Sí casan los escalones: «10 current-clamp steps, ranging from −100 pA to 350 pA».
2. **ΔI en los escalones:** confirmado, ΔI = nivel_C − nivel_B; las épocas son absolutas (sweepC lo enseña). Normalmente B = −60, así que ΔI = nivel − (−60).
   - Excepciones: ABAF-N2 23919004 (B = −80); ABAF-N4 23n08033 (sostén −55, B −60), 23n08034–36 (−50/−50) y 23n08037 (−50/−60); ABAF-N2 23919018 (sostén −50).
   - 3 archivos de ABAF-N2 (23919016–18) tienen escalón de **0,8 s**.
   - **No hay canal de corriente grabado**: ΔI es la orden, no la medida.
3. Datos listos el 04/12: ver el HITO en `.sync/eventos.log`. Regenerados con la regla de disparo del examen (M3B-04) el mismo día.

## 6. Digitalizaciones antiguas (`figuras/`): veredicto, archivo por archivo

Se volvieron a leer en el vector del PDF con guiones nuevos e independientes (§1–2) y se compararon:

| Archivo antiguo | Veredicto | Con qué dato |
|---|---|---|
| `figuras/bm3C.json` | **Coincide** dentro de σ_lectura. Calibración idéntica (1,74893 mV/pt; barra 7,197 pt/s). Voltaje de partida −45,32 frente a −45,40. Los disparos coinciden dentro de σ_lectura (el detalle de la comparación es de comprobación y no se da aquí). **No se usa**: lo sustituyen `ajuste/bm3C_pasivo.json` y `comprobacion/bm3C_disparos.json`. | `leer_3C.py` |
| `figuras/bm3C_calibracion.json`, `bm3C_bruto.json` | Coinciden (mismas marcas y flancos; inicio de la corriente 486,13 frente a 486,23 pt, una diferencia de 14 ms). No se usan. | ídem |
| `figuras/bm3C_jpeg.json`, `bm3C_jpeg_traza.npz` | **No comprobable**: la fuente es un JPEG fuera de la lista blanca (`mosca-lecturas/patchy/figs_bm/`). No se usa. | — |
| `figuras/bm3C_saltos.json` | Análisis derivado con una regla de la misión 3 (`banco/examen/reglas/…`). No se usa; lo sustituye `flanco_inicio`, con su límite de resolución declarado. | — |
| `figuras/bm3C_traza_vector.npz`, `bm3C_vertices.npy`, `bm3C_columnas_19ms.npy`, `bm3C_patchy_mid.npz` | Intermedios binarios (el último es de la Patchy). No se usan. | — |
| `figuras/bm2D.json` | **Coincide**: las 13 células, a ≤ 0,02 mV. La media dibujada a 10⁻⁴ sale 10,74 frente a 10,64 (por el codo de la línea gruesa). **No se usa**: lo sustituye `comprobacion/bm2D_full.json`. | `leer_2D.py` |

Figuras de superposición:
- Ajuste: `figuras/bm3C_superposicion.png` y `figuras/S6E_superposicion.png`.
- Comprobación (selladas): `comprobacion/figuras/bm3C_disparos_superposicion.png`, `bm2D_superposicion.png`, `nagel2016_7B_superposicion.png` y `nagel2016_8CDE_superposicion.png`.

## 7. Lo que no se pudo comprobar (y por qué)

1. **LJP de Salman.** Salman et al. 2026 da la pipeta, pero no dice si el voltaje está corregido (§4).
2. **La corriente real de Salman.** No se grabó canal de corriente: solo está la orden del DAC. La escala del DAC y el equilibrado del puente no son comprobables.
3. **Qué corriente recibió la Full en la 3C.** La leyenda da 50, 75, 100 y 125 pA para la Patchy. De la Full dice solo «an example response».
4. **Duración del escalón de la 3C.** La figura dibuja 5,98 s según su barra de escala; la leyenda dice 3 s. Se informa de las dos cosas y no se interpreta.
5. **σ_entre_células de la 3C** (n = 1). Solo se dan cotas (J2-V0). La decide el matemático.
6. **σ_entre_células del pico de S6E.** Las 6 células se solapan en el pico; solo hay una cota de +16 Hz. Además, la ventana del histograma de tasa no se dice en el pie (el biólogo cita una Hanning de 150 ms en los métodos; queda por confirmar en el texto del suplemento, que no está en `pdf/`).
7. **Fig. 2D: células sin línea.** La leyenda dice n = 6, 14 y 17, pero hay 13 líneas. Las células con un solo punto no dibujan línea y no se pueden recuperar.
8. **S6F** (cociente estacionario/pico): no se ha extraído todavía. Es de A3, que solo informa. Pendiente si alguien lo pide.
9. **Wang 2013.** La unidad de las τ de las Tablas S1 y 2 no está comprobada en la fuente; el biólogo la fija en segundos por el protocolo (`informes/3b/firma-biologo-A.md`). En la Fig. 5D, DmNav9-1 a −120 mV queda tapado por otro símbolo. El suelo de la inactivación rápida solo existe para DmNav9-1 (Fig. 3B): el de DmNav26 y DmNav22 no es comprobable.
10. **Traducción de las concentraciones de la 2D a tasa de los receptores.** No es un dato publicado para la Full. Hace falta una fuente de las respuestas de los receptores a la 2-heptanona; propuesta: la busca el biólogo.
11. **`ABAF/N1/Spikes.abf`.** Ilegible con pyabf (ABF1 en coma flotante); N1 no tiene escalones, así que no afecta a J1–J4 ni al bloque S.

## 8. Incertidumbres de Salman que no se pueden decidir (04/12; Dacks: no volver a contactar, orden de Alberto)

Fuentes públicas revisadas, sin cuentas:
- Salman et al. 2026 (PMC13361993, Métodos, «Data Availability»).
- El OSF del artículo, doi 10.17605/OSF.IO/PFBEA, Fig. 3: «ILN2F.rar» tiene **la misma huella sha256 (26f962a5…08de)** que nuestro `descargas/salman-abf/ILN2F.rar`, así que nuestros ABF son los publicados. «Current Clamp analysis.xlsx» solo trae números, sin rótulos ni metadatos; está **SELLADO** en `datos/3b/comprobacion/salman-osf/` (puede llevar resultados del bloque S; nadie lo analiza antes de la Fase 3; ver su LEEME).
- El GitHub adacks/Salman-et-al: solo un guion de imagen de calcio.
- Las cabeceras ABF.
- No he encontrado otro trabajo público del laboratorio Dacks con registros de célula entera en esta preparación.

| # | Qué | Lo que dicen las fuentes | Estado | Cómo acotar su efecto (propuesta) |
|---|---|---|---|---|
| U1 | Colagenasa sobre el soma | El artículo dice que se limpió el tejido con colagenasa IV al 2 % en una pipeta. Dacks, en correo, dice que no. | **Contradicción, no decidible** | Correr cada candidato con y sin una fuga extra en el soma (daño) que lleve R desde su valor hasta, por ejemplo, la mitad; si el veredicto en J1/S cambia, se declara. |
| U2 | LJP aplicado o no en los ABF | El artículo da la pipeta (K-aspartato, casi la de Barth-Maron), pero no habla de corrección. Las cabeceras no la registran (fInstrumentOffset = 0, fSignalOffset = 0). | **No decidible** | Las dos ramas, 0 y −13 mV (ya lo prevé el examen: «el modelo resta su LJP declarado, 0 o −13»). |
| U3 | El sostén de −60 pA de los escalones | El artículo dice «without clamping Vm to a fixed holding potential». La cabecera de los escalones da fDACHoldingLevel = −60 y la época B = −60; la de los registros de reposo, 0. | La ORDEN de −60 pA es segura (🟢 cabecera); que la corriente fuera esa, no (U4) | Comparar el voltaje previo de los escalones (J1-Vpre, mediana −49,5 mV) con el reposo libre (J1-reposo, −44,3 mV), célula a célula: la diferencia, dividida por 60 pA, da una R «del sostén» que se puede contrastar con J1-R. Es una prueba barata, sin simular, y de ajuste; propuesta para el matemático. |
| U4 | Escala de la corriente (amplificador y puente) | Las cabeceras dicen **Axopatch 200B** (código de telégrafo 15). Escalones: fDACScaleFactor = 20 000 pA/V, ganancia de telégrafo 100, filtro 1 kHz. En el 200B, la sensibilidad del mando externo en pinza de corriente es 2/β nA/V: 20 000 pA/V corresponde a **β = 0,1**. El β real del amplificador no queda grabado. Resistencia de acceso y capacidad en el telégrafo: 0 (no registradas). No hay canal de corriente. | **No decidible.** Si el amplificador estaba en β = 1, la corriente real sería **10 veces menor** y R, 10 veces mayor (≈ 430 MΩ en vez de 43). | Juzgar J1 en las dos escalas (×1 y ×0,1). Lo que dé cada escala se contrasta con datos independientes de la corriente: τ y área de FlyWire (geometría G, C ≈ área × Cm) y la prueba de U3. Lo decide el matemático. |
| U5 | Sello, equilibrado del puente y capacidad | Nada en el artículo ni en las cabeceras. La única pista medida: el salto instantáneo al empezar el escalón es ≈ 3 % de ΔV_ss (J1-extra), así que la caída en la resistencia en serie sin compensar es pequeña frente a la membrana. | **No decidible** (cota: salto instantáneo) | Se usa el salto instantáneo como cota superior de la resistencia en serie sin compensar. |
| U6 | Sexo y edad | El artículo junta machos y hembras en las imágenes de calcio; para la electrofisiología no lo dice. Edad: no consta. | **No decidible** | Se declara; sin efecto que se pueda acotar con los datos. |
| U7 | IN 4 / IN 5 | Planos en todos los registros de olor. El artículo dice que la válvula la movía un TTL desde MATLAB, que no se grabó. | **Sin marca de olor** (`comprobacion/identidad/olor_metadatos.json`) | Los registros de sostén 0 pueden contener olor sin marcar: el reposo libre (J1-reposo) lleva este aviso. |
