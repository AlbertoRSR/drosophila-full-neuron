# Fase 2: por qué el soma no se repolariza tras el primer disparo (análisis dinámico)

*Matemático del Equipo Full, 22/11/2026. Encargo: PLAN §13.17. Sin mirar la 3C ni el examen. Solo cuentas ligeras en el servidor: equilibrios, jacobianos y fracciones de compuerta. No se ha simulado la neurona en el tiempo.*

**Guion:** `matematicas/fase2_bloqueo.py`, con las ecuaciones copiadas de `motor2/parametros-full2.json` (tabla b0672785) y de `full2.js`.

**Comprobación del guion contra el motor:**
- la corriente estacionaria I(V) de mi guion coincide con `f2lib.Ipara` (full2) hasta el 4.º decimal en 8 voltajes (caso O'Dowd, k_a 4,3, P 0, Wang, g_Na 16, g_Kdr 1);
- mi búsqueda del pasivo da la misma unión (1,5592 nS) y el mismo sello (2857 MΩ) que el banco.

**Siglas y símbolos:**
- **SIZ** = zona de disparo.
- **s** = inactivación lenta del sodio.
- **Ventana** = sodio que queda abierto en estado estacionario: g_Na·m∞³·h∞·s.
- **Hopf** = el equilibrio pierde la estabilidad y aparece una oscilación.
- **Pliegue o rodilla** = punto donde se juntan dos equilibrios y desaparecen.
- 🟢 cuenta exacta del modelo · 🟡 estimación · ⚪ supuesto.

---

## 0. En cinco líneas

1. **No hay biestabilidad: es peor.** Con la s congelada durante el escalón de Seki, el ÚNICO equilibrio del sistema rápido es uno ALTO y ESTABLE:
   - voltaje: Vs ≈ −20 mV, Vz ≈ −20 mV;
   - autovalores reales;
   - el más lento es el de las ramas, −0,017 /ms.

   El «disparo» es el salto a ese estado, y la «meseta» es ese estado. Lo crea la **ventana de Para** (m∞³ −25/4,3 × h∞ −40/6). A −20 mV deja abierto el 2,6 % de g_Na: ≈ 60 pA hacia dentro con g_Na 16 nS/pF. El potasio no la compensa. 🟢
2. **La meseta solo acaba cuando la s cae por debajo de s_crit ≈ 0,40:**
   - con el τ de entrada 1,5 s, a los ≈ 85 ms;
   - con 3,58 s, a los ≈ 200 ms;
   - con 10 s, a los ≈ 560 ms.

   Con P > 0, parte del sodio no se inactiva (ver §1.3). 🟢/🟡
3. **Quitar la meseta con la Ks de Gunay pide g_Kdr ≈ 30–40 nS/pF** (allí la meseta pasa por una Hopf). **La 3C admite como mucho g_Kdr = 11,25 nS/pF** (caso base). Factor ≈ 3.

   La razón está en las curvas:
   - la meseta (−20 mV) está solo 3,5 mV por encima del voltaje del escalón de la 3C (−23,55 mV);
   - la Ks (n∞⁴, k 19,9) está casi igual de abierta en los dos voltajes: 0,0185 frente a 0,0286;
   - cada nS/pF de Kdr en la SIZ gasta 3,26 pA de los 50 pA del escalón de la 3C. 🟢
4. **Repolarizar en ~2 ms pide además VELOCIDAD, y ni Ks ni Kf la tienen:**
   - τ ≈ 4 ms y potencia 4, partiendo de casi 0;
   - 1 ms después de llegar a 0 mV, solo está abierto el 0,4 % de la Kdr (el 1,3 % a los 2 ms);
   - para descargar los ≈ 16 pF de cuerpo + SIZ a −10…−25 mV/ms hacen falta ≈ 80–500 nS/pF;
   - eso es 7–45 veces el máximo que admite la 3C. 🟡

   **Conclusión: con estas cinéticas no existe ninguna g_Kdr que cumpla a la vez la anchura de Seki y D1/ΔV.** Es estructural, no un fallo de montaje.
5. **La ventana de la activación medida (O'Dowd 2C, lectura gruesa) NO es la culpable principal.**
   - A igual excitabilidad, TODAS las variantes conservan una meseta estable entre −29 y −14 mV: V½ −30 y −20, k_a 5, m de Gunay y h de Ping.
   - Todas piden g_Kdr de 35 a 100 nS/pF para quitarla, frente a un máximo de 6 a 13 nS/pF que admite la 3C.
   - Una ventana más pequeña obliga a subir g_Na para mantener el umbral, y la meseta vuelve.

   El fallo está en el lado de salida: no hay un K que esté «escondido» del soma en el escalón de la 3C y se abra deprisa en el disparo. El tallo de 51 MΩ hace que el soma vea todo lo que hay en la SIZ. Coincide con el ingeniero: Gunay 2015 aísla la SIZ con 1,3 nS y pone en ella una K muy grande. 🟢/🟡

---

## 1. Equilibrios de la SIZ acoplada a cuerpo y ramas

### 1.1 Montaje del cálculo

Las incógnitas son los voltajes del cuerpo (Vs), de la SIZ (Vz) y de las ramas (Vr).

Fuera del equilibrio se resuelven 13 variables: Vs, Vz, Vr, m, h, n, Shaker de la SIZ (a, b), Shab del cuerpo, Shaker del cuerpo (a, b) y Shal del cuerpo (a, b). La s (s1, s2) y el calcio de A se dejan **congelados**, porque son lentos: s1 tarda 68–161 ms y la A tiene τ 150 ms.

Los equilibrios salen de forma explícita a partir de Vz:
- Vr = (g_u·Vz + g_Lr·E_L)/(g_u + g_Lr);
- Vs = Vz + [I_ion,z(Vz) + g_u(Vz − Vr)]/G_tallo;
- I_electrodo = I_ion,s(Vs) + G_tallo(Vs − Vz).

La estabilidad se lee en los autovalores del jacobiano numérico del sistema completo de 13 variables.

### 1.2 Resultado en los puntos de la malla del banco

Combinación: O'Dowd, k_a 4,3, P 0, τ 1,5 s. La corriente es la del primer pulso de Seki con disparo (Ih + ΔI); s0 es la s del reposo a −63,8 mV; A con c = 1 (tras un disparo).

| s | g_Na | g_Kdr | I (pA) | s0 | Equilibrios con la s congelada en s0 |
|---|---|---|---|---|---|
| Wang | 16 | 1 | 22,4 | 0,97 | **solo uno, alto y estable: Vs −20,6** |
| Wang | 11,3 | 1 | 46,5 | 0,97 | solo uno, alto: Vs −19,1 |
| TEH1 | 22,6 | 1 | 30,3 | 0,67 | solo uno, alto: Vs −19,8 |
| DUM | 45,3 | 1 | 30,2 | 0,36 | solo uno, alto: Vs −19,9 |
| TEH1 | 32 | 10 | 6,7 | 0,67 | biestable: reposo −61,4 (estable), silla −49,1, alto −21,2 (estable) |
| DUM | 64 | 10 | 6,6 | 0,36 | biestable: −61,6 / −48,7 / −21,2 |
| TEH1 | 128 | 1 | 4,3 | 0,67 | biestable: −61,5 / −56,3 / −13,5 |

**Lectura:**
- **A la corriente del pulso con disparo, el reposo NO existe** (está más allá del pliegue). La célula salta al único estado que queda: la rama alta, entre −20 y −13 mV. Eso es exactamente la meseta de −15…−24 mV que vio el banco.
- **Con g_Na alta, a corrientes bajas hay biestabilidad de verdad:**
  - reposo y meseta conviven;
  - un disparo deja la célula en la meseta aunque la corriente baje después.
- **El equilibrio alto es un NODO estable (autovalores reales), no un foco.** Por eso no hay ni siquiera oscilaciones amortiguadas: el soma se queda «clavado».

### 1.3 Qué corriente crea la rama alta

Corrientes en estado estacionario en la SIZ, caso base (g_Na 16 nS/pF × 2,44 pF = 39 nS; g_Kdr 1 nS/pF):

| V (mV) | m∞³·h∞ (ventana) | n∞⁴ (Ks) | a∞⁴·b∞ (Shaker, k 11) |
|---|---|---|---|
| −45,3 | 0,0062 | 0,0007 | ≈ 0 |
| −23,55 | **0,0353** | 0,0185 | 0,0011 |
| −20 | 0,0262 | 0,0286 | 0,0028 |
| 0 | 0,0013 | 0,185 | 0,0117 |

- A −20 mV con s ≈ 0,97: ventana = 39 × 0,026 × 0,97 × 65 mV ≈ **64 pA hacia dentro**.
- Lo que sale, en conjunto: Kdr 2,44 × 0,029 × 65 ≈ 4,6 pA, más la fuga y la carga del cuerpo y de las ramas (≈ 1,7 nS × 40 mV ≈ 70 pA).

El equilibrio es casi un empate entre la ventana de Na y la carga pasiva más la corriente inyectada. **La Ks lenta no interviene; lo que manda es su curva poco empinada:** a −20 mV la Ks apenas está abierta.

**La s es lo único que puede sacar a la célula de la meseta:**
- la rama alta estable desaparece cuando la disponibilidad lenta baja de **s_crit ≈ 0,40** (Wang g16) o de ≈ 0,24 (TEH1 g22,6);
- con la entrada de dos componentes, 0,969·(0,81·e^(−t/τ1) + 0,19·e^(−t/τ2)) = 0,40 da:

| τ_entrada,lenta (s) | τ1 (ms) | Fin de la meseta |
|---|---|---|
| 1,5 | 68 | **≈ 84 ms** |
| 3,58 | 161 | ≈ 200 ms |
| 10 | 451 | ≈ 560 ms |

Encaja con lo observado («≥ 40 ms»). Con la sub-malla central (τ 3,58–10 s), la meseta dura 0,2–0,6 s: la célula da UN disparo largo y casi nada más.

**Con P > 0 (sub-malla central: P del modelo 0,041 o 0,10):** el suelo P no se inactiva. Si P·g_Na·m∞³ a −20 mV supera por sí solo la carga, la meseta no acaba nunca; ver §3.

---

## 2. Qué haría falta para repolarizar en ~2 ms

### 2.1 Condición estática: que no exista la rama alta

Barrido de g_Kdr con la misma corriente del pulso. La unión se rehace con la 3C cuando es posible.

| g_Kdr (nS/pF) | 3C (D1 y ΔV) | Rama alta (Wang g16) |
|---|---|---|
| 1 | posible (Rs 2,9 GΩ) | −20,6 estable |
| 3 | posible (Rs 3,5 GΩ) | −20,7 estable |
| 10 | posible (Rs 17 GΩ; el banco dice «imposible», ver §4) | −20,8 estable |
| **11,25** | **límite exacto de la 3C** | — |
| 20 | imposible | −24,8 estable |
| 40 | imposible | −27,5 inestable (oscila: Hopf entre 20 y 40) |
| 80 | imposible | −31,8 inestable (oscila) |
| 160 | imposible | ya no existe |

Con TEH1 (g_Na 22,6) y DUM (g_Na 45) sale lo mismo: límite de la 3C entre 10 y 20; Hopf entre 20 y 40.

**Por qué g_Kdr alta rompe D1/ΔV:**
- el escalón de 50 pA de la 3C lleva el cuerpo de −45,3 a −23,55 mV, y en ese tramo la Ks pasa de 0,0007 a 0,0185;
- cada nS/pF de Kdr en la SIZ añade **3,26 pA** a la corriente del escalón (con E_K −97,9);
- con 11–12 nS/pF la Kdr se come ≈ 37 de los 50 pA. Con el resto de canales y la fuga del cuerpo ya no queda nada para la unión con las ramas: la unión → 0 y el sello → ∞;
- **la R de cuerda de 613 MΩ «en reposo» no es el límite; el límite es la conductancia que tiene la célula A −23,55 mV.**

**Conflicto de fondo:**
- la meseta está a −20 mV y el escalón de la 3C a −23,55 mV;
- una corriente de K ESTACIONARIA que mate la meseta también está abierta en el escalón de la 3C. Con una activación de pendiente k ≈ 20 no hay forma de separarlas;
- **solo funcionaría un K que en estado estacionario esté cerrado a −23,55 y −20 mV y se abra deprisa durante el disparo.** Es decir: un K de umbral alto y activación empinada (V½ ≥ −10 y k ≲ 8), o un K transitorio.

### 2.2 Condición dinámica: velocidad

Carga que hay que descargar: cuerpo + SIZ ≈ 16 pF; el tallo de 51 MΩ con 13,5 pF da τ ≈ 0,7 ms, así que el cuerpo sigue a la SIZ con ≈ 1 ms de retraso.

Para una anchura de 2,12 ms en el soma, la SIZ tiene que bajar ≈ 30–50 mV en ≈ 1–2 ms. Corriente de salida necesaria ≈ 16 pF × (15–25 mV/ms) ≈ 250–400 pA, más la ventana (≈ 60 pA). Con una fuerza impulsora de ≈ 85 mV, hacen falta **≈ 3,5–5 nS abiertos 1–2 ms después del pico**.

Fracción abierta tras un salto desde −50 mV (primer orden; τ de Gunay):

| Pico (mV) | t (ms) | Ks n⁴ (∞; τ) | Shaker a⁴·b (τa) |
|---|---|---|---|
| −10 | 1 | 0,0025 (0,082; 4,0) | 0,0004 |
| −10 | 2 | 0,0073 | 0,0037 |
| 0 | 1 | 0,0039 (0,185; 4,0) | 0,0013 |
| 0 | 2 | 0,0133 | 0,0122 (3,9) |
| +10 | 1 | 0,0055 (0,332; 4,0) | 0,0036 |
| +10 | 2 | 0,0210 | 0,0297 (3,1) |

g_Kdr necesaria, con picos de 0 a +10 mV:
- a los 2 ms: ≈ 4 nS / 0,013–0,021 ≈ 190–300 nS ≈ **80–120 nS/pF**;
- a 1 ms: **≈ 300–500 nS/pF**.

Con el pico real de la SIZ (≈ −10 mV), aún más. **Son 7–45 veces el límite de la 3C (11,25).** 🟡 (cota de primer orden, sin simulación)

**Condición para un disparo de ~2 ms compatible con la 3C** (lo que debería cumplir un K que no esté en la tabla; no lo propongo como parche, es la condición matemática):
- τ_activación ≲ 1 ms a 0 mV;
- abierto ≪ 0,01 a −23,55 mV en estado estacionario: umbral alto y activación empinada, o inactivación;
- ≥ 4–5 nS abiertos en el pico.

La Ks y la Kf de Gunay (τ ≈ 3–4 ms, n⁴ y a⁴ desde casi 0) no cumplen la primera condición. La Ks tampoco cumple la segunda.

**Aviso de temperatura ⚪:** si las cinéticas de Gunay se hubieran medido o ajustado a una temperatura distinta de la de Seki, el factor Q10 cambiaría las τ. La tabla las da como «temperatura nula = ambiente», y no lo compruebo aquí.

---

## 3. ¿Es la ventana medida la culpable? Sensibilidad (solo cuentas)

**Método («a igual excitabilidad»):** para cada variante se elige la g_Na que pone el pliegue del I–V rápido (s congelada en s0) a la MISMA corriente que el caso base (Wang, g_Na 16, g_Kdr 1). Así se compara con el mismo umbral efectivo, sin calibrar nada.

Para cada variante se apunta:
- W, la ventana máxima de m∞³·h∞, y dónde está;
- si hay meseta estable a la corriente del pulso (+24 pA) y a qué voltaje;
- s_crit;
- la g_Kdr que quita la meseta;
- la g_Kdr máxima que admite la 3C.

Todas las variantes con s de Wang y τ 1,5 s; A con c = 1; corriente del pulso = rodilla + ≈ 11 pA (Ih + 24 pA, como el banco).

| Variante | W máx (en V) | m∞³h∞ a −20 | g_Na a igual rodilla (nS/pF) | Meseta estable (Vs) | s_crit | g_Kdr que quita la meseta | g_Kdr máx 3C |
|---|---|---|---|---|---|---|---|
| **base** (−25/4,3; h O'Dowd) | 0,040 (−27,5) | 0,026 | 16,0 | **−20,6** | 0,40 | 40 | **11,2** |
| k_a 5 | 0,043 (−29,5) | 0,025 | 6,8 | −27,7 | 0,72 | 100 | 12,5 |
| k_a 3,5 | 0,038 (−25,5) | 0,028 | ninguna da la misma rodilla | — | — | — | — |
| V½ −30 | 0,081 (−31,4) | 0,031 | 4,6 | −26,5 | 0,52 | 80 | 11,8 |
| V½ −20 | 0,019 (−23,2) | 0,017 | 56,3 | −15,0 | 0,32 | 35 | 11,2 |
| m de Gunay (g∞ −17/7) | 0,018 (−27,1) | 0,014 | 81,9 | −14,4 | 0,18 | 60 | **6,0** |
| h de Ping (−48,3/6,1) | 0,012 (−28,3) | 0,007 | 23,0 | −29,2 | **0,84** | 80 | 12,9 |
| P del modelo 0,041 / 0,101 | igual que la base | igual | ninguna da la misma rodilla (el suelo P quita el pliegue: no hay umbral nítido) | — | — | — | — |

**Lectura:**
1. **Ninguna variante de las curvas medidas quita la meseta.** Achicar la ventana (V½ −20, m de Gunay, h de Ping) obliga a subir g_Na para conservar el mismo umbral, y la meseta sigue ahí:
   - más arriba (−15 mV) con V½ −20 y con la m de Gunay;
   - más abajo y más duradera con h de Ping (s_crit 0,84: casi no hace falta inactivación lenta para sostenerla).
   La ventana influye en DÓNDE está la meseta, no en SI existe.
2. **La g_Kdr que haría falta es siempre 3–17 veces la que admite la 3C.** Con la m de Gunay es peor: el límite de la 3C baja a 6, porque con g_Na alta el sodio ya sostiene más del reposo.
3. **Con P > 0 desaparece el pliegue** a esta corriente (la persistente hace el I–V suave). Es coherente con la exploración del banco (§13.16: con P «lin» no hay umbral de Seki).
4. **Causa de fondo (dos ingredientes, ambos de estructura):**
   - (a) la carga pasiva total es pequeñísima: ≈ 1,7 nS, que es la R de 613 MΩ. Unos pocos pA de ventana (cualquier ventana, con la g_Na que da el umbral) bastan para sostener un estado despolarizado;
   - (b) el tallo de 51 MΩ (19,6 nS, 10 veces la conductancia de toda la célula) hace que el soma vea cualquier K de la SIZ, y la 3C (escalón a −23,55 mV) lo prohíbe.

   Para repolarizar, la célula real necesita un K que el soma no vea en estado estacionario. Puede ser un K transitorio o de umbral alto y rápido, o una SIZ más aislada: Gunay 2015 usa 1,3 nS soma–SIZ, Ks ≈ 700 nS y Kf ≈ 200 nS (dato del ingeniero, `ingenieria/diag_fase2_iv.log`). Que el soma de la 3C se quede en −23,55 mientras la célula dispara encima apunta en la misma dirección ⚪ (interpretación; no uso la 3C para nada más).

Coste: 7 min de CPU en el servidor, sin simular la neurona (`fase2_bloqueo.py` + guion de sensibilidad).

---

## 4. Aviso de montaje (para el ingeniero y el banco)

**`pasivoBanco` (banco/f2/f2lib.js) y `rPasivaPara` declaran «imposibles» combinaciones que SÍ tienen solución.**

Ejemplo comprobado con el propio full2 (`Ipara`):
- combinación: O'Dowd, k_a 4,3, P 0, τ 1,5 s, Wang, g_Na 16, g_Kdr 10;
- con unión 0,5536 nS y Rs 17,1 GΩ salen D1 −45,30 y ΔV 21,75 exactos;
- aun así, `rPasivaPara` falla («con unión 0,0001 nS la célula no necesita fuga») y la malla lo marca IMPOSIBLE.

**Causa:** la rejilla de `pasivoBanco` va de 0,25 en 0,25 décadas y exige dos puntos seguidos válidos. Cuando el sello tiende a ∞, la ventana de uniones válidas es más estrecha que eso.

**Efecto en el diagnóstico:**
- el límite real de g_Kdr es 11,25 nS/pF, no < 10;
- no cambia la conclusión: la meseta sigue con 11,25;
- sí cambia la frontera de «imposible» de la malla.

No he tocado nada.

---

## 5. Qué significa para la decisión (§13.17)

- **No es error de montaje.** Es la ESTRUCTURA de las curvas de la tabla.
  - **Para:** la activación −25/4,3 y la inactivación −40/6 están a solo 15 mV, así que la ventana es grande justo en −30…−20 mV.
  - **Potasios:** la Ks de Gunay es lenta y poco empinada; la Kf también es lenta.
  - **Pasivo:** la célula conduce muy poco (≈ 1,7 nS), así que unos pocos pA de ventana bastan para sostener la meseta.
- **Con estas piezas, la malla g_Na × g_Kdr no puede dar la anchura de Seki** en ningún punto compatible con D1/ΔV: la anchura queda por encima de 5 ms, o en meseta. Si no se cambia la estructura, el resultado esperable es **§4(a) «no calibrable»**. Correr el resto de la malla no lo va a cambiar; solo moverá la frontera del §4.
- **Una revisión v2 por razón independiente de la 3C es defendible**, porque el motivo es Seki (anchura 2,12 ms) y álgebra de las curvas, no la 3C.
  - Las salidas matemáticas son: (i) un K de la SIZ rápido (τ ≲ 1 ms) y cerrado en estado estacionario a −23,55 mV (umbral alto y empinado, o transitorio) (§2.2); y/o (ii) una SIZ eléctricamente más aislada del soma, con un tallo mayor que 51 MΩ, como en Gunay (eso es del ingeniero: geometría).
  - Cambiar las curvas de Para NO basta (§3).
  - Qué canal medido cumple eso lo tienen que decir el biólogo y el investigador; yo no elijo valores (independencia, PLAN §13.5).
  - Cualquiera de las dos cambia piezas de la clase M o F: hay que declararlo y apuntar sus gdl.
