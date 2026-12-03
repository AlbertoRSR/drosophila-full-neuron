# Misión 3 · Fase 0 cerrada (28/11/2026, 18:32)

**Lo que significa para ti:** ya está arreglado, sin simular, lo que los jueces encontraron mal, y lo ha comprobado el revisor ejecutándolo. La Full v2 queda corregida como **provisional**. Con el desempate bien hecho, la que tocaba entregar era la alternativa V9-A. Empezamos ahora la **prueba decisiva**: repetir la Fig. 3C (el único registro real de una Full con un escalón de corriente) con la célula a −45,3 mV, como se registró. El equipo predice, por escrito y antes de probar, que la Full actual **no la pasará** (probabilidad ≈ 0,9), y entonces tocará construir la Full «física» (Fase 2B).

## Qué se ha hecho
| Tarea | Resultado |
|---|---|
| Cola del PC | Un trabajo perdido ya no se queda esperando para siempre: sale como ERROR (probado a propósito). |
| Huellas | Cada resultado guarda qué código exacto y qué opciones lo produjeron (comprobado archivo a archivo). |
| Código común separado de los candidatos | Igual bit a bit que antes. |
| `regenerar.sh` | Una orden rehace la tabla de la v2 idéntica (74 huellas). |
| Reglas de puntuación como programa | Regla z (cuántos errores separan el modelo del dato), programa que elige solo, comparación semilla a semilla (semilla = repetición con otro azar). 34 de 34 pruebas bien. |
| Entrega v2 corregida | Pico con olor «sin decidir» (una de las 4 Full calla en 18 de 20 repeticiones y las otras tres se pasan); la 3C con todas sus condiciones; V9-A mejor en el desempate. |
| Cuentas del sodio | A −45,3 mV en el soma, la zona de disparo queda a −53 mV y conserva un 23 % del sodio, no un 5 %. |
| Márgenes de los datos reales | Leídos de las figuras. Hallazgo: la 3C se registró probablemente con 50 pA, no con 100 o 125. |
| Dibujos, biblioteca | Hechos. |

## Lo que he decidido tras la revisión (detalle en `informes/DECISIONES-3.md`)
- La prueba decisiva usa 50, 100 y 125 pA. Además, para que no salga por azar, si queda en el borde se repite con 3 repeticiones más.
- En la 3C real hay 2 disparos de 8 en la segunda mitad (no 4, como se creía).
- «Responder al olor» pasa de 40 a 20 disparos/s, porque con 40 suspendería a una célula real.
- Correcciones de la misión, con su dato: `MISION.md` §9 (7 líneas).

## Qué viene
Fase 1: 66 de 90 simulaciones como máximo. El técnico monta, el banco corre en tu PC y el matemático decide la rama con el programa. El revisor lo recalcula. No hace falta nada de ti.
