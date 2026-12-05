# Familia B (Fase 2): la Full reducida, razonada desde la dinámica — modelador B, 04/12/2026

*Plan: `informes/3b/plan-B.md` (v2, OK del revisor). Modelo: `modelos/full-B/` (LEEME, parámetros, registro). Cuentas reproducibles:
`informes/3b/familia-B-cuentas/` (cada salida lleva huellas del guion, del modelo y de las entradas, máquina y fecha). **Solo datos de ajuste**
(J1, J2, J3-S, J3-3C, J4, J5, J6 y la geometría de FlyWire); ningún protocolo de comprobación ha corrido sobre el modelo.*

**Siglas.** EIF = integra-y-dispara exponencial. Na = sodio. B1 = un compartimento; B2-s = soma con la zona de disparo + árbol pasivo; B2-d = soma
pasivo + árbol con la zona de disparo. Σz² = suma de z² de los rasgos de ajuste (regla de MISION §2.1). τm = constante de tiempo de la membrana.
γ = Gc/Gd (neurita frente a árbol). ρ = Cs/Cd (soma frente a árbol).

> **Decisión M3B-25 (director, con el recuento del matemático):** el candidato de la familia B es **`full-B-sinJ4`, con 6 números libres**. La elección B2-s frente a B2-d cuenta y se gana su sitio. La variante de Para no cuenta, porque VT la absorbe. **δ no se admite:** con J6 dentro, la Σz² de `full-B` frente a `full-B-sinJ4` solo baja ≈ 0,4, menos que el listón de 2,5. **`full-B` no va al torneo**; queda como registro de la pieza de J4. Pendiente de confirmar con las z oficiales del técnico.
>
> **Avisos que van con el candidato:**
> 1. τm = 88 ms es 2,8–5,3 veces la de las PN. Vale la condición Q4 del biólogo: con τm de 45 o 60 ms el ajuste no cambia.
> 2. J1, J3-S y J4 son de Salman, «tipo no verificado» (M3B-13).
> 3. **No es fásica** (P4 rehecho, §12): con corriente constante en el soma dispara en tónico a partir de ≈ 30 pA (soma ≈ −24 mV en equilibrio), y entre 30 y 35 pA es **biestable** (callada despolarizada o en tónico, según de dónde venga).

## 1. En siete líneas

0. **Entrego dos candidatos de la misma forma (B2-s):** `full-B-sinJ4` (principal, 6 números, J6 z −0,08) y `full-B` (con el freno por disparo de J4, 7 números, J6 z −2,04). Presupuesto de cola: 33 de 60 corridas×semilla.
1. **Candidato: B2-s.** Un soma pequeño con la zona de disparo, colgado de un árbol grande y pasivo. El umbral es el sodio disponible: sube al despolarizarse (inactivación rápida y lenta) y con cada disparo.
2. **Lo pasivo pide dos compartimentos** (P3, D1): con ρ fijado por FlyWire, un solo par (τm 88 ms, γ 0,19) da τ1, τ2, la fracción rápida y la fracción de la primera muestra de Salman y la forma de la carga de la 3C (Σz² 2,2, todos |z| ≤ 1). Un compartimento pierde por ΔΣz² = 51.
3. **La zona de disparo está en el soma, no en el árbol** (D2): B2-s cumple J3-S, J4, J2-salto y la cota J3-3C (Σz² 0,7). B2-d no puede: para dar J3-S su árbol necesita el umbral pegado al reposo y entonces dispara en tónico en equilibrio. **Mi predicción (B2-d) falló.**
4. **Dinámica (P4, rehecho; §12):** **retiro «fásica»**, que era falso. Con el candidato `full-B-sinJ4`, el disparo tónico en equilibrio aparece con ≈ 30 pA en el soma o con 150–200 pA en el árbol. Hay una ventana de **biestabilidad** (30–35 pA en el soma): un estado callado despolarizado (soma −24…−20 mV, sodio casi todo inactivado) coexiste con el disparo tónico. Por debajo de ≈ −24 mV en el soma, callada en equilibrio. Mi predicción P4 (clase 1) también falló.
5. **Una sola curva de umbral** da a la vez el umbral de Salman (J3-S), su subida por disparo (J4) y la 3C (J2, J3-3C) — con dos piezas puestas por J4 (§5).
6. **Números libres de la neurona: 7** (τm, γ, EL, VT, δ + dos elecciones). Registro aparte (M3B-05).
7. **Lo que no se sabe:** si la carga rápida es del soma o del electrodo; qué mecanismo es δ (no es la inactivación lenta medida de Para); si lo de Salman vale para la Full (M3B-13).

