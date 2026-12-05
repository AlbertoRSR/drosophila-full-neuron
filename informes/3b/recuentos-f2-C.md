# Recuentos de números libres de la Fase 2 — familia C (firma del matemático) — 04/12/2026

*MISION §2.6 y mi papel, punto 4. La regla, igual para todos:*
- (i) *cuenta todo número ajustado a datos y toda elección discreta tomada mirando datos;*
- (ii) *un número fijado con margen de la literatura cuenta si, en el extremo de su margen, mueve la z de algún rasgo de ajuste en más de 1 (lo enseña su análisis de sensibilidad);*
- (iii) *de 6 a 8 números, cada uno de más tiene que bajar el Σz² de ajuste en más de 2,5.*

*La comparación de (iii) es con el modelo **anidado reajustado** (el mismo modelo sin ese número, con los demás vueltos a ajustar en la misma rejilla). No vale un candidato anterior que no esté en su óptimo.*

*Aclaración mía: el test (iii) solo se aplica a los números que se pueden **quitar** (piezas y elecciones). Un número que cuenta solo por (ii) no se puede quitar, porque el modelo necesita algún valor. Entra en k (AIC/BIC) pero no pasa el test de quitar.*

*Los números de registro van aparte (M3B-05).*

## full-C, C1 (modelador C) — **7, condicionada**

| # | Número | Cuenta por | (iii) |
|---|---|---|---|
| 1–4 | τ_m, ḡ_Na, ΔV_Na, E_L | (i) ajustados (J2, J3-S, J2-V0) | — |
| 5 | p = 0 (elección mirando J2-V0) | (i) | ΔΣz² ≈ 20 > 2,5: **pasa** |
| 6 | g_c (fijado con la geometría) | (ii): con 26 nS el ajuste se rompe (Σz² 83) | no se aplica (no se puede quitar) |
| 7 | Sodio de disparo solo en el árbol (elección discreta, J3) | (i) | **falta el control:** el mismo modelo con el sodio en el soma, reajustado en la misma rejilla |

**Condición:** si el control del número 7 no baja el Σz² en más de 2,5, la elección no se gana su sitio. Por hipótesis de familia no se quita (es la idea de C: H2). En ese caso, el informe lo dice así: «C1 tiene 7 números y su elección central no se ve en el ajuste». Un modelo de 7 en ese caso no cumple (iii) y **se marca fuera del listón de BIC**: el examen lo juzga igual, pero el informe lo dice.

## full-C2 (modelador C) — **NO SE ADMITE** (MISION §2.6 iii)

**El 8.º número, gK (potasio sostenido),** se compara con su control anidado: gK = 0, reajustado en la misma rejilla. El Σz² de ajuste solo baja de **6,6 a 5,0 (−1,6 < 2,5)**. La comparación con C1 entregado (8,6 → 5,0) no vale, porque C1 no está en el óptimo del modelo sin gK.

**La ganancia que alega C (reposo estable a −45,3 mV sin sostén) es real, pero no es de ajuste.** El estado de la 3C («callada y estable ≥ 12 s», MISION §2.3) lo juzga el bloque B, que es de comprobación. Además, el registro del examen puede estabilizar a C1 con un sello de 0–2 nS (`calibrar_registro.js`, la gSello mínima compatible). Si el sello que calibre pasa de ≈ 0,5 nS, el informe dirá que no es creíble según el biólogo, y el bloque B juzgará el reposo. Ese es el sitio donde la ventaja de C2 se puede ver sin trampa: en la comprobación, no en el recuento.

**¿Cuenta g_c en C2?** Sí, por (ii). Con 16–64 nS, el Σz² va de 2,0 a 6,3, una diferencia de ≈ 4,3 que no cabe sin que algún rasgo se mueva más de 1σ. Por tanto, C2 sigue en 8. Aunque g_c no contara (serían 7), gK seguiría sin pasar (iii).

**Consecuencia:** el candidato de la familia C es **C1** (full-C), con su fallo del reposo declarado antes del torneo (familia-C.md §7.5).

