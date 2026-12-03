# Tabla de tolerancias de A, R y C (MISION §3.2: tolerancia = error del dato)

*Matemático, 26/11/2026, misión 2. Es la tabla que aplican `banco/f3/puntuacion_red.js` (A), `banco/f3/puntuacion_directa.js` (R y D) y `banco/f3/puntuacion_salman.py` (C). Si una cifra cambia, se cambia aquí y en el código, en el mismo commit.*

**Siglas:** S6E = Fig. S6E de Barth-Maron 2023 (tasas de las Full en la red real); 3C = Fig. 3C (la Full aislada); Hanning = ventana de 150 ms con la que los autores calculan la tasa; n = número de trenes de disparos (células × semillas); se = error de muestreo (lo que baila una medida solo por azar).
**Marcas:** 🟢 medido · 🟡 leído de figura · ⚪ supuesto o decidido.

## 1. Regla general

Una exigencia se cumple cuando el valor del modelo es **compatible** con el dato, sumando los dos errores que hay:
1. **Error del dato** (lectura de figura, variabilidad entre células, criterio de medida). Ya va dentro de cada banda.
2. **Error de muestreo del modelo**: con pocas semillas, la medida del modelo baila. En la 3C (R y D) ya lo recoge la mediana de las semillas y la dispersión que entra en z. En la red (A), tres estados (P2-17):
   - **✓ cumple**: el valor ± 1,96 × se cabe entero dentro de la banda;
   - **✗ no cumple**: el valor ± 1,96 × se queda entero fuera;
   - **? sin decidir**: solo es compatible gracias al error de muestreo. **No cuenta como cumple** (si contara, correr menos semillas saldría a cuenta; revisión de la tanda 0, punto 1). Solo para CRIBAR con 3 semillas (`--criba`) cuenta, y se escribe «≈». Entre finalistas (16 semillas) y en `TABLA.md`, «sin decidir», nunca ✔.

Nunca se exige igualdad exacta con un dato leído de una figura.

## 2. A · En la red (prueba X4; `puntuacion_red.js`)

Se mide sobre las **4 LN2F_b** (las Full de verdad; PLAN-2 §P2-12), juntando células y semillas, con la Hanning de 150 ms centrada, igual que la traza negra de S6E.

| Código | Exigencia | Dato | Error del dato y origen | Error de muestreo del modelo |
|---|---|---|---|---|
| A1 | reposo (0,5–2 s) ≤ **1 Hz** | 0,0 Hz 🟡 | ± 0,7 Hz (1 píxel nativo); células sueltas 0–1,3. `figuras/bmS6E_tolerancias.md` §2. El 1 de la misión ya cubre dato + error. | √(r / (1,5 · n)) |
| A2 | pico con olor (0–1 s) **82–100 Hz** | 83,5 Hz 🟡 | ± 1,5 Hz (1 px + columna del pico). 82 = 84 − 2 (P2-11). **100 ⚪**: es el techo del eje, no un dato (2 de 6 células llegan a él). | √(10 · r / n): ≈ ± 8 Hz al 95 % con 12 semillas |
| A3 · 0,30 s | **8–20 Hz** desde el arranque propio | 12,4 🟡 | banda de lectura con error de tiempo ± 0,05 s (la caída es de 75–190 Hz/s, el tiempo domina). P2-11. | √(10 · r / n) |
| A3 · 0,55 s | **2,5–5,7 Hz** | 3,9 🟡 | ídem | √(10 · r / n): ± 1,8 Hz con 3 semillas, ± 0,9 con 12 |
| A3 · sostenido | media desde arranque + 1,3 s hasta el fin del olor (2 s) **≤ 1,6 Hz** | 0,64 🟡 | borde de la traza 1,6 (por célula ≤ 3) | √(r / (n · T)) |
| A3 · cociente | **máximo de los últimos 250 ms del olor / máximo de los primeros 350 ms** (definición de los autores de S6F 🟢, STAR Methods; P2-61; hasta el 27/11 era media de 1,3–2 s entre el pico) **≤ 0,07** | 0,007 🟡 (S6F por célula 0,00–0,05) | 0,05 + 0,02 de lectura de S6F | propagación de los dos |
| A4 | ninguna prueba de la lista empeora frente a SU DATO | ver §2.1 | P2-13 | ruido de semilla (lista del ingeniero) |

