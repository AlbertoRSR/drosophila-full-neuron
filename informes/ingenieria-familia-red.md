# Familia de red (P2-24, P2-32, P2-33): primer hito (ingeniero, 26/11/2026)

*Copia de la red, `ingenieria/t1_red.js` (opciones LN_SINPROPIA, LN_RFAC y LN_TIPOS, nuevas), candidato `ingenieria/t1cand/uso_R`. Las 4 LN2F_b son pasivas (sin disparo, sin adaptación ni corriente propia), con R 46 / 116 / 200 MΩ y τ 28 / 28 / 29 ms; X4 con olor de 1 s. 9 simulaciones de 30.*

## 1. Subida de voltaje de la 7178 al arrancar el olor (sobre su reposo)

| R | Reposo (mV) | Pico (media de 20 ms) | Media 0–0,5 s | Media 0,5–1 s |
|---|---|---|---|---|
| 46 | −59,9 | +9,9 | +3,0 | +1,1 |
| 116 | −56,3 | +17,0 | +5,8 | +2,5 |
| 200 (2 semillas) | −53,1 | +20,7 / +23,4 (hasta −32 / −30) | +7,8 / +7,1 | +3,6 / +4,4 |
| 200, K_ORN × 1,9 | −47,9 | +23,5 | +8,2 | +3,0 |

**Datos de comparación:**
- S2A 🟡: de ≈ −60 a −35/−40 (+20…+25) y meseta −45/−50 sin disparos.
- Fig. 2D 🟡: +7 / +11 / +14 mV de media (10⁻⁶ / 10⁻⁴ / 10⁻²).

**Lectura:**
- Con R 200, **el pico cuadra con S2A** y **la meseta se queda en la mitad** de la Fig. 2D: se cae en ≈ 0,5 s.
- El reposo queda ≈ 7 mV por encima del real.
- **Calibrar el peso receptor→LN con la Fig. 2D no funciona:** ×1,9 sube el reposo 5 mV y no mueve la meseta. El cansancio receptor→LN 🟢 (Nagel y Wilson 2016) se come la parte sostenida.
- Frase: **«no ha salido con una escala uniforme del peso receptor→LN»**. No se ha escrito línea en §C: la prueba barata se hizo antes de calibrar nada.
- Aviso: el estímulo X4 (todos los glomérulos + 62 Hz) no es la 2-heptanona de S2A/2D.

## 2. LN en reposo con las LN2F_b calladas (P2-33)

- **LN sin Full: 7,1–7,8 Hz** en 10 corridas con las LN2F_b calladas o pasivas (tanda 1 y esta). Nagel da 4,6 ± 2,8: queda justo por encima del borde de 7,4.
- **PN uni:** media 3,7–3,9; > 19 Hz, 13–16 de 271.

## 3. Arreglos de las LN de GABA grandes (il3LN6, lLN2F_a), con la Full pasiva de R 200

| Arreglo | il3LN6 (Hz) | lLN2F_a (Hz) | LN sin Full | PN uni media / > 19 Hz |
|---|---|---|---|---|
| Ninguno | ≈ 105 | ≈ 40 | 7,1–7,8 | 3,7 / 14 |
| Sin corriente propia (2 semillas) | 101–109 | 39–40 | 7,6–7,8 | 4,1 / 16 |
| R × 0,17 (≈ 200 MΩ; 2 semillas) | 20–22 | 12–15 | 8,8–9,2 | 8,9–9,7 / 48–53 |

**Lectura:**
- No es la corriente propia lo que las mantiene encendidas: es su entrada.
- Si se las baja con una R fisiológica, **el resto del lóbulo se desinhibe** y A4 empeora mucho (dato: PN uni ≈ 3,4; 0 de 27 > 19 Hz).
- **El equilibrio de reposo de la red de hoy descansa en LN de GABA grandes que disparan de más** (LN2F_b, lLN2F_a, il3LN6). Lo que sobra está en otra parte del lóbulo: excitación tónica de PN y LN, o un freno de reposo que falta. Es la pregunta siguiente.

## 4. Predicciones (pizarra)

`…-redfam-hipotesis` (cumple por poco), `…-hipotesis2` (tumbada: ni la escala del receptor→LN ni quitar la corriente propia), `…-hipotesis3` (se cumple: la R según el tamaño desinhibe la red).

