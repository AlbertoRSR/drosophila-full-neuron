# Ingeniería · choque de R: la subida de la 3C y la de Salman contra el árbol real de la 7178 (ingeniero, 26/11/2026)

*PLAN-2 §P2-27 (1). Sin simular la neurona: álgebra de un árbol PASIVO (Hines + Euler implícito). Guion `ingenieria/choque_R.js` (copia de `motor3_cable2.js`). Resultados en `banco/resultados/choqueR_20261126-223905-2f6677.json` (tabla), `…-224304-fdcf7c.json` (continua a lo largo del árbol) y `…-224337-13dc0d.json` (pulsos). Corrido en el servidor (REMOTO=0, < 1 min): el `.swc` del árbol no se copia al PC.*

**Siglas:**
- R = resistencia de entrada en el soma;
- τ_m = Rm·Cm, la constante de la membrana;
- Rm = resistencia de la membrana por superficie;
- Cm = capacidad por superficie;
- Ri = resistencia del citoplasma;
- t63 / t90 = tiempo hasta el 63 % / 90 % del salto final.

## 1. Método

- **Árbol:** FlyWire v783, 15 702 compartimentos, superficie 75 772 µm² (radio mínimo 0,1 µm).
- **Membrana:** Rm uniforme. Para cada R de entrada se despeja Rm por bisección.
- **Cm de la anatomía:** 1 µF/cm² (C total 758 pF) y 0,77 µF/cm² (Gunay 🟢; 583 pF). Ri 103, 164 y 266 Ω·cm (las PN de Gouwens 🟢).
- **Protocolo:** escalón en el soma, sin sello (vetado, P2-26).
  - Fracción = V(t) / V en continua (no depende de la corriente).
  - 3C 🟡 (`figuras/bm3C.md`, D4): 0,73 / 0,83 / 0,91 a 30 / 50 / 100 ms, ± 0,02 y ± 29 ms de pluma.
  - Salman 🟢 (`banco/salman_7full.json`): t63 mediana 5,6 ms (2,7–34,6); t90 mediana 28 ms (25,4–99,3).

## 2. Resultado

