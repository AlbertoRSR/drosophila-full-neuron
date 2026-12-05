# Juez externo biofísico: los 11 números libres de full-A2 — 04/12/2026

*Juez independiente (modelos Hodgkin-Huxley en cable, canales de insecto). No he abierto datos de comprobación ni resultados de bloques B, S, N, A o R. No he tocado ningún archivo del equipo.*

*Siglas. HH = Hodgkin-Huxley (modelo de canales con compuertas). Kdr = potasio retardado, el que repolariza el disparo. Na = sodio. Cm = capacidad de la membrana por unidad de área. Rm = resistencia de la membrana. τ = constante de tiempo. LN = neurona local del lóbulo antenal. AIS = segmento inicial del axón, donde suele nacer el disparo. «Pliegue» = punto en el que el reposo deja de existir o deja de ser estable. Marco con [C] lo que he comprobado hoy en la fuente y con [R] lo que cito de memoria, sin comprobar.*

## Recomendación (para leer primero)

**La (c), con un añadido.** A2 corre fuera de concurso, como propone el equipo. Pero antes de la Fase 3 hay que hacer una comprobación barata, solo con cuentas ligeras y sin corridas de cola, porque **el 11 está mal medido, no inflado a propósito**:
- la sensibilidad se midió en full-A, no en A2;
- el margen de Cm es demasiado ancho para lo que la física permite.

Si con esa comprobación A2 baja a ≤ 8, **no se rebautiza**: se presenta un A2′ con su plan y su firma. No recomiendo la (a): una penalización de AIC no recoge el problema real, que es el sodio. Tampoco la (b) por decreto, que sería cambiar la regla para que el modelo quepa.

## 1. ¿Es real que el modelo dependa tanto del Kdr y de Cm?

Es real **en este modelo**. Pero es sobre todo síntoma de tres cosas mal planteadas, no una propiedad de la Full.

**a) Un solo potasio hace dos trabajos.** El Kdr de A2 (n⁴∞ de Boltzmann, V½ −10 mV, k 9, sin inactivación; `modelo.js`, `parametros.json`) tiene un pie ancho por debajo del umbral. Lo he calculado con los números del modelo:

| Voltaje | Parte abierta del Kdr | Conductancia del Kdr (150 nS) |
|---|---|---|
| −24 mV (meseta) | 17 % | **25,7 nS** |
| −45 mV | 2 % | 2,9 nS |
| −59 mV (reposo de A2) | — | 0,65 nS |

Toda la fuga de la célula suma **22,9 nS** (área 59 471 µm², Rm 26 kΩ·cm²). En la meseta, por tanto, **el Kdr pesa más que toda la membrana pasiva**. De ahí salen los ≈ 1,8 nA que pide la meseta, frente a 262 pA sin Kdr (familia-A.md §4.2).

El Kdr hace así de repolarizador y, a la vez, de fuga escondida bajo el umbral. Por eso su pendiente k mueve J2-V0, y con V½ −14 o k 12 «no hay solución»: el pie del Kdr cortocircuita la célula.

Un Shab real no es así:
- en la motoneurona MN5 de mosca adulta, registrada en su sitio, la corriente sostenida empieza a activarse hacia −50 mV y no se inactiva (Ryglewski y Duch 2009, J Neurophysiol 102:3673, Fig. 2E–F; 24 °C) [C];
- en los fotorreceptores, el Shab se inactiva despacio, en cientos de ms (Vähäsöyrinki et al. 2006, J Neurosci 26:2652) [R para la cifra].

Ninguna de las dos da el pie del Kdr en una LN.

**b) La regla que fija g_Kdr acopla g_Kdr con la forma.** La regla es «el mínimo de la rejilla que repolariza en ≤ 5 ms». Con τ_n ×2 o V½ −14, g_Kdr salta al borde de la rejilla. Parte de los «sin solución» puede deberse a los límites de la rejilla (g_Na 150–300 nS; g_Kdr con tope), y no a la física. Nadie ha comprobado si se resuelven ampliando las rejillas.

