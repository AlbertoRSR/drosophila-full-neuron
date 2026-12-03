# Revisión 59 · MONTAJE de la variante de Para «dmnav15» (full2.js 1dbabef4…, tabla c11a4664…)

*Revisor, 23/11/2026 ~12:05. Comprobado: los sha, el diff de full2.js contra 42b1beef (solo `series_m` en `variantePara`), `series_h` de la tabla y `p3_fijacion.log` (corrido con estos sha).*

## Comprobado
- **Apagada = igual:** `variantePara` con ODowd y Ping (k_a 3,5, 4,3 y 5) da la MISMA tabla que 864035c0. MODULOS_OK y C3_OK. ✔
- **m:** g∞ = m∞³ es la Boltzmann medida, con V½ −11,400 y k 7,300 (Olson 2008, Tabla 1), usando la misma conversión que O'Dowd. Con esta serie no admite k_a, porque la k es la medida. ✔
- **h∞:** −34,900 / 5,5 (Tabla 1). ✔
- **τm, τh (empalme), s1/s2 (Wang, 3580) y P 0** sin tocar e iguales a los de O'Dowd por la misma vía. No hay fila de P_modelo, así que solo vale P 0, como pide la adenda. ✔
- **full3:** se combina con la zona actual y con `m3_distal_200`. ✔

## Decisión del técnico (τ de recuperación 4,6 ms): aceptada
Olson no da recuperación en la Tabla 1, y la adenda pide no tocar las τ. Lo honrado es dejar la de la tabla (O'Dowd, 4,6 ms). Pero es otro ⚪ de mezcla: la recuperación sale de otra preparación. **Va en la lista de supuestos de DmNav15**, junto con lo de TipE/TEH1 y la s de Wang de la revisión 56.

**MONTAJE OK dmnav15.**
