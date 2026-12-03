# Tabla de la entrega v3 (Full física, Fase 3)

*Escrita por `entrega/full-v3/hacer_tabla.js` desde los resultados en bruto de la Fase 3; no se edita a mano. Se rehace con `entrega/full-v3/regenerar.sh`, que fija el commit del código y comprueba la huella de cada archivo (`resultados.sha256`; la lista exacta está en `archivos.json`). Banco, M3-16.*

**Siglas:**
- **Semillas `_comprobar_` 101–120:** semillas nuevas, que no se usaron para elegir, y las mismas en los dos candidatos (emparejadas). Lo que decide va con 20; lo «informativo», con 3 (101–103) o 5 (C: 101–105).
- **Regla z** (`banco/m3/juicio.js`): |z| ≤ 2 CUMPLE; 2 < |z| ≤ 3 SIN DECIDIR; |z| > 3 FALLA. En los rasgos de sí o no, z de Wilson.
- **A:** en la copia de la red (X4, olor de 1 s). **B-fiel:** la 3C con la célula llevada a −45,3 mV (ruido ttx45). **B-ΔV:** la 3C desde −65 mV con I_ΔV (solo informa). **C:** Salman con su ruido de base. **D:** distancia a la 3C.
- **IC:** intervalo de confianza del 95 % «básico», por bootstrap emparejado de semillas (2 000 remuestreos).
- **F4 (búsqueda):** las corridas `_elegir_` de F4 sirvieron para elegir y **no entran aquí** (lista en `banco/registros/m3/f4.md`).

## Elección (`banco/m3/elegir.js`, el mismo código que el veredicto de `banco/registros/m3/`)

**Gana f2r_0_g45** en el bloque B: alternativa − final = 26,69 [22,88 a 28,37], el IC no contiene el 0. Se miran los bloques en orden (A, B, C, D) y decide el primero cuyo IC no contiene el 0 (MISION §2.2).

| Bloque | Alternativa (g45-k16) | Final (g45) | Diferencia (alternativa − final) e IC | ¿El IC excluye el 0? |
|---|---|---|---|---|
| A (suma de excesos) | 0,90 | 0,00 | 0,90 [−0,10 a 1,80] | no |
| B (suma de excesos) | 77,06 | 50,37 | 26,69 [22,88 a 28,37] | sí (**decide**) |
| C (suma de excesos) | 6,25 | 14,15 | −7,90 [−8,24 a −7,67] | sí (no se llega a mirar) |
| D (distancia) | 3,51 | 3,73 | −0,22 [−0,84 a 0,76] | no |

**C iba a favor de la alternativa** (−7,90 [−8,24 a −7,67]): los bloques no van en la misma dirección; decide B, que va antes (MISION §2.2).

Las dos **fallan la 3C fiel** (bloque B). Que gane el final quiere decir que falla por menos, no que reproduzca la 3C.

## A · En la red (20 semillas)

| Exigencia | Final (g45) | Alternativa (g45-k16) |
|---|---|---|
| A1 callada en reposo (peor célula) | CUMPLE (z 0,00) | CUMPLE (z 0,00) |
| A2-r responde cada Full (≥ 20 Hz; peor célula) | CUMPLE (z 0,00) | CUMPLE (z 0,00) |
| A2-m pico de la media (dato 83,5 Hz) | 74,3 Hz · CUMPLE (z −0,96) | 93,8 Hz · CUMPLE (z 1,07) |
| A2-g la 115447 entre el 40 y el 100 % de las otras | 0,96 · CUMPLE (z 0,00) | 1,32 · SIN DECIDIR (z 2,90) |
| A3 forma en el tiempo (≈ 12 Hz a +0,3 s y ≈ 4 a +0,55 s; **no decide**) | 0,0 / 0,0 Hz | 0,0 / 0,0 Hz |

### A2 célula a célula (20 semillas)

