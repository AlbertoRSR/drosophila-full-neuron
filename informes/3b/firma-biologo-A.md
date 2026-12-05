# Firma del biólogo · plan de la familia A (Fase 0.7) — 04/12/2026

*Revisión pieza a pieza de `informes/3b/plan-A.md`. Pregunto, para cada pieza: ¿existe en la célula?, ¿de qué preparación sale su número?, ¿está bien marcada? Fuentes de `~/proyectos/mosca-lecturas/` (artículos originales); preparaciones en `datos/3b/preparaciones.md`; certezas en `informes/3b/mecanismos.md`.*

**Resumen:** firmo P1–P4 y P6–P8 (P7 y P8 con condiciones). P5 queda firmada con condiciones. **Veto 1** (sobre cómo se cuenta P5): la variante de sodio no se puede fijar «por criterio biológico» y descontarla de los números libres. **Corrección 1:** el Rm·Cm de las PN de Gouwens y Wilson 2009 es 17–31 ms, no 7–21 ms.

| Pieza | ¿Existe en la célula? | Número y preparación | Veredicto |
|---|---|---|---|
| P1 Geometría (FlyWire) | Sí (🟢 conectoma; F1 de `mecanismos.md`) | Radios ⚪ (≈ 2 000 nodos con radio 0), bien declarados; escala de área a la malla | **Firmada.** Condición: la sensibilidad al radio mínimo y al área (±30 %) va al informe. |
| P2 Membrana pasiva común | Sí | Gouwens y Wilson 2009, Tabla 1 (PN DM1, in vivo, misma pipeta que la 3C): Rm 8,3–20,8 kΩ·cm²; Cm 0,8–2,6 µF/cm²; Ri 102,5–266,1 Ω·cm 🟢 (cifras comprobadas) → «⚪ de origen 🟢» | **Firmada, con la corrección 1 y las condiciones de Q4.** El margen de Cm debe ser 0,8–2,6, no solo 1,0. |
| P3 Fuga de reposo y su E | Sí: mezcla de K⁺ y de sodio de fuga (Gouwens y Wilson 2009: sodio de fuga no sensible a TTX en PN; candidato NALCN; grado C) | Sin dato en la Full: E_fuga se calibra. La degeneración con g_reg(3C) está bien declarada | **Firmada.** El criterio «la célula sin registro, por debajo del umbral» es físico y vale; que se escriba en ESTADO-3B como calibración antes de hacerla. |
| P4 Conductancia de cada registro | Sí: sello (Gouwens y Wilson 2009, Fig. 7: sello 10,1 ± 1,6 GΩ, E_sello = 0 mV en su modelo) 🟢 | De molestia, una por conjunto | **Firmada.** Recordatorio de preparación: los escalones de Salman llevan −60 pA de sostén (cabecera ABF): el sostén va en el protocolo, no en g_reg. |
| P5 Sodio Para | Sí, sin duda: la Full dispara (F4); Para es el canal de disparo (Na1, grado B) | Curvas de Wang 2013, Tabla 1 (ovocito) y O'Dowd y Aldrich 1988, Tabla 1 (neuronas de embrión en cultivo, ≈ 21,6 °C): V½ de inactivación −40 ± 1 mV, z = 4,2 (k ≈ 6,0 mV); recuperación de la inactivación a −70 mV con τ = 4,6 ms (Fig. 5) 🟢 (cifras comprobadas). Todo «⚪ de origen 🟢» | **Firmada con condiciones:** (i) **veto 1** (Q3): la variante y la subunidad no se fijan por criterio biológico; (ii) E_Na con el margen de la nota común; (iii) una fracción persistente del 0–14 % se admite (duda 2 del documentalista); (iv) dónde está el sodio (soma, tronco o árbol): las tres variantes de P4/§5 tienen base (Q1) y la elección cuenta si se toma mirando datos, como ya dice el plan. Nota: la curva de O'Dowd usa prepulsos de 500 ms y la de Wang de 100 ms; no son la misma «inactivación rápida» a la vez, y la diferencia va al margen. |
| P6 Inactivación lenta del sodio | Sí, en el canal de la mosca (Wang 2013, Fig. 6, Tablas 1, 2 y S1; grado C) | Tabla 1 (s∞) y cinética en **segundos** (decisión de unidades, abajo) | **Firmada.** |
| P7 Kdr (Shab) y KA (Shaker/Shal) | Existen en neuronas de la mosca: Peng y Wu 2007 (neuronas gigantes de embrión en cultivo), Ryglewski y Duch 2009 (MN5 in situ), Groschner 2018 (células de Kenyon). **Ninguna medida en LN del lóbulo** (grado C) | Cinéticas «⚪ de origen 🟢» | **Firmada con condición** (respuesta a «¿tiene base el KA en una LN?»): hay base de que existe en la mosca, **no** de que esté en la Full. El Kdr es imprescindible para repolarizar un disparo con HH (no necesita más justificación que esa). El KA entra solo si gana su sitio con su control (quitar y poner) y el listón BIC, como el plan ya prevé. |
| P8 Freno lento (uno solo) | Las tres opciones existen en la mosca: inactivación lenta del sodio (Wang 2013), bomba Na⁺/K⁺ (Pulver y Griffith 2010: hiperpolarización de segundos en motoneuronas de larva; bloqueada por ouabaína), Ca²⁺ + K(Ca) (Ryglewski y Duch 2009: MN5 tiene corrientes de K activadas por calcio; grado C) | — | **Firmada.** Orden que recomiendo (mi juicio, respuesta a «¿qué freno lento?»): primero P6 sola, porque es la única con cinética de segundos medida en el canal de la mosca; después la bomba; después Ca²⁺ + K(Ca). Motivo: Pulver y Griffith 2010 (Introducción) recuerdan que el calcio intracelular suele bajar en ≈ 0,5 s, así que justificar con calcio un freno de más de 1 s pide un dato que no hay. |
| §6 Reducido de 5 compartimentos como producto, árbol como comprobación | Decisión de modelado; biológicamente correcta: el árbol no es compacto (tu §3) y la Full integra de forma global (F7; calcio global en Barth-Maron Fig. 3D–G) | Longitudes y diámetros del árbol | **Firmada** (la decisión es tuya, con mi conformidad). |

