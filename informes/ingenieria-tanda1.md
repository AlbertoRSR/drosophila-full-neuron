# Ingeniería · tanda 1 · anexo del diagnóstico (ingeniero, 26/11/2026)

*Anexo de `informes/tanda1-red.md`. Guiones: `ingenieria/t1_estatico.js` (entradas por clase, sin simular), `ingenieria/t1_red.js` (quitar y poner + amperímetro + reproducción aislada), `ingenieria/t1_tabla.py` (esta tabla), candidato de prueba `ingenieria/t1cand/uso_R` (la Full actual con solo la R cambiada; NO es una entrega). Resultados: `banco/resultados/t1red_*.json` y `t1_estatico_*.json`; manifiestos en `banco/manifiestos/`. Control: `t1_red.js` sin opciones reproduce la referencia del banco (7178: 45,3 Hz / 278 Hz, semilla 12345).*

## 1. Diagrama de bloques de la Full en la red

- **Entradas** (corriente en la parte cercana de una neurona de 2 partes):
  - química excitadora: 0,99 pA de pico por sinapsis, forma 1/3 ms (carga 5,1 fC por sinapsis y disparo);
  - inhibidora como conductancia (11,4 pS por sinapsis, E_Cl −71 mV, caída 10 ms);
  - corriente propia constante.
- **Salida:** disparo cuando V ≥ V0 + 11 mV (umbral fijo), con adaptación A–E de la tabla de uso.
- **Realimentación:** la Full inhibe a LN y PN, que vuelven a entrar en la Full. Medida: no cambia su tasa (la reproducción aislada da lo mismo); sí cambia el resto de la red (A4).

## 2. Cuentas de servilleta

- **Corriente media de los ORN:** 3923 sinapsis × 10,7 Hz × 5,1 fC = 216 pA sin cansancio. Con el cansancio receptor→LN de la red (f 0,75, τ 1,6 s, Nagel y Wilson 2016) y el freno presináptico (factor ≈ 0,63), queda en decenas de pA. Medida: ≈ 44 pA. Mismo orden de magnitud.
- **Voltaje libre** (reposo + I_neta × R; I_neta ≈ 85 pA en reposo):

  | R | Cuenta | Simulado (sin disparo) |
  |---|---|---|
  | 1200 MΩ | +102 mV (satura; la adaptación lo frena) | −23 mV |
  | 130 MΩ | −52 | −53,4 |
  | 80 MΩ | −56,2 | −56,9 / −57,1 |
  | 46 MΩ | −59,1 | −59,4 / −59,6 |
  | 30 MΩ | −60,5 | −60,7 |

  Coinciden por debajo de 1,5 mV con R ≤ 130 MΩ. El motor 3 en la red (−36 mV) pide R ≈ 26 mV / 70 pA ≈ 370 MΩ: es la R calibrada con la 3C.
- **A1 y A2 a la vez con umbral fijo y τ 66 ms:** para 90 Hz (intervalo de 11 ms) hace falta I/I_umbral = 1/(1 − e^(−11/66)) = 6,5. La red da un pico/reposo de 250/77 = 3,2. **Imposible** con cualquier R. Lo confirma el barrido de 30 a 1200 MΩ.

## 3. Origen de cada peso hacia la Full (paso 3)

