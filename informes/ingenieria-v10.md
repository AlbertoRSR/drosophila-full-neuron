# V10 = V9-A + V9-B juntos sobre el finalista de V6 (tanda 4, PLAN-2 P2-90)

**Qué es:** el freno por uso del sodio (V9-A: para_uso_K 70, τ 230 ms) más el SK de 3 nS en la zona de disparo (V9-B: 0,3 nS/pF × 10 pF, τ del calcio 400 ms, K 5, n 4), los dos sobre el finalista de V6 (R 200 MΩ). Sin calibración nueva: los números son los ya fijados.

**Montaje:** `ingenieria/v10cand/v10_K70_sk3nS/` (full.js reexporta `entrega/full-v2/candidatos/v6/full.js`; parametros.json = la unión de `entrega/full-v2/alternativas/v9a_K70_t230` y `v9b_sk3nS`). La entrega no se toca. El motor aplica las dos piezas por separado (`v6.js`: usoSodio y skCalcio), así que se pueden sumar sin código nuevo.

**Predicción (pizarra, escrita antes de correr):** los dos frenos se suman en vez de taparse. 3C con 5–9 disparos; F–I de Salman por debajo de la de V9-A; pico de la media en la red en 35–60 Hz (A2 ✗). La tumba: pico en 82–100 con R4 ≤ 16.

## 1. Cribado: 3C (3 s, 3 semillas) y F–I de Salman

| | 3C (I_ΔV, 3 s) | D | Disparos (R4) | F–I de Salman a 150 / 200 / 250 / 300 / 350 pA (banda ≤ 4 / 5 / 9 / 10 / 11) |
|---|---|---|---|---|
| **V10** (`5821a3`; Salman `e14c7f`) | **6/6** | **2,489** | **7** | **7 / 12 / 17 / 20 / 21** |
| V9-B SK 3 nS sola | 6/6 | 2,509 | 8 | — |
| V9-A K 70 sola | 6/6 (20 semillas: 5/6) | 2,685 | 15 (20 semillas: 17,5) | 15,6 / 22,3 / 23,4 / 23,1 / 18,4 |
| Finalista de V6 | 5/6 (R4 ✗) | 2,444 | 24 | 22,4 / 30,6 / 32,6 / 30,0 / 26,4 |

- **3C:** 6/6 con 7 disparos (la real da 8), dentro de lo predicho (5–9). Es la mejor D de la 3C hasta hoy (2,489), aunque por poco frente a V9-B sola (2,509).
- **F–I de Salman (C):** baja frente a V9-A (a 150 pA, de 15,6 a 7; a 250 pA, de 23,4 a 17), como se predijo, pero sigue FUERA de la banda en 150–350 pA. Umbral, altura y adaptación ✓. τ y R son por construcción y no cuentan.
  - Límite: la corrida de Salman de V10 salió con 10 barridos (1 semilla), y las de comparación con 100. El AVISO del lector pide más semillas para R y τ, pero no para la F–I.
- **Condición de P2-90 (R4 ≤ 16 y F–I más baja): se cumple → paso a la red (A1–A4) con 3 semillas.**

## 2. Red de hoy (X4, olor de 2 s), 3 semillas (`t1red_v10_red_s1/2/3`; puntuacion_red.js)

| | A1 | A2 (pico de la media; dato 83,5 ± 1,5) | 7178 con olor (pico, s1/s2/s3) | A3 | A4 |
|---|---|---|---|---|---|
| **V10** | ✔ | **52,8 ± 13,0 Hz ✗** | 66 / 51 / 77 | ✗ | provisional |
| V9-A K 70 sola (mismas semillas) | ✔ | 115,1 ± 22,7 (? sin decidir) | 160 / 92 / 139 | ✗ | provisional |

- **Predicción (35–60 Hz, A2 ✗): se cumple.** La tumba (82–100 con R4 ≤ 16) no salta.
- **Lectura:** los dos frenos no se reparten el trabajo, se suman. El SK de 3 nS frena la ráfaga larga de la red igual que sin V9-A (V9-B sola: 56 Hz), y V9-A frena todavía un poco más. Lo que arregla R4 en la 3C es lo mismo que hunde el pico en la red. Es el compromiso de §13 de ingenieria-a3.md, que con V10 sigue igual.
- **Frase (MISION §3.6): «no ha salido V10 (V9-A K 70 + SK 3 nS) sobre el finalista de V6»:** la 3C sale 6/6 con 7 disparos, pero en la red A2 falla (53 Hz).

## 3. Valores de SK permitidos por P2-90 (1,5 y 4,5 nS): decisión
- **4,5 nS no se corre:** frena más que 3 nS. Con 3 nS la red ya da 53 Hz y la 3C ya cumple R4, así que solo puede empeorar A2. No hay nada que ganar.
- **1,5 nS sí:** es el único lado que puede levantar A2 (V9-B sola con 1 nS: 93 Hz) sin perder R4 (V9-A ya aporta). Declarado en PLAN-2 P2-90 antes de correrlo. Predicción en la pizarra.

## 4. V10 con SK 1,5 nS (declarado en P2-90): cribado y red con 3 semillas

| | 3C (3 s, 3 semillas) | D | Disparos | F–I de Salman a 150 / 200 / 250 / 300 / 350 pA | Red: pico de la media (3 semillas) | 7178 con olor | Criba (--criba) |
|---|---|---|---|---|---|---|---|
| **V10 SK 1,5 nS** (`d71f03`, `ed300a`, `t1red_v10sk15_red_s1–3`) | **6/6** | 2,593 | 10 | 11 / 18 / 22 / 21 / 22 | **69,1 ± 14,9 (≈)** | 102 / 61 / 91 | **3/4: A1 ✓, A2 ≈, A3 ✗, A4 ≈p** |
| V10 SK 3 nS | 6/6 | 2,489 | 7 | 7 / 12 / 17 / 20 / 21 | 52,8 ± 13,0 ✗ | 66 / 51 / 77 | 2/4 |
| V9-A K 70 sola | 6/6 (20 semillas: 5/6) | 2,685 | 15 (20: 17,5) | 15,6 / 22,3 / 23,4 / 23,1 / 18,4 | 115,1 ± 22,7 (≈) | 160 / 92 / 139 | 3/4 |

- **Predicción (pizarra `v10sk15`):** 3C 6/6 con 9–13 ✔ (10); F–I entre V10 3 nS y V9-A ✔; red 65–90 ✔ (69). La tumba (< 60 o R4 > 16) no salta.
- **Lectura:** con 3 semillas es la primera variante que pasa a la vez la 3C (6/6, R4 ✔) y la criba de la red (A2 ≈). Pero el centro de A2 (69 Hz) queda POR DEBAJO de la banda 82–85, y solo es «compatible» por el error de 3 semillas. Con 20 lo más probable es que quede fuera por abajo, mientras que V9-A, con 20, quedó dentro. La F–I de Salman baja frente a V9-A, pero sigue fuera.
- **Lo que no cuenta:** el SK se eligió mirando la 3C y la red (P2-90), así que ni R4 ni A2 de esta variante son predicción.
- **Siguiente paso (P2-90: «si queda bien, con 20»):** queda bien en la criba. Las 20 semillas en la red y en la 3C NO están lanzadas: se lo propongo antes al director.
- **Gasto de la tanda 4:** 12 corridas (V10 3 nS: 3C, Salman × 2 y red × 3; SK 1,5 nS: 3C, Salman y red × 3).
