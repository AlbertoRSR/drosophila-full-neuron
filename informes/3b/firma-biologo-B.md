# Firma del biólogo · plan de la familia B (Fase 0.7) — 04/12/2026

*Revisión pieza a pieza de `informes/3b/plan-B.md`. Pregunto, para cada término: ¿existe en la célula?, ¿de qué preparación sale su número?, ¿está bien marcado? Fuentes de `~/proyectos/mosca-lecturas/`; preparaciones en `datos/3b/preparaciones.md`; certezas en `informes/3b/mecanismos.md`.*

**Resumen:** firmo todos los términos de B1 y B2, varios con condiciones. **Sin vetos.** Hay dos correcciones: el margen de Cm es demasiado estrecho, y el término de unión eléctrica en el árbol no tiene base en la Full (puede estar en el contrato, pero con valor 0 mientras no haya dato).

| Término | ¿Existe en la célula? | Número y preparación | Veredicto |
|---|---|---|---|
| Cs, Cd (soma y árbol) | Sí: la Full es un soma colgado de una neurita con un árbol que llena el lóbulo (F1; las LN no tienen axón: Barth-Maron 2023, l. 140–141) | Áreas de FlyWire 🟢 × Cm | **Firmado con corrección:** el margen de Cm de 0,7–1,3 µF/cm² es más estrecho que lo medido en neuronas de la mosca: Gouwens y Wilson 2009, Tabla 1, ajustan 0,8; 1,5 y 2,6 µF/cm² en tres PN. Margen: **0,8–2,6**. |
| Gs, Gd con la misma membrana (τm común) | Sí (fuga de reposo); la uniformidad es un supuesto ⚪, bien declarado | J1, J2 ⚪ calibrado | **Firmado**, con las condiciones de Q4 si τm sale ≥ 60 ms. |
| Gc (neurita) | Sí: la neurita del soma es un cuello real (geometría de FlyWire) | ⚪ calibrado, con comprobación geométrica (P1 del plan) | **Firmado.** La comprobación con el radio y la longitud de la neurita en FlyWire es exactamente la que pediría. |
| EL | Sí | J2-V0 (−45,4 mV, LJP corregido) | **Firmado con nota:** J2-V0 es el voltaje **con el sello puesto**. Si gSello no es 0, EL ≠ V0, y los dos solo se fijan juntos. Es una degeneración que hay que declarar al calibrar (ESTADO-3B). |
| gSello, ESello en el soma | Sí: sello o fuga del electrodo, donde está la pipeta (Gouwens y Wilson 2009, Fig. 7; ESello = 0 mV en su modelo) | De molestia | **Firmado.** El sostén de −60 pA de los escalones de Salman (cabecera ABF) va en el protocolo, no en gSello. |
| ΔT·exp (subida del sodio) | Sí: activación de Para (la Full dispara, F4; grado B que existe) | ΔT = 5,5 mV, pendiente de activación de DmNav9-1 (Wang 2013, Tabla 1, ovocito) con margen 4–7 → «⚪ de origen 🟢». En la Tabla 1, la pendiente va de 3,1 a 7,2 mV según la combinación 🟢 | **Firmado con corrección menor:** margen **3–7,5 mV** (rango de la Tabla 1). Atar ΔT a la pendiente de activación es una equivalencia teórica (Platkiewicz y Brette 2010), ⚪, aceptable. |
| θ = VT − ΔT·ln(h·s) (umbral por disponibilidad del sodio) | Sí: el sodio inactivado sube el umbral; mecanismo con base en el canal de la mosca (Wang 2013: inactivación rápida y lenta; grado C para la Full) | VT ⚪ calibrado | **Firmado.** |
| h∞, τh (inactivación rápida) | Sí | O'Dowd y Aldrich 1988, Tabla 1 (neuronas de embrión en cultivo, ≈ 21,6 °C): V½ −40 ± 1 mV, z = 4,2 (k ≈ 6,0 mV); recuperación a −70 mV con τ = 4,6 ms (Fig. 5) 🟢 (cifras comprobadas); margen con Wang 2013 (−34 a −52 mV). «⚪ de origen 🟢» | **Firmado**, con Q2 (temperatura) y Q3 (variante). |
| s∞, τs (inactivación lenta) | Sí, en el canal de la mosca (Wang 2013, Fig. 6) | Tabla 1 (−44,5 / 5,6 para DmNav9-1); cinética de la Tabla S1 y la Tabla 2 **en segundos** (decisión de unidades, abajo) | **Firmado.** Tu predicción (τs ≥ 5 s a −45 mV) **no** sale directamente de la tabla: Wang da la entrada a −10 mV (τ ≈ 3,6 s, Tabla S1) y la recuperación a −120 mV (0,23 s y 5,1 s, Tabla 2). A −45 mV no hay medida: será ⚪ por interpolación. |
| δ (salto del umbral por disparo) | Sí, como lectura física: cada disparo inactiva una fracción del sodio | J4 ⚪ calibrado | **Firmado.** |
| Vr, tref (caricatura de la repolarización por potasio) | Representan el Kdr (Shab y otros, grado C en la mosca; ninguna medida en LN) | Vr = EL, tref = 2 ms ⚪ | **Firmado como supuesto.** Dato útil para el margen de tref: la semianchura del disparo de LN es de 1,86–2,12 ms (Seki 2010, Tabla 1, cerebro aislado, otras clases de LN) 🟢 → «⚪ de origen 🟢». |
| B2-d (sodio solo en el árbol, soma pasivo) frente a B2-s | Las dos tienen base (Q1) | Elección discreta | **Firmado.** Un soma sin sodio no contradice los disparos grandes que se ven en el soma de las LN (≈ 40–60 mV, Wilson y Laurent 2005; Seki 2010) **si** el acoplamiento árbol → soma es alto, como da tu §2.1 (≈ 0,96). Coherente. |
| I_sin, I_ruido en el árbol | Sí: entradas en las ramas (F2, F3) | Contrato | **Firmado.** |
| I_gap en el árbol | **Sin dato en la Full** (G4 de `mecanismos.md`): solo hay uniones eléctricas en LN excitadoras, por *shakB* (Yaksi y Wilson 2010; Huang 2010) | — | **Firmado solo como entrada del contrato, con valor 0** mientras no haya dato. Si se usa, es una pieza nueva con su control. |
| Escala de entrada (J6) | — | S6E: n = 6 Full, Δ tasa (`preparaciones.md`) | **Firmado.** |

