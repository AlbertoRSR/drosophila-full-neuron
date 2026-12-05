# Plan de la familia B (Fase 0.7): la Full reducida, razonada desde la dinámica — modelador B, 04/12/2026 · **v2**

*v2 (04/12, tras `informes/3b/revision-plan-B.md` —OK con correcciones—, `informes/3b/firma-biologo-B.md`, M3B-05 y M3B-06): entradas regeneradas
(τ lenta de la 3C 58,7 ms), «meseta callada» quitada (era R4, de comprobación), sensibilidad del sodio sobre las 9 combinaciones de Wang con
fracción persistente, márgenes del biólogo, J3-S y J4 del examen, números de registro aparte (REPARTO §4). **Cambia una conclusión de v1 (§2.3):
la «clase 3 obligada» salía de la meseta callada y se retira.***

*Sin simular: 0 corridas×semilla. Cuentas: `nice -n 10 ~/jarvis-hud/fly/atlas/venv/bin/python modelos/full-B/f0/cuentas_f0.py` →
`modelos/full-B/f0/salida/cuentas_f0.json` (manifiesto dentro: huellas del guion y de cada entrada, máquina, fecha). Solo datos de AJUSTE:
J1, J2, J3-S/J3-3C, J4 (`banco/m3b/examen/reales_ajuste.json`), J5, geometría (`datos/3b/ajuste/geometria_full.json`).*

**Siglas.** EIF = integra-y-dispara exponencial (el voltaje sube solo, de forma exponencial, al acercarse al umbral, como hace el sodio).
SIZ = zona donde nace el disparo. τ = constante de tiempo. R = resistencia de entrada. LJP = potencial de unión. Na = sodio. h, s = fracción
del sodio no inactivado (rápida, lenta); p = fracción persistente (que no se inactiva). BIC = criterio de información bayesiano. Rm·Cm =
constante de tiempo de la membrana. «Clase 1/2/3» de excitabilidad: 1 = la frecuencia sale de 0 y crece poco a poco (silla-nodo); 2 = empieza
de golpe a una frecuencia finita (Hopf); 3 = solo dispara ante subidas rápidas, nunca con una despolarización mantenida.

---

## 0. En seis líneas

1. **La carga pasiva tiene la misma forma en las dos preparaciones** y no la da un compartimento: un 78–81 % sube en pocos ms y el resto con τ ≈ 59–66 ms (J1 y J2). Es la firma de un **soma pequeño colgado de un árbol grande**; el cociente de áreas de FlyWire lo confirma (P1, **cumple**: §2.1).
2. Con membrana uniforme, la corriente que entra por el soma **llega al árbol solo al ≈ 16–21 %**, y el voltaje del árbol **llega al soma al ≈ 96 %** (§2.1). Es lo que necesita H2, sacado de datos pasivos.
3. **Una curva de umbral (= sodio disponible) con J3-3C sola no decide nada en un compartimento** (§2.3): según la variante de Para, la fracción persistente y ΔT, el umbral en reposo queda de 2 a 28 mV por encima. Lo único robusto: la inactivación lenta en equilibrio **sin** fracción persistente rompe el reposo estable (24 de 27 combinaciones). La variante cuenta (M3B-06).
4. **Diagnóstico** (B1): EIF de un compartimento con umbral = sodio disponible y salto por disparo; ¿una sola curva da J2, J3-S, J3-3C, J4 y J6? **Candidato** (B2): soma pasivo + árbol con la zona de disparo y el mismo umbral.
5. **Números de la neurona:** B1 5, B2 6 (τm, Gc/Gd, EL, VT, δ y el desplazamiento de la variante de Para). Los del registro (sellos, corriente de la 3C, R_e, LJP, ruido, escala del olor) van aparte (M3B-05) y los calibra el guion del banco.
6. **Me tumbaría:** que la carga rápida sea del electrodo (filtro o pipeta), que el sodio de J5 con su margen no dé reposo estable ni en el árbol, más de 8 números, o un interruptor.

---

## 1. Qué hacen los datos, como sistema dinámico (solo ajuste)

