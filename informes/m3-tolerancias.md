# M3 · Tolerancias (σ_dato) y tabla «qué pieza produce cada rasgo»

*Matemático, 28/11/2026 (tareas 0.5 y 0.8). Los números viven en `banco/m3/tolerancias.json`, que lee `banco/m3/juicio.js`; aquí está su origen. Las lecturas son del lector (`informes/m3-lectura-tolerancias.md`, commit f4cd7cc). Cambiar un número = cambiar el JSON, repetir los juguetes (`banco/m3/juguetes_m3.js`) y hacer commit.*

**Siglas.** σ: una desviación típica (DE). SEM: error de la media (DE/√n). z: (modelo − real)/√(σ_dato² + σ_modelo²). LJP: potencial de unión de la pipeta. Marcas: 🟢 medido · 🟡 leído de figura · ⚪ supuesto o juicio.

## 1. Tabla de σ_dato (la que usa la regla z)

| Exigencia | Real | σ_dato | Origen | Nota |
|---|---|---|---|---|
| A1 en reposo | ≤ 1 Hz en ≥ 95 % de semillas, cada Full | (sí/no) | MISION §2.1; S6E 🟡; Salman 0,01 Hz 🟢 | z de Wilson, p0 = 0,95 |
| A2-r responde | pico ≥ **40 Hz** en ≥ 90 % de semillas, cada Full | (sí/no) | MISION §2.1 | el lector propone 20 Hz (la Full real más baja en el pico está a 25–47 Hz). Está en MISION §9, pendiente de revisión. Es un número del JSON (`A2r.umbral_Hz`) |
| **A2-m** pico de la media | 83,5 Hz | **9 Hz** | 🟡 lectura 1,5 ⊕ ⚪ error de la media de 6 células 8,5 (cotas 5–15) | **sube de 5 a 9**: el ± 5 provisional era la cota mínima |
| A2-g graduada | 115447 entre el 40 % y el 100 % de las otras 3 | (banda) | ⚪ 03-juez-ingeniero M1 | solo cuenta el error del modelo (método delta) |
| R1 callada antes | 0 disparos, ≥ 95 % de semillas | (sí/no) | MISION §2.1 | z de Wilson |
| **R2** partida (B-fiel) | −45,3 mV | **0,5 mV** | 🟡 SEM 0,41 ⊕ lectura 0,05 ⊕ línea media 0,3 ⚪ | LJP ± 2 mV **no** entra: es común a R2 y R8 y el protocolo impone −45,3 |
| R2 (B-ΔV, informa) | −61,8 mV | 3 mV | misión 2 | no decide |
| **R3** primer disparo | 0,085 s (3 s) / 0,169 s (6 s) | **0,003 s / 0,006 s** | 🟡 escala ⊕ métodos ⊕ origen ⊕ pico/centro | baja desde 0,01 / 0,02 |
| R4 disparos | 8 | √8 = 2,83 | MISION §2.1 (recuento) | |
| **R5** frena | **4 tras el primer tercio** | 2 (= √4) | 🟡 tiempos del lector §3.3 | **decisión:** la misión decía «tras la mitad», pero ahí hay 2 de 8. Se usa el tercio (la definición de la misión 2). Está en MISION §9 |
| **R6** altura en el soma | **29,1 mV** | **2 mV** | 🟡 media de 8 (lectura 0,5) + ≈ 1 mV de posible recorte ⚪ | antes 27,5 ± 3 |
| R7 repartidos | último en el último 25 % y ≥ 2 en la 2.ª mitad | (sí/no, p0 = 0,5) | MISION §2.1 | el dato real cumple justo (2 en la 2.ª mitad) |
| **R8** meseta (B-fiel) | −23,6 mV | **0,4 mV** | 🟡 SEM 0,29 ⊕ lectura 0,05 ⊕ línea media 0,3 ⚪ | ventana 0,15–2,75 s sin ± 30 ms por disparo (3 s) |
| R8 (B-ΔV, informa) | salto +21,7 mV | 0,5 mV | 🟡 R8 − R2 | no decide |
| D (distancia) | 17 medidas de la 3C | las de `puntuacion_directa.js` | misión 2 | **sin cambiar**, para que la D de la v2 se reproduzca |

**Recuentos:** σ_dato = max(1, √real). **Sí/no:** z = (p̂ − p0)/√(p0(1 − p0)/n), solo cuenta quedarse corto; |z| ≤ 2 equivale a «p0 dentro del intervalo de Wilson al nivel 2».

