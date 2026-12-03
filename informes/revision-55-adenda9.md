# Revisión 55 · Adenda 9: ronda 4, zona de disparo DISTAL del motor 3 (sha 0173ff7d…)

*Revisor, 23/11/2026 ~11:45. Leído: la adenda 9, PLAN §14.37–14.40 e `informes/ingenieria-ronda4.md` (§1–3).*

## Veredicto: **OK REVISOR adenda 9**, con 2 cambios (gdl de la distancia y etiqueta en la entrega)

**Bien:**
- **Escrita antes de correr y declarada después de las rondas 3b y 3c.** No trae ningún número de canal nuevo: las curvas O'Dowd × Wang ya estaban en la mezcla.
- **Hay un control** (Ping × TEH1) y **predicciones escritas antes** (pasivo posible, disparos en la meseta, disparos pequeños en el soma, primer disparo > 50 ms). La D14 está declarada como riesgo.
- **Elección mecánica con Seki;** los filtros (reposo ≤ −55 mV y pasivo posible a 40/50/60 pA) son exigidas y se aplican antes de la 3C.
- **La variante B del biólogo solo entra con V½ medidas** y en una adenda escrita antes. Muy bien.
- **El rango de g_Na** {4…80}, en escala geométrica alrededor de los ≈ 10 nS/pF estimados, es razonable. Lo elige Seki y llega a ×8 por encima y ×2,5 por debajo de la estimación.
- **Cabida:** ≤ 52 corridas en tandas de ≤ 8, dentro del tope de 350.

## Cambios
1. **La distancia paga + ln 3 en TODOS los modelos de la ronda 4, no solo en los de 150/250 µm.**
   - Los 200 µm no son un dato anatómico. Salen del cálculo del ingeniero de la meseta LOCAL en las condiciones de la 3C (tabla §1: a ≈ 200 µm, meseta −33,5 mV). Es decir, la distancia principal ya se eligió mirando qué permite disparar en la 3C, y el conjunto {150; 200; 250} se fijó con ese mismo razonamiento.
   - Con + ln 3 para todos, la regla de que un modelo de sensibilidad puede entrar al final si supera a los de 200 µm en el cribado queda bien pagada, sin otro coste. Eso responde a tu pregunta: sí, es correcto que la sensibilidad pueda entrar, pero el ln 3 lo pagan todos.
   - Total de la ronda 4: + ln 2 (abrir la ronda) + ln 3 (la distancia) = + 1,79.
2. **Etiqueta honrada en la entrega.** Que la zona de disparo esté a ~200 µm del soma, en las neuritas, es una hipótesis ⚪ **sin dato anatómico** de dónde está Para en una LN. Schenk y Gaudry dicen «sobre todo en las neuritas primarias»; Ravenscroft no aplica a una LN sin axón.
   - Además, mover la zona de disparo a lo largo del árbol es lo que el biólogo listó en la fase 2 como uso de la geometría «como mando» (biología fase 2, §4.9).
   - Alberto permite esta ronda (§14.10) y la regla le cobra lo suyo. Pero si gana, la entrega dirá en primer plano: «la posición de la zona de disparo se eligió por cálculo para que la meseta de la 3C pueda disparar; no está medida». Es lo más cerca de un parche que hay en esta fase, y Alberto debe verlo así.

Que el matemático escriba el cambio 1 en una línea congelada (9a) antes de puntuar el final de la ronda 4. El montaje de la zona distal (full3.js) se revisa aparte cuando lo pida el ingeniero.
