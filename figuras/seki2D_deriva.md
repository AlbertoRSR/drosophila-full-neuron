# Seki 2D1: ¿la deriva de la meseta es de la célula o del registro?

*Lector de figuras, 22/11/2026. 🟡 leído de figura (vectorial), voltajes sin corregir. Regla escrita antes de medir: `banco/examen/reglas/20261122-032545-lector-deriva-seki.md`. Código `seki2D_deriva.py`; números en `seki2D_deriva.json`.*

## 1. Base antes y después del pulso, y lo que pasa tras el pulso: NO medible
Los tres trazos de 2D1 empiezan con el escalón y acaban en el salto de bajada, cortados en −40 mV (el borde del eje). Las últimas columnas caen a −40 y el trazo termina. No hay base, ni rebote, ni bajada tras el pulso. D2 es una gráfica de frecuencias y D3 la ráfaga ampliada (0–0,7 s). Este punto no cuenta.

## 2. Deriva en tramos sin disparos: forma
Mitad de columna, sin ± 180 ms alrededor de cada disparo. Error de las pendientes por bloques de 0,25 s.

| | +30 pA (0,45–2,9 s) | +50 pA (0,62–2,9 s) |
|---|---|---|
| Pendiente total | −0,75 ± 0,13 mV/s | −1,18 ± 0,26 mV/s |
| 1.ª mitad | −1,13 ± 0,47 | −1,09 ± 0,80 |
| 2.ª mitad | −0,23 ± 0,16 | −0,61 ± 0,14 |
| Cociente 2.ª/1.ª | **0,21** | **0,55** |
| Ajuste exponencial | τ 0,7 s, V∞ −26,8 (rms 0,69; recta 0,72) | τ 3,2 s (rms 1,39 ≈ recta 1,39) |

La deriva **se aplana** con el tiempo: claro en +30, justo por debajo del límite de 0,6 en +50, con errores grandes.

## 3. ¿Escala con la corriente?
- +50/+30 = **1,57** (≥ 1,3: sí crece de 30 a 50 pA).
- **+70 pA:** solo hay valles entre disparos (mínimo cada 100 ms; 0,5–2,95 s): **−0,42 ± 0,10 mV/s**, menos que +50. Ojo: es otra medida (los valles los marca la hiperpolarización tras cada disparo, no la meseta), así que no es comparable del todo.
- **Adaptación a +70:** 34 · 34 · 28 · 26 · 22 Hz cada 0,5 s (de 0,5 a 3 s): la célula se va «cansando» a lo largo del pulso.

## 4. Decisión según la regla
- **«CÉLULA»** pedía (a) y (b):
  - (b) se cumple: la deriva se aplana (0,21 y 0,55 < 0,6);
  - (a) se cumple solo a medias: crece de +30 a +50 (1,57), pero +70 no es ≥ +50, y además con otra medida.
- **«REGISTRO»** no se cumple: la deriva no es igual en los trazos (+50/+30 = 1,57) y no es recta en +30.
- **Resultado: INDETERMINADO**, inclinado a CÉLULA. Faltan dos cosas: una medida de +70 comparable (no la hay: dispara todo el pulso) y la base antes y después (cortada por el eje).
- Apoyos de «célula» fuera de la regla:
  - la deriva se aplana como un proceso que va a un estado estable;
  - la frecuencia se adapta a +70;
  - una deriva del registro (pipeta) no tendría por qué ser 1,6 veces mayor a +50 que a +30 en el mismo minuto.
