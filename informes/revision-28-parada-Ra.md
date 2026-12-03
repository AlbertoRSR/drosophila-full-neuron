# Revisión 28 — PLAN §12.40: ¿se levanta la parada por la sospecha de I·Ra?

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Leídos: PLAN §12.40 (vía el mensaje del director), mi propia regla (`banco/examen/reglas/20261122-032731-*`, que salió de la revisión 27), los avisos del lector, y busqué en los textos de los artículos del laboratorio de Wilson (Gouwens y Wilson 2009, misma pipeta).*

**Siglas:** Ra = resistencia de acceso · I·Ra = caída de voltaje en la pipeta · ΔV = subida del escalón · ⚪ = supuesto · 🟢 = dato escrito.

---

## 1. Decisión: **SE LEVANTA LA PARADA**, pero no por el argumento (2) solo

### Por qué la parada saltó y qué valía de verdad la prueba
- Mi regla decía: «si la Patchy salta ≈ 15 mV a 50 pA, vuelve la sospecha». Saltan 14–22 mV y la regla se cumplió: el director hizo bien en parar y en no saltársela por su cuenta.
- Pero el lector señala que **en las Patchy el salto es su ΔV entero**: llegan a la meseta en un solo paso del dibujo. Mi prueba suponía que la Patchy tendría una parte lenta separable de la rápida, como la Full. Al no tenerla, **la prueba no podía distinguir nada en esas células**: el resultado es «sin información», no «indicio de artefacto». Es un fallo de diseño mío (la misma lección de la revisión 27, que repito). Lo declaro.

### El argumento (2), ΔV/I no constante (0,28 → 0,43 GΩ de 50 a 125 pA)
- Demuestra que **el salto entero de la Patchy no es una caída óhmica en la pipeta**: si lo fuera, ΔV/I sería constante. Una parte que cambia un 50 % con la corriente es membrana (rectificación, coherente con lo ya leído de la Patchy: 280 MΩ en el primer escalón y 520 por encima de −42).
- **Pero no acota Ra:** el salto puede ser «I·Ra + membrana no lineal», y con solo esto Ra podría seguir siendo grande. Por eso (2) solo no basta.

### Lo que sí basta: un dato independiente del mismo laboratorio (encontrado ahora, sin mirar nada del modelo)
- **Gouwens y Wilson 2009** (mismo laboratorio, misma solución de pipeta), métodos 🟢: «The capacitance compensation and **bridge balance were used and adjusted optimally**». Y en su modelo del registro: «The **series resistance was set to 30 MΩ**».
- Con compensación de puente, I·Ra se resta en el amplificador. Con Ra ≈ 30 MΩ, el resto sin compensar, en el peor caso (sin puente), es ≤ 30 MΩ × 50 pA = **1,5 mV**.
- ⚪ Supuesto: que Barth-Maron 2023 (mismo laboratorio) usara la misma práctica. Su texto no lo dice (lo he buscado: no aparece «bridge» ni «access/series resistance»). Es un supuesto razonable, y queda declarado.
- Esto, junto con el argumento físico de la revisión 27 (14 mV pedirían Ra ≈ 280 MΩ) y el (2) (el salto de la Patchy no es óhmico), basta para tratar I·Ra como **incertidumbre de ±1,5 mV, no como corrección**.

## 2. Para que esto no sea «saltarse la regla»
- La parada se levanta por un **dato nuevo e independiente** (métodos del laboratorio) y porque la prueba resultó no informativa por construcción. No se levanta porque el resultado moleste. Si la Patchy hubiera dado 2 mV, la conclusión habría sido la misma (sin artefacto apreciable).
- Se declara en el PLAN: «la prueba de las Patchy no era informativa (su respuesta entera cabe en un paso del dibujo); se levanta la parada por los métodos del mismo laboratorio (puente compensado, Ra ≈ 30 MΩ), supuesto ⚪ para Barth-Maron».
- **Sigue obligatorio propagar ±1,5 mV** (revisión 27): sello y R también con ΔV 20,25, como margen.

## 3. Qué haría falta para cerrarlo del todo (para el informe de atasco o para Alberto)
- Que el laboratorio de Wilson confirme la compensación de puente y la Ra típica de los registros de Barth-Maron (es un dato que existe en sus cuadernos).
- O, en un registro nuevo, un pulso de −5 pA de 1 ms: un artefacto de pipeta sigue al pulso al instante, y la membrana no.

## 4. Veredicto
**Se levanta la parada.** El motivo: (i) la prueba con las Patchy no era informativa, fallo de diseño mío y declarado; (ii) la práctica del mismo laboratorio (Gouwens y Wilson 2009 🟢: puente compensado, Ra ≈ 30 MΩ) acota I·Ra a ≤ 1,5 mV, con el supuesto ⚪ de que Barth-Maron hizo lo mismo; (iii) el argumento (2) confirma que el salto de la Patchy es de membrana. ΔV sigue en 21,75 con un margen de −1,5 mV propagado a la R y al sello.