## 5. Por qué se desinhibe la red: el freno presináptico (11 simulaciones)

- **La regla del freno** (Nagel 2015; motor, `presinaptica`) es p = 4,6 Hz / (media de TODAS las LN de GABA, cada una con peso 1).

| Caso | Media LN de GABA | p | PN uni |
|---|---|---|---|
| Red de hoy | 6,9 Hz | 0,66 | 2,7 Hz |
| Las 4 LN2F_b calladas | 6,3–6,7 Hz | 0,69–0,73 | 3,8–4,2 Hz |
| R según el tamaño en il3LN6 y lLN2F_a | 4,9–5,0 Hz | 0,91–0,94 | 8,9–9,7 Hz |

- **Sin las LN de GABA grandes, la media de las demás es 3,9–4,7 Hz**, la de Nagel.
- **Prueba de quitar y poner:** la misma red con el freno fijado (ref 3,3 → p ≈ 0,66) da PN uni 4,4–4,5 Hz, > 19 Hz 16–19 y LN sin Full 7,3–8,2. **La desinhibición es casi toda presináptica.**
- **Lectura:** en la red de hoy, las LN de GABA grandes que disparan de más inflan la media que usa la regla. Mantienen el freno sobre los receptores en 0,66 en vez de ≈ 1. En reposo hay, en la práctica, un 34 % menos de liberación receptor→PN que lo que supone la calibración (p = 1 en el reposo real).
  - Con las LN grandes en su sitio, p vuelve a ≈ 0,92, y la red tal como está da PN uni ≈ 9 Hz: **sobra excitación receptor→PN en reposo** (o falta freno), al menos un ×1,4.
  - Posibles orígenes, sin dato que elija todavía: la espontánea de los receptores de la tabla (11,8 Hz de media frente a ≈ 8 medido en la batería, medida 1 de A4); la referencia 4,6 de la regla (es la tasa de TODAS las LN, Nagel; aquí se compara con la media de las de GABA); el peso receptor→PN.
- **Siguiente prueba** (≈ 4 simulaciones): R según el tamaño + la espontánea de los receptores a la media medida (≈ 8 Hz), con p libre. Si las PN vuelven a ≈ 3,4 y A4 se cumple, ya hay arreglo de red con dato, sin tocar la regla.

## 6. Espontánea de los receptores a 8 Hz (sensibilidad declarada en PLAN-2 §C; 14 simulaciones de 30)

| Red | PN uni media | PN uni > 19 Hz | casi mudas | LN sin Full | il3LN6 / lLN2F_a |
|---|---|---|---|---|---|
| Hoy (Full de uso) | 2,7 | 8 | 77 % | 6,1 | 105 / 27 |
| LN grandes con R según el tamaño | 8,9–9,7 | 48–53 | 59–62 % | 8,8–9,2 | 20–22 / 12–15 |
| + espontánea × 0,674 (media 8) | **3,6–4,2** | **13–15** | 70–71 % | **7,2–7,9** | 18–21 / 11–13 |
| Solo la espontánea × 0,674 (LN grandes como hoy) | 1,5 | 6 | 84 % | 6,0 | 95–105 / 32 |

**Datos (A4):**
- PN uni media ≈ 3,4;
- PN uni > 19 Hz: 0 de 27 (tolerancia ≤ 11 %);
- casi mudas: la mitad;
- LN 4,6 ± 2,8 (≤ 7,4).

**Lectura:**
- **Con las LN de GABA grandes en una R fisiológica Y la espontánea de los receptores a la media genérica de 8 Hz, A4 queda a nivel de dato.**
  - PN uni media: más cerca del dato que hoy.
  - PN uni > 19 Hz: 5 %, dentro de la tolerancia.
  - LN: en el borde, igual que hoy.
  - Las casi mudas siguen por encima de la mitad, igual que hoy.
