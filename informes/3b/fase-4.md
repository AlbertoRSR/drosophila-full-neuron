# Fase 4 — No gana nadie: frase acotada y datos que lo decidirían (documentalista, 04/12/2026)

*MISION §3, Fase 4, caso «si no gana nadie». Veredicto de la Fase 3: M3B-38 (`informes/3b/resultado-f3.md`, OK REVISOR fase 3 en `informes/3b/revision-f3.md`). 0 corridas×semilla gastadas en esta fase.*

*Siglas: Na = sodio; K = potasio; Kdr = potasio retardado (el que repolariza el disparo); Cm = capacidad de la membrana por unidad de área (µF/cm²); LN = neurona local del lóbulo antenal; Full = LN2F_b, la LN que estudiamos; AIS = segmento inicial del axón, donde suele nacer el disparo; pinza de voltaje = técnica que fija el voltaje de la célula y mide la corriente de cada canal.*

## 1. Frase acotada (copiada tal cual de `resultado-f3.md`)

«no ha salido un modelo de la Full con ≤ 8 números libres cuyo ajuste no dependa de valores sin dato (condiciones: recuento de MISION §2.6 con sensibilidad en los extremos de cada margen y reajuste de los libres por sus reglas; candidatos full-A2, full-B-sinJ4 y full-C; datos de ajuste J1–J6). **No puede salir con los datos publicados** (falta: las curvas del sodio y del potasio medidas en la Full o en LN del lóbulo, su Cm y la temperatura de los registros)».

Recuentos: **full-A2 ≈ 10–11** («6 números ajustados + 4–5 que dependen de valores sin dato, recuento ≈ 10–11, medido en full-A y no en A2»); **full-B-sinJ4 = 10** («B = 10 con VT en el rango de Wang; B = 6 si sale»; el margen de VT, −58 ± 8,5 mV, lo fijó el matemático a las 23:03, después de que existieran los brutos de las 22:48, con una razón física previa y sin mirar comprobación); **full-C = 13**. Además, en el anexo informativo **los cinco modelos fallan la puerta en B, A y R**; lectura del revisor: «ningún candidato reproduce la Full» (`revision-f3.md` §5).

## 2. Por qué falla: diagnóstico del juez biofísico externo (sobre full-A2)

Fuente: `revision-externa-3b-A2/02-juez-biofisico.md` (commit 93756c7; leído con permiso de Alberto, M3B-35). Son hipótesis de un juez, no hechos medidos en la Full (MISION §1.3):
1. **El sodio es de ovocito.** A2 usa la variante DmNav22 medida en ovocitos de rana (Wang et al. 2013), con una inactivación lenta que provoca el pliegue del reposo (el punto en que el reposo deja de ser estable) y los fallos de J6 y J3-S. El juez lo considera el fallo principal, y el dato n.º 1 de abajo, el más rentable.
2. **El sodio está en el soma.** En la mosca, el canal de sodio (Para) se concentra en un segmento parecido al AIS, lejos del soma (Ravenscroft et al. 2020, J Neurosci 40:7999).
3. **Un solo potasio hace dos trabajos.** El Kdr de A2 repolariza y, a la vez, es una fuga escondida bajo el umbral: en la meseta (−24 mV) conduce ≈ 25,7 nS, más que toda la membrana pasiva (22,9 nS).
4. **El margen de Cm es demasiado ancho.** El equipo usó 0,8–2,6 µF/cm² (3 neuronas de proyección, Gouwens y Wilson 2009). La Cm medida directamente es ≈ 0,9 µF/cm² en varias clases de neurona (Gentet, Stuart y Clements 2000, Biophys J 79:314), y en la motoneurona MN5 de la mosca se usa 1,15 (Ryglewski y Duch 2009, J Neurophysiol 102:3673). Margen honrado: **0,9–1,3**.

El juez matemático externo (`revision-externa-3b-A2/01-juez-matematico.md`) señaló además que B y C no se habían contado con el mismo procedimiento que A; el matemático lo rehízo (M3B-37) y por eso B y C también pasan de 8.

