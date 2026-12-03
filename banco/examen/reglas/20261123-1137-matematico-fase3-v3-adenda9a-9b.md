### 14.6 Adenda 9a (revisión 55; antes de puntuar el final de la ronda 4)

- **La distancia paga + ln 3 en TODOS los modelos con zona distal**, también en los de 200 µm. Los 200 µm salen del cálculo del ingeniero sobre la meseta local en la 3C, así que se eligieron mirando la 3C.
  - Modelos de la ronda 4 con zona distal: **+ ln 2 + ln 3 = 1,79.**
  - Que un modelo de sensibilidad (150 o 250 µm) entre al final queda pagado con eso; no paga nada más.
- **Para la entrega:** la posición de la zona de disparo es ⚪, sin dato anatómico y elegida para que la 3C pueda disparar. Si gana un modelo con zona distal, eso va en primer plano.

### 14.7 Adenda 9b: la variante de Para DmNav15 (PLAN §14.41; antes de correr)

**Dato** (Olson 2008, Tabla 1 🟢; en ovocito con TipE, no en LN 🟡):
- activación: V½ −11,4, k 7,3;
- inactivación rápida: V½ −34,9, k 5,5;
- s (Wang) y τ (3580): sin tocar; P = 0.
- Nota: la tabla de persistente/transitoria de la lectura (P/T 5,5 % «DmNav15») es de **Lin 2009**, que numera sus variantes de otra forma (aviso del investigador): no es esta variante. Para la DmNav15 de Olson no hay persistente medida, así que P 0 es coherente.
- La k de activación 7,3 viene con la variante (es medida). Sustituye a k_a 3,5 en estos modelos; no es una elección.

**Combinaciones:** DmNav15 × {zona actual (Para repartida en tronco y primarias); zona distal a 200 µm}.

**Malla de Seki** (mecánica, la misma LL y el suelo de −4,1; filtros de la §14.1: reposo ≤ −55 mV y pasivo posible a 40/50/60 pA), × g_Kdr {0,1; 3; 10; 30}:

| Zona | g_Na (nS/pF) | Corridas |
|---|---|---|
| Actual | {30, 38, 46, 56, 68, 82, 100, 120, 145, 175} | 4 |
| Distal | {4, 6, 8, 10, 12, 16, 20, 25, 30, 40, 50, 60, 80, 100, 125} | 4 |

- Las mallas suben más que en la adenda 9, porque la activación está ~14 mV más a la derecha y hará falta más g_Na.
- El corte tras 2 imposibles seguidos se mantiene.
- **Total: 8 corridas.**
- No se corren sensibilidades de distancia con DmNav15.

**Final:** además de lo de la §14.2, entra **el mejor de DmNav15**, el de mejor LL de Seki entre sus dos zonas que pase los filtros. Como mucho son 4 modelos en el final:

| Parte | Corridas |
|---|---|
| Mezcla: 4 modelos × 40/50/60 pA × 2 lecturas de D6 | 24 |
| Repetición: 4 modelos × 50 pA × 2 lecturas de D6 | 8 |
| **Final** | **≤ 32** (antes ≤ 24) |

**gdl de los modelos con DmNav15:**
- **+ ln 2 por la decisión «variante sí / no».** La variante se eligió ANTES de simular, con un criterio escrito por el biólogo («activación e inactivación las dos a la derecha, sin persistente»), y solo una de las 33 lo cumple: entre las 33 no se ha comparado ninguna por la puntuación. Por eso no paga ln 33. Lo que sí se decidió mirando (que la 3C no dispara con las curvas de antes) es usar o no una variante: una bifurcación binaria.
- **Pagaría ln 33** si después se probaran otras variantes de la tabla y se quedara la mejor por puntuación. Se escribe ya: **probar otra variante de Olson convierte el coste de todas en ln 33.**
- **Más lo de la ronda:**
  - DmNav15 con zona actual: + ln 2 (ronda) + ln 2 (variante) = 1,39;
  - DmNav15 con zona distal: + ln 2 + ln 3 + ln 2 = 2,48.

**Corridas de la ronda 4:**

| Parte | Corridas |
|---|---|
| Malla | 24 + 8 = 32 |
| Cribado de sensibilidad | ≤ 4 |
| Final | ≤ 32 |
| **Total** | **≤ 68** |

Van en tandas de ≤ 8. El banco comprueba la cabida en el tope de 350 y avisa al director si no cabe.

**Montaje** (lo pido al técnico o al ingeniero): variante de Para «dmnav15» en full2/full3, con las mismas convenciones que las variantes que ya existen. m³ con Boltzmann, con la conversión de V½/k de la conductancia a la compuerta igual que para O'Dowd y Ping. h∞ −34,9/5,5. Las τ, s y P, sin tocar. Con la variante apagada, igualdad bit a bit.