| Full | Final (g45): calla en reposo / responde | pico de su media (Hz) | cuando responde: mín · mediana · máx | Alternativa (g45-k16): calla / responde | pico de su media | cuando responde |
|---|---|---|---|---|---|---|
| 7178 (la 7178) | 20/20 · 20/20 | 74,4 | 67 · 73 · 89 | 20/20 · 20/20 | 95,0 | 70 · 107 · 110 |
| 58146 | 20/20 · 20/20 | 75,4 | 73 · 75 · 88 | 20/20 · 20/20 | 83,6 | 71 · 84 · 113 |
| 110077 | 20/20 · 20/20 | 75,7 | 74 · 75 · 89 | 20/20 · 20/20 | 84,6 | 74 · 86 · 98 |
| 115447 (la que recibe menos) | 20/20 · 20/20 | 72,1 | 66 · 73 · 84 | 20/20 · 20/20 | 115,6 | 87 · 120 · 143 |

## B · 3C fiel (la célula llevada a −45,3 mV; 3 s; ruido ttx45; 20 semillas)

**final: g45 sin KCNQ (f2r_0_g45)**

| Condición | R1 callada antes | R2 V de partida | R3 primer disparo | R4 disparos | R5 tras la mitad | R6 altura en el soma | R7 repartidos | R8 meseta | exceso_B | ramaFase1 |
|---|---|---|---|---|---|---|---|---|---|---|
| corriente 100 pA | 0/20; **FALLA** (z −19,49) | −44,8; CUMPLE (z 0,81) | 0,132; CUMPLE (z 1,20) | 14,6; SIN DECIDIR (z 2,30) | 6,5; **FALLA** (z 3,12) | 15,5; **FALLA** (z −6,67) | 20/20; CUMPLE (z 0,00) | −34,7; **FALLA** (z −26,64) | 48,2 | NO PASA |
| corriente 125 pA | 0/20; **FALLA** (z −19,49) | −44,8; CUMPLE (z 0,81) | 0,125; CUMPLE (z 1,01) | 13,3; CUMPLE (z 1,84) | 6,0; SIN DECIDIR (z 2,67) | 12,1; **FALLA** (z −8,43) | 20/20; CUMPLE (z 0,00) | −32,9; **FALLA** (z −22,51) | 45,1 | NO PASA |
| sello 100 pA | 0/20; **FALLA** (z −19,49) | −44,8; CUMPLE (z 0,90) | 0,145; CUMPLE (z 1,50) | 15,2; SIN DECIDIR (z 2,51) | 6,8; **FALLA** (z 3,34) | 14,3; **FALLA** (z −7,27) | 20/20; CUMPLE (z 0,00) | −37,2; **FALLA** (z −32,77) | 55,4 | NO PASA |
| sello 125 pA | 0/20; **FALLA** (z −19,49) | −44,8; CUMPLE (z 0,90) | 0,135; CUMPLE (z 1,24) | 14,8; SIN DECIDIR (z 2,34) | 6,7; **FALLA** (z 3,23) | 12,0; **FALLA** (z −8,42) | 20/20; CUMPLE (z 0,00) | −35,6; **FALLA** (z −29,30) | 52,8 | NO PASA |

**alternativa: g45 con KCNQ 16 (f2k_g45_k16)**