| Pregunta | Lo que dicen los datos | Dato |
|---|---|---|
| ¿Punto fijo estable en reposo? | **Sí.** La 3C está en −45,3 mV con ruido de DE 1,1 mV durante 2 s, sin deriva, y vuelve al mismo voltaje tras el escalón (−45,36 mV entre 0,5 y 2 s después). Nudo estable con ruido sináptico in vivo. | J2-V0; `bm3C_pasivo.json` 🟡 |
| ¿Punto fijo estable con el soma despolarizado? | Hay una meseta del soma en −23,4 / −24,2 mV (primera / segunda mitad) durante ≈ 6 s, sin carrera hacia arriba ni hacia abajo; baja ≈ 0,85 mV entre mitades (adaptación lenta débil). El soma llega a **−17 mV sin disparar en ese instante** (J3-3C). **Cuántos disparos da en la meseta es R4 (comprobación): no lo uso.** | J2-meseta, J3-3C 🟡 |
| ¿Biestabilidad? | **No se ve:** tras ≈ 6 s arriba, la célula vuelve al mismo reposo (sin meseta propia ni histéresis). La joroba (+8 mV a 0,4–0,6 s) y el hundimiento (−3 mV a 1,4–2 s) tras el escalón, con ruido de DE 1,85 mV y n = 1, no los interpreto. | `serie_50ms_sin_disparos` 🟡 |
| ¿Ráfagas propias? | **No se sabe** con lo que puedo mirar. | — |
| ¿Umbral que se mueve? | **Sí, con cada disparo:** J4 = +1,04 mV/disparo (IC 0,76–1,30; ABAF-N5, regla del examen). Con el voltaje previo, no lo sé con ajuste (S-umbral-previo es comprobación, y solo informa). | J4 🟢 |
| ¿Dónde está el umbral visto desde el soma? | Salman: el primer disparo grande nace 28–37 mV por encima del voltaje previo (4 células; J3-S −12,2 mV, DE 4,9, en la escala del archivo). La 3C: a 29 mV por encima de su reposo todavía no dispara (J3-3C). Las dos distancias **no dependen del LJP** (umbral y voltaje previo se mueven igual). | J3-S, J3-3C |
| ¿Qué bifurcación? | En el soma, ninguna demostrada entre −46 y −17 mV con datos de ajuste. El disparo con olor (J6, pico de 83 Hz de Δ tasa) exige que **algún sitio** de la célula cruce una bifurcación con frecuencia alta: el modelo decide **dónde**. | J6 |

## 2. Cuentas antes de simular

### 2.1 Dos compartimentos pasivos, con membrana uniforme

Soma (Cs, Gs) unido por Gc a un árbol (Cd, Gd), con Gs/Cs = Gd/Cd = 1/τm (supuesto nulo, tomado antes de ajustar; el revisor acepta que no
cuenta). De (τ1, τ2, fracción rápida w) salen dos cocientes **independientes de la escala de corriente**:
ρ = Cs/Cd = (τ1/τ2)·(1 − w)/w ; γ = Gc/Gd = (τ2/τ1 − 1)·ρ/(1 + ρ) ; transferencia soma→árbol = γ/(1 + γ) ; árbol→soma = γ/(γ + ρ).

| | w | τ lenta (ms) | ρ = Cs/Cd | soma→árbol | árbol→soma |
|---|---|---|---|---|---|
| Salman, 16 células (mediana; p25–p75) | 0,81 (0,63–0,96) | 66 (J1) | 0,012 (0,0006–0,042) | **0,16** (0,04–0,35) | **0,96** (0,93–0,99) |
| 3C (τ1 = 2 ms; con la cota τ1 ≤ 13 ms de la pluma) | **0,78** | **58,7 ± 12,3** | 0,0094 (≤ 0,061) | **0,21** (0,17) | **0,97** (0,77) |
| **Geometría de FlyWire, 4 Full (P1)** | — | — | **0,0050–0,0069** (área); 0,009–0,014 (con el radio mediano) | — | — |