## 2. Diagnóstico dinámico con los datos (Fase 0, resumen)

Reposo estable en −45,3 mV; soma estable 22 mV más arriba durante segundos; sin biestabilidad; carga pasiva en dos tiempos con la misma forma
en la 3C y en Salman (fracción rápida 0,78 frente a 0,81; τ lenta 59 frente a 66 ms). Ver `plan-B.md` §1–2.

## 3. Lo pasivo (P3) y el diagnóstico de un compartimento (D1)

Guion: `familia-B-cuentas/f2/pasivo.py` → `salida/pasivo.json` (analítico, 0 corridas). Predicción: pizarra `…-hip-P3D1D2`.

| | τm (ms) | γ | τ1 (ms) | τ2 (ms) | w | 1.ª muestra | Σz² | k |
|---|---|---|---|---|---|---|---|---|
| Datos (mediana; σ = DE entre células) | — | — | 1,7 | 66 | 0,81 | 0,033 | — | — |
| **B2** (ρ = 0,006 de FlyWire) | 87,7 | 0,187 | 2,7 | 87,7 | 0,84 | 0,06 | **2,2** | 2 |
| B1 (+ R_e como fracción instantánea) | 35,7 | — | (instantáneo) | 35,7 | 0,04 | — | **53,3** | 1 + 1 |

- z de B2: J1-tau −0,27; ln τ1 +0,88; ln τ2 +0,30; w +0,11; 1.ª muestra +1,0; w de la 3C +0,24; τ lenta de la 3C +0,42. **B1:** ln τ1 −5,2, w −3,4, w de la 3C −3,5.
- **Perfiles:** τm compatible (ΔΣz² ≤ 1) entre ≈ 55 y 135 ms; γ entre ≈ 0,11 y 0,27. Con ρ por el radio mediano (×2): τm 68, γ 0,29, Σz² 1,5.
- **Condición Q4 del biólogo:** τm = 88 ms es 2,8–5,3 veces la de las PN (16,6–30,6 ms). Con τm = 45 o 60 ms, los rasgos de ajuste del examen siguen con |z| ≤ 1 (sensibilidad, §6).
- **Aviso:** con **solo** el rasgo del examen (J1-tau, σ en ln 1,09) B1 y B2 empatan (Σz² 0 los dos). La diferencia sale de los datos de ajuste que el examen no puntúa (τ1, τ2, w y 1.ª muestra por célula, y la forma de la 3C). Doy los dos AIC: con J1 completo, B2 gana (ΔΣz² 51 frente a 1 número más); solo con J1-tau, empate. **Y todo J1 es de Salman, «tipo no verificado» (M3B-13):** sin Salman, la carga de la 3C sola (w 0,78 con la σ de Salman) sigue pidiendo dos compartimentos (z de B1 −3,5), pero esa σ también es de Salman.

## 4. Dónde nace el disparo (D2)

Guion: `familia-B-cuentas/f2/umbral.js` (simulaciones aisladas de una célula, bloque «ajuste», sin cola; VT en rejilla con J3-S, δ en rejilla con J4,
EL a J2-V0; cota J3-3C = sin disparo tónico en equilibrio, último 1,5 s de mesetas de 6 s, con el soma a −40…−17 mV). Predicción: pizarra `…-hip-umbral`.
Rasgos medidos con la misma regla que el examen (`medidas.detectarSalman`, clase «grandes», 5 kHz; LJP el de menor |z|).

| Variante | Δ_Na −12 | −6 | 0 | +6 | Qué falla |
|---|---|---|---|---|---|
| **B2-s** | 0,01 | 0,78 | **0,74** | 0,65 | nada |
| B2-d | 35,8 | 34,1 | 27,8 | 32,2 | disparo tónico en equilibrio con el soma a −38/−40 mV; J4 no medible (en el soma los disparos miden ≈ 12 mV y se vuelven «pequeños») |
| B1 | 4,0 | 37,0 | 4,0 | 38,5 | J2-salto en −2,0 (lo pasivo); la cota en dos de cuatro |

