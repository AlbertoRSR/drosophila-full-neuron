# Adenda 1 a la regla de calibración de la fase 2 (banco; aprobada por el director)

*Escrita tras la exploración de 12 esquinas (umbral y anchura sin ruido; `banco/resultados/f2_explora_x_*.json`), SIN haber corrido D7, A ni nada de la 3C.*

1. **Admisión absoluta además de la relativa:** una combinación de la mezcla es CALIBRABLE solo si su mejor punto (máxima log-prob conjunta) tiene cada dato de calibración a |z| ≤ 2: umbral −36,0 ± 7,9 mV; anchura 2,12 ± 0,40 ms; D7 dentro de ± 2 de su desviación (la del modelo más 0,02 s); curva de Seki con χ² ≤ χ²_crítico(5 g.l.; 95 %) = 11,07. Si no, «no calibrable» (§4a, por combinación) y se informa. Admisibles = log-prob ≥ mejor − 2 entre los puntos que cumplen la condición absoluta.
2. **Comienzo del disparo para la anchura:** desde la subida más rápida hacia atrás, último punto con dV/dt < mín(10 mV/ms; 10 % de la máxima) ⚪ (el soma sube despacio; con 10 mV/ms fijo la anchura no se podía medir).
3. **Pasivo:** si `rPasivaPara` abandona en el extremo de su búsqueda, el banco hace la MISMA cuenta estacionaria (mismas fórmulas) buscando solo entre uniones con sello posible (`pasivoBanco` en `banco/f2/f2lib.js`); cada punto registra `via`.
4. **Mezcla de la calibración:** 54 combinaciones (τ × k_a × P × h∞); el quinto factor (D6 1,71/1,87) entra en la cadena, no en la calibración.
5. Que P 'lin' salga imposible es un resultado que se informa; no se toca nada.
