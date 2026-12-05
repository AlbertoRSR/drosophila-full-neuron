# Recuentos de números libres de la Fase 2 — familia A (firma del matemático) — 04/12/2026

*MISION §2.6 y mi papel, punto 4. La regla, igual para todos:*
- (i) *cuenta todo número ajustado a datos y toda elección discreta tomada mirando datos;*
- (ii) *un número fijado con margen de la literatura cuenta si, en el extremo de su margen, mueve la z de algún rasgo de ajuste en más de 1 (lo enseña su análisis de sensibilidad);*
- (iii) *de 6 a 8 números, cada uno de más tiene que bajar el Σz² de ajuste en más de 2,5.*

*La comparación de (iii) es con el modelo **anidado reajustado** (el mismo modelo sin ese número, con los demás vueltos a ajustar en la misma rejilla). No vale un candidato anterior que no esté en su óptimo.*

*Aclaración mía: el test (iii) solo se aplica a los números que se pueden **quitar** (piezas y elecciones). Un número que cuenta solo por (ii) no se puede quitar, porque el modelo necesita algún valor. Entra en k (AIC/BIC) pero no pasa el test de quitar.*

*Los números de registro van aparte (M3B-05).*

## full-A (modelador A) — **6, condicionada**

Detalle en `informes/3b/firma-matematico-A.md`.
- Rm, E_fuga, g_Na, g_Kdr, la variante de Para y el **sitio del Na**. Este último es una elección tomada mirando J3-S y el reposo en el sostén de Salman.
- El 6.º pasa (iii): la alternativa uniforme no reposa ni en J2-V0 ni en el sostén de Salman.
- **Condición:** la sensibilidad (ii) de la fracción persistente, E_Na, τ, Cm, Ri y el Kdr (V½, k) en los extremos de su margen.

## full-A, tras su análisis de sensibilidad (familia-A.md §8; 04/12): **11 números → «calibración, no validación»**

Hice la condición de mi firma: la sensibilidad, en los extremos de su margen, de los números fijados con la literatura, reajustando los libres con sus reglas declaradas (`informes/3b/familia-A-cuentas/sens_reajuste.jsonl`).

| Número fijado (margen) | Resultado | ¿Cuenta por (ii)? |
|---|---|---|
| Fracción persistente 0–14 %, E_Na +55…+113, Ri 100–300, Cm 0,8, τ_Na ×1,4 | \|Δz\| ≤ 0,2 | no |
| **Cm 2,6** | sin solución | **sí** |
| **τ_Na ÷1,4** | J4 no medible (ningún barrido con ≥ 3 disparos grandes) | **sí**: que un rasgo de ajuste deje de existir es depender de él |
| **Kdr V½ −14** | sin solución dentro de los márgenes | **sí** |
| **Kdr k 5 / 12** | J2-V0 se mueve 1,9σ / sin solución | **sí** |
| **τ_n del Kdr ×2 / ÷2** (M3B-18) | sin solución / J4 no medible | **sí** |

**Por qué «sin solución» cuenta:** si en el extremo de su margen no hay ningún valor de los libres que cumpla el ajuste, son los datos de ajuste los que estrechan el margen de ese número. Eso es ajustarlo, aunque sea de forma implícita.

**Recuento de A:** 6 + Cm + τ_Na + Kdr V½ + Kdr k + τ_n = **11 > 8 (tope duro)**.

**Veredicto, por MISION §2.6 y M3B (director):** full-A va al torneo marcado **«calibración, no validación»**. El examen lo juzga igual que a los demás y el informe lo dice junto a cada resultado. En el desempate por AIC/BIC entra con **k = 11 de neurona** (más los de registro).

**Salidas que permite la regla** (ninguna es posible hoy sin dato):
1. **Fijar con dato** el potasio sostenido de las LN (V½, k, τ_n) y Cm, con una medida de la Full o de LN del lóbulo. Va a `informes/3b/datos-que-faltan.md` como n.º 3 bis. Con ese dato, esos números dejarían de contar y A volvería a 6.
2. **Cambiar la pieza** por una cuyo resultado no dependa de su forma. Eso es otro modelo (sería un segundo candidato de A, M3B-15 análogo), con su plan, su control y su recuento.
3. **No vale:** atar V½, k y τ_n en un solo «número del Kdr» sin dato que lo justifique. Atar números mirando datos es también una elección que cuenta (MISION §2.6).