- **Siempre se dan** (P2-17): la latencia del arranque (`arranque_ms`; se avisa si pasa de 93 ms, el de S6E, que además lleva el retraso del tubo) y si el pico de la media cae en 82–85 Hz (dato 83,5 ± 1,5).
- **Arranque** (P2-11): primer instante en que la curva de la media llega a 5 Hz. Se busca desde −100 ms, porque la Hanning centrada se adelanta hasta 75 ms. Si a −100 ms ya está ≥ 5 Hz (la Full dispara en reposo), el arranque es 0 y se avisa.
- **De dónde sale el error de muestreo.** Con disparos de Poisson de tasa r, la Hanning de 150 ms tiene ∫w² = 10 s⁻¹, así que var = 10 · r / n (Hz²). Se usa el mayor de este y el que da la dispersión entre semillas.
- **Consecuencia práctica (para el banco y el director).** Una banda solo se puede dar por «cumple seguro» si 1,96 · se cabe dentro.
  - **A3 a 0,55 s:** hacen falta n ≈ 80 trenes, unas **20 semillas** de 4 Full. Con 3 semillas sale siempre «compatible, más semillas».
  - **A2:** nunca se llega a ± 2 Hz (harían falta miles de trenes). Con 16 semillas (64 trenes), se ≈ 3,6 Hz: solo un pico de ≈ 89–93 Hz sale «✓»; **un modelo que clavara el dato (83,5) quedaría siempre «sin decidir»**, porque está a 1,5 Hz del borde de 82. Ver la decisión pedida al director en el informe. El máximo de una curva con ruido, además, sale algo alto.
  - **Propuesta:** 3 semillas para cribar, **12–20 para decidir** entre finalistas.

### 2.1 A4 (lista del ingeniero, `informes/red-validacion-actual.md`; regla P2-13)

| # | Medida | Banda (dato real con su error) | Origen | Estado en el código |
|---|---|---|---|---|
| 5 | LN, reposo, media (con `FULL_TIPOS=b`, las lLN2F_a entran como LN normales, P2-17) | 1,8–7,4 Hz | 4,6 ± 2,8 🟢 Nagel 2015 (media ± **DE** entre células, 45 LN de 3 líneas: GH298, NP3056, LCCH3) | se juzga; se da también con el error de la media (3,8–5,4) |
| 2 | PN uni, reposo, media | 1–5 Hz | «typically 1–5» 🟢 Kazama y Wilson 2009 | **hueco:** falta `pn_uni_reposo_Hz` en la salida de `integrar.js` |
| 3 | PN uni casi mudas (≤ 0,67 Hz) | 0,31–0,69 | «la mitad» 🟡 Gouwens 2009, n = 27: 0,5 ± 2 × √(0,25/27) | hueco (ídem) |
| 4 | PN uni > 19 Hz | ≤ 0,11 de las PN | 0 de 27 🟡; la cota del 95 % para 0/27 es 3/27 (regla del 3) | hueco (ídem). Con esta cota, el 3 % de hoy está DENTRO; el ingeniero lo daba como fallo con la igualdad exacta 0 |
| 1, 6 | ORN en reposo; tasas con olor | sin dato real | — | solo informa (P2-13: compararse con la red de hoy premiaría el fallo de A1) |
| 7–10 | correlaciones, freno lateral, ley de olor privado y público | ver la lista | — | con la batería completa (tanda 3) |

**Por qué la medida 5 usa la DE de Nagel y no el error de la media** (revisión de la tanda 0, punto 3):
- El error de la media sería 2,8/√45 = 0,42 Hz, y la banda 4,6 ± 2 × 0,42 = **3,8–5,4 Hz**. Eso vale si las 45 LN fueran una muestra al azar de TODAS las LN del lóbulo.
- No lo son: son de 3 líneas (GH298, NP3056, LCCH3), en loose-patch, y Nagel no da la tasa por línea. La media del modelo, en cambio, junta las 421 LN de todos los tipos (y las lLN2F_a). La diferencia entre «media de esas 3 líneas» y «media de todas las LN» es un error sistemático que el error de la media no recoge. No hay dato para estimarlo; su cota natural es la dispersión entre células, la DE.
- Por eso la banda que **decide** es la de la DE (1,8–7,4) ⚪. La del error de la media (3,8–5,4) se da **siempre al lado**, como información: hoy la red da 5,9 (fuera de esa banda estrecha); la Full callada de la tanda 1 da 7,0–7,8 (fuera de las dos si pasa de 7,4).
- Si aparece la tasa por línea (Nagel u otro), se cambia por el error de la media de las líneas comparables.

