## 16. Adenda 11: ronda 6, la ÚLTIMA (23/11, ANTES de correrla y después de la junta, en la que el ingeniero hizo 2 pruebas cortas: declarado)

**Motivo** (PLAN §14.49; `informes/ingenieria-junta-final.md`). El r4 da 1 disparo porque la zona distal se bloquea por despolarización (h ≈ 0,06 a −23 mV) por falta de potasio que no se inactiva. Además:
- en la ronda 4, la malla de g_Kdr terminaba en 30 nS/pF y el mejor punto cayó en ese BORDE;
- la única zona de disparo publicada en mosca (Gunay 2015) lleva ≈ 390 nS/pF de Shab.

**Base:** el r4, con zona distal a 200 µm, O'Dowd × Wang, k_a 3,5, τ 3580, P 0, A 3 y la base de ruido de la ronda 4.

### 16.1 Malla, filtros y final

- **Malla de Seki** (mecánica, la misma LL de la etapa 0 con el suelo de −4,1; mismo desempate del §14.44: umbral más cercano a −36, y si persiste, menor g_Na):
  - g_Kdr ∈ {60, 90, 150, 250} nS/pF en la zona;
  - g_Na ∈ {40, 50, 60, 70, 80, 100, 125, 150} nS/pF (más Shab pide más sodio para el mismo umbral);
  - una corrida por g_Kdr: **4 corridas**. El corte tras 2 imposibles seguidos se mantiene.
  - g_r se queda en 3 (el del r4). A no depende de g_Kdr en Seki inicial, y rehacerla costaría una curva por punto. **Declarado.**
- **Filtros** (exigidas): reposo libre estable ≤ −55 mV, pasivo de la 3C posible a 40, 50 y 60 pA, y D2 (≤ 5 % de semillas con disparo antes del escalón).
- **Final:** los 2 mejores que pasan los filtros:

  | Parte | Corridas |
  |---|---|
  | Mezcla: 2 × 40/50/60 pA × 2 lecturas de D6 | 12 |
  | Repetición: 2 × 50 pA × 2 lecturas de D6 | 4 |

- **Total de la ronda: 20 corridas**, en tandas de ≤ 8. Tope de la fase: 450.
- **La misma puntuación** (v3 + adendas 3, 4, 4b, 5b, 5c y 6, con las exigidas de reposo y D2), comparando con todo lo ya puntuado. **Entrega:** criterio del §14.33.

### 16.2 Grados de libertad (propuesta)

- **g_Kdr ya está contado** en la base (1, nominal), y aquí lo elige Seki: ampliar su malla no añade libertad frente a la 3C. Es el mismo argumento que el revisor aceptó para la segunda ampliación de g_Na (revisión 53). **0.**
- **Pero abrir la ronda 6 se decidió viendo la 3C:** el r4 da 1 disparo, y las 2 pruebas cortas del ingeniero en la 3C dieron 2–7 disparos. Es una bifurcación binaria tomada mirando la 3C: **+ ln 2 = 0,69.**
- El dato de Gunay (≈ 390 nS/pF) justifica el rango, pero **no quita la penalización**: la decisión de mirar ahí salió de la 3C.
- Total de los modelos de la ronda 6: lo del r4 (16,42) + 0,69 = **17,11.**

### 16.3 Criterio de cierre (escrito ahora)

- **La ronda 6 es la última de la fase,** pase lo que pase.
- **Medida:** en cada finalista de la ronda 6, sobre todas sus semillas del final (mezcla y repetición, 240), la fracción **F** de semillas con **al menos 1 disparo después de 0,5 s** del escalón (hasta el final del escalón).
- **Si F < 0,5 en los dos finalistas** (o no hay finalistas): la búsqueda **se cierra** con la entrega honesta. El motor 3 no reproduce el tren de disparos con los datos disponibles, y se entrega el ganador de la regla como «mejor hasta ahora» (§14.33), con la lista de lo que acierta y lo que no.
- **Si F ≥ 0,5 en algún finalista:** se puntúa como siempre y se entrega el ganador de la regla con su lista. **No se abre ninguna ronda más:** solo quedan la prueba en red (X4) y el examen sellado, los dos solo informativos (§14.49).
- F se da con su intervalo (binomial, 95 %). Si el intervalo cruza 0,5, se dice «indeciso» y cuenta como F < 0,5, que es lo conservador.