- **Por qué falla B2-d (cuenta, no ajuste):** desde el soma, el árbol solo recibe el 16 % del escalón. Para que el primer disparo de Salman salga donde sale (J3-S), el umbral del árbol tiene que quedar a pocos mV del reposo, y entonces cualquier despolarización mantenida del árbol lo hace disparar sin parar.
- La cuenta tosca de la Fase 0 por célula (J3-S de las 4 células frente a su transferencia) ya iba en esa dirección: B2-s Σz² 9,7, B2-d 37,8, un intermedio 2,2 (n = 4; `pasivo.json → D2`).
- **Consecuencia para H2:** en la familia B, los datos de ajuste **no** apoyan una zona de disparo separada del soma. Frase acotada: «no ha salido con B2-d (condiciones: membrana uniforme, ρ de FlyWire, umbral = sodio disponible con las curvas de J5 y Δ_Na −12…+6 mV, p = 10 %, ΔT 5,5 mV, disparo como caricatura de 1 ms a +20 mV)».

## 5. El umbral de B2-s: piezas, controles y lo que pide J4

| Pieza | Valor | Dato | Control de quitar y poner (Σz² de ajuste) |
|---|---|---|---|
| VT | −58 mV | J3-S (z 0,01; LJP elegido 0) | — |
| inactivación lenta s | Wang 2013 | J5 | sin ella: **26,0** (frente a 0,74) |
| s sobre el canal entero (también la persistente) | elección | por J4 | solo sobre la transitoria: **18,0** |
| δ (s ← (1 − δ)s por disparo) | 0,2 (rejilla 0…0,5; no en el borde) | J4 (z 0,02) | sin δ: **9,2** |

- **Primer intento descartado** (pizarra `…-decision-umbral`): con p = 10 % solo sobre la parte rápida, el umbral se clava en su techo al despolarizar y J4 sale ≈ 0 con cualquier δ. Las dos piezas de abajo de la tabla se pusieron **mirando J4**: van en `parametros.json → depende_de_J4` y en la Fase 3 se informa también sin ellas (M3B-13).
- **Qué es δ = 0,2 (condición del biólogo):** con la cinética medida de la inactivación lenta de Para (τ ≈ 3,6 s a −10 mV, Tabla S1), un disparo de 1–2 ms daría δ ≈ 3–6·10⁻⁴. **0,2 es 300–600 veces más:** no es la inactivación lenta medida, sino un freno por disparo no medido (un estado intermedio de inactivación, un potasio o la bomba). ⚪ sin origen.

## 6. Sensibilidad de lo fijado (con VT y δ fijos; EL a J2-V0)

Guion: `familia-B-cuentas/f2/sensibilidad.js` → `salida/sensibilidad_1…4.json`.

- **No cambian nada (todos |z| ≤ 2):** tpico 0,5 y 2 ms; τm 45 y 60 ms; Cm 0,8 y 2,6; τ del sodio ×1,4 y ÷1,4; τh con O'Dowd (4,6 ms a −70) o con la recuperación a −50 (5,46 ms); τs 5,1 s; p 0 y 0,14; Wang DmNav9-1 (sola, +TipE, +TEH1) y DmNav22.
- **Sacan algún |z| de 2 con VT fijo:** ΔT 3 y 7,5 mV; DmNav26 (las tres); DmNav22 + TipE y + TEH1; Δ_Na −12 y +6 (solo J3-S, hasta 1,6); τs 0,23 s (J4 2,4).
- **Reajustando VT y δ, todos vuelven** (Σz² 0,03–0,61; `salida/umbral_reaj_*.json`): VT va de −71,5 a −38,5 mV según el caso. Es decir, **con los datos de ajuste no se puede saber ΔT, la variante de Para ni τs**: VT lo absorbe. Se quedan en su valor de partida (regla del papel: lo que no se identifica se fija). Lo que eso cambie en la comprobación se verá en el bloque R (los «sensibles»).

## 7. Números libres

