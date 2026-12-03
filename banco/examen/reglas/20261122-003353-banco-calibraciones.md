# Reglas de decisión del BANCO para la cadena de calibración (ronda 3) — escritas ANTES de medir

*Banco, hora en el nombre del archivo. Motor sha256 d4cad0f5…cdae04. Config `banco/config_corregido.json` (rTotal forma nueva: Vantes −45,3, dV 21,75; EK −97,9 en la 3C, −84,9 en Seki). Lectura que PUNTÚA: vectorial (pluma elíptica). Nada de esto mira D7–D12 ni ninguna COMP.*

## 1. Ruido (CAL con D6; OU provisional, PLAN §10.14)
- Script `calibrar_ruido.js`, sin disparos (umbral +1000), 4 semillas por memoria τI ∈ {20, 40, 60, 80, 100, 120, 150, 200} ms, para cada C (uso, absoluta) y escalón (40/50/60).
- Se ELIGE τI = el de menor distancia euclídea entre la autocorrelación del modelo y la real vectorial a 19 · 38 · 57 · 95 ms (0,93 · 0,77 · 0,57 · 0,23). Amplitud = 10 pA × 1,71 / sd del modelo con ese τI.
- Si los dos mejores τI difieren en distancia < 0,02, se usa la media de los dos τI (y su amplitud), redondeada a 10 ms; se informa.
- D13 no se mira para elegir (gastada para H7).

## 2. Umbral base con Seki (CAL; PLAN §5.3.2, §10.5)
- `banco_seki.js` SIG 0 (caso principal: cerebro aislado, sin ruido), EK −84,9, umbrales base −50 … −30 de 1 en 1, ΔI 8 pA (principal) y 16 pA (al lado).
- **Margen del umbral base (principal)** = todos los umbrales base cuyo umbral efectivo con ΔI 8 cae en **−39 … −31 mV** (corregido). Secundario: −43 … −27. Se informa el margen ENTERO; no se elige un punto.
- Tabla SIN corrección (SIN_CORR=1, base −50 con corriente fija) solo informa: diana −26,2 … −18,2.
- El −40 se informa siempre al lado.
- Con ruido (SIG = amplitud del punto 1) solo como caso secundario, informado.

## 3. A con D5 (CAL; PLAN §10.11)
- `banco_full.js` LECTURA=vector, con el ruido del punto 1, 10 semillas, A.nS ∈ {1, 2, 3, 3,97, 5, 6, 8}, en tres umbrales base: el menor, el central y el mayor del margen principal del punto 2. C de uso y absoluta, 50 pA (40/60 después, si el tiempo lo permite).
- **Margen de A** = los A.nS para los que la real D5 = **−0,69** cae en [p5 − 0,5, p95 + 0,5] de las semillas (con al menos 5 semillas con D5 válido). Al lado, el mismo cálculo con −0,54 (lectura .npy), sin elegir entre los dos.
- Solo se mira D5 en esas corridas; el resto de la tabla no se lee hasta la línea base.

## 4. Cierre (PLAN §5.3.4)
- Se repite el punto 2 con el A central del margen del punto 3. Si el margen del umbral base se mueve > 1 mV, una vuelta más; si no converge en dos vueltas, se para y se informa. (Con SIG 0 y sin disparos previos, A no debería mover el umbral de Seki; si lo mueve, se informa.)

## 5. Línea base
- 30 semillas, las dos lecturas (vectorial puntúa), todos los umbrales del margen (extremos y centro), B 0 y 0,125, C uso y absoluta, 40/50/60 pA (por prioridad: 50 pA primero). Un fallo marginal único se repite con 30 semillas más.