| Condición | R1 callada antes | R2 V de partida | R3 primer disparo | R4 disparos | R5 tras la mitad | R6 altura en el soma | R7 repartidos | R8 meseta | exceso_B | ramaFase1 |
|---|---|---|---|---|---|---|---|---|---|---|
| corriente 100 pA | 0/20; **FALLA** (z −19,49) | −47,7; **FALLA** (z −4,60) | 0,074; CUMPLE (z −0,47) | 47,0; **FALLA** (z 11,09) | 19,9; **FALLA** (z 7,87) | 11,5; **FALLA** (z −8,69) | 20/20; CUMPLE (z 0,00) | −40,1; **FALLA** (z −37,97) | 77,7 | NO PASA |
| corriente 125 pA | 0/20; **FALLA** (z −19,49) | −47,7; **FALLA** (z −4,60) | 0,060; CUMPLE (z −1,09) | 43,0; **FALLA** (z 9,83) | 16,6; **FALLA** (z 7,99) | 10,7; **FALLA** (z −9,13) | 20/20; CUMPLE (z 0,00) | −38,3; **FALLA** (z −34,16) | 73,2 | NO PASA |
| sello 100 pA | 0/20; **FALLA** (z −19,49) | −46,7; SIN DECIDIR (z −2,78) | 0,137; CUMPLE (z 1,33) | 45,1; **FALLA** (z 10,19) | 20,2; **FALLA** (z 8,64) | 9,7; **FALLA** (z −9,62) | 20/20; CUMPLE (z 0,00) | −41,4; **FALLA** (z −42,06) | 80,8 | NO PASA |
| sello 125 pA | 0/20; **FALLA** (z −19,49) | −46,7; SIN DECIDIR (z −2,78) | 0,120; CUMPLE (z 0,90) | 42,9; **FALLA** (z 9,79) | 18,4; **FALLA** (z 7,83) | 9,2; **FALLA** (z −9,78) | 20/20; CUMPLE (z 0,00) | −40,1; **FALLA** (z −38,90) | 76,6 | NO PASA |

Reales: R2 −45,3 mV · R3 0,085 s · R4 8 disparos · R5 2 tras la mitad · R6 29,1 mV · R7 ≥ 50 % de semillas · R8 −23,6 mV (`banco/m3/tolerancias.json`).

### B informativo (semillas 101–103; no decide)

| Prueba | Final (g45) | Alternativa (g45-k16) |
|---|---|---|
| B-fiel 6 s, corriente (la combinación de F4) | disparos 31/31/32; R4 **FALLA** (z 8,19); R6 10,2 mV **FALLA** (z −9,27); exceso_B 43,3; D 4,79 | disparos 91/80/95; R4 **FALLA** (z 15,21); R6 11,0 mV **FALLA** (z −8,89); exceso_B 71,9; D 4,59 |
| B-fiel 3 s, corriente 50 pA | disparos 17/19/22; R4 **FALLA** (z 3,56); R6 22,6 mV SIN DECIDIR (z −2,91); exceso_B 26,3; D 3,10 | disparos 51/52/45; R4 **FALLA** (z 11,56); R6 14,8 mV **FALLA** (z −6,65); exceso_B 59,6; D 3,24 |
| B-ΔV (desde −65 mV, I_ΔV, 3 s) | disparos 43/39/43; R4 **FALLA** (z 10,77); R6 18,1 mV **FALLA** (z −5,45); exceso_B 23,9; D 3,78 | disparos 78/74/70; R4 **FALLA** (z 18,07); R6 16,7 mV **FALLA** (z −6,12); exceso_B 23,6; D 3,97 |

## C · Salman (−60 pA, con su ruido de base, 5 semillas 101–105)

| Medida (real: media de las 7 Full) | Final (g45) | Alternativa (g45-k16) |
|---|---|---|
| R_MOhm (real 67,1 ± 12,5) | 80,4 · CUMPLE (z 1,06) | 77,6 · CUMPLE (z 0,84) |
| tau_lenta_ms (real 42,8 ± 7,5) | 124,8 · CUMPLE (z 0,85) — media inflada por la semilla 102 (511 ms, ajuste perdido); mediana 30,9 ms, z −1,6, también cumple; por construcción, no cuenta | 123,2 · CUMPLE (z 0,83) — media inflada por la semilla 102 (509 ms, ajuste perdido); mediana 29,8 ms, z −1,7, también cumple; por construcción, no cuenta |
| FI_total_0a350 (real 4,5 ± 4,5) | 77,0 · **FALLA** (z 16,15) | 41,6 · **FALLA** (z 8,25) |

