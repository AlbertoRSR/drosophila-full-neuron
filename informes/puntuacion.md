# Puntuación — ronda 6: A calibrada con la población de Seki (2–3 nS) y H8 rehecha con A 2 y A 3 (22/11/2026)

*Banco. Motor sha256 2a173a72… (H10 apagada = b3836a72 bit a bit) · reglas A-con-Seki v6d DEFINITIVA y detalles del banco -022512 · PLAN §12.23–§12.26 · C absoluta · umbral de Seki (−13,8) con CADA A · ruido OU τI 40 ms (no depende de A) · 30 semillas · puntúa la lectura vectorial; D7 gastada (15 comprobaciones) · B fuera · ⚠ aviso 3 s / 6 s abierto · escalón ⚪.*

## R6.1 A con la réplica de población de Seki Fig. 2 D4
- 6 células en los cuantiles de N(−36,0; 7,9), escalones de 7,5 mV, sin ruido: **A = 2 nS** en las 5 variantes (χ² 3,9–4,7; margen {2}, ≈ 1,5–2,5 nS con esta malla). Los 0 Hz se cumplen.
- Información: escalones de 5 y 10 mV y DE 5 → el margen contiene 2; **DE 12 → {3}** (4 de 5 variantes) → **A «2–3 nS, depende de la dispersión»** (PLAN §12.26).
- Comprobación tardía: **NO pasa** (χ²/3 64–90; el modelo da 1,7–1,9 Hz en −25 sin corregir, la real 0,14). Gastada; no toca A.

## R6.2 H8 con A 2 y A 3 (las 21 combinaciones de la v3b, Seki propia con cada A, solo D7)
- **A 2: 2 admisibles de 85** (V11 k_a 5,5 / −40; V11 k_a 8,9 / −44). **A 3: 3 de 94** (además V11 k_a 4,3 / −38). V11 k_a 4,3 / −38 y V13 / −41 salen del margen de Seki con A 2. Tabla: `banco/registros/h8_A2_A3_admisibles.md`.
- D7 no depende de A (el primer disparo llega antes de que A actúe): mismos números que con 3,97. Por eso lo ya medido vale aquí: con entrada de la lenta de DUM a 10 o 30 s ninguna pasa (`H8D7te_*`) → siguen siendo «admisibles solo con la entrada rápida supuesta». V11 k_a 8,9 pasa D7 a 40–50 pero no a 60 pA (`H8D7p_*`).

## R6.3 Tabla entera de la 3C (D8–D16) de TODAS las admisibles y de V1/−43 de referencia, con A 2 y A 3, a 40/50/60 pA

| Combinación (variante · umbral · A · pA) | COMP ✔ (15, sin D7) | D8 (3) | D9 tras 2 s (4) | D10 (8) | 1,025–2,07 s (0) | D11 (−17,6) | D12 (0,67) | D16 mayor (1,76) | D16 mediana (0,80) | D15 mín. (−46,1) | D17 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| V11ka4.3 · −38 · A 3 · 40 pA | 8/15 | 1,3 ✘ | 1,5 ✘ | 6,6 ✔ | 2,0 ✘≈ | −20,1 ✘ | 0,65 ✔ | 0,94 ✘ | 0,46 ✘ | −47,9 ✔ | 0,0 ✔ |
| V11ka4.3 · −38 · A 3 · 50 pA | 8/15 | 1,5 ✘ | 1,5 ✘ | 7,4 ✔ | 2,1 ✘≈ | −20,1 ✘ | 0,43 ✔ | 0,93 ✘ | 0,40 ✘ | −47,9 ✔ | 0,0 ✔ |
| V11ka4.3 · −38 · A 3 · 60 pA | 9/15 | 1,7 ✔ | 1,7 ✘ | 8,2 ✔ | 2,2 ✘≈ | −20,2 ✘ | 0,33 ✔ | 0,91 ✘ | 0,36 ✘ | −47,9 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 2 · 40 pA | 8/15 | 1,6 ✘≈ | 1,2 ✘ | 7,1 ✔ | 1,9 ✘≈ | −20,0 ✘ | 0,41 ✔ | 0,91 ✘ | 0,35 ✘ | −47,9 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 2 · 50 pA | 9/15 | 1,6 ✔ | 1,2 ✘ | 7,7 ✔ | 2,2 ✘≈ | −20,0 ✘ | 0,27 ✔ | 0,88 ✘ | 0,34 ✘ | −47,9 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 2 · 60 pA | 10/15 | 1,8 ✔ | 1,3 ✘ | 8,4 ✔ | 2,2 ✘≈ | −20,0 ✘ | 0,15 ✔ | 0,88 ✔ | 0,30 ✘ | −47,9 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 3 · 40 pA | 8/15 | 1,3 ✘ | 1,3 ✘ | 6,1 ✘ | 1,7 ✘≈ | −20,0 ✘ | 0,56 ✔ | 0,92 ✘ | 0,49 ✔ | −47,9 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 3 · 50 pA | 8/15 | 1,4 ✘ | 1,2 ✘ | 6,9 ✔ | 2,0 ✘≈ | −20,0 ✘ | 0,32 ✔ | 0,91 ✘ | 0,37 ✘ | −47,9 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 3 · 60 pA | 10/15 | 1,6 ✔ | 1,2 ✘ | 7,5 ✔ | 2,1 ✘≈ | −20,1 ✘ | 0,29 ✔ | 0,95 ✔ | 0,35 ✘ | −47,9 ✔ | 0,0 ✔ |
| V11ka8.9 · −44 · A 2 · 40 pA | 7/15 | 0,3 ✘ | 0,0 ✘ | 1,7 ✘ | 0,1 ✔ | −19,2 ✘ | 2,09 ✘ | 0,75 ✘ | 0,75 ✔ | −47,8 ✔ | 0,0 ✔ |
| V11ka8.9 · −44 · A 2 · 50 pA | 8/15 | 0,4 ✘ | 0,0 ✘ | 1,9 ✘ | 0,2 ✔ | −19,2 ✔ | 1,98 ✘ | 0,78 ✘ | 0,77 ✔ | −47,8 ✔ | 0,0 ✔ |
| V11ka8.9 · −44 · A 2 · 60 pA | 8/15 | 0,5 ✘ | 0,0 ✘ | 2,2 ✘ | 0,2 ✔ | −19,2 ✔ | 2,05 ✘ | 0,70 ✘ | 0,64 ✔ | −47,8 ✔ | 0,0 ✔ |
| V11ka8.9 · −44 · A 3 · 40 pA | 7/15 | 0,3 ✘ | 0,0 ✘ | 1,6 ✘ | 0,1 ✔ | −19,2 ✘ | 2,27 ✘ | 0,78 ✘ | 0,78 ✔ | −47,8 ✔ | 0,0 ✔ |
| V11ka8.9 · −44 · A 3 · 50 pA | 8/15 | 0,4 ✘ | 0,0 ✘ | 1,8 ✘ | 0,1 ✔ | −19,2 ✔ | 2,12 ✘ | 0,80 ✘ | 0,80 ✔ | −47,8 ✔ | 0,0 ✔ |
| V11ka8.9 · −44 · A 3 · 60 pA | 8/15 | 0,3 ✘ | 0,0 ✘ | 1,9 ✘ | 0,1 ✔ | −19,2 ✔ | 2,04 ✘ | 0,80 ✘ | 0,79 ✔ | −47,8 ✔ | 0,0 ✔ |
| V1 · −43 · A 2 · 40 pA | 6/15 | 4,8 ✘≈ | 14,3 ✘ | 34,9 ✘ | 8,1 ✘ | −24,6 ✘ | 0,15 ✔ | 0,62 ✘ | 0,14 ✘ | −49,0 ✘ | 0,0 ✔ |
| V1 · −43 · A 2 · 50 pA | 6/15 | 6,0 ✘ | 15,7 ✘ | 40,7 ✘ | 9,5 ✘ | −24,5 ✘ | −0,04 ✔ | 0,64 ✘ | 0,11 ✘ | −49,1 ✘ | 0,0 ✔ |
| V1 · −43 · A 2 · 60 pA | 6/15 | 7,2 ✘ | 17,0 ✘ | 47,2 ✘ | 11,2 ✘ | −24,3 ✘ | −0,23 ✔ | 0,64 ✘ | 0,09 ✘ | −49,1 ✘ | 0,0 ✔ |
| V1 · −43 · A 3 · 40 pA | 7/15 | 3,7 ✔ | 12,9 ✘ | 28,2 ✘ | 5,9 ✘ | −24,9 ✘ | 0,65 ✔ | 0,61 ✘ | 0,18 ✘ | −49,3 ✘ | 0,0 ✔ |
| V1 · −43 · A 3 · 50 pA | 6/15 | 4,4 ✘≈ | 14,0 ✘ | 32,2 ✘ | 7,3 ✘ | −24,8 ✘ | 0,23 ✔ | 0,61 ✘ | 0,15 ✘ | −49,0 ✘ | 0,0 ✔ |
| V1 · −43 · A 3 · 60 pA | 6/15 | 5,0 ✘ | 15,0 ✘ | 36,3 ✘ | 8,4 ✘ | −24,7 ✘ | 0,03 ✔ | 0,62 ✘ | 0,13 ✘ | −49,0 ✘ | 0,0 ✔ |

