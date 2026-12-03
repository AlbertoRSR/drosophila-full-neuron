# Regla (lector, escrita ANTES de medir): saltos rápidos de Patchy (Barth-Maron 2023 Fig. 3C) frente a la corriente

Datos: los 4 trazos de Patchy de la Fig. 3C (vectoriales; según el pie, la MISMA célula con pulsos de 3 s de 50, 75, 100 y 125 pA). Mismo método que `figuras/bm3C_saltos.py`: línea central desde los bordes del contorno; salto = cambio en el primer paso de puntos (2–6 ms) y extrapolación exponencial desde ≥ 35 ms. Para cada corriente: salto al poner (S_on) y al quitar (S_off), ΔV total (meseta − base) y cociente S/ΔV.

Aviso previo: al ser UNA sola célula, tanto un artefacto I·Ra como un componente rápido de su membrana dan un salto proporcional a I. La regla del director («misma pendiente = mismo Ra») no los separa por sí sola. Separa la NO linealidad: si ΔV no es proporcional a I (rectificación), el artefacto sigue a I y el componente propio sigue a ΔV.

Decisión:
- **«ARTEFACTO DE ACCESO»** si:
  - S_on y S_off son ∝ I con la misma pendiente (Ra = S/I constante dentro de ± 25 % en las 4 corrientes y en los dos bordes);
  - Y, si ΔV/I cambia > 15 % entre 50 y 125 pA, S/I se mantiene (± 15 %) mientras S/ΔV cambia en sentido contrario.
  - Refuerzo: el Ra de Patchy parecido (± 50 %) al que pediría la Full (≈ 15 mV / 50 pA ≈ 300 MΩ).
- **«COMPONENTE PROPIO»** si:
  - S/ΔV es constante (± 15 %) y S/I no lo es cuando ΔV/I cambia;
  - o si el salto de Patchy es muy pequeño o nulo (< 3 mV a 125 pA) mientras la Full tiene ≈ 15 mV a 50 pA (con el mismo montaje, un Ra de ≈ 300 MΩ se vería en Patchy).
- **«INDETERMINADO»** si ΔV es lineal con I (cambio ≤ 15 %) y S ∝ I: dentro de una célula los dos orígenes no se distinguen. Se dan los números.
