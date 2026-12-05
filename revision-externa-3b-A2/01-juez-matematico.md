# Juez externo matemático — ¿cómo entra full-A2 con «11 números libres»? · 04/12/2026

*Independiente del equipo. No he abierto nada de comprobación (`datos/3b/comprobacion/`, bloques B, S, N, A, R). Siglas: **Σz²** = suma de errores al cuadrado, en unidades del error del dato; **AIC/BIC** = criterios que suman a Σz² una multa por cada número libre (2 por número en AIC; ln n en BIC, con n = número de rasgos de ajuste); **gl** = grados de libertad, es decir, números que el ajuste ha podido mover para acercarse a los datos.*

## Recomendación (en cinco líneas)

1. **La (c), fuera de concurso, pero decidida ahora y a ciegas**, antes de que nadie (Alberto, jueces, equipo) vea un resultado de comprobación de B o C. Si se decide después, la decisión depende de los datos.
2. **Que A2 corra igual** (≈ 66 corridas×semilla; quedan 78 de 330, M3B-34), y que `elegir.js` se ejecute dos veces: la **oficial sin A2** y un **anexo con A2**. Así se ve si meterlo habría cambiado el orden, sin coste de cola extra.
3. **Que se rotule bien:** «**6 números ajustados + 4–5 que dependen de valores sin dato**. Recuento §2.6: 10 seguro y 11 con criterio del matemático, medido en full-A y no en A2». No «11» a secas, ni «≥ 11».
4. **No usar k = 11 en AIC/BIC como si fueran 11 gl:** castiga como sobreajuste lo que en realidad es fragilidad. De todos modos, las cuentas de abajo enseñan que no cambiaría nada.
5. **Apuntar en MISION §10 la contradicción de §2.6 y la desigualdad de criterio entre familias** (hallazgo 1).

## 1. ¿Es correcto el 11? ¿Se contó igual en A, B y C?

**El 11 es honrado, pero no es una cifra firme.**
- **Firmes son 10:** 6 ajustados (Rm, E_fuga, g_Na, g_Kdr, variante de Para, sitio del Na) y 4 que se quedan «sin solución» o mueven más de 1σ: V½, k y τ_n del Kdr y Cm 2,6 (`familia-A-cuentas/sens_reajuste.jsonl`). El propio `parametros.json` (`recuento_si_cuentan`) dice 10.
- **El 11.º, τ_Na, cuenta solo porque J4 «no se puede medir»** con τ_Na ÷1,4. Pero J4 es inestable en ese guion: en la base da z −0,23, frente a −1,88 en el banco, y casi cualquier cambio lo mueve ≈ 1,7 (Cm 0,8: −1,96; V½ −6: −2,12; τ_Na ×1,4: −1,93). Además, `familia-A.md` §4.3 lo llama «interruptor». Contar un número porque un rasgo frágil desaparece es defendible, pero es una opinión, no una medida.

**«≥ 11», como pide el revisor, tampoco se sostiene: el sesgo puede ir en los dos sentidos.**
- **Hacia arriba:** A2 tiene E_fuga al borde de un pliegue.
- **Hacia abajo:** el reajuste de A fue estrecho. `sens_reajuste.sh` deja **fijos g_Na, Rm y el LJP**, solo mueve g_Kdr (rejilla de 10 a 500 nS) y E_fuga, y exige reposo a −45,3 mV. Esa es la regla de full-A, **no la de A2**, que fija E_fuga con el reposo de Salman. Así que «sin solución» puede ser en parte un efecto del tope de la rejilla, o de no reajustar Rm con Cm 2,6. Lo honrado es decir «≈ 10–11, sin medir en A2».