**Qué falla y cuánto:** en todas las admisibles fallan **D9** (disparos tras 2 s: 0–1,7 frente a 4) y, salvo V11 k_a 8,9, la **pausa de 1–2 s** (1,7–2,2 frente a 0; marginal por escala, no cuenta sola) y **D11** (−20,0 frente a −17,6). V11 k_a 8,9 hace la pausa y D11 (a 50/60 pA), pero casi no dispara (1,6–2,2 disparos frente a 8; D8, D9, D10, D12 y D16-mayor ✘). Las admisibles dan **7–10 de 15**; V1 sin H8, de referencia, 6–7 de 15 (28–47 disparos, sin pausa). Cambiar A de 2 a 3 mueve poco (±1 comprobación).

---

# Puntuación — H8 (curvas del sodio), admisibles por D7 puntuadas con la tabla entera (ronda 4, 22/11/2026)

*Banco. Motor sha256 b3836a72… · regla `banco/examen/reglas/20261122-005456-director-H8-variantes-v2.md` + v3 + **v3b CONGELADA** · C absoluta en todas (C.ka 5,5 ⚪) · umbral base de Seki con −13,8 por variante · ruido τI 40 ms (4,43/5,54/6,69 pA) · 30 semillas · puntúa la lectura vectorial · **D7 es ya CALIBRACIÓN gastada (no cuenta)**: 15 comprobaciones · B fuera · ⚠ aviso 3 s / 6 s abierto · escalón ⚪.*

## H8.1 Admisibilidad (solo D7)
- 21 combinaciones de curva (13 de ovocito, 8 de neurona) × todo su margen de Seki × A 1/3,97/8 = **276 corridas**. Tabla: `banco/registros/h8/tabla_admisibles.md`.
- **12 admisibles**, todas con la lenta de DUM (Lapied 2001, cucaracha: préstamo ⚪) y cada una solo en el umbral más alto de su margen: V11 k_a 4,3 / −38; V11 k_a 5,5 / −40; V11 k_a 8,9 / −44; V13 / −41 (× A 1/3,97/8; A no cambia D7).
- Pasan por ANCHURA: p5 0,003–0,006 s, mediana 0,07–0,09, real 0,169 cerca del p95.
- A 40/60 pA: pasan V11 k_a 4,3, V11 k_a 5,5 y V13; V11 k_a 8,9 solo a 40–50.
- **Con entrada de la lenta a 10 o 30 s no pasa ninguna** → «admisibles solo con la entrada rápida supuesta (3,58 s, medida a −10 mV)».
- **H8-ovocito tumbada** (D7 0,002–0,04 s en todo el margen). H8-neurona se evaluó cuando la anterior ya había fallado (v3b punto 3): vale menos como apoyo.

## H8.2 Puntuación con la tabla entera de TODAS las admisibles (33 corridas; sin elegir)

