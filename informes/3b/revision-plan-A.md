# Revisión del plan de la familia A (Fase 0.7) · revisor · 2026-12-04

*He leído `informes/3b/plan-A.md` y ejecutado su guion. Este archivo NO lo lee el modelador C hasta la Fase 3.*

Siglas: g_reg = conductancia propia del registro; R_e = resistencia del electrodo sin compensar (examen, REPARTO §4); SIZ = zona donde nace el disparo; Rin = resistencia de entrada.

## Veredicto: BLOQUEO REVISOR plan-A (cuatro arreglos; §3)

El plan está bien construido:
- cada pieza tiene su papel en la célula y su dato;
- hay firma del biólogo pedida;
- el reducido va antes que el árbol;
- el cálculo pasivo se hace sin simular.

Pero hay tres sitios donde un número o una pieza se fijarían con datos de **comprobación**, y una conclusión pasiva que dice más de lo que da su propia rejilla.

## 1. Lo que he recalculado

- **Reproducibilidad:** `nice -n 10 timeout 900 …/venv/bin/python -I modelos/full-A/cuentas/pasivo_arbol.py`, en una copia (≈ 3 min), da un `pasivo_arbol.json` **idéntico** al del repositorio, salvo el campo `segundos`.
- **§3.2 («la forma de J1 sale con g_reg 30–100 nS y una membrana lenta»):** busqué en la salida las combinaciones con τ1 de 1–2,5 ms y peso ≥ 0,7 (la forma de J1).
  - **La τ2 máxima es 32,8 ms**, con Rm 160 kΩ·cm², Ri 300, g_reg 100 nS y **Rin 9,8 MΩ**.
  - Ninguna llega a τ2 ≥ 40 ms. La mediana de J1-τ2 es 66 ms.
  - Así que §3.2 y §3.4 («da a la vez las dos formas») **dicen más de lo que da la rejilla**. La forma rápida sale; la lenta, no.
  - Además, la Rin de esa combinación (≈ 10 MΩ) queda a un factor 2–12 de las R de Salman medidas con la orden del DAC (20–125 MΩ). Hace falta una escala k ≈ 4 que no se puede comprobar.
- **§3.3 (la 3C pide 180–300 pA):** con su salida, cuando τ_1exp cae en 24–31 ms, Rin = 87–133 MΩ, y para ≈ 21 mV hacen falta ≥ 160 pA. **Lo confirmo.** Lo he llevado al examen como arreglo obligatorio: `revision-examen.md` §2.3 pide que la corriente de la 3C no quede atada a 50–125 pA.

## 2. Lista del revisor

**Sentido físico:** sí, P1–P8. Rm·Cm de 80–160 ms queda fuera del rango de las PN; está declarado como tensión (T1). Bien.

**Números libres:** el recuento honrado da 7 (8 con KA) más 2 del registro, con 2 elecciones discretas, y un plan para bajar a 5. Correcto. Añado:
- **la regla del reducido de 5 compartimentos** (§6) es una elección. No cuenta si se fija antes de mirar disparos, como dice el plan;
- **los números del registro** van ahora en `registro.json`, comunes a todas las familias (REPARTO §4, M3B-05): g_reg(3C), I_escalon, ruido, gSello(Salman), LJP y **R_e**. §2 y §4 se tienen que adaptar.

**Qué lo tumbaría:**
- T1 (pasivo) y T3 (sodio) se comprueban con ajuste, sin simular. Bien.
- T2 usa «disparo desde la meseta de la 3C» (ver §3.2).
- T5 usa el recuento de la 3C (ver §3.3).

**Lo barato antes:** sí (pasivo y estacionario sin cola; el sitio de la SIZ, ≤ 30 corridas).

**Lo más importante que no se sabe:** si la carga rápida de Salman es una **fuga en el soma** (la HA1 de A, g_reg de 30–100 nS) o **el electrodo** (R_e, que el examen ya incluye). Las dos dan una componente rápida grande. **Es lo primero que tiene que decidir el paso 1,** con datos de ajuste y con R_e en el modelo, porque H1 depende de ello.

**Limpieza:**
- Declara lo que ha visto por accidente. No ha leído la v3, ni el plan de otra familia, ni `comprobacion/`.
- Hay **tres usos de comprobación** (§3).

## 3. Arreglos (levantan el bloqueo)

1. **E_fuga no se puede fijar con A1** (nota P3: «que la célula sin registro esté por debajo del umbral… A1 de la red: ≤ 1 disparo/s»).
   - A1 es un rasgo de COMPROBACIÓN del bloque A (MISION §2.3, §4.3).
   - Hay que fijar E_fuga con datos de ajuste: J2-V0 junto con g_reg y una regla escrita para la degeneración (por ejemplo, E_fuga = la que deja g_reg(3C) mínima). O declararla como número libre con margen biológico.
   - El reposo en la red se mira en el torneo.
2. **El sodio no se fija «disparando desde la meseta de la 3C»** (§4, J3-3C, y T2).
   - Que la Full dispare durante el escalón es R4/R9 (bloque B). Usarlo para fijar g_Na o para elegir la variante de sodio es usar comprobación.
   - Hay que usar J3-S (umbral del primer disparo grande de Salman, −12,17 mV, `reales_ajuste.json`) y J3-3C como **cota** («no disparar por debajo de −17 mV»), no «tiene que disparar».
   - T2 se reformula: «ningún Na de Wang deja un reposo estable a −45,3 mV con un umbral compatible con J3-S/J3-3C».
