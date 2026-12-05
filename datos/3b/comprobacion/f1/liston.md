# SELLADO — Listón de la Fase 1: full-v3 y ln-generica con el examen 3b · matemático · 2026-12-04T10:19

*M3B-10: los modeladores no leen esto hasta la Fase 3. Se rehace con `node banco/m3b/fase1/tabla_liston.js banco/registros/m3b/rasgos_full-v3_202612041018.json banco/registros/m3b/rasgos_ln-generica_202612041019.json`. Juicio con `banco/m3b/juicio.js` (examen-3b congelado); semillas _elegir_ 1001–1005; R con 1 semilla por variante (M3B-07).*

## full-v3

Fuentes: 24 corridas. Avisos de fidelidad: aislada_full-v3_B-3c-5977_s1001_elegir_opc-FASE1-LOCAL1_20261204-054002-638705.json: DE antes del escalón 0.30 mV (objetivo 1.09): ruido NO fiel; aislada_full-v3_B-3c-5977_s1002_elegir_opc-FASE1-LOCAL1_20261204-054115-fe39a1.json: DE antes del escalón 0.30 mV (objetivo 1.09): ruido NO fiel; aislada_full-v3_B-3c-5977_s1003_elegir_opc-FASE1-LOCAL1_20261204-054116-3a28df.json: DE antes del escalón 0.30 mV (objetivo 1.09): ruido NO fiel; aislada_full-v3_B-3c-5977_s1004_elegir_opc-FASE1-LOCAL1_20261204-054117-d96ae6.json: DE antes del escalón 0.30 mV (objetivo 1.09): ruido NO fiel; aislada_full-v3_B-3c-5977_s1005_elegir_opc-FASE1-LOCAL1_20261204-054118-ebb7ca.json: DE antes del escalón 0.30 mV (objetivo 1.09): ruido NO fiel; aislada_full-v3_A3n_s1003_elegir_opc-FASE1-LOCAL1_20261204-110712-6caba3.json: DE del voltaje en la meseta 0.67 mV (objetivo 1.37): ruido no fiel. no_calibrado: [].

| Bloque | Puerta | Σz² | Fallan |
|---|---|---|---|
| ajuste | pasa | 16.3 | — |
| B | **no pasa** | 87.97 | R1, R7, R9 |
| S | pasa | 4.35 | — |
| N | pasa | 14.01 | — |
| A | **no pasa** | 78.35 | A2g-1, A2g-2, A2gT-0, A2gT-1, A2gT-2, A3n |
| R | **no pasa** | 79.73 | R-A1-para_kax1.1, R-A2g-entradax0.85, R-A2g-para_kax1.1, R-A2g-rm_cerca_kOhmcm2x0.9, R-A2g-rm_cerca_kOhmcm2x1.1 |