| Cm (µF/cm²) | Ri (Ω·cm) | R entrada (MΩ) | τ_m (ms) | Rm (kΩ·cm²) | fracción a 30 / 50 / 100 ms | t63 / t90 (ms) |
|---|---|---|---|---|---|---|
| 1 | 164 | 50 | 16.9 | 16.9 | 0.88 / 0.97 / 1.00 | 13.0 / 32.3 |
| 1 | 164 | 80 | 30.6 | 30.6 | 0.72 / 0.87 / 0.98 | 22.6 / 58.1 |
| 1 | 164 | 120 | 51.3 | 51.3 | 0.56 / 0.72 / 0.90 | 37.5 / 98.2 |
| 1 | 164 | 180 | 86.1 | 86.1 | 0.41 / 0.56 / 0.77 | 63.6 / 167.8 |
| 1 | 164 | 250 | 130.0 | 130.0 | 0.31 / 0.44 / 0.64 | 98.3 / 258.7 |
| 1 | 164 | 400 | 230.9 | 230.9 | 0.20 / 0.29 / 0.45 | 183.3 / 474.1 |
| 1 | 164 | 605 | 376.2 | 376.2 | 0.14 / 0.20 / 0.32 | 312.9 / 794.1 |
| 1 | 103 | 50 | 19.1 | 19.1 | 0.86 / 0.95 / 1.00 | 14.1 / 36.2 |
| 1 | 103 | 80 | 34.8 | 34.8 | 0.68 / 0.83 / 0.96 | 25.4 / 66.7 |
| 1 | 103 | 120 | 58.3 | 58.3 | 0.52 / 0.68 / 0.87 | 43.2 / 114.1 |
| 1 | 103 | 180 | 96.7 | 96.7 | 0.38 / 0.51 / 0.72 | 74.1 / 194.3 |
| 1 | 103 | 250 | 144.2 | 144.2 | 0.28 / 0.40 / 0.59 | 114.5 / 296.1 |
| 1 | 103 | 400 | 250.7 | 250.7 | 0.18 / 0.26 / 0.41 | 209.8 / 531.2 |
| 1 | 103 | 605 | 400.9 | 400.9 | 0.12 / 0.18 / 0.29 | 350.5 / 870.1 |
| 1 | 266 | 50 | 15.2 | 15.2 | 0.90 / 0.98 / 1.00 | 12.4 / 29.9 |
| 1 | 266 | 80 | 27.0 | 27.0 | 0.75 / 0.89 / 0.99 | 20.8 / 51.7 |
| 1 | 266 | 120 | 44.9 | 44.9 | 0.60 / 0.76 / 0.93 | 33.3 / 85.3 |
| 1 | 266 | 180 | 75.3 | 75.3 | 0.45 / 0.60 / 0.81 | 55.0 / 143.7 |
| 1 | 266 | 250 | 114.7 | 114.7 | 0.34 / 0.47 / 0.69 | 84.1 / 221.4 |
| 1 | 266 | 400 | 207.4 | 207.4 | 0.22 / 0.32 / 0.50 | 156.6 / 411.9 |
| 1 | 266 | 605 | 344.4 | 344.4 | 0.15 / 0.22 / 0.36 | 271.2 / 703.4 |
| 0.77 | 164 | 50 | 13.0 | 16.9 | 0.93 / 0.99 / 1.00 | 10.1 / 24.9 |
| 0.77 | 164 | 80 | 23.5 | 30.6 | 0.80 / 0.92 / 0.99 | 17.4 / 44.6 |
| 0.77 | 164 | 120 | 39.5 | 51.3 | 0.64 / 0.80 / 0.95 | 28.8 / 75.6 |
| 0.77 | 164 | 180 | 66.3 | 86.1 | 0.48 / 0.64 / 0.84 | 48.9 / 129.2 |
| 0.77 | 164 | 250 | 100.1 | 130.0 | 0.37 / 0.51 / 0.72 | 75.7 / 199.3 |
| 0.77 | 164 | 400 | 177.8 | 230.9 | 0.25 / 0.35 / 0.53 | 141.2 / 365.2 |
| 0.77 | 164 | 605 | 289.7 | 376.2 | 0.17 / 0.24 / 0.38 | 241.0 / 611.5 |
| 0.77 | 103 | 50 | 14.7 | 19.1 | 0.91 / 0.98 / 1.00 | 10.9 / 27.9 |
| 0.77 | 103 | 80 | 26.8 | 34.8 | 0.76 / 0.89 / 0.98 | 19.6 / 51.4 |
| 0.77 | 103 | 120 | 44.9 | 58.3 | 0.60 / 0.76 / 0.92 | 33.2 / 87.9 |
| 0.77 | 103 | 180 | 74.5 | 96.7 | 0.44 / 0.59 / 0.80 | 57.1 / 149.7 |
| 0.77 | 103 | 250 | 111.0 | 144.2 | 0.34 / 0.46 / 0.67 | 88.1 / 228.1 |
| 0.77 | 103 | 400 | 193.1 | 250.7 | 0.22 / 0.31 / 0.49 | 161.6 / 409.1 |
| 0.77 | 103 | 605 | 308.7 | 400.9 | 0.15 / 0.22 / 0.35 | 269.9 / 670.1 |
| 0.77 | 266 | 50 | 11.7 | 15.2 | 0.95 / 0.99 / 1.00 | 9.6 / 23.0 |
| 0.77 | 266 | 80 | 20.8 | 27.0 | 0.83 / 0.94 / 1.00 | 16.0 / 39.7 |
| 0.77 | 266 | 120 | 34.6 | 44.9 | 0.68 / 0.84 / 0.97 | 25.7 / 65.7 |
| 0.77 | 266 | 180 | 58.0 | 75.3 | 0.52 / 0.68 / 0.88 | 42.4 / 110.7 |
| 0.77 | 266 | 250 | 88.3 | 114.7 | 0.41 / 0.55 / 0.77 | 64.8 / 170.5 |
| 0.77 | 266 | 400 | 159.7 | 207.4 | 0.27 / 0.38 / 0.57 | 120.6 / 317.2 |
| 0.77 | 266 | 605 | 265.2 | 344.4 | 0.19 / 0.27 / 0.42 | 208.8 / 541.7 |