## Correcciones (qué hay que cambiar en el plan)
1. Margen de **Cm 0,8–2,6 µF/cm²** (Gouwens y Wilson 2009, Tabla 1).
2. Margen de **ΔT 3–7,5 mV** (Wang 2013, Tabla 1, todas las combinaciones).
3. **I_gap = 0** en la Full mientras no haya dato.
4. La cinética lenta a −45 mV es una interpolación ⚪; no es una medida.
5. Sobre «no es el electrodo» (§2.1): biológicamente **no se puede descartar** con lo que hay. No consta si el puente (la compensación de la resistencia del electrodo) estaba equilibrado en Salman, y los escalones están muestreados a 5 kHz: un τ1 de 1,7 ms son ≈ 8 muestras. Lo he añadido a `datos-que-faltan.md` (punto 1: el Membrane Test y el ajuste del puente de cada célula).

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
Barth-Maron 2023, Curr Biol 33:5109 · Gouwens y Wilson 2009, J Neurosci 29:6239 (Tabla 1, Fig. 7) · Huang et al. 2010, Neuron (doi 10.1016/j.neuron.2010.08.025) · O'Dowd y Aldrich 1988, J Neurosci 8:3633 (Tabla 1, Fig. 3 y 5) · Platkiewicz y Brette 2010, PLoS Comput Biol 6:e1000850 (citado por el plan; no está en la biblioteca) · Schenk y Gaudry 2022, eNeuro · Seki et al. 2010, J Neurophysiol 104:1007 (Tabla 1) · Wang et al. 2013, PLoS One 8:e67551 (Tablas 1, 2 y S1; Fig. 2A, 3B, 5, 6) · Wilson y Laurent 2005, J Neurosci 25:9069 · Yaksi y Wilson 2010, Neuron (doi 10.1016/j.neuron.2010.08.041).