**Medidas sin dato real** (1 y 6; P2-17): solo informan. Si se mueven más que el ruido entre semillas (2 × DE de la red de hoy, con el mínimo de la lista del ingeniero), salen como **«cambia, sin dato»** con la cifra de hoy y la nueva, y van así a la tabla de la entrega.

**Por qué la banda de A4-5 es media ± 1 DE de Nagel 2015, y si es coherente con las otras (P2-84):**
- **Origen 🟢:** Nagel, Hong y Wilson 2015 (Nat Neurosci; `~/proyectos/mosca-lecturas/texto/Nagel_2015.txt`, l. 207): «nearly all LNs we recorded were spontaneously active (4.6 ± 2.8 spikes/s, mean ± s.d. across cells)». Son 45 LN de 3 líneas (GH298, NP3056, LCCH3), registradas en loose-patch in vivo. La DE es la dispersión ENTRE CÉLULAS, no el error de la media.
- **Qué se compara:** la media de TODAS las LN del modelo (421 + 4 lLN2F_a) con la media de esas 45. El error de la media de Nagel sería 2,8/√45 = 0,42 Hz (banda ± 2 errores: 3,8–5,4). Pero la muestra es de 3 líneas, no de todas las LN, y no hay tasa por línea. La diferencia entre «media de esas 3 líneas» y «media del lóbulo» es un error sistemático sin dato; su cota natural es la DE entre células. Por eso la banda que decide es ± 1 DE (1,8–7,4) ⚪.
- **Coherencia con las demás bandas:**
  | Banda | Qué compara | Qué error lleva |
  |---|---|---|
  | A1–A3 (S6E) | media del modelo con la media de 6 Full | lectura de la figura + muestreo del modelo; NO la dispersión entre células, porque se compara media con media del mismo tipo de célula |
  | C (Salman) | el modelo con un individuo | rango entre células, ampliado (n = 2 o 7) |
  | A4-5 (Nagel) | media del modelo con la media de una muestra sesgada | ni lo uno ni lo otro: la DE hace de cota del sesgo de muestreo de líneas |
  - **A4-5 es, por tanto, más blanda que A1–A3 a propósito**, y se dice. Si apareciera la tasa por línea, se cambiaría por el error de la media de las líneas comparables (2 errores típicos).
  - **Sensibilidad:** con la banda estricta (3,8–5,4) también falla hoy (6,04). Las Full calladas (7,7–8,1) fallan con las dos bandas, así que el orden entre candidatos no cambia.

**Regla de A4 desde P2-79** (sustituye a «Empeora»):
- Cada prueba tiene tres estados:
  - **✓** si el error frente a su banda no pasa del de hoy;
  - **«sin decidir»** si pasa, pero dentro del error;
  - **✗** si pasa en más que el error.
- Error = 2·√(se_cand² + se_hoy²), con se = DE entre semillas / √n. Si hay < 3 semillas, DE = ruido mínimo de la lista / 2. Así 20 semillas deciden mejor que 1.
- El total de A4: ✗ si alguna es ✗; si no, «sin decidir» si alguna lo es; si no, ✓.
- **La medida 5 incluye siempre las lLN2F_a** (son LN; Full = solo LN2F_b), en el candidato y en la referencia: hoy = 6,04 Hz (5,86 sin ellas).

**«Empeora» (regla anterior, hasta P2-79):** el error frente a la banda del candidato supera el de la red de hoy en más que el ruido de semilla. Mientras falten 2–4, A4 sale marcado **provisional** («A4✓p»).

## 3. R · Aislada, Fig. 3C (`puntuacion_directa.js`)

Rasgos sobre la **mediana de las semillas**. Siempre se cuentan los 6: lo que no se puede medir no cumple (P2-8, `informes/matematicas-puntuacion.md`).

| Código | Exigencia (6 s) | Con escalón de 3 s (V4) | Dato | Error y origen |
|---|---|---|---|---|
| R1 | ≥ 95 % de semillas sin disparos en reposo ni antes del escalón | igual | 0 disparos 🟡 | el 5 % deja sitio a disparos raros por ruido |
| R2 | reposo −68 a −56 mV | igual | −61,8 ⚪ (reposo propio deducido) | ± 2 × 3 mV (lectura y unión) |
| R3 | primer disparo 0,05–0,5 s | 0,025–0,25 s | 0,169 s 🟡 (0,085 con 3 s) | ventana amplia de la misión. La lectura es ± 0,02 s (1 px; ± 1,2 % de escala) |
| R4 | 4–16 disparos | igual | 8 🟡 | 8 ± 2√8 ≈ 2,3–13,7 (Poisson); la misión da 4–16 |
| R5 | tras 2 s, menos de total/2 + 2 | tras 1 s | 4 de 8 🟡 | ⚪ rasgo blando: un tónico de 8 lo cumple (matematicas-puntuacion.md §6) |
| R6 | altura en el soma ≥ 15 mV | igual | ≈ 28 🟡 (Seki 54, Salman 23–31 sobre el umbral) | cota baja a la mitad del dato |

