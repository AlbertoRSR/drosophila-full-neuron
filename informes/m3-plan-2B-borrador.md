# M3 · Fase 2B · BORRADOR del plan de la Full «física» (ingeniero, 28/11/2026)

> **HISTORIA.** Sustituido por `informes/m3-plan-2B.md` (plan definitivo, con M3-05). No se usa.

*Preparación, no decisión. Solo vale si `ramaFase1()` (`banco/f3/puntuacion_directa.js`) da «no pasa». Si sale 2B, el revisor lo revisa ANTES de empezar (MISION §8). Escrito mientras corre la Fase 1, sin simular y sin lanzar nada. Las cuentas que salen aquí son de estado estacionario (`ingenieria/m3_f2_tabla.js` → `m3_f2_tabla.json`; `m3_despues_montaje.js`; `m3_pliegue_v2.js`), con la célula de la entrega v2 (R ≈ 200 MΩ, Rm uniforme). **Se rehacen después de F1**, porque F1 cambia la membrana.*

**Siglas.** F1–F4: pasos de la Fase 2B (MISION §3). Rm: resistencia de la membrana por superficie. Ri: resistencia interna. Cm: capacidad por superficie. R: resistencia de entrada en el soma. τ: constante de tiempo. h·s: sodio disponible (inactivación rápida × lenta). V½: voltaje de la mitad de una curva. s1, s2: las dos partes de la inactivación lenta (81 % con τ 161 ms ⚪; 19 % con τ 3,58 s). KCNQ: un potasio lento que abre al despolarizar. A1/A2-r/A2-g/A3-n, R1–R8: exigencias de MISION §2.1. «Corrida»: corridas × semillas, las cuenta `banco/presupuesto.js`.

## 0. Lo que cambia tras la 0.7 y el montaje de B-fiel

1. **Lo que manda es el sodio de la zona tramo a tramo, no el del soma.** Con el soma a −45,3, el 78 % del sodio que queda está en las primarias lejanas (100–150 µm, a −57 mV). Un escalón en el soma solo las sube 9 mV. Por eso el TEH1 no dispara desde −45,3 aunque conserve un 23 % del sodio (`m3-estado-estacionario.md` §11). **Toda tabla de la 2B lleva la columna por tramos** (sodio disponible y cuánto sube cada tramo con el estímulo de la prueba).
2. **El pliegue de la I–V del soma es necesario, no suficiente.** En cada tabla de umbral se añade la cuenta «corriente de sodio regenerativa del tramo frente a la carga». Y solo cuentan puntos convergidos (`m3_pliegue_v2.js`).
3. **La R de la 3C y la de Salman no caben en una sola membrana.** La meseta real de la 3C (R8 −23,6 ± 0,4 mV con 100 pA) pide una R efectiva de ≈ 217 MΩ a −45,3. Salman: mediana 46, 67 ± 33 MΩ (34–116), y la regla z pide ≤ 133. Ninguna R única cumple las dos. **Se escribe ya, antes de F1:** si F1 se ajusta a Salman (que es pasivo y viene de 7 células), **R8 fallará por construcción**. Es lo que manda MISION F4: la 3C es comprobación, no molde. No se compensa.

## 1. F1 · Membrana (≤ 40 corridas)

**Datos (🟢, `m3-investigador-salman-pasivo.md`):**
- Dos tiempos en 7 de 7 células: rápida 1,8 ms (1,0–2,9 en 5 de 7), con el 70 ± 9 %; lenta 43 ms (20–112).
- R: mediana 46, 67 ± 33 MΩ.
- Lineal: R de los escalones positivos / R de los negativos = 1,00 ± 0,08.
- **Solo N7 y n10 (quizá N9) exigen una membrana no uniforme.** N6 y N8 caben con Rm uniforme.
- N4: la conductancia que baja la R invierte a ≈ −84 mV (corregido): es membrana hacia el potasio, no pipeta.

