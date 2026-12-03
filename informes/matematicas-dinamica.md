# Dinámica: qué estructura hace falta para «ráfaga rápida y luego casi silencio»

*Matemático del Equipo Full, 22/11/2026 (≈ 03:35). Escrito ANTES de que corra ninguna prueba de H12 (adaptación lenta). Datos: `figuras/seki2_panel4.json` (Seki 2010 Fig. 2, 🟡, tardía GASTADA: aquí se usa para diseñar, no para comprobar ni calibrar) y `banco/resultados/pob_eval.json` (modelo, población v6d, motor 2a173a72). Cuentas: `matematicas/desplazamiento_seki.py` (lee dos JSON; no simula). No he usado D8–D16 para nada de lo que sigue (los conozco porque leí la tabla; ver aviso en `matematicas-contabilidad.md`).*

**Siglas:** A = potasio activado por calcio (en el motor: g = A·Ca/(10 + Ca), Ca +1 por disparo, se va con 150 ms) · D = bomba de sodio-potasio · C = inactivación lenta del sodio · F = inactivación rápida del sodio · SK = potasio activado por calcio de tipo «pequeña conductancia» · θ = umbral · reobase = corriente (o voltaje de base) mínima para disparar repetidamente · «sin corregir» = voltajes de Seki tal cual (corregidos = −13,8 mV).

---

## 1. El hecho que manda: la tardía de Seki es la inicial DESPLAZADA, no ENCOGIDA

Hay dos formas básicas de adaptación (Benda y Herz 2003; Ermentrout 1998):
- **Divisiva:** tardía = r × inicial, con r fijo (la adaptación es proporcional a lo que se dispara).
- **Sustractiva:** tardía(V) = inicial(V − Δ): la curva entera se corre Δ mV a la derecha (como si el umbral hubiera subido Δ).

Para cada punto de la tardía busco qué voltaje daría esa frecuencia en la curva inicial; la diferencia es Δ. Error por el SE de la figura (4 000 sorteos):

| V base (sin corregir) | inicial (Hz) | tardía (Hz) | cociente tardía/inicial | Δ (mV) | Δ, intervalo 16–84 % |
|---|---|---|---|---|---|
| −25 | 10,5 | 0,14 | 0,013 | **14,3** | 12,4–14,7 |
| −20 | 20,0 | 2,5 | 0,125 | **13,1** | 9,7–15,0 |
| −15 | 31,9 | 7,5 | 0,235 | **12,7** | 9,4–15,9 |

- **El cociente cambia ×18 (0,013 → 0,235): la adaptación NO es divisiva.** Y eso no lo puede fabricar la dispersión de umbrales entre las 6 células: si en cada célula tardía = r × inicial con el mismo r, la media de las 6 también cumple tardía = r × inicial (es lineal). 
- **Δ es casi constante, ≈ 13 mV**, aunque la frecuencia inicial cambia ×3 (10 → 32 Hz). La adaptación lenta de NP2426_class1 actúa como **un umbral que sube ≈ 13 mV y que casi no depende de cuánto se dispare**. Además es una propiedad de la media de la población que sí pasa limpia de célula a media: si cada célula se corre Δ, la media también.
- (Información: en las otras clases de Seki Δ crece con el voltaje: Krasavietz_class1 8 → 14 mV, NP1227 18 → 27 mV. Lo de NP2426_class1 no es una ley general.)

**El modelo actual** (A 2–3 nS, F, C; las 5 variantes, misma cuenta):

| | −25 | −20 | −15 |
|---|---|---|---|
| Δ del modelo | 6,2–7,0 | 8,3–9,6 | 10,0–12,3 |
| Δ real | 14,3 | 13,1 | 12,7 |
| **Lo que falta** | **≈ 7 mV** | **≈ 4 mV** | **≈ 0–3 mV** |

En el modelo Δ CRECE con el voltaje (porque A es por disparo: más disparos, más A; y C crece con el voltaje). **Lo que le falta es mayor cerca del umbral y casi nada lejos de él.** Esto es lo más importante del informe: la pieza que falta NO puede crecer con el número de disparos.

