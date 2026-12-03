# Salman 2026: las 7 Full en bruto. Lo activo comprobado por el lector, con sus errores

*Lector, 26/11/2026, tanda 0 (MISION §2 T0.2; PLAN-2 §P2-4 y §P2-6). Datos 🟢 medidos de los .abf de OSF. Línea VT043679; la corriente es el COMANDO del protocolo (no está medida).*

## 0. Quién hace qué

- **Investigador:** extracción completa, con lo pasivo (V de base, R de entrada, τ) y lo activo, en `figuras/salman_abf_leer.py` → `banco/salman_7full.json`. Usa todas las repeticiones de cada célula («oficial»). Su texto irá a `lecturas/salman-7full.md`.
- **Lector (esto):** comprobación INDEPENDIENTE de lo activo, con otro detector. Va sobre el archivo de cada célula que coincide con la hoja de Salman («hoja_archivo»).
  - Código: `figuras/salman_activo.py`.
  - Resultados: `banco/salman_activo_lector.json` (cada disparo) y `banco/salman_activo_lector_resumen.json`.
- **Mi detector:**
  - **Disparo:** un máximo local de V que sube ≥ 10 mV sobre el mínimo de los 10 ms anteriores y baja ≥ 5 mV en los 10 ms siguientes. No usa dV/dt, y la carga pasiva no cuenta porque no baja.
  - **Umbral, con 3 criterios:** dV/dt ≥ 10 V/s (el de P2-4), dV/dt ≥ 20 V/s y el máximo de d²V/dt² (método de Sekerli). Las tres son retrocediendo desde el máximo de dV/dt de los 6 ms anteriores al pico.
  - **Pico:** muestra máxima y corrección por parábola.

**Actualización (investigador, commit d52b9e6):** `banco/salman_7full.json` es ya la versión definitiva. Cuenta los disparos por su forma (P2-11: prominencia ≥ 10 mV, subida ≥ 5 V/s y bajada ≥ 5 mV en 10 ms). Con eso, N8 da 1/3/7 a +500/+600/+700 pA, igual que el lector, y **la discrepancia del §2 queda resuelta**. También descarta los eventos que empiezan en los 5 ms siguientes al inicio del escalón, porque son carga filtrada y no disparos (la latencia real mínima es de 13 ms). Su texto está en `lecturas/salman-7full.md`.

## 1. Protocolo, comprobado

- **Barridos:** 10 de 1 s a 5 kHz (muestra cada 0,2 ms). Escalón de 0,5 s (65,6–565,6 ms). Mantenimiento de −60 pA.
- **Pasos de corriente:**
  - estándar, en 5 células: ΔI de −100 a +350 pA, de 50 en 50;
  - N4 (23n08018): de −140 a +490, de 70 en 70;
  - N8 (23n22003): de −200 a +700, de 100 en 100.

  Coincide con lo que encontró el investigador. La hoja y la Fig. 3D rotulan todo como −100…+350.
- **Filtro del amplificador: 1 kHz** en las 7 (cabecera `fTelegraphFilter = 1000`). Esto importa (§3).

## 2. Lo activo: comparación del lector con el investigador (mismo archivo «hoja»)

| Célula | ΔI máx. | Disparos por escalón, lector | Investigador | ¿Coinciden? |
|---|---|---|---|---|
| N4 | +490 | 0 en todos | 0 | Sí |
| N5 | +350 | 3 / 4 / 6 a +250 / +300 / +350 | 3 / 4 / 6 | Sí, disparo a disparo (umbral y altura iguales a 0,01 mV) |
| N6, N7, N9, N10 | +350 | 0 en todos | 0 | Sí |
| N8 | +700 | **1 / 3 / 7** a +500 / +600 / +700 | **1 / 2 / 3** | **No** |

**Por qué no coincide N8:**
- Con +600 y +700 pA, la célula se queda en una meseta de ≈ 0 mV y dispara cada 50–90 ms. Los disparos suben de ≈ −2 a ≈ +27 mV y luego vuelven a bajar a ≈ −2 mV. Se ven claros en la traza.
- Pero, con el filtro de 1 kHz, su dV/dt máxima es de solo **7–10 V/s**. El criterio de P2-4 (≥ 10 V/s) se los salta.
- Si mi detector exige también dV/dt ≥ 10 V/s, salen 1 / 2 / 2, casi lo mismo que el investigador. **La diferencia es el criterio, no el código.**
- **Propuesta para el biólogo** ⚪, que puede corregir P2-4 en la tanda 1:
  - contar los disparos por forma (prominencia, como aquí), o con dV/dt ≥ 5 V/s;
  - dejar el umbral de 10 V/s solo para MEDIR el umbral.

  Con P2-4 tal cual, la F–I y la adaptación de N8 salen infracontadas.

## 3. Medidas por célula y entre células (archivo «hoja»; detector del lector)

**Solo 2 de 7 Full disparan** con el protocolo (N5 y N8). Las otras 5 no disparan **ni una vez** hasta +350 pA (N4, hasta +490). Toda la estadística de lo activo es de **n = 2**: el «rango entre células» de umbral, altura y adaptación es el de 2 células.