**Errores de la distancia D** (z = (media del modelo − dato) / √(dispersión del modelo² + error²)):

| Dato | Error | Origen |
|---|---|---|
| primer disparo | 0,02 s (× 0,5 con 3 s) | 1 píxel de la lectura PNG |
| recuentos (0,5–1 s; 1–2 s; tras 2 s; total) | √(real), mínimo 1 | Poisson |
| voltajes (máximo, antes de los tardíos, tras el escalón, cambio de la meseta) | 0,5 mV | 2 píxeles ⚪; la lectura vectorial da ± 0,05 y el borde de la pluma ± 0,36 (`figuras/bm3C.md` §2) |
| subida a 30, 50 y 100 ms (D4) | 1,5 mV | la pluma tapa la subida (bm3C §2) |
| deriva de la meseta | 0,15 mV/s (× 2 con 3 s) | `figuras/bm3C.md` §5 (± 0,15) |
| reposo | 3 mV | ⚪ lectura y potencial de unión |
| altura en el soma | 3 mV | dispersión de las 8 alturas de la 3C (27,5–30,7) |

## 4. C · Las 7 Full de Salman (`puntuacion_salman.py`)

**Cómo se mide** (P2-11):
- Protocolo de Salman: −60 pA de mantenimiento; escalones de 500 ms de −100 a +350 pA (de 50 en 50); barridos de 1 s.
- La traza del modelo pasa por un **paso bajo Bessel de 4 polos a 1 kHz** (⚪: el tipo de filtro no está en la cabecera; es el de los amplificadores Axon) y se toma **una muestra cada 0,2 ms** (5 kHz).
- Se mide con **el mismo código** que las células (`figuras/salman_abf_leer.py`). Comprobado: 1 439 valores idénticos en los 7 archivos de la hoja.
- Las semillas del modelo cuentan como repeticiones del protocolo, igual que las de cada célula.
- **Potencial de unión** (aviso del técnico; P2-26): los .abf dan el voltaje REGISTRADO. Salman usa la solución de pipeta de Wilson (K-aspartato 140 mM, «Yaksi and Wilson, 2010»; `Salman_2026.txt` l. 27) y no dice que corrija; con esa solución, Barth-Maron 2023 🟢 y Liu y Wilson 2013 🟢 corrigen −13 mV. Los modelos dan voltaje VERDADERO. **Decisión:** a todo voltaje absoluto de Salman (umbral, V base, pico) se le restan **13 ± 2 mV** ⚪ (± 2 por no saber cómo se puso el cero en el baño). Las medidas relativas (altura, R, τ, F–I, adaptación) y la detección de disparos (por forma y dV/dt) no cambian. Una traza que venga sin corregir (las propias de Salman, como juguete) se marca `voltaje_sin_corregir_union` y se le restan 13 mV antes de medir. Igual para todos.
- Como el modelo se filtra igual, los sesgos del filtro (pico y altura bajos, umbral alto) **se cancelan** y no se suman a la tolerancia.

