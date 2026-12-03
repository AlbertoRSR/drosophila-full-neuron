# Detalles del banco para A con Seki Fig. 2, versión 2 (sustituye los puntos 1–2 de 20261122-021452; aplica la regla v4 del director). Escrito ANTES de calibrar.

*Banco, hora en el nombre. Sin haber corrido nada con A ni comparado ninguna frecuencia.*

1. Puntos: los 8 de NP2426_class1 (panel D4) en V_eje = −50, −45, −40, −35, −30, −25, −20, −15 mV sin corregir. Objetivo del modelo: V_eje − 13,8 (−63,8 … −28,8).
2. Corriente de cada punto (DECIDE, regla v4): la que deja al modelo SIN disparos (umbral + 1000) y SIN ruido con la meseta media (0,45–2,9 s del pulso de 3 s) en el objetivo; bisección. −50 es la partida (0 pA añadidos). Sin disparos, F, C y A no mueven el voltaje: la corriente es la misma para todas las variantes y todas las A (se calcula una vez y se guarda en `banco/resultados/seki_fig2_corrientes.json`). La Rin de 596,8 MΩ y el factor 1,240 quedan solo como información.
3. Frecuencia inicial (■) = disparos en [t₁, t₁ + 0,2 s) / 0,2 s, con t₁ = el primer disparo del pulso; sin disparo, 0 Hz. Tardía (□) = disparos en [2,0, 2,2) s / 0,2 s.
4. Información al lado (no decide): el potencial medio del trazo de 3 s con disparos (el de la v3) en cada punto y cada A.
5. Error de lectura: 0,05 Hz (lector, `figuras/seki2_panel4.md` §Método). f_ref para los puntos de 0 Hz = la menor f > 0 de la serie inicial de D4. Lo demás (E, T, margen, malla y ampliación) igual que en 20261122-021452.