| Rasgo | Bloque | Decide | Modelo (media o k/n o t) | Real | z | Veredicto | Por semilla (o por variante) |
|---|---|---|---|---|---|---|---|
| J1-tau | ajuste | sí | 3.322 | 6.752 | -0.65 | CUMPLE | 1001:3.32 |
| J2-V0 | ajuste | sí | -44.806 | -45.3 | 0.12 | CUMPLE | 1001:-44.81 1002:-44.81 1003:-44.81 1004:-44.81 1005:-44.81 |
| J2-salto | ajuste | sí | 8.765 | 17.9 | -1.02 | CUMPLE | 1001:8.76 1002:8.76 1003:8.76 1004:8.76 1005:8.76 |
| J2-meseta | ajuste | sí | -24.165 | -24.17 | 0 | CUMPLE | 1001:-24.16 1002:-24.16 1003:-24.16 1004:-24.16 1005:-24.16 |
| J3-3C | ajuste | sí | -23.642 | -17 | -1.63 | CUMPLE | 1001:-23.64 1002:-23.64 1003:-23.64 1004:-23.64 1005:-23.64 |
| J3-S | ajuste | sí | -26.227 | -12.17 | -2.83 | SIN DECIDIR | 1001:-26.23 |
| J4 | ajuste | sí | -0.056 | 1.037 | -2.03 | SIN DECIDIR | 1001:-0.06 |
| J6 | ajuste | sí | 81.237 | 83 | -0.11 | CUMPLE | 1001:81.65 1002:81.86 1003:80.43 1004:81.47 1005:80.76 |
| R1 | B | sí | 0/5 | ≥ 0.95 | 6 | FALLA | 1001:no 1002:no 1003:no 1004:no 1005:no |
| R3 | B | sí | 0.002 | 0.18 | -1.88 | CUMPLE | 1001:0 1002:0 1003:0 1004:0 1005:0 |
| R4 | B | sí | 1 | 8 | -1.43 | CUMPLE | 1001:1 1002:1 1003:1 1004:1 1005:1 |
| R5 | B | sí | 0 | 2 | -1.15 | CUMPLE | 1001:0 1002:0 1003:0 1004:0 1005:0 |
| R7 | B | sí | 0/5 | ≥ 0.5 | 3.01 | FALLA | 1001:no 1002:no 1003:no 1004:no 1005:no |
| R9 | B | sí | -2.803 | — | 6 | FALLA | 1001:-2.8 1002:-2.8 1003:-2.8 1004:-2.8 1005:-2.8 |
| R6 | B | no | — | — | — | INFORMA | 1001:22.87 1002:22.87 1003:22.87 1004:22.87 1005:22.87 |
| S-pend | S | sí | -0.145 | 0.345 | -2.08 | SIN DECIDIR | 1001:-0.14 |
| S-reobase | S | no | — | — | — | INFORMA | 1001:11.5 |
| S-clase | S | no | — | — | — | INFORMA | 1001:"grandes" |
| S-rebote | S | no | — | — | — | INFORMA | 1001:0 |
| N1-mV | N | sí | 0 | 4.142 | -1.98 | CUMPLE | 1001:0 |
| N1-Hz | N | sí | 0 | 5.459 | -1.95 | CUMPLE | 1001:0 |
| N2-adapt | N | sí | — | — | 2.5 | SIN DECIDIR (no medible) | 1001:— |
| N2-semianchura | N | no | — | — | — | INFORMA | 1001:1.9 |
| A1-0 | A | sí | 5/5 | ≥ 0.95 | 0 | CUMPLE | 1001:sí 1002:sí 1003:sí 1004:sí 1005:sí |
| A1-1 | A | sí | 5/5 | ≥ 0.95 | 0 | CUMPLE | 1001:sí 1002:sí 1003:sí 1004:sí 1005:sí |
| A1-2 | A | sí | 5/5 | ≥ 0.95 | 0 | CUMPLE | 1001:sí 1002:sí 1003:sí 1004:sí 1005:sí |
| A1-3 | A | sí | 5/5 | ≥ 0.95 | 0 | CUMPLE | 1001:sí 1002:sí 1003:sí 1004:sí 1005:sí |
| A2r-0 | A | sí | 5/5 | ≥ 0.9 | 0 | CUMPLE | 1001:sí 1002:sí 1003:sí 1004:sí 1005:sí |
| A2r-1 | A | sí | 5/5 | ≥ 0.9 | 0 | CUMPLE | 1001:sí 1002:sí 1003:sí 1004:sí 1005:sí |
| A2r-2 | A | sí | 5/5 | ≥ 0.9 | 0 | CUMPLE | 1001:sí 1002:sí 1003:sí 1004:sí 1005:sí |
| A2r-3 | A | sí | 5/5 | ≥ 0.9 | 0 | CUMPLE | 1001:sí 1002:sí 1003:sí 1004:sí 1005:sí |
| A2g-0 | A | sí | 2.041 | — | 1.39 | CUMPLE | 1001:3.86 1002:3.14 1003:-0.11 1004:2.84 1005:0.47 |
| A2g-1 | A | sí | 0.446 | — | 3.46 | FALLA | 1001:-1.58 1002:1.37 1003:-0.43 1004:-0.28 1005:3.15 |
| A2g-2 | A | sí | 0.79 | — | 3.01 | FALLA | 1001:-1.49 1002:1.55 1003:0.26 1004:0.31 1005:3.31 |
| A2g-3 | A | sí | 4.359 | — | 0.84 | CUMPLE | 1001:5.74 1002:4.09 1003:1.27 1004:1.84 1005:8.85 |
| A2gT-0 | A | sí | 0.105 | 0.532 | 3.32 | FALLA | 1001:0.2 1002:0.16 1003:-0.01 1004:0.15 1005:0.02 |
| A2gT-1 | A | sí | 0.023 | 0.532 | 3.94 | FALLA | 1001:-0.08 1002:0.07 1003:-0.02 1004:-0.01 1005:0.16 |
| A2gT-2 | A | sí | 0.04 | 0.532 | 3.83 | FALLA | 1001:-0.08 1002:0.08 1003:0.01 1004:0.01 1005:0.17 |
| A2gT-3 | A | sí | 0.232 | 0.532 | 2.1 | SIN DECIDIR | 1001:0.31 1002:0.22 1003:0.07 1004:0.1 1005:0.47 |
| A3n | A | sí | 0/5 | ≥ 0.5 | 3.01 | FALLA | 1001:no 1002:no 1003:no 1004:no 1005:no |
| R-A1-entradax0.85 | R | sí | 4/4 | ≥ 1 | 0 | CUMPLE | sí sí sí sí |
| R-A1-entradax1.15 | R | sí | 4/4 | ≥ 1 | 0 | CUMPLE | sí sí sí sí |
| R-A1-para_kax0.9 | R | sí | 4/4 | ≥ 1 | 0 | CUMPLE | sí sí sí sí |
| R-A1-para_kax1.1 | R | sí | 0/4 | ≥ 1 | 6 | FALLA | no no no no |
| R-A1-rm_cerca_kOhmcm2x0.9 | R | sí | 4/4 | ≥ 1 | 0 | CUMPLE | sí sí sí sí |
| R-A1-rm_cerca_kOhmcm2x1.1 | R | sí | 4/4 | ≥ 1 | 0 | CUMPLE | sí sí sí sí |
| R-A2r-entradax0.85 | R | sí | 4/4 | ≥ 0.66 | 0 | CUMPLE | sí sí sí sí |
| R-A2r-entradax1.15 | R | sí | 4/4 | ≥ 0.66 | 0 | CUMPLE | sí sí sí sí |
| R-A2r-para_kax0.9 | R | sí | 4/4 | ≥ 0.66 | 0 | CUMPLE | sí sí sí sí |
| R-A2r-para_kax1.1 | R | sí | 4/4 | ≥ 0.66 | 0 | CUMPLE | sí sí sí sí |
| R-A2r-rm_cerca_kOhmcm2x0.9 | R | sí | 4/4 | ≥ 0.66 | 0 | CUMPLE | sí sí sí sí |
| R-A2r-rm_cerca_kOhmcm2x1.1 | R | sí | 4/4 | ≥ 0.66 | 0 | CUMPLE | sí sí sí sí |
| R-A2g-entradax0.85 | R | sí | 3/4 | ≥ 1 | 3.01 | FALLA | no sí sí sí |
| R-A2g-entradax1.15 | R | sí | 4/4 | ≥ 1 | 0 | CUMPLE | sí sí sí sí |
| R-A2g-para_kax0.9 | R | sí | 4/4 | ≥ 1 | 0 | CUMPLE | sí sí sí sí |
| R-A2g-para_kax1.1 | R | sí | 2/4 | ≥ 1 | 4 | FALLA | sí no sí no |
| R-A2g-rm_cerca_kOhmcm2x0.9 | R | sí | 3/4 | ≥ 1 | 3.01 | FALLA | no sí sí sí |
| R-A2g-rm_cerca_kOhmcm2x1.1 | R | sí | 3/4 | ≥ 1 | 3.01 | FALLA | no sí sí sí |
| R-int-entrada | R | sí | e=0.09 | — | 0.05 | CUMPLE | 0.09 |
| R-int-para_ka | R | sí | e=-1.04 | — | 0.63 | CUMPLE | -1.04 |
| R-int-rm_cerca_kOhmcm2 | R | sí | e=0.67 | — | 0.4 | CUMPLE | 0.67 |