**τ lenta, semilla a semilla:** Final (g45): 25,7 / 511,1 / 30,9 / 37,7 / 18,6 ms; mediana 30,9 ms (z −1,6); la media la infla el ajuste perdido de la semilla 102. Alternativa (g45-k16): 24,0 / 509,1 / 29,8 / 36,4 / 16,6 ms; mediana 29,8 ms (z −1,7); la media la infla el ajuste perdido de la semilla 102. El «CUMPLE» de la media es engañoso; con la mediana sigue en CUMPLE (cada semilla tiene solo 2 escalones negativos para el ajuste; informes/m3-eleccion-fase3.md).

R y τ salen en buena parte por construcción (membrana calibrada con Salman, F1): no cuentan como acierto.

## D · Distancia a la 3C (media de las 4 condiciones de B-fiel; 20 semillas, emparejada)

| Condición | Final (g45) | Alternativa (g45-k16) |
|---|---|---|
| corriente 100 pA | 3,25 | 3,15 |
| corriente 125 pA | 3,23 | 3,80 |
| sello 100 pA | 4,29 | 3,46 |
| sello 125 pA | 4,16 | 3,65 |
| **Emparejada (alternativa − final)** | −0,22 [−0,84 a 0,76] | |

## A3-n · Full aislada con la meseta real y el ruido de la red (σ 0,82 mV; semillas 101–103; exige ≥ 1 Hz; no decide)

| | Final (g45) | Alternativa (g45-k16) |
|---|---|---|
| Disparos sueltos en 0,3–2 s | 1,8 / 2,4 / 3,5 Hz (cumple ≥ 1 Hz) | 0,0 / 2,9 / 10,6 Hz (cumple ≥ 1 Hz) |

## A4 · Resto de la red (informa, no decide: MISION S15)

| # | Medida (dato) | Final (g45) | Alternativa (g45-k16) |
|---|---|---|---|
| 2 | PN uni, media en reposo (1–5 Hz) | 4,16 Hz | 4,18 Hz |
| 3 | PN uni casi mudas (0,31–0,69) | 0,709 | 0,709 |
| 4 | PN uni > 19 Hz (≤ 0,11) | 0,058 | 0,059 |
| 5 | LN en reposo (1,8–7,4 Hz; error de la media 3,8–5,4) | 7,78 Hz | 7,89 Hz |
| 7–8 | Correlación entre PN y freno lateral | la batería las imprime, pero no las guarda en el JSON: no se extraen aquí (para la misión 4) | |
| 9 | Olor privado, VM7d +5/+10/+20/+40/+80/+160 (real 32,5 / 64,4 / 109 / 139 / 154 / 160 Hz) | 47 / 74 / 100 / 112 / 112 / 111 [3 s] | 50 / 76 / 100 / 111 / 112 / 111 [3 s] |
| 10 | VM7d privado +20 con público +10/+30/+70 (real 80 / 38 / 14 Hz) | 87 / 76 / 70 | 86 / 76 / 69 |

Medidas 2–5: media de las 20 semillas de A (`medidasA4`). Medidas 9 y 10: tasa de las PN con olor (`r1.pn`) en la batería `a4_bateria.js`, media de las semillas 101–103. Medidas 1 y 6 no tienen dato real.

## Archivos

La lista exacta, archivo a archivo, está en `entrega/full-v3/archivos.json`, y sus huellas en `resultados.sha256`. Por candidato:
- f2r_0_g45: A 20 · B 16 (4 condiciones) · C 1 (de 1 Salman en bruto) · informa: 6 s 1, 50 pA 1, B-ΔV 1, A3-n 1, A4 3.
- f2k_g45_k16: A 20 · B 16 (4 condiciones) · C 1 (de 1 Salman en bruto) · informa: 6 s 1, 50 pA 1, B-ΔV 1, A3-n 1, A4 3.