**Bibliografía (`m3-investigador-lecturas.md`):** Gouwens y Wilson 2009 dicen que el soma de una PN aislada es **poco** conductor. Es decir, en mosca **no hay apoyo** para «soma más permeable» ⚪, y el único dato va en contra. Ravenscroft 2020: Para lejos del soma 🟢.

**Variantes (se calculan las tres, contra la misma tabla; aviso del investigador: dos exponenciales no prueban por sí solas la no uniformidad):**

| Variante | Qué cambia | Grados de libertad | Apoyo |
|---|---|---|---|
| **F1-U** (control) | Rm uniforme; se despeja Rm (y E_fuga) para la R mediana de Salman | 1 (+ E_fuga) | Gouwens: Rm uniforme en PN 🟢 de origen; en la Full ⚪ |
| **F1-T** | Rm menor en tronco y primarias (20–150 µm, donde está Para), no en el soma; Rm del árbol mayor | 2 (Rm_zona, Rm_árbol) | ⚪; no contradice a Gouwens (deja el soma como está) |
| **F1-S** | Rm menor en soma y cuello (≤ 20 µm) y tronco (lo que dice MISION F1) | 2 | ⚪ y **en contra** del único dato de mosca: se declara así |

En todas, la fuga va **hacia el reposo / E_K** (N4 🟢), nunca hacia 0 mV. Cm de 0,77 a 1 y Ri de 103 a 266 Ω·cm, dentro de margen, como sensibilidad, no como ajuste.

**Paso 1 — cálculo pasivo sin cola (0 corridas).**
- El árbol de la 7178 (283 compartimentos) es lineal en pasivo. La respuesta a un escalón en el soma sale de los autovalores de la matriz del árbol (283 × 283), en segundos en el servidor.
- Protocolo de Salman: −100 y −50 pA, 500 ms, sobre 0 y sobre −60 pA, con filtro de 1 kHz.
- Cálculo de R, τ rápida, τ lenta y % rápida.
- Identificación: 2 incógnitas (Rm_cerca, Rm_lejos) con 3 datos (R, τ lenta, % rápida); la τ rápida queda como comprobación fuera de muestra.
- **Reparto célula a célula:** con la misma geometría, ¿qué intervalo de Rm_cerca reproduce de 34 a 116 MΩ? Si una sola Rm_cerca no cubre N6 y N7 a la vez, se dice.
- Guion: `ingenieria/m3_f1_pasivo.py` (numpy, `-I`, `nice`).

**Objetivo medible (escrito antes; σ del investigador):**
- R: z ≤ 2 frente a 67 ± 33.
- τ lenta: z ≤ 2 frente a 43 ± 32.
- % rápida: z ≤ 2 frente a 70 ± 9.
- τ rápida: z ≤ 2 frente a 1,8 ± 1 (filtrada).
- Dos tiempos (ΔAIC > 10) y linealidad.
- Además: la subida de la 3C «en dos tiempos» (forma normalizada, no la R) y **A1 en la red**.

**Paso 2 — pocas corridas** (las dos mejores de F1-U/T/S frente a la v2):
- A1 en la red: 3 semillas × 2 = 6.
- C con el protocolo de Salman y el sodio de la v2: 3 × 2 = 6.
- Subida de la 3C (B-ΔV, 100 pA): 3 × 2 = 6.

Total ≈ 18 de 40, con margen para un quitar y poner (la variante sin la zona permeable).

**Predicción ⚪ (antes):** con F1-T o F1-S, R ≈ 50–110 MΩ.
- El ruido sináptico despolariza menos → A1 se mantiene.
- La corriente que despolariza la zona por la entrada de la red cambia menos de lo que dice la R, porque las sinapsis están en las ramas (la resistencia que importa es la de transferencia rama → zona, no la del soma). Se calcula en el paso 1 y se da junto a la R.
- A2 con el sodio de la v2 bajará (transitorios más pequeños).

## 2. F2 · Sodio sin interruptor (≤ 150 corridas)