- **P1 cumple:** la predicción escrita en v1 era ρ_geo entre 0,004 y 0,04; sale 0,005–0,014 (`cuentas_f0.json` → `P1_geometria`; el revisor lo recalculó igual). La parte rápida de la carga tiene el tamaño que tendría el soma.
- **Un compartimento no puede dar w ≈ 0,8** (da 0 o 1): la segunda variable se gana su sitio con datos pasivos, antes de mirar ningún disparo.
- **Lo que no se puede descartar (biólogo, revisor):** que parte de τ1 de Salman sea el filtro o la capacidad de la pipeta, o el puente sin equilibrar (5 kHz: τ1 = 1,7 ms son ≈ 8 muestras). El salto de la primera muestra es solo el 3,3 % (J1-extra), lo que deja R_e pequeña, pero no descarta un filtro de ms. En la 3C, w sale igual con otro laboratorio y otro equipo. Va en «qué me tumbaría» (§6) y en `datos-que-faltan.md` n.º 1.
- **El examen juzga J1 como τ de una exponencial** (media geométrica 6,75 ms, REPARTO §3.1) y calibra R_e (0–30 MΩ, la mínima con |z(J1-tau)| ≤ 2). B2 da la parte rápida por sí mismo, así que espero R_e ≈ 0; para fijar τm y γ uso además τ1, τ2 y w de `salman_ajuste.json` (son de ajuste).
- **Rm·Cm de 59–66 ms (condiciones Q4 del biólogo):** (1) es 2–4 veces el de las PN de la mosca (17–31 ms, Gouwens y Wilson 2009, Tabla 1) y no hay medida en LN; (2) control de quitar y poner: parte de la componente lenta como **activa** (recuperación de la inactivación lenta del sodio) o membrana no uniforme; (3) sensibilidad con Rm·Cm ≤ 60 ms.
- Con Cm = 1 µF/cm² y el área de FlyWire, C total ≈ 630–770 pF (margen del biólogo: Cm 0,8–2,6 µF/cm²).

### 2.2 Qué ve la zona de disparo, según dónde esté

| Si la zona de disparo está… | En la 3C, a −17 mV del soma (J3-3C) | En Salman, al primer disparo (J3-S, 4 células) |
|---|---|---|
| en el soma (B1, B2-s) | 29,3 mV sobre el reposo, sin disparar | 27,6–37,4 mV sobre el voltaje previo |
| en el árbol (B2-d) | ≈ 6,1 mV sobre el reposo (cota inferior del umbral) | 11,7–19,7 mV (transferencia de cada célula 0,31–0,63) |

Cuenta preliminar (`B2d_distancia_umbral_arbol`; ⚪ tosca: voltaje previo = mediana de la célula, sin R_e). **No decide nada; es material de D2:**
las cuatro células ordenan su distancia en el soma al revés que su transferencia (A-N5 0,63 → 27,6 mV; S-N2 0,62 → 32,0; A-N7 0,36 → 33,5; A-N8 0,31
→ 37,4), que es lo que predice B2-d; pero la distancia en el soma varía menos (×1,36) de lo que pediría B2-d puro (×2): un punto intermedio
(algo de sodio en el soma o umbrales distintos en el árbol) no queda descartado. n = 4.

### 2.3 ¿Una sola curva de umbral? Cuenta estática con J5 (v2)

Umbral = sodio disponible (Platkiewicz y Brette 2010, PLoS Comput Biol 6:e1000850; teoría, no está en la biblioteca, ⚪):
θ∞(V) = VT − ΔT·ln(p + (1 − p)·h∞(V)·s∞(V)). La célula, sin ruido y en equilibrio, dispara de forma tónica donde θ∞(V) < V.

- **Condición de ajuste que uso:** J3-3C, es decir, θ∞(−17) ≥ −17 mV (sin disparo en equilibrio con el soma en −17 mV). De ahí sale el VT mínimo.
- **Condición de la cuenta (no es ajuste ni comprobación; revisor §3.1):** que J2-V0 sea un punto fijo estable (θ∞ > V + 1 mV en −45,3 mV).
- **No uso R1, R4 ni A1** (si la célula calla en reposo, cuántos disparos da en la meseta, si calla en la red).
- Rejilla: las 9 combinaciones de la Tabla 1 de Wang 2013 y la inactivación rápida de O'Dowd 1988; con y sin inactivación lenta; p = 0, 0,10 y 0,14 (Wang 2013, Fig. 2A/3B, `J5_canales.json` → `Fig3B_suelo`); ΔT = 3, la pendiente de cada combinación y 7,5 mV.