| Pieza | Valor | Marca y origen |
|---|---|---|
| Nº de sinapsis por pareja | conectoma de uso (FAFB v783, parejas con ≥ 5 sinapsis) | 🟢 recuento; ⚪ el umbral ≥ 5 |
| Corriente por sinapsis | 0,99 pA | 🟢 en receptor→PN (Kazama y Wilson 2008 Fig. 4 ÷ sinapsis FAFB); ⚪ extendida a receptor→LN, PN→LN y LN→LN |
| Forma | subida 1 ms, caída 3 ms | 🟢 (miniaturas en PN; PN→Kenyon) |
| Cansancio receptor→LN | f 0,75, τ 1566 ms | 🟢 Nagel y Wilson 2016 Fig. 6B (LN, n = 9) |
| Freno presináptico de los receptores | factor ≈ 0,63 en reposo | 🟢/🟡 regla de Nagel 2015 (media de las LN GABA) |
| Inhibición | 11,4 pS por sinapsis (copiado de la excitadora); E_Cl LN −71 mV; caída 10 ms | ⚪; 🟢 Liu y Wilson 2013; 🟡 Huang 2010 |
| Corriente propia de la Full | 14,5 pA | ⚪: despejada para 2,3 Hz aislada (LN de GABA genéricas, Wilson y Laurent 2005, con bloqueo nicotínico). Choca con la Full callada en reposo (3C, S6E) |
| Membrana de la Full | R 1200 MΩ, τ 66 ms, umbral a 11 mV | ⚪ LN genérica de la tabla. Salman 2026 🟢: R 34–116 MΩ (mediana 46), τ1 10–66 ms (mediana 28), reobase 100–300 pA (`banco/salman_7full.json`) |
| Factores de escala heredados | ninguno activo | Los diagnósticos AL_K_ORNLN y AL_KAZAMA de `al_noche` están apagados; parcheLNPN = 1 |

**Lugar de las Full por sinapsis de ORN:** las 4 LN2F_b son las 3.ª–6.ª de 429 LN (3353–4333); solo las 2 il3LN6 tienen más (8800–9319). Las lLN2F_a están entre la 11.ª y la 16.ª (1031–1630).

## 4. Tabla de todas las corridas (olor de 1 s; I sináptica = la que entra en la 7178, con la inhibición incluida)