**Lectura:**
- **La 3C pide R ≈ 75–130 MΩ** en todas las variantes. En la central (Cm 1, Ri 164), 80 MΩ dan 0,72 / 0,87 / 0,98 y 120 MΩ dan 0,56 / 0,72 / 0,90: el 30 ms pide ≈ 80 y el 100 ms pide ≈ 120. La forma no cuadra del todo con UNA Rm uniforme: la real tiene una subida más rápida y una cola más lenta, como dos tiempos.
- **Con 605 MΩ:** 0,12–0,19 / 0,18–0,27 / 0,29–0,42. **Falla ×2,5–4.** Con 400 MΩ, ×2–4. Con 250 MΩ, ×1,2–2,6.
- **Predicción del biólogo (3C → 80–250 MΩ; > 400 revisaría su veto): se cumple**, en la mitad baja de su rango. El veto de la R se sostiene.
- **Salman:** su t90 (28 ms) pide ≈ 50 MΩ (23–36 ms con 50 MΩ), en su rango medido (34–116, mediana 46 🟢). Su t63 (5,6 ms) no la da ningún árbol pasivo uniforme (≥ 9,6 ms incluso con 50 MΩ): es la fase rápida de ≈ 4 ms, más rápida que el árbol. Puede ser una membrana no uniforme o el electrodo; no la explico aquí.
- **3C frente a Salman:** piden la misma clase de célula, de R ≈ 50–130 MΩ. Queda un factor ≈ 2, no 10. Cuadra con la lectura E1 del biólogo: la 3C se hizo con una corriente de ≈ 170–290 pA (21,7 mV / 75–130 MΩ), no con 50.

## 3. Consecuencia para V2 (zona de disparo detrás del «cuello»): margen recalculado — **SUPERADO: árbol inflado; ver `informes/ingenieria-v2.md` §2.5 (árbol limpio: a 64 µm el disparo llega ×0,63–0,87)**

**Continua a lo largo del árbol** (corriente en el soma; V del sitio / V del soma; Cm 1, Ri 164):

| R | 20 µm | 66 µm (fin del tronco) | 100 µm | 150 µm |
|---|---|---|---|---|
| 80 MΩ | 0,99 | 0,76 | 0,53 | 0,24 |
| 120 MΩ | 0,99 | 0,81 | 0,61 | 0,34 |

**Disparo de 0,5–1 ms (pulso de corriente) en cada sitio → altura en el soma / altura local:**

| R | 20 µm | 66 µm | 100 µm |
|---|---|---|---|
| 80 y 120 MΩ | ×0,46–0,63 | ×0,04–0,08 | ×0,01 |