## 2. El modelo reducido y las condiciones

Escribo la zona de disparo como integrador con umbral y dos adaptaciones (en mV equivalentes, a_i ≥ 0):

  f(t) = F( μ − a₁(t) − a₂(t) ),  F = curva frecuencia–voltaje sin adaptación (tipo I: sube desde 0 en la reobase μ_r)

  τ₁·da₁/dt = −a₁ + β₁·τ₁·f   (A: τ₁ = 150 ms, salta con cada disparo)

  a₂ = la lenta, por definir.

### Condición 1 — separación de escalas, y no basta con que sea «lenta al irse»
La ventana inicial de Seki va del 1.er disparo a +200 ms (hasta ≈ 0,3 s del escalón). La lenta tiene que pesar poco ahí y mucho a los 2 s:
- Si a₂ la empuja el VOLTAJE desde el principio del escalón y sube como 1 − e^(−t/τ₂), entonces a₂(0,3)/a₂(2) = (1 − e^(−0,3/τ₂))/(1 − e^(−2/τ₂)). Para que sea ≤ 0,3 hace falta **τ₂ ≥ 1 s**; nunca baja de 0,15.
- Si a₂ la empujan los DISPAROS y su efecto es inmediato (cada disparo suma ya), a₂(0,3)/a₂(2) ≈ N(0,3 s)/N(2 s). En la ráfaga de Seki (+50 pA: 10 de 11 disparos en 0,35 s) eso es ≈ 0,9: la lenta estaría entera DENTRO de la ventana inicial. **Una segunda A con el calcio más lento NO separa las escalas.** Un mecanismo por disparos solo separa si su efecto **tarda en aparecer** (cascada de dos pasos: disparo → algo que se acumula deprisa → efecto que sube con τ_on ≥ 1 s).

### Condición 2 — casi independiente de la frecuencia (lo que dice el §1)
Δ₂(2 s) no debe crecer con los disparos en el margen 10–32 Hz. Con un mecanismo lineal por disparo (bomba, inactivación del sodio por uso, SK lento lineal) el efecto a 2 s es ∝ N(2 s), que cambia ×3–×5 de −25 a −15: si da los 7 mV que faltan en −25, en −15 daría 20–35 mV y callaría la célula (real: 7,5 Hz).
Cuenta en estado casi estacionario (a₂ = β₂τ₂f, F lineal con pendiente k cerca de la reobase): f* = (μ − μ_r)/(1/k + β₂τ₂) ≈ (μ − μ_r)/(β₂τ₂). Para que f* sea 0,14 Hz en −25 con μ − μ_r de unos 5 mV hace falta β₂τ₂ ≈ 36 mV·s; entonces en −15 (≈ 10 mV más) f* ≈ 0,4 Hz, frente a 7,5 reales. **Un mecanismo lineal por disparo queda descartado por la forma, sea cual sea su tamaño.** Para pasar, tiene que **saturarse tras 2–4 disparos** (los que da la célula en −25 en 2 s) o depender del voltaje.

### Condición 3 — tamaño
A los 2 s: ≈ 7 mV de umbral efectivo extra en −25 (sin corregir; −38,8 corregido), ≈ 4 en −20 y ≲ 3 en −15, sobre lo que ya ponen A, F y C. O bien Δ total ≈ 13 mV plano si se rehace C.

### Condición 4 — silencio de verdad o «casi silencio»
En la reducción rápido–lento, el silencio es que a₂ deja a la célula por debajo de la reobase: a₂ > μ − μ_r.
- Si a₂ depende del VOLTAJE (a₂ = a∞(V) en la meseta), el reposo en la meseta puede ser un **punto fijo estable**: silencio permanente; solo el ruido hace disparar, de forma **irregular** (intervalos al azar, CV ≈ 1).
- Si a₂ depende de los DISPAROS y se va con τ₂, el silencio no puede ser estable (sin disparos a₂ decae y la célula vuelve a disparar): sale una **oscilación de relajación** de disparos sueltos, con intervalos **regulares** y del orden de τ₂·ln(a₂ tras la ráfaga /(μ − μ_r)), crecientes al principio.