- **Las dos piezas van juntas:** cada una sola rompe A4 en sentidos contrarios.
- **No es una propuesta todavía:**
  1. el 8 Hz es un resumen genérico ⚪, que pisa una tabla por tipo en su mayoría 🟢 (Hallem y Carlson 2006, medida en neurona vacía, que puede no ser la espontánea nativa). Haría falta un dato de espontánea nativa por tipo;
  2. falta la batería completa de A4 (medidas 7–10: correlaciones, freno lateral de Olsen 2008 y leyes de Olsen 2010). Tiene que copiar estas opciones a `a4_bateria.js` el técnico.
- **La referencia de la regla del freno (4,6 Hz) se queda:** sale de 45 LN de las líneas GH298, NP3056 y LCCH3 (Nagel y Wilson 2016), en su mayoría de GABA. Compararla con la media de las LN de GABA es lo correcto.

### 6.1 El dato nativo descarta la espontánea a 8 Hz (investigador, `banco/orn_espontanea_nativa.json`, `lecturas/orn-espontanea-nativa.md`)

- **Dato:** hay espontánea NATIVA en 28 glomérulos (1 235 de 2 275 ORN).
  - Ponderada por el número de receptores, la media nativa es 12,6 Hz, frente a 11,9 de la red en esos mismos glomérulos.
  - Con la nativa donde la hay y la de la red en el resto, la media es 12,2 Hz.
- **El «≈ 8 Hz» de Wilson 2013** es la media sin ponderar de 22 neuronas basicónicas de de Bruyne (8,4), no la media del lóbulo.
- **Conclusión:** la pieza «espontánea × 0,674» de §6 **no tiene apoyo en el dato**. Se queda como sensibilidad y no se propone. La medida 1 de A4 (11,8) está bien; lo que estaba mal era su «≈ 8».
- **Consecuencia:** el exceso de excitación receptor→PN en reposo que destapan las LN grandes en su sitio (PN uni ≈ 9 Hz con el freno a p ≈ 0,92) **sigue sin explicar**. Quedan como candidatos:
  - el peso receptor→PN (0,99 pA 🟢 de Kazama, medido CON la inhibición de reposo; p = 1 lo supone);
  - el cansancio de reposo receptor→PN;
  - las propiedades de las PN (umbral, R);
  - una inhibición de reposo que falte (GABA_B postsináptico, glutamato).
- **Pregunta para la tanda 3,** con A4 completo de árbitro. Gasto: 14 de 30.

## 7. Búsqueda del exceso receptor→PN en reposo con piezas con dato (P2-42; 16 de 30)

- **Espontánea nativa por glomérulo** (28 glomérulos, 1 235 ORN; `ESP_NATIVA=1`), con las LN grandes en su sitio y el freno libre: PN uni 9,2 Hz, > 19 Hz 43–44, LN sin Full 8,2–8,6 (2 semillas). **No arregla nada**, como se predijo.
- **Peso receptor→PN:** la regla de Kazama (batería, `al_noche/*.log`, «comprobación con los pesos originales») da en el modelo 2,7–7,4 mV por disparo (DL5 6,2 · DM6 2,7 · DM4 7,4 · VM2 3,3) frente a 5,2–7,3 mV medidos 🟢 (Kazama y Wilson 2008 Fig. 4B). **El peso no sobra.** Si acaso falta en DM6 y VM2.
- **Lo que sí está medido y explica el freno de hoy:** la regla presináptica (Nagel 🟢) con la media de las LN de GABA inflada por LN grandes que disparan de más (il3LN6 ≈ 105 Hz, LN2F_b ≈ 45, lLN2F_a ≈ 27; Chou 2010 da ≈ 10 Hz 🟡 para las pan-glomerulares).
  - Con la R según el tamaño quedan en 12–22 Hz (cerca de Chou), pero la red se desinhibe.
- **Conclusión (MISION §3.6): «no ha salido con las piezas de red que tienen dato» (espontánea nativa, peso receptor→PN de Kazama, referencia del freno de Nagel).**
  - La red de hoy cumple A4 gracias a un freno inflado por LN que disparan de más. Un arreglo fisiológico de esas LN rompe A4, y no hay ninguna pieza con dato que lo compense.
  - **La red NO se propone** (P2-42). La Full se juzga en la red de hoy.
  - El exceso queda como pregunta abierta para la tanda 3: propiedades de las PN, cansancio de reposo receptor→PN o inhibición de reposo que falte.

