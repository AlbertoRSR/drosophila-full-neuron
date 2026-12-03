*HISTORIA (misión 2). Desde la misión 3 el presupuesto lo cuenta `node banco/presupuesto.js` desde los manifiestos; este archivo no se actualiza.*

# Presupuesto de simulaciones — misión 2 (banco; MISION §3.7)

*Cada vía empieza con un máximo de 60. Si gasta 60 sin mejorar ninguna exigencia, se avisa al director para cerrarla con «no ha salido con X». Si el mejor cae en el borde de la rejilla, se avisa para ampliarla. Una «simulación» = un trabajo de la cola (`banco/turno.sh`), con su manifiesto. Semillas (P2-15): 3 para cribar, 16 entre finalistas.*

| Vía | Quién | Tope | Gastadas | Mejor resultado | ¿Mejora alguna exigencia? | Estado |
|---|---|---|---|---|---|---|
| T0-referencia (X4 en red: Full actual y fase 1; P2-3) | banco | 12 | 7 | Es la referencia: ninguna cumple A1 ni A3; A2 solo en las lLN2F_a de la fase 1 (9/12) | — (línea base) | CERRADA 26/11 (`banco/registros/m2/referencia-red.md`) |
| T0-igualdad de `integrar.js` (frente a `x4_ref.js`) | técnico | — | 2 | bit a bit igual | — | CERRADA (`pizarra/n-20261126-2140-tecnico-integrar.json`) |
| T0-batería A4 (`banco/m2/a4_bateria.js`, igualdad con `ret_1_fijo.log`) | técnico | — | 3 | igual en R, A y P | — | CERRADA (commit 52cf433) |
| Tanda 1 (red: ¿por qué sobreexcita a la Full?) | ingeniero | 60 (P2-16) | 27 + 16 (1b) = **43** | R de Salman en las LN2F_b: A1 en la media (0,3 Hz), A2 no (≤ 13 Hz) | A1 (media de las LN2F_b) | 1b hecha (P2-19); P2-12 ABIERTA (`informes/tanda1-red.md`) |
| **V1** (más Kdr en la zona distal del motor 3: 60/150, 60/250, 70/250; P2-20) | banco | 60 | 22 | 60/150 a 40 pA: 5/6 (R4 ✓ por primera vez; R6 ✗), **sobre cimientos retirados** | R4 (B) | SE TERMINA con lo lanzado (P2-34); sigue dentro de V6 |
| **V6** (árbol nuevo R 200; P2-44). Sus puntos de Kdr alto cuentan también para V1 | banco | 100 (P2-56) | 81 | Finalista TEH1-s g_Na 60: A1 ✓, A2 ✓ por P2-18 (98,6 ± 17,9 con 20 semillas; por célula, todo o nada), A3 ✗; 3C 5/6 (20 semillas, D 2,44); C fuera. 6/6 en la 3C con TEH1-s g_Na 45 y 52 y con R 175 g_Na 30 (peores en A) | A1 (en red) y R4 + R6 a la vez (B) | finalista hecho (falta la 3C de 6 s con 20 semillas, en curso); bandas reescaladas hechas |
| **V2** (cuello; P2-30, P2-40) | ingeniero | 60 | 5 | Cerrada: frases (1) y (2) con OK REVISOR; 100 µm «sin correr» → variantes de zona de V6 | — | CERRADA (`informes/ingenieria-v2.md`) |
| **Familia de red** (P2-24, P2-32, P2-33, P2-42, P2-50, P2-57, P2-62) | ingeniero | 30 (+1 aprobada por el director, P2-69) | **31** | LN exc → Full × 0,4 (D13): Full callada en reposo, desviación 0,96 mV; el cansancio receptor→LN compatible con Nagel no da la meseta de S2A (+7,4 frente a +14…+16) | A1 (con × 0,4) | A4 de × 0,4 en curso → `entrega/full-v2/propuesta-red.md` |
| **V9** (freno que crece con los disparos; P2-70) | ingeniero + matemático | 56 (P2-84) | **56** = 53 del ingeniero (47 de V9-A + 6 de V9-B) + 3 del matemático | V9-A sobre v6t_R200_na60_k150: 10 de 10 a 6/6 en la 3C (9–16 disparos) | B (R1–R6) | 3 a la red (de hoy y × 0,4) en curso |
| **V7** (Full sencilla; P2-25) | banco | 60 | 26 | A1 ✓ en red; 0 disparos en red y 3C (3/6) | A1 (como la configuración de la tanda 1) | cribado hecho; sin finalistas (`banco/registros/m2/v7.md`) |
| **V3** (sodio desplazado sobre V6; P2-44, P2-46) | matemático | 60 | 22 | g_Na 23: 7–8 disparos (R6 ✗); dh −7 en red: A2 ≈ 100 Hz; R4 y R6 nunca juntos: 7–8 disparos, R1–R5 ✓ (R6 −0,5 mV) | R4 (B) | tanda 1 lanzada 27/11 (`informes/matematicas-v3.md`) |
| **V8** (optimizador sobre V6; P2-44, P2-46) | matemático | 60 | 27 | v8_t1_00: 6/6 en R (ráfaga y silencio) | R (B) | tanda 1 hecha; 3 a la red (`informes/matematicas-v8.md`) |

