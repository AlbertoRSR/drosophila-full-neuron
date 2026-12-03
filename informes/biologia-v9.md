# V9 · Freno lento que crece con los disparos: qué canales tiene (o puede tener) la Full

*Biólogo, 27/11/2026 (PLAN-2 P2-70). Solo lectura, sin simulaciones. Amplía y pone al día `informes/biologia-adaptacion.md` (misión 1), que ya ordenaba estos mecanismos con la R vieja. Marcas: 🟢 medido o escrito · 🟡 figura o resumen de búsqueda · ⚪ juicio mío o conocimiento general de fisiología.*

**Siglas:**
- sAHP = hiperpolarización lenta tras un tren de disparos;
- K(Ca) = potasio activado por calcio: SK (dSK en la mosca) y BK (dSlo);
- K(Na) = potasio activado por sodio (dSlo2);
- M = corriente de KCNQ, potasio lento de voltaje (el freno B del motor);
- bomba = Na⁺/K⁺-ATPasa, que es electrogénica;
- Para = canal de sodio de la mosca;
- S2A/S2B = figuras de Barth-Maron 2023 (voltaje y calcio de la Full con olor);
- F–I = número de disparos frente a la corriente.

## 0. Respuesta corta

1. **No hay ninguna corriente de potasio lenta medida en LN del lóbulo antenal de *Drosophila*** (ausencia, 🟢):
   - Seki 2010 solo da el AHP del primer disparo (NP2426_class1: 4,6 ± 2,3 mV) y la adaptación de la tasa (88 ± 8 %);
   - Chou 2010 y Wilson y Laurent 2005 no estudian corrientes;
   - Nagel y Wilson 2016 ven «mild adaptation» en LN excitadas con luz.
2. **En LN de otro insecto** (cucaracha, Schleicher 2014 🟢; `lecturas/h11-adaptacion-ln.md`) todo el K(Ca) es BK: rápido (2–3 ms), sin SK (la apamina no hace nada), y **bloquearlo no quita la adaptación**.
3. **En neuronas de la mosca, lo lento medido es:**
   - la **bomba Na/K** (motoneurona de larva, Pulver y Griffith 2010 🟢): proporcional al número de disparos, ≈ 0,07–0,08 mV por disparo, vuelve en 15–20 s, sin cambio de R;
   - **dSK**, una corriente lenta de potasio activada por calcio en fotorreceptores (Abou Tayoun 2011 🟢, sin cinética publicada en lo leído);
   - **dSlo2 (K(Na))**: según un resumen 🟡, solo se expresa en neuronas de acetilcolina y de glutamato. La Full es de GABA;
   - **KCNQ** (en células HEK, Cavaliere y Hodge 2011 🟢): V½ −4,9 / k 15, τ 79 ms y 1,7 s.
4. **Mi orden para V9** (§2):
   - (A) **inactivación del sodio que se acumula con cada disparo**, con recuperación de 0,23 s;
   - (B) **K(Ca) tipo SK** con el calcio de la Full (S2B);
   - (C) bomba;
   - (D) M;
   - (E) K(Na).
5. **A es la que mejor encaja con los datos de la propia Full.** En los registros, el freno se ve como umbral que SUBE y disparos que se ENCOGEN, sin que el voltaje baje:
   - Salman: el umbral sube de −15 a −7,6 mV a lo largo del tren 🟢;
   - Seki: el 6.º disparo mide el 81 % del 1.º 🟢;
   - S2A: los disparos de la ráfaga miden 10–20 mV frente a ≈ 28 aislados 🟡;
   - 3C: la meseta no baja tras los disparos (≈ 0,3–0,7 mV) ni deriva 🟡.
   Un potasio, en cambio, bajaría el voltaje.
6. **Lo que tienen en común A y B, y que el problema necesita:** las dos dependen de la FRECUENCIA, no solo del número de disparos.
   - A 1–3 Hz (3C) el sodio se recupera del todo entre disparos (0,23 s), y SK, con su dependencia empinada del calcio, queda casi cerrado.
   - A ≈ 100 Hz (arranque del olor) los dos se acumulan en ≈ 0,1–0,3 s.
   - Es justo la escala de A3 (≈ 12 Hz a 0,3 s, ≈ 4 a 0,55 s).
7. **La prueba que las separa ya está en los datos de Salman** (los .abf de N5, sin simular), en §3.

## 1. Inventario con fuentes (pregunta 1)

