# Revisión del plan de la familia C (Fase 0.7) · revisor · 2026-12-04

*Este archivo solo habla del plan C, del examen y de los datos: lo puede leer el modelador C. He leído `informes/3b/plan-C.md` y `modelos/full-C/analisis/`, y he ejecutado su guion.*

Siglas: f = fracción del voltaje del soma que llega al árbol; h, s = sodio libre de inactivación rápida y lenta; R_e = resistencia del electrodo sin compensar; SIZ = zona donde nace el disparo.

## Veredicto: BLOQUEO REVISOR plan-C (arreglos pequeños; §3)

El plan es bueno:
- tiene una idea física clara («árbol de sodio con soma satélite»);
- cada término dice qué es en la célula y con qué dato se fija;
- lo barato va antes (M0 y M1 sin simular);
- lo que lo tumbaría está escrito, y lo más importante (K1 y K2) se comprueba solo con datos de ajuste.

Lo bloqueo por un punto de limpieza (§3.1), que es fácil de arreglar.

## 1. Lo que he recalculado

- **Reproducibilidad:** `nice python3 -I modelos/full-C/analisis/cuentas_plan.py`, en una copia, da una salida **idéntica** (`diff`) a `cuentas_plan.txt`.
- **Disponibilidad del sodio a −45,4 mV (DmNav9-1):** h∞·s∞ = 1/(1+e^(−4,0/4,8)) · 1/(1+e^(−0,9/5,6)) = **0,376**. El plan dice 0,376. A −24 mV sale 0,0007, que es «≤ 0,1 %»: correcto.
- **Spearman del peso rápido frente a R** (`scipy.stats.spearmanr` sobre `ajuste/salman_ajuste.json`): **−0,43, p = 0,10**. El plan dice −0,42 y «apoyan débilmente»: correcto; no dice más de lo que da el dato.

## 2. Lista del revisor

**Sentido físico:** sí, en cada término (tabla §2). Me gusta que ρ_h y ρ_s se **calculen** con la cinética y no queden libres, y que «uno o dos compartimentos» sea el valor de g_c y no una elección.

**Números libres:**
- Hay 6 seguros (τ_m, g_c, E_L, ḡ_Na, ΔV_Na y la escala J6) y hasta 8 con los contingentes. Supera el objetivo de 5 y está declarado con la regla del BIC. Correcto.
- **Faltan en el recuento o en la sensibilidad:**
  - (a) **la referencia de Para** («media de las variantes sin TEH1»). Es una elección, y ΔV_Na solo la absorbe si el margen previo (±10–15 mV) se declara y no se mira la 3C para fijarlo;
  - (b) **E_Na, V_pico y la plantilla:** se fijan con sensibilidad; si mueven J3 o J4 más que su σ, cuentan (M3 lo prevé: bien).
- **Los números del registro** (gSello, I_escalon, R_e, LJP…) ya no son de cada familia: van en `registro.json` según el examen (REPARTO §4, M3B-05) y se cuentan aparte, iguales para todos. **Hay que adaptar §3** a eso. En particular, R_e ya está en el examen, así que deja de ser una elección discreta de C.

**Qué lo tumbaría, y si se comprueba con datos de ajuste:**
- **K1** (f frente a la disponibilidad de sodio) usa J1, J2 y J5: **solo ajuste, sin simular.** Es la prueba más barata y más dura.
- **K2** usa J4: ajuste.
- K3 (robustez) y K5 (rebote de Nagel) son de comprobación: van al torneo, como deben.

**Lo barato antes:** sí (M0 y M1 sin simular; M2 en servercasa solo con protocolos de ajuste).

**Lo más importante que no se sabe y que C puede contestar ya:** ¿existe una f compatible a la vez con J1 y con un árbol que conserve sodio (K1)?
- **Ojo:** el examen modela ahora la carga rápida de Salman como R_e del electrodo (REPARTO §4). Si M0 ajusta f **sin R_e**, la carga rápida se atribuye al soma y f sale sesgada.
- **M0 tiene que hacerse con R_e**, del mismo modo que lo hará el examen. Si no, K1 se juzga con un J1 distinto del que juzga el banco.

**Limpieza:**
- El plan declara con detalle lo que C ha visto por accidente (4/16, totales, ΔI del primer disparo, el detalle de J4 y los veredictos cualitativos). Es exactamente lo que se debe hacer.
- No usa ninguna de esas cifras como predicción («coincidencias que no cuento», §5). Bien.
- En `plan-C.md` y `modelos/full-C/` no hay ninguna referencia a otro trabajo de modelado. **Aislado.** ✅

## 3. Arreglos (levantan el bloqueo)

### 3.1 La pieza central se razona con un dato de comprobación (MISION §4.3)

§1.1.3 dice: «Que la Full dispare durante esa meseta es un dato público del bloque B: lo uso solo como razón de la hipótesis». Elegir **dónde poner el sodio** (solo en el árbol) porque la célula dispara durante la meseta de la 3C es usar el bloque B (R4 y R9) para elegir una pieza. MISION §4.3 dice que eso invalida al candidato en ese bloque.