| # | Número o elección | Dato | ¿Se gana su sitio? (ΔΣz² > 2,5) |
|---|---|---|---|
| 1 | τm | J1, J2 | sí (lo pasivo) |
| 2 | γ | J1, J2 | sí: 51 con J1 completo; **0 solo con J1-tau** |
| 3 | EL | J2-V0 | directo |
| 4 | VT | J3-S | directo |
| 5 | δ | J4 | 8,5 |
| 6 | elección: zona de disparo en el soma (B2-s) | J3-S, J3-3C, J4 | 27–35 frente a B2-d |
| 7 | elección: inactivación lenta sobre el canal entero | J4 | 17,2 |

**n = 7** (tope 8). La variante de Para (M3B-06) no cuenta porque, con VT reajustado, el ajuste no depende de ella; si el matemático la cuenta,
n = 8. Lo de registro (sellos, corriente de la 3C, LJP, R_e, ruido, olor_Hz) va en `registro.json` y lo calibran los guiones del banco.

## 8. Registro, olor (J6), numéricas y coste (por la cola, servercasa; técnico)

**full-B** (`modelos/full-B/registro.json`, sellado; `banco/resultados/m3b/registro_full-B_opc-FASE2-LOCAL1_20261204-105833-91781a.json`):
- **3C:** gSello 0; Ibias −11 pA con ruido (≈ 0 sin ruido: EL ya da J2-V0); I_escalon 29 pA (frente a los 50–125 pA de la Patchy: solo informa); ruido s = 1,41 nS (DE 1,09 mV). z sin ruido: J2-V0 0,02 · J2-salto −0,86 · J2-meseta 0.
- **Salman:** **R_e = 0** (lo predicho: B2 da sola la carga rápida); J1-tau 5,06 ms (z −0,26); LJP 0 (J3-S −11,6 mV, z 0,12; con −13, z 2,43); gSello 0; R 736 MΩ.
- **Libre:** R 756 MΩ; Ibias_seki −6,2 pA; Ibias_A3n 9,4 pA; ruido_A3n s = 1,94 nS.
- **Sensibles** (regla del matemático, `sensibilidad_full-B_…-25c66e.json`): `dT_mV` y `Cm_uF_cm2` (detrás: γ, τm, s_k). VT no sale con la regla.
- **Numéricas:** paso a la mitad y deriva en reposo, pasan. **Coste:** 0,017 s de cálculo por célula y segundo simulado; 0,1 MB por célula.
- **J6** (`olor_full-B_…-d95d35.json`): olor_Hz 40 y 62 → 0 Hz; 124 → 24 Hz; **≥ 275 → ≈ 51 Hz (meseta)**. Queda olor_Hz = 275, **J6 = 50,2 Hz, z −2,04 (sin decidir)**.

**Por qué J6 se queda en 51 Hz (cuenta propia, sin datos; `familia-B-cuentas/f2/entrada_arbol.js` y la prueba con δ):**

| Corriente sostenida en el árbol | 160 pA | 320 pA | 640 pA | 1280 pA |
|---|---|---|---|---|
| pico Hanning, δ = 0,2 (full-B) | 14 Hz | 71 Hz | 179 Hz | 301 Hz |
| pico Hanning, δ = 0 | 68 Hz | 165 Hz | 255 Hz | 333 Hz |

- El modelo **sí** puede pasar de 83 Hz, pero necesita ≳ 300 pA en el árbol: el árbol real es grande (≈ 68 000 µm²) y su resistencia de entrada es baja (≈ 130 MΩ). La entrada de la copia de la red se satura antes (J6 igual con 414 y 6 441 Hz de olor). Eso es **de la red** (MISION §8, «la entrada que recibe cada Full»): va a `para-mision-4`.
- **δ (la pieza de J4) baja el techo:** con δ = 0 hacen falta la mitad de pA para lo mismo. **Tensión entre J4 (Salman, «tipo no verificado») y J6 (la Full in vivo)** a través del freno por disparo. Para que el torneo la juzgue con números, entrego un **segundo candidato, `full-B-sinJ4`** (δ = 0; §11).
- **Sensibilidad nueva (M3B-18):** tref 1 y 4 ms no cambian el ajuste (Σz² 0,73 y 0,79; `salida/sensibilidad_tref.json`).

## 11. Segundo candidato: `full-B-sinJ4`