## 3. Los mecanismos candidatos frente a las condiciones

| Mecanismo | 1 separación | 2 independiente de f | 3 tamaño cerca del umbral | Veredicto de forma |
|---|---|---|---|---|
| **D bomba Na/K** (Pulver y Griffith 2010: 0,07–0,08 mV por disparo, lineal hasta ≈ 300 disparos, vuelve en 7–20 s; margen ×0,5–×2) | ✘ efecto inmediato por disparo | ✘ lineal en N (semisaturación ≈ 23/0,07 ≈ 330 disparos) | ✘ en −25 hay ≈ 2–4 disparos en 2 s → 0,07–0,6 mV frente a ≈ 7 | **No puede dar la tardía de Seki cerca del umbral.** Puede pesar algo solo si la célula dispara mucho (decenas de disparos) |
| **C inactivación lenta del sodio por VOLTAJE, con suelo** (disponibilidad que no baja de p) | ✔ si su entrada a −40/−25 tiene τ ≈ 1–2 s (no medida; la de 3,58 s es a −10 mV en ovocito) | ✔ si la meseta está ya en el suelo: Δ = ka·ln(1/p) constante | ✔ en principio (ka 5,5 y p ≈ 0,1 darían ≈ 13 mV; **eso sería calibrar p con la tardía gastada: prohibido**; p debe salir de una medida) | **Encaja en la forma.** La C actual NO tiene suelo: su subida crece sin límite con el voltaje (Δ crece, lo contrario de lo que pide el §1) |
| **C por USO** (cada disparo inactiva una fracción u; recuperación lenta) | ✘ inmediata | ✘ −ka·ln(∏(1−u)) ≈ ka·u·N, lineal en N | depende de u | Igual que la bomba, salvo que tenga suelo o se sature |
| **SK lento** (calcio en un compartimento lento, o activación lenta) | ✔ solo si el efecto SUBE lento (τ_on ≥ 1 s); con salto inmediato, ✘ | ✔ solo si se satura pronto (K ≲ 2–4 disparos de calcio) | posible | Encaja **solo** con subida lenta y saturación temprana; sin datos de cinética en LN (dSK) |

**Estructura mínima que propongo (⚪, para que el director la escriba como hipótesis):** dos adaptaciones con escalas separadas:
1. la rápida que ya está (A, τ 150 ms, por disparo), que da la frecuencia inicial;
2. una lenta **que suba con τ ≥ 1 s y cuyo efecto a 2 s sea casi el mismo con 3 disparos que con 30**: o dependiente del voltaje con suelo (sodio), o por disparo pero saturada tras pocos disparos y con subida lenta.

**H12 tal como está escrita (bomba con los datos de larva, margen ×0,5–×2) no cumple las condiciones 1–3.** Previsión registrada ahora: en el protocolo de Seki no moverá la tardía en −25 más de ≈ 1 Hz, y en la 3C solo pesará si el modelo dispara mucho (V1). No digo que no se pruebe (es el único mecanismo lento MEDIDO en mosca), sino que no se espere de ella la «ráfaga y casi silencio».

**Aviso importante de extrapolación.** La meseta de la 3C (−23,6 mV corregido) está ≈ 5 mV POR ENCIMA del punto más alto de Seki (−15 sin corregir = −28,8 corregido). Todo lo que se deduzca de Seki sobre la lenta se extrapola fuera de su rango al aplicarlo a la 3C. Y la Full en la 3C dispara poco en una meseta donde las NP2426 darían ≥ 7,5 Hz pasados 2 s: o la Full es menos excitable, o el sostenimiento en −45 por el sello la ha preinactivado (H8), o las dos cosas.

**Si entra una lenta, A hay que recalibrarla** (cadena ya escrita en §12.7): aun con τ ≥ 1 s, la lenta pone ≥ 15 % de su efecto dentro de la ventana inicial.

