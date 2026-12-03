# M3 · 0.7 · Cuentas de estado estacionario de los 4 candidatos (ingeniero, 28/11/2026)

*Sin simular. Solo cuentas de canales y el **estado estacionario de la célula entera** (283 compartimentos, Newton + Hines, ≈ 0,2 s por punto en el servidor), con la célula de la entrega v2 tal cual (`tablaV6`, contexto `3c`: EK −97,9 mV, sin ruido) y el pasivo que ya despejó el banco en la misión 2 (τ_fuga y E_fuga leídos de los resultados `f2c_…`; el reposo sale −65,00 mV, comprobado). Guiones en `ingenieria/`: `m3_estacionario.js` (tablas), `m3_fcrit.js` y `m3_calibra_fin.js` (cuándo se apaga la ráfaga), `m3_iv_wang.js` (curva I–V). Resultados en bruto: `ingenieria/m3_*.json`. Parto de `revision-externa-2/02-juez-matematico-sodio.js` y `03-juez-ingeniero-3c45.js`: las curvas son las mismas; lo nuevo es mirar la célula entera y no solo el soma.*

**Siglas.** Soma: cuerpo de la neurona, donde está el electrodo. Zona: la zona de disparo, donde está el sodio (tronco 20–66 µm y neuritas primarias 66–150 µm). h∞, s∞: fracción del sodio no inactivado (rápida y lenta) a voltaje fijo. Disponibilidad = h∞·s∞. s1 (81 %, τ 161 ms ⚪) y s2 (19 %, τ 3,58 s): las dos partes de la inactivación lenta; **tienen la misma s∞**, solo cambian sus tiempos. R efectiva: pendiente dV/dI en el soma. Pliegue: el punto de la curva I–V a partir del cual no hay estado de reposo estable (la célula dispara). Maneras de B-fiel: (a) sello flojo, conductancia en el soma hacia 0 mV; (b) corriente constante.

**V9-A y V9-B son el finalista hasta el primer disparo.** Su pieza propia (pérdida de sodio por disparo; SK) depende de los disparos; en reposo vale 0. Comprobado: mismas tablas al decimal (por eso salen juntos abajo).

---

## 1. Lo más importante, en cinco líneas

1. **La cuenta de la revisión (4,8 % de sodio a −45,3 mV) es la del soma; el sodio no está en el soma.** Con la corriente (o el sello) en el soma, la zona de disparo se queda **más abajo**: de −45,6 mV en el arranque del tronco a −60,4 mV en el final de las primarias (media −53,2). Ahí queda **un 22,6 % del sodio** con TEH1 (135 de 597 nS), no un 3,4 %.
2. Por eso **el TEH1 desde −45,3 sí cruza el umbral con 100 y 125 pA**: le bastan +31 pA (manera b) o +56 pA (manera a) con la s congelada. **Predigo una ráfaga corta al principio y silencio**, no 0 disparos.
3. La ráfaga se apaga cuando la s cae al ≈ 66 % de la de partida, a los ≈ 110–120 ms (b) o 5–75 ms (a). Cuenta robusta: el pliegue cae «como un acantilado» en f ≈ 0,66, sea cual sea la calibración. **R7 (disparos repartidos) no puede salir con ningún candidato TEH1** → la Full TEH1 no pasa la prueba decisiva → **Fase 2B**.
4. **El control Wang no se puede tener quieto a −45,3 mV con ninguna de las dos maneras**: ahí su curva I–V tiene pendiente negativa (R efectiva −78 MΩ). Con la corriente de la manera b se queda en −55,0 mV; con el sello de la manera a, en −52,4. Si se le da más corriente, salta y dispara en la espera. Eso **ya es un resultado** (R1 o R2 fallan).
5. **La «derivación de P2-38» (16,8 nS para R 46 MΩ) hacia 0 mV dejaría la célula TEH1 a −17,3 mV** (la revisión decía ≈ −15: confirmado). Con Wang, a −50.

---

## 2. Disponibilidad del sodio (h∞·s∞)