| Corrida | Semilla | 7178 reposo / pico (Hz) | LN2F_b reposo / pico | lLN2F_a reposo / pico | I sináptica 7178: reposo · pico · 0–0,5 s · 0,5–1 s (pA) | exc reposo / olor (pA) | inh (pA) | propia (pA) | V libre reposo (mV) | Reproducción aislada (Hz) | PN reposo / olor | LN sin Full reposo / olor | PN uni media · casi mudas · > 19 Hz |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| base | 12345 | 45.3 / 278 | 44.0 / 277 | 27.0 / 111 | 70.2 · 248.9 · 144.9 · 110.5 | 77.0 / 157.2 | -6.8 | 14.5 | -23.2 | 45.3 | 1.1 / 21.4 | 6.08 / 20.9 | 2.68 · 210 · 8 |
| calladaB | 12345 | 0 / 0 | 0.0 / 0 | 42.3 / 218 | -2.4 · 0 · -3.8 · -3.4 | 0 / 0 | -2.4 | 0 | -65.6 | 0 | 1.53 / 22.4 | 7.79 / 22.8 | 3.7 · 204 · 14 |
| calladaB | 2 | 0 / 0 | 0.0 / 0 | 38.3 / 202 | -2.5 · 0 · -3.6 · -3.7 | 0 / 0 | -2.5 | 0 | -65.8 | 0 | 1.54 / 22.3 | 7.08 / 24.3 | 3.73 · 203 · 15 |
| f1 | 12345 | 33.3 / 326 | 35.7 / 315 | 19.8 / 102 | 63.3 · 215.6 · 136.7 · 90.7 | 76.9 / 164.6 | -13.6 | 0 | -26.2 | 46 | 1.18 / 21.5 | 6.54 / 21.6 | 2.87 · 213 · 10 |
| f1soloB | 12345 | 32 / 326 | 34.7 / 312 | 31.7 / 145 | 61.7 · 210.6 · 129.7 · 95.8 | 76.9 / 157.0 | -15.3 | 0 | -27.4 | 44.7 | 1.05 / 21.3 | 6.68 / 21.6 | 2.57 · 213 · 8 |
| f1soloB | 2 | 32 / 297 | 35.7 / 297 | 32.7 / 141 | 61.9 · 206.4 · 132.5 · 95.0 | 76.9 / 160.1 | -15.0 | 0 | -26.8 | 45.3 | 1.01 / 21.3 | 6.85 / 21.2 | 2.46 · 218 · 7 |
| fullCallada | 12345 | 0 / 0 | 0.0 / 0 | 0.0 / 0 | -2.2 · 0 · -2.8 · -2.8 | 0 / 0 | -2.2 | 0 | -65.3 | 0 | 2.44 / 23.0 | 8.88 / 23.9 | 5.85 · 185 · 30 |
| sinLNexc | 12345 | 26.7 / 191 | 27.5 / 196 | 10.0 / 74 | 42.4 · 149.7 · 84.9 · 51.3 | 50.7 / 99.7 | -8.3 | 14.5 | -23.5 | 26.7 | 1.61 / 22.1 | 6.73 / 21.9 | 3.92 · 203 · 15 |
| sinLNexc | 2 | 27.3 / 191 | 28.0 / 199 | 10.2 / 69 | 43.0 · 148.3 · 83.9 · 52.0 | 51.6 / 98.7 | -8.7 | 14.5 | -23.1 | 27.3 | 1.7 / 22.1 | 6.02 / 21.4 | 4.14 · 203 · 15 |
| sinLNinh | 12345 | 40.7 / 285 | 44.0 / 281 | 30.3 / 200 | 67.0 · 268.4 · 166.1 · 114.9 | 67.0 / 166.1 | 0 | 14.5 | -24.5 | 40.7 | 1.1 / 20.8 | 5.09 / 20.5 | 2.69 · 213 · 9 |
| sinORN | 12345 | 29.3 / 102 | 29.2 / 97 | 27.8 / 104 | 28.6 · 114.1 · 70.1 · 62.6 | 32.5 / 80.3 | -3.9 | 14.5 | -43.6 | 30 | 1.2 / 21.9 | 6.72 / 22.5 | 2.92 · 212 · 9 |
| sinORN | 2 | 24.7 / 107 | 31.0 / 97 | 30.5 / 97 | 22.9 · 117.5 · 78.8 · 57.8 | 25.6 / 90.8 | -2.8 | 14.5 | -46.8 | 24.7 | 1.08 / 22.0 | 7.1 / 22.3 | 2.62 · 216 · 7 |
| sinPN | 12345 | 38.7 / 262 | 40.2 / 260 | 25.3 / 89 | 65.4 · 233.5 · 129.5 · 98.2 | 72.2 / 140.5 | -6.7 | 14.5 | -25.4 | 38.7 | 1.13 / 21.6 | 6.33 / 22.2 | 2.76 · 212 · 9 |
| sinPN | 2 | 36.7 / 254 | 39.7 / 256 | 22.8 / 89 | 61.2 · 226.6 · 127.2 · 94.9 | 67.9 / 138.3 | -6.7 | 14.5 | -26.9 | 37.3 | 1.23 / 21.7 | 5.79 / 21.9 | 2.98 · 212 · 9 |
| sinPropia | 12345 | 38 / 268 | 38.3 / 265 | 26.5 / 107 | 71.3 · 259.5 · 155.0 · 106.8 | 77.0 / 167.0 | -5.7 | 0 | -29.9 | 38 | 1.09 / 21.5 | 6.59 / 22.1 | 2.65 · 216 · 9 |
| sinPropia | 2 | 30 / 274 | 36.8 / 266 | 23.8 / 109 | 63.8 · 259.1 · 157.2 · 106.2 | 69.4 / 170.2 | -5.6 | 0 | -32.9 | 30.7 | 1.22 / 21.6 | 5.96 / 21.4 | 2.95 · 211 · 9 |
| soloPropia | 12345 | 2.7 / 0 | 2.7 / 0 | 2.0 / 7 | -5.4 · 0 · -8.0 · -8.3 | 0 / 0 | -5.4 | 14.5 | -53.9 | 2.7 | 2.25 / 22.9 | 8.68 / 23.4 | 5.39 · 186 · 26 |
| usoR130b | 12345 | 6.7 / 26 | 6.0 / 26 | 38.0 / 201 | 79.0 · 245.0 · 151.0 · 102.6 | 85.9 / 163.7 | -6.8 | 14.5 | -53.4 | 6.7 | 1.36 / 22.1 | 7.46 / 22.5 | 3.3 · 206 · 12 |
| usoR30b | 12345 | 0 / 0 | 0.0 / 7 | 43.0 / 206 | 76.4 · 246.9 · 148.5 · 103.4 | 84.3 / 162.4 | -7.9 | 14.5 | -60.7 | 0 | 1.54 / 22.3 | 7.75 / 22.8 | 3.7 · 198 · 15 |
| usoR46b | 12345 | 1.3 / 0 | 0.3 / 10 | 41.3 / 198 | 77.0 · 241.5 · 147.1 · 99.6 | 84.9 / 161.3 | -7.9 | 14.5 | -59.4 | 1.3 | 1.58 / 22.3 | 7.54 / 22.4 | 3.81 · 195 · 13 |
| usoR46b | 2 | 1.3 / 13 | 0.3 / 13 | 38.2 / 184 | 72.4 · 246.0 · 150.2 · 106.2 | 79.4 / 161.4 | -7.1 | 14.5 | -59.6 | 1.3 | 1.64 / 22.3 | 7.01 / 23.5 | 3.96 · 201 · 16 |
| usoR50bSinPropia | 12345 | 1.3 / 13 | 0.3 / 13 | 41.0 / 192 | 76.8 · 244.7 · 148.7 · 99.9 | 84.1 / 160.3 | -7.3 | 0 | -59.7 | 1.3 | 1.6 / 22.2 | 7.43 / 23.7 | 3.86 · 198 · 15 |
| usoR80ab | 12345 | 5.3 / 13 | 4.7 / 13 | 5.7 / 13 | 83.6 · 248.5 · 145.1 · 114.8 | 88.2 / 154.1 | -4.6 | 14.5 | -56.5 | 5.3 | 2.12 / 22.7 | 8.71 / 22.5 | 5.1 · 188 · 24 |
| usoR80bSinPropia | 12345 | 4 / 13 | 4.0 / 13 | 39.3 / 199 | 77.7 · 234.2 · 147.8 · 107.6 | 83.7 / 159.5 | -6.0 | 0 | -57.8 | 4 | 1.48 / 22.2 | 7.54 / 22.2 | 3.59 · 205 · 13 |
| usoR80bSinPropia | 2 | 4.7 / 14 | 3.7 / 20 | 35.0 / 182 | 75.2 · 247.1 · 156.1 · 101.3 | 80.0 / 166.6 | -4.8 | 0 | -57.9 | 4.7 | 1.56 / 22.4 | 6.88 / 22.5 | 3.77 · 206 · 14 |
| usoR80b | 12345 | 4 / 13 | 3.7 / 20 | 39.5 / 188 | 77.1 · 256.2 · 157.1 · 100.8 | 83.3 / 170.1 | -6.1 | 14.5 | -56.9 | 4 | 1.36 / 22.2 | 7.47 / 22.7 | 3.29 · 209 · 12 |
| usoR80b | 2 | 4.7 / 14 | 3.5 / 20 | 37.5 / 182 | 73.6 · 246.4 · 148.5 · 112.4 | 78.6 / 158.4 | -5.0 | 14.5 | -57.1 | 4.7 | 1.5 / 22.3 | 7.11 / 23.5 | 3.63 · 203 · 14 |

**Notas a la tabla:**
- «V libre» es la 7178 aislada con la corriente grabada y sin disparo.
- «Reproducción aislada» es la 7178 aislada con la corriente grabada, tal cual. Es fiel para la Full de uso y para uso_R; para la fase 1 no lo es (46 frente a 33 Hz: no copia bien su adaptación), así que no se usa.
- Los nombres de las corridas:
  - fullCallada: sin ORN, PN, LN exc ni propia en las 8;
  - calladaB: lo mismo solo en las 4 LN2F_b;
  - usoR*b: R cambiada solo en las LN2F_b;
  - usoR80ab: R cambiada en las 8;
  - f1soloB: la fase 1 solo en las LN2F_b.
- **Simulaciones:** 27 (1 control + 14 + 7 + 3 + 2), más 1 análisis estático sin simular.