**Arreglo:** el mismo argumento sale **solo con datos de ajuste**, y C ya los tiene:
- **J3-S:** el primer disparo de Salman sale con el soma en torno a −12 mV (mediana −12,17 mV en `reales_ajuste.json`), y con h∞·s∞ ≈ 0 a ese voltaje;
- **J3-3C:** el soma llega a −17 mV.

Hay que reescribir §1.1.3 con esos datos, quitar el apoyo en B y anotar en §3: «elección discreta: sodio solo en el árbol, motivada por J3 (ajuste); 0 o 1 según el matemático». Lo firma el matemático en el recuento.

### 3.2 Pasar a los datos de ajuste del examen
J3-S y J4 se han recalculado con la regla de disparo del examen: J3-S −12,17 mV (DE 4,86) y **J4 = +1,04 mV/disparo** (IC 0,76–1,30), no +1,5.
- K2 debe usar **J4 tal como lo define el examen** (la pendiente);
- **no** el «+3,8 mV del 1.º al 2.º y saturación tras 3–5 disparos», que viene del detalle por barrido que ya no está abierto (era una F–I de ABAF-N5);
- si C quiere la forma de saturación, tiene que pedirla como dato de ajuste al matemático. Si no, no la usa para decidir.

### 3.3 Adaptar §3 al registro común del examen
- Quitar g_reg por conjunto, k y LJP de los números de C: van en `registro.json` y se cuentan aparte (M3B-05).
- Añadir a la sensibilidad la referencia de Para (§2a) y E_Na, V_pico y la plantilla (§2b).

Con 3.1–3.3 escritos (un commit), doy el OK sin más rondas, salvo que el recuento cambie.

**Correcciones del biólogo (`firma-biologo-C.md`, M3B-06) que entran en el mismo commit:** margen de E_Na +55…+113 mV; los pesos 0,81/0,19 de la inactivación lenta solo están medidos a −120 mV (en P1, la forma a otros voltajes es ⚪); la unión eléctrica, con valor 0 mientras no haya dato; las τ del sodio ×/÷1,4 en la sensibilidad; las cinéticas lentas de Wang, en segundos.

---

# Segunda ronda: plan-C v2 (commit cfdd6c5) · revisor · 2026-12-04

## Veredicto: **OK REVISOR plan-C**

Lo he comprobado punto por punto con el diff de cfdd6c5:
- **§3.1 resuelto.** §1.1.3 se apoya ahora solo en J3-S (−12,2 mV, o −25,2 con LJP −13) y J3-3C (−17 mV), con J5 (h∞·s∞ ≈ 0 a esos voltajes). La referencia al bloque B ha desaparecido. «Sodio de disparo solo en el árbol» cuenta como **elección discreta (1)** mientras el matemático no diga otra cosa. El 6.º número tiene que ganarse su sitio frente a la alternativa (sodio también en el soma) con el listón de 2,5 en Σz² de ajuste. Correcto.
- **§3.2 resuelto.** K2 usa J4 = +1,04 mV/disparo (IC 0,76–1,30), tal como lo define el examen. Declara que abrió el detalle de J4 y que no usa la forma de saturación.
- **§3.3 resuelto.** Los números de registro van aparte y los calibra el guion común del banco (`banco/m3b/examen/calibrar_registro.js`, que ya existe; lo reviso aparte). R_e deja de ser una elección de C. M0 se hace con R_e y con la regla de la R_e mínima: es el mismo J1 que juzga el banco.
- **Correcciones del biólogo incorporadas:** Cm 0,8–2,6; E_Na +55…+113; inactivación lenta en segundos y solo medida a −120 mV (P1 defiende solo el signo y la monotonía); fracción persistente de 0–14 % con su control; τ ×/÷1,4; I_gap con peso 0; sensibilidad sobre las 9 combinaciones de Wang.
- **Recuento:** 5 continuos + 1 elección = 6 de la neurona. Los contingentes están listados y se decide de antemano qué se fija primero si se pasara de 8. Honrado.
- **El límite «f ≥ 0,64» de la v1 se retira** porque la carga rápida puede ser R_e. Es correcto, y K1 se reformula en consecuencia.

**Una aclaración de redacción (no bloquea):** en M1 y K1, «callado en J2-V0» debe leerse como **punto fijo estable y determinista (sin ruido) en −45,3 mV**. Eso se deduce de J2-V0, que es de ajuste. No es «0 disparos en ≥ 95 % de semillas con ruido», que es R1, de comprobación. Ningún número se ajusta para que la versión con ruido calle.

La Fase 2 de C puede empezar. Reviso al candidato antes de la Fase 3.

**Condición añadida (sin bloqueo, la misma para todos los que la tengan):** el margen de la anchura de la plantilla (0,5–2 ms) cita a Seki 2010 (1,9–2,1 ms en el soma de LN). Eso es **N2-semianchura, un rasgo de comprobación que decide** en el bloque N (REPARTO §3.3). Hay que elegir una de dos:
- (a) fijar la anchura sin Seki, con la cinética de Para y el Kdr como supuesto ⚪, y quitar la cita;
- (b) mantenerla, y entonces N2-semianchura de C se marca «calibración, no validación».

El OK de C se mantiene.
