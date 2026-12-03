# Plan de la Fase 1 (director, 28/11/2026) — para revisión ANTES de empezar

*Base: MISION §3 Fase 1; `informes/m3-estado-estacionario.md` (ingeniero, 0.7); `informes/m3-lectura-tolerancias.md` (lector, 0.8); `informes/m3-biologia-fase0.md` (biólogo); `informes/m3-reglas-calculo.md` y `banco/m3/tolerancias.json` (matemático, 0.5); MISION §9. Predicciones ya escritas en la pizarra: ingeniero `n-20261128-1739-ingeniero-prediccion-bfiel`, matemático `n-20261128-1745-matematico-prediccion-bfiel`, biólogo (1.2) `…-biologo-salman-hipotesis`.*

## 1. Las cuatro líneas de §9 que se deciden con esta revisión (propuesta del director)
| # | Propuesta | Dato | Propuesta de decisión |
|---|---|---|---|
| a | R5 | En la 3C hay **2 de 8 tras la mitad** (4 tras el primer tercio) | **Se mantiene la definición de MISION («tras la mitad») y se corrige el valor real a 2.** No se cambia a «tras el tercio» (el matemático lo había puesto así en `tolerancias.json`: se revierte). R5 no decide la rama. |
| b | 50 pA en B-fiel | El esquema de corriente de la Full copia la línea de 50 pA de la Patchy (50,0 ± 0,03 pA; juicio 55 %) | **Se añade 50 pA** (es «corriente del protocolo», cuenta para la regla de pase) solo con finalista y V9-A. Se lee sabiendo que con R ≈ 200 MΩ el modelo sube ≈ 10 mV, no 21,7: R8 fallaría por R, no por el sodio. |
| c | A2-r a 20 Hz | La Full real más baja de S6E da 25–47 Hz en el pico | **Se acepta 20 Hz**, con la misma Hanning de 150 ms. A2-g se queda en el 40 %, con la sensibilidad al 30 % enseñada. |
| d | Control Wang no se tiene a −45,3 | Pendiente I–V negativa (R −78 MΩ): (b) se queda en −55,0, (a) en −52,4 | El control se corre **desde donde se quede**, con 100 y 125 pA, solo informativo; sin 6 s. |

## 2. 1.1 Prueba decisiva (B-fiel)
- **Montaje (técnico):** llevar el soma a −45,3 mV en rampa de ≥ 5 s y esperar **20 s** (no 12: con TEH1, a los 12 s la s sigue un 9 % por encima de su equilibrio) antes del escalón. (a) sello flojo a 0 mV: 2,184 nS; (b) corriente constante: +98,9 pA (cifras del ingeniero, mismas en los tres TEH1). Guardar también el voltaje de la zona de disparo. Escalón de 3 s.
- **Corridas (3 semillas emparejadas, las mismas en todo, nombre `_elegir_`):**
  - finalista y V9-A × (a, b) × (50, 100, 125 pA) = 12 combinaciones → 36;
  - control Wang × (a, b) × (100, 125) = 4 → 12;
  - 6 s: la mejor combinación de finalista y de V9-A → 6.
  - **Total 54 (tope de la misión: 54).** V9-B no entra (cerrada; MISION la deja fuera del diseño).
- **Regla de pase (MISION, sin cambios):** pasa si finalista **o** V9-A, con una manera y una corriente del protocolo (50/100/125), cumple a la vez R1, R4, R6 y R7 en la mediana de las 3 semillas, con `ramaFase1()` de `puntuacion_directa.js`. SIN DECIDIR → 3 semillas más una vez.
- R6 con 29,1 ± 2 mV (lector). R7 sin cambio.

## 3. 1.2 C con la conductancia de reposo de P2-38 (≤ 20)
Finalista y V9-A, 16,8 nS en el soma, etiquetada «conductancia de reposo ⚪, no pipeta»; mantenimiento −60 y 0 pA; 3 semillas cada → 12 corridas×semilla.

## 4. 1.3 Sensibilidad al reposo (≤ 12)
Finalista en la red, reposo −62 frente a −65 mV, 3 semillas emparejadas cada uno → 6 (hay −65 con semillas 1–3: si son las mismas condiciones y código, se reutilizan y basta con 3; si no, 6). A1, A2-r, A2-m por célula.

## 5. Presupuesto de la fase
54 + 12 + 6 = **72 de 90.** Si sale SIN DECIDIR en 1.1, +18 (3 semillas más en las combinaciones dudosas) → 90.

## 6. Después
Matemático: decisión de rama con `juicio.js`/`ramaFase1()` → revisor la recalcula desde los JSON → director la escribe en `DECISIONES-3.md` tal como salga. Biólogo + ingeniero + matemático: `informes/m3-prueba-decisiva.md` con las dos lecturas (más la tercera del biólogo: célula despolarizada entera → 3,4 % de sodio en la zona, cota sin simular).

---

## 7. Cambios tras la revisión (`informes/m3-revision-fase0.md`; decisión M3-03, 28/11 18:32)
Los cuatro puntos de §9 se aceptan; (d) con **6** corridas (manera b × 100/125 pA × 3 semillas), no 12.

**Bloqueos resueltos:**
1. **R7 con «sin decidir»:** si R7 se cumple en 1 de 3 semillas (y R1, R4 y R6 no fallan) → SIN DECIDIR → 3 semillas más una vez; pasa con ≥ 3 de 6. 0/3 sigue siendo NO PASA. Lo escribe el matemático en `ramaFase1()` con un juguete nuevo «perfecto con Poisson».
2. **Espera y R1:** el técnico guarda y enseña, semilla a semilla, los disparos de la rampa y de los 20 s de espera. R1 se juzga en la ventana visible de la 3C (1,0 s antes, escala de 3 s). **MONTAJE OK solo si, con el ruido apagado, la rampa no da ningún disparo en ningún candidato TEH1** (si dispara, se alarga la rampa). El informe dice cuántas semillas dispararon en la espera.
3. **Altura (R6):** antes de lanzar, el técnico compara la altura de una semilla con dt de guardado 0,05 ms y 1 ms; si difieren > 0,5 mV, B-fiel guarda el pico fino. Se escribe desde qué base se mide (base previa del disparo, como en la 3C).

**Correcciones:**
- **Presupuesto 1.1:** finalista+V9-A 36 + Wang 6 + 6 s 6 = **48**; quedan 6 dentro del tope de 54 para «sin decidir». Si hacen falta más, se escribe en `ESTADO-3.md` que se pasa del tope de 1.1 (fase ≤ 90).
- **1.3:** se corren las **6** (3 a −62 y 3 a −65, mismas semillas, mismo commit).
- **Ruido:** para cada condición se da la DE antes del escalón y en la meseta frente a la real (≈ 1,4 y ≈ 2,0 mV); el ruido es ⚪. Si R7 sale «sí», se dice si lo dan disparos sueltos o grupos de 2–4 a < 20 ms.
- Si pasa solo con 50 pA, se dice; para cada condición, R8 y la R efectiva.
- El informe enseña las 12 condiciones TEH1 (+ las 2 de Wang), no solo la que pasa.
- La 1.2 usa 16,8 nS (16,76 para TEH1 según 0.7 §5; S11).
- Fase total: 48 + 12 + 6 = **66 de 90**.
