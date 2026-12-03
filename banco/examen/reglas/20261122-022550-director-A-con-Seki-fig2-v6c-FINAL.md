# Regla A con Seki Fig. 2 D4, versión 6c FINAL (une v6, v6b y revisión 23). Escrita antes de correr. Sustituye a v6 y v6b donde difieran.

1. Umbrales efectivos: 6 células en cuantiles FIJOS (i − 0,5)/6 de N(−36,0; 7,9) corregido (DECIDE). Información: DE 5 y 12 (la DE con n = 4 es muy incierta, IC 95 % ≈ 4,5–29); si A cambia mucho entre DE 5/7,9/12 → «A depende de la dispersión». Información: 50 réplicas con umbrales aleatorios.
2. Recorte: un umbral que caiga fuera de la tabla base→efectivo del banco se vuelve a sacar (en los cuantiles fijos: se informa y se usa el borde de la tabla); se cuenta cuántos.
3. Escalones POR CÉLULA: salto uniforme entre 5 y 10 mV, sacado por célula (50 réplicas con semillas fijas; la población DECIDE con la mediana de las 50). Información: 5 / 7,5 / 10 fijos.
4. Eje: solo la base sin disparos (supuesto ⚪ de interpolación). Interpolación lineal; NUNCA extrapolar por encima del último escalón de cada célula (punto sin dato = no cuenta en la media de esa rejilla).
5. Calibración de A: chi² con la SE de la figura sobre −35…−15 (5 puntos). Margen = A cuyas réplicas (p5–p95) contienen la real en ≥ 4 de esos 5 y SIEMPRE en −20 y −15. Los puntos de 0 Hz (−50…−40) se comprueban aparte.
6. Comprobación tardía: mismo criterio, sin tocar A.
7. V1 y las 4 admisibles; sin ruido; malla de A 0,25–20 (ampliable a 0,1–50).
8. Si el banco corrió algo con v6/v6b, se declara y se rehace con esta (los cambios no dependen de ningún resultado).
