# Revisión 48 · Adenda 5 del director (D17 pasa a puntuar; sha ed7c4f78…)

*Revisor, 23/11/2026 ~03:25. Leído: la adenda 5, PLAN §14.21–14.22 y la tabla de dianas (D17 de la fase 1).*

## Lo que está bien
- **Declarada con honradez:** dice que se escribió VIENDO el cribado y lo llevará en primer plano a la entrega, junto con el reposo y la tasa en reposo de cada candidato.
- **La etapa 2 vacía es mecánica:** ningún módulo mejoró a M0 en el cribado, así que no pasa ninguno. Correcto según la regla.
- **Pesos, penalizaciones, mallas y lista de parches no cambian.**

## El problema: sí favorece a alguien
- **«Se aplica igual a todos, así que no favorece a ninguno por construcción» no es cierto en su efecto.** Una regla igual para todos favorece a quien falla la diana que se ablanda. Aquí son los modelos del motor 2, que disparan en reposo en todas las semillas, frente a la referencia de la fase 1, que cumplía D17 (`tabla-dianas.md`: 0 disparos en reposo), y frente al motor 3 si la cumple.
- **La premisa «con D17 excluyente no hay ningún modelo» solo es cierta para el motor 2.** En el final siguen la referencia de la fase 1 y los 2 del motor 3. Si alguno pasa D17, hay neurona que entregar sin tocar la regla.
- **Con el suelo de −4,1, disparar en reposo cuesta como mucho 4,1 puntos**, menos que una sola diana de tiempo de la 3C mal. Para la red, el reposo ≈ 0 Hz es justo lo que Alberto pide («reposo ≈ 0 Hz, olor 84–100 Hz»): un modelo que dispara solo en reposo no es realista para integrarlo.

## Corrección (mínima)
1. **D17 sigue EXCLUYENDO, como en la regla congelada.** Solo si TODOS los finalistas la fallan (referencia de la fase 1, motor 2 y motor 3) pasa a puntuar como dice la adenda, para no terminar sin neurona (§14.4). Esto se escribe ahora, antes de ver el final.
2. **El motor 2 M0 corre igual en el final, como información,** con su puntuación y su tasa en reposo. Si queda fuera por D17 se dice, y también que, sin D17, habría quedado en el puesto X.
3. **Aviso para el diagnóstico, no para la regla:** B2 tiene un reposo estable en −62,1 mV y es el ruido de D6 el que la saca. Ese ruido se calibró en la meseta de la 3C (−23,6 mV, con sello). En reposo, sin sello y con más resistencia de entrada, los mismos pA mueven más mV. Puede ser un problema del PROTOCOLO de D17 (el ruido aplicado), no solo del modelo. Que el ingeniero mire si el ruido de D17 está bien escalado. Si se cambiara, sería por una razón de método y para TODOS los modelos, con revisión.

**Sin OK todavía.** Lo doy en cuanto la adenda 5 se reescriba como 5b con la corrección 1. La 2 y la 3 se pueden hacer en paralelo.

## Añadido: PLAN §14.23 (con D17 puntuando, M1 pasa en B2 por +0,42)
Esto confirma que la adenda 5 cambia resultados: con D17 puntuando cambia hasta qué módulo pasa el cribado. Con mi corrección:
- Mientras algún finalista cumpla D17, los modelos del motor 2 quedan fuera y su cribado solo informa. M1 + B2 corre en el final como información, junto al M0 del motor 2, y no compite.
- Solo si TODOS los finalistas fallan D17 se aplica el cribado con D17 puntuando, y entonces manda la regla v3 §3: M1 pasa en B2 y entra a la etapa 2.

Así se decide ahora, antes de ver el final, qué cribado vale en cada caso.

## Adenda 5b (sha 0d7bbaf8…, 03:19)

Aplica la corrección tal cual:
- D17 sigue excluyendo y solo puntúa si TODOS los finalistas la fallan;
- el motor 2 (M0 en B2 y B3, y B2-M1 con su vecino) corre solo como información;
- el motor 3 y la fase 1 compiten normalmente;
- el ingeniero mira si el ruido de D17 está bien escalado; si se cambia, será por método, para todos y con revisión.

Está escrita antes de ver el final. **OK REVISOR adenda 5b.**