| Corriente | ¿Medida en LN de *Drosophila*? | Lo más cercano medido | Cinética | Marca |
|---|---|---|---|---|
| BK (dSlo) | no | LN de cucaracha: todo el K(Ca) es BK, 117 ± 50 pA/pF; no hace la adaptación | caída τ 1,9–2,7 ms | 🟢 (Schleicher 2014) |
| SK (dSK) | no | fotorreceptores de la mosca: «slow Ca²⁺-activated K⁺ current»; NMJ de larva. No hay SK en LN de cucaracha | sin τ en lo leído | 🟢 resumen (Abou Tayoun 2011) |
| K(Na) (dSlo2) | no | «selectively expressed in cholinergic neurons… and glutamatergic motor neurons» | sin τ | 🟡 (resumen de búsqueda) |
| KCNQ (M) | no | canal de la mosca en HEK | V½ −4,9 ± 3,4 / k 15,2; τ 79 ms y 1 665 ms a 0 mV | 🟢 (Cavaliere y Hodge 2011) |
| Bomba Na/K | no | motoneurona de larva: ≈ 20 mV tras 5 s a 100 pA; 15–20 s de vuelta; ∝ nº de disparos; sin cambio de R; la quita la ouabaína | ≈ 0,07 mV/disparo; decae en 15–20 s | 🟢 (Pulver y Griffith 2010) |
| Inactivación de Para por el uso | no en mosca | Wang 2013 (ovocito): recuperación 0,23 s (81 %) y 5,1 s (19 %); mamífero (Colbert 1997, Mickus 1999): se acumula con trenes de pulsos de 2 ms, más cuanto más frecuencia | recuperación 0,23 s | 🟢 ovocito / 🟢 resumen de mamífero |
| Inhibición lenta de otras LN (GABA_B, red) | — | en LN de la mosca, la inhibición de otras LN «grew slowly over time» con un tren de luz (Nagel y Wilson 2016, Fig. 6D–F) | cientos de ms a s | 🟢 |

**Lo que sí se ha medido de la propia Full:**
- Salman: umbral −15 → −7,6 mV (N5); ISI último/primero 1,5–2,6; 2.ª mitad del escalón con 0,17–0,86 de los disparos de la 1.ª 🟢.
- 3C: meseta plana (−23,35 / −23,73 / −23,61 mV en 0,3–2 / 2–3,7 / 3,7–5,5 s, ± 0,4) 🟡.
- S2A: ráfaga de 0,3–0,5 s con disparos pequeños; después, meseta alta sin disparos y, al quitar el olor, 4–5 mV por debajo del reposo 🟡.
- S2B: el calcio de la Full con olor llega al pico (1,6 ΔF/F) a 0,15 s y baja a ≈ 0,15 a 1,1 s 🟡.

## 2. Candidatas para V9, con números (pregunta 2)

### A. Inactivación de Para que se acumula con cada disparo — PRINCIPAL

- **Forma:** con cada disparo, una fracción u del sodio disponible entra en un estado inactivado «intermedio» (desde el estado abierto) y vuelve con τ_rec. Es la misma pieza que el Δθ/τ_rec de V7, pero escrita como canal: una compuerta i de Para que baja u por disparo y se recupera con τ_rec.
- **τ de entrada:** la duración del disparo. No hay medida de mosca; en mamífero, la entrada desde el estado abierto ocurre en pulsos de 2 ms 🟢 resumen.
- **τ de recuperación:** **0,23 s** (81 %) y 5,1 s (19 %) (Wang 2013 🟢, ovocito, a −120 mV). Margen: 0,1–0,5 s ⚪. Hay que recuperar de un voltaje más alto, que es más lento (conocimiento general).
- **Tamaño (u por disparo):** sin dato directo. Margen ⚪: **1–5 % por disparo**.
  - Salman N5: +7–12 mV de umbral en ≈ 9 disparos; con la regla de Platkiewicz y Brette (k_a 4,3–5,5) eso son ≈ 70–90 % de sodio perdido en 0,5 s, es decir, ≈ 10 %/disparo sin recuperación, o ≈ 3–5 % con la recuperación de 0,23 s entre disparos a ≈ 20 Hz.
  - Seki: el 6.º disparo mide el 81 % del 1.º → ≈ 3–4 %/disparo.
- **Por qué depende de la frecuencia:** a 2 Hz se recupera ≈ 89 % entre disparos (e^(−0,5/0,23)); a 100 Hz, ≈ 4 %. Se acumula solo en las ráfagas.