| Combinación (variante · umbral · A · pA) | COMP ✔ vectorial (puntúa; D7 ya es CAL) | D8 grupo (real 3) | D9 tras 2 s (real 4) | D10 disparos (real 8) | 1,025–2,07 s (real 0) | D11 máx. (real −17,6) | D12 (real 0,67) | D16 mayor intervalo (real 1,76) | D15 mín. (real −46,1) | D17 reposo |
|---|---|---|---|---|---|---|---|---|---|---|
| V11ka4.3 · −38 · A 1 · 40 pA | 10/15 | 2,2 ✔ | 1,7 ✘ | 10,2 ✔ | 2,9 ✘≈ | −20,2 ✘ | 0,10 ✔ | 0,91 ✔ | −48,0 ✔ | 0,0 ✔ |
| V11ka4.3 · −38 · A 1 · 50 pA | 9/15 | 2,6 ✔ | 1,8 ✘ | 11,7 ✔ | 3,1 ✘≈ | −20,2 ✘ | −0,07 ✔ | 0,87 ✘ | −48,0 ✔ | 0,0 ✔ |
| V11ka4.3 · −38 · A 1 · 60 pA | 8/15 | 2,9 ✔ | 2,0 ✘ | 13,4 ✘ | 3,6 ✘≈ | −20,3 ✘ | −0,11 ✔ | 0,86 ✘ | −48,1 ✔ | 0,0 ✔ |
| V11ka4.3 · −38 · A 3.97 · 40 pA | 8/15 | 1,2 ✘ | 1,6 ✘ | 6,3 ✔ | 1,9 ✘≈ | −20,1 ✘ | 0,83 ✔ | 0,95 ✘ | −47,9 ✔ | 0,0 ✔ |
| V11ka4.3 · −38 · A 3.97 · 50 pA | 8/15 | 1,3 ✘ | 1,5 ✘ | 6,8 ✔ | 2,0 ✘≈ | −20,2 ✘ | 0,62 ✔ | 0,94 ✘ | −47,9 ✔ | 0,0 ✔ |
| V11ka4.3 · −38 · A 3.97 · 60 pA | 8/15 | 1,4 ✘ | 1,6 ✘ | 7,5 ✔ | 2,1 ✘≈ | −20,2 ✘ | 0,58 ✔ | 0,92 ✘ | −47,9 ✔ | 0,0 ✔ |
| V11ka4.3 · −38 · A 8 · 40 pA | 8/15 | 0,9 ✘ | 1,9 ✘ | 5,9 ✘ | 1,6 ✘≈ | −20,4 ✘ | 2,43 ✔ | 1,12 ✔ | −47,9 ✔ | 0,0 ✔ |
| V11ka4.3 · −38 · A 8 · 50 pA | 8/15 | 1,0 ✘ | 1,8 ✘ | 6,1 ✘ | 1,6 ✘≈ | −20,4 ✘ | 1,84 ✔ | 1,10 ✔ | −47,9 ✔ | 0,0 ✔ |
| V11ka4.3 · −38 · A 8 · 60 pA | 10/15 | 1,2 ✘ | 1,8 ✘ | 6,5 ✔ | 1,8 ✘≈ | −20,3 ✘ | 1,56 ✔ | 1,01 ✔ | −47,9 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 1 · 40 pA | 10/15 | 2,1 ✔ | 1,3 ✘ | 9,1 ✔ | 2,3 ✘≈ | −20,0 ✘ | 0,22 ✔ | 0,89 ✔ | −48,0 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 1 · 50 pA | 10/15 | 2,4 ✔ | 1,3 ✘ | 10,6 ✔ | 2,6 ✘≈ | −20,1 ✘ | 0,07 ✔ | 0,87 ✔ | −48,0 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 1 · 60 pA | 8/15 | 2,7 ✔ | 1,5 ✘ | 12,1 ✘ | 2,9 ✘≈ | −20,1 ✘ | 0,07 ✔ | 0,89 ✔ | −48,0 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 3.97 · 40 pA | 9/15 | 1,2 ✘ | 1,3 ✘ | 5,7 ✘ | 1,6 ✘≈ | −20,0 ✘ | 0,82 ✔ | 0,95 ✔ | −47,9 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 3.97 · 50 pA | 9/15 | 1,2 ✘ | 1,4 ✘ | 6,3 ✔ | 1,8 ✘≈ | −20,0 ✘ | 0,64 ✔ | 1,00 ✔ | −47,9 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 3.97 · 60 pA | 9/15 | 1,4 ✘ | 1,3 ✘ | 7,0 ✔ | 2,0 ✘≈ | −20,1 ✘ | 0,39 ✔ | 0,98 ✔ | −47,9 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 8 · 40 pA | 8/15 | 0,9 ✘ | 1,4 ✘ | 5,2 ✘ | 1,4 ✘≈ | −20,2 ✘ | 1,96 ✔ | 1,06 ✔ | −47,9 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 8 · 50 pA | 8/15 | 0,9 ✘ | 1,4 ✘ | 5,4 ✘ | 1,5 ✘≈ | −20,2 ✘ | 1,65 ✔ | 1,04 ✔ | −47,9 ✔ | 0,0 ✔ |
| V11ka5.5 · −40 · A 8 · 60 pA | 9/15 | 1,1 ✘ | 1,5 ✘ | 5,9 ✘ | 1,6 ✘≈ | −20,2 ✘ | 1,27 ✔ | 0,97 ✔ | −47,9 ✔ | 0,0 ✔ |
| V11ka8.9 · −44 · A 1 · 40 pA | 7/15 | 0,4 ✘ | 0,0 ✘ | 1,9 ✘ | 0,1 ✔ | −19,2 ✘ | 1,91 ✘ | 0,68 ✘ | −47,8 ✔ | 0,0 ✔ |
| V11ka8.9 · −44 · A 1 · 50 pA | 8/15 | 0,5 ✘ | 0,0 ✘ | 2,2 ✘ | 0,2 ✔ | −19,2 ✔ | 1,90 ✘ | 0,68 ✘ | −47,8 ✔ | 0,0 ✔ |
| V11ka8.9 · −44 · A 3.97 · 40 pA | 7/15 | 0,3 ✘ | 0,0 ✘ | 1,6 ✘ | 0,1 ✔ | −19,2 ✘ | 2,43 ✘ | 0,80 ✘ | −47,8 ✔ | 0,0 ✔ |
| V11ka8.9 · −44 · A 3.97 · 50 pA | 8/15 | 0,3 ✘ | 0,0 ✘ | 1,7 ✘ | 0,1 ✔ | −19,2 ✔ | 2,25 ✘ | 0,80 ✘ | −47,8 ✔ | 0,0 ✔ |
| V11ka8.9 · −44 · A 8 · 40 pA | 7/15 | 0,4 ✘ | 0,0 ✘ | 1,5 ✘ | 0,1 ✔≈ | −19,2 ✘ | 3,09 ✘ | 0,82 ✘ | −47,8 ✔ | 0,0 ✔ |
| V11ka8.9 · −44 · A 8 · 50 pA | 9/15 | 0,4 ✘ | 0,0 ✘ | 1,7 ✘ | 0,1 ✔ | −19,2 ✔ | 2,78 ✘ | 0,88 ✔ | −47,8 ✔ | 0,0 ✔ |
| V13 · −41 · A 1 · 40 pA | 11/15 | 1,7 ✔ | 1,2 ✘ | 8,0 ✔ | 2,1 ✔ | −20,0 ✘ | 0,28 ✔ | 0,92 ✔ | −47,9 ✔ | 0,0 ✔ |
| V13 · −41 · A 1 · 50 pA | 10/15 | 2,1 ✔ | 1,4 ✘ | 9,5 ✔ | 2,5 ✘≈ | −20,1 ✘ | 0,09 ✔ | 0,98 ✔ | −48,0 ✔ | 0,0 ✔ |
| V13 · −41 · A 1 · 60 pA | 10/15 | 2,3 ✔ | 1,5 ✘ | 10,6 ✔ | 2,7 ✘≈ | −20,1 ✘ | 0,14 ✔ | 0,95 ✔ | −48,0 ✔ | 0,0 ✔ |
| V13 · −41 · A 3.97 · 40 pA | 9/15 | 1,1 ✘ | 1,2 ✘ | 5,2 ✘ | 1,4 ✘≈ | −20,1 ✘ | 0,89 ✔ | 1,09 ✔ | −47,9 ✔ | 0,0 ✔ |
| V13 · −41 · A 3.97 · 50 pA | 9/15 | 1,1 ✘ | 1,3 ✘ | 5,7 ✘ | 1,6 ✘≈ | −20,1 ✘ | 0,72 ✔ | 1,06 ✔ | −47,9 ✔ | 0,0 ✔ |
| V13 · −41 · A 3.97 · 60 pA | 10/15 | 1,2 ✘ | 1,3 ✘ | 6,2 ✔ | 1,8 ✘≈ | −20,1 ✘ | 0,66 ✔ | 1,01 ✔ | −47,9 ✔ | 0,0 ✔ |
| V13 · −41 · A 8 · 40 pA | 7/15 | 0,8 ✘ | 1,3 ✘ | 4,8 ✘ | 1,3 ✘≈ | −20,2 ✘ | 1,89 ✔ | 1,05 ✘ | −47,9 ✔ | 0,0 ✔ |
| V13 · −41 · A 8 · 50 pA | 7/15 | 1,0 ✘ | 1,4 ✘ | 5,1 ✘ | 1,3 ✘≈ | −20,2 ✘ | 1,44 ✔ | 1,05 ✘ | −47,9 ✔ | 0,0 ✔ |
| V13 · −41 · A 8 · 60 pA | 8/15 | 0,9 ✘ | 1,3 ✘ | 5,3 ✘ | 1,5 ✘≈ | −20,2 ✘ | 1,29 ✔ | 1,04 ✔ | −47,9 ✔ | 0,0 ✔ |

**Qué falla y cuánto (en todas o casi todas):** D9 disparos tras 2 s (0–2 frente a 4), D11 máximo sin disparo (−19 a −20 frente a −17,6; ✔ solo V11 k_a 8,9 a 50 pA), la pausa 1,025–2,07 s (1,3–3,6 frente a 0; marginal por escala en casi todas: no cuenta solo), D8 con A 3,97/8 (≈ 1 frente a 3). **Mejora respecto a la línea base:** D10 (1,5–13 frente a 8; ✔ en 14 de 33), D16 mayor intervalo (0,9–1,1 s; ✔ en 21 de 33), D12 ✔ casi siempre. V11 k_a 8,9 se queda casi callada (1,5–2,2 disparos). Rango: 7–11 de 15 ✔.

