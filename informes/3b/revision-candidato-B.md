# Revisión del candidato de la familia B (`modelos/full-B-sinJ4`, M3B-25) antes de la Fase 3 · revisor · 2026-12-04

*Este archivo NO lo lee el modelador C hasta la Fase 3.*

## Veredicto: **BLOQUEO REVISOR candidato-B**, por un solo motivo (la prueba numérica). Todo lo demás está bien

## 1. Lo que está bien

- **Limpieza:**
  - por la cola solo han corrido sobre el modelo `calibrar_registro`, `calibrar_olor`, `salman_umbral`, `numericas` y `sensibilidad`; ningún protocolo de comprobación;
  - las cuentas propias (`informes/3b/familia-B-cuentas/f2/umbral.js`) son de ajuste (3C sin ruido con escalón de 0,7 s, mesetas para la cota J3-3C mirando solo el equilibrio, Salman);
  - Seki y Nagel no se usan (LEEME: «no sale de Seki ni de Nagel»);
  - lo visto por accidente está declarado, incluido el detalle de J4.
  - Nota menor: `tresC()` calcula un recuento de disparos al principio del escalón (`n`) que no se usa ni se imprime. Conviene quitarlo.
- **Recuento:** 6 libres (τm, γ, EL, VT, B2-s y la inactivación lenta sobre el canal entero), firmado por el matemático. δ, que solo pedía J4, no se admite (M3B-25), y `depende_de_J4 = []`. **De acuerdo.**
  - `ajustado_con` lleva J3-3C (como cota). Está fuera del Σz² de admisión, pero cuenta en los pliegues: B ↔ J2/J3-3C.
- **Registro:** «SELLADO y al día»; `no_calibrado = []`; sensibles dT_mV y γ (regla fija); J6 81,8 Hz (z −0,08).
- **Arranque en estacionario:** estado inicial calculado por Newton; deriva 0 en 10 s.
- **Firma del biólogo** (f2): sin vetos. Las condiciones se cumplen: Q4 con sensibilidad a τm 45/60 ms y |z| ≤ 1, y τh con los puntos de recuperación de Wang y O'Dowd en la sensibilidad (familia-B.md §6).
- **Lo que he recalculado:**
  - la ventana de ajuste de la 3C, con su registro sellado y ruido (semillas 9201–9203): J2-V0 −45,25, J2-salto 10,85 y J2-meseta −25,76. Coincide con el guion (z −0,79 en el salto);
  - el reposo antes del escalón, en 5 semillas: −45,1…−46,0 mV, con DE dentro de lo pedido. **Estado fiel.**
- **La traza (la miré):** reposo con ruido en −45 mV y escalón con salto y meseta cerca de la serie J2.

## 2. El bloqueo: la prueba numérica oficial falla

`numericas_full-B-sinJ4_…111155`:
- deriva OK;
- **`paso_mitad.pasa = false`:** con 203–205 disparos, desfase mediano 1,21 ms (el límite es 1) y rms fuera de disparos 0,63 mV (el límite es 0,5).

full-B (con δ) sí pasaba (0,16 mV). Sin δ, la célula dispara mucho más deprisa en esa prueba y el error se acumula.

**Arreglo:** un subpaso menor o un esquema mejor en el término exponencial, y repetir `numericas`. Si el técnico juzga que el límite es demasiado estricto con más de 200 disparos, que lo argumente y cambie la prueba **para todos**, no solo para B.

**Falta también la prueba de coste de full-B-sinJ4** (solo hay la de full-B). Hay que correrla.

## 3. Avisos para el informe (no bloquean)

- τm 88 ms (Q4).
- El umbral se apoya en J3-S, de Salman, «tipo no verificado».
- Célula fásica: riesgo de ráfaga fija en A2-grad (M3B-25). A2gT lo juzgará.
- En la ventana de ajuste ya dispara al empezar el escalón (lo vi en la traza). Es información de R3/R4 que solo he visto yo, no la escribo con cifras.

---

## Segunda ronda, sobre el commit 813f4fd (RK4 y disparo interpolado) · 2026-12-04 11:28