## ln-generica

Fuentes: 20 corridas. Avisos de fidelidad: aislada_ln-generica_B-3c-5977_s1001_elegir_opc-FASE1-LOCAL1_20261204-054645-718ca2.json: V antes del escalón -51.47 mV (objetivo -45.3 ± 1): corrida NO fiel; aislada_ln-generica_B-3c-5977_s1002_elegir_opc-FASE1-LOCAL1_20261204-054654-50ebc2.json: V antes del escalón -54.90 mV (objetivo -45.3 ± 1): corrida NO fiel; aislada_ln-generica_B-3c-5977_s1003_elegir_opc-FASE1-LOCAL1_20261204-054700-624ecc.json: V antes del escalón -55.89 mV (objetivo -45.3 ± 1): corrida NO fiel; aislada_ln-generica_B-3c-5977_s1004_elegir_opc-FASE1-LOCAL1_20261204-054709-c18f06.json: V antes del escalón -55.95 mV (objetivo -45.3 ± 1): corrida NO fiel; aislada_ln-generica_B-3c-5977_s1005_elegir_opc-FASE1-LOCAL1_20261204-054712-c1a3e6.json: V antes del escalón -51.62 mV (objetivo -45.3 ± 1): corrida NO fiel; aislada_ln-generica_A3n_s1001_elegir_opc-FASE1-LOCAL1_20261204-110715-9b1746.json: V medio en la meseta -53.82 mV (objetivo -38.94 ± 1): corrida NO fiel; aislada_ln-generica_A3n_s1002_elegir_opc-FASE1-LOCAL1_20261204-110716-cfd85a.json: V medio en la meseta -53.67 mV (objetivo -38.94 ± 1): corrida NO fiel; aislada_ln-generica_A3n_s1003_elegir_opc-FASE1-LOCAL1_20261204-110717-0e161a.json: V medio en la meseta -53.70 mV (objetivo -38.94 ± 1): corrida NO fiel; aislada_ln-generica_A3n_s1004_elegir_opc-FASE1-LOCAL1_20261204-110726-d803ae.json: V medio en la meseta -53.64 mV (objetivo -38.94 ± 1): corrida NO fiel; aislada_ln-generica_A3n_s1005_elegir_opc-FASE1-LOCAL1_20261204-110728-b5a00e.json: V medio en la meseta -53.62 mV (objetivo -38.94 ± 1): corrida NO fiel. no_calibrado: [].