**Tabla de regla 4.9, ANTES de cribar** (célula v2, R ≈ 200, Rm uniforme, g_Na 60 / Kdr 150; E_fuga reajustado a reposo −65,0; `m3_f2_tabla.json`). **Se rehace sobre la membrana de F1, y se añade la columna por tramos.**

| Opción | h·s en la zona a −65 | Robustez: cambio con reposo −62 / −68 | h·s zona, soma a −45,3 | ¿Estable a −45,3? (R efectiva) | Pliegue en equilibrio desde −65 | Escalón con la s congelada desde −65 |
|---|---|---|---|---|---|---|
| TEH1 (v2) | 0,712 | **−10,8 % / +9,0 %** ✗ | 0,231 | sí (186 MΩ) | **no hay** (detector de transitorios) | +55,5 pA |
| **(i)** s∞ de Wang −44,5/5,6 | 0,960 | −1,5 / +1,0 ✓ | 0,618 | **no** (−78 MΩ) | −49,3 mV, +52,2 pA (dispara seguido) | +45,6 |
| **(ii)** V½ −49,5 | 0,927 | −2,7 / +2,0 ✓ | 0,541 | **sí (433 MΩ, muy empinada)** | **no hay** | +46,8 |
| **(ii)** V½ −39,5 | 0,975 | −0,9 / +0,7 ✓ | 0,747 | **no** (−30 MΩ) | −51,1 mV, +47,5 pA | +45,2 |
| **(iii)** τ de s1 × 3 o sin s1 | = la opción de partida | = | = | = | = | = (solo cambian los tiempos) |
| **(iv)** Wang + KCNQ 0,4 nS/pF ⚪ | 0,959 | −1,5 / +1,1 | 0,641 | no (−360) | −47,8, +61,2 | +51,9 |
| **(iv)** Wang + KCNQ 1,2 nS/pF ⚪ | 0,957 | −1,5 / +1,1 | 0,657 | **sí (688)**, con el pliegue a −43,2 (margen de 2 mV) | −43,2, +87,4 | +66,0 |

**(iii), los tiempos** (s relativa tras una ráfaga a s∞ ≈ 0):

| | tras 0,2 s | tras 1 s |
|---|---|---|
| s1 161 ms | 0,41 | 0,15 |
| s1 × 3 (484 ms) | 0,72 | 0,25 |
| sin s1 | 0,95 | 0,76 |

Con τ × 3 la ráfaga deja de cortarse a los ≈ 0,15 s (S3): **es la pieza de quitar y poner de A3-n** (F3).

**Lectura de la tabla:**
- **Solo el TEH1 falla la robustez** (por poco: 10,8 % > 10 %). Todas las s∞ tipo Wang la pasan con holgura.
- **(i) y (ii) −39,5 tienen pliegue en equilibrio: son de disparo seguido** (F–I graduada, lo que pide A2-g), pero el reposo −45,3 de B-fiel les es inestable. En B-fiel no se pueden tener quietas: R1/R2 fallan allí (así salió el control Wang en el montaje: brotes en la espera).
- **(ii) −49,5 es el único punto** con robustez, estable a −45,3 y sin pliegue en equilibrio. El riesgo: sin pliegue vuelve a ser un detector de transitorios, como el TEH1 (riesgo de interruptor; A2-g).
- **(iv) necesita ≈ 1,2 nS/pF de KCNQ ⚪** (sin densidad medida en LN) y deja un margen de 2 mV.

**Objetivo medible (escrito antes):**
- **A2-r:** las 4 Full responden (pico ≥ 40 Hz) en ≥ 90 % de las semillas, cada una por separado.
- **A2-g:** la 115447 entre el 40 % y el 100 % de la media de las otras tres.
- **A1** se mantiene (≤ 1 Hz en ≥ 95 %).
- **Robustez** (estacionaria, sin simular): cambio de h·s en la zona < 10 % con reposo ± 3 mV.
- B-fiel solo se mira como comprobación (F4) y para la identificación de (ii).

**Orden y presupuesto** (se para en la primera que cumpla A2-r y A2-g; regla de cierre de MISION §3):