## 2. Lo que decido con lo que dice el lector

1. **A2-m: σ_dato = 9 Hz.** Con 9, el finalista v2 (97,5 Hz en las 19 semillas comunes) tiene z = +1,07 y V9-A (81,1) z = −0,19: los dos CUMPLEN A2-m. Lo que falla en los dos es A2-r y A2-g (la 115447).
2. **«Un solo barrido» (R3, R8):** la misión fija σ_modelo = DE/√n, y eso es lo que decide. El lector tiene razón en que la 3C es un barrido: la variación de un barrido a otro de la célula real no se ve, y la mejor estimación es la DE del modelo entre semillas. **La salida da las dos cosas:** `z` (decide) y `z_un_barrido_informa` (con la DE). Si hay que cambiar la regla, va a MISION §9.
3. **A2-r 20 Hz:** no lo cambio yo. Es una exigencia de la misión y ya está en §9 (pendiente de revisión). Cuando se apruebe, se cambia una línea del JSON.
4. **Desfase de las 6 células reales (± 40 ms):** rebaja el pico de la media real; el modelo tenderá a salir alto en A2-m sin estar mal. Queda como cálculo informativo **pendiente** (no decide y no hace falta para la Fase 1).
5. **50 pA:** lo decide el director (MISION §9). `rasgosM3` sirve para cualquier corriente: es otra condición más de B en el expediente.

## 3. «Qué pieza produce cada rasgo» (para aplicar la refutación, MISION §4.4)

Una exigencia con |z| > 3 refuta **la hipótesis que lo produce**. Esta tabla dice cuál es. Una pieza es «⚪» si está calibrada o supuesta, y «por construcción» si el rasgo sale de cómo se montó la prueba (entonces el rasgo no refuta nada). La tabla es para la Full v2 (TEH1-s) y sus variantes. Con la Full física (Fase 2B) se rehace.

| Rasgo | Pieza principal (hipótesis que refuta) | Otras piezas que influyen | Por construcción |
|---|---|---|---|
| A1 en reposo | R de entrada ≈ 200 MΩ ⚪ y sodio de ventana g_Na·h∞·s∞(−65) | reposo −65 ⚪, entrada de la red | — |
| A2-r responde | **sodio disponible en la zona a −65 (TEH1-s, V½ −60,2 ⚪) × g_Na ⚪** | entrada por célula (red: la 115447 recibe un 13–17 % menos) | — |
| A2-m pico medio | fracción de Full que responden × pico de la ráfaga (≈ 150 Hz) | Kdr = 2,5·g_Na ⚪, s1 (τ 161 ms ⚪) | — |
| A2-g graduada | **célula «interruptor»: TEH1-s sin pliegue en equilibrio** (ingeniero 0.7 §5) | entrada de la 115447 | — |
| R1 callada antes | estabilidad a −45,3: sodio de ventana frente a fuga | ruido (σ 1,7 mV), cómo se sube la corriente (rampa) | — |
| R2 partida | — | — | **sí** (la corriente o el sello se calculan para llegar a −45,3). Solo refuta si el modelo no puede estar quieto ahí (Wang) |
| R3 primer disparo | sodio disponible en la zona a −45,3 × g_Na; acoplamiento soma–zona (Ri, árbol) | R efectiva, Cm | — |
| R4 disparos | g_Na efectiva y **la caída de la s** (s1 τ 161 ms ⚪, s2 τ 3,58 s ⚪ de origen 🟢) | K de V9-A ⚪, SK de V9-B ⚪ | — |
| R5 frena / **R7 repartidos** | **inactivación lenta TEH1-s (V½ −60,2, s1 y s2)**: el «acantilado» f ≈ 0,66 del ingeniero | ruido en la meseta | — |
| R6 altura en el soma | g_Na en la zona, distancia soma–zona (Ri ⚪, árbol 🟢). **2B: la membrana A de F1 (conductancia cercana al soma, Rm 1,0 kΩ·cm² ≤ 66 µm) ⚪** — con A el disparo llega al soma con 3–4 mV frente a 22,8 / 23,7 / 30,8 mV en las Full de Salman que disparan con R baja: **refuta la conductancia cercana como causa de la R baja** salvo que la prueba del sodio cercano lo arregle (M3-06; ingeniero) | Kdr | — |
| R8 meseta | R efectiva a −45,3 (fuga uniforme ⚪, Rm por zonas en 2B) | sodio de ventana; corriente del escalón (100/125/50 pA) | — |
| C (Salman) | R y τ (Rm uniforme ⚪); conductancia de reposo P2-38 ⚪ | F–I: casi la misma decisión de R contada otra vez (02 §4.7) | con P2-38: R por construcción |
| D | todas | | D11 en parte por construcción en B-ΔV (I_ΔV) |