- **V9** (P2-70…P2-77): la lleva el ingeniero. El banco: 1 corrida (3C de V9-A K 70 con 20 semillas, P2-77 c).

**Total de la misión 2 (las del banco y las apuntadas):** 7 + 2 + 3 + 43 + 22 (V1) + 26 (V7) + 81 (V6) + 22 (V3) + 27 (V8) = 233 (sin contar las corridas sueltas del ingeniero en la tanda 2 ni las de montaje del técnico).

## Detalle por vía

### T0-referencia
- 2026-11-26 21:14: 7 corridas (`banco/m2/x4_ref.js`): uso × olor de 2 s × 3 semillas; fase 1 × olor de 2 s × 3 semillas; 1 control de uso × olor de 1 s × semilla 12345. Sobraron 5 del tope de 12.

### Tanda 1 (las apunta el banco a partir del informe del ingeniero; P2-17)
- 27 corridas (tanda 1, `informes/ingenieria-tanda1.md` §4) + 16 (tanda 1b, `informes/tanda1-red.md` §5) = 43 de 60.

### V1
- 22:15: 18 de cribado (`v1_cadena.js`; 3 candidatos × 6 y 3 s × 40/50/60 pA; 3 semillas; g_r 4 ⚪).
- 22:56: 2 repeticiones del 60/250 a 40 pA con PASIVO_TOL=dato (declarado).
- 22:58: 2 del protocolo de Salman sobre 60/150 a 40 pA (−60 y 0 pA).

### V6
- 00:18: 4 del primer diagnóstico (central: I_ΔV a 6 y 3 s, 50 pA y X4).
- 00:19: 12 de la criba (R 175 × 9 y R 200 con g_Na 120 × 3; I_ΔV, 3 s, 3 semillas); con Kdr alto cuentan también para V1.
- 00:2x: 4 de P2-45 (Ping, g_Na 30, Kdr 4×, TEH1 solo en s). El TEH1 completo es la corrida de montaje del técnico (la mía la rechazó la cola por llena).
- 00:49: 8 de la criba P2-51 (g_Na 15/20/30 con Kdr 45; TEH1-s × g_Na 30/45/60).
- 01:0x: 9 en la red (3 mejores × 3 semillas, olor de 2 s) y 2 con 6 s.
- 01:09: g_Na 52 (3C + red × 3): 4.
- 01:16: (d) 4 zonas por banda (0 disparos).
- 03:0x: finalista: 3C 20 semillas × 2 duraciones, 40/50/60 pA, Salman × 2 y red semillas 4–9 (13); quedan 11 de red.
- 22:2x: red con las semillas 10–20 del finalista (11; suelo 0).
- 28/11: ba6f1f (6 s, 20 semillas) perdida por el tope de 3 h; relanzada en 4 × 5 semillas (4).
- 03:1x: P2-58, bandas 20–66 y 90–110 µm con el sodio y el Kdr totales conservados (2).

### V7
- 22:51: 6 en red (v7 y v7-control × 3 semillas, FULL_TIPOS=b, olor de 2 s).
- 23:08 y 23:17: 16 en la 3C (2 variantes × I_ΔV/40/50/60 pA × 6 y 3 s; 3 semillas).
- 23:18: 4 de Salman (2 variantes × mantenimiento de −60 y 0 pA).

