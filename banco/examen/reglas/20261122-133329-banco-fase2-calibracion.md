# Calibración conjunta de la fase 2 (R1–R6 + N1) — regla del banco, escrita ANTES de calibrar

*Banco, 22/11/2026. Orden del director (arranque de la fase 2) y su visto al plan (mensaje 13:3x). Regla madre: `20261122-130425-director-fase2-regla.md` + adenda C1 + PLAN §13.6–13.14. Motor: `motor2/full2.js` 84ec7b48…, tabla `motor2/parametros-full2.json` b0672785… (sin editar). Código: `banco/f2/f2lib.js` y guiones de `banco/f2/`. Cada corrida guarda los sha y el P del modelo usado (Q._P_usado).*

## 1. Qué se fija y cómo se monta
- Variantes SOLO por etiqueta con `variantePara(tabla, { h, ka, P: 0|'wang'|'lin', s, tauLenta_ms })`.
- **Shab en el cuerpo: 0,07 nS/pF fijo** (Peng y Wu 2007, parte sostenida 🟡; decisión del director). Zona: g_Kdr de N1. Sensibilidades: cuerpo 0 y cuerpo = zona. Se pasa como variante en memoria (`banco_dens`), sin editar la tabla.
- **A (R6):** g total en 1–8 nS, repartida por capacidad en cuerpo + zona (13,5 + 2,44 pF), nada en ramas.
- **g_Na (R4):** densidad en la zona (nS/pF). Hace el papel del «umbral base» de la fase 1.
- **Sello y unión (R1, R2):** `rPasivaPara` (estacionario) con EK de la 3C, D1 −45,3 y ΔV 21,75 al escalón de cada célula (50 pA en la calibración; 40/50/60 en la cadena). Si no hay unión ni sello > 0 que los den, la combinación es IMPOSIBLE (equivale a g_fuga < 0) y se tira.
- **Célula de Seki:** la MISMA célula de la 3C a 50 pA, sin sello, con EK de Seki (−84,9). Partida −63,8 (−50 − 13,8) con corriente fija; la corriente para cada potencial de base sale del estado estacionario (compuertas en equilibrio) en lugar de la «célula sin disparos» de la fase 1 (en un HH no se pueden quitar los disparos sin cambiar la física) ⚪.
- **Ruido (R3, D6):** OU en el electrodo; memoria en {20, 40, 60, 80, 120} ms y amplitud, con la lectura vectorial (meseta 0,3–5,5 s, sin ±60 ms de cada disparo), 3 semillas por memoria, segunda vuelta de amplitud. Se recalibra por punto antes de D7 y de la cadena.

## 2. Datos y log-prob (calibración conjunta)
- Umbral de Seki (X1, sin ruido, ΔI 8 pA, pulsos de 3 s cada 11 s): media del voltaje del soma en el primer pulso con disparo (CON el disparo dibujado, como mide Seki). log-prob = −½((θ + 36,0)/3,95)².
- Anchura (N1): primer disparo de ese pulso, en el soma, a media altura entre el comienzo (último punto con dV/dt < 10 mV/ms antes del pico ⚪) y el pico. log-prob = −½((w − 2,12)/0,20)² (DE 0,40 con n 4 → error de la media, como el umbral).
- D7 (v3b, 50 pA, 30 semillas, con ruido): primer disparo tras el escalón. log-prob = normal con la media y la DE de las semillas más el error de lectura 0,02 s (normalizada para no premiar la anchura).
- Curva inicial de Seki (R6, regla v6d sin cambios): población de 6 células con umbrales en los cuantiles (i − 0,5)/6 de N(−36,0; 7,9) — cada célula con la g_Na que da ese umbral (interpolación logarítmica en la tabla g_Na → umbral) —, series de base −50, −42,5 … (sin corregir), χ² en −35…−15 con (SE + 0,05). log-prob = −½ χ².
- **Total** = suma. **Admisibles = las de log-prob ≥ mejor − 2**, por combinación de la mezcla (τ × k_a × P × h∞), recorriendo s ∈ {Wang, TEH1, DUM} (R5, ln 3), g_Na, g_Kdr y A.
- **Cálculo:** (i) malla g_Na × g_Kdr sin ruido para umbral y anchura (con A central 3 nS: el primer disparo llega antes de que A actúe; A se comprueba); (ii) D7 en los puntos en orden de log-prob parcial; (iii) curva de A solo donde puede caber: como cada término es ≤ 0, un punto con log-prob parcial < (mejor total ya calculado) − 2 nunca es admisible (cota exacta). **Comprobación pedida por el director antes de usar el atajo de D7:** en 2–3 combinaciones, D7 con A 1 y 8 nS; si cambia > 1 ms, D7 entra en la malla con A.
- Si los admisibles se amontonan en un borde de la malla continua, se amplía UNA vez y se informa.
- **Prohibido** mirar D8–D17 ni la 3C fuera de D6/D7 durante la calibración.

## 3. Mezcla
τ_entrada,lenta {1,5; 3,58; 10} s × k_a {3,5; 4,3; 5} × P {0; 'wang'; 'lin'} × h∞ {O'Dowd; Ping} = 108 combinaciones. Sub-malla central (PLAN §13.9): τ {3,58; 10} × k_a 4,3 × P {'wang'; 'lin'} × h∞ {O'Dowd; Ping} = 8. Tandas ≤ 16 trabajos por `banco/turno.sh`, en el PC de Alberto.