3. **El sitio de la SIZ no se elige con R6 ni con la 3C** (§5.3: «se juzgan con J3-3C y con la altura del disparo en el soma solo como forma (R6 solo informa)»). R6 es de comprobación, aunque solo informe. Hay que elegir con J3-S y con la clase de disparo de las células de ajuste (J3-S usa «grandes», que es de ajuste por fuerza; REPARTO §3.3). Si no se distinguen, se elige por geometría, como ya prevé el plan.
4. **La robustez propia (T5, §5.6) no se mide con el recuento de la 3C.** Correr el protocolo B en la Fase 2 es puntuar con comprobación, y el banco lo impide (MISION §3, Fase 2). Hay que medirla con un protocolo de ajuste: J3-S/J4 en las condiciones de Salman, o un escalón genérico de umbral.

**Además, sin bloquear:**
- §3.2 y §3.4 se reescriben con lo que da la rejilla: la τ2 llega como mucho a 33 ms con la forma rápida, y Rin ≈ 10 MΩ.
- J3-S y J4 ya están regenerados (J3-S −12,17 mV, DE 4,86; J4 +1,04 mV/disparo): pueden salir de «en espera».

Con los cuatro arreglos escritos en el plan, doy el OK.

**M3B-06 (veto del biólogo, aceptado):** la variante de Para no se fija «por criterio biológico» sin contarla. Hay que tomar una de las tres formas de Q3. Además, el plan recoge Cm 0,8–2,6, el Rm·Cm de las PN (17–31 ms; la tensión T1 se hace mayor), E_Na +55…+113 mV, τ del sodio ×/÷1,4, la fracción persistente de 0–14 % e I_gap = 0. Forma parte del mismo arreglo.

---

# Segunda ronda: plan-A v2 (commit 9c28086) · revisor · 2026-12-04

## Veredicto: **OK REVISOR plan-A**

Los cuatro arreglos están hechos:
1. **E_fuga ya no usa A1.** Es un número libre de la neurona, con margen biológico (−75…−45 mV). Se calibra con J2-V0 bajo el supuesto escrito de que la 3C no tenía sostén (la publicación no declara ninguno), con la gSello del guion del banco y con sensibilidad en todo el margen. «El reposo en la red se mira en el torneo.» Correcto.
2. **El sodio ya no se fija «disparando en la meseta».** g_Na se fija con J3-S. J3-3C es **solo una cota** (umbral visto desde el soma ≥ −17 mV − 2σ), y dice expresamente que no exige disparar durante el escalón. T2 está reformulado así.
3. **El sitio de la SIZ** se juzga solo con J3-S y la clase de disparo de las células de ajuste, con un protocolo de ajuste «Salman-umbral» que no calcula ni la F–I ni el rebote.
4. **La robustez propia** se mide solo con protocolos de ajuste (J3-S, J4 y un escalón genérico de umbral).

**También:**
- **M3B-06:** la variante de Para se elige con J5-OD (O'Dowd, ajuste) y cuenta como elección discreta. Recoge Cm 0,8–2,6, el Rm·Cm de las PN (17–31 ms) con su tope de sensibilidad, E_Na, p de 0–14 % y τ ×/÷1,4.
- **§3.2 y §3.4 de la v1, corregidas** («era más de lo que daba la rejilla»).
- **El detalle de J4 está declarado:** abrió el archivo antes de 4ebdd8c, pero solo imprimió las claves y J1.

**Lo que he recalculado:**
- **Forma de la 3C (§3.2 nuevo):** J2-salto/J2-meseta = 17,9/21,13 = **0,847**. En `salida/pasivo_3c.json`, la fracción a 40 ms con Cm = 1 vale:

  | Rm·Cm | Fracción a 40 ms | Corriente (solo informa) |
  |---|---|---|
  | 20 ms | 0,91–0,93 | — |
  | **30 ms** | **0,81–0,86** | **200–294 pA** |
  | 40 ms | 0,72–0,80 | — |
  | 60 ms | 0,59–0,71 | — |

  Así que «pide Rm·Cm ≈ 20–35 ms» se sostiene. **Pero** el tiempo de la lectura es de 40 ± 13 ms (la pluma), y a 27 o 53 ms la fracción cambia: el ajuste formal del paso 1 tiene que llevar esa σ de tiempo. La corriente que necesita (≈ 200–300 pA) confirma que quitar la cota de 50–125 pA del examen era necesario.
- **Reproducibilidad de `pasivo_3c.py`:** lo ejecuté en una copia (con nice). Las 12 primeras filas de la rejilla salen **idénticas** a las del repositorio (Rin, fracción a 40 ms y corriente). La ejecución completa (227 s) da un `pasivo_3c.json` **idéntico** al del repositorio, salvo el campo `segundos`.

**Notas sin bloqueo:**
- Por el supuesto de «sin sostén en la 3C», E_fuga y el Ibias del guion quedan atados. Si el guion del banco da Ibias ≠ 0, se declara.
- La 3C pide ahora Rm·Cm ≈ 30 ms en este árbol. El paso 1 debe decir si J1-tau con R_e es compatible con eso sin forzar la fuga del soma (T1).