**c) A2 reposa al borde de un pliegue, y ese pliegue lo crea el sodio de ovocito.**
- El autovalor del reposo es −0,002/ms, y con E_fuga −64,4 mV el reposo ya es inestable (`parametros.json`, origen de E_fuga).
- La inactivación lenta de DmNav22 (V½ −49,2 mV, k 3,7) deja disponible el 93 % del sodio a −59 mV, el 26 % a −45 mV y el 0,1 % a −24 mV.
- Cerca de un pliegue, todo número que mueva la curva corriente-voltaje del reposo saca al modelo de su sitio. Por eso la prueba de sensibilidad **mide sobre todo lo cerca que está el pliegue**, más que una dependencia propia del Kdr.

Ese mismo sodio explica el bloqueo con el olor (J6 9 Hz, z −4,6; familia-A.md §11–§15) y la J3-S 14 mV por debajo. Es el fallo principal del modelo. El recuento es un fallo secundario.

[R] En ovocito, los canales de sodio sin sus subunidades auxiliares suelen mostrar una inactivación lenta exagerada respecto a la neurona. Es un motivo más para desconfiar de s∞ como propiedad de la Full.

**d) El sitio del sodio.**
- En la mosca, Para se concentra en un segmento parecido al AIS, distal a donde se unen las dendritas, y no en el soma (Ravenscroft et al. 2020, J Neurosci 40:7999) [C, resumen].
- En las PN, el disparo visto desde el soma mide solo 5–15 mV, y el mejor ajuste lo hace nacer al principio del axón (Gouwens y Wilson 2009, J Neurosci 29:6239) [C].

El bloque «soma + neurita + tronco» de A2 se fundió por ser isopotencial **en pasivo, es decir, para señales lentas**. Para el arranque del disparo (de 0,1 a 1 ms) puede no serlo. Es una posible causa de que J3-S quede baja que no se ha probado: la variante uniforme no es la misma prueba.

**Cm, en concreto.**
- A Cm 2,6 el modelo «no tiene solución». En parte es porque las conductancias van en nS absolutos y no en densidades: subir Cm sin escalar g_Na y g_Kdr exige más sodio del que cabe en la rejilla.
- Además, el margen 0,8–2,6 está mal escogido (§2).

## 2. ¿Hay datos para fijar los números 7–11 de forma honrada?

| Número | Dato publicado | ¿Permite fijarlo? |
|---|---|---|
| **Cm (10)** | El margen 0,8–2,6 sale de **solo 3 PN** ajustadas sobre reconstrucciones de confocal: 2,6, 1,5 y 0,8 (Gouwens y Wilson 2009, Tabla 1) [C]. Los propios autores atribuyen las diferencias en parte a que la morfología del modelo no coincide con la real [C]. Una Cm alta en un ajuste suele estar compensando un área mal medida. La Cm específica medida directamente es 0,9 µF/cm², igual en varias clases de neurona, una «constante biológica» (Gentet, Stuart y Clements 2000, Biophys J 79:314) [C]. En mosca, MN5 usa 1,15 µF/cm² en su modelo, con 127 pF medidos en el soma (Ryglewski y Duch 2009) [C]. | **Sí.** A2 usa el área de la malla de microscopía electrónica de FlyWire. El margen físico honrado es ≈ **0,9–1,3**, dejando sitio al error de la malla. 0,8 ya sale robusto; falta medir 1,3. **Lo más probable es que deje de contar.** |
| **τ_Na (11)** | Salman se registró a ≈ 22 °C y O'Dowd a ≈ 21,6 °C (`preparaciones.md`). La temperatura de la 3C no consta. | **En parte.** ÷1,4 equivale a unos +3 °C (con Q10 ≈ 3). Por temperatura sola, el margen podría estrecharse a ×/÷1,2. Pero la escala 1,4 también cubre la diferencia entre ovocito y neurona, que ningún dato estrecha. Además, cuenta solo porque J4 «no se puede medir», y J4 ya era un interruptor (familia-A.md §4.3). Que pueda dejar de contar es dudoso. |
| **Kdr V½, k y τ_n (7–9)** | **No hay medida de potasio en ninguna LN de mosca** (lo confirmo con la búsqueda). Lo más cercano: Peng y Wu 2007 (neuronas de embrión en cultivo; solo V½); MN5 en su sitio (solo cualitativo: activa hacia −50 mV, no inactiva, 24 °C) [C]; células de Kenyon en cultivo (Gasque et al. 2006, J Neurosci 26:2556) [R]; neuronas del lóbulo antenal de *Manduca* y de abeja en cultivo (Mercer y Hildebrand 2002; Grünewald 2003) [R]. | **No.** Tomar un juego completo de otra preparación sería otra elección más, con márgenes igual de anchos. Esto solo lo arregla el dato 3 bis de `datos-que-faltan.md`. |

