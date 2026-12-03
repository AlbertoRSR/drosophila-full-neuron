# Junta de evaluación de la fase 3: opinión del matemático (PLAN §14.48)

*23/11/2026. No cambio ninguna regla ni he simulado nada. He leído `banco/registros/fase3/final.md` y contado los puntos de malla de `banco/resultados/*malla*.json` posteriores a las 00:30.*

## 1. Cuánto se ha buscado y qué significa para el sobreajuste

**Tamaño de la búsqueda** (cuenta aproximada; la exacta la da el banco):

| Qué | Cuánto |
|---|---|
| Archivos de malla de Seki | 138 |
| Puntos de malla evaluados en total | ≈ 1 500 |
| · del motor 2 | ≈ 600 |
| · del motor 3 | ≈ 900 |
| Modelos de cribado del motor 2 (etapa 1) | 36 |
| Modelos cribados del motor 3 | ≈ 15 |
| Modelos puntuados en el final con la 3C (240 semillas cada uno) | 10 |
| Corridas totales | ≈ 330–380 |
| Bifurcaciones estructurales decididas mirando la 3C | ≈ 8 |
| Motores | 3 |
| Rondas | 0, 1, 3b, 3c, 4 y 5 |

Las bifurcaciones son la adenda 5 (D17), la 6 (reposo), la 7 (solo tronco), la 8 (curvas del sodio), la 9 (distancia de la zona), la 9b (variante de Para), la 10 (ruido y conducción) y D2 exigida. Casi todas están penalizadas: ln 2, ln 3, ln 4 y ln 33.

**Qué significa:**
- **El riesgo de sobreajuste es bajo, porque nada se ajusta bien.** El sobreajuste importa cuando un modelo acierta la 3C a fuerza de buscar. Aquí ningún modelo da a la vez los 8 disparos, la pausa y los tardíos: todos tienen D8, D9 y D10 en el suelo. La búsqueda no ha producido un falso acierto, sino una colección de fallos parciales distintos.
- **Lo que sí ha costado la búsqueda es la 3C como prueba.** Después de tantas rondas elegidas mirándola, la 3C no puede confirmar nada: solo describe. Lo único ciego que queda es el examen sellado, que es débil (adenda 3).
- **El ganador lo decide la penalización, no el ajuste.**

  | Modelo | Ajuste sin penalizar (suma de LL, con adenda 6) | Penalización | Puntuación |
  |---|---|---|---|
  | Fase 1 | −36,26 | 11,10 | −47,36 |
  | Mejor del motor 3 (r4 60/30) | ≈ −35,8 | 16,42 | −52,24 |

  En el ajuste crudo, el r4 va ligeramente por delante. Pierde por los grados de libertad y por las bifurcaciones que se pagaron. Es justo lo que la penalización debe hacer, pero conviene decirlo: la diferencia (≈ 5 puntos) es menor que lo que se paga por haber buscado (≈ 5,3), no una diferencia de calidad.
- **El suelo de −4,1 iguala los fallos gordos.** Que la fase 1 dé 39 disparos al instante (D7 a 2 ms, D10 39) cuesta lo mismo por diana que dar 1 disparo. La regla no distingue «muy mal» de «mal». Era una decisión consciente (adenda 3, corrección 5), pero explica la paradoja.

## 2. Qué neurona es honradamente «la mejor» para la red

**Por la regla congelada, sin trampas: la fase 1.** Gana con y sin la adenda 6, y por el §14.33 se entrega como «mejor hasta ahora». No reproduce ni el número de disparos (39 frente a 8) ni el retraso del primero (2 ms frente a 0,17 s). Eso es lo que dice la regla, y hay que decirlo así.

**Lo que hay que poner al lado (información, no cambia la elección):**

| | Fase 1 | Motor 3, r4 (zona distal 200 µm, O'Dowd × Wang, 60/30/3) |
|---|---|---|
| Primer disparo | 2 ms ✘ | 0,20 s ✔ |
| Disparos en 6 s | 39 ✘ | 1 ✘ |
| Meseta | −28,7 ✘ | −23,5 ✔ |
| Reposo libre | −62,9 | −62,9 |
| Deriva, pausa | ✘ | ✔ |
| D17 (0 en reposo, Full aislada) | ✔ | ✔ |
| Supuestos ⚪ grandes | E_n −101,8; generador por umbral | posición de la zona (≈ 200 µm, sin dato anatómico); disparo pequeño en el soma |
| Ya integrada en la red | sí (es el motor de la red) | no (habría que enchufar full3) |

**Para la red** (reposo ≈ 0 Hz; olor 84–100 Hz) **ninguna está comprobada:**
- la regla no puntúa la red;
- en la red actual la Full ya da 26–46 Hz en reposo y 105–290 Hz con olor (§14.9), por la red y no por la Full;
- el r4 tiene poca excitabilidad: con 50 pA da 1 disparo, así que es dudoso que llegue a 84–100 Hz con olor sin cambiar nada.

**Recomendación (no cambia la regla):**
- entregar la fase 1 como «mejor hasta ahora» por la regla;
- presentar el r4 como el modelo más realista en lo lento y en el primer disparo;
- **que decida entre los dos para la red la comprobación de red (X4)**, que es el criterio que la red necesita y que nadie ha usado para elegir. Es un experimento de integración, no una ronda de ajuste.

## 3. ¿Otra ronda o datos nuevos?

**Datos nuevos.** Otra ronda solo con la 3C y Seki no tiene sentido, por tres razones:
- **El conflicto es estructural y se repite en los tres motores:** con las curvas de sodio medidas, o la meseta de −24 mV no puede disparar (sodio inactivado), o, si se le da más sodio disponible, el pasivo de la 3C a 40 pA se hace imposible o la célula dispara antes del escalón. Cinco rondas han movido el problema, no lo han resuelto.
- **La información está agotada:** 8 disparos de una sola célula, con la corriente del escalón sin conocer (40, 50 o 60 pA) y la 3C ya usada para elegir. Cada ronda nueva añade una bifurcación pagada (ln 2 a ln 33) y tiene cada vez menos con qué ganar: para remontar los ≈ 5 puntos de la fase 1 haría falta acertar los recuentos, y eso no lo ha dado ninguna pieza con datos.
- **Cualquier acierto nuevo tendría poco valor como prueba:** sería el diseño número ≈ 15 elegido mirando la misma figura.

**Lo que más información daría**, por orden (coincide con el FINAL de la fase 1):
1. **Registros de la Full con escalones largos (≥ 3 s) a varias corrientes, desde su reposo y sin fuga de la pipeta.** Dirían directamente si la célula «se apaga» por inactivación (umbral que sube) o por otra cosa, y separarían las hipótesis que hoy empatan.
2. **La corriente y la duración reales del escalón de la Fig. 3C, y si usaron la compensación de puente.** Hoy el margen 40–60 pA y el sello son las mayores incertidumbres que entran en todo.
3. **Corrientes de sodio de LN del lóbulo antenal en fijación de voltaje** (inactivación rápida y lenta a −40/−20 mV y persistente). Cerraría el conflicto «meseta excitable frente a pasivo posible».
4. **Dónde está Para en la Full** (inmunotinción o el patrón de las LN): confirmaría o tumbaría la zona distal del r4, hoy ⚪.

**Lo útil que se puede hacer sin datos nuevos y sin abrir rondas:**
- la comprobación en red de los dos candidatos (§2);
- abrir el examen sellado solo para informar (adenda 3).
