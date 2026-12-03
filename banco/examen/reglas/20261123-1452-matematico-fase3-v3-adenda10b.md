### 15.7 Adenda 10b: el montaje de la ronda 5 frente a la regla (ingeniero, `informes/ingenieria-ronda5.md`; antes del cribado)

**Sha del montaje:** full3.js 4a8a1215…, ruido3.js 8c295b9d… (congela la malla), parametros-full3.json a88df9f8…, banco3.js 3f4daeca…, sinapsis-tipo-7178.json 9464f4e2….

1. **La malla de R está parametrizada de otra forma, pero es equivalente:**
   - σ total (escalada para dar EXACTA la sd de D6), dirección θ (σ_ACh = σ·cos θ, σ_GABA = σ·sin θ) en {0; 22,5; 45; 67,5; 90}° y τ en {20, 40, 60, 80} ms;
   - siguen siendo 3 números calibrados con D6 y D13;
   - χ² con las autocorrelaciones de D6 (error 0,05) y la sd de D13 (0,12 mV);
   - lo acepto tal cual: está congelado en el montaje antes de calibrar, que es lo que pedía la revisión 60.
   - **Las dos lecturas de D6** (1,71 y 1,87) se calibran por separado y entran las dos en la mezcla, como hasta ahora.
2. **Bordes:** en la prueba del montaje la mejor cae en θ = 90° (solo GABA) y τ = 20 ms, las dos en el borde de la malla.
   - θ = 90° es un límite natural, no se puede ir más allá de «solo GABA».
   - τ = 20 ms sí es un borde ampliable.
   - **Por la revisión 60, se informa y NO se amplía** (ampliarlo sería otra ronda).
   - Consta en la lista ⚪: «el ruido que calibra es de GABA puro, sin fluctuación de ACh».
3. **Conductancias con signo** (sin recortar; la media no se mueve): aceptado.
   - **Aviso físico:** el total es físico (2,40 < 3,49 nS), pero en el compartimento peor la fluctuación es 4,4 veces su conductancia media local. Ahí la conductancia total se hace negativa, lo cual no es físico.
   - No lo convierto en exclusión, porque lo he visto en la prueba y sería decidir mirando. **Lo decide el revisor** (su condición 1). Mientras tanto, R compite marcado «no físico en local ⚪» en primer plano.
4. **C:** pasivo imposible en 7 de 8 puntos. Solo es posible la densidad × 0,5 con g_Na 30, y solo a 50 pA.
   - Ese punto **no puede ser candidato**: la densidad × 0,5 es la corrida informativa de la 10a, y elegirla ahora sería ajustarla mirando.
   - El filtro de pasivo posible a 40, 50 y 60 pA sigue en pie. Si ningún punto de C lo pasa, r5-C y r5-RC quedan fuera «sin candidatos», y se dice.