**Nota para el director** (decides tú; no es del recuento): el control gK = 0 reajustado (Σz² 6,6) es **mejor que C1 entregado** (8,6). Si C quisiera entregar ese punto como C1 (otra vez sin gK, con 7 números), sería legítimo con los datos de ajuste, pero M3B-15 dice que C1 queda «tal cual». Es tu decisión.

Firmado: matemático.


## Familia C con J6 (M3B-19), con las z del guion del técnico (registro sellado, r6) · 04/12

Σz² de ajuste con J2-V0, J2-salto, J2-meseta, J1-tau, J3-S, J4 y J6 (z con tope 6). Falta J3-3C en la tabla del técnico (pedido); no cambia el orden salvo que difiera en más de ≈ 5 de z².

| Modelo | z² por rasgo (V0 / salto / meseta / J1 / J3-S / J4 / J6) | **Σz²** |
|---|---|---|
| C1 v2 (gK = 0, reajustado) | 0 / 2,31 / 0 / 0,79 / 1,66 / 3,72 / 26,7 | **35,2** |
| C2 (con gK) | 0 / 0,23 / 0 / 0,28 / 0,28 / 0,41 / 26,7 | **27,9** |
| C3 (disparo natural, sodio alto) | 2,02 / 3,92 / 36 (tope; z −6,3) / 0,03 / 4,58 / 3,65 / 17,5 | **67,7** |

**1. C3 frente a su control anidado (C2): NO SE ADMITE.** Sube el Σz² de 27,9 a 67,7: la pieza empeora el ajuste en lugar de bajarlo. La meseta de la 3C falla (z −6,3), y no había ninguna gSello compatible con J2 (la regla eligió 1,5 nS). Frase acotada de C (familia-C.md §11), que suscribo.

**2. La elección «sodio solo en el árbol» deja de contar.** Su control (sodio también en el soma, reajustado) da 6,0 frente a 6,6 (familia-C.md §10): los datos de ajuste no la distinguen. Es una elección de hipótesis (H2) que los datos no informan, así que no es una «elección tomada mirando datos» (regla i). Recuento nuevo: **C1 v2 = 6**, **C2 = 7**.

**3. C2 frente a su control anidado (C1 v2, que es gK = 0 reajustado): SE ADMITE con J6.**
- gK baja el Σz² de 35,2 a 27,9 (−7,3 > 2,5).
- El −1,6 de antes salía del banco de C, sin J6 y con el pliegue de E_L de C1 (familia-C.md §10: su Σz² variaba de 6,6 a 14,8 según el último decimal). M3B-19 manda usar las z del guion con J6.
- J6 es igual en los dos (0 Hz). La diferencia sale de J2-salto, J3-S y J4.
- Con 7, los números de más son p (ΔΣz² ≈ 20) y gK (−7,3). Los dos pasan; g_c cuenta por sensibilidad y no se puede quitar.

**4. Candidatos de C al torneo** (como mucho 2, por Σz² de ajuste):
- **C2 (27,9) y C1 v2 (35,2).** C3 queda fuera (67,7; no admitido).
- *Matiz:* M3B-17 decía «C1 v2 y C3 si se admite». Con J6 y las z del guion, C3 no se admite y C2 sí. **Lo propongo así; lo decide el director.**

**Aviso para el informe:** ningún modelo de C responde al olor en la red como la Full (J6: C1 v2 y C2, 0 Hz; C3 se satura en 15,8 Hz). Es un fallo de ajuste declarado antes del torneo: los dos candidatos fallarán A2r y A2-grad.

### Rehace M3B-17 (04/12, z oficiales del técnico con J6: C1 v2 35,2; C2 27,9; C3 71,8)