- **Prueba numérica:** `numericas_full-B-sinJ4_…112656` (el sha del modelo, 574e07c1, es el actual) → **pasa**: los dos pasos dan 206 disparos, desfase mediano 0,07 ms y rms 0,07 mV. **El bloqueo numérico queda resuelto.**
- **El registro ya no está al día:** `--comprobar` → «NO: el modelo ha cambiado desde la calibración». Hay que recalibrar (el técnico ya está en ello) e instalar el olor otra vez. Revisaré el registro nuevo.
- **Falta todavía la prueba de coste** de full-B-sinJ4.
- **Contradicción tónico/fásico** (me la pidió el director). La he comprobado yo, sin registro y sin ruido (bloque andamiaje), con escalones de **corriente constante** de 6 s. Disparos en los últimos 2 s:

  | Corriente | Disparos en los últimos 2 s | Equivale a |
  |---|---|---|
  | 30 pA | 16 | ≈ 8 Hz |
  | 60 pA | 333 | ≈ 166 Hz |
  | 120 pA | 538 | — |
  | 200 pA | 666 | — |

  El modelo **dispara en tónico de forma sostenida con corriente constante**. En la prueba numérica, de los disparos, 29 caen en la parte llana del escalón de 30 pA y 158 en la rampa. Así que **no se debe solo al protocolo** (la rampa): también dispara con corriente fija.
  - Eso contradice `familia-B.md` (resumen §3 y §4/P4): «no dispara en tónico con ninguna corriente constante (fásica)».
  - **O el análisis P4 es de otra condición** (con sello y sostén de la 3C), **o es del integrador antiguo**, o es una conclusión estática (θ∞) que la dinámica no cumple.
  - **Arreglo:** B rehace P4 con el modelo actual (813f4fd) y escribe en qué condiciones es fásica, si lo es. La frase del resumen se corrige. Importa porque la etiqueta «fásica» se usa como aviso en A2-grad y para H3.
  - Cuando el registro esté recalibrado, repito la prueba en la condición de la 3C.

**Veredicto (2.ª ronda): sigue el BLOQUEO REVISOR candidato-B**, ahora por el registro desfasado, el coste que falta y la frase de P4. Lo numérico ya está.

---

## Tercera ronda (d647806 y el registro recalibrado) · 2026-12-04 15:43

**OK REVISOR candidato-B** (full-B-sinJ4).
- **Registro:** «SELLADO y al día» con el modelo actual (sha 574e07c1); J6 81,6 Hz, convergido; sensibles dT_mV y γ.
- **Prueba numérica:** pasa (RK4).
- **Coste:** ≈ 0,031 s por célula y segundo simulado, 0,12 MB por célula.
- **Estado de la 3C con el registro nuevo** (lo he comprobado yo, 5 semillas): reposo con ruido en −44,9…−46,0 mV y DE del ruido sin disparos 1,09. **Fiel.**
- **P4 rehecho:** «fásica» se retira. Ahora es **tónica desde ≈ 30 pA en el soma, con una ventana biestable de 30–35 pA** (familia-B.md §3–4 y LEEME). Esto **cuadra con mi prueba** (tónico sostenido con 30–200 pA). El aviso de «ráfaga fija en A2-grad» queda en manos de A2gT, que es quien lo juzga.
- Recuento (6), `depende_de_J4 = []`, limpieza y firmas: sin cambios desde la 1.ª ronda, y bien.

---

## Recuento de B y C con el procedimiento de A (M3B-37, a68eb7c) · revisor · 2026-12-04 23:04

**OK REVISOR recuentos-BC, con una condición escrita** (abajo).

- **Se aplica bien el procedimiento, y con la misma vara que en A:**
  - cada número fijado se lleva a los extremos de su margen;
  - se reajusta solo el número que fija J3-S, dentro de su margen (A: g_Na en su rejilla 150–300; B: VT; C: ΔV_Na);
  - cuenta si queda |Δz| > 1 o un rasgo de ajuste deja de medirse.
  - «J4 no medible» ya contó en A (τ_Na ÷1,4 y τ_n ÷2). Que cuente en C es la misma vara. Está bien: si un número fijado, en el extremo de su margen, destruye un dato de ajuste, son los datos los que lo acotan.
- **Limpio:** `sens_reajuste.js` solo carga `umbral.js` (B), `ajuste.js` (C) y J5. Nada de comprobación.
- **Márgenes:**
  - C, ΔV_Na −5…+5: es el que C declara como «rango de Wang» (familia-C.md, C2 «en el borde del rango de Wang»).
  - B, VT −58 ± 8,5: la mitad de la dispersión de los V½ de Wang. Es la misma lógica que C, «el sodio no puede salirse del rango medido».
  - **No veo nada inflado ni quitado.**
- **La condición (abogado del diablo):**
  - el margen de VT lo eligió el matemático **después** de que existieran los brutos de la Fase 3 (22:48; el recuento es de las 23:03), y él puede leer `comprobacion/`;
  - la regla de aplicar el procedimiento a B y C sí estaba fijada antes (M3B-35.3, 21:41);
  - **pero el margen decide el resultado oficial:** con VT en el rango que usaba B (−71,5…−38,5), B tendría 6 y cumpliría §2.6; con ±8,5, tiene 10.
  - No tengo indicios de que mirara, y el margen tiene una razón física previa. Aun así, **el informe oficial tiene que decir las dos cosas**: «B = 10 con VT acotado al rango de Wang (±8,5); B = 6 si VT puede salir de él» y quién y cuándo fijó el margen. Así el lector, o un juez externo, decide con todo delante.
  - M3B-37 («ningún candidato cumple §2.6», con un anexo con el k de cada uno) me parece correcto **con esa frase**.
