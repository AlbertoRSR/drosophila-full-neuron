# V3 · Sodio desplazado sobre la base de V6 (matemático, 27/11/2026)

*PLAN-2 §P2-44. Coautor: biólogo (`informes/biologia-v3-sodio.md`, márgenes; `informes/biologia-v6.md` §6). Marcas: 🟢 medido · 🟡 figura · ⚪ supuesto.*

**Siglas:**
- h∞, s∞: fracción del sodio no inactivada (rápida, lenta);
- dh, ds: desplazamiento de su V½ (+ = a la derecha);
- k_h: pendiente de h∞;
- A = h∞ · s∞: sodio disponible;
- meseta: voltaje sostenido de la zona con el escalón de la 3C (≈ −43 mV en V6).

## 1. Cuenta barata, sin simular (`matematicas/v3_disponibilidad.py`)

| Variante | A(−65) | A(−43) en equilibrio | frente a V6 | g_Na con el mismo sodio sostenido que V6 |
|---|---|---|---|---|
| V6 (O'Dowd −40/6 × Wang −44,5/5,6) | 0,96 | 0,270 | 1 | 60 |
| dh +5 / +10 / +15 | 0,97 | 0,343 / 0,389 / 0,413 | ×1,27 / 1,44 / 1,53 | 47 / 42 / 39 |
| dh −5 / −10 | 0,94 / 0,90 | 0,181 / 0,103 | ×0,67 / 0,38 | 90 / 157 |
| ds −5 / −10 | 0,93 / 0,85 | 0,149 / 0,071 | ×0,55 / 0,26 | 109 / 229 |
| ds +5 | 0,97 | 0,405 | ×1,50 | 40 |
| k_h 4 / 9,7 | 0,97 / 0,91 | 0,294 / 0,250 | ×1,09 / 0,93 | 55 / 65 |
| h de Ping (−48,3/6,1) 🟢 | 0,92 | 0,128 | ×0,47 | 126 |
| TEH1 (h −51,7/5; s −60,2/5) 🟢 | 0,68 | 0,0046 | ×0,017 | 3 490 |

**Qué sale de la cuenta:**
1. **El signo cambia.** V6 ya se pasa de excitable (154 disparos en 3 s; 171–209 Hz en la red). Desplazar la inactivación a la DERECHA (el margen 0…+10 del biólogo) deja MÁS sodio en la meseta (×1,27–1,44): empeora. Lo que puede ayudar es desplazar a la IZQUIERDA (dh −5…−12, ds −5…−16). Los dos extremos están medidos: TEH1 🟢 y la lenta de DUM 🟢.
2. **La pendiente k_h casi no cuenta a −43 mV** (×0,93–1,09 entre 4 y 9,7). El argumento de la pendiente (`biologia-v3-sodio.md` §0.5) valía a −24 mV, la meseta de la misión 1; con los cimientos nuevos deja de pesar.
3. **Identificabilidad.** En la meseta sostenida solo cuenta, a primer orden, el producto g_Na · A(V_meseta): g_Na y el desplazamiento no se separan con la parte tardía de la 3C. Se separan con el ARRANQUE: desde −65, A ≈ 0,9–0,97 en casi todas las variantes, así que la ráfaga inicial (primer disparo, altura) la decide g_Na solo. Una V6 «con desplazamiento a la izquierda y g_Na alto» y una «sin desplazar y con g_Na bajo» dan la misma meseta, pero distinto arranque. **Ésa es la prueba que distingue V3 de la criba de g_Na de V6.**

## 2. Predicción (escrita ANTES de correr; pizarra `n-20261127-0022-matematico-v3-hipotesis`)

Base: V6 central (R 200, g_Na 60, g_Kdr 150), 3C con I_ΔV, 3 s, 3 semillas.

- **P1 · Orden de los recuentos** (los mismos que el de A(−43)): TEH1 < ds −10 < dh −10 < ds −5 < dh −5 < V6 (154) < dh +10.
  - Me tumba: si un desplazamiento a la derecha da menos disparos que V6, o si el orden se invierte en dos pares o más.
- **P2 · Pendiente:** k_h 9,7 da los mismos disparos que V6 ± 15 %.
- **P3 · Pareja de equivalencia** (g_Na 60 con dh −10, frente a g_Na 23 sin desplazar; mismo g_Na·A(−43)):
  - disparos después de 1 s iguales ± 30 %;
  - la desplazada arranca antes (primer disparo más temprano) y con más altura en el soma.
  - Me tumba: diferencia > ×2 en lo tardío (entonces no basta el primer orden y la τ de entrada lenta cuenta tanto como la V½).
- **P4 · Dónde estará la solución** (4–16 disparos en 3 s, que hace R4 de verdad): en g_Na · A(−43) ≈ 2–6 (V6 = 16), o sea dh ≈ −10…−15 o ds ≈ −8…−12 a g_Na 60. Es la menos segura: depende de dónde se apaga la meseta, que dirá la criba de g_Na 30 del banco.

## 3. Plan (primera tanda: 10 de 60 simulaciones)

Necesita las opciones `para_dh/kh/ds/ks` en `v6.js` (pedidas al técnico, apagadas por defecto).

Las 10 corridas:
1. dh +10
2. dh −5
3. dh −10
4. ds −5
5. ds −10
6. TEH1
7. k_h 9,7
8. g_Na 23 sin desplazar (la pareja de dh −10)
9. TEH1 con g_Na 120
10. dh −10 con g_Na 120

Después, la red (X4) con las 2 mejores, y ampliar si el mejor cae en un borde (L-33).

**Declaración (§C):** barrido EXPLORATORIO, no calibración.

## 4. Tanda 1: resultados (10 corridas; 3C con I_ΔV ≈ 116–119 pA, 3 s, 3 semillas; `banco/registros/m2/v3/puntuacion_tanda1.json`)

Referencia V6 central con 3 semillas (banco): 154 / 131 / 121 disparos, 45 / 22 / 8 tras 1 s.

| Candidato | Disparos (3 semillas) | Tras 1 s | Primer disparo (s) | Altura en el soma (mV) | Rasgos | D |
|---|---|---|---|---|---|---|
| **g_Na 23 sin desplazar** (pareja de dh −10) | **7 / 7 / 8** | 4 / 4 / 3 | 0,11 / 0,13 / 0,09 | 16,8 / 14,1 / 14,5 | **5/6** (R6 ✗ por 0,5 mV) | 4,51 |
| dh −5 | 37 / 41 / 29 | 14 / 15 / 7 | 0,03–0,05 | 15,5–17,5 | 5/6 (R4 ✗) | 3,60 |
| ds −10 | 84 / 68 / 53 | 32 / 21 / 7 | 0,03–0,04 | 17–20 | 5/6 (R4 ✗) | 4,29 |
| ds −5 | 122 / 113 / 90 | 46 / 34 / 16 | 0,02–0,04 | 16–17 | 5/6 (R4 ✗) | 4,67 |
| dh +10 | 148 / 112 / 100 | **0 / 10 / 1** | 0,02–0,03 | 15–17 | 5/6 (R4 ✗) | 6,86 |
| k_h 9,7 | 154 / 138 / 130 | 14 / 22 / 6 | 0,03–0,04 | 19–21 | 5/6 (R4 ✗) | 8,66 |
| dh −10 con g_Na 120 | 22 / 20 / 20 | 11 / 12 / 6 | 0,02–0,04 | 13–19 | 4/6 (R1 ✗: dispara antes del escalón) | 4,08 |
| dh −10 | 0 / 0 / 0 | — | — | — | 3/6 | 2,37 |
| TEH1 (solo inactivación) | 0 / 0 / 0 | — | — | — | 3/6 | 2,45 |
| TEH1 (solo inactivación) con g_Na 120 | 0 / 0 / 0 | — | — | — | 3/6 | 2,18 |

(D, con la distancia ya en ΔV, §8 de `matematicas-puntuacion.md`.)

**Predicciones, una a una:**
- **P1 (orden por A en equilibrio): falla en parte.** El orden observado es TEH1 = dh −10 (0) < dh −5 (37) < ds −10 (68) < ds −5 (113) ≈ dh +10 (112) < V6 (131) ≈ k_h 9,7 (138).
  - El desplazamiento de la LENTA vale mucho menos de lo que decía la cuenta: con τ de entrada ≈ 3,6 s, en un escalón de 3 s s nunca llega a su equilibrio. La cuenta en equilibrio es errónea para s; vale para h, que entra en ms.
  - **dh +10 da MENOS disparos que V6, no más:** dispara en ráfaga en el primer segundo y se calla (0–10 tras 1 s; meseta −19,6 mV). Es bloqueo por despolarización: con más sodio disponible, la meseta sube hasta donde todo se inactiva. Lo que me tumbaba P1 ha pasado: **la derecha no es simplemente «más excitable»**.
- **P2 (k_h no cuenta): se cumple.** 138 frente a 131 (+5 %).
- **P3 (pareja de equivalencia): falla.** g_Na 60 con dh −10 da 0 disparos y g_Na 23 sin desplazar da 7–8. El primer orden g_Na·A no basta: dh también cambia la ventana de activación e inactivación cerca del umbral, no solo cuánto sodio queda.
- **P4 (solución en dh −10…−15 a g_Na 60): falla.** El paso de muchos a ninguno está entre dh −5 (37) y −10 (0), y es muy brusco.

**Lo nuevo y lo importante:**
1. **g_Na 23, sin desplazar el sodio, da la 3C en número y en tiempo:** 7–8 disparos (real 8), 3–4 tras 1 s (real 4), primer disparo a 0,09–0,13 s (real 0,085). Cumple R1–R5. Falla R6 por 0,5 mV (14,5 frente a ≥ 15), que está dentro del error de la altura (3 mV), pero R6 es de sí o no y no se le aplica.
   - Está por DEBAJO del borde de la criba de V6 (g_Na 30–120). **Por la regla de los bordes (L-33), la criba de V6 tiene que bajar a g_Na 15–25.** Se lo paso al banco y al biólogo.
2. **V3 no hace falta para el número de disparos.** Con g_Na bajo sale sin desplazar nada. V3 sigue abierta para lo que la criba no da (A2 en la red, R6). Desplazar h a la izquierda entre −5 y −10 es otra forma de llegar a la misma franja, y es muy sensible (+5 mV cambian de 37 disparos a 0).

**Tanda 2 (5 corridas):**
- dh −6, −7 y −8 a g_Na 60, para localizar la franja del desplazamiento;
- g_Na 23 y dh −5 en la red (A1–A3), porque A manda.

## 5. Tanda 2: resultados (5 corridas; 3C como en la tanda 1, y la red con `integrar.js`, `FULL_TIPOS=b`, olor de 2 s, semilla 12345, `puntuacion_red.js --criba`)

**3C** (`banco/registros/m2/v3/puntuacion_tanda2.json`):

| Candidato (g_Na 60) | Disparos | Tras 1 s | Altura en el soma (mV) | Rasgos |
|---|---|---|---|---|
| dh −5 (tanda 1) | 37 / 41 / 29 | 14 / 15 / 7 | 15,5–17,5 | 5/6 (R4 ✗) |
| dh −6 | 23 / 22 / 18 | 9 / 8 / 6 | 16,8–18,0 | 5/6 (R4 ✗, por poco) |
| **dh −7** | **9 / 11 / 10** | 5 / 7 / 2 | **11,5–14,0** | 5/6 (**R6 ✗**) |
| dh −8 | 4 / 1 / 3 | 2 / 1 / 1 | 7,6–10,0 | 4/6 |

**Red** (`banco/registros/m2/v3/red_tanda2.json`):

| Candidato | Reposo (A1) | Pico de la media (A2) | A3 | LN en reposo (A4, medida 5) |
|---|---|---|---|---|
| g_Na 23 sin desplazar | 0,0 Hz ✓ | **9,3 Hz** ✗ | ✗ | 8,1 Hz ✗ (fuera de 1,8–7,4: la Full callada) |
| dh −5 | 0,0 Hz ✓ | **163 Hz** ✗ | ✗ (0 Hz ya a 0,3 s: ráfaga de < 0,3 s y silencio) | 7,1 Hz ✓ |

**Lectura:**
1. **R4 y R6 tiran en contra.** Al quitar sodio disponible (bajando g_Na o con dh a la izquierda) bajan a la vez el número de disparos y su altura en el soma. La 3C real tiene pocos disparos y ALTOS (8 de ≈ 28 mV). En esta familia, 4–16 disparos van con ≤ 14,5 mV, y ≥ 15 mV con ≥ 18 disparos. La franja que cumple los dos, si existe, está en dh ≈ −6,5 (≈ 15 disparos de ≈ 15 mV): muy estrecha.
   - **Requisito ⚪ que sale:** para tener la 3C con este árbol, la Full necesita algo que separe CUÁNTOS disparos (sodio disponible en la meseta) de CUÁN ALTOS (sodio al arrancar cada disparo, o una zona más cerca del soma). Con las curvas de Para que hay, una sola V½ no lo hace.
2. **En la red pasa lo mismo, pero con A2:** g_Na 23 se queda en 9 Hz y dh −5 se pasa (163 Hz). Las dos se callan después (A1 ✓; dh −5 dura < 0,3 s, más corto que S6E, por eso A3 ✗). El A2 de 84–100 Hz cae entre las dos: dh −6/−7 en la red es la prueba siguiente.
3. Con g_Na 23, las LN de la red en reposo dan 8,1 Hz: es lo ya conocido de la Full callada (P2-33, P2-40), no de V3.

**Tanda 3 (4 corridas, en cola tras V8 tanda 1):**
- dh −6,5 en la 3C;
- dh −6, −6,5 y −7 en la red.

## 6. Tanda 3: resultados (5 corridas; `banco/registros/m2/v3/red_tanda3.json`, `puntuacion_tanda3.json`)

**Red** (1 semilla, `--criba`):

| dh (g_Na 60) | Reposo (A1) | Pico de la media (A2) | A3 | LN en reposo (A4.5) |
|---|---|---|---|---|
| −5 | 0 ✓ | 163 ✗ | ✗ | ✓ |
| −6 | 0 ✓ | 156 ✗ | ✗ | ✓ |
| −6,5 | 0 ✓ | 142 ✗ | ✗ | ✓ |
| **−7** | 0 ✓ | **100 ± 31** (≈, compatible) | ✗ | ✓ |
| g_Na 23, sin desplazar | 0 ✓ | 9 ✗ | ✗ | ✗ (8,1) |

**3C:**
- dh −6,5: **17 / 17 / 14** disparos (mediana 17: R4 ✗ por UNO), 3–8 tras 1 s, altura 14,5–16,8 (mediana 15,8: R6 ✓), primer disparo 0,04–0,06 s.
- dh −6,5 con la zona en banda 20–66,5 µm: **0 disparos**.

**Lectura:**
1. **En la red, A2 cae hacia dh −7** (100 Hz; −6,5 da 142). Pero **A3 falla en todas**: la respuesta dura menos de 0,3 s (0 Hz a 0,3 s, cuando S6E tiene 12). La Full de esta familia hace una ráfaga más corta que la real.
2. **En la 3C, R4 y R6 casi se tocan en dh −6,5** (17 disparos y 15,8 mV) y se separan en −7 (10 disparos y 12,3 mV). La franja que cumpliría los dos es de ≈ 0,25 mV de dh: un ajuste fino, frágil y no un rasgo robusto del modelo. Mismo requisito ⚪ que en la tanda 2.
3. **Acercar la zona (banda 20–66,5 µm) apaga la célula:** la zona es más pequeña, así que con la misma densidad lleva menos sodio total. No separa altura y número: quita excitabilidad. Haría falta compensar g_Na y, en ese caso, el número de disparos vuelve a mandar. No lo sigo dentro de V3; si hace falta, es de V6 (zona) con g_Na reescalado.
4. **Lo que V3 no resuelve y pasa a V8:**
   - A3 (ráfaga más larga en la red);
   - separar número y altura (la τ de recuperación de h, ya en V8 desde la tanda 2).

**Tanda 4 (2 corridas):** dh −6,75 en la 3C (¿R4 y R6 a la vez?) y dh −7,5 en la red (¿A2 dentro?).

## 7. Tanda 4 (2 corridas)

- **dh −6,75, 3C:** 11 / 14 / 11 disparos, 2–7 tras 1 s, altura 10,4 / 11,4 / 17,3 mV (mediana 11,4), primer disparo 0,06–0,09 s. Rasgos 5/6: R4 ✓, R6 ✗.
- **dh −7,5, red:** A1 ✓, pico de la media 42 Hz (A2 ✗), A3 ✗.

**Cierre de lo que V3 sola puede decir (22 de 60):**
- **3C:** con un solo desplazamiento de h no hay ningún punto que cumpla R4 y R6 a la vez. Entre dh −6,5 (17 disparos, 15,8 mV) y −6,75 (11 disparos, 11,4 mV) la altura cae más deprisa que el número.
- **Red:** A2 entra hacia dh −7 (100 Hz; −7,5 ya da 42). A3 no sale con ninguno: la ráfaga dura < 0,3 s.
- **Frase (MISION §3.6):** «no ha salido con un desplazamiento solo de la V½ de h (dh −10…+10, g_Na 23–120) sobre V6: R4 y R6 no se cumplen juntos, y en la red A3 falla en todos». No es «no puede»: V8 combina el desplazamiento con la lenta, la R y la τ de recuperación (ver `matematicas-v8.md`).

## 8. TEH1 completo: ¿con qué g_Na hay reposo único en −65 mV? (P2-63 (1); sin simular)

*Guion: `matematicas/teh1_biestable.js` → `banco/registros/m2/teh1_biestable.json`. Solo estados estacionarios del motor 3 (el mismo Newton del despeje del pasivo).*

**Método:**
- Célula: `candidatos/v6-teh1` (Para + TEH1 de Wang 2013 🟢), en el contexto de la red (EK −90), con g_Kdr = 2,5·g_Na.
- τ_fuga (= Rm en kΩ·cm², con Cm 1) en valores biológicos: 8 y 13 (las PN miden 8–26, Gouwens 2009 🟢) y 29 (V6-TTX, P2-53).
- E_fuga, despejada para que el reposo caiga en −65.
- Curva I–V estacionaria con el soma fijado, de −90 a −20 mV: cada cero es un equilibrio. Hay reposo único si el único cero está en −65.
- R de entrada: la pendiente de la I–V en −65 mV (con el sodio encendido).

| τ_fuga (Rm) | g_Na 10 | 15 | 20 | 23 | 30 | 45 |
|---|---|---|---|---|---|---|
| 8 ms | único (R 148) | único (171) | **único (208)** | **único (245)** | único (477) | biestable |
| 13 ms | único (196) | único (254) | único (412) | único (771) | biestable | biestable |
| 29 ms | único (434) | en el límite (pendiente ≈ 0) | biestable | biestable | biestable | biestable |

**Resultado:**
1. **El g_Na crítico depende mucho de la Rm:** ≈ 30–45 nS/pF con Rm 8, ≈ 23–30 con Rm 13 y ≈ 15 con Rm 29. Cuanta más Rm, menos fuga hay para contrarrestar la corriente de ventana del sodio de TEH1.
2. **Sí hay un g_Na útil con solución:** con Rm 8 kΩ·cm² (el borde bajo de las PN) y g_Na 20–23, el reposo en −65 es único y estable (pendiente mínima 3,8–4,5 nS) y la R de entrada es 208–245 MΩ, dentro del margen del cimiento (175–250). **TEH1 completo vuelve a la criba** con esa combinación.
   - **Dos avisos:**
     - Esa R incluye la ventana del sodio, que sube la R. Con la convención «R con TTX» de V6-TTX (P2-48), la R pasiva con Rm 8 es ≈ 150 MΩ, por debajo del margen (y del 160 de sensibilidad).
     - La pendiente es pequeña: la célula está cerca de la biestabilidad, y su R se dispara con poco g_Na más (R 477 con g_Na 30).
3. **Frase corregida** (MISION §3.6): «con TEH1 completo y reposo −65 mV, el reposo es biestable si g_Na ≥ 15 con Rm 29 kΩ·cm², g_Na ≥ 30 con Rm 13, o g_Na ≥ 45 con Rm 8 (demostrado en estado estacionario)». **No** «no puede salir con TEH1 completo» sin más: con Rm 8 y g_Na 20–23 sí hay reposo único.

### 8.1 Barrido de P2-64: Rm 9–13 × g_Na 12–23, con R «con TTX» (`banco/registros/m2/teh1_p2-64.json` y `teh1_p2-64b.json`)

- **R con TTX** (sin sodio, en su propio reposo; convención de V6-TTX, P2-48): **no depende de g_Na**, porque sin sodio en reposo solo cuentan la fuga y los potasios, cerrados. Sube con la Rm:
  | Rm (kΩ·cm²) | 8 | 9 | 10 | 11 | 12 | 13 | 20 | 23 | 26 |
  |---|---|---|---|---|---|---|---|---|---|
  | R con TTX (MΩ) | 120 | 125 | 130 | 135 | 139 | 143 | 170 | **181** | **191** |
- **Con Rm 9–13: ningún punto llega a 175 MΩ**, aunque todos los g_Na 12–23 dan reposo único. Dentro de la rejilla pedida no hay ninguno útil.
- **Fuera de la rejilla (Rm 20–26), sí hay puntos con R con TTX 175–250 y reposo único:** Rm 23 y 26 con g_Na 12 y 15. Con g_Na 18 ya son biestables (Rm 23 y 26).
  - **Pegas, las dos serias ⚪:**
    - están en el filo de la biestabilidad (pendiente mínima de la I–V 0,5–2,3 nS);
    - con el sodio encendido, la R de reposo sube a 400–1 300 MΩ, ×2–6 la del cimiento. Medida como Salman, saldría fuera de todo.
  - Además, g_Na 12–15 está por debajo de los g_Na que dan disparos en V6 (el mejor sin desplazar es 23), y con TEH1 queda todavía menos sodio disponible: lo más probable es que no disparen.
- **Lo que hago (orden de P2-64):** como sí sale algún punto, dejo preparados 3 candidatos para cribar con 3 semillas cuando vuelva el PC, con cargo a V3 (`banco/registros/m2/v3/cola_teh1c.txt`): `v3_teh1c_R181_na12`, `v3_teh1c_R181_na15` y `v3_teh1c_R191_na12`. Usan `R_con_ttx: true`, y el despeje del pasivo pone el reposo en −65.
- **Predicción:** 0–2 disparos en la 3C (R4 ✗) y R con sodio > 400 MΩ. Me tumba que alguno dé 4–16 disparos.
- **Frase, si se confirma:** «con TEH1 completo, reposo −65 y R con TTX en 175–250 MΩ, el reposo solo es único con g_Na ≤ 15 (Rm 23–26), y ahí la célula queda al filo de la biestabilidad y con R con sodio de 400–1 300 MΩ (demostrado en estado estacionario); con g_Na ≥ 18 es biestable».

**Cierre (P2-65, director, 27/11 10:10):** los 3 candidatos v3_teh1c **no se corren** (`banco/registros/m2/v3/cola_teh1c.txt` queda marcado «NO SE CORRE»). Frase (MISION §3.6, demostrada en estado estacionario): **«no puede salir TEH1 completo con reposo −65 mV y R de entrada en el cimiento a la vez con y sin TTX: o la R pasiva queda < 175 MΩ, o la R con sodio pasa de 400 MΩ, o el reposo es biestable»**. TEH1 sigue vivo como TEH1-s, solo en s∞ (V6).
