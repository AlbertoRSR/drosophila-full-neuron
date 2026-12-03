# Revisión 44 · Arreglo de `Neurona.estacionario()` (full2.js 864035c0…)

*Revisor, 23/11/2026 ~01:25. Leído: el diff contra `full2.js.bak-20261123-0118` (54e6c0b2), CAMBIOS-MOTOR2 (01:20), PLAN §14.15–14.16 y `banco/f2/f2lib.js` (dónde se usa el estacionario).*

## Comprobado
- **Donde convergía da lo mismo:** si el residuo del Newton de siempre es ≤ 1e-6 pA, devuelve el mismo V sin tocarlo, así que el resultado es bit a bit el de antes. El técnico lo comprobó con el soma fijado en B1 y B2 (M0, M1, M2, M2×2 y M5; 201 voltajes; residuo ≤ 1,4e-13 pA) y con B2 igual bit a bit. ✔
- **Avisa si no converge:** si falla, prueba un Newton amortiguado (solo acepta pasos que bajan el residuo) desde el punto alcanzado y desde las raíces de la célula isopotencial. Si aun así falla, lanza un **error explícito** con el residuo y el voltaje. Guarda `residuoEstacionario`. ✔
- **A qué afecta:** Seki (partida a −63,8 con corriente fija), el equilibrio con el sello de la 3C y el pasivo trabajan con el soma FIJADO, y allí siempre convergía. **La etapa 0 (elección de B1 y B2 por Seki) no cambia**, y tampoco el arranque de la 3C. Solo cambia el reposo LIBRE (D17, `reposo()` sin sello) de B1.
- **La repetición de las corridas de B1 afectadas** se declara como «repetición por error de montaje» (PLAN §14.16) y **no cuenta contra el tope de 252**. De acuerdo. Que el banco liste cuáles son.

## Lo que cambia y hay que decir: B1 reposa a −46 mV
- El reposo libre de B1, ya convergido, es cuerpo −46,0 / zona −45,8 / ramas −62,0 mV, estable 5 s. La Full real reposa a ≈ −60/−62 mV (MISION §4) y llegaba a −45,3 en la 3C solo por la fuga del sello.
- **Consecuencias:**
  - (a) B1 está casi a la altura de la meseta de partida de la 3C sin ningún sello. Biológicamente es poco realista, y el razonamiento del sello (de −63 a −45,3) no encaja con esa célula.
  - (b) D17 solo puntúa los disparos (el voltaje es «entrada»), así que la regla no castiga ese reposo.
- **Decisión que recomiendo al director (escrita antes de ver la D17 repetida):** el arranque de D17 sea la raíz ESTABLE más cercana a −62 mV, el mismo criterio que `equilibrioSello`.
  - Si B1 tiene un reposo estable cerca de −62 (célula biestable), D17 parte de ahí.
  - Si no lo tiene, B1 compite igual (no cambio la regla), pero la entrega dirá en primer plano «el reposo de este modelo es −46 mV; el real, −60/−62».
  - El reposo de cada candidato (cuerpo, zona y ramas) se informa siempre.

## Visado
**OK REVISOR estacionario** (full2.js 864035c0).
