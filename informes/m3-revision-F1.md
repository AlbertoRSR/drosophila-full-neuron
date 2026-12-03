# Revisión del cierre de F1 (2B) y del arranque de F2 (revisor, 2026-11-28 20:14)

*Siglas: A = `candidatos/f1s_margen` (Rm 1,0 kΩ·cm² en soma, cuello y tronco hasta 66 µm, y 50 en el resto); B = `f1s_libre` (0,79 / 383); v2 = `v6t_R200_na60_k150`; Rm = resistencia de la membrana; R = resistencia de entrada; τ = constante de tiempo; R6 = altura del disparo en el soma; B-ΔV = la 3C desde −65 mV; ⚪ = supuesto o calibrado.*

## Veredicto: **OK REVISOR F1, con 3 condiciones obligatorias antes de la rejilla de F2.** La prueba de quitar y poner del sodio cercano puede empezar ya.

## 1. Lo que he recalculado con un programa mío, desde los JSON en bruto
- **Red:** pico con olor (Hanning de 150 ms, 0–1 s) por célula y semilla, de los 9 `integrar_*_o1000_s{1,2,3}_elegir_20261128-2004*`.
  - v2: 7178 0/98/172 · 58146 0/134/193 · 110077 0/144/186 · 115447 0/0/0.
  - **A:** 37/38/93 · 101/49/87 · 95/72/78 · **0/0/13**.
  - B: 13 Hz en todas (un disparo cada una).
  - Reposo: 0 Hz en todas. **Coincide con la tabla del ingeniero (§5).**
- **Quitar y poner emparejado de verdad:** A y B corrieron con el commit f963c57 y la v2 con 0c2258c, pero las huellas de los 9 archivos de código cargados son **idénticas** (comprobadas una a una; solo cambia el `full.js` del candidato). Las semillas son 1–3 en los tres.
- **B-ΔV a 100 pA** (`f2c_v6_*_p100_dur3_elegir_*2005*`):
  - disparos: A 5/17/6, B 12/29/2, v2 16/12/15;
  - **altura en el soma: A 3,0/4,1/3,5 mV**, B 2,8/12,3/3,8, v2 25,3/23,8/26,5.
- **Regla z de F1 (`tolerancias.json`, bloque F1):** los z de §6 salen de las σ firmadas, que son el error de la media de 7 células (12,5 MΩ y 12,1 ms). Para A: R +1,1 (por construcción), τ lenta −2,3 (SIN DECIDIR), % rápida +1,9 (CUMPLE), τ rápida −4,0 (FALLA), reparto célula a célula FALLA y A1 CUMPLE.
- **Presupuesto:** 2B lleva 22 de 300 (F1: 22 de 40), con 0 perdidos y 0 sin acabar.

## 2. Lo que está bien
- **Regla de cierre de F1:**
  - hay 3 variantes (U, T y S), cada una con su rejilla en el cálculo lineal;
  - la mejor (A) está en el **borde** del margen de la Rm del resto (50), pero la prueba más allá del borde **se ha corrido**: B, con 383, deja a la Full sin respuesta al olor. Esa es la demostración escrita;
  - se han gastado 22 de 40, así que queda menos de la mitad sin gastar.
- **Por construcción:** la R y la τ lenta de C (calibración declarada en `ESTADO-3.md`, firma del biólogo 1f1358a) y R8 de B-fiel (escrito antes).
- **«Graduada» sí sale célula a célula:** cada Full da valores intermedios (37–101 Hz), frente al todo o nada de la v2. Pero **A2-g falla**: la 115447 da 0/0/13, y 13 Hz es un solo disparo.
- La predicción fallada de B está explicada sin cambiar la nota de la pizarra.

## 3. Condiciones obligatorias (antes de la rejilla de (ii))
1. **R6 no es «otro fallo»: refuta la conductancia cercana al soma como causa de la R baja** (MISION §4.4).
   - Con A, el disparo llega al soma con **3–4 mV**: z ≈ −12 frente a 29,1 ± 2 (B-ΔV, medido).
   - Y **las propias células de Salman que disparan, con R baja, tienen disparos de 22,8 / 23,7 / 30,8 mV** (pico − umbral, `banco/salman_7full.json`).
   - Es decir: en las células reales, la R baja convive con disparos grandes en el soma. Con A no.
   - El cierre de F1 (`m3-f1-membrana.md` §6) tiene que escribirlo así, con esas cifras, en «En contra» y en la tabla «qué pieza produce cada rasgo» (R6 → la membrana A).
2. **La altura en el soma entra en la regla de parada de F2** (§0.4 del plan): cada opción de sodio sobre A mide R6 (en B-ΔV o en Salman) desde la primera corrida. **Si la prueba de quitar y poner del sodio cercano no sube la altura en el soma a |z| ≤ 3** (≈ 23 mV o más), la membrana A queda refutada, **F1 se reabre** con las 18 corridas que le quedan, y no se empieza la rejilla.
3. **La tabla de la regla 4.9 sobre A** (por tramos, bajo el escalón y con la transferencia a 10–50 Hz) se hace **antes de cribar**. Hoy `ingenieria/m3_f2_tabla.json` es de las 18:56: es la de la v2.

## 4. Correcciones (no bloquean)
- **La τ rápida era un objetivo escrito antes** (plan 2B §1). Ahora FALLA (z −4,0). Hay que dejarla como **FALLA**, con la nota de que podría venir en parte de la pipeta, y no rebajarla a «solo informa» después de verla: eso sería mover la portería. La frase negativa del cierre ya la incluye; la tabla de §6 tiene que decir lo mismo.
- La v2, con la semilla 1, calla en las 4 Full (0 Hz). Hay que apuntarlo: con 3 semillas, el todo o nada de la v2 también se ve entre semillas.
- `presupuesto.js` cuenta la 2B en total, pero no los topes de F1–F4 (40/150/20/90) ni los de (ii)/(iii)/(iv) (70/30/40). Hacen falta para comprobar la regla de cierre de F2.

## 5. Arranque de F2
- **El plan lo permite tal como está:** orden (i) → (ii) → (iii) → (iv); (i) ya no cumple por la regla de parada (el control Wang de la 1.1); primero la prueba de quitar y poner del sodio cercano (2–5 corridas, dentro del tope de (ii)); topes 70/30/40.
- **La prueba de quitar y poner del sodio cercano es ahora la más importante:** dice a la vez si el sodio cerca del tronco arregla A2-g **y** la altura en el soma (condición 2).