| Opción | Qué se corre | Corridas |
|---|---|---|
| **(i)** Wang −44,5, g_Na 60 | red 3 semillas (A1, A2-r, A2-g por célula) | 3 |
| **(ii)** rejilla V½ {−49,5; −44,5; −39,5} × g_Na {30; 60; 120} (el punto (−44,5; 60) es (i)) | red: 8 × 3 = 24; identificación con el matemático: B-fiel (manera b, 100 y 125 pA) en los 3 mejores: 3 × 2 × 3 = 18 | 42 |
| **(iii)** s1 × 3 y sin s1, sobre la mejor de (i)/(ii) | red 2 × 3 = 6; B-fiel 2 × 2 × 3 = 12 | 18 |
| **(iv)** KCNQ ⚪ {0,8; 1,2; 1,6} nS/pF (zona y cuerpo), sobre la mejor | red 3 × 3 = 9; B-fiel 3 × 2 × 3 = 18 | 27 |
| **Total** | | **90 de 150** (margen para ampliar bordes) |

- **Identificación de (ii) (con el matemático):** las dos ecuaciones (la red desde −65 fija g_Na·[h·s en la zona a −65]; B-fiel desde −45,3 fija g_Na·[h·s **del tramo que se despolariza**]) se escriben **con los valores por tramo**, no con la fórmula del soma (§0.1).
- **Bordes:** la V½ no se amplía fuera de −49,5…−39,5 (margen biológico; si la mejor cae en el borde, se escribe «borde biológico», no se extiende). g_Na sí: 15 y 240 si la mejor cae en 30 o 120.
- **Kdr:** por defecto 2,5·g_Na. Si una opción lo pide distinto, se declara antes en ESTADO-3 (Calibraciones).
- **Regla de cierre:** ninguna opción se cierra con < 3 valores, con la mejor en el borde (salvo el biológico, escrito), ni con más de la mitad de su tope sin gastar, salvo demostración escrita. Si ninguna da A2-r: «no ha salido con (i)–(iv)» con todas sus condiciones (Rm de F1, Kdr atado, rejilla, reposo −65, sin potasios de reposo salvo (iv)), y se pasa a F3–F4 con la mejor.

## 3. F3 · A3-n (≤ 20 corridas)

- La mejor de F2, aislada, con una corriente sostenida que la deje +14,5 mV sobre su reposo (con la R de F1, se calcula antes) y el ruido de la red. Se quita y se pone s1 (τ × 1 frente a × 3 o sin s1): 2 × 3 semillas = 6, más 6 de margen.
- **Tabla previa:** h·s por tramo con la zona a la meseta (soma ≈ −50,5). Con TEH1 da ≈ 0,26 en la zona (con −47,5 en el soma, §2): ya predice que la cola no saldría.
- **Objetivo:** disparos sueltos ≥ 1 Hz sin agotar el sodio (h·s en la zona al final > 50 % del inicial).

## 4. F4 · Comprobaciones (≤ 90 corridas)

- B-fiel completo: 2 maneras × 100/125 pA × 3 s, y 6 s en la mejor; 3 semillas.
- B-ΔV; C sin derivación; batería A4 1–10.
- Tabla A/B/C/D con la regla z.
- **Predicción ya escrita:** con una membrana ajustada a Salman, R8 (meseta −23,6 ± 0,4) falla por construcción (§0.3). Con las opciones de disparo seguido ((i), (ii) −39,5), R1/R2 de B-fiel fallan porque −45,3 les es inestable.

## 5. Antes de cada criba (regla 4.9; lo hago yo)

- Tabla de `m3_f2_tabla.js` sobre la membrana del momento.
- **Columna por tramos** (`m3_despues_montaje.js`).
- Pliegue con puntos convergidos (`m3_pliegue_v2.js`).
- Predicción numérica en la pizarra.

## 6. Lo que este borrador no decide

La rama (la decide `ramaFase1()`), el orden si el revisor lo cambia, ni qué variante de F1 se usa (lo dicen las cuentas del paso 1). Cada pieza la firma el biólogo antes de montarla.
