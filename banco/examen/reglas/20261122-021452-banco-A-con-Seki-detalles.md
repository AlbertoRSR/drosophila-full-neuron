# Detalles de cálculo del banco para la calibración de A con Seki Fig. 2 panel 4 (desarrolla la regla v2 20261122-021401; escritos ANTES de que exista figuras/seki2_panel4.json y antes de correr nada con A)

*Banco, hora en el nombre. Motor 2a173a72.*

1. **Rin del modelo (medida ya, sin disparos y sin ruido; no mira ninguna frecuencia):** pulsos de ±10 pA de 3 s desde la partida −63,8 (misma célula que la 3C a 50 pA, EK −84,9), voltaje medio de 2,5–3 s: **Rin = 596,8 MΩ** (−10 pA: 598,6; +10 pA: 595,0). `banco/seki_rin.js`, `banco/resultados/seki_rin_p50.json`. ⚪ el pulso de ±10 pA es decisión del banco (Seki no da el suyo).
   Factor de igual ΔV = 740 / 596,8 = **1,240** (decide). Con 570 y 910 MΩ: 0,955 y 1,525 (información). Corrientes nominales: información.
2. **Cada escalón de la figura:** pulso de 3 s de I_modelo = I_Seki × factor desde la célula asentada 8 s en la partida, sin ruido (determinista), C absoluta y la curva de la variante. Frecuencia inicial = disparos en [0, 0,2) s / 0,2 s; tardía = disparos en [2,0, 2,2) s / 0,2 s (si la figura define otra ventana «pasados 2 s», se usa la de la figura y se dice).
3. **Error de una A:** E(A) = media sobre los escalones de ((f_modelo − f_real) / f_real)²; los escalones con f_real = 0 entran como (f_modelo / f_ref)², con f_ref = la menor f_real > 0 de la figura.
4. **Margen:** A con E(A) ≤ E(mejor) + T, con T = media sobre escalones de ((ee + el) / f_real)² (ee = error de la media de la figura; el = error de lectura del lector; mismo f_ref para f_real = 0). Malla 0,25 · 0,5 · 1 · 2 · 3 · 4 · 6 · 8 · 12 · 20 nS; si el mejor cae en un borde, se añaden 0,1 y 50 nS; si sigue en el borde, «A no acotada por Seki».
5. En la calibración se imprime SOLO la frecuencia inicial (y E, T y el margen). La tardía se calcula en la comprobación, después, con el criterio del punto 5 de la v2, y no cambia A.
6. Variantes: V1 (umbral −43) y las 4 admisibles de H8 (V11 k_a 4,3/−38, 5,5/−40, 8,9/−44, V13/−41), cada una por separado, sin elegir.