| Medida | N5 | N8 | Media ± DE (n = 2) | Error de medida |
|---|---|---|---|---|
| Reobase (ΔI del primer escalón con disparo) | +250 pA | +500 pA | 375 ± 177 | ± medio paso (25 o 50 pA). **Entre repeticiones de la misma célula cambia mucho:** con las 5 repeticiones, N5 da +100 pA (investigador). La reobase depende del estado de la célula. |
| Disparos máximos en 0,5 s | 6 (+350) | 7 (+700) | — | ± 0 en N5; en N8, +4 según el criterio (§2) |
| Latencia del 1.er disparo, en la reobase | 0,101 s | 0,049 s | 0,075 ± 0,037 | ± 0,2 ms de muestreo; ≈ 0,4 ms de retraso del filtro |
| Latencia, a la corriente máxima | 0,060 s | 0,034 s | 0,047 | ídem |
| Umbral del 1.er disparo (d²V/dt²) | −12,4 mV | −5,9 mV | −9,2 ± 4,5 | **± 1,4 mV de media (hasta 4,3) entre los 3 criterios**. Sesgo hacia arriba por el filtro (≈ +2–5 mV ⚪) |
| Umbral medio de todos los disparos (d²V/dt²) | −5,4 mV | +6,6 mV | +0,6 ± 8,5 | ídem. El umbral SUBE con cada disparo: N5, de −12 a −0,4; N8, de −4 a +14 |
| Altura pico − umbral (d²) | 30,8 mV | 17,9 mV | 24,4 ± 9,2 | **cota inferior**: el filtro de 1 kHz recorta el pico |
| Altura pico − base | 73,8 mV | 78,9 mV | 76,4 ± 3,6 | ídem; la parábola corrige < 0,1 mV, porque el pico ya es romo por el filtro |
| Pico absoluto | +25,4 mV | +24,5 mV | +25,0 ± 0,7 | cota inferior |
| dV/dt máxima | 18,9 V/s | 10,7 V/s | 14,8 | **muy infraestimada** por el filtro de 1 kHz (un disparo de insecto no filtrado va a ≥ 50–100 V/s ⚪) |
| Adaptación: ISI último / primero (a n máx.) | 1,72 | 2,03 | 1,87 ± 0,22 | ± 0,01 (tiempos ± 0,2 ms) |
| Disparos 1.ª / 2.ª mitad del escalón (n máx.) | 3 / 3 | 4 / 3 | — | — |
| V de base (las 7) | −48,8 | −52,5 | −51,9 ± 5,8 (rango −61,5 a −45,2) | ± 0,2 mV (DE de la base); sin corregir el potencial de unión |

**Curva F–I (disparos por escalón de 0,5 s), las 7:**

| ΔI (pA) | ≤ +200 | +250 | +300 | +350 | +400 | +490/+500 | +600 | +700 |
|---|---|---|---|---|---|---|---|---|
| N5 | 0 | 3 | 4 | 6 | — | — | — | — |
| N8 | 0 | — | 0 (+300) | — | 0 | 1 | 3 | 7 |
| N4 | 0 | — | — | 0 | — | 0 | — | — |
| N6, N7, N9, N10 | 0 | 0 | 0 | 0 | — | — | — | — |

**Lo pasivo** (V de base, R, τ) es del investigador; ver `banco/salman_7full.json` (`entre_celulas_7_hoja`). Por ahora, con todas las repeticiones:
- **R de entrada:** 34–116 MΩ (media 67);
- **τ con una exponencial:** 10–66 ms (mediana 28), con R² bajo en varias;
- **inicio:** el investigador ve una fase rápida de τ ≈ 1–5 ms.

No lo he rehecho: el reparto de hoy es que lo pasivo lo saca él. Lo pasivo es lo que CALIBRA (PLAN-2 §P2-6).

## 4. Avisos para usar esto en C

1. **El filtro de 1 kHz manda en lo activo.** La altura, el pico y la dV/dt son **cotas inferiores**, y el umbral por dV/dt queda sesgado hacia arriba.
   - Para comparar en C, el modelo se tiene que pasar por **el mismo filtro (Bessel de 1 kHz) y el mismo muestreo (5 kHz)** antes de medirlo. Si no, el modelo sale «demasiado alto y rápido» sin estarlo.
   - Lo propongo al matemático y al banco ⚪.
2. **n = 2 para lo activo.** «Dentro del rango de las células» es, de hecho, quedar entre N5 y N8. Que el modelo **no dispare hasta +350 pA** también está dentro del rango de 5 de las 7.
3. **Rin de Salman (≈ 30–120 MΩ) frente a Barth-Maron (≈ 450 MΩ).** Con R ×5 menor, sus corrientes de reobase (100–500 pA) equivalen a ≈ 20–100 pA en una célula como la de la 3C. Es solo orientativo ⚪.
4. **¿Ayuda Salman con la duración de la 3C (V4)?**
   - Muy poco. Sus escalones son de 0,5 s, con otra línea y otra R.
   - La latencia del primer disparo de Salman (0,03–0,10 s) queda más cerca de la de la 3C si su escalón fue de 3 s (0,085 s) que si fue de 6 s (0,169 s). Es una pista débil a favor de 3 s ⚪, porque la latencia depende de la corriente y de R.
   - La adaptación de Salman (ISI último/primero ≈ 1,7–2) no distingue entre las dos.
