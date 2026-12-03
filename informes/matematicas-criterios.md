# Revisión de los criterios de «cumple» (tabla de dianas v3 y reglas de `banco/examen/reglas/`)

*Matemático del Equipo Full, 22/11/2026 (≈ 03:45). Cuentas: `matematicas/criterio_semillas.py` (sin simular el modelo). Nada de esto cambia ningún resultado ya dado: son correcciones de cómo se LEEN los aprobados y suspensos, para aplicarlas desde ahora.*

**Siglas:** p5/p95 = percentiles 5 y 95 de las semillas · COMP = diana de comprobación · CRPS = puntuación de probabilidad continua (mide a la vez si la previsión acierta y si es estrecha) · DE = desviación típica · SE = error de la media.

## 1. El criterio de una diana: [p5 − margen, p95 + margen] con 30 semillas

- Con 30 semillas, un modelo **perfecto** deja fuera al dato real el **15 %** de las veces (diana continua, sin margen; con 100 semillas, el 12 %), no el 10 %: p5 y p95 sacados de 30 valores son ruidosos. Los márgenes de lectura lo bajan algo.
- Con 12–15 comprobaciones, un modelo perfecto falla de media **1,8–2,3**; la probabilidad de que no falle NINGUNA es **0,12–0,19**, y la de fallar 3 o más, 0,2–0,3. La tabla v3 dice «≈ 1 fallo por azar»: se queda corta.
- **Consecuencia para MISION §9** («reproduce TODAS las dianas de comprobación»): leído al pie de la letra, lo suspende el modelo verdadero 8 de cada 10 veces. Hace falta un criterio GLOBAL (punto 2). No toco MISION; lo propongo al director.

## 2. Comparaciones múltiples y dianas que no son independientes: propuesta concreta

D7–D10, D16 y la pausa salen de los mismos 8 disparos, y D11, D12 y D15 comparten ruido. Corregir con Bonferroni sería demasiado severo; contar los fallos a ojo, demasiado blando. Propuesta, **sin ninguna simulación extra**:

**Prueba «una semilla haciendo de real» (dejar una fuera).** Con las 30 semillas ya corridas, cada semilla hace por turno de «célula real» y se puntúa contra las otras 29 con la MISMA tabla, los mismos márgenes y la misma lectura. Así se obtiene cuántos fallos tiene un modelo que es verdad por construcción, con las correlaciones incluidas. **El modelo pasa globalmente si los fallos de la real no superan el percentil 95 de esa distribución.** El banco puede hacerlo con lo que ya tiene en `banco/resultados/`.

Además, por cada diana, dar el **rango de la real entre las semillas** (p-valor por rangos: (1 + nº de semillas igual o más extremas)/(N + 1)) en vez de solo ✔/✘. Con 30 semillas el p-valor más pequeño posible es 0,032: un ✘ «lejos» y uno «justo» se distinguen.

## 3. Recuentos (D8, D9, D10, pausa)

Son enteros y anchos: si el número de disparos se reparte como un Poisson de media 8, el intervalo p5–p95 va de **4 a 13**. Un modelo cualquiera con 8 de media «cumple» D10 aunque no se parezca nada. **D10 con margen 0 es una comprobación débil.** Para comparar modelos conviene dar también P(modelo da exactamente el valor real), que mide el acierto y no solo que quepa.

## 4. Aprobar por anchura (lo que pasó con H8)

«Cumple» si el real cae dentro del 5–95 % premia a los modelos muy dispersos (las admisibles de H8 pasaron D7 por anchura, §11.13). Para **elegir o admitir** variantes (no para puntuar comprobaciones) propongo una puntuación que castigue la anchura: CRPS o la probabilidad logarítmica del dato real bajo el modelo. Y un margen de admisión relativo al mejor, análogo al «χ²_mín + 4» de A (p. ej., admisibles = puntuación logarítmica ≥ la mejor − 2). Fijarlo antes de la siguiente admisión.

## 5. Una sola célula real e incertidumbre de los parámetros

- Las semillas solo recogen el ruido DENTRO de una célula. La real es una célula concreta, y sus parámetros (umbral, A, escalón 40/50/60) no se conocen. Juzgar cada combinación por separado y decir «pasa en X de N» es buena información. **Quedarse con la combinación que pasa es seleccionar.**
- **Propuesta:** el veredicto principal se da sobre la **mezcla** de todas las combinaciones del margen declarado (umbral, A {2, 3}, 40/50/60 pA, k), con pesos iguales fijados antes y juntando sus semillas. Por combinación, solo como información.
- Umbral: el margen principal de Seki es ±1 SE (≈ 68 %). El 95 % de la media con n = 4 es ±12,6 mV, y el de una célula concreta, ±28 mV (ver contabilidad §2.2). El margen del umbral está **infravalorado**; consta como supuesto ⚪ «Full = célula media».

## 6. Repeticiones de semillas («un fallo marginal se repite con 30 más»)

Bien, siempre que se haga **una sola vez** y se decida con las 60 juntas. Repetir hasta que pase es parar cuando conviene y sube el falso aprobado. Propuesta: escribirlo así en la tabla. Para el candidato final, **100 semillas** (falso suspenso por diana 12 % en vez de 15 %). Usar las **mismas semillas** en todas las variantes (números aleatorios comunes): las diferencias entre variantes salen mucho menos ruidosas al mismo coste.

## 7. La calibración de A (regla v6d)

- Trata los 5 puntos de Seki como independientes y con error conocido. Pero son las mismas 6 células, y el SE con n = 6 es a su vez incierto (pocos grados de libertad). Por eso el margen χ²_mín + 4 sale **demasiado estrecho**.
- La población usa umbrales en cuantiles FIJOS: la curva del modelo no tiene el ruido de muestreo de 6 células, que la real sí tiene. Mejor: réplicas con umbrales SORTEADOS de la dispersión, y comparar la media real con la distribución de medias de 6 del modelo (por rangos, como en la 3C).
- La DE de umbrales con n = 4 va de 4,5 a 29,5 mV (95 %). El margen probado (5–12) cubre solo parte.
- Nada de esto pide recalibrar ya: pide escribir «A 2–3 nS, margen optimista». Si un resultado futuro cambia según A esté en 1,5 o en 4, hay que decirlo.

## 8. Reglas de decisión en general

- **Lo bueno, que se mantenga:** escribir cada regla con hora antes de medir, con ventana y método fijados; las zonas «marginal»; D16 solo informativa; «marginal por escala no cuenta sola». Es lo que hace creíble todo lo demás.
- **Que falta:**
  - (a) cada regla debe decir **cuántas variantes se prueban** y qué pasa si varias pasan (la H8 v2 lo hace bien);
  - (b) las reescrituras de una regla tras ver un resultado se cuentan y se publican en el FINAL (hoy ≈ 3);
  - (c) en las reglas con umbral de un número (H7d: cociente ≤ 0,75 / ≥ 0,95), dar ANTES la potencia. En H7d el error ±0,30 hacía la prueba casi ciega, y se vio después.
- **Potencia antes de correr (propuesta de trabajo):** antes de lanzar una prueba que decide, el banco estima con 10 semillas del modelo actual cuánto se mueve la diana entre las variantes que se quieren distinguir. Si la diferencia esperada es menor que el margen más el ruido de las semillas, la prueba no puede decidir y no se lanza (o se cambia la diana). Ejemplo: D15 con la bomba y pocos disparos (diferencia < 0,5 mV, margen ±0,5) → no decide (informe de dinámica §4).
