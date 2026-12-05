# Familia A: la Full biofísica rehecha desde la biología — qué se probó y qué salió (Fase 2)

*Modelador A, 04/12/2026. Plan: `informes/3b/plan-A.md` (v2, OK revisor). Candidato: `modelos/full-A/`. Firmas del biólogo: `informes/3b/firma-biologo-A.md` y `firma-biologo-A-f2.md`. Solo datos de AJUSTE (J1–J6; Salman marcado «tipo no verificado», M3B-13). Ningún dato de comprobación abierto ni corrido.*

**Siglas.** Na = sodio; K = potasio; Kdr = potasio retardado; KA = potasio tipo A; SIZ = zona donde nace el disparo; LJP = potencial de unión; R = resistencia de entrada; τ = constante de tiempo; z = (modelo − dato)/σ con la regla del examen.

> **CANDIDATO DE LA FAMILIA A A LA FASE 3 (M3B-29, `informes/3b/recuentos-f2-A.md`): `modelos/full-A2`, solo.** Σz² de ajuste con J6 ≈ 35,0, frente a ≈ 40 de full-A. Recuento: **11** (6 ajustados + 5 por sensibilidad: V½, k y τ_n del Kdr, Cm y τ_Na) → **«calibración, no validación»**. Marca de E_fuga: **«Salman, tipo no verificado; LJP −13 supuesto; corriente 0 no comprobable»** (dato: reposo libre de Salman, −57,25 mV, σ 17 mV). **full-A queda como variante probada** (§1–§11).
>
> **Frases acotadas del candidato:**
> - **J3-S (z −2,90):** «no ha salido un umbral visto desde el soma compatible con J3-S (|z| ≤ 2) con Para de ovocito y Kdr de Shab (condiciones: 4 compartimentos del árbol de FlyWire; Na y Kdr en el bloque del soma o uniformes; las 9 combinaciones de Wang 2013 con sus cinéticas de DmNav9-1; persistente 0–14 %; con y sin potasio A; LJP −13); no puede salir con los datos publicados (falta: la curva de activación del Na de la Full y el LJP de Salman)».
> - **J6 (9,0 Hz, z −4,61):** «no ha salido una respuesta al olor compatible con J6 (condiciones: full-A2, E_fuga con el reposo libre de Salman, reposo propio −58,9 mV al borde de un pliegue, Para DmNav22 con su inactivación lenta, Kdr Shab, olor_Hz hasta su mejor valor sin converger): la célula se bloquea por despolarización en menos de 1 s; no puede salir con los datos publicados (falta: el sodio medido en la Full)».
> - **Recuento:** «no puede salir con los datos publicados un modelo de canales de la Full con ≤ 8 números libres cuyo ajuste no dependa del potasio que repolariza (falta: el K sostenido medido en LN, la Cm de la Full y la temperatura de los registros)».

## 1. En cinco líneas
1. **Candidato:** `full-A`, 4 compartimentos sacados del árbol real de FlyWire, membrana común (Rm 26 kΩ·cm², Rm·Cm 26 ms, dentro del rango de las PN), sodio Para (DmNav22) y potasio retardado Shab en el bloque del soma. **5 números libres** (Rm, E_fuga, g_Na, g_Kdr y la variante de Para).
2. **Cumple** (confirmado por la cola, §7): J2-V0, J2-salto y J2-meseta (|z| ≤ 0,52), la cota J3-3C (z −1,7, cuenta ligera), J1-tau (24,1 ms, z 1,16) y J4 **solo por su σ ancha** (+0,03 mV/disparo con los empujes del examen, z −1,88).
3. **No cumple:** J3-S, umbral del primer disparo de Salman (z ≈ −2,9, **sin decidir**). El umbral visto desde el soma sale unos 14 mV por debajo del dato, con las 9 variantes de Wang, con sodio uniforme y con potasio A.
4. **Sin freno de verdad:** J4 sale ≈ 0 con los empujes del examen. Con mis empujes genéricos salía +0,91, pero un ±10 % en g_Na, g_Kdr o Rm lo lleva a ≈ 0: el modelo no tiene una subida del umbral por disparo estable.
5. **Descartado con su control:** sodio uniforme en el árbol (refutado) y potasio A (no gana su sitio: ΔΣz² ≈ 0).

## 2. Qué se hizo, en orden (lo barato antes)

