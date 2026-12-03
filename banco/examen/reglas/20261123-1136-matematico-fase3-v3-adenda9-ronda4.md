## 14. Adenda 9: ronda 4, el motor 3 con la zona de disparo DISTAL (23/11, escrita ANTES de correrla y después de ver las rondas 3b y 3c, declarado)

**Motivo** (PLAN §14.40; `informes/ingenieria-ronda4.md`). Lejos del soma (≈ 250 µm por el cable), la meseta local de la 3C es ≈ −36,5 mV y no −24. Con h de O'Dowd × s de Wang hay ≈ 45 veces más sodio disponible en la meseta y la mitad de ventana antes del escalón. Así se separa lo que en las rondas 3b y 3c iba junto: excitabilidad en la meseta frente a pasivo posible. No hay números nuevos de canal.

### 14.1 Qué se corre

- **Estructura:** `motor3.zona = 'distal'`, con la clase siz (Para, Shab, Shaker = 1,11 × Para, y A) en los compartimentos de núcleo a ≥ `zona_desde_um` por el cable. El tronco y las primarias pasan a ser ramas. La extensión del detalle del reductor (DMAX 300) la fija el ingeniero ANTES de correr y no se cambia.
- **Distancia:** **200 µm, PRINCIPAL.** 150 y 250 µm son SENSIBILIDAD (fijadas ahora).
- **Curvas** (k_a 3,5, τ 3580, P 0):
  - **O'Dowd × Wang**, la principal;
  - **Ping × TEH1**, control (el ingeniero predice que no sirve).
- **Malla de Seki** (mecánica, la misma LL de la etapa 0 con el suelo de −4,1; sin disparo en Seki, el punto queda fuera):
  - g_Na ∈ {4, 6, 8, 10, 12, 16, 20, 25, 30, 40, 50, 60, 80} nS/pF. Va en escala geométrica alrededor de los ≈ 10 nS/pF que estima el ingeniero; la zona es pequeña (≈ 2,7 pF a ≥ 200 µm).
  - g_Kdr ∈ {0,1; 3; 10; 30}.
  - Una corrida por (curva, distancia, g_Kdr): 2 × 3 × 4 = **24 corridas**. El corte de `malla.js` tras 2 imposibles seguidos se mantiene.
- **Filtros antes de la 3C** (exigidas; si un candidato falla, pasa el siguiente por LL):
  - reposo libre estable ≤ −55 mV (adenda 7b);
  - pasivo de la 3C posible a 40, 50 y 60 pA (con «protocolo»).

### 14.2 Quién llega al final

- **De 200 µm:** los 2 mejores por LL de Seki que pasan los filtros, juntando las dos curvas. Es Seki quien elige la curva, igual que en la 3c.
- **De 150 y 250 µm (sensibilidad):** de cada (curva, distancia), el mejor que pase los filtros corre UNA 3C de cribado a 50 pA con D6 1,71: **≤ 4 corridas**.
  - Si alguno supera, por la puntuación de cribado, a los dos de 200 µm, **entra también al final pagando + ln 3** (la distancia elegida mirando).
  - Como mucho entra 1.
- **Final:** ≤ 3 modelos × 40/50/60 pA × D6 {1,71; 1,87} (≤ 18 corridas) + repetición 50 pA × 2 lecturas de D6, semillas 31–60 (≤ 6).
- **La misma puntuación del final** (v3 + adendas 3, 4, 4b, 5b, 5c y 6; reposo exigido ≤ −55 mV). Se compara con todo lo ya puntuado (la fase 1, B1-m3 M0 y los finalistas de la 3b).
- **Entrega:** criterio del §14.33.

### 14.3 Grados de libertad

- Base del motor 3 con ln 31 (como hasta ahora). La zona distal sustituye a «repartida»; no hay ningún número de canal nuevo.
- **+ ln 2 a todos los modelos de la ronda 4:** abrir la ronda (zona distal) se decidió mirando la 3C, como en la adenda 8c.
- **Elegir la curva** (O'Dowd × Wang o Ping × TEH1), g_Na y g_Kdr con Seki: calibración, **0**.
- **Distancia:** 200 µm, 0. **150 o 250 µm, + ln 3** si un modelo de sensibilidad entra al final.
- **La variante de Para del biólogo (B) NO entra** en esta adenda. Solo entraría con V½ medidas que traiga el investigador, en otra adenda (9b) escrita antes. Si no las trae, es la ronda 5.

### 14.4 Corridas

| Parte | Corridas |
|---|---|
| Malla de Seki | 24 |
| Cribado de sensibilidad | ≤ 4 |
| Final | ≤ 24 |
| **Total** | **≤ 52** |

- Van en tandas de ≤ 8 (motor 3).
- El tope de la fase autorizado es 350 (§14.40). El banco lleva la cuenta y avisa si estas 52 lo pasan.

### 14.5 Predicciones escritas antes (del ingeniero; no se usan para elegir)

1. El pasivo de la 3C será posible.
2. Habrá disparos en la meseta de la 3C.
3. En la 3C esos disparos serán PEQUEÑOS en el soma (pocos mV); en Seki, grandes.
4. El primer disparo de la 3C tardará más de 50 ms.

**Riesgo declarado:** la D14 (altura del disparo en el soma, 25–30 mV, lectura sin aprobar) puntúa como cota inferior con peso 0,5. Si la (3) se cumple, se castigará y se dirá. Una variante con sodio en las primarias para conducir sería otra adenda, escrita antes.
