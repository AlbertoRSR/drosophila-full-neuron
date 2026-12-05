# Firma del biólogo · plan de la familia C (Fase 0.7) — 04/12/2026

*Revisión pieza a pieza de `informes/3b/plan-C.md`. Pregunto, para cada término: ¿existe en la célula?, ¿de qué preparación sale su número?, ¿está bien marcado? Fuentes de `~/proyectos/mosca-lecturas/`; preparaciones en `datos/3b/preparaciones.md`; certezas en `informes/3b/mecanismos.md`.*

**Resumen:** firmo todos los términos, varios con condiciones. **Sin vetos.** Hay tres correcciones: el margen de E_Na; los pesos 0,81/0,19 de la inactivación lenta, que solo están medidos a −120 mV; y el término de unión eléctrica, que no tiene base en la Full (puede estar en el contrato, pero con valor 0 mientras no haya dato). Respondo a tus dos preguntas (sodio en el árbol y temperatura) en Q1 y Q2.

| Término | ¿Existe en la célula? | Número y preparación | Veredicto |
|---|---|---|---|
| C_s, C_d | Sí: soma colgado de una neurita; el árbol llena el lóbulo (F1; las LN no tienen axón: Barth-Maron 2023, l. 140–141) | Áreas de FlyWire 🟢 × Cm ⚪ | **Firmado.** Margen de Cm **0,8–2,6 µF/cm²** (Gouwens y Wilson 2009, Tabla 1: 0,8; 1,5 y 2,6 en tres PN de la mosca). |
| τ_m común | Sí (fuga de reposo); la uniformidad es un supuesto ⚪ | J1, J2 | **Firmado**, con las condiciones de Q4. |
| g_c (neurita) | Sí: cuello real del soma | ⚪ calibrado | **Firmado.** Recomiendo contrastarlo con el radio y la longitud de la neurita en FlyWire (comprobación barata, no es un número más). |
| E_L | Sí | J2-V0 | **Firmado con nota:** J2-V0 está medido con el sello puesto; E_L y g_reg solo se fijan juntos. Hay que declararlo en ESTADO-3B al calibrar. |
| g_reg, E_reg = 0 mV en el soma | Sí: sello o fuga del electrodo (Gouwens y Wilson 2009, Fig. 7; E_sello = 0 mV en su modelo) | De molestia | **Firmado.** El sostén de −60 pA de los escalones de Salman va en el protocolo, no en g_reg. |
| m∞ instantánea | Sí: activación de Para (la Full dispara, F4) | Wang 2013, Tabla 1, «⚪ de origen 🟢» | **Firmado.** Que la activación sea instantánea es una aproximación ⚪ aceptable: la activación es mucho más rápida que la inactivación (en neuronas de embrión, el tiempo hasta el pico baja con el voltaje y está en la escala del milisegundo: O'Dowd y Aldrich 1988, Fig. 4A, 🟡 sin digitalizar). |
| h, h∞, τ_h | Sí | O'Dowd y Aldrich 1988, Tabla 1 (neuronas de embrión en cultivo, ≈ 21,6 °C): V½ −40 ± 1 mV, z = 4,2 (k ≈ 6,0 mV); recuperación a −70 mV con τ = 4,6 ms (Fig. 5) 🟢 (cifras comprobadas); Wang 2013, Fig. 5 (ovocito). «⚪ de origen 🟢» | **Firmado.** Nota: O'Dowd usa prepulsos de 500 ms y Wang de 100 ms; la diferencia entre las dos curvas va al margen. |
| s = 0,81·s_a + 0,19·s_b | Sí: inactivación lenta de Para, con dos tiempos de recuperación | Wang 2013, Tabla 2: 0,23 s (81 %) y 5,1 s (19 %) **en segundos** (decisión de unidades, abajo); entrada τ ≈ 3,6 s a −10 mV (Tabla S1) | **Firmado con corrección:** los pesos y los dos tiempos se midieron **solo** al recuperar a −120 mV tras 60 s a −10 mV. Usarlos fijos a todos los voltajes es un supuesto ⚪, y su dependencia del voltaje es otro supuesto. Los dos van a la sensibilidad. Si se usa la variante con TEH1, los pesos cambian a 0,59/0,41 y el tiempo lento a 7,1 s (Tabla 2). |
| ΔV_Na (un solo desplazamiento de todas las curvas) | Representa variante, subunidad y preparación: con base (Q3) | Libre, margen del rango de la Tabla 1 | **Firmado.** Es una de las formas admitidas en Q3. Aviso biológico: los desplazamientos reales **no son iguales** para todas las curvas. Con TEH1 y DmNav9-1, la activación se mueve −12 mV, la inactivación rápida −10 mV y la lenta −16 mV (Tabla 1). Un desplazamiento común es una aproximación ⚪; con un margen de ±15 mV lo cubre. |
| ḡ_Na en el árbol | Sí; dónde está el sodio tiene base (Q1) | Libre | **Firmado.** |
| E_Na ≈ +50 mV | Sí | Baño 🟢; Na⁺ interior sin dato | **Firmado con corrección:** con ≈ 130 mM de Na⁺ fuera y 5–15 mM dentro, E_Na queda en ≈ +55 a +83 mV, y junto a la pipeta (≈ 1,5 mM de Na⁺) llega a ≈ +113 mV (nota común). +50 queda **por debajo** del rango: margen **+55 a +113 mV**. |
| Plantilla del disparo (≈ 0,6 ms), V_pico, V_r | Representan el pico del sodio y la repolarización por potasio (Kdr: Shab y otros, grado C en la mosca; ninguna medida en LN) | ⚪ | **Firmado como supuesto.** Para el margen: la semianchura del disparo de LN en el soma es de 1,86–2,12 ms (Seki 2010, Tabla 1, cerebro aislado, otras clases de LN) 🟢. En el árbol puede ser más estrecho, pero 0,6 ms queda lejos: que la sensibilidad llegue hasta ≈ 2 ms. |
| ρ_h, ρ_s calculados con la cinética | Sí (cada disparo inactiva sodio) | Derivados de τ_h y de la entrada lenta | **Firmado** (no son libres si salen de verdad de la cinética fijada). |
| Fracción de sodio que no se inactiva | No está en el plan | Wang 2013, Fig. 2A: corriente persistente ≈ 10 % (duda 2 del documentalista, abajo) | **No se exige.** Si la añades, es una pieza con su control y margen 0–14 %. |
| I_sin, ruido en el árbol; electrodo y sello en el soma | Sí: entradas en las ramas (F2, F3); la pipeta, en el soma | Anatomía | **Firmado.** |
| I_gap en el árbol | **Sin dato en la Full** (G4 de `mecanismos.md`): solo hay uniones eléctricas en LN excitadoras, por *shakB* (Yaksi y Wilson 2010; Huang 2010) | — | **Firmado solo como entrada del contrato, con valor 0** mientras no haya dato. |
| Rs·Cp del electrodo (contingente, §1.2) | Artefacto posible del registro, no de la célula | — | **Tiene base como sospecha:** no consta si el puente estaba equilibrado en Salman, y los escalones están a 5 kHz (≈ 8 muestras en 1,7 ms). Lo he añadido a `datos-que-faltan.md` (punto 1: el Membrane Test y el ajuste del puente). Como dices, si se añade mirando datos, cuenta. |
| Predicción P1 (rebote con dos tiempos) | El rebote existe en todas las LN probadas y crece con la duración (Nagel y Wilson 2016, Fig. 7; GH298, no Full) | — | Biológicamente bien planteada. Un apunte: la recuperación a −60 mV no está medida (Wang solo a −120 mV); la forma que predices es ⚪ en la escala de tiempo. |

## Correcciones (qué hay que cambiar en el plan)
1. **E_Na:** margen +55 a +113 mV (no +50).
2. **Cm:** margen 0,8–2,6 µF/cm².
3. **Pesos 0,81/0,19 y tiempos de la inactivación lenta:** son de −120 mV; a otros voltajes, ⚪ con sensibilidad.
4. **I_gap = 0** en la Full mientras no haya dato.

## Respuestas del biólogo a las preguntas abiertas (las mismas en las tres firmas)

**Marcas:** 🟢 medido · 🟡 leído de figura · ⚪ supuesto o «mi juicio». **Certeza para la Full** (como en `mecanismos.md`): A medido en la Full · B en LN de la mosca · C en otras neuronas de la mosca o en otro insecto · D sin fuente.

### Q1. ¿Tiene base que el sodio esté en el árbol de una LN sin axón?
**Sí, como hipótesis con base de grado B; no como hecho medido en la Full.**
- Schenk y Gaudry 2022 (eNeuro), al discutir la pinza de voltaje de LN que sí disparan: «Drosophila LNs are particularly susceptible to poor space clamp as their processes are small and **spike initiation sites are often located far from the soma**». Aun así registran corrientes sensibles a TTX en esas LN. 🟢 (afirmación de los autores, en LN de la mosca; no dicen cómo lo midieron) → **B**.
- Las LN no tienen axón (Barth-Maron 2023, líneas 140–141): si la zona de disparo no está en el soma, solo puede estar en la neurita o en el árbol. 🟢
- En las PN, que sí tienen axón, el disparo nace lejos del soma (5–15 mV en el soma: Gouwens y Wilson 2009). → C para la Full.
- **En contra o matizando:** en las LN los disparos llegan grandes al soma (≈ 40 mV, Wilson y Laurent 2005; 46–62 mV, Seki 2010, Tabla 1). Eso **no** descarta el sodio en el árbol: solo exige un buen acoplamiento árbol → soma. Ningún artículo de la biblioteca localiza la proteína Para en una LN.
- **Firma:** se admite el sodio en el árbol, en el soma o en los dos, **siempre que la elección se declare** como elección discreta (cuenta si se toma mirando datos) y el modelo la pueda tumbar con un registro doble soma-rama (datos-que-faltan n.º 5).

### Q2. ¿Cómo se corrige por temperatura una cinética medida en ovocito (Wang 2013) o en cultivo (O'Dowd 1988)?
- **Temperaturas conocidas:**
  - O'Dowd y Aldrich 1988: «temperatura ambiente». Ellos usan kT/e = 25,4 mV, lo que corresponde a ≈ 21,6 °C. 🟢 (deducido de su ecuación 1)
  - Wang 2013: **no la dice**. Barth-Maron 2023: **no la dice**. Salman: **no consta**.
- **Decisión:** **no se corrige por defecto.** Todo apunta a temperatura ambiente (≈ 21–23 °C, ⚪) en las tres fuentes, y no hay ninguna medida de la diferencia que permita corregir.
- **Margen obligatorio en la sensibilidad:** las constantes de tiempo del sodio se multiplican y dividen por 1,4. Es mi juicio, grado D: corresponde a un Q10 (cuánto se aceleran las cinéticas por cada 10 °C) de 2–3 con ±3 °C de diferencia. En la biblioteca no hay ningún Q10 de Para. Si el resultado cambia más que su σ dentro de ese margen, el número cuenta como libre (MISION §2.6).
- **Las curvas de voltaje (V½, k) no se corrigen por temperatura.** La diferencia de preparación pesa mucho más que la temperatura: ovocito de rana o neurona de embrión frente a una neurona adulta, y otras subunidades. Esa diferencia ya está en el margen entre variantes, de −34 a −52 mV en la inactivación rápida (Wang 2013, Tabla 1).
- Añado la temperatura de registro de Barth-Maron y de Salman a `datos-que-faltan.md` (puntos 1 y 2).

### Q3. ¿Hay base para fijar la variante de Para o la presencia de TEH1 en la Full sin mirar datos de la Full?
**No. Veto general:** no se puede fijar una variante concreta «por criterio biológico» y descontarla de los números libres.
- Lo único que hay es que el transcrito de TEH1 se detecta **solo en el sistema nervioso central** (Wang 2013, Discusión, citando su referencia 18). 🟢 Eso **no** dice que esté en la Full ni en qué proporción.
- *Para* tiene muchas variantes de corte y empalme y de edición de ARN (Wang 2013, Discusión). De la Full no hay ningún dato de expresión.
- **Lo que firmo** (cualquiera de las tres vale):
  - (a) fijar una combinación de partida **y pasar la sensibilidad sobre las 9 combinaciones de la Tabla 1**: si el resultado depende de la elección, cuenta como número libre;
  - (b) un único desplazamiento de las curvas como número libre, con margen igual al rango de la Tabla 1;
  - (c) tomar la variante con datos de **ajuste**, contándola como elección discreta.
- Sea cual sea, en el uso es «⚪ de origen 🟢».

### Q4. ¿Es aceptable un Rm·Cm de 80–160 ms en una LN de la mosca?
**Se acepta como ⚪ calibrado, no como dato, con tres condiciones.**
- **Corrección del valor de comparación:** en las PN de Gouwens y Wilson 2009 (Tabla 1), Rm·Cm vale 8,3 × 2,6 = 21,6 ms, 20,4 × 1,5 = 30,6 ms y 20,8 × 0,8 = 16,6 ms, es decir, **17–31 ms**, no 7–21 ms. 🟢 Su Cm va de 0,8 a 2,6 µF/cm²: un Cm de hasta ≈ 2,6 tiene precedente en la mosca.
- **No hay ninguna medida de Rm, Cm ni constante de tiempo de la membrana en LN de la mosca en la biblioteca.** Lo único es que las LN tienen R de 1–4 GΩ (Wilson y Laurent 2005) o de 0,74–1,24 GΩ (Seki 2010, Tabla 1), mayor que la de las PN (≈ 0,6 GΩ). Eso apunta, si acaso, a membranas más resistentes, pero son LN de otros tipos y más pequeñas que la Full.
- **Los propios datos de ajuste** tienen una componente lenta de ≈ 60–66 ms en las dos preparaciones. En un cable pasivo uniforme con una fuga añadida en el soma, la constante más lenta **no puede superar** Rm·Cm. Si la componente lenta es pasiva, los datos ya piden Rm·Cm ≥ ≈ 60 ms.
- **Condiciones de la firma:**
  1. se declara que es 3–9 veces el valor de las PN;
  2. se prueba la alternativa de que parte de la componente lenta sea **activa** (por ejemplo, la inactivación lenta del sodio que se recupera, o una corriente activada por hiperpolarización, esta última sin fuente en LN, grado D) o de una membrana no uniforme, como control de quitar y poner;
  3. el análisis de sensibilidad dice cuánto cambia el resultado si Rm·Cm se limita a ≤ 60 ms.

### Dudas del documentalista sobre Wang 2013 (decididas)
1. **Unidades.** Tanto las τ de la **Tabla S1** (entrada en la inactivación lenta, impresas «msec») como las de la **Tabla 2** (recuperación, sin unidad) se leen en **segundos**.
   - Razón: el protocolo de la Tabla S1 usa prepulsos de 0 a 25 s seguidos de 100 ms a −120 mV para quitar la inactivación rápida (Métodos). Una τ de 3,6 ms no se podría ni medir ni separar de la inactivación rápida con ese protocolo.
   - La recuperación de la Tabla 2 se sigue durante 0–30 s (Métodos). Además, la recuperación de la inactivación **rápida** a −120 mV ya es de ≈ 0,4–1,3 ms (Fig. 5D): una componente de 0,23 ms no sería «lenta».
   - Uso: DmNav9-1 entra en la inactivación lenta con τ ≈ 3,6 s a −10 mV y se recupera con 0,23 s (81 %) y 5,1 s (19 %) a −120 mV.
   - Marca: 🟢 el valor; ⚪ la unidad, decidida por el protocolo; «⚪ de origen 🟢» en el uso.
   - Las fracciones de la Tabla 2 se midieron **solo** a −120 mV tras 60 s a −10 mV. Usarlas como pesos fijos a cualquier voltaje es un supuesto ⚪ que debe ir en la sensibilidad.
2. **Fracción que no se inactiva.** **Tiene base: grado C, «⚪ de origen 🟢».**
   - La leyenda de la Fig. 2A de Wang 2013 dice: «the sodium current of the DmNav9-1 channel possesses a non-inactivating component, known as persistent current (**10 %** of the maximal transient peak current). Both TipE and TEH1 enhanced the persistent current. However, the persistent current remained to be about 10 %». 🟢 Es coherente con el suelo de ≈ 0,08–0,14 de la Fig. 3B (🟡, a ojo).
   - **Matiz en contra:** en neuronas de embrión, O'Dowd y Aldrich 1988 ven la corriente «casi totalmente inactivada a −20 mV» con 500 ms de prepulso (texto, Fig. 3).
   - **Firma:** se admite una fracción persistente con valor de partida del 10 % y margen del 0 al 14 %. Si el resultado depende de ella, cuenta como libre.
   - He pedido al documentalista (vía el director) que digitalice los suelos de la Fig. 3B para cada combinación.

### Nota común sobre el potencial de inversión del sodio (E_Na)
- Con el baño de Barth-Maron hay ≈ 130 mM de Na⁺ fuera: 103 de NaCl, 26 de NaHCO3 y 1 de NaH2PO4. 🟢
- La pipeta lleva solo ≈ 1,5 mM de Na⁺ (0,5 mM de Na3GTP). 🟢
- Junto al electrodo, E_Na ≈ +113 mV. En el árbol lejano, el Na⁺ interior real no se conoce: con 5–15 mM (⚪), E_Na queda en ≈ +55 a +83 mV, con kT/e = 25,4 mV.
- Cualquier E_Na fijo debe llevar el margen **+55 a +113 mV** en la sensibilidad.

## Fuentes
Barth-Maron 2023, Curr Biol 33:5109 · Gouwens y Wilson 2009, J Neurosci 29:6239 (Tabla 1, Fig. 7) · Huang et al. 2010, Neuron (doi 10.1016/j.neuron.2010.08.025) · Nagel y Wilson 2016, J Neurosci 36:4325 (Fig. 7) · O'Dowd y Aldrich 1988, J Neurosci 8:3633 (Tabla 1, Fig. 3, 4 y 5) · Schenk y Gaudry 2022, eNeuro · Seki et al. 2010, J Neurophysiol 104:1007 (Tabla 1) · Wang et al. 2013, PLoS One 8:e67551 (Tablas 1, 2 y S1; Fig. 2A, 3B, 5, 6) · Wilson y Laurent 2005, J Neurosci 25:9069 · Yaksi y Wilson 2010, Neuron (doi 10.1016/j.neuron.2010.08.041).