**Cómo se usa:** si en la Fase 1 R7 da |z| > 3 en los TEH1, queda refutada la fila «inactivación lenta TEH1-s», no «la 3C en general». Esa pieza se cambia en la Fase 2B (F2) o se declara como fallo de fondo.

## 4. F1 (membrana, Fase 2B): σ firmadas por el matemático (28/11/2026; `informes/m3-plan-2B.md` §1, B2, M3-05)

Datos: las 7 Full de Salman (N4, N5, N6, N7, N8, N9, n10; `banco/salman_pasivo.json` 🟢). σ_dato = SEM entre las 7 (el modelo es la Full media). Los tiempos salen del ajuste de dos exponenciales a la **traza media** de cada célula; al modelo se le hace **el mismo ajuste** a su traza, con filtro de 1 kHz y muestreo de 5 kHz. Números en `banco/m3/tolerancias.json`, bloque `F1`.

| Rasgo | Real | σ_dato | Cambio frente al plan |
|---|---|---|---|
| R | 67,1 MΩ | 12,5 (SEM; DE 33,2) | firmado (en log informa: 60,6 MΩ, ×/÷ 1,2) |
| τ lenta | 49,7 ms | 12,1 (SEM; DE 32,1) | firmado |
| % rápida | 70,4 % | **3,6 %** | el plan ponía 3,4 (9/√7); con la DE exacta, 3,6 |
| τ rápida | **2,7 ms (media geométrica)** | **0,37 en ln τ** (\|z\| ≤ 2 ⇔ 1,3–5,7 ms) | el plan ponía 1,8 ± 1 ⚪; los datos van de 1,0 a 13,5 ms (muy asimétricos): se juzga en escala log con el error del dato |
| Linealidad R+/R− | 1,00 | **0,03** (SEM; DE 0,079) | el plan ponía 0,08 (la DE). En el cálculo pasivo sale 1 **por construcción**: ahí solo informa |
| Dos tiempos | ΔAIC > 10 en 7/7 | sí/no | firmado |
| Reparto célula a célula | lado de 1 de R/R_mín en N6, N8 (> 1) y N7, n10 (< 1) | criterio de signo | firmado como objetivo aparte (no es z; no entra en la suma de excesos) |
| Subida de la 3C (fracción del salto) | 0,73 / 0,83 / 0,91 a 30 / 50 / 100 ms (×K) | 0,07 | firmado (√((1,54/21,7)² + (f·0,5/21,7)²) = 0,072–0,074) |

σ_modelo = 0 en el cálculo pasivo (determinista); con ruido, DE/√n entre semillas.

## 5. R6 en Salman (F2-ii; corregido con M3-09, revisión F2 §7.2.1)

| Medida (la misma en el dato y en el modelo) | Real | σ_dato (DE entre las 3 células) | Papel |
|---|---|---|---|
| **Mediana de los disparos** (pico − umbral) | 25,8 mV (22,8 / 23,7 / 30,8) | 4,4 | **decide, solo por abajo** |
| Primer disparo (pico − umbral) | 29,9 mV (41,4 / 25,4 / 22,8) | 9,9 | informa siempre |

- **Por qué decide la mediana:** es la medida con la que se refutó la membrana en M3-06 (3–4 mV frente a 22,8–30,8). Con el primer disparo, esa refutación no se habría podido ver: (3,5 − 29,9)/9,9 = −2,7, sin decidir. La dispersión del primer disparo entre las 3 células (DE 9,9) le quita casi toda la capacidad de refutar.
- **Solo por abajo:** la condición de M3-06 es que la membrana no se coma el disparo. Para la parada vale z = min(0, z); por arriba solo informa (MISION §2.1 C).
- **Misma corriente:** para que la mediana no dependa de la tasa de disparo, el modelo se mide en el mismo escalón de corriente que la célula real.
- **Con g45:** mediana 15,0 → z = −2,4, SIN DECIDIR (no para; exceso 0,4). Primer disparo 39,0 → z = +0,9 (informa).
- DE y no SEM: con 3 células el SEM es muy inseguro, y el modelo sin ruido es una célula típica. En B-fiel, R6 sigue siendo la media de los disparos del escalón, pico − base, frente a 29,1 ± 2 (§1).