**J6 (M3B-19):** pedido al técnico. No cambia este veredicto (el recuento no depende de J6), pero entra en la Σz² de ajuste para el AIC.

**Frase acotada** (del modelador A, que suscribo): «no ha salido un full-A cuyo ajuste no dependa del Kdr (condiciones: g_Kdr por la regla del mínimo que repolariza en ≤ 5 ms; E_fuga en −75…−45 mV; márgenes del biólogo); no puede salir con los datos publicados (falta: una medida del potasio sostenido en LN del lóbulo)».

## J6 de full-A (M3B-19; técnico, 04/12)

- **J6 = 0 Hz, z = −5,2,** con todas las entradas de olor probadas (40–1000 Hz). En la red, las Full con full-A **no responden al olor**.
  - Resultado: `banco/resultados/m3b/olor_full-A_opc-FASE2-LOCAL1_20261204-110852-f9dae7.json`.
  - `olor_Hz` queda en 40, el mínimo de la rejilla, sin solución.
- **El recuento no cambia** (11, «calibración, no validación»).
- **En la Σz² de ajuste,** J6 suma z² ≈ 27 (con el tope de 6 por rasgo).
- **Lectura:** es un rasgo de AJUSTE que el modelo no puede cumplir con ninguna entrada. Va como frase acotada: «no ha salido respuesta al olor en la red con full-A (condiciones: registro de a955a5f, olor_extra uniforme 40–1000 Hz, X4)».
- **Lo que hace el examen** en la Fase 3: falla A2r, y A2-grad no se puede medir.
- **Mi juicio:** antes del torneo conviene que el modelador A mire por qué no responde (por ejemplo, el reposo o el bloqueo en la red, o la escala de la entrada sináptica frente a su Rm), **solo con J6, que es de ajuste**.

## Candidato de A a la Fase 3 (M3B-19): **A2, solo**

| Modelo | Recuento | Σz² de admisión (J1-tau, J2 ×3, J3-S, J4, J6; sin J3-3C) | Numéricas |
|---|---|---|---|
| **A2** (E_fuga fijado con el reposo libre de Salman) | 11 | 0,00 + 0,21 + 0,00 + 1,32 + 8,76 + 3,46 + 21,25 = **35,0** | pasan |
| full-A (E_fuga por J2-V0, bajo el supuesto «3C sin sostén») | 11 | **≈ 40** (modelador; J6 −5,17) | pasan |

- **No son modelos anidados:** tienen el mismo recuento y cambia solo el dato que fija E_fuga. Se elige por Σz² de ajuste (en AIC, la diferencia es la misma, porque k es igual): **A2 es ≈ 5 mejor**.
- **Va A2 solo, y no los dos.** Comparten estructura y defecto (11 libres, «calibración, no validación»; casi no responden al olor). Un segundo candidato casi igual cuesta otra Fase 3 entera (≈ 66 corridas×semilla) sin informar de nada nuevo. *Mi juicio.*
- **A2 lleva sus marcas:** E_fuga «de Salman, tipo no verificado, LJP −13 supuesto, corriente 0 no comprobable» (M3B-23).
- **J3-S sigue sin decidir (z −2,96) y J6 lejos (z −4,6),** las dos ya declaradas antes del torneo.

### Tras volver a sellar con el examen r12 (técnico, 46a74ba; cada s con su propio Ibias)

| Modelo | J2 V0 / salto / meseta | J1-tau | J3-S | J4 | J6 | Σz² de admisión |
|---|---|---|---|---|---|---|
| full-A2 (resellado con r12, 46a74ba) | 0,067 / −0,563 / 0,014 | 1,159 | −2,896 | −1,86 (ya medida) | −4,61 | **≈ 34,8** |

Cambia poco. **El recuento y la elección del candidato de la familia no cambian.** La 3C lleva ahora ruido fiel (DE ≈ 1,0–1,1 mV).