## 8. Familia «GABA» (P2-83/84): R × 0,17 en las 18 LN de GABA > 10,2 Hz, calibrada con Chou 2010 (2 de 10 corridas)

**Montaje:** V9-A K 70 en las 4 LN2F_b, olor de 2 s, semillas 12345 y 2 (`t1red_gaba017_s12345`, `t1red_gaba017_s2`). Las 18 LN de GABA que pasan de 10,2 Hz en reposo (il3LN6, lLN2F_a, lLN2X04, lLN2T_d, LN60a, LN60b) con su R × 0,17. Comparación: la misma red sin tocar (`t1red_v9a_K70_red20_s1`).

| | Las 18 (media) | LN de GABA (media) | p del freno (4,6 / media) | LN colinérgicas | TODAS las LN | PN reposo | PN uni | PN uni > 19 Hz |
|---|---|---|---|---|---|---|---|---|
| Sin tocar | ≈ 35 | 6,8 | ≈ 0,67 | — | 7,43 | 1,49 | 3,59 | 13 |
| R × 0,17, semilla 12345 | 7,0 | 3,36 | ≈ 1,37 | 23,4 | 9,62 | 8,06 | 19,0 | 88 |
| R × 0,17, semilla 2 | 7,3 | 3,41 | ≈ 1,35 | 23,8 | 9,80 | 8,20 | 19,3 | 89 |

- Por tipo (Hz): il3LN6 18–20; lLN2F_a 13–15; lLN2X04 6–10; lLN2T_d, LN60a y LN60b a 0 (con 0,17 las pequeñas se pasan de frenada).
- **Predicción (pizarra `n-20261128-2336`):** las 18 en 10–20 Hz; PN uni 6–9; > 19 Hz 30–50; TODAS las LN 7–9; A4-5 no vuelve. **Sale en la dirección predicha, pero mucho más fuerte:** PN uni ×5 (19 Hz), 88 PN por encima de 19 Hz, TODAS las LN 9,6–9,8 (fuera de la banda 1,8–7,4). La tumba (LN ≤ 7,4 con PN uni ≤ 5 y > 19 ≤ 25) no salta.
- **Lectura: el problema es el freno presináptico.** Al calmar las LN de GABA, la media que usa la regla del freno (Nagel 2015) baja de 6,8 a 3,4 Hz y el freno sobre los receptores se suelta (p de ≈ 0,67 a ≈ 1,36). Sube la liberación receptor→PN, se encienden las PN y, con ellas, las LN colinérgicas (23 Hz), así que la media de TODAS las LN SUBE en vez de bajar. Es el mismo mecanismo de §5 y §7 (con la R según el tamaño de cada LN ya se vio: 12–22 Hz en esas LN y la red desinhibida).
- **Por eso no se corre R = Rm / superficie con la Rm de la Full** (propuesta del biólogo, plan B del director): también calma esas LN, y lo que rompe A4 no es cuánto se calman, sino que se suelta el freno. Daría la misma desinhibición (§7 ya lo enseña con R por tamaño).
- **Frase (MISION §3.6): «no ha salido la familia GABA (R × 0,17 en las 18 LN de GABA > 10,2 Hz, calibrada con Chou 2010) en la red de hoy, con V9-A K 70».** La causa es el freno presináptico de la copia: está ajustado a una media de LN de GABA inflada. Arreglar esas LN exige a la vez otra pieza de freno de reposo (o de la regla) con dato, que hoy no hay (§7).
- **Límites:** un solo valor de f (0,17) y 2 semillas. Es «no ha salido», no «no puede salir».
- **Gasto:** 2 de 10; la familia se cierra con 8 sin usar.
- **Dato nuevo (investigador, `informes/investigador-il3ln6.md`, commit 2749807):** la il3LN6 de Salman en reposo, in vivo, da 0,026 ± 0,068 Hz (8 células; mediana 0). En la copia va a ≈ 105 Hz, y a 18–20 con f 0,17. Confirma que la copia la tiene sobreexcitada. Llevarla a ≈ 0 bajaría aún más la media de las LN de GABA y soltaría aún más el freno. La conclusión de esta sección no cambia: la familia sigue cerrada y el arreglo pide a la vez otra pieza de freno de reposo con dato.