Regla v2 punto 6: **H8 (con la lenta de DUM y la entrada rápida supuesta) retrasa el primer disparo y reduce el número de disparos, pero no da los disparos tardíos (D9), ni la pausa de 1–2 s, ni el soma a −17,6 sin disparar (D11).**

---

# Puntuación — LÍNEA BASE CORREGIDA (ronda 3, 22/11/2026; lo más reciente arriba)

*Banco. Motor sha256 d4cad0f5…cdae04 (OK REVISOR MONTAJE ronda 3) · config `banco/config_corregido.json` (OK REVISOR CONFIG, caso principal) · B fuera (B 0,125 en espera, PLAN §10.23) · E 0,5535 nS · EK −97,9 · sello y R pasiva del motor (D1 −45,3, ΔV 21,75) · ruido OU calibrado con D6 sin disparos: τI 40 ms, 4,43/5,54/6,69 pA a 40/50/60 pA · umbral base del margen de Seki (−43 … −41) y −40 al lado · A 3,97 nS (⚪: D5 no la acota; A 1 y 8 al lado, PLAN §10.25) · 30 semillas · **puntúa la lectura vectorial** (escalón 6,0 s, pluma elíptica, 8 disparos); el .npy informa · ⚠ aviso 3 s / 6 s abierto · escalón 50 pA ⚪ (40/60 al lado). Reglas escritas antes: `banco/examen/reglas/20261122-003353-banco-calibraciones.md`. Resultados: `banco/resultados/base_*.json`; registros `banco/registros/base_*.log`; resumen por diana: `node banco/resumen_base.js`.*

## L1. Resultado en una frase

**El modelo corregido dispara DEMASIADO y DESDE EL PRIMER INSTANTE en todo el margen (umbral, C, escalón y A):** 5–9 de 16 comprobaciones ✔ con la lectura que puntúa (7 en el centro del margen). (No es comparable con los 8 de 18 de la partida: aquella usaba otra lectura, otra tabla y otro montaje.) **B 0,125 no está en esta línea base** (quedó en espera, PLAN §10.23; su D3 ya sale exacto con el motor b3836a72). Fallan siempre, lejos (no por azar), en las 28 corridas: D7 primer disparo (0,00 s frente a 0,17), D10 número de disparos (11–58 frente a 8), la pausa de 1–2 s (3–14 disparos frente a 0), D11 máximo sin disparo (−21 a −26 frente a −17,6), D16 intervalos (el mayor 0,5–1,0 s frente a 1,76; mediana 0,2–0,3 frente a 0,80). Como información (no es comprobación: D6 es calibración, hecha sin disparos), la sd de la meseta con disparos sale 2,1–3,6 frente a 1,71. Se cumplen siempre o casi D2, D9 último disparo, D15 a +0,1 s y media 0,8–1,8 s, D17, D8 y D12.

## L2. Tabla por corrida (lectura vectorial; ✔/✘ = cumple el criterio [p5 − margen, p95 + margen])

| Corrida (C · pA · umbral base · A) | COMP ✔ vectorial (puntúa) | COMP ✔ .npy (informa) | D7 1.er disparo s (real 0,17) | D10 disparos (real 8) | 1,025–2,07 s (real 0) | D11 máx. mV (real −17,6) | D3 meseta con disparos (real −23,6; informa) | D6 sd con disparos (real 1,71; información, CAL sin disparos) | D16 mayor intervalo s (real 1,76) | D15 mín. (real −46,1) |
|---|---|---|---|---|---|---|---|---|---|---|
| absoluta · 40 · −40 · A 3,97 | 8/16 | 10/16 | 0,01 ✘ | 10,9 ✘ | 2,8 ✘ | −20,9 ✘ | −27,2 | 3,13 ✘ | 1,02 ✘ | −48,1 ✔ |
| absoluta · 40 · −41 · A 3,97 | 8/16 | 8/16 | 0,00 ✘ | 14,9 ✘ | 3,5 ✘ | −22,3 ✘ | −28,6 | 3,07 ✘ | 0,95 ✘ | −48,4 ✔ |
| absoluta · 40 · −42 · A 3,97 | 7/16 | 5/16 | 0,00 ✘ | 19,4 ✘ | 4,3 ✘ | −23,6 ✘ | −30,0 | 3,02 ✘ | 0,78 ✘ | −48,8 ✘ |
| absoluta · 40 · −43 · A 3,97 | 7/16 | 5/16 | 0,00 ✘ | 25,1 ✘ | 5,3 ✘ | −25,4 ✘ | −31,5 | 2,91 ✘ | 0,57 ✘ | −49,4 ✘ |
| absoluta · 50 · −40 · A 3,97 | 9/16 | 11/16 | 0,00 ✘ | 11,7 ✘ | 3,0 ✘ | −20,9 ✘ | −26,7 | 2,78 ✘ | 1,01 ✘ | −48,1 ✔ |
| absoluta · 50 · −41 · A 3,97 | 8/16 | 7/16 | 0,00 ✘ | 16,4 ✘ | 4,0 ✘ | −22,2 ✘ | −28,0 | 2,83 ✘ | 0,95 ✘ | −48,4 ✔ |
| absoluta · 50 · −42 · A 3,97 | 7/16 | 5/16 | 0,00 ✘ | 21,4 ✘ | 4,8 ✘ | −23,4 ✘ | −29,3 | 2,72 ✘ | 0,79 ✘ | −48,8 ✘ |
| absoluta · 50 · −42 · A 1 nS | 5/16 | 3/16 | 0,00 ✘ | 47,0 ✘ | 11,6 ✘ | −22,9 ✘ | −27,2 | 2,11 ✘ | 0,88 ✘ | −48,9 ✘ |
| absoluta · 50 · −42 · A 8 nS | 6/16 | 4/16 | 0,00 ✘ | 17,4 ✘ | 3,6 ✘ | −24,8 ✘ | −32,3 | 3,60 ✘ | 0,68 ✘ | −49,8 ✘ |
| absoluta · 50 · −43 · A 3,97 | 7/16 | 5/16 | 0,00 ✘ | 28,1 ✘ | 5,9 ✘ | −25,2 ✘ | −30,6 | 2,66 ✘ | 0,58 ✘ | −49,3 ✘ |
| absoluta · 60 · −40 · A 3,97 | 8/16 | 11/16 | 0,00 ✘ | 13,0 ✘ | 3,3 ✘ | −20,9 ✘ | −26,6 | 2,61 ✘ | 0,97 ✘ | −48,1 ✔ |
| absoluta · 60 · −41 · A 3,97 | 8/16 | 7/16 | 0,00 ✘ | 17,8 ✘ | 4,4 ✘ | −22,1 ✘ | −27,6 | 2,59 ✘ | 0,93 ✘ | −48,3 ✔ |
| absoluta · 60 · −42 · A 3,97 | 7/16 | 6/16 | 0,00 ✘ | 23,6 ✘ | 5,5 ✘ | −23,3 ✘ | −28,8 | 2,59 ✘ | 0,81 ✘ | −48,7 ✘ |
| absoluta · 60 · −43 · A 3,97 | 7/16 | 5/16 | 0,00 ✘ | 31,2 ✘ | 6,9 ✘ | −25,0 ✘ | −30,1 | 2,55 ✘ | 0,58 ✘ | −49,0 ✘ |
| uso · 40 · −40 · A 3,97 | 7/16 | 6/16 | 0,00 ✘ | 16,3 ✘ | 3,5 ✘ | −22,9 ✘ | −29,1 | 2,96 ✘ | 0,89 ✘ | −48,7 ✘ |
| uso · 40 · −41 · A 3,97 | 7/16 | 5/16 | 0,00 ✘ | 19,7 ✘ | 4,4 ✘ | −24,0 ✘ | −30,2 | 2,94 ✘ | 0,74 ✘ | −48,9 ✘ |
| uso · 40 · −42 · A 3,97 | 7/16 | 5/16 | 0,00 ✘ | 22,7 ✘ | 4,9 ✘ | −24,8 ✘ | −30,9 | 2,90 ✘ | 0,63 ✘ | −49,3 ✘ |
| uso · 40 · −43 · A 3,97 | 7/16 | 5/16 | 0,00 ✘ | 26,6 ✘ | 5,6 ✘ | −26,1 ✘ | −31,9 | 2,83 ✘ | 0,53 ✘ | −49,7 ✘ |
| uso · 50 · −40 · A 3,97 | 7/16 | 7/16 | 0,00 ✘ | 18,1 ✘ | 4,3 ✘ | −22,7 ✘ | −28,6 | 2,67 ✘ | 0,86 ✘ | −48,6 ✘ |
| uso · 50 · −41 · A 3,97 | 7/16 | 5/16 | 0,00 ✘ | 21,6 ✘ | 4,9 ✘ | −23,9 ✘ | −29,4 | 2,61 ✘ | 0,74 ✘ | −48,7 ✘ |
| uso · 50 · −42 · A 3,97 | 7/16 | 5/16 | 0,00 ✘ | 25,6 ✘ | 5,6 ✘ | −24,6 ✘ | −30,2 | 2,66 ✘ | 0,62 ✘ | −49,1 ✘ |
| uso · 50 · −42 · A 1 nS | 6/16 | 4/16 | 0,00 ✘ | 58,3 ✘ | 13,9 ✘ | −23,8 ✘ | −28,0 | 2,11 ✘ | 0,71 ✘ | −49,3 ✘ |
| uso · 50 · −42 · A 8 nS | 6/16 | 4/16 | 0,00 ✘ | 20,1 ✘ | 4,0 ✘ | −26,3 ✘ | −33,6 | 3,45 ✘ | 0,57 ✘ | −50,3 ✘ |
| uso · 50 · −43 · A 3,97 | 7/16 | 5/16 | 0,00 ✘ | 30,0 ✘ | 6,4 ✘ | −25,7 ✘ | −31,1 | 2,62 ✘ | 0,52 ✘ | −49,4 ✘ |
| uso · 60 · −40 · A 3,97 | 7/16 | 7/16 | 0,00 ✘ | 19,8 ✘ | 4,7 ✘ | −22,8 ✘ | −28,2 | 2,47 ✘ | 0,87 ✘ | −48,5 ✘ |
| uso · 60 · −41 · A 3,97 | 7/16 | 5/16 | 0,00 ✘ | 23,7 ✘ | 5,3 ✘ | −23,7 ✘ | −29,0 | 2,45 ✘ | 0,72 ✘ | −48,7 ✘ |
| uso · 60 · −42 · A 3,97 | 7/16 | 5/16 | 0,00 ✘ | 28,2 ✘ | 6,1 ✘ | −24,5 ✘ | −29,7 | 2,48 ✘ | 0,64 ✘ | −49,1 ✘ |
| uso · 60 · −43 · A 3,97 | 6/16 | 5/16 | 0,00 ✘ | 33,2 ✘ | 7,3 ✘ | −25,5 ✘ | −30,5 | 2,48 ✘ | 0,52 ✘ | −49,3 ✘ |

