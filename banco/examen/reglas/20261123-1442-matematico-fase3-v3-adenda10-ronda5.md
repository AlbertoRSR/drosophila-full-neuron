## 15. Adenda 10: ronda 5 sobre el mejor del motor 3 de la ronda 4 (23/11, ANTES de correrla y después de ver la ronda 4, declarado)

**Motivo** (PLAN §14.47). El mejor del motor 3 (zona distal a 200 µm, O'Dowd × Wang, g_Na 60, g_Kdr 30, g_r 3) acierta el primer disparo, el reposo y la meseta. Falla dos cosas:
- da 1 solo disparo (real 8);
- el disparo llega pequeño al soma (D14 ≈ 1,4 mV).

Dos cambios con base biológica, que se pueden combinar:
- **R (ruido):** el ruido sináptico de conductancias ACh + GABA en las ramas, en lugar de la corriente OU en el soma. Opción 2 del biólogo: el IPSP desinactiva el sodio de la meseta.
- **C (conducción):** sodio que conduce a lo largo de las neuritas primarias, para D14 (segunda variante del ingeniero).

**Base de todos los modelos de la ronda:** el mejor r4, con todos sus números. Los detalles de montaje los da el ingeniero y se congelan con su sha antes del cribado.

### 15.1 Qué se calibra y con qué

**R: ruido sináptico.**
- g_ACh(t) y g_GABA(t): fluctuaciones de media cero, procesos OU de conductancia en las ramas, con E_ACh = 0 mV y E_GABA = E_Cl de las ramas.
- **La media de la red queda «dentro»** (como en H10): ya está en el reposo y en la R medidos. Si la forma del motor no deja que la conductancia baje de cero y eso mueve la media, el banco da el desplazamiento del reposo y de la meseta.
- **E_Cl de las ramas: −74 mV** ⚪ (MN5, el cloruro natural lejos de la pipeta). Fijado ahora, sin elegir. Sensibilidad: el cloruro de la pipeta, solo como información.
- **Tres números calibrados:** σ_ACh, σ_GABA y una memoria τ común.
  - Datos: **D6** (sd en la meseta 1,71 y 1,87, las dos lecturas en la mezcla; autocorrelación a 19, 38 y 57 ms) y **D13** (sd antes del escalón 1,24).
  - **Cómo:** malla de σ_ACh × σ_GABA × τ ∈ {20, 40, 60, 80} ms. Gana la de menor χ² con el error de lectura de cada número (el del lector; ± 0,1 mV en las sd y ± 0,05 en las autocorrelaciones si no consta otro). La malla de σ la fija el ingeniero en su montaje.
  - **Por qué hacen falta los dos:** el cociente D13/D6 (0,71) es lo que fija σ_GABA/σ_ACh. ACh hace más ruido cuanto más abajo está el voltaje; GABA, cuanto más arriba.
- **D6 y D13 ya estaban gastadas** y no puntúan.
- **Cuenta:** sustituye al bloque de ruido de conductancia de la adenda 5c (σ, τ y E_n, 3 números) por otros 3. **0 netos.**

**C: sodio conductor en las primarias.**
- Para (con Shab y Shaker en la proporción de la zona) en las neuritas primarias, desde el final del tronco (≈ 66 µm) hasta la zona distal.
- **Densidad: la MISMA por pF que la zona,** fijada ahora. No se calibra con D14, que puntúa (sería comérsela).
- Como cambia el umbral, g_Na y g_Kdr se rehacen con la malla de Seki (mecánica, la misma LL): g_Na {30, 40, 50, 60, 70, 80, 100} × g_Kdr {0,1; 3; 10; 30}. Son 4 corridas, con los filtros de siempre (reposo ≤ −55, pasivo a 40/50/60 pA, D2 en el final).
- g_r se rehace con la curva inicial de Seki: 1 corrida de `curva.js`.

### 15.2 Modelos y gdl

| Modelo | Ruido | Primarias |
|---|---|---|
| r5-R | sináptico | sin sodio |
| r5-C | OU de conductancia (5c) | con sodio |
| r5-RC | sináptico | con sodio |

- **Penalización de la ronda: + ln 4 = 1,39 en los tres.** Es elegir 1 de las 4 combinaciones (ruido × conducción) mirando la ronda 4. Se suma a lo que ya paga el r4 (ln 2 + ln 3 = 1,79): **3,18 en total.**
- **E_Cl −74 fijado** y la densidad de las primarias igual a la de la zona: **0**.

### 15.3 Corridas (tandas de ≤ 8, motor 3)

| Parte | Detalle | Corridas |
|---|---|---|
| Calibración del ruido R | r5-R y r5-RC, una malla de ruido cada uno | 2 |
| Malla de Seki de C, y curva de g_r | 4 + 1 (la RC usa los g de C) | 5 |
| Cribado | 3 modelos × 3C a 50 pA con D6 1,71 | 3 |
| Final | los modelos que pasen los filtros (≤ 3) × 40/50/60 pA × 2 lecturas de D6 | ≤ 18 |
| Repetición | ≤ 3 × 50 pA × 2 lecturas de D6 | ≤ 6 |
| **Total** | | **≤ 34** |

El tope de la fase es 450 (§14.47).

### 15.4 Puntuación y entrega

- **La misma de siempre:** v3 + adendas 3, 4, 4b, 5b, 5c y 6, con las exigidas de reposo ≤ −55 mV y D2 (≤ 5 % de semillas con disparo antes del escalón).
- **Comparación** con todo lo ya puntuado (la fase 1, el mejor r4 y los demás).
- **Entrega:** criterio del §14.33. Se dan también la validación por bloques y la lista de ⚪, con **E_Cl de las ramas −74 ⚪** y la posición de la zona distal ⚪ en primer plano.

### 15.5 Predicciones escritas antes

- Con R, más disparos tardíos, de rebote tras los IPSP; D9 y D10 deberían subir.
- Con C, D14 debería subir de ≈ 1,4 mV hacia la decena de mV, pero quizá adelante el primer disparo (D7).
