# SELLADO — Cifras del bloque S de las pruebas baratas (Fase 0.3) · matemático · 04/12/2026

**Datos de COMPROBACIÓN (DECISIONES M3B-02). Los modeladores A, B y C no leen este archivo hasta la Fase 3.**
El veredicto sobre las hipótesis, sin estas cifras, está en `informes/3b/pruebas-baratas.md`.

- Se rehace con una orden: `./banco/m3b/fase0/hacer.sh` (servercasa, python de `fly/atlas/venv`, con nice; 0 corridas×semilla).
- Guiones: `banco/m3b/fase0/salman_leer.py` (lectura de los ABF y detección de disparos, reglas en su cabecera), `banco/m3b/fase0/pruebas_baratas.py` (las cuatro pruebas). Huellas en `banco/m3b/fase0/salida/manifiesto.json`.
- Datos: `datos/3b/comprobacion/matematico/salman_barridos.json` (cada barrido y cada disparo) y `pruebas_baratas.json` (todo lo de abajo, con más decimales).
- Figuras: `datos/3b/comprobacion/matematico/figuras/fi_por_celula.png`, `fir_pasivo_3c.png`.
- Marcas: 🟢 medido en el ABF en bruto (escala de voltaje del archivo, sin corregir; corriente = orden del convertidor, no medida). Lectura independiente de la del documentalista (`datos/3b/comprobacion/salman_comprobacion.json`): ver §5.
- IC 95 % por bootstrap, 2000 remuestreos, semilla 20261204; unidad remuestreada: barridos dentro de una célula, células en lo poblacional.
- Células: A = carpeta ABAF (otoño 2023: N2, N4–N8); S = carpeta 5HT, registros «Pre» (N1–N10, diciembre 2023 y primavera 2024). A-N1 no tiene escalones. Total 16.

## Detección de disparos (fijada mirando solo el ruido)
dV/dt de la traza suavizada (3 muestras) ≥ 2 mV/ms (el ruido da 0,12–0,38 mV/ms en su percentil 99), altura pico − pie ≥ 2 mV, caída ≥ 1 mV en 6 ms y vuelta bajo la mitad de la altura en ≤ 4 ms. Se excluyen los que nacen en 0–10 ms tras el inicio o el fin del escalón y los que tienen el pico en los 3 ms antes del fin. Umbral = V donde dV/dt baja del 20 % de su máximo (hacia atrás). Comprobado a ojo en tres galerías de 48 disparos al azar (falsos positivos del arranque del escalón y del valle de la poshiperpolarización, corregidos antes de calcular nada).

**Hallazgo: hay DOS clases de disparo en el soma, y cada célula tiene solo una.** Amplitud pico − umbral: «pequeños» de 2–8 mV (A-N2, A-N4, A-N6, S-N9, S-N10) y «grandes» de 16–45 mV (A-N5, A-N7, A-N8, S-N2). Histograma bimodal con hueco en 8–12 mV. 7 células no dan ninguno.

## 1. F–I por célula (y clase de disparo)
ΔI = orden del escalón − sostén (−60 pA). Tasa = disparos en el escalón / duración (0,5 s).

| Célula | R (MΩ) | reobase (pA) | tasa 250–350 pA (Hz) [IC] | tasa máx (Hz) | disparos | clase (amp. mediana mV) | reposo libre (mV) |
|---|---|---|---|---|---|---|---|
| A-N2 | 102.7 | 2450 | 0.0 [0.0, 0.0] | 2.0 | 1 | pequeños (4.43) | -62.12 |
| A-N4 | 41.8 | 1000 | 0.0 [0.0, 0.0] | 8.0 | 18 | pequeños (4.88) | -55.24 |
| A-N5 | 112.3 | 80 | 15.11 [13.11, 17.0] | 34.0 | 272 | grandes (31.83) | -47.79 |
| A-N6 | 112.4 | 300 | 0.4 [0.0, 0.9] | 10.0 | 28 | pequeños (3.47) | -53.16 |
| A-N7 | 47.3 | 300 | 0.1 [0.0, 0.29] | 3.0 | 18 | grandes (27.27) | -56.78 |
| A-N8 | 78.9 | 300 | 0.21 [0.05, 0.41] | 14.0 | 33 | grandes (20.06) | -36.65 |
| S-N1 | 20.8 | no dispara (≤ 1050) | 0.0 [0.0, 0.0] | 0.0 | 0 | — | -34.42 |
| S-N10 | 47.0 | 700 | 0.0 [0.0, 0.0] | 1.0 | 1 | pequeños (2.94) | -52.34 |
| S-N2 | 62.1 | 200 | 2.0 [0.67, 3.33] | 28.0 | 79 | grandes (20.09) | -15.62 |
| S-N3 | 19.8 | no dispara (≤ 2100) | 0.0 [0.0, 0.0] | 0.0 | 0 | — | -42.57 |
| S-N4 | 44.9 | no dispara (≤ 1050) | 0.0 [0.0, 0.0] | 0.0 | 0 | — | -67.23 |
| S-N5 | 28.4 | no dispara (≤ 1050) | 0.0 [0.0, 0.0] | 0.0 | 0 | — | -48.52 |
| S-N6 | 28.1 | no dispara (≤ 1050) | 0.0 [0.0, 0.0] | 0.0 | 0 | — | -36.01 |
| S-N7 | 16.5 | no dispara (≤ 1050) | 0.0 [0.0, 0.0] | 0.0 | 0 | — | -59.27 |
| S-N8 | 48.9 | no dispara (≤ 1050) | 0.0 [0.0, 0.0] | 0.0 | 0 | — | -43.7 |
| S-N9 | 31.1 | 900 | 0.0 [0.0, 0.0] | 6.0 | 7 | pequeños (7.08) | -57.5 |