## L3. Las tres A lado a lado (50 pA, umbral central −42; PLAN §10.25): media del modelo y ✔/✘ por diana

```
diana · real · absoluta_50_u42 · absoluta_50_u42_a1 · absoluta_50_u42_a8 · uso_50_u42 · uso_50_u42_a1 · uso_50_u42_a8
D2 D2_disp_antes · 0.00 · 0.00✔ · 0.00✔ · 0.00✔ · 0.00✔ · 0.00✔ · 0.00✔
D3 D3_meseta · -23.57 · -29.25 · -27.22 · -32.30 · -30.18 · -28.03 · -33.57
D5 D5_cambio · -0.69 · -0.10✔ · 0.19✔ · -1.21✔ · 0.08✔ · 0.17✔ · -0.73✔
D6 D6_sd · 1.71 · 2.72✘ · 2.11✘ · 3.60✘ · 2.66✘ · 2.11✘ · 3.45✘
D7 D7_primer · 0.17 · 0.00✘ · 0.00✘ · 0.00✘ · 0.00✘ · 0.00✘ · 0.00✘
D8 D8_grupo_05_1 · 3.00 · 2.90✔ · 8.13✘ · 2.00✘ · 3.30✔ · 9.70✘ · 2.23✔
D9 D9_tras2 · 4.00 · 9.57✘ · 12.90✘ · 9.20✘ · 11.90✘ · 17.80✘ · 10.97✘
D9 D9_ultimo · 5.98 · 5.52✔ · 5.18✘ · 5.69✔ · 5.72✔ · 5.48✔ · 5.78✔
D10 D10_total · 8.00 · 21.43✘ · 46.97✘ · 17.40✘ · 25.60✘ · 58.30✘ · 20.10✘
D11 D11_vmax · -17.62 · -23.40✘ · -22.91✘ · -24.84✘ · -24.61✘ · -23.78✘ · -26.28✘
D12 D12_antesTardios · 0.67 · 0.94✔ · -0.32✔ · 2.97✘ · 0.96✔ · -0.21✔ · 2.60✘
D15 D15_v_01 · -44.94 · -45.92✔ · -45.63✔ · -47.70✔ · -46.59✔ · -46.10✔ · -48.53✔
D15 D15_min · -46.12 · -48.78✘ · -48.93✘ · -49.85✘ · -49.06✘ · -49.27✘ · -50.30✘
D15 D15_media_08_18 · -45.88 · -45.92✔ · -46.42✔ · -45.85✔ · -46.02✔ · -46.67✔ · -45.92✔
D16 D16_isi_mediana · 0.80 · 0.23✘ · 0.05✘ · 0.33✘ · 0.21✘ · 0.04✘ · 0.29✘
D16 D16_isi_max · 1.76 · 0.79✘ · 0.88✘ · 0.68✘ · 0.62✘ · 0.71✘ · 0.57✘
— V_antes1 · 4.00 · 7.47✘ · 22.97✘ · 4.93✔ · 8.37✘ · 27.23✘ · 5.43✘
— V_1a2 · 0.00 · 4.77✘ · 11.63✘ · 3.57✘ · 5.60✘ · 13.93✘ · 3.97✘
D17 D17_disp · 0.00 · 0.00✔ · 0.00✔ · 0.00✔ · 0.00✔ · 0.00✔ · 0.00✔
COMP ✔ · 7/16 · 5/16 · 6/16 · 7/16 · 6/16 · 6/16
sha · d4cad0f5
```

Con A 1 nS el modelo dispara el doble (47–58 disparos); con A 8 nS algo menos que con 3,97 (17–20), pero sigue lejos de 8 y aparecen fallos nuevos (D12; D8 en C absoluta). **Ninguna A del margen arregla D7, D10, la pausa 1–2 s, D11 ni D16:** esas conclusiones se sostienen en todo el margen de A.

## L4. Qué falla y cuánto