| Grupo | Combinaciones | Reposo estable | Distancia umbral − reposo (mV) |
|---|---|---|---|
| Solo rápida, p = 0 | 27 | 16 | −12 a +16 |
| Solo rápida, p = 0,10 / 0,14 | 54 / 27 | todas | +12 a +26 |
| Rápida + lenta en equilibrio, p = 0 | 27 | **3** | −62 a +1,5 |
| Rápida + lenta, p = 0,10 / 0,14 | 54 / 27 | todas | +16 a +28 |

**Lectura (v2):**
- **Retiro la conclusión de v1** («un compartimento obliga a clase 3»). Salía de exigir la meseta callada (θ∞(−23,6) ≥ −17), que es R4. Con solo J3-3C, en todas las combinaciones hay disparo tónico justo por encima de −17 mV (por construcción del VT mínimo); por debajo, depende de la combinación.
- **Robusto:** con la inactivación lenta en equilibrio y **sin** fracción persistente, el reposo deja de ser estable en 24 de 27 combinaciones. O hay fracción persistente (la que da Wang, ≈ 10 %), o la inactivación lenta no está en equilibrio (su τ es de segundos: Tabla S1, 3,6 s a −10 mV; a −45 mV no hay medida, es interpolación ⚪).
- **Depende de la variante:** la distancia del umbral al reposo va de 2 a 28 mV. **Por M3B-06 la variante cuenta** (§4).
- **Para la familia B, lo que separa a B1 de B2 con ajuste es la carga pasiva (w), no el umbral.** J3-S y J3-3C caben en las dos (§2.2).

### 2.4 J4 → δ (fracción de sodio que inactiva cada disparo)

Con ΔT 3–7,5 mV: en B1, δ = 1 − e^(−J4/ΔT) = 0,13–0,29; en B2-d, el salto en el árbol es J4 × transferencia (ABAF-N5: 0,63) = 0,65 mV y δ = 0,08–0,19 (`J4_a_delta`). Los dos entran en el margen físico (0 < δ < 1). Lo fija el ajuste, con perfil frente a τh.

## 3. Ecuaciones

**B1 · diagnóstico (un compartimento):**
C·dV/dt = −gL(V − EL) + gL·ΔT·e^((V − θ)/ΔT) + I_ent ;  θ = VT − ΔT·ln(p + (1 − p)·h·s) ;  τh(V)·dh/dt = h∞(V) − h ;  τs(V)·ds/dt = s∞(V) − s ;
disparo cuando V ≥ 0 mV: V ← Vr, refractario tref, h ← (1 − δ)·h.

**B2 · candidato (soma pasivo + árbol con la zona de disparo, B2-d):**
Cs·dVs/dt = −Gs(Vs − EL) + Gc(Vd − Vs) + Iel + gSello(ESello − Vs) ;
Cd·dVd/dt = −Gd(Vd − EL) + Gc(Vs − Vd) + Gd·ΔT·e^((Vd − θ)/ΔT) + I_sin + I_ruido ;  θ, h, s y el disparo como en B1, con Vd. **I_gap = 0** (sin dato en la Full; firma del biólogo).
Variante B2-s: el término exponencial en el soma y el árbol pasivo. Se elige con ajuste (D2) y **cuenta como elección**.