- **C2 se admite** por MISION §2.6, frente a su control anidado reajustado (C1 v2, gK = 0): ΔΣz² = −7,3 > 2,5. Recuento: **7** (τ_m, ḡ_Na, ΔV_Na, E_L, p, g_c, gK). «Sodio solo en el árbol» no cuenta (ver arriba).
- **C3 no se admite** (71,8; descartado también por su modelador).
- **Candidatos de C: C2 y C1 v2**, por este orden de Σz² de ajuste.
- **Condición para C2, que el director confirma: tiene que pasar las pruebas numéricas del andamiaje antes del torneo.**
  - Falla la de dt/2 (la deriva cambia).
  - **Exijo:**
    - (1) corregir la integración (dtSub, esquema o tolerancia) hasta que, con dt/2, los rasgos de ajuste cambien |Δz| < 0,2 y la deriva en reposo quede dentro del criterio del técnico;
    - (2) volver a calibrar su registro y volver a medir sus z de ajuste con J6;
    - (3) volver a aplicar esta misma regla con los números nuevos (C2 frente a C1 v2).
  - Si tras arreglarlo C2 deja de bajar más de 2,5, no se admite, y C1 v2 va solo.
  - **Lo mismo vale para cualquier candidato:** sin pasar sus pruebas numéricas, no entra en la Fase 3.

### Tras arreglar la integración (técnico; registro sellado, r6; los dos pasan dt/2 y deriva)

| Modelo | J2-V0 | J2-salto | J2-meseta | J1-tau | J3-S | J4 | J6 | **Σz²** |
|---|---|---|---|---|---|---|---|---|
| C1 v2 (7e7af57) | 0,03 | −0,58 | 0,01 | 0,89 | −1,48 | −1,93 | −5,17 | **33,8** |
| C2 (415a6a5) | 0,03 | 0,69 | −0,01 | 0,53 | −1,03 | −1,77 | −5,17 | **31,7** |

**Se aplica la condición (3) que puse:** con los números nuevos, gK solo baja la Σz² **2,1 < 2,5** frente a su control anidado. **C2 NO se admite.**

**Candidato de C al torneo: C1 v2 (full-C), solo**, con 6 números libres (τ_m, ḡ_Na, ΔV_Na, E_L, p y g_c).

### Tras volver a sellar con el examen r12 (técnico, 46a74ba; cada s con su propio Ibias)

| Modelo | J2 V0 / salto / meseta | J1-tau | J3-S | J4 | J6 | Σz² de admisión |
|---|---|---|---|---|---|---|
| full-C, C1 v2 (resellado con r12, 46a74ba) | 0,038 / −0,630 / 0,015 | 0,894 | −1,476 | −1,93 | −5,17 | **≈ 33,8** |

Cambia poco. **El recuento y la elección del candidato de la familia no cambian.** La 3C lleva ahora ruido fiel (DE ≈ 1,0–1,1 mV).

## Recuento rehecho con el MISMO procedimiento que A, en el candidato real (juez externo; director, 04/12)

**Procedimiento** (`informes/3b/recuentos-cuentas/sens_reajuste.js`, FAM=C; cuentas ligeras con nice y 0 corridas de cola; salida en `…/salida/sens_C_*.json`):
- **Base:** full-C (C1 v2) con E_L por su regla (a J2-V0).
- **Cada número fijado, en cada extremo de su margen:** si algún rasgo de ajuste (J2-V0, J2-salto, J2-meseta, J3-3C, J3-S, J1-tau o J4) mueve |Δz| > 1 o deja de medirse, se reajusta ΔV_Na para J3-S **dentro de −5…+5 mV** (el rango de Wang que declara C).
- **Si sigue habiendo |Δz| > 1 → el número cuenta.** Sin J6, que pide la red.

**Resultado:** cuentan, además de los 6:
- **E_Na** (55);
- **Cm** (0,8 y 2,6);
- **las curvas de Para / la variante de Wang** (7 de 9);
- **la τ de entrada de la inactivación lenta** (÷2);
- **la escala de τ del sodio** (÷1,4);
- **V_r** (−40);
- **el criterio de despegue dV/dt** (40).

En la mayoría, el rasgo que salta es **J4**, que deja de poder medirse (menos de 3 disparos grandes por barrido); en otros, J3-S.

No cuentan: E_Na 85, τ_Na ×1,4, la plantilla del disparo (0,5/2 ms; 0/+40 mV), V_r −60, dV/dt 10, la recuperación de la lenta ×/÷2 y la τ de entrada ×2.

**Recuento: 6 + 7 = 13 > 8.**
