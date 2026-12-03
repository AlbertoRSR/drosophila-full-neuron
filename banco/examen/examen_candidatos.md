# Examen sellado de los 2 candidatos finales — CON CIFRAS (SOLO banco y director)

Regla: reglas/20261126-195433-banco-X4-examen-candidatos.md; §5.5 final. Mezcla: 40/50/60 pA × D6 1,71/1,87, 30 semillas cada una.

## f1: 180 semillas
- X2: fallos de la real 0 / p95 nulo 0.00 → APRUEBA
    - x2_primer: real 6.500 · modelo p5 6.000 p50 7.000 p95 7.000 ✔
    - x2_porBarrido: real 3.542 · modelo p5 3.000 p50 3.750 p95 5.000 ✔
- R1: fallos de la real 2 / p95 nulo 1.00 → SUSPENDE
    - r1_sd: real 0.785 · modelo p5 0.672 p50 1.059 p95 1.653 ✔
    - r1_acf19: real -0.071 · modelo p5 0.289 p50 0.692 p95 0.851 ✘
    - r1_acf38: real -0.193 · modelo p5 -0.173 p50 0.354 p95 0.660 ✘
- información: disparos en reposo (ventana R1) mediana 0.0

## m3: 180 semillas
- X2: fallos de la real 1 / p95 nulo 0.00 → SUSPENDE
    - x2_primer: real 6.500 · modelo p5 7.000 p50 8.000 p95 9.000 ✔
    - x2_porBarrido: real 3.542 · modelo p5 1.000 p50 1.000 p95 1.000 ✘
- R1: fallos de la real 1 / p95 nulo 2.00 → APRUEBA
    - r1_sd: real 0.785 · modelo p5 0.579 p50 0.875 p95 1.494 ✔
    - r1_acf19: real -0.071 · modelo p5 0.207 p50 0.652 p95 0.854 ✘
    - r1_acf38: real -0.193 · modelo p5 -0.181 p50 0.361 p95 0.708 ✔
- información: disparos en reposo (ventana R1) mediana 0.0