| Término | Qué es en la célula | Dato y margen | Marca de uso |
|---|---|---|---|
| Cs, Cd | capacidad del soma y del árbol (área × Cm) | áreas de FlyWire (`geometria_full.json`); **Cm 0,8–2,6 µF/cm²** (Gouwens y Wilson 2009, Tabla 1) | ⚪ de origen 🟢 |
| Gs, Gd (= C/τm) | fuga de la membrana, igual por unidad de área | τ lenta (J1, J2); condiciones Q4 (§2.1) | ⚪ calibrado |
| Gc | conductancia axial de la neurita soma–árbol | w (J1, J2); comprobación con radio y longitud de la neurita | ⚪ calibrado |
| EL | reposo de la membrana | J2-V0 (−45,3 mV, LJP corregido). **Degeneración con gSello** (biólogo): se fijan juntos; el guion del examen toma la gSello mínima y yo supongo sin corriente de sostén en la 3C (no se declara, `preparaciones.md` §1.1). Si el guion da Ibias ≠ 0, se declara | ⚪ de origen 🟡 |
| gSello, ESello, R_e, LJP, I_escalon, ruido, olor_Hz | condiciones de cada registro | `registro.json`, calibrados por `banco/m3b/examen/calibrar_registro.js` (M3B-05; ESello = 0) | registro, aparte del tope |
| ΔT·e^(…) | subida del sodio (activación de Para) | 5,5 mV (Wang 2013, DmNav9-1); **margen 3–7,5 mV** (Tabla 1) | ⚪ de origen 🟢 |
| θ = VT − ΔT·ln(p + (1 − p)·h·s) | umbral = sodio disponible | VT por J3-S y J3-3C | ⚪ calibrado |
| h∞, τh | inactivación rápida | O'Dowd 1988 (−40 / 6,05; recuperación 4,6 ms a −70 mV); entrada de Wang Fig. 5B (7,75 ms a −45 mV, DmNav9-1); **τ ×/÷1,4** en la sensibilidad (temperatura, Q2) | ⚪ de origen 🟢 |
| s∞, τs | inactivación lenta | Wang 2013: Tabla 1 (−44,5 / 5,6), Tabla S1 (entrada 3,6 s a −10 mV) y Tabla 2 (recuperación 0,23 s / 5,1 s a −120 mV), **en segundos** (decisión de unidades del biólogo). A −45 mV no hay medida: **interpolación ⚪**, con sensibilidad (pesos de la Tabla 2 fuera de −120 mV, supuesto) | ⚪ de origen 🟢 |
| p | fracción persistente del sodio | 10 % (Wang 2013, Fig. 2A, leyenda), **margen 0–14 %** (Fig. 3B) | ⚪ de origen 🟢 |
| desplazamiento de la variante de Para (Δ_Na) | qué variante y subunidad lleva la Full | **M3B-06, forma (b):** un desplazamiento único de todas las curvas del sodio, libre, con margen = rango de la Tabla 1 (−12 a +6 mV respecto a O'Dowd). Si el perfil sale plano, se fija a 0 y se pasa la sensibilidad sobre las 9 combinaciones (forma a): si el resultado depende, sigue contando | ⚪ calibrado |
| δ | sodio inactivado por cada disparo | J4 (§2.4) | ⚪ calibrado |
| Vr, tref | caricatura de la repolarización (Kdr) | Vr = EL, tref = 2 ms; margen de tref 1,9–2,1 ms (semianchura de LN, Seki 2010, Tabla 1, «⚪ de origen 🟢»), con sensibilidad | ⚪ supuesto |
| E_Na | — | **no aparece:** el EIF no dibuja el pico del disparo (la altura que se ve en el soma solo informa, R6). El margen de +55 a +113 mV no aplica | — |
| I_sin, I_ruido en el árbol | sinapsis en las ramas (F2, F3 de `mecanismos.md`) | contrato | — |

## 4. Números libres y cómo se fija cada uno

**De la neurona (tope de MISION §2.6):**

| # | Número | Con qué dato (solo ajuste) | Identificabilidad (perfil) |
|---|---|---|---|
| 1 | τm (→ Gs, Gd) | τ lenta de J1 (16 células) y J2 | buena |
| 2 | γ = Gc/Gd (solo B2) | w de J1 y J2 | buena con ρ de la geometría (P1) |
| 3 | EL | J2-V0 (junto con la gSello mínima del guion) | directa |
| 4 | VT | J3-S y J3-3C | correlacionado con γ y con Δ_Na: perfil obligatorio |
| 5 | δ | J4 | se cruza con τh: si el perfil es plano, se fija con el margen de τh |
| 6 | Δ_Na (variante de Para, M3B-06) | J3-S (voltaje previo de Salman) frente a J3-3C (reposo de la 3C): el umbral depende del voltaje previo | probablemente débil; regla de la tabla §3 |

- **B1: 5. B2: 6.** Objetivo ≤ 5: el sexto (γ) tiene que bajar Σz² de ajuste en > 2,5 (BIC). Lo hace de sobra: un compartimento no da w = 0,8 en ninguna de las 16 células ni en la 3C.
- **Elecciones discretas:** B2-d frente a B2-s, elegida con ajuste (D2), **+1**. La membrana uniforme **no cuenta** (supuesto nulo, revisor).
- **Pueden pasar a libres si la sensibilidad lo pide** (MISION §2.6): p (0–14 %), τh y τs (×/÷1,4), ΔT (3–7,5), Cm (0,8–2,6), tref. Si alguno pasa a libre y el total supera 8, el modelo no se admite.
- **Del registro (M3B-05; aparte del tope, pero en el AIC/BIC):** gSello de la 3C, I_escalon, ruido de la 3C, gSello de Salman, LJP, R_e y olor_Hz (J6). Los calibra `calibrar_registro.js`, no yo. Si calibro alguno a mano, cuenta como número de la neurona.
- **Declaro los «sensibles»** de `registro.json` tras el análisis de sensibilidad con datos de ajuste (bloque R); sospecho VT y γ.

## 5. Pruebas de la Fase 2, en orden (lo barato antes; predicción escrita en la pizarra antes de cada una)

| # | Prueba | Coste | Predicción | Qué la tumbaría |
|---|---|---|---|---|
| P1 | Áreas de FlyWire → ρ_geo | 0 | 0,004–0,04 | **Hecha: 0,005–0,014, cumple** |
| P3 | Ajuste pasivo de B2 a J1 (célula a célula, σ entre células) y J2, con el registro del guion del examen | ligero | τm ≈ 55–70 ms; γ ≈ 0,2 | que no haya un solo (τm, γ) con |z| ≤ 2 en J2 y en J1-tau |
| D1 | **Diagnóstico B1:** VT, δ, Δ_Na con J3-S, J3-3C y J4; escala del olor con J6. ¿Una sola curva da todo eso con |z| ≤ 2? | ligero + ≤ 9 corridas×semilla en la red | sí en J3/J4/J6 (§2.2–2.3: caben), **no en J2** (w); Σz² de ajuste de B1 − B2 > 2,5 | que B1 dé w con |z| ≤ 2 → B1 es el mínimo y el candidato |
| D2 | B2-d frente a B2-s con los mismos datos de ajuste (Σz² + BIC; 3 semillas emparejadas) | ligero | gana B2-d por el orden de J3-S con la transferencia (§2.2) | que gane B2-s, o que ninguna explique la variación célula a célula de J3-S (se diría con la frase acotada) |
| P4 | Plano de fases y bifurcaciones de B2 (árbol con el soma como carga): tipo de excitabilidad, Hopf o silla-nodo, banda tónica | 0 (cuenta) | clase 1 en el árbol | clase 2 o 3 en el árbol → todo o nada |
| P5 | Quitar y poner: s (inactivación lenta), δ, p, y la componente lenta activa (Q4) | ≤ 12 | sin s, el pico con olor no baja con el tiempo (A3 solo informa) | — |
| P6 | Red (X4 con olor 10⁻², J6): escala de entrada, contrato, coste, numéricas | ≤ 25 | escala dentro de ×[0,5; 2] del valor de partida | escala fuera de ×[0,3; 3] |
| S | Sensibilidad de los fijados (márgenes de §3) con datos de ajuste | ligero | VT y γ los más sensibles | — |

**Presupuesto:** ≤ 60 corridas×semilla de la cola (D1 ≤ 9, P5 ≤ 12, P6 ≤ 25, reserva 14); el resto, cuentas ligeras en servercasa con `nice` (≤ 8 procesos), con su manifiesto. Semillas `_elegir_`; nunca 121–140. Antes de cualquier corrida de B, el registro calibrado con `calibrar_registro.js` y apuntado en el manifiesto (REPARTO §4).

**Entrega:** `modelos/full-B/` (`modelo.js`, `parametros.json`, `registro.json`, `LEEME.md`) e `informes/3b/familia-B.md`.

## 6. Qué me tumbaría (resumen)

1. **El electrodo:** si τ1 de Salman fuera el filtro o la pipeta (datos-que-faltan n.º 1 y 10), el argumento de §2.1 se queda con la 3C (n = 1, τ1 sin resolver) y la geometría.
2. **El sodio:** si J5 con su margen no da reposo estable ni en el árbol con la J3 de ajuste. Frase: «no puede salir con un umbral por disponibilidad del sodio (condiciones: Tabla 1 de Wang y O'Dowd con sus márgenes, p 0–14 %, membrana uniforme, dos compartimentos)».
3. **Los números:** más de 8 en la neurona, o un perfil plano que obligue a fijar algo de lo que depende el resultado.
4. **La robustez** (bloque R) o una ráfaga fija (A2-grad): se ven en el torneo.
5. Si D1 sale «sí, también en J2», no me tumba: el mínimo es B1 y es el candidato.

## 7. Cifras S y de comprobación que he visto por accidente (M3B-04)

No he leído `datos/3b/comprobacion/` ni el historial de git. Vi, sin buscarlo:
- que 4 de 16 células de Salman disparan (regla antigua) y sus J3-S antiguos (−9,1; −20,1; −9,0; −3,8 → −9,9 mV) (`DIARIO.md` 00:37, `DATOS.md`, nota de pizarra del revisor 02:55);
- recuentos de disparos grandes (ABAF-N5 272/271, 5HT-N2 79/75, ABAF-N8 33/18) y qué células tienen disparos pequeños o grandes (`DATOS.md` §1);
- que no hay rebote en Salman, que F–I sube con R y el signo del umbral frente al voltaje previo (`pruebas-baratas.md` §1–3);
- **sí abrí el detalle de J4 en `datos/3b/ajuste/salman_ajuste.json` antes del commit 4ebdd8c** (03:01): imprimí los primeros barridos de `J4_subida_umbral_por_disparo.detalle` (ABAF-N5, archivos 23n09017 y 23n09018: corriente de cada barrido y sus umbrales, es decir, disparos por barrido de 200 a 350 pA). Es parte de la F–I de ABAF-N5, que el examen ya saca del valor real de S-pend (REPARTO §3.3). No abrí el historial de `datos/3b/ajuste/` ni versiones viejas de `DATOS.md`;
- en la 3C, que el último disparo cae en el flanco final (nota de `serie_fina_fin_escalon`) y R1 = 0, R4 = 8 (MISION §2.3, públicos);
- S6F ≈ 0–0,05 (`mecanismos.md` F5; A3, solo informa) y que la Full se despolariza más con más olor (F6, cualitativo).

**Ninguna se usa para elegir piezas ni números.** La estructura de B sale de J1, J2, J5 y la geometría (§2) y de lo que MISION §3 prescribe para la familia B.
La «meseta callada» de v1 rozaba R4 y se ha quitado (§2.3). El aviso honrado de v1 sigue: al leer `DATOS.md` noté que las células de disparos grandes
tienen w más bajo. Ahora la misma relación aparece en la cuenta de §2.2 con J3-S (ajuste); no cuenta como predicción.

## Fuentes
Barth-Maron A. et al. 2023, Curr Biol 33:5109 (Fig. 3C; S6E) · Gouwens N.W., Wilson R.I. 2009, J Neurosci 29:6239 (Tabla 1) · O'Dowd D.K., Aldrich R.W. 1988, J Neurosci 8:3633 (Tabla 1, Fig. 5B) · Seki Y. et al. 2010, J Neurophysiol 104:1007 (Tabla 1) · Wang L. et al. 2013, PLoS One 8:e67551 (Tablas 1, 2 y S1; Fig. 2A, 3B, 5B) · Platkiewicz J., Brette R. 2010, PLoS Comput Biol 6:e1000850 (teoría; no está en la biblioteca) · `datos/3b/ajuste/` (salman_ajuste, bm3C_pasivo, J5_canales, geometria_full) · `banco/m3b/examen/reales_ajuste.json`, `REPARTO.md` · `informes/3b/firma-biologo-B.md`, `revision-plan-B.md`, `pliegues.md`, `mecanismos.md`.
