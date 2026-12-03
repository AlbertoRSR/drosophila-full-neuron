# Detalles del banco para la población, versión 2 (aplica la v6b del director; sustituye los puntos 6–7 de 20261122-022512). Escritos ANTES de correr.

*Banco, hora en el nombre. Nada corrido todavía.*

1. **Población que DECIDE (v6b):** 6 células con umbral efectivo en los cuantiles fijos (i − 0,5)/6 de N(−36,0; 7,9): z = −1,383 · −0,674 · −0,210 · +0,210 · +0,674 · +1,383 → θ = −46,93 · −41,33 · −37,66 · −34,34 · −30,67 · −25,07 mV (corregidos). Cada θ se pasa a umbral base con la tabla de esa variante y esa A (punto 2 de 20261122-022512).
2. **Lectura del eje:** solo la base sin disparos (v6b). La media del trazo no se calcula para decidir.
3. **Calibración:** curva inicial media de las 6 células; E(A) = media de los errores relativos al cuadrado frente a D4 ■ (0 Hz: (f/1,05)²). **Margen = A con E ≤ E_mejor + T**, T = 0,122 (SE de la figura + 0,05 Hz de lectura, igual que antes). ⚪ La v6b no dice cómo hacer el margen con una sola población fija: propongo este (el mismo de las v2–v5); el criterio p5–p95 de la v6 queda para las 50 réplicas, como información.
4. **Información:** 50 réplicas aleatorias (generador fijo, semilla 20261122 + réplica): mediana y p5–p95 por punto, y cuántos puntos quedan dentro, para cada A.
5. **Peso del sesgo en el umbral ya calibrado (v6b punto 2):** para cada variante y su umbral base, en el primer pulso con disparo del protocolo de Seki: potencial medio del trazo (el que usa la calibración del umbral) frente a la meseta sin disparos con la misma corriente; y el margen del umbral base si el «umbral efectivo» se midiera con la meseta sin disparos en vez de con la media del trazo.
