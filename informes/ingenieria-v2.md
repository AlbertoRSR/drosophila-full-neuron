# V2 · zona de disparo detrás del «cuello»: cierre (ingeniero, 26/11/2026)

*PLAN-2 §P2-30 y §P2-38/39. Siglas: R = resistencia de entrada; R_c = resistencia del cuello (soma → zona); ΔV = salto de la meseta de la 3C (21,7 mV); R6 = altura del disparo en el soma ≥ 15 mV (real ≈ 28).*

## 1. Lo que se ha hecho

| Pieza | Coste | Archivo | Vale como |
|---|---|---|---|
| Cuenta pasiva del cuello en la cadena del motor 2 (cimientos viejos: sello, ΔV 21,75 a 50 pA) | 0 simulaciones | `ingenieria/v2_servilleta.js` | prueba de que D4 no identifica R_c |
| Criba en el motor 2 (bases B2 y r4; R_c 51–450; 40/50/60 pA; cimientos viejos) | 2 trabajos | `banco/resultados/v2criba_*.json` | solo informa |
| Confirmación en el motor 3: árbol VIEJO (`arbol-7178.json`), R 100, sin sello, zona en el tronco / desde 66 / desde 100 µm, I del ΔV y 50 pA, 6 y 3 s, 8 semillas | 3 trabajos | `ingenieria/v2_m3.js`, `banco/resultados/v2m3_*.json` | solo informa: el árbol y la R ya no son los del cimiento (P2-38) |
| Atenuación y continua en el árbol COMPLETO limpio, R ≈ 200 (técnico; Ri 103/164/266, τ 13–46) | 0 simulaciones | `motor3/m3_0_v6.log` | **es la prueba que cuenta** |

## 2. Resultados

1. **D4 no identifica R_c.** En la cadena cuerpo–cuello–zona–ramas, con D1 y ΔV fijados, el soma a 6/30/50/100 ms cambia < 0,5 mV entre R_c 32 y 500 MΩ: solo cuenta la suma R_c + R_t. La calibración que pedía la auditoría (R ≈ 300 MΩ por la subida rápida) no es posible.
2. **El cuello alto no cabe.** Con el cimiento (R ≈ 200 MΩ, P2-38), R_c no puede pasar de la R de entrada. La anatomía da 32–83 MΩ (soma → fin del tronco).
3. **Criba vieja (cimientos vetados), como información.** Al subir R_c, la zona baja de −27 a −49 mV, pero el disparo en el soma cae de 8–27 mV (R_c 51–150) a 4,6–7 mV (R_c 250–450), con pocos disparos y el primero demasiado pronto.
4. **Confirmación vieja en el motor 3 (árbol viejo, R 100, τ_m 5 ms).** 0 disparos con la zona en el tronco y desde 66 µm, con 205–213 pA y con 50 pA. La zona a 100 µm no la apunto: su trabajo seguía en el PC al escribir esto.
   - Con esa membrana tan rápida y los canales del r4 no hay disparo, esté donde esté la zona.
   - No dice nada del cuello. Lo cubre V6 con el árbol y la R buenos.
5. **Árbol limpio, R ≈ 200 MΩ** (la prueba que cuenta; pulso de 1 ms, pasivo):

| Zona en… | Continua (escalón en el soma) sitio/soma | Disparo que llega al soma |
|---|---|---|
| ~40 µm (tronco) | 0,81–0,92 | ×0,79–0,95 |
| ~64 µm (fin del tronco) | 0,63–0,86 | ×0,63–0,87 |
| ~100 µm (primaria) | 0,33–0,66 | ×0,07–0,15 |
| ~145 µm (primaria) | 0,15–0,50 | ×0,01–0,025 |

   - **En el árbol limpio el tronco es eléctricamente compacto.** Una zona al final del tronco (≈ 64 µm) queda un 14–37 % por debajo del ΔV del soma (meseta del soma ≈ −40 mV en ΔV; zona ≈ −43…−48) y aun así el disparo llega al soma con ×0,63–0,87. R6 cabe con holgura: con 80 mV locales, 50–70 mV en el soma.
   - **CORRECCIÓN:** mi «×0,04–0,08 a 66 µm» (`ingenieria-choque-R.md` §3) salía del árbol con la superficie inflada y queda retirado.

## 3. Atenuación con pulsos de 1–5 ms y Cm 0,77 (a petición del matemático; `ingenieria/v2_pulsos.js`, árbol completo limpio, pasivo, sin simular la neurona)

Cociente altura en el soma / altura en la zona, con un pulso de 100 pA de D ms:

| Cm, Ri, R | 40 µm (1/2/3/5 ms) | 64 µm | 100 µm | 145 µm |
|---|---|---|---|---|
| 1, 164, 200 | 0,90 / 0,96 / 0,98 / 0,99 | 0,78 / 0,90 / 0,94 / 0,96 | 0,12 / 0,17 / 0,21 / 0,24 | **0,016 / 0,026 / 0,035 / 0,049** |
| 1, 164, 250 | 0,90 / 0,96 / 0,98 / 0,99 | 0,78 / 0,90 / 0,94 / 0,96 | 0,12 / 0,18 / 0,21 / 0,25 | 0,017 / 0,027 / 0,036 / 0,051 |
| 1, 103, 200 | 0,95 / 0,98 / 0,99 / 0,99 | 0,87 / 0,95 / 0,96 / 0,97 | 0,16 / 0,21 / 0,25 / 0,29 | 0,024 / 0,039 / 0,051 / 0,071 |
| 0,77, 164, 200 | 0,93 / 0,97 / 0,98 | 0,83 / 0,93 / 0,95 | 0,14 / 0,19 / 0,22 | 0,020 / 0,031 / 0,041 |
| 0,77, 103, 200 (el peor) | 0,97 / 0,99 / 0,99 | 0,91 / 0,96 / 0,97 | 0,18 / 0,23 / 0,27 | **0,029 / 0,046 / 0,060** |

Ri 266 da cocientes menores que Ri 164 (la corrida se cortó por tiempo antes de esas filas; la tabla del técnico, con 1 ms, da ×0,010 a 145 µm).

**Criterio de R6 «falla más de 3 veces»** (fijado por el matemático): altura en el soma < 15/3 = 5 mV.

- Disparo de ≤ 1 ms: ≤ 0,029 en todas las variantes → con ≤ 110 mV en la zona, ≤ 3,2 mV en el soma. Cumple el criterio.
- Disparo de 2 ms: ≤ 0,046 → con ≤ 100 mV en la zona, ≤ 4,6 mV. Cumple. Con 110 mV, el peor caso da 5,1: no.
- Disparo de 3 ms: hasta 0,060, es decir 4,8–6,6 mV. **No** se puede afirmar.
- La anchura medida del disparo en LN es 2,12 ± 0,40 ms (Seki 2010, Tabla 1 🟢), en el soma. En la zona sería algo más estrecho ⚪.

## 4. Conclusiones (frases de MISION §3.6: aceptadas por el matemático; OK REVISOR a las frases (1) y (2), P2-49)

- **«No puede salir V2 con un cuello de R mayor que la R de entrada (> 250 MΩ con el cimiento de P2-38; > 300 en su sensibilidad), porque sin derivación en el soma R_c < R_in (demostrado, cuenta pasiva).»**
  - Apoyo, no prueba: la parte rápida que depende de R_c dura τ ≈ C_soma·R_c ≈ 1–7 ms (C_soma ≈ 13,5 pF, R_c 100–500 MΩ), muy por debajo de los 29 ms en que empieza a valer la lectura de D4. A 30–100 ms solo cuenta la suma, así que la 3C no puede ver el cuello.
  - La cuenta de `v2_servilleta.js` usa cimientos retirados y solo queda como ilustración.
- **«No puede salir con la zona de disparo a ≥ 145 µm si el camino hasta el soma es pasivo ⚪ y el disparo dura ≤ 2 ms en la zona (⚪; en el soma de otras LN mide 2,1 ± 0,4 ms, Seki) con ≤ 100 mV, porque llega al soma con ×0,016–0,046 (< 5 mV; R6 falla por más de ×3) (demostrado en pasivo, árbol completo limpio, Ri 103–266 — con 266 solo se miró con 1 ms, y solo baja el cociente —, R 200–250, Cm 0,77–1).»** Revisada y aceptada por el matemático (27/11).
  - «Camino pasivo» es ⚪: Ravenscroft da el soma sin canales, no la neurita primaria. Con sodio en la neurita, la frase no vale.
  - Con un disparo de ≤ 1 ms vale para cualquier altura de hasta 110 mV.
- **A 100 µm: «sin correr»** (corrección del revisor; PLAN-2 §P2-49). La atenuación ×0,12–0,29 deja 9–32 mV en el soma, así que no hay frase negativa. La zona a 100 µm entra como variante de zona de V6 y se juzga allí.
- **Lo que queda vivo** (zona al final del tronco, ≈ 40–64 µm; ×0,78–0,99) pasa a V6 como variante (P2-40).
- **Gasto de V2:** 5 trabajos de simulación, de cimientos superados; las cuentas pasivas, sin simular la neurona. Sobran 55.