Distribución entre células: 7/16 no disparan nunca (hasta +1050 pA o más); 5/16 solo dan disparos pequeños, sobre todo con mucha corriente; 4/16 dan disparos grandes, con reobase de 80–300 pA. Figura: `fi_por_celula.png`.

## 2. F–I frente a R (prueba 3)
| Medida | ρ de Spearman | IC 95 % | n |
|---|---|---|---|
| R frente a −reobase (todas las clases; las que no disparan, censuradas como «más que lo probado») | **+0,76** | 0,39 – 0,92 | 16 |
| R frente a tasa a 250–350 pA | +0,70 | 0,37 – 0,88 | 16 |
| Solo tanda A (otoño 2023) | +0,39 | −0,57 – 0,98 | 6 |
| Solo tanda S (2023-12 / 2024) | +0,68 | 0,18 – 0,97 | 10 |
| Parcial, quitando el reposo libre (registros con sostén 0, propuesta del biólogo) | +0,76 | 0,42 – 0,92 | 16 |
| R frente al reposo libre | −0,04 | −0,54 – 0,50 | 16 |
| Solo disparos grandes | +0,51 | −0,05 – 0,87 | 16 |

R mediana de las que disparan (9) 62 MΩ frente a 28 MΩ de las que no (7): diferencia +34 MΩ (IC 2 – 84).
Predicción (pizarra n-20261204-0028-matematico-p3): ρ ≈ +0,4, IC −0,1 a 0,8 → **sale positiva y mayor de lo predicho; la predicción «ρ > 0» se cumple.**

## 3. Umbral frente a voltaje previo (prueba 1)
Voltaje previo = media en [t_umbral − 100, t_umbral − 10] ms, solo con la ventana entera dentro del escalón (≥ 5 ms tras su inicio). La pendiente **bruta** (entre barridos) está contaminada: cada barrido lleva otra corriente y, si el puente no estaba equilibrado, otro desplazamiento I·R_electrodo que mueve umbral y voltaje previo a la vez (pendiente 1 falsa). Por eso la medida principal es **dentro del barrido** (se resta la media de cada barrido), y como control, añadiendo el orden del disparo en el barrido (log), porque el umbral sube con cada disparo (J4).

| Célula | n disparos válidos | barridos (con ≥ 2) | pendiente bruta [IC] | pendiente dentro del barrido [IC] | dentro, con orden del disparo [IC] | umbral mediano bruto (mV) |
|---|---|---|---|---|---|---|
| A-N4 | 17 | 8 (6) | 1.09 [0.81, 1.31] | 0.74 [0.6, 1.49] | -0.21 [-0.38, 1.23] | -8.09 |
| A-N5 | 217 | 50 (42) | 0.75 [0.73, 0.81] | 0.46 [0.33, 0.58] | 0.28 [0.19, 0.4] | -8.95 |
| A-N6 | 28 | 10 (7) | 1.02 [0.96, 1.06] | 1.07 [0.87, 1.14] | 1.29 [0.46, 1.61] | -3.89 |
| A-N8 | 19 | 10 (3) | 0.94 [0.92, 0.98] | 0.16 [-0.05, 0.28] | 0.09 [-0.9, 0.36] | 7.27 |
| S-N2 | 50 | 15 (10) | 0.65 [0.6, 0.71] | 0.54 [0.4, 0.77] | 0.24 [-0.08, 0.54] | 4.25 |

No estimables (< 15 disparos válidos): A-N2 (0), A-N7 (6), S-N1 (0), S-N10 (1), S-N3 (0), S-N4 (0), S-N5 (0), S-N6 (0), S-N7 (0), S-N8 (0), S-N9 (7)

Poblacional (5 células con ≥ 15 disparos válidos): mediana de la pendiente dentro del barrido **0,54** (IC entre células 0,16 – 1,07), IC > 0 en 4/5; con el orden del disparo como covariable, mediana 0,24 (IC −0,21 – 1,29), IC > 0 en 2/5 (A-N5 y A-N6).
**Ojo con la clase:** en las células de disparos pequeños (A-N4, A-N6) la pendiente sale cerca de 1, que es lo que da un acontecimiento de altura fija montado sobre el voltaje (umbral que no está en el soma); en las de disparos grandes (A-N5, A-N8, S-N2) sale 0,16–0,54. Mi juicio: la prueba 1 mezcla dos cosas distintas según la clase; en las de disparos grandes, el umbral sube algo con el voltaje previo, y una parte se explica por la historia de disparos.
Predicción (p1): mediana 0,5 (0,2–0,9) y ≥ 60 % con IC > 0 → **cumplida sin covariable (0,54; 4/5); no cumplida con la covariable del orden (2/5)**.