**Balance:** con datos publicados y de forma honrada, se baja **de 11 a 10, y quizá a 9**. Nunca a 8 si el Kdr sigue igual.

**Aviso:** el 11 se midió en full-A. Por lo dicho en §1c, A2, que está más cerca del pliegue, podría dar **más de 11**. Coincido con el revisor: hasta medirlo, debe escribirse «≥ 11 (medido en full-A)».

## 3. ¿Merece la pena un A2′ con ≤ 8?

**Solo si ataca el sodio y el pliegue, no el recuento.** Un A2′ que solo cambie el potasio tendría la misma dependencia, como dice el modelador A en familia-A.md §10, y estoy de acuerdo. Lo que yo haría, en este orden y con cuentas ligeras (0 corridas de cola) antes de pedir nada:

1. **Repetir la sensibilidad en A2**, no en full-A, con las rejillas de g_Na y g_Kdr ampliadas. Así se distingue «sin solución por la física» de «sin solución por el borde de la rejilla».
2. **Cm con el margen físico 0,9–1,3**, con g_Na y g_Kdr expresados como densidades, de modo que escalen con el área y no con Cm. El cambio se declara y se firma (biólogo y matemático) **antes** de mirar el resultado.
3. **Un único desplazamiento de las curvas del Na**: la opción b de M3B-06, que suma 1 número libre y la decide el listón de BIC. Ataca a la vez J3-S (los −14 mV) y el pliegue: si la inactivación lenta queda más a la derecha, el reposo se aleja del pliegue.
4. **Con el reposo lejos del pliegue, volver a medir el Kdr.** Mi hipótesis, que se puede refutar: buena parte de la dependencia de V½ y k desaparece, porque deja de haber un borde que cruzar.

**Cuenta posible del A2′:**
- de partida, 6 + desplazamiento del Na = 7;
- si Cm, τ_Na y dos de los tres números del Kdr dejan de contar, queda en **8**;
- si no, 9–10, y entonces queda claro que no cabe.

Coste: el que ya estimó el matemático (≈ 8 corridas×semilla de montaje más la revisión), solo si los pasos 1–4 en cuentas ligeras dan ≤ 8. **Riesgo:** que el desplazamiento del Na no baste para J6, cosa que creo probable. Pero aun así informa más que el A2 actual.

## 4. Veredicto

- **(c) ahora**, con la marca «≥ 11, medido en full-A».
- **(a), no.** Deja competir en la puerta y en los bloques a un modelo cuyo fallo principal, el sodio de ovocito, no es lo que la penalización castiga.
- **(b), solo por el camino del §3** (diagnóstico barato y luego A2′ con su plan), nunca quitando números de la cuenta.
- **Dato más rentable para Alberto:** el n.º 3 de `datos-que-faltan.md`, el sodio de la Full. Pesa más que el 3 bis (el potasio).

*Fuentes comprobadas hoy:*
- Gouwens y Wilson 2009, https://pmc.ncbi.nlm.nih.gov/articles/PMC2709801 (Tabla 1; tamaño del disparo en el soma; sitio de nacimiento del disparo).
- Gentet et al. 2000, https://pmc.ncbi.nlm.nih.gov/articles/PMC1300935.
- Ryglewski y Duch 2009, https://pmc.ncbi.nlm.nih.gov/articles/PMC2804405 (Fig. 2; Cm de MN5; temperatura).
- Ravenscroft et al. 2020, https://pmc.ncbi.nlm.nih.gov/articles/PMC7574647.
- Vähäsöyrinki et al. 2006, https://pmc.ncbi.nlm.nih.gov/articles/PMC6675149 (solo el resumen).

*Cuentas del §1 hechas con los números de `modelos/full-A2/parametros.json`.*