Mismo modelo con **δ = 0** (sin la pieza puesta solo por J4). Ajuste (`salida/umbral_sinJ4_canal.json`): J3-S 0,01 · J4 −1,92 · J2-salto −2,00 ·
cota J3-3C −1,23 · **Σz² 9,2** (frente a 0,74 con δ). VT y EL iguales. La inactivación lenta sobre el canal entero se queda: con δ = 0 la pide la cota
J3-3C (sin ella, −4,9; Σz² 31,7), no solo J4. **Números de la neurona: 6.**

Registro (sellado; `registro_full-B-sinJ4_…-16c776.json`): 3C con ruido J2-V0 0,01 · J2-salto −0,79 · J2-meseta −0,40, I_escalon 22,5 pA;
Salman igual que full-B (R_e 0, LJP 0, J1-tau z −0,26, J3-S z 0,12). Sensibles: `dT_mV` y `gamma`. Numéricas: pasan.
**J6** (`olor_full-B-sinJ4_…-dee66e.json`): **olor_Hz 201 → J6 81,8 Hz, z −0,08 (converge)**: sin el freno de J4, la célula sí llega al pico de S6E con la entrada de la red.

**Cuál propongo como principal:** `full-B-sinJ4` (confirmado en M3B-25: es el único candidato de B). Cumple todos los rasgos de ajuste con |z| ≤ 2, J6 incluido; tiene un número menos y ninguna pieza que dependa solo de J4.
`full-B` va como segundo, con la pieza de J4, y se queda en J6 al borde (z −2,04). Los dos van al torneo, y el torneo decide (M3B-13 pide informar
también sin la pieza de J4).


**z oficiales del técnico (protocolo `banco/m3b/ajuste/salman_umbral.js`, el de los tramos de S-salman):**
- `full-B-sinJ4`: J4 = 0,001 mV/disparo, **z −1,93** (con mi protocolo, −1,92).
- `full-B`: J4 = 0,52 mV/disparo, **z −0,97**. Con mi protocolo de J4 había salido 1,05 (z 0,02). La diferencia es de protocolo: el mío tomaba barridos de +2 a +24 mV por encima del primer disparo; el oficial usa los empujes del examen. Con el oficial, la ventaja de δ en J4 es aún menor, lo que va en la misma dirección que M3B-25.
- Registro de `full-B-sinJ4`: sellado; olor_Hz 201,3 → J6 81,8 Hz (z −0,08); sensibles `dT_mV` y `gamma`.
- **Presupuesto de cola de B:** ≈ 29 de 60 corridas×semilla.

## 12. P4 rehecho (revisión del candidato, 2.ª ronda): no es fásica; tónica con ventana biestable

**Por qué estaba mal el P4 anterior:**
1. Se corrió con los parámetros de `full-B` (δ = 0,2), no con los del candidato (δ = 0).
2. La corriente en el árbol iba con un integrador propio, no con el del modelo.
3. Concluí «no hay tónico» de que la rama de puntos fijos fuera estable, pero eso **no excluye un ciclo de disparo coexistente**; con el reinicio tras el disparo, el voltaje medio baja y la inactivación lenta se recupera, así que el ciclo puede sostenerse.

**Cuentas nuevas**, con el código del modelo tal cual (banco aislado, bloque «andamiaje», sin registro ni ruido, 0 corridas de cola):
`familia-B-cuentas/f2/p4_tonico.js` → `salida/p4_tonico.json`; `familia-B-cuentas/f2/p4_biestable.js` → `salida/p4_biestable.json`.

| Corriente constante en el soma (6 s; últimos 2 s) | 25 pA | 30 | 32 | 35 | 40 | 60 | 120 |
|---|---|---|---|---|---|---|---|
| `full-B-sinJ4`, desde el reposo (Hz) | 0 | 8 | 35,5 | 66,5 | 96,5 | 166,5 | 269 |
| `full-B-sinJ4`, desde su punto fijo, alcanzado sin disparar (Hz) | 0 | **0** | **0** | **0** | 96,5 | 138,5 | 260,5 |
| soma en el punto fijo (mV) | −27,7 | −24,1 | −22,6 | −20,3 | (no hay) | — | — |
| `full-B` (δ = 0,2), desde el reposo (Hz) | 0 | 0 | — | — | 0 | 0 | 213,5 |

