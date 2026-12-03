# Potencia del examen con el motor de la fase 1 — RESULTADO CON CIFRAS (SOLO banco y director)

Regla: reglas/20261122-125932-banco-potencia-examen.md. Muestras: 60 (6 células × semillas).

## X2: fallos de la real 0 / p95 nulo 0.00 → APRUEBA → NO tiene potencia
- x2_primer: real 6.500 (margen 0.500) · modelo p5 6.000 · p50 7.000 · p95 7.000 · ✔
- x2_porBarrido: real 3.542 (margen 0.792) · modelo p5 2.492 · p50 3.333 · p95 4.750 · ✔

## R1: fallos de la real 3 / p95 nulo 1.00 → SUSPENDE → tiene potencia
- r1_sd: real 0.785 (margen 0.036) · modelo p5 1.413 · p50 2.248 · p95 3.288 · ✘
- r1_acf19: real -0.071 (margen 0.024) · modelo p5 0.209 · p50 0.695 · p95 0.876 · ✘
- r1_acf38: real -0.193 (margen 0.016) · modelo p5 -0.129 · p50 0.296 · p95 0.674 · ✘

## Información
- x2_total: p5 8.000 · p50 11.000 · p95 17.100
- r1_acf57: p5 -0.187 · p50 0.036 · p95 0.487
- r1_acf95: p5 -0.560 · p50 -0.304 · p95 0.381
- r1_media: p5 -65.512 · p50 -62.372 · p95 -60.032
- r1_dispReposo: p5 0.000 · p50 0.000 · p95 0.000
- r1_3C_sd: p5 1.021 · p50 1.841 · p95 2.521
- r1_3C_acf19: p5 0.705 · p50 0.833 · p95 0.951
- r1_3C_acf38: p5 0.408 · p50 0.472 · p95 0.826
- V1_a2_p40: cuentas por barrido (semilla 1) [0, 0, 0, 0, 0, 0, 0, 1, 3, 5]; primer barrido que dispara (mediana) 7.0
- V1_a2_p50: cuentas por barrido (semilla 1) [0, 0, 0, 0, 0, 0, 0, 1, 4, 6]; primer barrido que dispara (mediana) 6.5
- V1_a2_p60: cuentas por barrido (semilla 1) [0, 0, 0, 0, 0, 0, 0, 2, 4, 7]; primer barrido que dispara (mediana) 6.5
- V1_a3_p40: cuentas por barrido (semilla 1) [0, 0, 0, 0, 0, 0, 0, 1, 3, 4]; primer barrido que dispara (mediana) 7.0
- V1_a3_p50: cuentas por barrido (semilla 1) [0, 0, 0, 0, 0, 0, 0, 1, 3, 4]; primer barrido que dispara (mediana) 6.5
- V1_a3_p60: cuentas por barrido (semilla 1) [0, 0, 0, 0, 0, 0, 0, 2, 3, 5]; primer barrido que dispara (mediana) 6.5

## Nota del banco (13:1x)
- Márgenes de R1 cambiados ANTES de ejecutar el evaluador (revisión 34, corrección 7): ya no ±0,05 ⚪, sino el error de lectura MEDIDO del lector = máx |borde − mitad| (sd del R1.json; autocorrelación en `R1_error_acf.json`, hecho con `R1_error_acf.py`, que reutiliza `R1_leer.py` sin reescribir R1.json). Los resultados de las 6 corridas ya existían, pero no los había mirado.
- Con los márgenes viejos (±0,035 / ±0,05) el veredicto no cambia: los tres fallos de R1 están lejos del margen.
- Escalas a igual ΔV: 0,1276 · 0,1589 · 0,1902 (40/50/60 pA; iguales con A 2 y 3), por mínimos cuadrados en la rejilla sin ruido (`POTEX_*_rejilla.json`).
- Lectura: X2 tal como está (índice del primer barrido + disparos por barrido) NO distingue el motor de la fase 1. R1 lo suspende por el RUIDO (sd y memoria), no por el disparo: es el OU calibrado en la 3C, el mismo tipo de ruido que usará la fase 2.