- **El motivo de V2 desaparece con los vetos.** V2 buscaba que la zona no viera los −23,6 mV absolutos de la meseta (sello a −46, R 435–605). Con el reposo a −62 y la 3C en ΔV (P2-26), la meseta del soma queda a ≈ −40 mV, con el sodio disponible (h∞ de O'Dowd ≈ 0,5). La zona junto al soma ya no está bloqueada.
- **El cuello alto ya no cabe.** Con R ≈ 75–130 MΩ, el cuello de 300–500 MΩ que pedía la cuenta vieja no puede existir: sería mayor que la R de entrada. El margen nuevo es R_c ≤ ≈ 0,6 × R ≈ 20–80 MΩ. Es justo la anatomía (soma → fin del tronco: 32 / 51 / 83 MΩ con Ri 103 / 164 / 266).
- **Y la anatomía no deja poner la zona detrás de él sin perder R6:**
  - con la zona al fin del tronco (66 µm) baja ≈ 5 mV en la meseta (0,76–0,81 del ΔV del soma), pero el disparo llega al soma × 0,04–0,08: con 80 mV locales, 3–6 mV frente a ≥ 15 (R6; real ≈ 28). Fallo > ×3;
  - con la zona a ≤ 20 µm llega × 0,46–0,63 (R6 cabe), pero entonces no hay cuello.
- **Conclusión (con la frase de MISION §3.6):** «no puede salir V2 con el árbol real y una R de 75–130 MΩ (la que pide la 3C), porque la resistencia del tronco que baja la zona unos mV atenúa el disparo ×13–25 en el soma y R6 falla más de 3 veces su margen (demostrado en pasivo)».
  - Abierto: un tronco con sodio que regenere el disparo hacia el soma. El soma no lleva canales (Ravenscroft), pero el tronco podría. Eso ya es V3/V6 con una zona larga, no V2.
- **La cuenta de servilleta del cuello en el motor 2** (`ingenieria/v2_servilleta.js`, 6354a82) y la criba `v2_criba.js` usan los cimientos vetados (sello, ΔV 21,75 a 50 pA, R efectiva 435). Quedan como información. La declaración de V2 en PLAN-2 §C hay que retirarla o rehacerla (ver mi informe al director).

## 4. CORRECCIÓN (26/11, ≈ 23:00): la superficie del árbol estaba inflada; con la buena, la 3C pide más R

**El hallazgo es del técnico.** `choque_R.js` (y antes `motor3_cable2.js`) contaba 75 772 µm². `motor3/reducir.js` cuenta 49 768 µm². He añadido a `choque_R.js` la opción LIMPIO=1, con los criterios de `reducir.js`:
- cilindros sin la pendiente del radio;
- área 0 dentro del radio del soma;
- fuera los 204 subárboles de < 50 µm de cable unidos a ≤ 20 µm del soma (6 880 µm²).

Con eso salen **56 465 µm²**. El 13 % que queda frente a `reducir.js` es de detalle de reparto y está por comprobar con el técnico.

### 4.1 Cuál es la buena: la limpia

1. **Las neuronas de insecto son unipolares:** del soma sale una sola neurita y el soma no tiene dendritas. Los 204 apéndices cortos pegados al soma son la malla del soma esqueletizada, no membrana.
2. **La pendiente junto al soma es un artefacto:** son nodos del interior de la esfera del soma con su radio (6 → 0,5 µm). Contarla multiplica la superficie del soma muchas veces.
3. **Comprobación independiente:** Salman da C = τ1/R con mediana ≈ 370 pF 🟢. Con Cm 0,77–1, eso pide ≈ 37 000–48 000 µm²; encaja con 50 000–56 000 y no con 76 000.

**Las cifras de §2–§3 quedan RETIRADAS**, y con ellas «la 3C pide 75–130 MΩ» de P2-29.

### 4.2 Resultado con mi LIMPIO — **AVISO (23:10): sigue inflado cerca del soma**

**Por qué no vale:** mi LIMPIO deja **7 420 µm² a ≤ 20 µm del soma (1 247 puntos)**; el árbol completo de `reducir.js` deja 723. Quedan restos de la malla del soma que mi criterio no quita.

**Cuánto cambia:** en el árbol completo del técnico, la R de entrada en función de Rm (Cm 1, Ri 164) es:

| Rm (kΩ·cm²) | R de entrada (MΩ) |
|---|---|
| 4,8 | 100 |
| 17,7 | 161 |
| 40 | 234 |

Con mi LIMPIO, la misma Rm 17,7 da 100 MΩ.

**Qué se usa:** las cifras de esta tabla y de §4.3 se sustituyen por las del árbol completo del técnico (§4.4, pendiente). Lo que sigue queda solo como registro.

#### Resultado con mi LIMPIO (registro)

Ri 164 / 103 / 266 Ω·cm; Cm 1 y 0,77 µF/cm²; C total 565 / 435 pF.
- El cable solo (Rm → 0) da ≈ 1 MΩ: no hay suelo cerca de 100 MΩ. Si el árbol del motor 3 pide Rm 4,8 para R 100, la diferencia está en el ajuste del reducido; hay que verlo con el técnico.

**Cm 1, Ri 164:**

| R | τ_m (ms) | Fracción a 30 / 50 / 100 ms | t63 / t90 (ms) | Continua a 66 µm / 100 µm |
|---|---|---|---|---|
| 46 | 5,5 | 1,00 / 1,00 / 1,00 | 3,7 / 9,2 | 0,59 / 0,31 |
| 80 | 12,5 | 0,96 / 0,99 / 1,00 | 7,2 / 19,7 | 0,67 / 0,41 |
| 100 | 17,7 | 0,91 / 0,97 / 1,00 | 9,7 / 28,2 | 0,71 / 0,45 |
| 120 | 23,6 | 0,85 / 0,94 / 0,99 | 12,7 / 38,1 | 0,74 / 0,50 |
| 150 | 33,5 | 0,76 / 0,88 / 0,98 | 18,2 / 55,6 | 0,77 / 0,55 |
| 250 | 72,9 | 0,54 / 0,67 / 0,85 | 43,5 / 130 | 0,85 / 0,68 |

**Con las otras Ri y Cm**, la 3C (0,73 / 0,83 / 0,91):
- Ri 103: ≈ 150–200 MΩ;
- Ri 266: ≈ 200–250 MΩ;
- Cm 0,77: ≈ 150–250 MΩ.

Todas las tablas están en `banco/resultados/choqueR_*.json`, la última corrida, con LIMPIO.

### 4.3 Lectura

- **La 3C pide R ≈ 150–250 MΩ** (antes 75–130). El punto de 30 ms pide la parte baja y el de 100 ms la alta. 605 MΩ siguen fallando (×2–3): **el veto del biólogo se sostiene**.
- **La τ de Salman (t90 28 ms) pide R ≈ 100–120 MΩ** (antes ≈ 50). Su R MEDIDA (34–116, mediana 46) da con este árbol t90 de 7–11 ms: **la R y la τ de Salman no cuadran a la vez con un árbol de Rm uniforme**, por un factor ≈ 2–2,5.
  - Su t63 (5,6 ms) sí cuadra con R ≈ 60–80 MΩ.
  - Lo más probable ⚪: una Rm NO uniforme (soma y zona proximal más permeables que el árbol), que da la fase rápida y una R baja con una cola lenta. También puede ser C extra en el árbol.
- **3C frente a Salman:** 150–250 frente a 46 medido (100–120 por la τ). La diferencia es de ×1,3–5 según con qué se compare. No es el ×10 de antes, pero tampoco el ×2 de P2-29.
- **Cimiento que propongo para V6** (lo decide el director):
  - R central 100–120 MΩ, donde coinciden la τ de Salman y el máximo medido de Salman (116; 151 en el último tercio de N5);
  - sensibilidad hacia la 3C (150–250) y hacia la mediana medida de Salman (46);
  - Cm 0,77–1 sobre la superficie limpia (≈ 50 000–56 500 µm²; 380–565 pF);
  - Rm uniforme como primera aproximación y, si V6 no reproduce a la vez la fase rápida y la lenta, una variante con el soma y el tronco más permeables (⚪, declarada).
  - La corriente de la 3C para ΔV 21,7 mV con R 150–250 es ≈ 90–145 pA; con R 100–120, ≈ 180–220 pA.
- **V2:** la continua a 66 µm es 0,59–0,85 con la superficie limpia. La lectura de §3 no cambia (la atenuación del disparo hay que rehacerla con este árbol; la corrida de confirmación en el motor 3 la decide).


### 4.4 Con el árbol COMPLETO limpio del técnico (`motor3/tabla_subida.log`/.json; 121 671 nodos, 49 768 µm², 723 µm² a ≤ 20 µm)

**Membrana junto al soma: se decide por anatomía, no por la R que dé.**
- La neurona de insecto es unipolar: del soma sale una sola neurita y no hay dendritas en el soma. Los apéndices cortos y la «pendiente» 6 → 0,5 µm son la malla del soma esqueletizada. La superficie buena es la del técnico.
- **Comprobación independiente** (la C total): Salman C = τ1/R ≈ 370 pF de mediana (98–1 160) 🟢. El árbol limpio da 498 pF con Cm 1 y 383 con Cm 0,77: cuadra. Con mi superficie inflada daba 580–760.

**Qué R pide cada dato:**

| Variante | Subida de la 3C (0,73 / 0,83 / 0,91) | t90 de Salman (28 ms) |
|---|---|---|
| Cm 1, Ri 103 | ≈ 200 MΩ (0,71 / 0,83 / 0,95) | ≈ 130 |
| Cm 1, Ri 164 | ≈ 250 MΩ (0,73 / 0,84 / 0,95) | ≈ 170 |
| Cm 1, Ri 266 | ≈ 400 MΩ (0,64 / 0,75 / 0,88) | ≈ 240 |
| Cm 0,77, Ri 103 | ≈ 230 MΩ | ≈ 150 |
| Cm 0,77, Ri 164 | ≈ 300 MΩ (0,70 / 0,81 / 0,94) | ≈ 190 |

- **La R medida de Salman (34–116 MΩ, mediana 46)** da en todas las variantes τ_m 0,4–11 ms y t90 de 0,8–14 ms, frente a 28 medida. **La R y la τ de Salman son incompatibles bajo CUALQUIER Rm uniforme**, por un factor ≈ 1,5–5 en R. Es el dato para la variante de Rm no uniforme ⚪: soma y tronco más permeables (dan la R baja y la fase rápida de ≈ 4 ms) y árbol menos permeable (da la cola lenta de ≈ 41 ms).
- **La 3C pide 200–400 MΩ**, y Salman, por su τ, 130–250. Se solapan en ≈ 200–250 MΩ (Ri 103–164, Cm 0,77–1), con Rm ≈ 29–64 kΩ·cm². Es algo más que las PN (8–26 🟢, Gouwens), pero la Full no es una PN.
- **R 100–120 MΩ (P2-35) no casa con nada bajo Rm uniforme:** τ_m 2–17 ms, t90 2–23 ms y la 3C al 0,94–1,00 a 30 ms. **No la propongo.**
- **Veto de los 605 MΩ (aviso honrado):**
  - con este árbol, 400 MΩ ya caben en la 3C con Ri 266 (0,64 / 0,75 / 0,88);
  - 605 MΩ quedan ≈ ×1,5–2 más lentos, no > ×3, así que la regla 3.4 ya no los refuta solo por la forma;
  - la predicción del biólogo («3C → 80–250; si > 400, se revisa») queda en el borde: 200–400. Se lo paso a él.
  - Lo que sigue contra 605: que no cuadra con la τ de Salman (t90 28 pide ≤ 250) y que necesitaría Rm ≈ 150–250 kΩ·cm².

### 4.5 Cimiento que propongo para V6 (lo decide el director)

1. **Árbol:** el completo limpio del técnico (49 768 µm²), con Cm 1 y Cm 0,77 de sensibilidad.
2. **Central:** Rm uniforme con R ≈ 200–250 MΩ (Ri 164: Rm 29–46 kΩ·cm², τ_m 29–46 ms). Ahí coinciden la forma de la 3C y la τ de Salman.
   - Con esa R, la corriente que da ΔV 21,7 mV es ≈ 90–110 pA.
   - La R medida de Salman (C) fallará por ×2–5: se declara como el choque de laboratorios que ya conocemos.
3. **Variante declarada ⚪:** Rm no uniforme, con soma y tronco (≤ 66 µm) permeables y árbol de Rm alta, ajustada a la R medida de Salman (46) y a su τ lenta (≈ 41 ms). Comprobar si da la fase rápida (≈ 4 ms) y la cola de la 3C.
4. **Descartado:** R 100–120 MΩ con Rm uniforme (P2-35). No cuadra ni con la 3C ni con la τ de Salman.
5. **Consecuencia para V2:** con R 200–250 la continua y la atenuación del tronco cambian, y el árbol viejo de la corrida de confirmación (`arbol-7178.json`) tampoco es el bueno. La atenuación del disparo al soma hay que rehacerla con el árbol limpio antes de redactar la frase final de V2.

### 4.6 Cierre
- **Decisión del director:** PLAN-2 §P2-38 fija R 200 MΩ (175–250) con el árbol limpio, y explica la R baja de Salman con una derivación en el soma solo en el protocolo C.
- **Coincide con §4.4–4.5:** el solape de la 3C y de la τ de Salman es 200–250 MΩ.
- **Razón física a favor de la derivación (⚪):** una conductancia en el soma (por ejemplo, la boca de la pipeta o daño local) baja la R medida y da una fase rápida local, con la constante de C_soma frente a la derivación + el tronco. Deja la cola lenta del árbol. Así explica a la vez la R de 46 MΩ y la t63 de 5,6 ms de Salman, que la Rm uniforme no explicaba.
- **No veo razones para corregirlo.**
