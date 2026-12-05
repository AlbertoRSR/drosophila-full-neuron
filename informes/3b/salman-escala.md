# La escala de corriente de Salman (β del Axopatch) y el examen — matemático, 04/12/2026

*Respuesta al director, a partir de `datos/3b/DATOS.md` §8, U4. Sin mirar datos de comprobación: solo el álgebra del examen y del registro.*

Siglas: k = corriente real / corriente ordenada (con β = 1 en lugar de 0,1, k ≈ 0,1); R_ap = R calculada con la orden (≈ 43 MΩ); R real = R_ap / k; LJP = potencial de unión.

## 1. ¿Qué depende de k?

**La regla general:** todo lo que el examen puntúa de Salman son **voltajes, tiempos o cocientes**. La corriente solo aparece multiplicada por una R medida con la misma orden. Así, k se cancela: ΔV = I_real · R_real = (k·I_orden)·(R_ap/k) = I_orden · R_ap.

| Pieza | ¿Depende de k? | Por qué |
|---|---|---|
| J1-tau | **no** | Forma de la carga (un cociente de voltajes en el tiempo) |
| J1-Vpre (objetivo de Ibias en Salman) | **no** | Es un voltaje; el modelo pone la corriente que haga falta para llegar a él |
| J3-S | **no** | Voltaje del umbral; el «barrido de menor ΔI que dispara» solo usa el orden de los barridos, no su valor |
| J4 | **no** | Umbral frente al número de disparo |
| S-pend (Hz por mV de empuje) | **no** | Empuje = R_ap · ΔI_orden = ΔV pasivo, sin k (ver arriba). El modelo recibe ΔI = empuje / R_modelo, en sus propias unidades reales |
| Empujes del protocolo S (`protocolos.empujesSalman`) | **no** | El mismo producto R_ap · ΔI |
| Registro: R_MOhm de Salman y la regla de R física 10–100 000 MΩ | **no** | Es la R **del modelo** en las condiciones de Salman, no la del dato |
| Registro: R_e (0–30 MΩ) | **el valor no; la interpretación, sí** | El margen es físico (pipeta más acceso). Pero la «carga rápida de 18–27 MΩ» que motivó R_e está medida con la orden: con k = 0,1 serían 180–270 MΩ, que no son un electrodo. Esa componente sería de la célula, que es la lectura de la familia B |
| Informes de la Fase 0 (`pruebas-baratas.md` §0, `pliegues.md` §3) | **sí, en el texto** | «R de 16–112 MΩ, 10–100 veces por debajo de las LN» y la C aparente (≈ 350 pF) cambian con k: R ×10, C ×0,1. El z de los pliegues (τ) no cambia |

## 2. ¿Decide U3 el valor de β?

**No.**
- U3 compara el voltaje antes del escalón (con −60 pA de **orden** de sostén) con el reposo libre (orden 0).
- Lo que se predice de ahí es ΔV = −60 pA_orden · k · R_real = −60 · R_ap. Es el mismo producto: **k se cancela.**
- Esto vale porque el sostén y los escalones pasan por la misma orden del DAC y el mismo β.
- **Lo que U3 sí comprueba:** si la célula es lineal entre el sostén y el reposo, y si hay saltos del cero del amplificador (que ya sabemos que los hay). Es útil, pero no fija β.

**Qué fijaría β (sin simular):**
1. **La configuración del amplificador:** β y la ganancia del registro. Se pregunta a Dacks; va a `informes/3b/datos-que-faltan.md`.
2. **Una medida de corriente o de capacidad independiente de la orden**, por ejemplo la prueba de membrana en pinza de voltaje. Las capturas no la traen utilizable (DATOS.md: la de N7, «no usar»).
3. **Plausibilidad física, que solo informa:**
   - con k = 1, la C aparente (≈ 350 pF) está cerca de la del árbol de FlyWire con 1 µF/cm² (≈ 600 pF, cuenta de la familia A);
   - con k = 0,1, R ≈ 430 MΩ casa con la 3C y las LN, pero C ≈ 35 pF solo cuadra si la τ de una exponencial mide sobre todo la carga del soma;
   - **no decide.**

## 3. ¿Hay que cambiar el examen?

**No hace falta descongelar.** Ningún rasgo puntuado ni ninguna regla del registro dependen de k. **Basta con declararlo:**
- en `pruebas-baratas.md` §0 y en `pliegues.md` §3 (añadir una nota: «R y C de Salman, en la escala de la orden; con β = 1 serían R × 10 y C × 0,1; el examen no depende de ello», documentalista U4);
- en el informe final: la lectura de la carga rápida (¿electrodo o célula?) depende de β;
- en `datos-que-faltan.md`: β y la ganancia de Salman (pregunta a Dacks).

Firmado: matemático.