## Veto y correcciones (qué hay que cambiar en el plan)
1. **Veto 1 (P5, recuento):** quitar «la variante de Na se fija sin mirar datos por el criterio biológico que firme el biólogo (TEH1 es del sistema nervioso central)». No firmo ese criterio (Q3). Opciones admitidas: las de Q3.
2. **Corrección 1 (§3.4):** Rm·Cm en las PN de Gouwens y Wilson 2009 = 16,6 / 21,6 / 30,6 ms (Tabla 1), no 7–21 ms. La conclusión no cambia, pero la tensión con la literatura es de 3–9 veces, no de 4–20.
3. **P2:** margen de Cm 0,8–2,6 µF/cm² (Gouwens y Wilson 2009, Tabla 1).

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
Barth-Maron 2023, Curr Biol 33:5109 · Gouwens y Wilson 2009, J Neurosci 29:6239 (Tabla 1, Fig. 7) · Groschner et al. 2018, Cell · O'Dowd y Aldrich 1988, J Neurosci 8:3633 (Tabla 1, Fig. 3 y 5) · Peng y Wu 2007, J Neurophysiol 97:780 · Pulver y Griffith 2010, Nat Neurosci 13:53 · Ryglewski y Duch 2009, J Neurophysiol 102:3673 · Schenk y Gaudry 2022, eNeuro (doi 10.1523/ENEURO.0109-22.2022) · Seki et al. 2010, J Neurophysiol 104:1007 · Wang et al. 2013, PLoS One 8:e67551 (Tablas 1, 2 y S1; Fig. 2A, 3B, 5, 6) · Wilson y Laurent 2005, J Neurosci 25:9069.