Con la fórmula (curvas del modelo: h O'Dowd −40/6; s∞ TEH1 −60,2/5; s∞ Wang −44,5/5,6) y **en la zona**, con el soma fijado a ese voltaje en estado estacionario (media ponderada por la conductancia de sodio de cada compartimento). s1 = s2 en equilibrio.

| V soma (mV) | h∞ | s∞ TEH1 (s1 = s2) | **h·s TEH1 (fórmula)** | V zona TEH1 | **h·s TEH1 en la zona** | s∞ Wang | **h·s Wang (fórmula)** | V zona Wang | **h·s Wang en la zona** |
|---|---|---|---|---|---|---|---|---|---|
| −65 | 0,985 | 0,723 | **0,712** | −65,0 | **0,712** | 0,975 | **0,960** | −65,0 | **0,960** |
| −61,8 | 0,974 | 0,579 | **0,564** | −63,1 | **0,629** | 0,956 | **0,932** | −63,1 | **0,945** |
| −59,4 | 0,962 | 0,460 | **0,443** | −61,6 | **0,561** | 0,935 | **0,899** | −61,6 | **0,929** |
| −47,5 | 0,777 | 0,073 | **0,057** | −54,5 | **0,263** | 0,631 | **0,490** | −53,0 | **0,724** |
| **−45,3** | 0,708 | 0,048 | **0,034** | **−53,2** | **0,226** | 0,536 | **0,379** | −50,4 | **0,618** |
| −43 | 0,622 | 0,031 | **0,019** | −51,8 | **0,193** | 0,433 | **0,270** | −50,1 | **0,603** |
| −23,6 | 0,061 | 0,00066 | **0,00004** | −40,7 | **0,059** | 0,023 | **0,0014** | −46,5* | **0,507*** |

\* Wang a −23,6 en el soma: el estado estacionario existe solo con el soma fijado (en corriente no hay reposo ahí: dispara).

- La columna «fórmula» coincide con la de la revisión (S7: 72 %, 4,8 % de s∞, 0,07 %). **La columna «zona» es la que manda**, porque es donde está el sodio. Con el soma a −45,3 mV, el tronco cercano está a −45,6 (sodio 3,4 %), pero las primarias lejanas están a −55…−60 (sodio 30–50 %). Las ramas, a −59 de media. La corriente que entra por el soma se va por el árbol antes de llegar a la zona.
- **Después de 12 s de espera desde −65** (s2 al 96,5 % de su camino): la s total del TEH1 sale un **9 % por encima** de su equilibrio (0,053 frente a 0,048 en la fórmula). Con 20 s, un 2 %. En Wang, un 0,5 %. **Recomiendo ≥ 20 s de espera con TEH1**, o 12 s y apuntar el exceso.
- Robustez (lo que pide F2): pasar el reposo de −65 a −61,8 quita al TEH1 un 12 % en la zona (21 % en la fórmula); a Wang, un 2 %.

## 3. Maneras a y b para llevar el soma a −45,3 mV (para el técnico)

| | finalista, V9-A, V9-B (TEH1) | control Wang |
|---|---|---|
| **(b) corriente constante** | **+98,9 pA** | +42,4 pA → **no llega**: se queda en **−55,0 mV** (rama estable); −45,3 es inestable |
| **(a) sello a 0 mV** | **2,184 nS** (458 MΩ) | 0,937 nS → **no llega**: se queda en **−52,4 mV**; −45,3 es inestable |
| ¿estable a −45,3? | sí, en las dos maneras (curva I–V sin pliegue hasta −5 mV) | **no**: pendiente negativa entre −49,3 y −45; rama alta desde −44,3 |
| V de la zona con el soma a −45,3 | −53,2 (−45,6 … −60,4) | −50,4 (−45,4 … −59,2) |

- Comprobado: con 98,9 pA o con 2,184 nS, el estado estacionario del TEH1 queda en −45,300 mV.
- **Cómo se llega importa (TEH1).** Si la corriente de mantenimiento se pone de golpe desde −65, es un escalón de 99 pA con el sodio de −65: **dispara una ráfaga de ≈ 20 disparos al empezar la espera** (como la 3C ΔV de la misión 2). Hay que subirla en **rampa de ≥ 5 s** y luego esperar ≥ 12 s (mejor 20). Con la s congelada el pliegue desde −65 está a +53 pA; la rampa lenta deja que la s baje con el voltaje (sin pliegue en equilibrio).
- **Ruido en la espera (TEH1, manera b):** el pliegue está a +31 pA ≈ +6 mV (R 190 MΩ) sobre −45,3; con el ruido de 1,7 mV (σ) son ≈ 3,5 σ. En 12 s (≈ 600 tramos independientes de 20 ms) cabe ≈ 10–20 % de semillas con algún disparo suelto en la espera. Manera a: +56 pA ≈ +9 mV ≈ 5 σ: despreciable.
- **Control Wang:** con la manera b tal cual se queda a −55 mV (R2 falla). Para tenerlo «a −45,3» hay que darle > 52 pA, y entonces salta a la rama alta (≥ −44,3 mV) y, previsiblemente, dispara durante la espera (R1 falla). El técnico lo comprueba en la Fase 1 y lo apunta como resultado (`roles/ingeniero.md` §2).

## 4. R efectiva en el soma (MΩ)

| Estado | TEH1 (los tres) | Wang |
|---|---|---|
| reposo −65, todo en equilibrio (la R de diseño) | **200,9** | 204,6 |
| reposo −65, s congelada (lo que ve un escalón < 0,2 s) | 204,7 | 205,0 |
| −45,3 manera b, equilibrio | **189,7** | **−78,1** (inestable) |
| −45,3 manera b, s congelada | **238,2** | 179,7 |
| −45,3 manera a, equilibrio (incluye el sello) | **134,1** | −85,0 (inestable) |
| −45,3 manera a, s congelada | **156,7** | 284,2 |
| reposo −65 con la derivación de P2-38 (16,8 nS hacia E_fuga) | 46 (por construcción) | 46 |

- La 3C real da 217 MΩ con 100 pA y 174 MΩ con 125 pA (S20). **La manera b del TEH1 (190–238) cae en ese rango; la manera a (134–157) se queda por debajo.**
- **Derivación de P2-38:** 16,76 nS (TEH1) / 16,82 (Wang) bajan la R a 46 MΩ dejando el reposo en −65,3 / −65,4 (empuja hacia E_fuga). La **misma conductancia hacia 0 mV** (una fuga de pipeta de verdad) dejaría el reposo en **−17,3 mV** (TEH1) y −50,0 (Wang, que dispararía). Confirma S11: no es una fuga de pipeta.

## 5. Umbral en el soma (pliegue de la curva I–V)

Tres modos, de más lento a más rápido: **eq** (todo en equilibrio: rampa infinitamente lenta); **s** (s1 y s2 congeladas en la partida; m, h y potasios en equilibrio: lo que ve un escalón que sube en decenas de ms); **hs** (h, s y activación de los potasios congeladas; solo m en equilibrio: patada instantánea, la cota de máxima excitabilidad). Voltaje del soma (zona) y escalón que hace falta sobre la corriente de partida.

| Partida | Modo | TEH1: V soma (zona) | TEH1: escalón necesario | Wang: V soma (zona) | Wang: escalón necesario |
|---|---|---|---|---|---|
| −65 | eq | **no hay pliegue hasta −5 mV** | — (con rampa lenta no dispara nunca) | −49,3 (−54,5) | +52,2 pA |
| −65 | s | −50,0 (−55,2) | **+53,0 pA** | −51,8 (−56,3) | +45,6 pA |
| −65 | hs | −51,5 (−56,2) | +47,5 pA | −53,0 (−57,1) | +41,1 pA |
| −45,3 b | s | −34,3 (−45,1) | **+30,9 pA** | ya pasado (inestable) | — |
| −45,3 b | hs | −39,3 (−48,8) | +13,2 pA | ya pasado | — |
| −45,3 a | s | −33,8 (−44,6) | **+55,8 pA** | ya pasado | — |
| −45,3 a | hs | −38,3 (−47,9) | +27,6 pA | ya pasado | — |

- **El TEH1 no tiene umbral estacionario:** con todo en equilibrio, su curva I–V sube sin pliegue hasta −5 mV. Solo dispara por transitorios, cuando el voltaje sube más deprisa que la s. Es la raíz física del «interruptor» (M1 de la revisión): responde a la subida, no al nivel.
- Con 100 y 125 pA desde −45,3, el escalón supera el pliegue en las dos maneras (en la b, ×3,2–4,0; en la a, ×1,8–2,2).

## 6. Hacia dónde empuja cada conductancia (reposo −65 y −45,3, árbol entero)

| Canal | E (mV) | TEH1 a −65: g (nS) · I (pA) | TEH1 a −45,3 b | Wang a −65 | Wang a −45,3 |
|---|---|---|---|---|---|
| fuga (uniforme) | −65,4 (Wang −65,5) | 18,8 · +3,4 | 18,8 · +107,7 | 19,7 · +4,9 | 19,7 · +139,6 |
| Para (ventana) | +45 | 0,039 · −4,3 | 0,14 · −13,6 | 0,052 · −5,7 | **1,10 · −103,4** |
| Shab (Kdr) | −97,9 | 0,027 · +0,9 | 0,106 · +4,9 | 0,027 · +0,9 | 0,129 · +6,2 |
| Shaker, Shal | −97,9 | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 |
| SK (V9-B) | −97,9 | 0 (sin disparos) | 0 | — | — |

- **En reposo la célula es casi pasiva:** la fuga hacia −65,4 lo es todo (18,8 nS); el sodio de ventana tira 4 pA hacia arriba y la fuga lo compensa (por eso E_fuga sale 0,4 mV por debajo del reposo). Ningún potasio de reposo (KCNQ, KvD a 0).
- **A −45,3, el sodio de ventana de Wang (−103 pA) iguala a la fuga:** por eso Wang es inestable ahí. Es lo que la opción F2-(iv) tendría que compensar con un potasio de reposo.

## 7. Cuándo se apaga la ráfaga (TEH1)

- Desde −45,3 con s congelada, a f × s de partida: la corriente que hace falta para cruzar el pliegue pasa de 31 pA a > 125 pA **de golpe** cerca de f = 0,66 (manera b) y 0,73–0,76 (manera a). Por debajo no hay pliegue.
- Calibración con lo conocido: el finalista desde −65 con 116,5 pA (misión 2, semillas 1–3) da 17–24 disparos y el último cae a 0,18–0,23 s; la fórmula s(t) = suelo + (1 − suelo)(0,81 e^(−t/161) + 0,19 e^(−t/3580)) da s ≈ 0,41–0,48 a esa hora, y el criterio «escalón / necesario = k» sale con k = 1,36–1,46. Aplicado a −45,3 (suelo 0,20: zona a ≈ −44 en el escalón), el fin sale en **f = 0,66–0,67 (b), a los 111–119 ms; f = 0,76–0,98 (a), a los 4–74 ms**. Como el pliegue es un acantilado, k casi no influye.
- Disparos dentro de la ventana: latencia ≈ τ·ln(I/(I − I_nec)) ≈ 10–15 ms (b) y 15–25 ms (a). La frecuencia, entre la de la ráfaga desde −65 (≈ 115 Hz) y la mitad (queda un 32 % del sodio que había a −65): **60–115 Hz**. Este es el número menos seguro de la cuenta.

## 8. Mi predicción numérica de la prueba decisiva (B-fiel, escalón de 3 s, mediana de 3 semillas)

| Candidato | (b) 100 pA | (b) 125 pA | (a) 100 pA | (a) 125 pA |
|---|---|---|---|---|
| **finalista** | **8** (6–10), todos antes de 0,12 s | **9** (7–12), antes de 0,13 s | **1** (0–2) | **4** (3–6), antes de 0,08 s |
| **V9-A** (−1/70 de sodio por disparo, τ 230 ms) | 7 (5–9) | 8 (6–11) | 1 (0–2) | 3 (2–5) |
| **V9-B** (SK; desde −65 dio la mitad que el finalista) | 4 (3–6) | 5 (3–7) | 1 (0–2) | 3 (1–4) |
| **control Wang** | no llega a −45,3 (se queda a −55,0); desde ahí, disparo seguido 3 s: **≥ 80** (80–200) | ≥ 100 | no llega (−52,4); ≥ 80 | ≥ 100 |

Rasgos para los TEH1, en todas las combinaciones:
- **R1:** 0 disparos en la espera si la corriente se sube en rampa (manera b: 10–20 % de semillas con un disparo suelto por el ruido; manera a: ninguno). Con la corriente puesta de golpe: ráfaga al empezar la espera.
- **R3:** primer disparo a ≈ 0,01–0,025 s (la real, 0,085 s a escala de 3 s): **antes de tiempo**.
- **R5 y R7:** **0 disparos en la segunda mitad** y último disparo antes de 0,15 s → **R7 = no en el 100 % de las semillas**. Tras la ráfaga no hay pliegue al que el ruido pueda llevar la célula: la s sigue bajando (s2 con 3,6 s) y el sodio de la zona se queda en ≈ 6–8 %.
- **R6:** disparos más bajos que desde −65 (queda un tercio del sodio): **≈ 12–22 mV en el soma** (real ≈ 28).
- **R8 (meseta al final, todo en equilibrio):** b 100 pA −28,0 mV; b 125 pA **−24,5**; a 100 pA −32,5; a 125 pA −29,5 (real −23,6). La b de 125 pA es la que más se parece.
- **Decisión de rama:** R7 falla siempre → **la Full con TEH1 NO pasa la prueba decisiva → Fase 2B.** Esto lo predigo con mucha confianza (> 90 %); los recuentos de disparos, con poca (± 50 %).

**Qué tumbaría mi predicción:**
1. Que algún TEH1 dé, en la mediana de 3 semillas, **≥ 2 disparos en la segunda mitad del escalón** (R7 sí): tumba lo principal (la cuenta del acantilado de la s).
2. Que el finalista con la manera b dé **≤ 2 disparos** con 100 y con 125 pA: tumba lo del sodio en la zona (me acercaría a la revisión: 0–2). Si da ≥ 14, la frecuencia de la ráfaga está mal estimada (la ventana, no).
3. Que el control Wang **se quede quieto a −45,3 ± 0,5 mV durante 12 s** con alguna de las dos maneras: tumba la inestabilidad de §3.
4. Que el TEH1 dispare en la espera con la corriente en rampa en > 1 de 3 semillas (manera b): el ruido pesa más de lo que cuento.

**Discrepo de la predicción de la revisión** («TEH1-s da 0–2 disparos; la tumba que dé ≥ 4»): con la manera b espero ≥ 4. Si sale así, **no rescata al TEH1**: el sodio que queda está en la parte lejana de la zona y se gasta en una ráfaga al principio. Es la misma forma de «ráfaga y silencio», en más corto.

## 9. Para el técnico y el biólogo (Fase 1)

- **Mirar y guardar el voltaje de la zona**, no solo el del soma: con el soma a −45,3, la zona está a −45,6…−60,4. Si la célula real de la 3C estaba despolarizada **entera** (no solo el soma), la prueba fiel sería con la zona a −45; ahí el TEH1 tendría un 3,4 % del sodio y daría 0. Lo apunto como pregunta para el biólogo: ¿por qué estaba a −45,3 la célula de la 3C (sello, corriente o daño repartido)? Las maneras a y b de la misión son las dos «desde el soma».
- Rampa de mantenimiento ≥ 5 s, espera ≥ 12 s (mejor 20 s con TEH1); 98,9 pA o 2,184 nS para los TEH1.
- Para el control Wang, comprobar antes de lanzar las 12 combinaciones: con 42,4 pA / 0,937 nS se quedará en −55,0 / −52,4. Propongo **apuntarlo como resultado** («no se puede tener a −45,3») y correr el escalón desde donde quede, sin buscar más corriente.

## 10. Lo que no he hecho y por qué

- No he simulado (orden de la Fase 0). La frecuencia de la ráfaga (§7) es la parte que solo puede dar la simulación de la Fase 1.
- R, umbral y mesetas en el contexto `3c` (EK −97,9). En la red (EK −90), el pasivo sale casi igual (τ_fuga 26,36 frente a 26,50 ms).
- El «umbral en la zona de disparo» lo doy como el voltaje de la zona en el pliegue (columna «zona» de §5).

---

## 11. Después del montaje (28/11, 18:57): por qué mi predicción de la manera b se separa

**Lo que dio el montaje** (técnico, DIARIO 18:52; `banco/resultados/f2c_bfiel_v6t_R200_na60_k150_{corriente,sello}_i100_dur3_montaje_…557536/1c66a7.json`; 1 semilla, sin juzgar): el finalista y V9-A, con 100 pA, dan **0 disparos** en el escalón con las dos maneras, y 0 en la rampa y en la espera. Yo predecía **8** (manera b) y **1** (manera a). **La predicción de la pizarra no se cambia** (`n-20261128-1739-ingeniero-prediccion-bfiel`): era una predicción y, en la manera b, ha fallado.

**Lo que sí acertó la cuenta estacionaria** (son las mismas cuentas, no un ajuste a posteriori):

| | Cuenta 0.7 | Montaje (sin ruido) | Montaje (ruido, semilla 1) |
|---|---|---|---|
| Soma al final de la espera, b / a | −45,30 / −45,30 | −45,30 / −45,30 | −45,54 / −45,48 |
| Zona, **máximo** (lo que guarda el técnico, `vZona`) | −45,62 | −45,62 | −45,86 / −45,80 |
| Meseta con 100 pA, b / a (todo en equilibrio) | **−28,0 / −32,5** | **−27,8 / −32,2** | −28,0 / −32,2 |
| R efectiva, b / a | 190 / 134 MΩ (en equilibrio) | 172 / 128 (sin sodio) | 169 / 128 |
| Disparos en la rampa y en la espera | 0 con rampa (b: 10–20 % de semillas con uno por ruido) | 0 | 0 |

- El «−53,2 mV» de la zona de §2 es la **media** de sus compartimentos; el técnico guarda el **máximo** (−45,6, en el arranque del tronco). Las dos cifras son correctas; no hay contradicción.

**Lo que NO lo explica:**
- **La s tras 20 s de espera:** queda un 2 % por encima del equilibrio (§2). Eso da **más** sodio, no menos: empujaría hacia disparar.
- **La rampa:** hace lo que debía (0 disparos al montar el mantenimiento).
- **El ruido:** sin ruido también da 0.

**Lo que sí lo explica, con cuentas** (`ingenieria/m3_despues_montaje.js` y `m3_pliegue_v2.js`, sin simular):

1. **El sodio que queda y la despolarización están en sitios distintos.** Con el soma a −45,3, el sodio disponible (135 nS con la s congelada) está repartido así:

   | Tramo de la zona | g_Na (nS) | Disponible (nS) | V antes | V con +100 pA (s congelada) |
   |---|---|---|---|---|
   | 20–40 µm (tronco) | 60 | **2,7** | −46,5 | −37,5 |
   | 40–66 µm | 72 | **5,7** | −48,9 | −39,9 |
   | 66–100 µm | 176 | 21,2 | −51,7 | −42,7 |
   | 100–150 µm | 289 | **105,4 (78 %)** | −57,3 | **−48,3** |

   El escalón sube **9 mV en todos los tramos**. El tramo cercano, que es el que llega a −37, apenas tiene sodio (2,7 nS). El lejano, que tiene el 78 % del sodio, se queda en −48 mV. Allí la activación m³∞(−48) = 0,005 (con −25/4,3), así que la corriente de sodio que se regenera es diminuta: ≈ 105 × 0,005 × 93 ≈ 50 pA, repartidos y frente a la carga del árbol. Desde −65, en cambio, los 426 nS estaban en toda la zona y la zona subía hasta ≈ −42 (m³∞ ≈ 0,02): **≈ 15 veces más corriente regenerativa**.

2. **El «pliegue» a +31 pA es real, pero no es un disparo.** Lo he repetido con paso de 0,1 mV y comprobando que cada punto converge (en 0.7, `pliegue()` no miraba el residuo: **fallo de método, corregido en `m3_pliegue_v2.js`**). El pliegue sigue en −34,2 mV / +30,9 pA. Pasado ese punto, la solución con el soma fijado **deja de existir cerca** (el Newton no converge desde −33 mV). Es un salto local y pequeño del árbol lejano, no la subida de un disparo a −10 mV. En la traza sin ruido del montaje, el soma sube liso hasta −26,4 mV en 60 ms. **Ninguna joroba**: la pendiente máxima de la zona es 2,5 mV/ms, cuando un disparo pasa de 10.

3. **La calibración desde −65 no se podía trasladar.** Supuse «cruzar el pliegue ⇒ ráfaga hasta que la s caiga a f_crit» y calibré el fin con la ráfaga desde −65. Esa regla vale cuando el sodio disponible está **donde llega la despolarización** (desde −65 la zona está casi a un solo voltaje). Desde −45,3 con corriente en el soma, no. El error está en el paso «pliegue ⇒ disparo», no en el estado estacionario.

**Qué queda de mi predicción, con la cuenta corregida** (esto ya no es predicción: el montaje ya se vio):
- Finalista, V9-A y V9-B, B-fiel con 100 y 125 pA en las dos maneras: **0 disparos**. Con 125 pA en la manera b, el tramo lejano llega a ≈ −46 (m³∞ ≈ 0,008): sigue sin bastar. Aquí la revisión tenía razón («0–2»), y por la razón que contaba el soma: el sodio que llega a despolarizarse es el del 3,4 %.
- La decisión de rama no cambia: con 0 disparos, R4 da z = −2,83 (sin decidir), **R6 no se puede medir y R7 no sale**, y además **R8 falla** (b 100 pA: −27,9 frente a −23,6 ± 0,4, z ≈ −11). **No pasa → Fase 2B**, con P ≈ 0,9 o más.

**Lección para la 2B** (va al borrador, regla 4.9): **la tabla de umbral se hace también desde la zona, no solo desde el soma.** El pliegue de la I–V con el soma fijado es necesario pero no suficiente. Hace falta también la cuenta «corriente de sodio regenerativa en el tramo con sodio frente a la carga que ve ese tramo». Y la tabla por tramos (sodio disponible y cuánto sube cada uno) va en cada criba.