| Bloque | Puerta | Σz² | Fallan |
|---|---|---|---|
| ajuste | pasa | 34.45 | — |
| B | **no pasa** | 110.99 | R1, R4, R5 |
| S | pasa | 6.25 | — |
| N | pasa | 8.71 | — |
| A | **no pasa** | 167.2 | A1-0, A1-1, A1-2, A1-3, A3n |
| R | **no pasa** | 97.1 | R-A1-entradax0.85, R-A1-entradax1.15, R-A2g-entradax0.85, R-A2g-entradax1.15 |

| Rasgo | Bloque | Decide | Modelo (media o k/n o t) | Real | z | Veredicto | Por semilla (o por variante) |
|---|---|---|---|---|---|---|---|
| J1-tau | ajuste | sí | 16.128 | 6.752 | 0.79 | CUMPLE | 1001:16.13 |
| J2-V0 | ajuste | sí | -53.966 | -45.3 | -2.1 | SIN DECIDIR | 1001:-51.47 1002:-54.9 1003:-55.89 1004:-55.95 1005:-51.62 |
| J2-salto | ajuste | sí | 0 | 17.9 | -2 | CUMPLE | 1001:0 1002:0 1003:0 1004:0 1005:0 |
| J2-meseta | ajuste | sí | — | — | 2.5 | SIN DECIDIR (no medible) | 1001:— 1002:— 1003:— 1004:— 1005:— |
| J3-3C | ajuste | sí | — | — | 2.5 | SIN DECIDIR (no medible) | 1001:-51.26 1002:— 1003:— 1004:— 1005:— |
| J3-S | ajuste | sí | — | — | 2.5 | SIN DECIDIR (no medible) | 1001:— |
| J4 | ajuste | sí | — | — | 2.5 | SIN DECIDIR (no medible) | 1001:— |
| J6 | ajuste | sí | 93.858 | 83 | 0.64 | CUMPLE | 1001:101.65 1002:104.27 1003:99.72 1004:85.94 1005:77.7 |
| R1 | B | sí | 0/5 | ≥ 0.95 | 6 | FALLA | 1001:no 1002:no 1003:no 1004:no 1005:no |
| R3 | B | sí | 0.016 | 0.18 | -1.73 | CUMPLE | 1001:0 1002:0.01 1003:0.02 1004:0.04 1005:0 |
| R4 | B | sí | 77.8 | 8 | 14.24 | FALLA | 1001:77 1002:78 1003:78 1004:78 1005:78 |
| R5 | B | sí | 38.4 | 2 | 20.81 | FALLA | 1001:38 1002:39 1003:38 1004:39 1005:38 |
| R7 | B | sí | 5/5 | ≥ 0.5 | 0 | CUMPLE | 1001:sí 1002:sí 1003:sí 1004:sí 1005:sí |
| R9 | B | sí | 2.819 | — | 0 | CUMPLE | 1001:2.98 1002:2.65 1003:2.65 1004:2.65 1005:3.15 |
| R6 | B | no | — | — | — | INFORMA | 1001:2.34 1002:2.36 1003:2.41 1004:2.42 1005:2.39 |
| S-pend | S | sí | — | — | 2.5 | SIN DECIDIR (no medible) | 1001:— |
| S-reobase | S | no | — | — | — | INFORMA | 1001:— |
| S-clase | S | no | — | — | — | INFORMA | 1001:— |
| S-rebote | S | no | — | — | — | INFORMA | 1001:0 |
| N1-mV | N | sí | -0.723 | 4.142 | -2.33 | SIN DECIDIR | 1001:-0.72 |
| N1-Hz | N | sí | 0.651 | 5.459 | -1.72 | CUMPLE | 1001:0.65 |
| N2-adapt | N | sí | 66.96 | 76.8 | -0.57 | CUMPLE | 1001:66.96 |
| N2-semianchura | N | no | — | — | — | INFORMA | 1001:1 |
| A1-0 | A | sí | 0/5 | ≥ 0.95 | 6 | FALLA | 1001:no 1002:no 1003:no 1004:no 1005:no |
| A1-1 | A | sí | 0/5 | ≥ 0.95 | 6 | FALLA | 1001:no 1002:no 1003:no 1004:no 1005:no |
| A1-2 | A | sí | 0/5 | ≥ 0.95 | 6 | FALLA | 1001:no 1002:no 1003:no 1004:no 1005:no |
| A1-3 | A | sí | 0/5 | ≥ 0.95 | 6 | FALLA | 1001:no 1002:no 1003:no 1004:no 1005:no |
| A2r-0 | A | sí | 5/5 | ≥ 0.9 | 0 | CUMPLE | 1001:sí 1002:sí 1003:sí 1004:sí 1005:sí |
| A2r-1 | A | sí | 5/5 | ≥ 0.9 | 0 | CUMPLE | 1001:sí 1002:sí 1003:sí 1004:sí 1005:sí |
| A2r-2 | A | sí | 5/5 | ≥ 0.9 | 0 | CUMPLE | 1001:sí 1002:sí 1003:sí 1004:sí 1005:sí |
| A2r-3 | A | sí | 5/5 | ≥ 0.9 | 0 | CUMPLE | 1001:sí 1002:sí 1003:sí 1004:sí 1005:sí |
| A2g-0 | A | sí | 7.636 | — | 1.11 | CUMPLE | 1001:10.25 1002:15.81 1003:-0.23 1004:6.24 1005:6.12 |
| A2g-1 | A | sí | 13.41 | — | 0 | CUMPLE | 1001:13.37 1002:17.16 1003:19.5 1004:8.84 1005:8.18 |
| A2g-2 | A | sí | 13.955 | — | 0 | CUMPLE | 1001:12.34 1002:17.23 1003:19.36 1004:11.68 1005:9.17 |
| A2g-3 | A | sí | 4.538 | — | 2.35 | SIN DECIDIR | 1001:3.64 1002:15.35 1003:1.68 1004:0.71 1005:1.31 |
| A2gT-0 | A | sí | 0.307 | 0.532 | 1.48 | CUMPLE | 1001:0.45 1002:0.51 1003:-0.01 1004:0.31 1005:0.28 |
| A2gT-1 | A | sí | 0.48 | 0.532 | 0.39 | CUMPLE | 1001:0.53 1002:0.56 1003:0.62 1004:0.34 1005:0.34 |
| A2gT-2 | A | sí | 0.492 | 0.532 | 0.31 | CUMPLE | 1001:0.49 1002:0.55 1003:0.61 1004:0.45 1005:0.36 |
| A2gT-3 | A | sí | 0.193 | 0.532 | 2.22 | SIN DECIDIR | 1001:0.21 1002:0.54 1003:0.09 1004:0.04 1005:0.08 |
| A3n | A | sí | 0/5 | ≥ 0.5 | 3.01 | FALLA | 1001:no 1002:no 1003:no 1004:no 1005:no |
| R-A1-entradax0.85 | R | sí | 0/4 | ≥ 1 | 6 | FALLA | no no no no |
| R-A1-entradax1.15 | R | sí | 0/4 | ≥ 1 | 6 | FALLA | no no no no |
| R-A2r-entradax0.85 | R | sí | 4/4 | ≥ 0.66 | 0 | CUMPLE | sí sí sí sí |
| R-A2r-entradax1.15 | R | sí | 4/4 | ≥ 0.66 | 0 | CUMPLE | sí sí sí sí |
| R-A2g-entradax0.85 | R | sí | 3/4 | ≥ 1 | 3.01 | FALLA | no sí sí sí |
| R-A2g-entradax1.15 | R | sí | 2/4 | ≥ 1 | 4 | FALLA | no sí sí no |
| R-int-entrada | R | sí | e=0.34 | — | 0.21 | CUMPLE | 0.34 |

