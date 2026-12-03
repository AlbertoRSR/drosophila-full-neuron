# Propuesta de cambio de red: peso de las LN excitadoras sobre la Full × 0,4 (ingeniero, 27/11/2026; para el revisor)

*PLAN-2 §P2-50, §P2-69. Copia de la red; `al_noche/` y el motor real sin tocar. La red real la cambia solo Alberto, o con su permiso (MISION §1.3.4). Siglas: LN = interneuronas locales; PN = neuronas de proyección; Full = las 4 LN2F_b; D13 = desviación del voltaje de la Full real antes del escalón de la 3C.*

## 1. Cambio exacto

- **Qué:** multiplicar por **0,4** el peso de las sinapsis químicas de signo + que salen de una LN (ALLN) y llegan a una de las 4 LN2F_b. Hoy es nº de sinapsis de FAFB × 0,99 pA ⚪ por sinapsis.
  - Afecta a 43 LN de origen y ≈ 2 000 sinapsis por cada Full. No cambia nada más.
- **Dónde (copia):**
  - `ingenieria/t1_red.js`: `K_LNEXC=0.4 QUITAR_EN=b`;
  - `banco/m2/a4_bateria.js`: `K_LNEXC_FULL=0.4`;
  - apagado por defecto.
- **En la red real:** la misma regla en el montaje del lóbulo (`al_noche/`), solo para las conexiones ALLN(+) → LN2F_b. Lo haría el técnico con permiso.

## 2. Origen y calibración (PLAN-2 §C, declarado antes)

- **El dato que fija el factor:** D13 = 1,21 mV 🟡, la desviación del voltaje de la Full real en reposo, in vivo, con la red funcionando (`figuras/bm3C.md`). No es exigencia A1–A4 ni R1–R6.
- **Margen biológico del peso por sinapsis hacia LN:** ×0,1–×3 ⚪ (P2-22). No hay ningún dato publicado de la corriente unitaria hacia LN (`lecturas/epsc-ln.md`).
- **Diagnóstico** (`informes/ingenieria-a3.md`, P2-50):
  - el ruido de reposo que llega a la Full lo ponen casi entero las LN excitadoras (desviación de la corriente 83–89 pA; sin ellas, 15 pA);
  - con V6 en la red, la desviación del soma en reposo es 4,38 mV tal cual, 0,96 con × 0,4 y 0,71 con × 0,24.

## 3. Efecto en A1–A4: la red actual y la red × 0,4, lado a lado

**Con V6 en las 4 LN2F_b, olor de 2 s, 1 semilla** (`t1red_v6c*`, `t1red_v6cK04s10bo2`; para A1–A3 el × 0,4 es igual con y sin el cansancio, que no se adopta):

| Exigencia | Red actual | Red × 0,4 | Dato |
|---|---|---|---|
| A1, reposo LN2F_b (Hz) | 1,3 / 4,0 / 2,7 / 5,3 ✗ | **0 / 0 / 0 / 0 ✔** | ≤ 1 |
| D13, desviación del soma en reposo | 4,38 mV | **0,96 mV** | 1,21 |
| A2, pico (Hz) | 172–183 ✗ | 166–175 ✗ | 82–100 |
| A3, a 0,3 / 0,55 s desde el arranque | ✗ | 148 / 61 Hz ✗ | ≈ 12 / ≈ 4 |

Con V6 central, A2 y A3 son de la neurona y el × 0,4 no los mueve. **Pero con las finalistas de V9-A (K 20/35/100) el × 0,4 APAGA la respuesta al olor: 0 disparos en las 4 LN2F_b** (`informes/ingenieria-a3.md` §8). El × 0,4 quita ≈ 1/3 de la entrada de olor, y eso pesa en contra de proponerlo (revisión de cierre de la tanda 2, P2-77).

**A4 completo** (batería `a4_bateria.js`, fases R, T, A, P y L; V6 en las LN2F_b; `a4_v6_k1` frente a `a4_v6_k04`; 1 semilla cada una):

| # | Medida | Red actual | Red × 0,4 | Dato | ¿Igual o mejor? |
|---|---|---|---|---|---|
| 2 | PN uni, media en reposo | 3,76 Hz | 4,36 Hz | 1–5 (≈ 3,4) | dentro en las dos; se aleja del 3,4 |
| 3 | PN uni casi mudas | 163 / 230 | 164 / 230 | la mitad | igual |
| 4 | PN uni > 19 Hz | 12 (5,2 %) | 14 (6,1 %) | ≤ 11 % | dentro en las dos |
| 5 | **LN, media en reposo** | 7,29 Hz | 8,04 Hz | 4,6 ± 2,8 (≤ 7,4) | con 1 semilla parecía empeorar; **con 3 semillas pareadas NO cambia** (§3.1) |
| 7 | Correlación entre PN, mismo glomérulo / distintos | 0,55 / 0,27 | 0,52 / 0,25 | sí / ≈ 0 | igual (distintos, algo mejor) |
| 8 | Freno lateral (Olsen 2008): olor, % del inicial, 4 tramos | 57 · 56 · 59 · 60 | 58 · 59 · 60 · 61 | 27 · 32 · 33 · 37 | igual (falla en las dos) |
| 8 | Freno lateral: después, 0–250 / 250–500 ms | 87 / 100 | 86 / 96 | 47 / 67 | igual |
| 9 | Ley privada (Olsen 2010), VM7d +5…+160 | 32 / 56 / 80 / 98 / 100 / 95 | 36 / 56 / 81 / 99 / 98 / 98 | 39 / 68 / 110 / 139 / 154 / 160 | igual |
| 10 | Privado + público, VM7d +20 con +10/+30/+70 | 64 / 46 / 49 | 73 / 58 / 49 | 80 / 38 / 14 | sin decidir (1 semilla) |

