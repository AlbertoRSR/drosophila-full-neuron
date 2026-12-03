# Revisión 18 — PLAN §12.6: patrón de Seki con la regla v2

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Leídos: PLAN §12.5–§12.6, `banco/examen/reglas/20261122-014301-director-D2-admisibles-v2.md` (01:43:01), `informes/banco-ronda4-diagnosticos.md` §6.*

**Siglas:** H8 = disponibilidad del sodio a −45 (curvas de inactivación) · V1 = modelo base sin H8 · H11 = adaptación intrínseca medida en LN · CAL = calibración · ⚪ = supuesto.

---

## 1. Procedimiento — ✔
- La v2 recoge mis condiciones (igual voltaje decide, sin ruido, A 3,97, V1 de referencia, interpretación en los dos sentidos), con hora anterior a su corrida. ✔
- La v1 (corriente nominal) se corrió y se vio antes de llegar la v2. Está declarado. La v2 no cambió ninguna regla mirando ese resultado: sus cambios son los que pedí yo sin verlo. ✔
- Corrientes de igual voltaje calculadas sin disparos: 40,32 pA (≈ +30) y 55,48 pA (≈ +50). La de «+70» es una extrapolación ⚪ (solo informa). ✔

## 2. El veredicto hay que corregirlo: los números dicen otra cosa

Caso que decide (55,48 pA, sin ruido, A 3,97), disparos en 0–0,35 s / 0,35–3 s:

| | Ráfaga (≥ 5) | Silencio (≤ 3) |
|---|---|---|
| V11 k_a 4,3 | 1 ✘ | 2 ✔ |
| V11 k_a 5,5 | 2 ✘ | 2 ✔ |
| V11 k_a 8,9 | 3 ✘ | 2 ✔ |
| V13 | 2 ✘ | 0 ✔ |
| V1 (sin H8) | 3 ✘ | 8 ✘ |
| Seki | ≈ 10 | 1 |

- **Las cuatro admisibles de H8 SÍ se callan después**, dentro de la regla. V1 (sin H8) no se calla. Lo que no hace NINGUNA variante, tampoco V1, es la **ráfaga inicial**.
- Por tanto, la frase del §12.6 «el modelo no hace ni lo uno ni lo otro; le falta excitabilidad al principio y adaptación fuerte después» **es cierta para V1, pero NO para las admisibles**: a estas solo les falta la ráfaga.
- **«Cae lo que quedaba de H8» no se sigue de la prueba.** La interpretación escrita era «cae H8 O falta algo intrínseco». Como V1 tampoco hace la ráfaga, la ráfaga que falta no es culpa de H8: la prueba señala que **falta algo intrínseco para la ráfaga inicial**. En el silencio, el dato va a FAVOR de H8 (las admisibles se callan y V1 no). Es un apoyo débil y con las mismas reservas de siempre: la lenta de cucaracha, la entrada rápida supuesta y el borde del margen.
- **Redacción correcta:** «Ninguna variante reproduce el patrón: falta un mecanismo intrínseco que dé la ráfaga inicial. Las admisibles de H8 sí dan el silencio posterior y V1 no: H8 sigue como opción ⚪ con un apoyo débil más, no adoptada. Con ruido, todas sostenidas (información).»
- **Ojo con el ruido:** con ruido todas siguen disparando (7–14 después). El caso que decide es sin ruido, como en Seki (cerebro aislado), así que no cambia el veredicto. Pero cuando se pase a la 3C (con ruido), el silencio de las admisibles NO se mantiene. Debe constar.

## 3. Patrón de Seki gastado y H11 — ✔, con condiciones
- «Patrón de Seki GASTADO» es correcto: se ha visto y se ha usado para decidir.
- **La cifra «τ de adaptación 0,1–0,3 s» sale de mirar ese patrón** (y la 3C). H11 no puede tomarla como valor: su velocidad y su tamaño deben salir de medidas en LN (Kloppenburg y otros, Drosophila o cucaracha), escritas antes de probarla. Si alguna cantidad no tiene dato y se fija con el patrón de Seki, es una CAL tras un fracaso: solo con regla escrita antes y UNA cantidad.
- **Comprobaciones limpias para H11:** de la 3C, D8 (grupo de tres), D9, D10, D11, D16 y la pausa (D7 está gastada). El patrón de Seki ya no lo es.
- **Si entra H11, cambia el generador**, y hay que rehacer la cadena: umbral de Seki → A → admisibilidad de H8 con su regla congelada. D7 se puede volver a usar como la misma CAL de H8 (no como comprobación). Esto se escribe antes.
- **«Esto vale también para la 3C (ráfaga de 4 y silencio)»:** está bien como orientación. Pero son COMP: no pueden usarse para dar forma a H11.

## 4. Veredicto
- Procedimiento correcto.
- **Corregir el texto del §12.6:** lo que falta es la ráfaga, no la adaptación en las admisibles. H8 no cae por esta prueba (V1 falla igual en la ráfaga, y en el silencio el dato va a favor de H8).
- H11 aprobada como prioridad, con valores de datos y no del patrón de Seki.