| Diana | Real | Modelo (rango en las 28 corridas) | Lectura |
|---|---|---|---|
| D7 primer disparo | 0,17 s | 0,00–0,01 s | dispara al instante: el salto de 21,75 mV cruza el umbral en cuanto empieza el escalón |
| D10 disparos en el escalón | 8 | 10,9–58,3 | de 1,4 a 7 veces más |
| Pausa 1,025–2,07 s | 0 | 2,8–13,9 | no hay pausa |
| D11 máximo sin disparo | −17,6 mV | −20,9 a −26,3 | el modelo no sube de ≈ −21 sin disparar; la real llega a −17,6 sin disparar |
| D16 mayor intervalo | 1,76 s | 0,52–1,02 s | disparo regular, sin silencios largos |
| D6 sd en la meseta con disparos (INFORMACIÓN, no comprobación) | 1,71 | 2,1–3,6 | los bajones de 4,6 mV de tantos disparos ensanchan el ruido (calibrado sin disparos: 1,71) |
| D3 meseta con disparos (informa) | −23,6 | −26,6 a −33,6 | por lo mismo: los bajones bajan la meseta 3–10 mV (sin disparos sale exacta) |
| D15 mínimo tras quitar la corriente | −46,1 | −48,1 a −50,3 (✔ solo con umbral −40/−41 y C absoluta) | caída algo más honda |

**Tendencias (no se elige nada por ellas):** subir el umbral base (−43 → −40) o usar C absoluta reduce los disparos y mejora un poco D10, D11 y D16, pero ni siquiera el −40 (fuera del margen de Seki por 0,6–1,6 mV) se acerca a la real. El escalón (40/50/60 pA) cambia poco. La lectura .npy da 3–11 ✔ (solo informa).

**Lo que dice:** con el umbral calibrado por Seki, ya no es un problema de calibración fina: el modelo no produce el primer disparo retrasado (H4, potasio de tipo A), la pausa de 1–2 s ni el soma a −17,6 sin disparar (H1/H5). Es la base para atacar H4/H5 (PLAN §10.24).

---

# Puntuación de partida de la Full aislada (banco común, 21/11/2026)

*Autor: banco. Montaje: el de la prueba 31 (MISION §3): R 630 MΩ · dos partes · soma aparte (huella 1,5) · A × 0,5 · B × 0,1 · bajón 4,6 · F ka 5,5 p 0,1 · C, D y E de uso · ruido OU (Ornstein-Uhlenbeck, «con memoria») 4,9 pA y 80 ms · **umbral −40 ⚪ · escalón 50 pA ⚪** · fuga del sello hacia −46 mV · escala de tiempo de la barra (escalón ≈ 6 s; el pie dice 3 s). 30 semillas. Tabla de dianas y criterio: `informes/tabla-dianas.md` (firmada por el revisor con 6 condiciones).*

**Siglas:** Full = lLN2F_b (neurona 7178, interneurona local de GABA) · COMP = diana de comprobación · CAL = de calibración · EXIGIDA = construida dentro del modelo · sd = desviación típica · p5–p95 = intervalo central del 90 % de las semillas.

## 1. Por qué y cómo

- **Por qué:** tener un punto de partida medido con UNA sola regla, igual en la real y en el modelo, antes de probar piezas nuevas.
- **Qué mide:** las dianas D1–D17 del PLAN del director, leídas en la traza de Barth-Maron 2023 Fig. 3C 🟡 (`fig3C_traza_full.npy`, corregida tras 5,63 s, ver tabla-dianas §6) y en el modelo dibujado como la figura (columnas de 19,05 ms, pluma de 1 px, mitad del trazo).
- **Cómo:** `equipo/banco/banco_full.js` con la COPIA del motor del equipo; el ruido usa el mismo generador y la misma semilla que la prueba 30.
- **Comprobación del banco:** con la configuración de las pruebas 30/31 repite EXACTAMENTE sus registros (`banco/comprobar_p30.log`): 13,6 (10–17) disparos con el ruido calibrado de la prueba 30 (4,94 pA) y 13,5 (10–17) con 4,9 pA redondo (prueba 31); mismos tiempos de la semilla 1 (0,00 0,22 0,39 … 3,55), mediana del último 4,38 s, 4,4 después de 2 s, soma a 50 ms −33,2, meseta sin ruido −26,4. **La diferencia 13,6 / 13,5 entre las pruebas 30 y 31 era solo 4,94 frente a 4,9 pA.**

## 2. Resultado (umbral −40)

| ID | Diana | Tipo | Real | base_p31_umbral-40: media [5–95 %] · cumple |
|---|---|---|---|---|
| D1 | Voltaje antes del escalón (mV) | EXIGIDA | -45,04 | -47,00 [-47,97 – -45,93] ✘ |
| D2 | Disparos en los 1,8 s antes del escalón | COMP | 0,00 | 0,00 [0,00 – 0,00] ✔ |
| D3 | Meseta 0,3–5,5 s, mitad del trazo (mV) | EXIGIDA | -23,42 | -28,13 [-28,65 – -27,42] ✘ |
| D4 | Soma a 50 ms (columna 38–57 ms, mV) | CAL usada | -30,25 | -33,42 [-35,35 – -31,79] ✘ |
| D5 | Cambio del soma tras cada disparo (mV) | CAL usada | -0,54 | -0,48 [-1,22 – 0,11] ✔ |
| D6 | Ruido en la meseta: sd (mV) | CAL usada | 1,71 | 2,46 [2,07 – 2,80] ✘ |
| D6 | Ruido en la meseta: autocorrelación a 19 ms | CAL usada | 0,92 | 0,93 [0,90 – 0,97] ✔ |
| D6 | Ruido en la meseta: autocorrelación a 95 ms | CAL usada | 0,23 | 0,58 [0,44 – 0,73] ✘ |
| D7 | Primer disparo (s) | COMP | 0,18 | 0,00 [0,00 – 0,01] ✘ |
| D8 | Disparos entre 0,5 y 1 s (grupo de tres) | COMP | 3,00 | 2,00 [1,00 – 3,00] ✔ |
| D9 | Disparos después de 2 s | COMP | 3,00 | 4,40 [2,45 – 6,55] ✔ |
| D9 | Último disparo (s) | COMP | 4,04 | 4,32 [3,33 – 5,40] ✔ |
| D10 | Disparos en el escalón (sin el artefacto) | COMP | 7,00 | 13,47 [11,45 – 16,55] ✘ |
| D11 | Voltaje máximo sin disparo, meseta (mV) | COMP | -17,55 | -23,04 [-24,23 – -22,03] ✘ |
| D12 | Subida previa a los disparos tardíos (−150 a −30 ms, menos la meseta; mV) | COMP | 1,01 | 0,73 [-0,46 – 1,89] ✔ |
| D13 | Ruido antes del escalón: sd (mV) | COMP | 1,21 | 1,57 [1,37 – 1,98] ✘ |
| D13 | Ruido antes del escalón: autocorrelación a 19 ms | COMP | 0,92 | 0,93 [0,90 – 0,96] ✔ |
| D15 | Al quitar la corriente: voltaje a +0,1 s (mV) | COMP | -42,74 | -47,41 [-51,31 – -44,85] ✘ |
| D15 | Al quitar la corriente: mínimo 0,05–0,4 s (mV) | COMP | -45,64 | -49,21 [-52,01 – -47,13] ✘ |
| D15 | Al quitar la corriente: media 0,8–1,8 s (mV) | COMP | -45,69 | -47,48 [-48,82 – -46,47] ✘ |
| D16 | Intervalo entre disparos, mediana (s) | COMP inform. | 0,76 | 0,28 [0,22 – 0,35] ✘ |
| D16 | Intervalo entre disparos, el mayor (s) | COMP inform. | 1,27 | 1,03 [0,51 – 1,42] ✔ |
| — | Disparos antes de 1 s | COMP (D7–D8) | 4,00 | 5,67 [4,45 – 7,00] ✘ |
| — | Disparos entre 1 y 2 s | COMP (D8–D9) | 0,00 | 3,40 [2,00 – 5,00] ✘ |
| D17 | Reposo sin fuga del sello: disparos en 2 s | COMP | 0,00 | 0,00 [0,00 – 0,00] ✔ |
| D17 | Reposo sin fuga del sello: voltaje (mV; real ≈ −60/−62, sin traza) | ENTRADA | -61,00 | -62,75 [-63,92 – -61,78] — |

