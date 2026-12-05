# full-B-sinJ4 — segundo candidato de la familia B: B2-s SIN el freno por disparo (δ = 0)

*Modelador B, 04/12/2026. Mismo modelo, ecuaciones y números que `modelos/full-B` (ver su `LEEME.md`), con una sola diferencia: **δ = 0**, es decir,
sin la pieza que se puso solo para dar J4 (la subida del umbral con cada disparo en una célula de Salman, «tipo no verificado», M3B-13).*

**Por qué existe:** en la red, `full-B` se queda en J6 ≈ 51 Hz (z −2,0) porque la entrada de la copia de la red se satura y δ frena la ráfaga;
sin δ el techo sube (cuenta en `informes/3b/familia-B.md` §8). Este candidato pone a prueba esa tensión entre J4 (Salman) y J6 (la Full in vivo).

**Ajuste sin δ** (solo datos de ajuste; `informes/3b/familia-B-cuentas/f2/salida/umbral_sinJ4_canal.json`): J3-S z 0,01; J4 −1,92; J2-salto −2,00;
cota J3-3C −1,23 (primer disparo tónico en equilibrio con el soma a −22 mV); Σz² 9,2. VT = −58 mV y EL = −46,13 mV, como `full-B`.
La inactivación lenta sobre el canal entero se mantiene: sin ella la cota J3-3C falla (z −4,9).

**Números libres de la neurona: 6** (τm, γ, EL, VT + zona de disparo en el soma + forma de la inactivación lenta). Ninguna pieza depende solo de J4.

**Integración (v3, 04/12):** Runge-Kutta 4 sobre (Vs, Vd, h, s) en subpasos de 0,025 ms; el subpaso se parte en el instante del disparo
(interpolado) y en el final exacto del pico y del refractario. Cambiado porque con Euler exponencial el paso a la mitad fallaba (desfase mediano
1,21 ms; `numericas_full-B-sinJ4_…-f7511b.json`). El ajuste no cambia (Σz² 9,20 frente a 9,19). Coste ≈ 0,022 s por célula y segundo simulado.

**Dinámica (P4 rehecho, 04/12; `informes/3b/familia-B.md` §12):** **no es fásica** (lo que dice `modelos/full-B/LEEME.md` sobre la dinámica es de
la versión con δ). Con corriente constante en el soma: callada hasta ≈ 25 pA (soma ≈ −28 mV); entre 30 y 35 pA, **biestable** (callada
despolarizada, con el soma a −24…−20 mV y el sodio inactivado, o en tónico a 8–66 Hz, según de dónde venga); desde 40 pA, solo tónica
(97 Hz con 40 pA; 167 con 60; 269 con 120). En el árbol, tónica desde 150–200 pA.
