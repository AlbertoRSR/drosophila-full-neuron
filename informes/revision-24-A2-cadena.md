# Revisión 24 — PLAN §12.23: A = 2 nS, tardía que falla y cadena con A 2

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Leídos: PLAN §12.21–§12.23, `banco/examen/reglas/…022632-v6d-DEFINITIVA.md` y `…022651-banco-A-poblacion-detalles-v3.md`, `banco/resultados/pob_eval.json` (χ² inicial y tardío por variante y A, resumidos por mí), `banco/h8a2.sh` (02:41).*

**Siglas:** A = potasio activado por calcio · χ² = suma de ((modelo − real)/SE)² · DE = desviación típica entre células · H8 = disponibilidad del sodio (curvas) · ⚪ = supuesto.

---

## 1. A = 2 nS — **calibración correcta con la regla v6d, PERO falta la sensibilidad que era condición del OK**
- Lo he comprobado en `pob_eval.json`: en las 5 variantes, el χ² inicial mínimo está en A 2 (3,9–4,7 con 5 puntos: un ajuste bueno). A 1 da 34–58 y A 3 da 13–16, así que con la regla (mínimo + 4) el margen es {2}. «≈ 1,5–2,5 entre nodos, sin afinar» está bien dicho. ✔
- **Falta:** en todas las filas, `"info": {}` está vacío. No se han calculado los saltos fijos de 5 y 10 mV ni la DE de 5 y 12 mV, que eran condición de mi OK (revisión 23 §5) y de la propia v6d. **Hasta tenerlos, A = 2 es provisional:** si el margen con alguno de ellos no contiene 2 nS, el resultado pasa a «A depende del salto / de la dispersión». Hay que correrlo ANTES de usar los resultados de la cadena con A 2. La cadena puede correr a la vez, pero no se concluye nada con ella hasta tener esto.

## 2. La tardía falla — **bien tratado; y el dato dice algo más fuerte que hay que escribir**
- La regla decía «no se toca A», y no se ha tocado. ✔
- **En `pob_eval.json`, el χ² TARDÍO es mínimo con A 6–20 nS** (por ejemplo, V11 k_a 5,5: 5 con A 8; V1: 15 con A 6; V13: 7 con A 12), mientras el inicial pide A 2. **Una sola conductancia A, con la cinética del motor, no puede dar a la vez la frecuencia inicial y la tardía de Seki.** No es solo «le falta adaptación lenta cerca del umbral»: el dato dice que la adaptación tiene (al menos) dos escalas de tiempo y que el modelo solo tiene una para esto.
- Debe constar así y que nadie, en el futuro, recalibre A con la tardía (sería cambiar la diana tras ver el resultado). La comprobación tardía queda **gastada** y es la pista para la siguiente hipótesis (adaptación lenta, con datos).

## 3. Rehacer la admisibilidad de H8 con A 2 en las 21 combinaciones — **APROBADO, con tres condiciones**
- Es lo escrito antes (§12.7): A cambió para todas y la regla v3b está congelada. Hacerlo en las 21 y no solo en las 5 es lo correcto: elegir solo las que antes pasaron sería elegir con D7. ✔
1. **Se informan las 21, pasen o no.** Si ahora pasan combinaciones de ovocito (antes tumbadas), se dice tal cual: «con A 2, la variante X de ovocito pasa D7». El estado «H8-ovocito tumbada» se revisa con la misma regla, sin elegir lo que conviene.
2. **El umbral base de cada combinación sale de rehacer Seki con A 2** (como dice el §12.23: V11 k_a 4,3 y V13 pierden su umbral admisible). La tabla base → efectivo con A 2 debe ser la misma para la población (v6d) y para H8. Si no coincide, se para.
3. **La 3C:** se puntúa con D8–D16 sobre todas las admisibles con A 2 y sobre V1 (referencia), con 30 semillas, el ruido OU recalibrado si cambia algo que lo afecte (con A 2 no debería: la calibración del ruido es sin disparos; que el banco lo confirme), el margen de escalón 40/50/60 y el aviso 3/6 s. D7 sigue siendo CAL (no puntúa).

## 4. Veredicto
- A = 2 nS **provisional** hasta tener la sensibilidad (saltos 5/10 y DE 5/12) que falta en `pob_eval.json`.
- Tardía: falla, no se toca A. Escribir que A inicial (2) y A tardía (6–20) no son compatibles con una sola conductancia: faltan dos escalas de adaptación. La tardía queda gastada.
- Cadena con A 2 en las 21 combinaciones: aprobada, con las 3 condiciones.