## 4. Qué predice cada mecanismo en la 3C (D8–D16), escrito antes de probar

Sentido del cambio respecto al modelo de hoy (A 2–3, mismas variantes), con el tamaño solo desde datos de entrada. «≈» = sin cambio apreciable.

| Diana | Bomba D (corriente lenta, por disparo) | Sodio lento por voltaje con suelo (umbral) | SK lento (conductancia, por disparo) |
|---|---|---|---|
| D8 (grupo de tres, 0,5–1 s) | ≈ o ↓ poco | ≈ si τ_on ≥ 1 s; ↓ si más rápida | ↓ poco |
| D9 (disparos tras 2 s) | ↓ (en proporción a los disparos previos) | ↓ | ↓ |
| D10 (total) | ↓ poco con pocos disparos; ↓ mucho con muchos (se autolimita) | ↓ | ↓ |
| D11 (máximo sin disparo) | **↓** (baja la media; el umbral no cambia) | **↑** (umbral más alto: caben subidas mayores sin disparo) | **↓** (baja la media y además reduce el ruido) |
| D12 (voltaje antes de los tardíos − meseta) | ≈ | **↑** (hace falta subir más para cruzar) | ≈ o ↓ |
| D15 (tras quitar la corriente; 0,8–1,8 s) | **por debajo de D1**: ≈ −γ_ef·N·e^(−t/τ) → con γ 0,035–0,16 mV, N = disparos del modelo, τ 7–20 s, × 0,72 (el sello reduce la R efectiva a 435/600): **−0,02 a −1,3 mV** si N ≤ 10; más si N es grande | **= D1** (un umbral no mueve el voltaje; el sodio se recupera en 0,23 s) | por debajo de D1, se recupera con su τ lenta (1–5 s); en −45 pesa ≈ 0,71 de lo que pesaría en la meseta (fuerza de empuje (−45,3 + 97,9)/(−23,6 + 97,9)) |
| D16 (intervalos) | tardíos cada vez más largos, bastante regulares | tardíos irregulares (los da el ruido) | tardíos regulares, de periodo ≈ τ lenta |
| Deriva de la meseta | negativa, a escalones con cada disparo | 0 | negativa |
| sd de la meseta por tramos | ≈ | ≈ | ↓ tras la ráfaga (derivación) |
| 40/50/60 pA | igual (ΔV fijo) | igual | igual |

**Las que mejor separan** son D11 + D12 (umbral frente a corriente: van en sentidos opuestos) y D15 (corriente lenta sí/no). Poder honrado: D15 tiene margen ±0,5 mV y la bomba con pocos disparos predice < 0,5 mV → **con pocos disparos D15 no puede distinguir la bomba de nada**; solo distingue si el modelo dispara ≳ 10 veces o la lenta es grande. Y como el equipo ya sabe hacia dónde falla D11, que un mecanismo de umbral «arregle» D11 vale menos (no es ciego; ver contabilidad §2.5).

## 5. Qué recomiendo (el director decide)

1. Escribir H12 como **dos variantes registradas ahora**: H12a bomba (datos de larva, margen ×0,5–×2, sin calibrar) y H12b sodio lento por voltaje con suelo **solo si el investigador encuentra p y la velocidad de entrada a −40/−25 medidas** (si no, H12b queda escrita y sin probar; calibrar p con la tardía de Seki está prohibido porque está gastada, y con la 3C se comería una de las ≈ 6 comprobaciones).
2. Diagnóstico barato que no gasta nada: con cada variante, la curva Δ(V) del §1 en la población de Seki (usa datos ya gastados, solo dice si la FORMA es plana o crece). Si crece con el voltaje, la variante no tiene la estructura correcta, salga lo que salga en la 3C.
3. Pedir al investigador cinética medida de (a) inactivación lenta del sodio a −40…−25 mV y su fracción que no se inactiva; (b) dSK/calcio lento en LN; (c) cualquier registro de escalón largo de LN de mosca para sellar como examen ciego de la adaptación lenta.