| Paso | Qué | Resultado | Archivo |
|---|---|---|---|
| Pasivo | Cable sobre el árbol de FlyWire (≈ 21 000 compartimentos) | Árbol no compacto; la forma de la 3C (J2-salto/meseta, 0,85 a 40 ms) pide Rm·Cm ≈ 20–35 ms | `cuentas/pasivo_arbol.py`, `pasivo_3c.py` |
| Reducido | Cadena de 5 y 6 compartimentos ajustada al árbol (regla de plan-A §6, sin datos) | R ±1 %, τ_1exp ±3,5 %, τ2 ≤ 9 %; **falla** la igualación rápida (τ1) y la atenuación distal (−10…−30 %). Soma, neurita y tronco, isopotenciales → **4 compartimentos** | `cuentas/reducido.py`, `salida/reducido_6c.json` |
| Rm | Protocolo de ajuste de la 3C (0,7 s, como calibrar_registro), modelo pasivo, gSello 0 | z(J2-salto) = 0 en Rm ≈ 26; |z| ≤ 0,6 en 15–60 (σ ancha) | `salida/ajuste/pasivo3c_Rm*.json` |
| Variante de Na | Regla de plan-A §2.2 (frente a O'Dowd) | **DmNav22** (1,95; la siguiente, 2,35); elección discreta contada | `salida/canales.json` |
| Cinética del Na | Una compuerta h ajustada a la entrada y la recuperación de Wang (Fig. 5B/5D) | Error ≤ 15 % salvo a −50 mV (36 %): allí la entrada (11,5 ms) y la recuperación (5,46 ms) **no caben en una sola compuerta HH**. Se prioriza Wang; O'Dowd (4,6 ms a −70) va a la sensibilidad | ídem |
| Estacionario y autovalores (paso 2) | Jacobiano numérico en el reposo de la 3C y en el sostén de Salman | Con Na en el soma: reposo estable a −45,3 mV hasta g_Na ≈ 300 nS. En el sostén de Salman con LJP 0 (−49,5 mV), **inestable**; con LJP −13 (−62,5), estable. Observación: el LJP lo elige el guion del banco con J3-S | `cuentas/jacobiano.js`, `autovalores.py` |
| Sitio de la SIZ | Na en el soma (b ≡ c) frente a Na uniforme (a) | **a refutada**: J3-S no sube (−29…−32) y el reposo es inestable | `salida/ajuste/salman_unif_*.json` |
| Kdr | Regla del mínimo que repolariza, con V½ −10 mV: **corrección del veto P7** del biólogo (firma-biologo-A-f2.md; −15 era la IP de pico de Peng y Wu; ahora T4 silvestre «mostly Shab», margen −14…−6; aplicado en el commit 99d5163 y siguientes) | g_Kdr 150 nS para g_Na 200 | `cuentas/regla_kdr.sh` |
| g_Na con J3-S | Rejilla 150–300 nS | J3-S casi plano (−26,5…−27,7) → g_Na = 200 (mínimo |z|, z −2,89) | `salida/ajuste/salman_v2_*.json` |
| Control M3B-06 | Las 9 variantes de Wang con el mismo procedimiento | Ninguna con |z| ≤ 2 y reposo estable (mejor DmNav9-1+TipE −24,3, z −2,44). Cambia < 1σ → la variante no pasa a número libre | `salida/variantes.jsonl` |
| Potasio A (P7b) | Quitar y poner, con dos pares de curvas (−52 y el de Groschner −72,9) | **No entra:** J3-S −26,6…−27,9 (ΔΣz² ≈ 0 < 2,5) | `salida/ka_*.jsonl` |
| J4 y freno | Con la inactivación lenta s y con s fija (control) | +0,91 (z −0,23) con s y +1,90 (z +1,61) sin ella: no hace falta freno añadido; `depende_de_J4` vacío | `cuentas/ajuste.js j4` |
| Sensibilidad ±10 % | Rm, E_fuga, g_Na, g_Kdr sobre J1-tau, J3-S, J4, J2, J3-3C | J2, J3-3C y J3-S robustos (±1 mV); **J4 frágil**; sensibles: g_Kdr, g_Na | `salida/sensibilidad.jsonl` |

## 3. Frases acotadas (MISION §4.12)
- **J3-S:** «no ha salido un umbral visto desde el soma compatible con J3-S (|z| ≤ 2) con Para de ovocito y Kdr de Shab (condiciones: 4 compartimentos del árbol de FlyWire; Na y Kdr en el bloque del soma o uniformes; las 9 combinaciones de Wang 2013 Tabla 1 con sus cinéticas de DmNav9-1; persistente 10 %; E_fuga por J2-V0 con el margen −75…−45; g_Kdr mínimo que repolariza; con y sin potasio A; LJP −13; muestreo a 5 kHz y regla de disparo del examen)».
- **Por qué, a mi juicio:** el umbral del examen es el voltaje en que se dispara la subida, y lo fija la curva de activación del Na (V½ −24…−41 mV en Wang). Un potasio no lo sube, porque cambia la corriente necesaria y no el voltaje de arranque. Subirlo 14 mV pediría un Na con activación más despolarizada que la de las variantes de ovocito, o que el disparo nazca lejos y el soma lo vea tarde (con este árbol, el sodio uniforme no lo da). **No puede salir con los datos publicados (falta: la curva de activación del Na de la Full, datos-que-faltan n.º 3; y el LJP de Salman, n.º 1).**
- **Reducido:** «no ha salido un reducido en cadena de 5–6 compartimentos que iguale la igualación rápida del árbol (condiciones: grupos por área acumulada; acoplamientos ajustados en Rm·Cm 20–40 ms)».

## 4. Lo que el informe tiene que decir aunque no guste

### 4.1 J3-S queda en z ≈ −2,9 (sin decidir), y qué lo arreglaría
Frase acotada en §3. Lo que **no** lo arregla (probado, con su control): otra variante de Wang (las 9), el sodio uniforme en el árbol, el potasio A (dos pares de curvas), más o menos g_Na (J3-S casi plano entre 150 y 300 nS), la pendiente del Kdr (k 5–9: −26,5…−27,2). Lo que lo arreglaría, por orden de valor:
- **un dato:** la curva de activación del Na **de la Full** (o de LN del lóbulo), o la variante de *para* y su subunidad (datos-que-faltan n.º 3); y el LJP de Salman (n.º 1). Si Salman ya estuviera corregido (LJP 0), el umbral real sería −12 mV y la distancia, mayor; si llevara un LJP más negativo que −13, menor;
- **una pieza** (sin dato hoy, por eso no la meto): un Na con activación ≈ 10–15 mV más despolarizada que la de ovocito (por ejemplo, un desplazamiento único de las curvas, la opción b de M3B-06, contado como número libre), o una SIZ lejos del soma con un acoplamiento que el árbol de FlyWire no da.

### 4.2 La meseta de la 3C pide ≈ 1,8 nA (y no es la membrana)
- En la cuenta pasiva (§2), la meseta de la 3C (21 mV sobre −45,3) pedía 220–340 pA. Con el modelo activo, el guion la calibra con J2-meseta y pide **≈ 1,8 nA**.
- **De dónde sale (estado estacionario a −24,17 mV, `cuentas/jacobiano.js`):** sin Kdr, la meseta pide **262 pA**. Con el Kdr, a −24 mV está abierto n∞⁴ = 0,17 (V½ −10, k = 9): 150 nS × 0,17 ≈ 25 nS, con 74 mV de fuerza impulsora hasta E_K, **≈ 1,9 nA**.
- **Sensibilidad a k (sin dato, ⚪;** `informes/3b/familia-A-cuentas/sens_k_kdr.jsonl`**):** con k = 5, 7 y 9, la regla del Kdr pide 500, 300 y 150 nS, y la meseta 1,95, 2,55 y 1,83 nA. Con k = 12 no hay solución dentro de los márgenes. J3-S apenas se mueve (−26,5…−27,2).
- **Lectura:** es un rasgo de este Kdr (un potasio sostenido que no se inactiva y que con V½ −10 mV ya conduce a −24), no un dato. **Puede ser un artefacto del modelo:** si el Shab real se inactiva despacio, o si su activación es más empinada y está más a la derecha, la corriente bajaría hacia la pasiva. Solo informa (REPARTO §4). Pero como el guion calibra I_escalon con J2-meseta, este valor **entra tal cual en el bloque B**. Lo dejo escrito antes de la Fase 3.

### 4.3 J4 es frágil (para el bloque R)
Con los números del candidato, J4 = +0,91 mV/disparo (z −0,23). Con un ±10 % en g_Na, g_Kdr o Rm, cae a ≈ 0 (−0,06…+0,05), y con E_fuga ±10 %, a 0,76–0,92 (`cuentas/salida/sensibilidad.jsonl`). Por su σ ancha (0,54) sigue en |z| < 2, pero **el freno por disparo de este modelo es un interruptor**. Los «sensibles» declarados para el bloque R son g_Kdr y g_Na.

### 4.4 Otros
- **El reposo en la red** (A1) no se ha mirado. Con J2-V0, la célula aislada sin entrada reposa en −45,3 mV; cómo se comporta en la red se verá en la Fase 3.
- **Salman es «tipo no verificado»** (M3B-13): J1-tau, J3-S y J4 se han usado suponiendo que VT043679 y R78F09 marcan el mismo tipo.
- **LJP:** el modelo solo es estable en el sostén de Salman con LJP −13. Es una observación: el LJP lo elige el guion del banco con J3-S.

## 5. Presupuesto y regla de cierre (MISION §3, Fase 2)
- **Gastado:** 4 corridas×semilla de la cola (calibrar_registro 3 + salman_umbral 1; +3 de volver a sellar el registro, pedidas) más las de montaje (numéricas y coste), de un tope de 180. Todo lo demás se decidió con cuentas ligeras en servercasa (`nice`), con guion y salidas en `modelos/full-A/cuentas/`.
- **Por qué cierro con mucho más de la mitad sin gastar (razón escrita):**
  1. Las decisiones de la familia A son de rasgos de ajuste **deterministas** (J2, J3-3C, J3-S, J4 sin ruido; J1-tau): repetir semillas por la cola no cambia nada. Las cuentas ligeras usan las mismas funciones de medida del examen (`medidas.js`) y los mismos tramos, y la cola las confirma una vez (§7).
  2. Cada rejilla se cerró con ≥ 3 valores y sin el mejor en el borde: Rm 15–60 (mejor 26); g_Na 150–500 (válidos 200–300; mejor 200, con J3-S casi plano); g_A 0–1000 (no entra); k del Kdr 5–12; las 9 variantes.
  3. **Lo que cambiaría la conclusión no son más corridas, sino un dato o una pieza nueva** (§4.1). Las corridas de cola que harían falta: con el desplazamiento de las curvas del Na como número libre (opción b de M3B-06), una rejilla de 3–5 valores en J3-S (≈ 5 corridas de salman_umbral más 3 de recalibrar el registro), y después J6 (2) y la robustez propia (≈ 10). Unas 20 en total. No la hago por mi cuenta porque añade un número libre sin dato de la Full; lo propongo al director como segundo candidato si quiere.

## 7. Confirmación por la cola (servercasa, Fase 2, bloque «ajuste»)
Predicción escrita antes (pizarra `…-modelador-a-hip-cola`): gSello(3C) = 0; LJP −13; R_e pequeña (J1-tau ≈ 25 ms); J3-S ≈ −26,5 ± 1; J4 entre 0 y 1,9.

| Corrida | Resultado | Archivo |
|---|---|---|
| calibrar_registro (semillas 9201–9203; 3 corridas×semilla) | 3C: gSello 0, Ibias −41 pA (con el ruido; sin ruido, +5), **I_escalon 1 856 pA** (solo informa, §4.2), ruido s = 1,04 nS; z J2-V0 0,04 · J2-salto −0,52 · J2-meseta −0,01. Salman: **LJP −13** (elegido por el guion con J3-S; con 0, J3-S −41,9 y z −6,0), R_e 0, gSello 0, R 121,7 MΩ, J1-tau 24,1 ms (z 1,16), J3-S −26,5 (z −2,89) | `banco/resultados/m3b/registro_full-A_opc-FASE2-LOCAL1_20261204-105543-f6ed3d.json`; `modelos/full-A/registro.json` (sellado) |
| salman_umbral (semilla 9401; 1) | J1-tau 23,8 (z 1,15) · **J3-S −26,8 (z −2,94)** · **J4 +0,03 (z −1,88)** | `banco/resultados/m3b/salman_umbral_full-A_s9401_opc-FASE2-LOCAL1_20261204-105922-48ee8d.json` |
| numéricas (montaje) | deriva 0 mV/s y 0 disparos en 10 s; paso a la mitad, 0,0002 mV | `…/numericas_full-A_…-9814e7.json` |
| coste (montaje) | **0,10 s de cálculo por célula y s simulado**, 0,21 MB por célula | `…/coste_full-A_s9101_…-0285a5.json` |

**Predicción:** cumplida en todo (J3-S, a 0,3 mV de la cuenta ligera; J4 en el borde bajo del rango). **J4:** con los empujes reales del protocolo sale ≈ 0, no +0,91. Lo dicho en §4.3 se confirma: este modelo no tiene un freno por disparo estable. Cumple J4 solo porque su σ es ancha.

## 8. Condición del matemático: números fijados con margen (informes/3b/firma-matematico-A.md)
El matemático firma **6** números libres (añade el sitio del Na: lo elegí mirando J3-S y la estabilidad). La condición: la sensibilidad de los números con margen en sus extremos, más τ del Kdr ×/÷2 (biólogo, M3B-18). Dos pasadas: con los libres fijos (`informes/3b/familia-A-cuentas/sens_margenes.jsonl`) y **reajustándolos con sus reglas declaradas** (g_Kdr mínimo, E_fuga por J2-V0: `sens_reajuste.jsonl`). La referencia de J4 es la del banco (z −1,88): el J4 de mis empujes genéricos no sirve de base.

| Número (margen) | Efecto sobre los rasgos de ajuste (reajustado) | ¿Cuenta? |
|---|---|---|
| Fracción persistente 0–14 % | |Δz| ≤ 0,2 (J3-S −2,98…−3,10) | no |
| E_Na +55…+113 | |Δz| ≤ 0,2 | no |
| Ri 100–300 | |Δz| ≤ 0,15 | no |
| Cm 0,8 | |Δz| ≤ 0,2 | no |
| Cm 2,6 | **sin solución** (con libres fijos: no hay disparo grande en Salman) | **sí** |
| τ_Na ×1,4 | |Δz| ≤ 0,2 | no |
| τ_Na ÷1,4 | J4 **no medible** (ningún barrido con ≥ 3 disparos grandes) | sí, a juicio del matemático |
| Kdr V½ −6 | |Δz| ≤ 0,1 (g_Kdr 200, E_fuga −48,9) | no |
| Kdr V½ −14 | **sin solución** dentro de los márgenes | **sí** |
| Kdr k 5 | J2-V0 z +1,96 (Δ 1,9), J2-salto −1,21; J4 no medible | **sí** |
| Kdr k 12 | **sin solución** | **sí** |
| τ_n ×2 / ÷2 | ×2: **sin solución**; ÷2: J4 no medible | **sí** |

**Lectura:** la parte de sodio y de cable del modelo es robusta; **la que no lo es es el potasio retardado** (V½, k, τ_n), que no tiene ningún dato en LN, más Cm en su extremo alto. Si cuentan como dice la regla, el total es 6 + 4 = **10, por encima del tope de 8**. Por MISION §2.6 y el T4 del plan, full-A sería entonces **una calibración, no un modelo validado**. Lo decide el matemático. Frase acotada: «no ha salido un full-A cuyo ajuste no dependa del Kdr (condiciones: g_Kdr por la regla del mínimo que repolariza en ≤ 5 ms; E_fuga en −75…−45 mV; márgenes del biólogo); **no puede salir con los datos publicados (falta: una medida del potasio sostenido en LN del lóbulo)**».

## 6. Pendiente
- Recuento: el matemático firma 6, condicionados a §8 (que no se cumple del todo: decide él).
- `parametros.json` cambió (recuento) → el registro hay que volver a sellarlo (calibrar_registro, 3 corridas×semilla; mismos números del modelo).
- J6 (calibrar_olor) cuando lo decida el director.

## 9. Limpieza
No he leído nada de la familia C. Pero un mensaje del matemático al director me llegó también a mí (04/12, tras la firma del recuento) y traía el recuento de C1 y C2 y algunas de sus piezas (sodio en el árbol, persistente en 0, potasio sostenido). No lo he usado para nada de full-A: todo lo de A estaba decidido antes (commits 1c2d4f5 a 7b59d5f).

## 10. Decisión tras el recuento (M3B-20): full-A va al torneo como «calibración, no validación»
El matemático cuenta 6 + 5 por sensibilidad (V½, k y τ_n del Kdr, Cm y τ_Na) = **11 > 8** (`informes/3b/recuentos-f2-A.md`). El director me da dos salidas: (a) dejar full-A así o (b) proponer un A2. **Elijo (a).**

**Razón (con los datos de esta misión):**
1. Lo que hace depender el ajuste es el **potasio que repolariza**, y en la biblioteca **no hay ninguna medida de potasio en LN del lóbulo** (biólogo, `mecanismos.md` §3, nota). Cualquier repolarización alternativa (otro Kdr, Shaw, K(Ca), la inactivación del Na sola) sería otra vez una pieza de otra preparación, con márgenes del mismo ancho. Lo esperable es la misma dependencia con otro nombre, sin ganar validez.
2. Un modelo de canales con potencial de acción necesita una corriente que repolarice. Quitarla no es una opción física, y atar sus números sin dato está prohibido (y con razón).
3. Las dos dependencias restantes (Cm en su extremo alto y τ_Na ÷1,4) tampoco se arreglan con una pieza: piden la Cm y la temperatura de la Full.
4. Gastar corridas en un A2 que, por lo de arriba, no puede bajar de 8 libres con datos publicados no informa más que la frase acotada.

**Frase acotada:** «no puede salir con los datos publicados un modelo de canales de la Full con ≤ 8 números libres cuyo ajuste no dependa del potasio que repolariza (falta: una medida del potasio sostenido —activación, pendiente y cinética— en LN del lóbulo, la Cm de la Full y la temperatura de los registros; condiciones: árbol de FlyWire reducido a 4 compartimentos, Para de Wang 2013 y O'Dowd 1988, márgenes del biólogo, regla de recuento de MISION §2.6)».

**Qué aporta full-A al torneo aun así:** es la familia A tal como la piden los datos. Muestra que, con el sodio de ovocito, **el umbral visto desde el soma queda ≈ 14 mV por debajo de Salman**, y que el reposo de la 3C sin sostén solo es estable con g_Na ≲ 300 nS. Las dos cosas son predicciones comprobables por un laboratorio.

**Para datos-que-faltan** (se lo pido al biólogo vía el director): «Corriente de potasio sostenida de la Full (o de LN del lóbulo) en pinza de voltaje: V½, pendiente y τ de activación, a temperatura conocida». Es lo que convierte a full-A de calibración en modelo.

## 11. J6 = 0 a cualquier escala (técnico, calibrar_olor, 2 corridas): diagnóstico
- **Dato de ajuste:** J6 (pico medio de S6E, 83 Hz) sale **0 Hz con olor_Hz de 40 a 1 000** (z −5,17). En la red, full-A no responde al olor.
- **Diagnóstico** (`informes/3b/familia-A-cuentas/diag_j6.js` → `diag_j6.json`; cuenta ligera; no es un protocolo del examen): desde su reposo (−45,3 mV), con una corriente constante de 1 s de 25 pA a 6,4 nA, en el soma o repartida en el árbol, el modelo da **0 o 1 disparo**. **Está en bloqueo por despolarización desde el reposo:** a −45,3 mV a DmNav22 solo le queda ≈ 19 % del sodio disponible (h∞ 0,72 × s∞ 0,26), y toda despolarización lenta lo inactiva más.
- **Causa:** el supuesto con el que fijé E_fuga, «la 3C no llevaba sostén», que hace del reposo de la red el de la 3C (−45,3 mV). Un dato de ajuste (J6, F4: la Full dispara decenas de Hz con olor) **contradice ese supuesto con este sodio**. Así que la elección (a) de §10 no sirve para el bloque A: full-A no es ni una calibración útil allí.
- **Frase acotada (J6 = 0):** «no ha salido respuesta al olor de full-A en la copia de la red: J6 = 0 Hz con olor_Hz de 40 a 1 000, sin converger (z −5,2). La causa es un bloqueo por despolarización propio de la célula, con la entrada tónica de la red (≈ 80 pA en reposo, ≈ 130–145 pA con olor; técnico, M3B-26). Condiciones: E_fuga por J2-V0 suponiendo la 3C sin sostén (reposo propio −45,3 mV); Para DmNav22 con su inactivación lenta; Kdr Shab; entradas en el árbol (o en el soma, en aislada: 0–1 disparos con 25 pA–6,4 nA)». full-A entra al torneo como «calibración» (k = 11) y se juzga igual.
- **Confirmación del técnico (M3B-26), en la red:** la excitación llega bien a full-A (≈ 80 pA tónicos en reposo, ≈ 145 pA con olor), y la célula queda en bloqueo por despolarización (−44,6 → −43,8 mV, sin disparos). **Se declara como hallazgo y no se ajusta nada con él** (el reposo en la red es de A1, comprobación). Lo he visto en el mensaje del director; no lo uso para A2.
- **Lo que propongo al director** (no lo hago sin su decisión): un A2 que solo cambie el supuesto. La 3C llevaba un sostén (Ibias_3C libre, como ya calibra el guion) y **E_fuga deja de fijarse con J2-V0**. E_fuga pasaría a ser un número libre con margen biológico (−75…−45), fijado con un dato de ajuste distinto de J6 (que solo da una escala). Candidato: el reposo libre de Salman (registros con sostén 0, en la escala de LJP −13), si el documentalista y el matemático lo dan como dato de ajuste y la identidad de Salman (M3B-13) lo permite. Si no hay dato, «no puede salir con los datos publicados (falta: el reposo de la Full sin sello ni sostén)».

## 12. A2 (M3B-23): en espera del dato de E_fuga
- Carpeta `modelos/full-A2/` (copia de full-A, que no se toca). Línea de calibración enviada al director: E_fuga con el reposo libre de Salman **solo si el matemático lo admite como ajuste**; con E_fuga fijada, g_Kdr por la regla, g_Na con J3-S y lo demás igual.
- **Exploración (no elige nada;** `informes/3b/familia-A-cuentas/explora_a2.sh`**):** el reposo propio es biestable (con E_fuga −60, −49,5 mV; con −65, −60,5). Un reposo bajo devuelve el disparo, pero solo en una ventana estrecha de entrada. Con reposo −69 mV: 42 disparos/s con 200 pA y 4 con 400. La inactivación lenta de DmNav22 (V½ −49,2, k 3,7) bloquea en menos de 1 s cualquier despolarización mantenida. **Predicción para A2:** J6 (un pico de tasa) puede salir con una subida rápida de la entrada, pero **la gradación (A2-grad) está en riesgo**: con más olor, más bloqueo.

## 13. Revisión del candidato (informes/3b/revision-candidato-A.md)
- `parametros.json`: n = 11 con la lista de los 5 por sensibilidad; `ajustado_con` declarado (sin Seki ni Nagel); el V½ del Kdr es −10 (cierre del veto P7). Con esto el sello del registro cambia: se pide al técnico recalibrar.
- J6 = 0: frase acotada en §11.
- La prueba numérica con disparos y los «sensibles» de registro.json se los pide el director al técnico. Para la prueba con disparos, aviso: full-A da como mucho 1 disparo desde su reposo (§11). Una corriente que lo haga disparar de forma repetida no existe; con un pulso breve sí dispara una vez (`cuentas/ajuste.js kdr`).

## 14. Resultado de A2 por la cola (M3B-23) y decisión
Predicción escrita antes (pizarra `…-hip-a2-j6`): J6 ≤ 25 Hz (z ≤ −3,5), el resto como full-A.

| Rasgo de ajuste | full-A | full-A2 |
|---|---|---|
| J2-V0 / salto / meseta (z) | 0,04 / −0,52 / −0,01 | 0,03 / −0,45 / −0,02 |
| J1-tau (z) | 1,16 | 1,16 |
| J3-S (z) | −2,94 | **−3,03** |
| J4 (z) | −1,88 | −1,87 |
| **J6** | **0 Hz, sin converger (z −5,2)** | **10,3 Hz con olor_Hz 40 (z −4,52)** |
| Σz² de ajuste (aprox.) | ≈ 40 | ≈ 35 |
| Prueba numérica (paso a la mitad) | pasa (sin disparos; con pulsos, el técnico) | **no pasa en el banco** (1,96 mV con 2 disparos frente a 2) |

- **Predicción cumplida:** A2 responde algo al olor (10 Hz), pero muy lejos de los 83 Hz. Su reposo propio (−58,9 mV) está al borde de un pliegue y se bloquea tras 1–2 disparos (§12).
- **Numérica:** en local A2 converge con el subpaso (con 10 pulsos de 3 nA, 0,30 → 0,10 mV al bajar el subpaso; `familia-A-cuentas/convergencia_a2.json`). El fallo del banco sale con escalones pequeños, donde la célula está en el borde: diferencias numéricas pequeñas cambian cuándo dispara. Es una sensibilidad del modelo, no un error del integrador. Pero para el banco es un fallo.
- **Frase acotada:** «no ha salido respuesta al olor compatible con J6 al cambiar el supuesto del reposo (condiciones: E_fuga con el reposo libre de Salman, −57,25 mV con LJP −13 y σ 17 mV; el resto de full-A reajustado por las mismas reglas): J6 = 10,3 Hz, z −4,5».
- ~~Decisión del modelador A: full-A candidato único; A2 fuera.~~ **Corregido por el director:** la elección no la decide el modelador sino la regla (Σz² de ajuste con J6, M3B-19), y A2 la baja en ≈ 6 con el mismo recuento. Se arregla la numérica de A2 y el matemático elige (pueden ir los dos).
- **Arreglo numérico de A2:** subpaso 0,0025 ms (antes 0,025). Réplica local del paso a la mitad oficial: 1,96 → 0,84 → 0,42 → 0,21 mV con 0,025 / 0,01 / 0,005 / 0,0025 ms; es primer orden (`familia-A-cuentas/paso_mitad_local.js`). Deriva en 10 s: 0 disparos, −58,91 mV. Coste local ≈ 0,4 s por célula y segundo simulado. Recuento de A2 igualado al de full-A (11; cambia solo el dato de E_fuga).
- **Lectura física de los dos intentos:** con el Na de ovocito (DmNav22, inactivación lenta empinada), la Full modelada solo dispara en una ventana estrecha y se bloquea en menos de 1 s. La Full real llega a 83 Hz de pico (S6E). Falta un dato del sodio de la Full (datos-que-faltan n.º 3): es lo mismo que pide J3-S.

## 15. Mi lectura de las dos variantes
Con el sodio de ovocito (DmNav22, inactivación lenta empinada, V½ −49,2 y k 3,7), la Full modelada **se bloquea en menos de 1 s ante cualquier despolarización mantenida**. Solo dispara en una ventana estrecha, y desde un reposo bajo. La Full real llega a 83 Hz de pico con olor (S6E). **Falta el sodio medido en la Full** (datos-que-faltan n.º 3), el mismo dato que pide J3-S. Con eso, full-A o A2 podrían dejar de ser calibraciones.

## 16. A2 con subpaso 0,0025 ms: corridas oficiales (servercasa)
- **Paso a la mitad oficial: PASA.** Escalón y rampa: 0,205 mV, 2 frente a 2 disparos. Con pulsos de 3 nA: 0,015 mV, 34 frente a 34. Deriva: pasa (`numericas_full-A2_…acb235.json`, `…PULSO_PA3000…1aab94.json`). Predicción de la pizarra cumplida.
- **Coste:** 0,73 s de cálculo por célula y segundo simulado, 0,3 MB por célula (`coste_full-A2_s9101_…44fc74.json`).
- **J6:** ≈ 9,0 Hz con olor_Hz 62, sin converger, z −4,61 (`olor_full-A2_…a8b2ea.json`). Igual que antes del cambio de subpaso.
- **Registro de A2 sellado** (`registro_full-A2_…88e55a.json`): 3C gSello 0, **Ibias +203 pA** (ahora sí hay sostén: la célula reposa en −58,9 mV), I_escalon 1 815 pA; z J2-V0 0,05 · salto −0,46 · meseta −0,02. Salman: LJP −13, R_e 0, gSello 0.
- **Salman-umbral de A2** (`salman_umbral_full-A2_s9401_…965c9f.json`): J1-tau 23,8 (z 1,15) · J3-S −26,9 (z −2,96) · J4 +0,04 (z −1,86).
- **Sensibles de A2:** g_Kdr y g_Na (sensibilidad.js, regla del matemático). A2 queda montado del todo. Elige el matemático (M3B-19).
- **Presupuesto de A (presupuesto.js):** 42 de 180 corridas×semilla. Incluye una calibración de A2 perdida por pasarse del tiempo máximo, que el técnico repitió con un tope de 3 h. Después, el matemático elige entre full-A y A2 por la Σz² de ajuste con J6 (M3B-19).
- full-A: registro sellado otra vez (sobre bd7d8d6); paso a la mitad con pulsos: pasa (10 frente a 10, 0,0006 mV); sensibles g_Kdr y g_Na.