### B. K(Ca) tipo SK con el calcio de la propia Full — SEGUNDA

- **Calcio:** cada disparo suma un salto, que decae con τ_Ca.
  - **τ_Ca 0,3–0,5 s**, calibrable con S2B: el calcio baja de 1,6 a 0,15 ΔF/F en ≈ 1 s; con GCaMP, la caída del indicador alarga algo la del calcio (conocimiento general) ⚪. S2B no es exigencia.
- **Activación por calcio:** la de SK de mamífero, K½ ≈ 0,3–0,7 µM y Hill ≈ 4–5 (conocimiento general; sin medida en dSK). En el modelo, el calcio va en «disparos acumulados»: hace falta un umbral de ≈ 5–15 disparos en 0,3 s para que se abra ⚪. Eso es lo que lo deja cerrado en la 3C (1–3 Hz) y abierto en la ráfaga (≈ 100 Hz).
- **Activación por voltaje:** SK no depende del voltaje (conocimiento general). E = E_K (−90 en la red, −97,9 en la 3C).
- **Margen de g:** ⚪ hasta lo que deja la 3C plana.
  - Con R 200 MΩ, 0,4 mV de bajada de la meseta son 2 pA.
  - Con 55 mV de fuerza (−43 frente a −98), la g abierta en la 3C tiene que quedar **≤ 0,04 nS**.
  - En la ráfaga puede abrirse **1–5 nS** (bajaría la meseta 10–50 mV si se sostuviera; en la red la frena en ≈ 0,2 s).
  - Solo es posible con una dependencia del calcio muy empinada: Hill ≥ 4.
- **En contra** 🟢: en las LN de cucaracha no hay SK; las de mosca no están medidas.

### C. Bomba Na/K — COMPLEMENTO para el «después»

- ≈ 0,07–0,08 mV por disparo en la motoneurona; no se traslada en mV a la Full (otra R y otro volumen) ⚪.
- Decae en 15–20 s. Sin conductancia.
- No depende de la frecuencia: castiga igual los 8 disparos de la 3C que los 8 primeros de la ráfaga.
- Su sitio es el poso de S2A (−4/−5 mV tras el olor) y la bajada tras el escalón de la 3C (−46,1 → −47,4 mV).
- No resuelve el choque por sí sola.

### D. M (KCNQ) — BAJA

- Es de voltaje, no de disparos: a −43 mV (meseta de la 3C con R 200) el canal de mosca está abierto ≈ 7 % (V½ −4,9, k 15) ⚪ y entra con 79 ms y 1,7 s.
- Frenaría la 3C (meseta sostenida) más que el arranque. Pero la componente de 1,7 s haría derivar la meseta, y no deriva.
- No distingue 3 Hz de 100 Hz.

### E. K(Na) (dSlo2) — MUY BAJA

- Expresión solo colinérgica o glutamatérgica 🟡. Comprobable en los atlas de célula única (Davie 2018; Fly Cell Atlas) si alguien lo pide.

### Y uno de la red, para que no se confunda

- La inhibición lenta de otras LN (Nagel y Wilson 2016 🟢) frena a la Full SOLO en la red. Puede aportar a A3, pero no explica que la célula dispare de más en la 3C ni en Salman: allí solo se inyecta corriente a una célula.

## 3. Qué la restringe y qué predicción refutable deja (pregunta 3)

| Dato | Qué exige | A (Na por el uso) | B (SK) |
|---|---|---|---|
| 3C: meseta plana ± 0,4 mV tras los disparos 🟡 | corriente de salida añadida ≤ ≈ 2 pA | ✓ (no baja el voltaje) | solo si el SK queda casi cerrado a 1–3 Hz (Hill ≥ 4) |
| 3C: 8 disparos repartidos hasta 6 s 🟡 | a 1–3 Hz el freno casi se borra entre disparos | ✓ (τ_rec 0,23 s) | ✓ si τ_Ca ≤ 0,5 s |
| Salman N5: el umbral sube 7–12 mV en el tren 🟢 | el freno sube el UMBRAL | ✓ | ✗ (SK no sube el umbral; baja el voltaje) |
| Seki: el 6.º disparo al 81 % 🟢; S2A: disparos de 10–20 mV en la ráfaga 🟡 | los disparos se encogen | ✓ | ✗ (más bien los ensancha y les hace un valle más hondo) |
| S2A: 4–5 mV bajo el reposo tras el olor 🟡 | algo de salida dura segundos | ✗ (necesita bomba o GABA_B) | ✓ en parte (τ_Ca) |
| Salman N5: ISI último/primero 1,5–2,6; 2.ª mitad 0,17–0,86 🟢 | adaptación dentro de 0,5 s | ✓ | ✓ |