**En la 3C** (prueba 1, con la lectura vectorial del documentalista): la pluma de la figura mide ≈ 26–40 ms; el umbral de cada disparo **no se puede leer**. Solo se compara el voltaje 60–200 ms antes de cada uno de los 8 disparos con el de la meseta en el mismo tipo de ventana: percentil medio 0,65 (IC 0,43 – 0,84; 0,5 = nada especial). Primer disparo, en la subida (percentil 0). No hay indicio claro de que los disparos de la 3C los dispare una subida del voltaje previo. Frase: «no puede salir con los datos publicados (falta: la traza de la 3C a ≥ 5 kHz)».

## 4. Rebote al soltar escalones negativos (prueba 2)
Escalones ≤ −100 pA, ventana 10–200 ms tras soltar; control: la misma ventana en los barridos de ΔI = 0 del mismo registro. Rebote subumbral = V media 20–100 ms tras soltar menos V antes del escalón, menos lo mismo en el control.

| Célula | escalones ≤ −100 pA | hiperpolarización mediana (mV) | disparos en 10–200 ms tras soltar | ídem tras ΔI = 0 | rebote subumbral 20–100 ms (mV) [IC] |
|---|---|---|---|---|---|
| A-N2 | 43 | -20.0 | 0 | 0 | -0.25 [-0.48, -0.01] |
| A-N4 | 43 | -7.42 | 0 | 0 | -0.22 [-0.38, -0.0] |
| A-N5 | 10 | -13.48 | 0 | 0 | -3.96 [-5.74, -2.3] |
| A-N6 | 11 | -11.5 | 0 | 0 | -0.71 [-0.97, -0.41] |
| A-N7 | 16 | -6.25 | 0 | 0 | -0.3 [-0.71, 0.09] |
| A-N8 | 19 | -8.33 | 0 | 0 | -0.71 [-1.58, 0.08] |
| S-N1 | 5 | -3.27 | 0 | 0 | -0.16 [-0.38, 0.06] |
| S-N10 | 5 | -5.21 | 0 | 0 | -0.33 [-0.61, -0.04] |
| S-N2 | 7 | -10.37 | 0 | 0 | -1.67 [-2.9, -0.51] |
| S-N3 | 7 | -3.75 | 0 | 0 | -0.06 [-0.26, 0.14] |
| S-N4 | 5 | -7.81 | 0 | 0 | -0.73 [-1.23, -0.34] |
| S-N5 | 5 | -4.74 | 0 | 0 | -0.26 [-0.45, -0.08] |
| S-N6 | 5 | -4.53 | 0 | 0 | -0.32 [-0.49, -0.15] |
| S-N7 | 5 | -2.01 | 0 | 0 | -0.15 [-0.65, 0.32] |
| S-N8 | 5 | -7.8 | 0 | 0 | -0.08 [-0.48, 0.3] |
| S-N9 | 12 | -4.8 | 0 | 0 | -0.29 [-0.52, -0.08] |

**Ningún disparo de rebote en 16/16 células** (0 tras 203 escalones negativos); el voltaje tras soltar queda por DEBAJO de la base (vuelta lenta, sin sobrepaso), en 10/16 con IC < 0 (11 contando A-N4, cuyo IC toca 0). Predicción (p2: ≤ 4/16 con rebote) **cumplida**. Frase acotada (con el biólogo, `informes/3b/pruebas-baratas-biologia.md` §2): «no ha salido rebote con escalones de 0,5 s y −100 a −700 pA sobre un sostén de −60 pA (condiciones: hiperpolarización mediana 2–20 mV según la célula; ventana 10–200 ms; los 10 primeros ms no se miran)». No refuta un rebote tras hiperpolarizaciones largas (Nagel y Wilson 2016 usan 10 s).

## 5. Comparación con la lectura del documentalista
R de entrada: las dos lecturas coinciden dentro de ±10 % en 14/16 células (máximo: A-N5 112 frente a 125 MΩ; S-N5 28 frente a 22). Disparos: coinciden en las de disparos grandes (A-N5 272/271, S-N2 79/75); difieren por dos razones: (1) el documentalista exige prominencia ≥ 20 mV y deja fuera los pequeños (A-N4 18/0, A-N6 28/0, S-N9 7/0); (2) su filtro de anchura con prominencia global pierde disparos grandes bajos respecto a la meseta (A-N8 33/18, A-N7 18/12; revisor, `informes/3b/revision-datos-f0.md` §1.2). *(Corregido el 04/12.)* La definición de disparo es una decisión del examen (0.5), no un detalle: ver `nota-0.5.md`.

## 6. Escala de voltaje (prueba 4) — sin cifras del bloque S; está en `informes/3b/pruebas-baratas.md` §4.
