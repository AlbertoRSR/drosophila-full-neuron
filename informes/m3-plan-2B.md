# M3 · Fase 2B · PLAN de la Full «física» (ingeniero, 28/11/2026)

*Plan definitivo. Sustituye a `m3-plan-2B-borrador.md`, que queda como historia. Recoge los 3 bloqueos y las 8 correcciones del revisor (`informes/m3-revision-plan-2B.md`), decididos por el director en **M3-05** (`DECISIONES-3.md`) y en MISION §9. Solo se aplica si `ramaFase1()` da «no pasa». No se lanza nada hasta la orden del director. Cuentas de estado estacionario: `ingenieria/m3_f2_tabla.js`, `m3_despues_montaje.js` y `m3_pliegue_v2.js`, con la célula v2 (R ≈ 200 MΩ, Rm uniforme). **Se rehacen sobre la membrana de F1.***

**Siglas.**
- **F1–F4:** pasos de la 2B (MISION §3).
- **Pasivo:** Rm (resistencia de la membrana por superficie), Ri (resistencia interna), Cm (capacidad por superficie), R (resistencia de entrada en el soma), τ (constante de tiempo).
- **Estadística:** SEM (error de la media), DE (desviación típica).
- **Sodio:** h·s (sodio disponible), V½ (voltaje de la mitad de una curva), s1 y s2 (las dos partes de la inactivación lenta).
- **Otros:** KCNQ (potasio lento que abre al despolarizar), R_transf (resistencia de transferencia entre dos puntos del árbol), «corridas» (corridas × semillas, las cuenta `banco/presupuesto.js`).
- **Exigencias:** A1, A2-r/m/g, A3-n y R1–R8 son las de MISION §2.1 (con M3-03).

## 0. Punto de partida

1. **El sodio de la zona cuenta tramo a tramo** (`m3-estado-estacionario.md` §11).
   - Con el soma a −45,3, el 78 % del sodio que queda está a 100–150 µm, a −57 mV. Un escalón en el soma solo lo sube 9 mV.
   - Toda tabla de la 2B lleva la columna por tramos y la cuenta «corriente regenerativa del tramo frente a su carga». El pliegue de la I–V del soma, solo con puntos convergidos.
2. **Choque de R: fallo de fondo, con sus dos lecturas** (corrección 6; MISION §4.4).
   - La meseta de la 3C (R8: −23,6 ± 0,4 mV) pide una R efectiva de ≈ 217 MΩ con 100 pA, 174 con 125 y ≈ 434 con 50 pA. Con un sello en paralelo, la R de la propia célula saldría ≈ 590 MΩ ⚪ (biólogo, `m3-prueba-decisiva.md` l. 54).
   - Salman: mediana 46 MΩ (34–116). Es decir, de 4 a 13 veces menos.
   - Las dos lecturas:
     - (a) son dos preparaciones o estados distintos de la célula: no lo arregla una membrana;
     - (b) es la misma célula y falta una pieza que baje la R en Salman y no en la 3C.
   - Mientras no se sepa, F1 (ajustada a Salman) y R3–R8 de B-fiel tiran en sentidos opuestos. **La 2B entregará una Full que falla una de las dos, y se dice así.** Va a `para-mision-4.md` y a RESULTADO como fallo de fondo, no como «otro fallo».
3. **Papel de la 3C en la 2B (B1, M3-05).**
   - **Cuenta** para estabilidad: R1 (no disparar sola) y R2 (aguantarse a −45,3 ± 0,5).
   - **Cuenta** como segunda ecuación de F2-(ii).
   - **R3–R8 solo son comprobación** (F4): con ellos no se eligen piezas.
4. **Regla de parada de F2 (B1, M3-05; regla 4.4):** una opción **no «cumple»** si una exigencia ya medida sobre esa misma pieza tiene |z| > 3.
   - **(i) (Wang −44,5/5,6, g_Na 60) ya está así:** en la 1.1 no se tiene a −45,3 (se queda en −55,4) y da 51–92 disparos (R1 ✗, R4 z ≈ +6).
   - No puede ser el final de F2 aunque dé A2-r y A2-g.
5. **No se tocan los pesos de las sinapsis hacia la Full** (corrección 4): son de la red (misión 4). Si F1 baja A2, F2 lo recupera con piezas de la neurona dentro de su margen (g_Na hasta 240).

## 1. F1 · Membrana (tope 40 corridas)