**Comparación entre familias: la regla es la misma, pero no se aplicó igual. Por eso es injusta en el detalle, aunque no en el veredicto.**
- **B reajusta mucho más.** Reajusta VT, δ y el LJP, y VT **no tiene margen**: va de −71,5 a −38,5 mV según el caso (`familia-B.md` §6; `familia-B-cuentas/f2/salida/umbral_reaj_*.json`). Por eso «todo vuelve».
- **En B, varios números pasan |Δz| > 1 con VT fijo y no se reajustaron uno a uno.** Cuenta mía sobre `sensibilidad_2–4.json`, frente a su base: p = 0 (1,96), Δ_Na −12 (1,56), Δ_Na +6 (1,51), y las combinaciones con TipE o TEH1 (2,1–2,4). Que no cuenten es una suposición razonable, pero no está enseñada.
- **El reproche del revisor vale para las tres familias:** la sensibilidad de B se midió en full-B (con δ), no en el candidato full-B-sinJ4. La de C se midió en C1, no en C1 v2.
- **Y no es solo de procedimiento: hay una asimetría de estructura.** B y C resumen el disparo en una «plantilla» o un reinicio, cuyos números se probaron y no importan. A tiene que escribir el potasio que repolariza, y de ese potasio no hay ningún dato en LN. La regla castiga a A por ser explícito. En parte es justo, porque A afirma cosas que nadie ha medido. Pero B también tiene una dependencia escondida: con VT libre, sus versiones equivalentes van de −71 a −38 mV, y **nadie ha mirado si predicen lo mismo en la comprobación**.
- **No creo que esto lleve a B o a C por encima de 8,** ni a A2 por debajo. Pero debe constar.

## 2. ¿Deben «contar» los números fijados con la literatura de los que depende el ajuste?

Hay que separar **tres cosas** que §2.6 mezcla a propósito:

1. **Gl usados en el ajuste (riesgo de sobreajuste).** Son los números que se movieron mirando los datos: en A2, **6**, más quizá la elección entre full-A y A2, que se hizo tras ver J6. Lo que estima AIC es el optimismo de un ajuste, que crece con los gl. Los números 7–11 no se movieron, así que **no aportan optimismo**.
   - La prueba: A2 tiene Σz² de ajuste ≈ 34,8 (J3-S z −2,9; J6 z −4,6; `recuentos-f2-A.md`). Un modelo que sobreajusta no ajusta tan mal. Le falta forma, no le sobra flexibilidad.
2. **Lo que los datos dicen de un número fijado.** Que en un extremo del margen no haya solución significa que los datos estrechan ese margen. En estadística bayesiana eso **sí** tiene coste, pero fraccionario: unas 2·ln(margen previo ÷ margen compatible) unidades de Σz². Por ejemplo, si el dato deja la mitad del margen, el coste es ≈ 1,4, frente a 2 de un número entero.
   - El recuento del matemático («sin solución cuenta», `recuentos-f2-A.md`) apunta bien, pero redondea al alza.
3. **Incertidumbre estructural:** números sin dato de los que depende la **predicción**. Esto no afecta al ajuste, sino a la comprobación, y se trata con **bandas o con robustez** (bloque R), no con k.

**¿La lectura del equipo es correcta?**
- **Con la letra, sí:** «si depende, cuenta como libre» (§2.6), y el propósito declarado va más allá del sobreajuste: «el acierto no puede depender de un solo número» (§0, punto 8).
- **Pero la letra se contradice:**
  - el listón (iii) supone que un número se puede quitar, y los de tipo (ii) no se pueden (la aclaración está en `recuentos-f2.md` y no en MISION);
  - y el «resultado» del que no debe depender un número debería ser **la comprobación**, que no se puede mirar antes de la Fase 3.
- MISION manda apuntar las contradicciones en §10 (cabecera); todavía no está apuntada.
- **Mi lectura:** el tope de 8 funciona bien como **filtro de admisión por fragilidad**. Como multa de AIC no.

## 3. Las opciones

**Cuentas mías** (Σz² de admisión con J6, resello r12; n = 7 rasgos):