**Prueba barata que distingue A de B, sin simular** (investigador o lector, en los .abf de Salman N5 y N8 a +300/+350 pA y en los escalones de +500…+700, ya descargados). Por disparo, en orden:
1. el **umbral**: A → sube; B → casi igual;
2. la **altura del pico** sobre el umbral: A → baja; B → igual o algo más alta;
3. el **valle** entre disparos (voltaje mínimo tras cada disparo): A → igual; B → cada vez más hondo;
4. el **voltaje tras quitar el escalón**, en los ≈ 435 ms que quedan en el barrido: B y la bomba → por debajo de la base, más cuanto más disparos hubo; A → sin poso.

**Predicción escrita antes** (pizarra `n-…-biologo-v9-hipotesis`): en N5 el umbral sube y la altura baja con el número de disparo, y el valle se mantiene (± 1 mV) → gana A. Si el valle baja ≥ 2–3 mV a lo largo del tren y hay poso tras el escalón proporcional a los disparos → gana B (o bomba), y V9 se monta con K(Ca).

**Predicción en la red y en la 3C para V9-A** (u 3 %, τ_rec 0,23 s, sobre el finalista de V6 con TEH1-s):
- la ráfaga del arranque se acorta y baja a ≈ 10–20 Hz hacia 0,3 s (A3);
- en la 3C, los disparos de la primera mitad bajan sin tocar la meseta.
- **La tumba:** que el pico de la red caiga por debajo de 82 Hz con u ≥ 1 % (el freno llega demasiado pronto); o que en la 3C los disparos no bajen de 16 (el problema de la 3C no es de frecuencia, es de excitabilidad media).

## Fuentes

- `~/proyectos/mosca-lecturas/texto/Seki_2010.txt` (Tabla 1, AHP y adaptación);
- `Nagel_Wilson_2016.txt:926–935`;
- `lecturas/h11-adaptacion-ln.md` (Schleicher 2014);
- `lecturas/adaptacion-lenta.md` (Pulver y Griffith 2010; Abou Tayoun 2011; dSlo2);
- `lecturas/fase2-canales.md` §4 (Cavaliere y Hodge 2011);
- `lecturas/sodio-inactivacion-lenta.md` y `sodio-uso.md` (Wang 2013; Colbert 1997, Mickus 1999);
- `lecturas/salman-7full.md` §4.2;
- `lecturas/registros-full.md` (S2A, S2B);
- `figuras/bm3C.md` §6;
- `informes/biologia-adaptacion.md` (misión 1).

## 4. Resultado de la prueba en los .abf (investigador, 2026-11-27 22:44; `informes/investigador-v9-abf.md`, commit bff82c3)

- **Del primer al último disparo del tren** (N5 / N8 / 2024-N2): el umbral SUBE +3,7 / +11,1 / +12,0 mV; la altura BAJA −14 / −9 / −20 mV, con el pico casi fijo en +22…+28; el valle NO se hunde (sube +4,1 / +1,3 / +5,9 mV); **no hay poso** tras el escalón (−0,004 ± 0,09 mV/disparo en N5).
- **Se cumple mi predicción: gana A** (inactivación de Para por el uso). Para B (SK), en la escala de 0,5 s: «no ha salido con B».
- **Matices que acepto:**
  1. La distancia umbral − valle anterior es casi fija (≈ 29 mV en N5). El umbral sube a la vez que el valle; A lo explica si los disparos más pequeños abren menos Kdr (valles menos hondos), pero no lo demuestra. **La exigencia limpia para V9-A es la ALTURA del disparo**, que baja de 9 a 20 mV a lo largo del tren.
  2. Frente a una recta pasiva, el valle queda cada vez más bajo: es la rectificación de salida por voltaje que ya se ve en la R (N5: 129 → 94 MΩ), no SK. Lo cubre el Kdr del modelo.
- **Calibración de u para V9-A (P2-6: la altura de Salman es activa y NO calibra):** u se fija con la ráfaga de **S2A** (disparos de 10–20 mV en la ráfaga frente a ≈ 28 aislados 🟡; no es exigencia), margen 1–5 %/disparo. La caída de altura en Salman (−9…−20 mV) queda como COMPROBACIÓN de C.