**Datos.**
- Salman 🟢 (`m3-investigador-salman-pasivo.md`), 7 Full:
  - R 67 ± 33 MΩ (mediana 46);
  - dos tiempos en 7 de 7: rápida 1,8 ms con el 70 ± 9 %, lenta 43 ± 32 ms;
  - lineal (R+/R− = 1,00 ± 0,08);
  - N4: la conductancia que baja la R invierte a ≈ −84 mV (corregido).
- Gouwens y Wilson 2009 🟢: el soma de una PN aislada es poco conductor. Contra F1-S.

**Corrección 5, ya mirada por el investigador** (`m3-investigador-salman-pasivo.md` §6):
- En las cabeceras (Axopatch 200B) no consta ni la compensación del puente ni la de la capacidad ⚪.
- Pero **no hay salto instantáneo** al empezar el escalón: la resistencia en serie es ≤ 2–8 MΩ. Con eso, la fase rápida (1,8 ms, 70 %) es **de la célula, no del electrodo**.
- Por eso entran como objetivo el % rápido y la τ rápida, esta con σ ⚪.
- Al modelo se le aplican el filtro de 1 kHz y el muestreo de 5 kHz, y se corre con 0 y con −60 pA de mantenimiento.

**Variantes (las tres contra la misma tabla).**

| Variante | Qué cambia | Grados de libertad | Apoyo |
|---|---|---|---|
| **F1-U** (control) | Rm uniforme, despejada para la R de Salman | 1 (+ E_fuga) | ⚪ (PN: Rm uniforme 🟢 de origen) |
| **F1-T** | Rm menor en el tronco y las primarias (20–150 µm), el soma como está | 2 (Rm_zona, Rm_árbol) | ⚪; no contradice a Gouwens |
| **F1-S** | Rm menor en el soma, el cuello y el tronco (≤ 66 µm) | 2 | ⚪, **en contra** del único dato de mosca: se declara así |

- La fuga va siempre hacia el reposo o E_K (N4 🟢), nunca hacia 0 mV.
- Cm (0,77–1) y Ri (103–266 Ω·cm) entran como sensibilidad, no como ajuste.

**Paso 1 — cálculo pasivo, sin cola (0 corridas).**
- Respuesta lineal del árbol de la 7178 (283 compartimentos) a escalones de −100 y −50 pA, 500 ms, sobre 0 y sobre −60 pA, con filtro de 1 kHz. Por autovalores (283 × 283).
- Guion `ingenieria/m3_f1_pasivo.py`, con `nice -n 19 timeout 300` y Python `-I` (corrección 8).
- Salen R, τ rápida, τ lenta, % rápida y la **R_transf rama → tramo 100–150 µm** y **soma → tramo 100–150 µm** para cada variante (corrección 4).

**Objetivo medible (B2, M3-05; lo firma el matemático):**

| Rasgo | Real | σ_dato (SEM de 7 células) | Cumple si |
|---|---|---|---|
| R media | 67,1 MΩ | **12,5 MΩ** | \|z\| ≤ 2 (≈ 42–92) |
| τ lenta media | 49,7 ms (mediana 43) | **12 ms** | \|z\| ≤ 2 |
| % rápida | 70 % | 9/√7 = **3,4 %** | \|z\| ≤ 2 (la fase rápida es de la célula: §6 del investigador) |
| τ rápida | 1,8 ms (mediana, 5 células 1,0–2,9) | ⚪ 1 ms | \|z\| ≤ 2 (filtrada a 1 kHz) |
| Dos tiempos | ΔAIC > 10 en 7/7 | sí/no | sí |
| Linealidad | R+/R− 1,00 | 0,08 | \|z\| ≤ 2 |

- **Reparto célula a célula** (objetivo aparte; es lo que distingue U de T y S). Con la misma geometría y una sola pieza variable entre células (la Rm cercana o la conductancia de reposo del soma ⚪), la variante debe reproducir las dos cosas:
  - **N6 y N8** (cociente R/R_mín 1,0–2,3): compatibles con Rm uniforme;
  - **N7 y n10** (0,3–0,5): no compatibles.
- Se da por cumplido si en las 4 células el cociente del modelo cae en el mismo lado de 1 que el real. Se enseñan también N4, N5 y N9 (en el borde).
- **Subida en dos tiempos de la 3C, con cifras** (`figuras/bm3C.md` §2; tolerancia de `puntuacion_directa.js`, 1,5 mV por la pluma). Fracción del salto (21,7 mV) recorrida a 30, 50 y 100 ms (escala de 6 s; ×K con 3 s):

  | Medida | Real (mV) | Real (mV, relativo a D1) | Fracción del salto | σ |
  |---|---|---|---|---|
  | D4_v30 | −29,5 | +15,8 | 0,73 | 1,5 mV (0,07) |
  | D4_v50f3 | −27,2 | +18,1 | 0,83 | 1,5 mV (0,07) |
  | D4_v100 | −25,5 | +19,8 | 0,91 | 1,5 mV (0,07) |

  - Se juzga la fracción, no los mV, porque la R de la 3C es la del choque (§0.2).
  - **Y A1 en la red.**