| | B (k 6) | C (k 6) | A2 (k 6) | A2 (k 11) |
|---|---|---|---|---|
| AIC = Σz² + 2k | 16,6 | 45,8 | 46,8 | 56,8 |
| BIC = Σz² + k·ln 7 | 16,2 | 45,5 | 46,5 | 56,2 |

**Lectura de la tabla:**
- A2 pierde el desempate contra B y contra C **con cualquier k ≥ 6**. Así que la pelea 6 contra 11 **no cambia ningún desempate**.
- Además, con k ≥ n − 1 la corrección de AIC para muestras pequeñas no existe: con n ≈ 7, **el desempate por AIC/BIC está mal planteado para todos los candidatos**. Lo digo para el informe; no cambia esta decisión.

**Las opciones, una a una:**
- **(a) Entra con 11 y multa.** Gana: se aplica la regla de desempate sin excepciones. Pierde: rompe el tope duro y multa como gl lo que es fragilidad. Y **no es verdad que «no cambie nada»**: C también da 0 Hz en J6, así que es posible que ni A2 ni C pasen la puerta. Si **nadie** la pasa, los dos se ordenarían por Σz² de comprobación, y ahí A2 podría quedar por delante de C. Un modelo de 11 números podría «ganar» a uno de 6 en el orden.
- **(b) Bajar a ≤ 8.** Sin un dato (potasio sostenido y Cm de LN) no se puede: quitar números de la cuenta sin tocar el modelo es cambiar la regla. Un A2′ con otra repolarización tendría muy probablemente la misma dependencia (`familia-A.md` §10). Variante legítima: **volver a contar A2 con el mismo reajuste amplio que B** (los 6 libres dentro de sus márgenes), con el protocolo escrito y firmado antes. Es barato y quitaría la desigualdad del punto 1. Pero lo más probable es que salga 9–11, y abre la puerta a «buscar» el recuento. **Solo la recomiendo si el protocolo se firma antes de calcular.**
- **(c) Fuera de concurso.** Gana: respeta el tope, guarda la información (qué falla con los datos publicados) y evita el escenario «nadie pasa la puerta» de la (a). Pierde: A no puede ganar. Hoy eso no es realista, pero debe constar como decisión tomada a ciegas, no como un hecho.
- **(d) Banda de incertidumbre en la comprobación.** Es la herramienta correcta para la incertidumbre estructural, pero hoy no cabe. Los 5 números en sus extremos con solución costarían ≈ 5–10 variantes × 66 ≈ 330–660 corridas×semilla, frente a 78 libres. Y solo sería justo si se hace también a B (versiones equivalentes con VT de −71 a −38) y a C (g_c). **La propongo para la Fase 4 o la misión 4, para las tres familias**, con pocas semillas y solo el bloque B.

## 4. Lo que pido que conste

- La decisión sobre A2 se toma **antes de abrir ningún resultado de comprobación** (M3B-33 deja correr B y C con los resultados sellados: que sigan sellados para quien decide).
- El anexo de `elegir.js` con A2 se escribe a la vez que el oficial, y lo produce el programa.
- En MISION §10:
  - la contradicción de §2.6 (iii) con los números de tipo (ii);
  - que la sensibilidad se midió sobre modelos anteriores en las tres familias;
  - que el reajuste fue más amplio en B que en A.

*Fuentes: `informes/3b/informe-A2-numeros-libres.md`; `MISION.md` §0, §2.5, §2.6, §10; `informes/3b/recuentos-f2.md`, `-A.md`, `-B.md`, `-C.md`; `informes/3b/familia-A.md` §4.3, §8, §10, §14, §16; `informes/3b/familia-A-cuentas/sens_reajuste.jsonl` y `.sh`; `modelos/full-A2/parametros.json`; `informes/3b/familia-B.md` §6–7 y `familia-B-cuentas/f2/salida/sensibilidad_*.json`, `umbral_reaj_*.json`; `informes/3b/familia-C.md` §M3, §3, §10; `informes/3b/DECISIONES-3B.md` (M3B-05, -06, -18, -19, -20, -23, -29, -33, -34).*