## Comparación emparejada (elegir.js, 2000 remuestreos de las 5 semillas comunes, una máquina)

NINGUNO PASA: «no ha salido un candidato que pase la puerta absoluta en todos los bloques (condiciones: examen-3b congelado, semillas 1001,1002,1003,1004,1005, una máquina; fallos: full-v3 → B/A/R; ln-generica → B/A/R)». Se ordena igualmente, entre todos los candidatos, para informar.

| Par | Bloque | ΔΣz² (v3 − LN) | IC 95 % |
|---|---|---|---|
| full-v3 − ln-generica | B | -23.01 | -23.5 a -22.5 |
| full-v3 − ln-generica | A | -88.85 | -113.32 a -36 |
| full-v3 − ln-generica | R | -17.37 | -17.37 a -17.37 |
| full-v3 − ln-generica | S | -1.9 | -1.9 a -1.9 |
| full-v3 − ln-generica | N | 5.29 | 5.29 a 5.29 |

Decide el par: **full-v3** por el bloque B. Avisos: modo listón: controles comparados como candidatos; semillas fuera de 121–140: esto NO es el torneo (MISION §4.8). Ajuste: {"full-v3":{"suma_z2":16.3,"k":null,"n":8,"AIC":null,"BIC":null,"sin_J_Salman":{"suma_z2":3.72,"AIC":null,"nota":"J1-tau, J3-S y J4 fuera: tipo no verificado (M3B-13)"},"depende_de_J4":[]},"ln-generica":{"suma_z2":34.451,"k":0,"n":8,"AIC":34.45,"BIC":34.45,"sin_J_Salman":{"suma_z2":21.321,"AIC":21.32,"nota":"J1-tau, J3-S y J4 fuera: tipo no verificado (M3B-13)"},"depende_de_J4":[]}}.

## Diagnóstico v3 (examen r10: A3n sueltos e irregulares; A3n de los controles repetido, M3B-21)

- Rasgos vueltos a extraer de las mismas fuentes con `medidas.js` r10, sin corridas nuevas: `rasgos_full-v3_202612041018.json` y `rasgos_ln-generica_202612041019.json`. Los tiempos de disparo están en el bruto, así que no hace falta correr nada.
- **A3n: FALLA en los dos (0/5)**, y los dos **siguen sin ser fieles**:
  - v3: la DE de la meseta sale ≈ 0,67 frente a 1,37;
  - LN genérica: el V medio ≈ −53,8 frente al objetivo −38,9; el Ibias no la lleva a la meseta.
  - Por M3B-12, «no fiel» nunca mejora el veredicto: queda FALLA.
- **B de la v3:** con la DE ya definida por trozos, la DE antes del escalón sale 0,30 frente a 1,09 → **no fiel**. Esas corridas B son de la primera F1, con el registro de entonces. Su veredicto (R1, R7 y R9 FALLA) no cambiaría con más ruido: seguiría disparando antes del escalón.
- **Par:** decide B, a favor de la v3, como en v1 y v2.

Firmado: matemático, listón v3 (cerrado).