**Paso 2 — pocas corridas, sobre las dos mejores de U/T/S** (con el sodio de la v2):
- A1 en la red: 3 semillas × 2 = 6.
- C (Salman, sin derivación especial): 3 × 2 = 6.
- B-ΔV a 100 pA (subida): 3 × 2 = 6.
- Margen para el quitar y poner (sin la Rm por zonas): 6.
- Total previsto 24 de 40.

**Predicción ⚪ (antes):**
- Con T o S, R ≈ 50–110 MΩ y A1 se mantiene.
- La R_transf rama → zona baja menos que la R del soma.
- A2 con el sodio v2 baja.
- La subida de la 3C se acelera (más fracción a 30 ms).

## 2. F2 · Sodio sin interruptor (tope 150 corridas)

**Tabla de la regla 4.9** (célula v2, R ≈ 200, Rm uniforme, g_Na 60 / Kdr 150; E_fuga reajustado a −65,0; `ingenieria/m3_f2_tabla.json`). **Se rehace sobre F1, con la columna por tramos.**

| Opción | h·s en la zona a −65 | Cambio con reposo −62 / −68 | h·s en la zona, soma a −45,3 | ¿Estable a −45,3? (R efectiva) | Pliegue en equilibrio desde −65 | Escalón (s congelada) desde −65 |
|---|---|---|---|---|---|---|
| TEH1 (v2) | 0,712 | −10,8 % / +9,0 % ✗ | 0,231 | sí (186 MΩ) | no hay | +55,5 pA |
| **(i)** Wang −44,5/5,6 | 0,960 | −1,5 / +1,0 | 0,618 | **no** (−78) | −49,3 mV, +52 pA | +45,6 |
| **(ii)** V½ −49,5 | 0,927 | −2,7 / +2,0 | 0,541 | **sí** (433) | no hay | +46,8 |
| **(ii)** V½ −39,5 | 0,975 | −0,9 / +0,7 | 0,747 | **no** (−30) | −51,1, +47,5 | +45,2 |
| **(iii)** s1 × 3 / sin s1 | = la opción de partida | = | = | = | = | = (solo cambian los tiempos) |
| **(iv)** Wang + KCNQ 1,2 nS/pF ⚪ | 0,957 | −1,5 / +1,1 | 0,657 | sí (688), pliegue a −43,2 | −43,2, +87 | +66 |

Tiempos de (iii) (s relativa tras ráfaga): s1 161 ms, 0,41 a 0,2 s; s1 × 3, 0,72; sin s1, 0,95.

**Objetivo medible (escrito antes):**
- **A2-r:** pico ≥ **20 Hz** (M3-03; Hanning de 150 ms) en ≥ 90 % de las semillas, en cada una de las 4 Full; se enseña también con 40 Hz (corrección 1).
- **A2-g:** la 115447 entre el 40 y el 100 % de la media de las otras tres.
- **A1** se mantiene.
- **R1 y R2 de B-fiel** (manera b, 100 pA; §0.3).
- **Robustez:** h·s en la zona cambia < 10 % con reposo ± 3 mV (cuenta estacionaria).
- **Regla de parada (§0.4):** cumple quien da todo lo anterior y no tiene ningún |z| > 3 ya medido sobre esa pieza.

**Antes de la rejilla: quitar y poner del sodio cercano** (corrección 3; ⚪ informativa).
- Mismo g_Na total, repartido en 20–66 µm frente a 20–150 µm, con la mejor membrana de F1 y la s∞ de partida de (ii) (−49,5).
- Red (A2 por célula) y B-fiel (manera b, 100 pA): 2 repartos × (1 red + 1 B-fiel) × 1–2 semillas = **2–5 corridas** (cuentan en el tope de (ii)).
- Datos en los dos sentidos: Ravenscroft 2020 (lejos del soma 🟢 en otras neuronas); Schenk y Gaudry 2022 («mostly in the primary neurites» 🟢).
- Si el reparto manda más que la V½, se dice antes de seguir: entonces la rejilla no identificaría lo que pretende, y se apunta en §9 si pasa a ser pieza.

**Topes por opción y orden (B3, M3-05):**

