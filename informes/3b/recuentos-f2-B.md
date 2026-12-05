# Recuentos de números libres de la Fase 2 — familia B (firma del matemático) · 04/12/2026

*La regla común está en `informes/3b/recuentos-f2.md`:*
- *cuenta lo que se ajusta a datos y toda elección tomada mirando datos;*
- *lo fijado con margen cuenta si mueve una z de ajuste más de 1 (reajustando los libres con sus reglas);*
- *de 6 a 8 números, los de más tienen que bajar la Σz² de ajuste en más de 2,5 frente al modelo anidado reajustado;*
- *J6 dentro (M3B-19).*

*Σz² de admisión = J1-tau, J2-V0, J2-salto, J2-meseta, J3-S, J4 y J6, igual para todas las familias. J3-3C queda fuera porque solo se mide con el escalón largo, que es comprobación.*

Fuentes: `informes/3b/familia-B.md` y las z del registro sellado de cada modelo (§8 y §11 del informe; las oficiales del guion se han pedido al técnico para confirmar).

## Σz² de admisión (con J6)

| Modelo | J2-V0 | J2-salto | J2-meseta | J1-tau | J3-S | J4 | J6 | **Σz²** |
|---|---|---|---|---|---|---|---|---|
| full-B-sinJ4 (δ = 0) | 0,01 | −0,79 | −0,40 | −0,26 | 0,12 | −1,92 | −0,08 | **≈ 4,6** |
| full-B (δ = 0,2) | 0,02 | −0,86 | 0 | −0,26 | 0,12 | ≈ 0,02 | −2,04 | **≈ 5,0** |

## Decisiones

1. **δ (la pieza puesta solo por J4) NO se admite.**
   - Frente a su control anidado (full-B-sinJ4, δ = 0), la Σz² de admisión con J6 **no baja: sube unos 0,4.**
   - Lo que gana en J4 (z de −1,9 a 0) lo pierde en J6 (z de −0,08 a −2,04): el freno por disparo baja el techo de la respuesta al olor (familia-B.md §8).
   - **full-B no va al torneo como candidato.**
2. **La variante de Para no cuenta.** Con VT reajustado por su regla, el ajuste no depende de ella (Σz² 0,03–0,61, familia-B.md §6), y lo mismo pasa con ΔT y τs. Es el criterio (ii) aplicado con reajuste, igual que en A. **Queda escrito:** con los datos de ajuste, ΔT, la variante de Para y τs no se pueden identificar; VT los absorbe. Se fijan en su valor de partida.
3. **La elección B2-s (zona de disparo en el soma) frente a B2-d cuenta y se gana su sitio:** ΔΣz² ≈ 27–35. Frase acotada de B sobre H2 (familia-B.md §4), que suscribo.
4. **Recuento de full-B-sinJ4: 6** (τm, γ, EL, VT, la elección B2-s y la elección «inactivación lenta sobre el canal entero»). Con 6, basta con que uno de los quitables se gane su sitio, y B2-s lo hace de sobra.
   - **γ, el segundo compartimento:** frente a un compartimento (B1) se gana su sitio con los rasgos del examen por J2-salto (B1 −2,0; ΔΣz² ≈ 3–4).
   - **Matiz:** su ventaja grande (51) sale de rasgos de Salman que el examen no puntúa (τ1, τ2, w).
   - **«Canal entero»:** B lo justifica con su cota de J3-3C, medida en su banco sin mirar comprobación (31,7 frente a 9,2). Lo acepto como dato de ajuste, pero no entra en el Σz² común de admisión. No hace falta para admitir a 6.
5. **Candidato de B al torneo: `full-B-sinJ4`** (6 libres, todas las |z| de ajuste ≤ 2, J6 incluido). Es también la propuesta de B.

## Avisos para el informe

- **τm = 88 ms** es de 2,8 a 5,3 veces la de las PN (condición Q4 del biólogo). Con 45 y 60 ms los rasgos siguen con |z| ≤ 1.
- **Casi todo lo que fija el umbral es de Salman,** de tipo no verificado (M3B-13). Si Salman no es la Full, VT y las elecciones quedan sin dato (familia-B.md §9.2).
- **Célula fásica en equilibrio:** riesgo de ráfaga fija ante el olor, que juzgará A2-grad.

Firmado: matemático.

## Confirmación con las z oficiales del guion (técnico; registro sellado, r6)

| Modelo | J2-V0 | J2-salto | J2-meseta | J1-tau | J3-S | J4 | J6 | **Σz²** |
|---|---|---|---|---|---|---|---|---|
| full-B-sinJ4 | 0,01 | −0,79 | −0,40 | −0,26 | 0,12 | −1,93 | −0,08 | **4,60** |
| full-B | 0,02 | −1,12 | 0,01 | −0,26 | 0,12 | −0,97 | −2,04 | **6,44** |

**δ empeora la Σz² de admisión en +1,84:** no se admite (confirmado). El candidato de B es **full-B-sinJ4** (6 libres).

### Tras volver a sellar con el examen r12 (técnico, 46a74ba; cada s con su propio Ibias)

| Modelo | J2 V0 / salto / meseta | J1-tau | J3-S | J4 | J6 | Σz² de admisión |
|---|---|---|---|---|---|---|
| full-B-sinJ4 (resellado con r12, 46a74ba) | 0,012 / −0,790 / −0,336 | −0,264 | 0,107 | −1,93 | −0,08 | **≈ 4,55** |

Cambia poco. **El recuento y la elección del candidato de la familia no cambian.** La 3C lleva ahora ruido fiel (DE ≈ 1,0–1,1 mV).

## Recuento rehecho con el MISMO procedimiento que A, en el candidato real (juez externo; director, 04/12)

**Procedimiento** (`informes/3b/recuentos-cuentas/sens_reajuste.js`, FAM=B; cuentas ligeras con nice y 0 corridas de cola; salida en `informes/3b/recuentos-cuentas/salida/sens_B_*.json`):
- **Base:** full-B-sinJ4 con sus libres por sus reglas (EL a J2-V0).
- **Cada número fijado, en cada extremo de su margen:** si algún rasgo de ajuste (J3-S, J4, J2-salto o la cota J3-3C) mueve |Δz| > 1 o deja de medirse, se reajusta VT para J3-S, **dentro de su margen −66,5…−49,5 mV**. El margen es −58 ± 8,5: la mitad de la dispersión de los V½ de activación de Wang, fijado antes de correr.
- **Si sigue habiendo |Δz| > 1 → el número cuenta.**
- **Sin J1-tau ni J6:** J6 pide la red (cola) y no se ha medido. Los cambios que aquí se miran son del disparo, no de lo pasivo.

**Resultado:** cuentan, además de los 6:
- **ΔT** (3 y 7,5: Δz 2,6 y 1,5, con VT en el borde de su margen);
- **la variante de Para** (DmNav26 con y sin subunidades, DmNav22 + TipE/TEH1: Δz 1,1–2,2);
- **τs** (0,23 s: 1,2);
- **la fracción persistente p** (0: 1,2).

No cuentan: τ_Na ×/÷1,4, tref, tpico, Cm, τh (O'Dowd), Δ_Na −12/+6 (reajustados), p 0,14, τs 5,1 s, DmNav9-1 y DmNav22 solas.

**Recuento: 6 + 4 = 10 > 8.** La afirmación anterior (VT absorbe la variante, ΔT y τs) **no se sostiene con VT dentro de su margen**: antes VT iba de −71,5 a −38,5 mV.