### V3 (las lleva el matemático)
- 2026-11-27 00:23: tanda 1, 10 corridas de la 3C (`banco/m2/v6_banco.js` PROTO=3c PASO=dV DUR=3 SEMILLAS=3): v3_dhp10, v3_dhm5, v3_dhm10, v3_dsm5, v3_dsm10, v3_teh1inact, v3_kh97, v3_na23, v3_teh1inact_na120, v3_dhm10_na120; ≤ 6 a la vez.

- 2026-11-27 00:53: tanda 2, 5 corridas: 3C de v3_dhm6, v3_dhm7, v3_dhm8; red (integrar.js, FULL_TIPOS=b, olor 2 s, semilla 12345) de v3_na23 y v3_dhm5.
- 2026-11-27 01:01: tanda 3, 4 corridas: red de v3_dhm6, v3_dhm6p5, v3_dhm7; 3C de v3_dhm6p5 (en cola tras V8 tanda 1).
- 2026-11-27 01:16: tanda 3 hecha (5: + la zona por banda, P2-55). Tanda 4, 2 corridas: 3C de v3_dhm6p75; red de v3_dhm7p5.
- 2026-11-27 09:46: P2-64, 3 candidatos de TEH1 completo preparados (v3_teh1c_*) y NO corridos (P2-65): V3 se queda en 22.

### V8 (las lleva el matemático)
- 27/11: tanda 1, 24 corridas de la 3C (hipercubo latino; `banco/registros/m2/v8/tanda1.txt`), tras la tanda 1 de V3; ≤ 6 a la vez.
- 2026-11-27 03:04: tanda 1 hecha (24). 3 a la red (integrar.js, FULL_TIPOS=b, olor 2 s, semilla 12345): v8_t1_00, v8_t1_10, v8_t1_07.
- 2026-11-27 22:23: red de la tanda 1: 9 corridas para 3 evaluaciones (2 repeticiones idénticas por reintento y relanzamiento). Tanda 2: 8 de la 3C (`banco/registros/m2/v8/cola_t2.txt`). Total 24 + 9 + 8 = 41.
- 2026-11-27 22:32: tanda 2 hecha (8). A la red calibrada (P2-66/P2-68): v8_t2_00, _01, _02 y repetición de v8_t1_10 = 4. Total 45.
- 2026-11-27 22:34: las 4 de la red calibrada (P2-68) solo informan (P2-69). 2 finalistas repetidas con solo K_LNEXC_FULL=0.4: v8_t1_10 y v8_t2_00. Total 47.

### Familia de red (ingeniero)
- 16 (quitar y poner, P2-32/33/42) + 3 (V6 en red, P2-50) + 2 (olor de 2 s: Full pasiva y V6 × 0,24) + 2 (suelo 0,05/0,10) + 2 (V6 × 0,4 + suelo viejo, A4 con suelo viejo: solo informan) + 2 (cansancio compatible: Full pasiva y V6) + 1 (A4 con cansancio + × 0,4) + 1 (A4 solo × 0,4) + 1 (A4 con V6 sin × 0,4; ampliación P2-69) = 30 + 1. Detalle: `informes/ingenieria-familia-red.md`, `informes/ingenieria-a3.md`.
- 2026-11-27 22:40: tanda 3, 8 de la 3C (ds hasta −25). Total 55; quedan 3 para la red de la tanda 3 y 2 de margen.
- 2026-11-27 22:41: + 2 de borde (v8_t3_08/09: v8_t2_00 con ds −22/−25; P2-60). Total 57; quedan 3 para la red.
| V9 | freno lento por actividad (P2-70) | 56 | 56 (53 ingeniero + 3 matemático) | ingeniero |
- 2026-11-27 22:47: red de la tanda 3: v8_t3_01 y v8_t3_02 con solo K_LNEXC_FULL=0.4, y v8_t3_01 en la red actual = 3. Total 60 (cerrada).
- 2026-11-27 22:56 (matemático, V9): 3 de V9-A sobre v8_t3_02 en la 3C; ninguna ≤ 16 disparos → no se corre la red (ahorradas 2). Mis corridas en V9: 3 (no 5).
| meseta | red sin corte hacia las LN2F_b (P2-74) | 10 | 0 | ingeniero |
| GABA | arreglar las LN de GABA sobreexcitadas en la copia (P2-79) | 10 | 2 (cerrada: «no ha salido») | ingeniero |