Recuento: de las comprobaciones (COMP) cumplen 8 (D2, D8, D9 número y último, D12, autocorrelación de D13, D16 mayor intervalo, D17 disparos) y fallan 10 (D7, D10, D11, sd de D13, las tres de D15, D16 mediana, antes de 1 s, entre 1 y 2 s). Por azar se esperaría ≈ 1 fallo: estos están lejos del intervalo, no son azar.

Disparos por ventana (s; 0–0,05 · 0,05–0,2 · 0,2–0,5 · 0,5–1 · 1–2 · 2–3 · 3–4 · 4–5 · 5–5,65):
- real: 0 · 1 · 0 · 3 · 0 · 2 · 0 · 1 · 0
- modelo: 1,0 · 0,9 · 1,8 · 2,0 · 3,4 · 2,2 · 1,1 · 0,9 · 0,2

## 3. Qué dice

1. **El modelo dispara al instante y casi regular** (intervalo típico 0,28 s); la real tiene un primer disparo a 0,18 s, un grupo de tres, **una pausa total entre 1 y 2 s** y tres sueltos. La pausa 1–2 s (real 0; modelo 2–5) es nueva en la tabla y discrimina mucho.
2. **El soma del modelo vive más abajo y más «quieto» en los picos:** meseta −28,1 frente a −23,4 (con la misma lectura), y su máximo sin disparar −23,0 frente a −17,5. Sin disparos (umbral +1000) la meseta del modelo es −25,0: ≈ 1,5 mV la pone la parte pasiva y ≈ 3 mV los disparos (A y compañía).
3. **El ruido no escala como en la real:** antes del escalón el modelo da sd 1,57 (real 1,21) y en la meseta 2,46 (real 1,71). Sin disparos y con la pluma, el modelo da 1,55 antes y 1,81 en la meseta (cociente 0,86; real 0,71). **Ningún cambio de amplitud del ruido puede arreglar a la vez D6 y D13**: hace falta que el ruido o la membrana cambien con el voltaje (apoya lo que dice el director en PLAN §4.5).
4. **La autocorrelación:** antes del escalón la del modelo (con pluma) coincide con la real (0,92 y 0,30 frente a 0,92 y 0,32); en la meseta el modelo es más lento (a 95 ms 0,45 sin disparos y 0,58 con ellos; real 0,23). La real se vuelve más rápida al subir el voltaje; el modelo no.
5. **Al quitar la corriente** el modelo baja a −47/−49 y la real se queda en −43/−46 (con una loma a −36 hacia 6,2 s).

## 4. Diagnóstico del método de lectura (`banco/pluma_comparar.log`, 10 semillas)

| Caso | pluma | sd meseta | autocorr. 19 / 95 ms | sd antes | autocorr. antes 19 / 95 ms | meseta |
|---|---|---|---|---|---|---|
| real | (dibujada) | 1,71 | 0,92 / 0,23 | 1,21 | 0,92 / 0,32 | −23,4 |
| sin disparos (umbral +1000) | 0 | 1,95 | 0,90 / 0,37 | 1,70 | 0,87 / 0,25 | −25,0 |
| sin disparos | 1 | 1,81 | 0,95 / 0,45 | 1,55 | 0,92 / 0,31 | −25,0 |
| umbral −40 | 0 | 2,48 | 0,90 / 0,46 | 1,69 | 0,87 / 0,24 | −28,0 |
| umbral −40 | 1 | 2,40 | 0,92 / 0,51 | 1,54 | 0,92 / 0,30 | −28,0 |

La pluma de 1 px es la que reproduce la autocorrelación de la real antes del escalón (0,92 / 0,31 frente a 0,92 / 0,32): eso confirma la lectura. Con ella, el ruido de la prueba 30 (calibrado sin pluma contra 1,87) da en la meseta sin disparos 1,81, no 1,71.

## 5. Discrepancias y avisos

1. **sd 1,87 de la meseta (prueba 30): no la reproduzco desde el `.npy`**; con la mitad del trazo sale 1,69–1,80 según la exclusión (1,71 con la del banco). Ruido OU ≈ 9 % alto; recalibración preparada (`banco/calibrar_ruido.js`), a correr con el montaje corregido (orden del director).
2. **D5 −0,3 → −0,54:** la calibración de A (prueba 29b) usó en la real los 7 disparos y en el modelo solo los de 0,2–5,2 s. Con la misma regla, −0,54.
3. **Meseta −24,4 era el borde inferior**; la mitad del trazo da −23,4.
4. **D15: la traza original recogía el rótulo «1 sec»** tras 5,63 s (−58/−62 mV). Corregido en `banco/real_traza.json`.
5. **«Cuadra demasiado bien»:** D5 y la autocorrelación a 19 ms de D6 salen ✔ porque se calibraron con ellas (A × 0,5 y ruido de la prueba 30): no prueban nada.
6. **Valores sin origen escrito en el banco:** umbral −40; escalón 50 pA; huella 1,5 mV (de Krasavietz_class1); E escalada por 1/R (1,05 nS en vez de 0,55); C con pendiente 5 (F usa 5,5); B 10 % (tope, no dato). Del propio banco ⚪: pluma 1 px (medida en la figura), exclusión ± 60 ms, márgenes ± 0,5 mV.
7. Esta puntuación es con el **montaje viejo**. La línea base corregida (A, B, E en nS; fuga calculada hacia −45,0; C actual y absoluta; 40/50/60 pA; todo el margen del umbral) se corre cuando el técnico escriba «MONTAJE OK» (PLAN §5).

## 6. Cómo usar el banco

```
cd ~/jarvis-hud/fly/fusion/ln/equipo
./banco/turno.sh banco/banco_full.js UMBRAL=-40 SEMILLAS=30 ETIQUETA=mi_caso [AX=… BX=… PASO=… R=… VFUGA=… SIG=… TAUI=… CC=… QUITAR=A,E]
./banco/turno.sh banco/banco_full.js CONFIG=mi_config.json            # o todo en un JSON
./banco/turno.sh banco/banco_full.js ADAPT_JSON='{"C":{"tauEntrada":[5340]}}' OPCIONES_JSON='{…}' PIEZA=ruta/pieza.js
node banco/escribir_puntuacion.js banco/resultados/mi_caso.json [otro.json]   # tabla y puntuacion.json (ligero)
node banco/repuntuar.js banco/resultados/mi_caso.json                        # vuelve a puntuar con la real actual, sin simular
```
El resultado de cada corrida queda en `banco/resultados/<ETIQUETA>.json` (valores por semilla, tabla y ✔/✘). **Ojo: desde las 23:17 la fuga del sello va hacia −45,0 por defecto** (D1 con la misma lectura, orden del director); para repetir las pruebas 29–32 hay que pasar `VFUGA=-46`.

## 7. Añadido: umbral −38 al lado del −40 (mismo montaje viejo, fuga hacia −46, 30 semillas; `banco/base_umbral-38.log`)