Medida 1 (receptores, 11,8 Hz) y medida 6 (olor X4) sin cambio.

### 3.1 Fase R con 3 semillas pareadas (revisor; `a4_v6_k1_s1-3` frente a `a4_v6_k04_s1-3`, V6 en las LN2F_b; `ingenieria/t1_lnB.js` para las LN que reciben de las LN2F_b)

| Medida | Red actual (semillas 1 / 2 / 3) | Red × 0,4 | Diferencia pareada (media ± error) | Dato |
|---|---|---|---|---|
| 5 · LN, media en reposo | 7,34 / 7,27 / 8,29 → 7,63 ± 0,33 | 7,62 / 7,31 / 7,85 → 7,59 ± 0,16 | **−0,04 ± 0,21 Hz** | ≤ 7,4 |
| 5a · LN que reciben de las LN2F_b (n = 163) | 15,5 / 15,2 / 17,8 | 16,2 / 15,5 / 16,8 | +0,02 ± 0,53 | — |
| 5b · LN que no reciben (sin Full) | 1,78 / 1,76 / 1,84 | 1,76 / 1,76 / 1,78 | −0,03 ± 0,02 | — |
| 2 · PN uni, media | 3,95 / 3,72 / 3,82 | 4,01 / 4,39 / 4,32 | +0,41 ± 0,18 | 1–5 (≈ 3,4) |
| 4 · PN uni > 19 Hz (de 230) | 12 / 10 / 9 | 14 / 15 / 14 | +4,0 ± 1,0 | ≤ 11 % (25) |

**Decisión con el criterio de la revisión** («deja de cumplir» solo si la diferencia pareada pasa de 2 errores y el lado × 0,4 queda por encima de 7,4 contando su error):
- **Medida 5: el × 0,4 NO la cambia** (−0,04 ± 0,21).
  - El 7,29 → 8,04 de 1 semilla era ruido.
  - Con V6 en las Full, los dos lados quedan en ≈ 7,6 ± 0,2–0,3, en el borde del tope de 7,4: sin decidir frente al dato, pero igual en las dos redes.
  - Las LN que reciben de la Full no cambian, así que la Full de V6 en reposo no estaba frenando el lóbulo de forma medible.
- **Medida 4: sube 4 ± 1 PN** (≈ 4 errores, real), de 4,6 a 6,2 %. Sigue dentro de la tolerancia (≤ 11 %): no deja de cumplir.
- **Medida 2:** +0,41 ± 0,18 (≈ 2 errores), dentro de 1–5 en los dos lados.
- **Con la regla de P2-13, el × 0,4 NO rompe A4.**

## 4. Lectura y recomendación (actualizada 27/11 tras el A4 pareado)

- **El × 0,4 consigue lo que busca:** la Full queda callada en reposo (A1 ✔ en las 4) con un ruido de reposo cercano al real (0,96 frente a 1,21 mV). **No rompe A4:** la medida 5 no cambia con 3 semillas pareadas; las medidas 2 y 4 se mueven, pero dentro de su dato.
- **Lo que sí cambia, y es la razón para no aplicarlo todavía a la red real:** el × 0,4 quita también ≈ 1/3 de la entrada de olor a la Full.
  - Con él, las finalistas de V9-A (K 20/35/100) no disparan con olor en la red: A2 = 0 (`informes/ingenieria-a3.md` §8).
  - Mientras ninguna Full candidata dé A1 y A2 a la vez en la red × 0,4, el cambio arregla A1 a costa de A2.
- **Recomendación:** usarlo en la copia como configuración de trabajo declarada para A1 y D13 (decisión del director, P2-73), y NO aplicarlo todavía a la red real. Se volverá a proponer si una Full candidata cumple A1–A2 con él.
- **Versión del modelo:** los A4 y las corridas t1red_v6c* usan `entrega/full-v2/candidatos/v6`, con el v6.js nuevo. El técnico confirma que las copias viejas daban la misma tabla (commit 5132d34).

## 5. Archivos

- Corridas: `banco/resultados/a4_v6_k1_20261127-223458-747ea2.json`, `a4_v6_k04_20261127-223434-c81322.json`, `a4_v6_k1_s{1,2,3}_*.json`, `a4_v6_k04_s{1,2,3}_*.json`, `t1_lnB_20261127-225951-ad17dd.json`, `t1red_v6c_*`, `t1red_v6cK04s10bo2_*`, `t1red_v6cK015_*`.
- Informes: `informes/ingenieria-a3.md` §5–§7, `informes/ingenieria-familia-red.md`, `informes/red-validacion-actual.md` (lista A4).
- Calibración: `informes/PLAN-2.md` §C («Red · peso LN excitadoras → Full»).