- **En el árbol** (corriente sináptica sostenida): `full-B-sinJ4` es tónica desde 150–200 pA (27 Hz con 200; 126 con 300; 208 con 500). `full-B` lo es solo con 500 pA (120 Hz).
- **Rampa lenta de 0 a 120 pA y vuelta** (`full-B-sinJ4`): primer disparo subiendo a 31 pA, último bajando a 39 pA. El disparo no persiste por debajo del arranque.
- **Lectura dinámica:**
  - En reposo es un nudo estable.
  - Con el soma despolarizado hasta ≈ −24 mV, el punto fijo sigue estable y no hay ciclo: callada.
  - Entre ≈ −24 y −20 mV en el soma (30–35 pA) **coexisten** el punto fijo despolarizado (sodio inactivado, como un bloqueo por despolarización) y un ciclo de disparo tónico.
  - Por encima (≥ 40 pA) el punto fijo desaparece y solo queda el tónico.
  - El tónico arranca con ≈ 8 Hz y sube muy deprisa (≈ 9 Hz/pA entre 30 y 40 pA).
- **Frase acotada:** «no ha salido fásica con `full-B-sinJ4` (condiciones: δ = 0, Runge-Kutta 4, sin registro ni ruido, corrientes constantes de 6 s en el soma de 5 a 120 pA y en el árbol de 20 a 500 pA, disparos en los últimos 2 s)». **`full-B` sí es fásica hasta 60 pA en el soma y 300 pA en el árbol**, y deja de serlo con 120 y 500 pA: lo que la hacía fásica era δ, la pieza de J4 que no se admite.

**Qué cambia para H3** («calla en reposo; ráfaga graduada ante una subida rápida; disparos sueltos de ruido con una meseta mantenida»):
- Se mantiene: calla en reposo; el umbral sigue al voltaje (sodio disponible) y la célula callada aguanta despolarizaciones mantenidas hasta ≈ −24 mV en el soma.
- **No se mantiene como célula fásica:** por encima de ese nivel, el candidato dispara en tónico sostenido, de 8 a más de 250 Hz, y tiene una ventana biestable. La versión fásica de H3 solo la daba el freno por disparo δ, que no se admite (M3B-25).
- Si la meseta de la 3C cae en la ventana biestable o en el tónico (I_escalon 22,5 pA en el registro, por debajo de los ≈ 30 pA del arranque sin ruido), lo dirá el bloque B. No lo miro.

**Montaje completo con el integrador nuevo** (técnico, `registro_full-B-sinJ4_…b17768`): registro sellado; J3-S z 0,11; J1-tau 5,06 ms (z −0,26); olor_Hz 192,2 → J6 81,6 Hz (z −0,09); sensibles `dT_mV` y `gamma`; numéricas pasan (desfase mediano 0,07 ms, 0,07 mV); **coste 0,031 s de cálculo por célula y segundo simulado, 0,12 MB por célula**; Salman-umbral (semilla 9401): J4 0,0007 mV/disparo. **Presupuesto de cola de B: 33 de 60.**

- **Nota sobre `ajustado_con`:** J2-meseta se usó para fijar la corriente de la 3C en mis cuentas del umbral (como hace el guion del registro), aunque no figure en `ajustado_con`; no cambia los pliegues (el bloque B ya cuenta como usado).

## 9. Lo que me tumbaría todavía (para el torneo)

1. **El electrodo:** si la carga rápida de Salman fuera el filtro o la pipeta (datos-que-faltan n.º 1 y 10), lo pasivo se queda con la 3C (n = 1) y la geometría.
2. **Que Salman no sea la Full** (M3B-13): J1 completo, J3-S y J4 son de Salman. Sin ellos, B2-s solo se apoya en la 3C y la geometría; VT, δ y las dos elecciones quedarían sin dato.
3. **La robustez y A2-grad** (bloques R y A): un arranque brusco del tónico y la ventana biestable podrían dar una respuesta de casi todo o nada ante el olor. Lo decide el torneo.

## 10. Rastro

- Cuentas sin cola: P3, D1, D2, umbral, sensibilidad y P4 en servercasa con nice (≤ 6 procesos); 0 corridas×semilla de cola hasta el registro.
- Un intento de búsqueda mía (grep) habría tocado `modelos/full-v3` y planes de A y C; lo bloqueó el control de permisos y **no se leyó nada** de ahí.