| Opción | Qué se corre | Previsto | **Tope** |
|---|---|---|---|
| **(ii)** con (i) dentro | quitar y poner del sodio cercano (2–5); rejilla V½ {−49,5; −44,5; −39,5} × g_Na {30; 60; 120}: red 9 × 3 = 27 (el punto (−44,5; 60) es (i)); B-fiel (b, 100 y 125 pA; R1, R2 y 2.ª ecuación) en los 3 mejores: 3 × 2 × 3 = 18 | ≈ 50 | **70** |
| **(iii)** s1 × 3 y sin s1, sobre la mejor de (ii) | red 2 × 3 = 6; B-fiel 2 × 2 × 3 = 12 | 18 | **30** |
| **(iv)** KCNQ ⚪ {0,8; 1,2; 1,6} nS/pF (zona y cuerpo), sobre la mejor | red 3 × 3 = 9; B-fiel 3 × 2 × 3 = 18 | 27 | **40** |
| Total | | ≈ 95 | **140 ≤ 150** |

- **(i) no se cierra sola:** es el punto (−44,5; 60) de la rejilla y se cierra con ella. Ya incumple la regla de parada (§0.4).
- **Borde de la V½ (demostración escrita para no ampliar):** −49,5…−39,5 es el margen biológico de `informes/biologia-v3-sodio.md` l. 27 (variantes medidas −44,5…−49,2 🟢; desplazar a la derecha más de +5 mV: ningún dato). Si la mejor cae en −49,5 o −39,5, se escribe «borde biológico» y no se amplía.
- **g_Na:** se amplía a 15 o 240 si la mejor cae en 30 o 120.
- **Kdr:** 2,5·g_Na por defecto; si hay que cambiarlo, se declara antes en ESTADO-3.
- **Identificación de (ii)** (con el matemático). Dos ecuaciones:
  - la red, desde −65, fija g_Na · (h·s del tramo que despolariza la entrada sináptica, sobre todo el lejano);
  - B-fiel, desde −45,3, fija g_Na · (h·s del tramo que despolariza el soma, el cercano).
  - Se escriben con los valores por tramo, no con la fórmula del soma.
- **Regla de cierre (MISION §3):**
  - ninguna opción se cierra con < 3 valores;
  - ni con la mejor en el borde (salvo el biológico, ya escrito);
  - ni con más de la mitad de su tope sin gastar (35 / 15 / 20), salvo demostración escrita.
- **Si ninguna cumple:** «no ha salido con (i)–(iv)» con todas sus condiciones (membrana de F1, Kdr atado, rejilla, reposo −65, sin potasios de reposo salvo (iv), pesos de la red sin tocar), y se pasa a F3–F4 con la mejor.

## 3. F3 · A3-n (tope 20 corridas)

- La mejor de F2, aislada, con una corriente sostenida que la deje +14,5 mV sobre su reposo (se calcula con la R de F1) y el ruido de la red.
- Quitar y poner s1 (× 1 frente a × 3 o sin s1): 2 × 3 = 6 (+ 6 de margen).
- **Tabla previa:** h·s por tramo a la meseta. Con TEH1, ≈ 0,26 en la zona: ya predice que la cola no sale.
- **Objetivo:** disparos sueltos ≥ 1 Hz sin agotar el sodio (h·s en la zona al final > 50 % del inicial).

## 4. F4 · Comprobaciones (tope 90 corridas)

- B-fiel con las 2 maneras × **50, 100 y 125 pA** (corrección 2; M3-03) × 3 s, más 6 s en la mejor; 3 semillas.
- B-ΔV; C sin derivación; batería A4 1–10.
- Tabla A/B/C/D con la regla z.
- **Predicciones ya escritas:**
  - R3–R8 de B-fiel fallarán si la membrana es la de Salman (§0.2).
  - Las opciones de disparo seguido no aguantan R1 y R2.

## 5. Fase 3: los dos finalistas (corrección 7; M3-05)

- **Primer finalista:** la mejor de F2.
- **Segundo:** la segunda mejor de F2 **si da A2-r**. Si no, **V9-A de la v2** como referencia.
- Los dos, con las **mismas semillas** (101–120) y las **mismas pruebas**: A completa (A1, A2-r/m/g, A3, A3-n, A4), B-fiel (2 maneras × 50/100/125 pA × 3 y 6 s), B-ΔV, C y D. Decide `elegir.js`.

## 6. Antes de cada criba (regla 4.9; lo hago yo)

- Tabla de `m3_f2_tabla.js` sobre la membrana del momento, más la columna por tramos (`m3_despues_montaje.js`).
- Pliegue con puntos convergidos (`m3_pliegue_v2.js`).
- R_transf de la variante.
- Predicción numérica en la pizarra.
- El biólogo firma cada pieza antes de montarla.