| Qué (MISION §1.1 C) | Exigencia | Datos de las 7 | Por qué esa banda |
|---|---|---|---|
| τ (1 exponencial) | 10,5–66,0 ms | 7 células 🟢 | rango de las 7. **«Por construcción»** si el modelo se calibró con ellas (V6, P2-6): no cuenta como acierto |
| R de entrada (no está en §1.1 C; P2-6) | 34–116 MΩ | 7 células 🟢 | ídem |
| curva F–I | en cada ΔI de 0 a +350, entre 0 y el máximo de cualquier repetición de cualquiera de las 7: **0 · 0 · 2 · 4 · 5 · 9 · 10 · 11** (0, +50, …, +350) | 7 células; 5 no disparan nunca 🟢 | la envolvente de las repeticiones ya contiene la variabilidad dentro de cada célula (N5 da de 6 a 11 a +350) |
| umbral (10 V/s, media de los disparos) | **−29,8 a −14,7 mV** (voltaje verdadero) | registrado N5 −7,6 · N8 −11,0 🟢 → corregido −20,6 · −24,0 (**n = 2**) | regla n = 2 (abajo) ± √(1,4² + 2²) = 2,4 mV (criterio 5/10/20 V/s y corrección de unión). Cuadra con la meseta de la 3C (−23,6, ya corregida) |
| altura (pico − umbral; relativa, sin corrección) | **13,4 a 40,1 mV** | N5 30,8 · N8 22,8 🟢 (n = 2) | ídem |
| adaptación | si da ≥ 3 disparos en algún escalón ≤ +350: ISI último/primero > 1 y 2.ª/1.ª mitad ≤ 1 | N5 1,74 / 0,86 (n = 1 con ≥ 3 a +350); N8 a +700: 2,6 / 0,17; 2024-N2: 1,8 / 0,23 | con n = 1–2 no hay rango que valga: se exige el signo (todas las que disparan frenan) |
| si el modelo no dispara hasta +350 | umbral, altura y adaptación **no aplican** | 5 de 7 no disparan | un modelo callado está como la mayoría de las 7 |

**Qué significa «dentro del rango» con n = 2, y su error.**
- Con 2 células, el intervalo [mín, máx] contiene a una Full nueva solo **1 de cada 3 veces** (en general, (n − 1)/(n + 1)). Exigirlo tal cual suspendería a un modelo perfecto 2 de cada 3 veces.
- La regla con la t de Student a n = 2 (t = 12,7) da bandas de ± 40 mV: no discrimina nada.
- **Decisión ⚪:** [mín − ancho, máx + ancho], con ancho = máx − mín, más el error de medida. Una Full real nueva cae dentro **≈ 2 de cada 3 veces** (simulación con 400 000 pares normales: 0,667; con ± 0,5 ancho, 0,55; con ± 2 anchos, 0,79). Es decir, **la regla tiene un 33 % de falsos «fuera»** con una población normal. Por eso C pesa menos que A y R (MISION §1.2), y un «fuera» de C por poco se informa con su margen.
- **Comprobaciones:**
  - las 3 que disparan de las 13 válidas de Salman (sensibilidad, P2-10) caen dentro: umbral −9,0 ± 1,8; altura 28,3 ± 4,8;
  - la propuesta del investigador (umbral −15 a −4 registrado, es decir −28 a −17 verdadero; altura 20 a 35) es algo más estrecha y cabe dentro de esta.
- **Solo informan** (corregidos): V base de las 7 con −60 pA puestos, −74,2 a −58,2 mV; pico, −1,2 a +8,6 mV.

**Juguetes de C** (`matematicas/juguetes_salman.py`):

| Juguete | Resultado | ¿Es lo esperado? |
|---|---|---|
| RC de 60 MΩ callado | dentro | ✔ (como 5 de 7) |
| RC de 600 MΩ y 66 ms (la Full heredada) | **fuera** por R | ✔ |
| integrador que dispara 5 veces a +350, frenando (umbral verdadero ≈ −25) | dentro | ✔ |
| hiperexcitable (49 disparos a +350, umbral verdadero −47) | **fuera** por F–I, umbral y adaptación | ✔ |
| trazas reales de N5, sin filtrar otra vez y marcadas «sin corregir» (umbral −18,6 tras restar 13) | dentro | ✔ |

## 5. Filtros de «pasivo imposible» de los motores (para el técnico; yo no los cambio)

**Qué hacen hoy.** `motor2/full2.js` `rPasivaPara` (líneas 368, 392, 399, 416, 422–423, 427) y `motor3/full3.js` (234, 250, 257, 270, 276–277, 280) buscan el sello y la unión (o τ_fuga) que dejan el voltaje antes del escalón en −45,3 mV y el salto en 21,75 mV:
- Newton para cuando el error es < 1e-4 y se acepta con < 1e-3 mV (suma de los dos errores);
- el respaldo de Illinois exige |F| < 1e-5 mV;
- si la función salta por encima del objetivo, o en el borde de la franja ΔV ya es menor que 21,75, se declara **imposible** y el modelo queda fuera.

**El dato:** −45,3 mV 🟡 y 21,7 mV 🟡 (mitad del trazo; borde inferior −46,4 y 21,3), con error de lectura ± 0,05 mV y ± 0,36 mV por el borde de la pluma (`figuras/bm3C.md` §2).