## 3. Datos que lo decidirían, por orden de valor (para los laboratorios)

| Prioridad | Dato | A quién | Qué decidiría |
|---|---|---|---|
| 1 | **Curvas del Na medidas en la Full o en LN del lóbulo** (activación, inactivación rápida y lenta, corriente persistente), en pinza de voltaje; o, al menos, qué variante de *para* y qué subunidad (TipE/TEH1) expresa la Full | Laboratorio de Rachel Wilson (Harvard); laboratorios con secuenciación célula a célula del lóbulo; laboratorio de Ke Dong (Wang 2013) | El pliegue del reposo, J6 y J3-S de A2; VT y la variante de B (B = 6 o 10); las curvas de C. Con este dato dejan de contar 2–4 números en cada familia |
| 2 | **Curvas del K sostenido de la Full o de LN** (V½, pendiente, τ) **a temperatura conocida** | Laboratorio de Wilson | La forma del Kdr (2–3 números de A2), la fuga bajo el umbral, el bloque R |
| 3 | **Cm de la Full** (o una capacidad total medida, p. ej. el «Membrane Test» de cualquier Full) | Cualquier laboratorio que registre la Full | Cm deja de contar en A y C; fija las densidades |
| 4 | **Temperatura de los registros** de la Fig. 3C (Barth-Maron 2023: no consta) | Laboratorio de Wilson | Escala de los τ del Na y del K (en MN5, el pico del K tarda el doble a 21 °C que a 25 °C; Ryglewski y Duch 2009) |
| 5 | **Registro en bruto de la Full de la Fig. 3C**, con la corriente inyectada, sostén, R, sello y duración real del escalón (dibujo 5,98 s, leyenda 3 s); y otras Full con escalones (la 3C es n = 1) | Laboratorio de Wilson («data shared upon request») | Todo el bloque B, que hoy se apoya en una sola célula leída de una figura |
| 6 | **Dónde nace el disparo en la Full** (registro soma + rama, tinción de Para o imagen de voltaje) | Laboratorios de imagen de voltaje o inmunotinción | Si hace falta separar soma y zona de disparo (diagnóstico 2) |
| 7 | **Métodos de Salman et al. 2026 que siguen abiertos**: si VT043679 y R78F09 marcan las mismas neuronas, colagenasa sí o no, LJP corregido o no, origen de los −60 pA de sostén, β del Axopatch | Fuentes públicas solamente. **A. M. Dacks: NO VOLVER A CONTACTAR** (Alberto, 04/12; ya contestó dos veces) | La identidad de las células de Salman (bloque S en la puerta) y la escala de J1 |
| 8 | Rebote tras hiperpolarizaciones largas, bloqueo farmacológico (TTX, 4-AP, Cd²⁺, ouabaína) y uniones eléctricas de la Full | Laboratorio de Wilson y otros | Las piezas lentas (H3, H4) y la traducción de cada término a un canal |

Detalle de cada punto, con su fuente: `informes/3b/datos-que-faltan.md` (n.º 1–13).

## 4. Qué se puede usar mientras tanto
Ningún candidato reproduce la Full, y ninguno cumple §2.6. Con los números del anexo informativo (`resultado-f3.md`), full-B-sinJ4 está por debajo de full-v3 (el modelo que hoy usa la red) en todos los bloques de la puerta (B 57,9 frente a 163; A 9,1 frente a 50,4; R 39,6 frente a 81,5) y le gana el par en el bloque B. Por eso la recomendación de la entrega (`entrega/full-3b/RESULTADO.md`) es:
- **no declarar ganador** ni sustituir la Full de la red por decreto;
- si la misión 4 necesita probar una Full distinta en la red, **full-B-sinJ4 es la pieza reducida más cercana**, siempre rotulada «calibración, no validación, 10 números libres (6 si VT sale del rango de Wang)», y **full-v3 sigue de referencia**;
- **pedir primero el dato n.º 1** (el sodio de la Full), que es el que más números libres quitaría a las tres familias.