| ID | Diana | Tipo | Real | base_p31_umbral-40: media [5–95 %] · cumple | base_p31_umbral-38: media [5–95 %] · cumple |
|---|---|---|---|---|---|
| D1 | Voltaje antes del escalón (mV) | EXIGIDA | -45,04 | -47,00 [-47,97 – -45,93] ✘ | -47,01 [-48,00 – -45,93] ✘ |
| D2 | Disparos en los 1,8 s antes del escalón | COMP | 0,00 | 0,00 [0,00 – 0,00] ✔ | 0,00 [0,00 – 0,00] ✔ |
| D3 | Meseta 0,3–5,5 s, mitad del trazo (mV) | EXIGIDA | -23,42 | -28,13 [-28,65 – -27,42] ✘ | -26,83 [-27,28 – -26,33] ✘ |
| D4 | Soma a 50 ms (columna 38–57 ms, mV) | CAL usada | -30,25 | -33,42 [-35,35 – -31,79] ✘ | -32,66 [-34,72 – -29,97] ✔ |
| D5 | Cambio del soma tras cada disparo (mV) | CAL usada | -0,54 | -0,48 [-1,22 – 0,11] ✔ | -0,87 [-1,73 – 0,05] ✔ |
| D6 | Ruido en la meseta: sd (mV) | CAL usada | 1,71 | 2,46 [2,07 – 2,80] ✘ | 2,27 [1,98 – 2,63] ✘ |
| D6 | Ruido en la meseta: autocorrelación a 19 ms | CAL usada | 0,92 | 0,93 [0,90 – 0,97] ✔ | 0,94 [0,91 – 0,96] ✔ |
| D6 | Ruido en la meseta: autocorrelación a 95 ms | CAL usada | 0,23 | 0,58 [0,44 – 0,73] ✘ | 0,56 [0,42 – 0,66] ✘ |
| D7 | Primer disparo (s) | COMP | 0,18 | 0,00 [0,00 – 0,01] ✘ | 0,01 [0,00 – 0,08] ✘ |
| D8 | Disparos entre 0,5 y 1 s (grupo de tres) | COMP | 3,00 | 2,00 [1,00 – 3,00] ✔ | 1,53 [0,00 – 2,55] ✘ |
| D9 | Disparos después de 2 s | COMP | 3,00 | 4,40 [2,45 – 6,55] ✔ | 1,63 [0,00 – 3,00] ✔ |
| D9 | Último disparo (s) | COMP | 4,04 | 4,32 [3,33 – 5,40] ✔ | 3,04 [1,88 – 4,28] ✔ |
| D10 | Disparos en el escalón (sin el artefacto) | COMP | 7,00 | 13,47 [11,45 – 16,55] ✘ | 7,83 [6,00 – 9,00] ✔ |
| D11 | Voltaje máximo sin disparo, meseta (mV) | COMP | -17,55 | -23,04 [-24,23 – -22,03] ✘ | -22,14 [-23,13 – -21,16] ✘ |
| D12 | Subida previa a los disparos tardíos (−150 a −30 ms, menos la meseta; mV) | COMP | 1,01 | 0,73 [-0,46 – 1,89] ✔ | 0,78 [-1,11 – 2,24] ✔ |
| D13 | Ruido antes del escalón: sd (mV) | COMP | 1,21 | 1,57 [1,37 – 1,98] ✘ | 1,58 [1,37 – 1,98] ✘ |
| D13 | Ruido antes del escalón: autocorrelación a 19 ms | COMP | 0,92 | 0,93 [0,90 – 0,96] ✔ | 0,93 [0,90 – 0,96] ✔ |
| D15 | Al quitar la corriente: voltaje a +0,1 s (mV) | COMP | -42,74 | -47,41 [-51,31 – -44,85] ✘ | -47,15 [-51,20 – -44,11] ✘ |
| D15 | Al quitar la corriente: mínimo 0,05–0,4 s (mV) | COMP | -45,64 | -49,21 [-52,01 – -47,13] ✘ | -49,02 [-51,85 – -46,79] ✘ |
| D15 | Al quitar la corriente: media 0,8–1,8 s (mV) | COMP | -45,69 | -47,48 [-48,82 – -46,47] ✘ | -47,35 [-48,71 – -46,36] ✘ |
| D16 | Intervalo entre disparos, mediana (s) | COMP inform. | 0,76 | 0,28 [0,22 – 0,35] ✘ | 0,38 [0,26 – 0,57] ✘ |
| D16 | Intervalo entre disparos, el mayor (s) | COMP inform. | 1,27 | 1,03 [0,51 – 1,42] ✔ | 0,95 [0,52 – 1,64] ✔ |
| — | Disparos antes de 1 s | COMP (D7–D8) | 4,00 | 5,67 [4,45 – 7,00] ✘ | 4,07 [3,00 – 5,00] ✔ |
| — | Disparos entre 1 y 2 s | COMP (D8–D9) | 0,00 | 3,40 [2,00 – 5,00] ✘ | 2,13 [1,00 – 3,00] ✘ |
| D17 | Reposo sin fuga del sello: disparos en 2 s | COMP | 0,00 | 0,00 [0,00 – 0,00] ✔ | 0,00 [0,00 – 0,00] ✔ |
| D17 | Reposo sin fuga del sello: voltaje (mV; real ≈ −60/−62, sin traza) | ENTRADA | -61,00 | -62,75 [-63,92 – -61,78] — | -62,75 [-63,92 – -61,78] — |

Con −38 cumplen 9 de 18 COMP (D2, D9 número y último, **D10 7,8**, D12, autocorr. de D13, D16 mayor, antes de 1 s, D17) y fallan 9 (D7 0,01 s, **D8 1,5 frente a 3**, D11, sd de D13, las tres de D15, D16 mediana, **entre 1 y 2 s 2,1 frente a 0**).
**Aviso de parche:** el −38 se señaló en la prueba 31 precisamente porque daba ≈ 7 disparos; su ✔ en D10 NO es comprobación. Por eso el director ordena dar siempre el margen entero del umbral (calibrado con Seki), nunca un punto. El monitor (`banco/puntuacion.json`) sigue mostrando el −40.

## 8. Pendiente (PLAN §6)

- Columna «lectura del lector»: se añadirá a las tablas cuando el lector de figuras confirme o corrija las lecturas del banco en la Fig. 3C (D1 −45,0, meseta −23,4, sd 1,71, D5 −0,54, D11, D13, D15 y la corrección del rótulo «1 sec»).
- Diagnóstico del ruido sin ajustar (`banco/diag_ruido.js`): cociente de sd antes/meseta, autocorrelación a 95 ms y conductancia total a −45 y a −23 mV, sin disparos. Se correrá con el montaje viejo, el corregido (B = 0 y B 0,12 nS; E 0,55) y con el ruido entrando en el soma, en la parte cercana y en el resto. Real: 0,71 y 0,23.

## 9. Cambio de R (PLAN §8, 21/11)

Desde ahora el banco usa por defecto **R total 605 MΩ con 50 pA y fuga del sello hacia −45,0 — R 605: decisión del director, PLAN §8** (sustituye a 630 y a 592). Barridos: 40 pA / 756 MΩ · 50 / 605 · 60 / 504. Las puntuaciones de §2 y §7 son con R 630 (montaje viejo) y no se rehacen. D3 (exigida, −23,4) debe salir por construcción; si se desvía más de 0,3 mV, el banco lo avisa. **Aviso previo:** con el montaje viejo y sin disparos la meseta salía −25,0 (R 630, fuga −46; `pluma_comparar.log`), 1,6 mV por debajo: los canales abiertos en la meseta restan. Con la fuga pasiva calculada del montaje corregido debería desaparecer; es lo primero que hay que mirar en la primera corrida. `comprobar_p30.js` sigue usando 630 y −46.
**Ojo con el montaje viejo:** en él A, B y E van «× 1/R», así que al cambiar R cambia su fuerza en nS sin que nadie lo decida (el fallo de la medida 29). El montaje corregido (nS fijos) no tiene este problema.