**Propuesta de tolerancia:**

| Qué | Hoy | Propuesta | Por qué |
|---|---|---|---|
| V antes del escalón | ≤ 1e-3 / 1e-5 mV | **± 0,36 mV** | borde de la pluma (bm3C §2) |
| salto ΔV | ≤ 1e-3 / 1e-5 mV | **± 0,5 mV** | resta de dos lecturas: √(0,36² + 0,36²) = 0,51. Mitad frente a borde inferior: 21,7 frente a 21,3 (0,4) |
| criterio de parada de Newton | hipot(error) ≤ 1e-3 | sin cambio (1e-4 como objetivo numérico), pero **aceptar** si \|V antes − 45,3\| ≤ 0,36 y \|ΔV − 21,75\| ≤ 0,5 **por separado** | separar la precisión numérica (buscar fino) de la exigencia del dato (aceptar dentro del error) |
| Illinois sin raíz (función que salta) | «imposible» | si uno de los dos lados del salto queda a ≤ 0,36 mV (V antes) o ≤ 0,5 mV (ΔV) del objetivo, **se acepta ese lado** con aviso «dentro del error del dato (salta de X a Y)». Solo si los dos lados quedan fuera, «imposible» | el finalista 60/90 cayó por «ΔV salta de 21,77 a 21,70» con objetivo 21,75: los dos lados a ≤ 0,05 mV |
| borde de la franja (`fa > 0`, full2:368; full3:234) | «imposible» si ΔV < 21,75 | «imposible» solo si ΔV < 21,75 − 0,5 = **21,25**; si no, la solución es el borde | ídem |
| corrientes | había que cumplir con 40, 50 y 60 pA a la vez | **cada corriente por separado** (L-31; MISION V5), y así se puntúa ya (`puntuacion_directa.js` separa las corrientes) | la corriente del escalón es dudosa |

- **Mejor todavía** (RE-02 §3.4): que el pasivo deje de ser filtro y pase a ser dos datos más de la distancia D, con esos mismos errores. Lo dejo como recomendación; con la tolerancia de arriba ya no se echa a nadie por centésimas.
- **Cuántos se habrían salvado:** según los registros (RE-02 §3.4; L-31), de 114 eliminados por «salto», 41 saltaban ≤ 0,5 mV y 22 ≤ 0,05 mV. Esos 41 entrarían; lo que falla por más de 1 mV sigue fuera («real en lo grueso»).
- **Cómo comprobarlo** cuando el técnico lo cambie: correr `rPasivaPara` sobre el finalista 60/90 a 60 pA. Tiene que salir con solución y el aviso del salto. Coste: 1 corrida, en la cola.


## 6. Error de la distancia D por remuestreo de semillas (P2-84)

*Guion: `matematicas/bootstrap_D.js` → `banco/registros/m2/bootstrap_D_p2-84.json` (2 000 remuestreos de las 20 semillas, con la puntuación oficial a 3 s).*

| Candidato | Rasgos | D [IC 90 %] | D sin D11 [IC 90 %] | Remuestreos con 6/6 |
|---|---|---|---|---|
| V9-A K 70 τ 230 (`…490892`) | 5/6 (R4 ✗: mediana 17,5 disparos) | 2,34 [2,15–2,93] | 2,27 [2,06–2,89] | 2 % |
| V6 finalista v6t_R200_na60_k150 (`…ac1a99`) | 5/6 (R4 ✗: mediana 24) | 2,44 [2,24–3,05] | 2,37 [2,13–3,01] | 0 % |
| Diferencia (V9-A − V6) | | −0,11 [−0,68 a +0,47]; P(V9-A menor) = 0,66 | −0,10 [−0,70 a +0,53]; P = 0,64 | |

- **Se solapan casi por completo:** con 20 semillas, la D de los dos no se distingue. La diferencia es de 0,1 frente a un error de ± 0,6.
- **La D remuestreada sale sesgada hacia arriba:** las copias repetidas bajan la dispersión del modelo dentro de z. Por eso el punto queda en el borde bajo del intervalo. Para comparar sirve la diferencia, que tiene el mismo sesgo en los dos.
- **Lo que sí los separa es R4:** V9-A da 17,5 disparos (de mediana) y V6, 24. Ninguno entra en 4–16 con 20 semillas, pero V9-A está a 1,5 disparos.
- Desempatar por D entre estos dos sería desempatar por ruido (L-35).
