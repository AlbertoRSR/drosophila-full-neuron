# ¿Por qué el candidato full-A2 entra con 11 números libres si el tope es 8? — matemático, 04/12/2026 (M3B-33)

*Para Alberto y los jueces externos. No lleva cifras de comprobación. «Número libre» es un número del modelo que se elige mirando los datos (MISION §2.6: objetivo 5, tope duro 8). «Ajuste» son los datos con los que se fijan esos números. Σz² es la suma de errores al cuadrado, medidos en unidades del error del dato. AIC y BIC son criterios que penalizan los números libres. Kdr es el potasio retardado, que repolariza el disparo; Cm es la capacidad de la membrana.*

## 1. Lo que se hizo: los 11 números de full-A2

| # | Número | Qué es en la célula | Con qué se fijó (ajuste) | Valor y margen | Cuándo se declaró | Tipo |
|---|---|---|---|---|---|---|
| 1 | Rm | resistencia de la membrana | forma pasiva de la Fig. 3C (J2) | 26 kΩ·cm² | 1c2d4f5 (candidato A) | continuo, ajustado |
| 2 | E_fuga | voltaje de reposo de la fuga | reposo libre de Salman (M3B-23) | −64,6 mV (margen −75…−45) | 8c42f70 (A2) | continuo, ajustado |
| 3 | g_Na | cantidad de sodio | umbral de Salman (J3-S) | 200 nS (rejilla 150–300) | 1c2d4f5 | continuo, ajustado |
| 4 | g_Kdr | cantidad de Kdr | regla física: el mínimo que repolariza | 150 nS | 1c2d4f5 | continuo (regla) |
| 5 | variante del sodio Para | qué versión del canal | regla frente a O'Dowd 1988 | DmNav22 (de 9) | 99d5163, M3B-06 | elección discreta |
| 6 | sitio del sodio | dónde nace el disparo | J3-S y estabilidad del reposo | soma (frente a repartido) | a955a5f (firma) | elección discreta |
| 7–9 | V½, pendiente k y τ_n del Kdr | forma del Kdr | **no se ajustaron**: literatura (Shab, Peng y Wu 2007) | −10 mV, 9 mV, 1–5 ms | cuentan desde M3B-20 | por sensibilidad |
| 10 | Cm | capacidad de la membrana | **no se ajustó**: literatura | 1 µF/cm² (0,8–2,6) | M3B-20 | por sensibilidad |
| 11 | escala de τ del sodio | temperatura | **no se ajustó** | 1 (×/÷ 1,4) | M3B-20 | por sensibilidad |

**Lo importante:** solo **6** números (1–6) se eligieron mirando datos. Los otros **5** (7–11) están en su valor de la literatura, sin tocar. Cuentan como libres por la regla de MISION §2.6: si el resultado depende de un número fijado con su margen, ese número cuenta.

## 2. Por qué cada uno es libre, y su sensibilidad

- **1–4** se ajustan a un dato de ajuste o con una regla declarada antes. **5 y 6** son elecciones tomadas mirando datos. Según §2.6 cuentan todos.
- **7–11:** su sensibilidad está medida en full-A, reajustando los libres con sus reglas (`informes/3b/familia-A-cuentas/sens_reajuste.jsonl`; `familia-A.md` §8). En el extremo de su margen:
  - el Kdr con V½ −14 o k 12, la τ_n ×2 y Cm 2,6 se quedan **sin solución**;
  - con k 5, J2-V0 se mueve 1,9σ;
  - con τ_Na ÷1,4 o τ_n ÷2, la subida del umbral por disparo (J4) **no se puede medir**.
- **Lo demás no cuenta,** porque mueve menos de 1σ: la fracción persistente del sodio, E_Na, Ri, Cm 0,8 y τ_Na ×1,4.
- **No se midió de nuevo en A2:** A2 solo cambia el dato que fija E_fuga, y se le aplicó el recuento de full-A (`informes/3b/recuentos-f2-A.md`; en `modelos/full-A2/parametros.json` el campo `firma_matematico` está vacío). Repetirlo en A2 costaría cuentas ligeras, sin cola.

## 3. Encaje con MISION §2.6

- **El listón de BIC** (cada número del 6.º al 8.º tiene que bajar la Σz² de ajuste en más de 2,5) **solo se aplicó al 6.º**, el sitio del sodio. Lo cumple de sobra: la alternativa no puede reposar donde dicen los datos.
- Los números 7–11 no se pueden «quitar»: el modelo necesita algún valor para ellos. Por eso no pasan el test de quitar. Esa forma de leer el listón es **mía** (`informes/3b/recuentos-f2.md`); no está escrita en MISION.
- **Con honradez: A2 pasa el tope duro de 8. MISION §2.6 no lo admite tal cual.** Lo que se decidió fue dejarlo entrar marcado **«calibración, no validación»**: es un modelo que reproduce lo que se ajustó, pero cuya validez depende de números que los datos no fijan. Lo decidió el director con mi recuento (M3B-20 para full-A; M3B-29 eligió A2 por su Σz² de ajuste, 35,0 frente a ≈ 40; `informes/3b/recuentos-f2-A.md`). Es una excepción a la letra de §2.6, y así debe constar en MISION §10.

## 4. Por qué no se bajó a 8

- **Quitar 3 números de la cuenta no es posible tocando el modelo:** los 5 que sobran ya están en su valor de la literatura y no se ajustaron. Lo que los hace contar es que el modelo **depende** de ellos, sobre todo de la forma del Kdr, del que no hay ninguna medida en LN. Volver a contarlos «fuera» cambiaría la regla, no el modelo: la Σz² de ajuste **no cambia nada (0)**, porque no hay nada que reajustar.
- **Los «3 menos necesarios»** serían τ_Na, Cm y la τ_n del Kdr. Sus problemas solo aparecen en los extremos de su margen. Pero sacarlos de la cuenta sin un dato es exactamente lo que la regla prohíbe.
- **Bajar a 8 de verdad pide uno de estos dos caminos:**
  - **un dato:** el potasio sostenido medido en LN del lóbulo y la Cm de la Full (`datos-que-faltan`). Con él, 7–10 dejan de contar;
  - **otra pieza de repolarización** cuyo ajuste no dependa de su forma. El modelador A razona que cualquier alternativa sin dato tendría la misma dependencia (`familia-A.md` §10).
- **Coste de comprobar un A2′:** exploración en cuentas ligeras (0 corridas de cola) y, para el candidato, unas 8 corridas×semilla de montaje (registro 3, olor 2, J4 1, numéricas 2), más su revisión. **Riesgo:** quedarse igual. El modelador A lo cree probable.

## 5. Mi opinión

A2 no es un mal modelo, sino un modelo **sin datos suficientes**:

- tiene 6 números elegidos, una cifra razonable;
- pero su disparo depende de un potasio y de una Cm que nadie ha medido en la Full;
- además, no responde al olor como la Full: se bloquea, por el sodio de ovocito.

Contarlo como un candidato más en igualdad sería tratar como validado algo que no lo es. Descartarlo sin juzgarlo perdería información útil: dónde falla un modelo de canales con los datos publicados.

### Opinión del revisor

*Revisor, 04/12/2026. He comprobado las cifras y las citas de este informe contra `parametros.json`, `familia-A.md`, los recuentos, DECISIONES y los commits. No lleva nada de comprobación.*

1. **El recuento es honrado:** 6 números elegidos mirando datos y 5 que cuentan por la regla de §2.6 («si el resultado depende de un número fijado, cuenta»). **No se ha inflado ni escondido nada.**
2. **§2.6 no se cumple:** el tope duro es 8, y el listón de BIC del 6.º al 8.º solo se aplicó a uno. Que los números 7–11 «no se puedan quitar» es una lectura del matemático, no de MISION. Es una excepción a la letra, y así debe decirse.
3. **Abogado del diablo:**
    - la sensibilidad de los números 7–11 **se midió en full-A, no en A2**. A2 tiene E_fuga al borde de un pliegue (con −64,4 mV ya es inestable), así que su recuento podría ser **mayor** que 11, no menor. Medirlo cuesta cuentas ligeras, y debería hacerse o escribirse como «≥ 11»;
    - la (a) solo castiga en el desempate por AIC/BIC: en la puerta y en la comparación por bloques, A2 competiría como uno más.
4. **Defiendo la (c):** respeta la letra de §2.6, guarda la información (qué falla con los datos publicados) y no cambia nada real, porque A2 ya está lejos de J6 (10 Hz, z −4,5).
5. **Aviso:** sea cual sea la opción, A2 **no puede correr todavía.** Su registro de la 3C se queda sin ruido y su `ajustado_con` no es una lista (BLOQUEO REVISOR candidato-A, 3.ª ronda).

*Nota del director (04/12, 21:00), al punto 5: desde que el revisor lo escribió, las dos cosas tienen arreglo. `ajustado_con` ya es una lista (commit 63975a9). El ruido de la 3C se arregló en el examen r12 (OK REVISOR examen-3b-r12, 597167a); falta volver a sellar el registro de A2, cosa que el técnico está haciendo y que solo usa datos de ajuste. Lo que queda en pie es la decisión de este informe.*

## 6. Opciones para Alberto

| Opción | Qué supone | Coste | Riesgo |
|---|---|---|---|
| **(a)** Entra con 11 y penalización | Se juzga igual. En el desempate por AIC lleva +6 frente a un modelo de 8 (2 por número); en BIC, ≈ +6,2 (k·ln n, con n ≈ 8 rasgos de ajuste) | ≈ 66 corridas×semilla en la Fase 3 (ya previstas) | Contradice la letra del tope duro de §2.6. La marca «calibración» tiene que ir junto a todo resultado |
| **(b)** Se corrige a ≤ 8 | Solo con un dato (potasio sostenido y Cm de LN) o con otra pieza de repolarización (A2′, con plan, firma del biólogo y control) | Si no hay dato, no es posible. A2′: unas 8 corridas×semilla de montaje + revisión, y después las ≈ 66 del torneo | Probable que A2′ tenga la misma dependencia. Seguiría limpio frente a la comprobación (solo usa ajuste) |
| **(c)** A2 corre en la Fase 3 **fuera de concurso** | Se juzga e informa igual (calibración), pero no puede ganar ni desempatar. full-A queda como variante descrita | Las mismas ≈ 66 corridas, o 0 si no se corre | Ninguno para el torneo. Se pierde la posibilidad de que A gane, que hoy no es real |

**Recomendación del equipo: la (c).** Firmada por el director el 04/12/2026, con el matemático y el revisor de acuerdo. Respeta el tope duro de MISION §2.6 sin cambiar la regla, guarda la información (qué falla con los datos publicados) y no da ventaja ni castigo artificial. Si se elige la (a), que conste en MISION §10 como excepción, con la penalización de AIC/BIC de arriba.

*Fuentes: `modelos/full-A2/parametros.json`, `informes/3b/familia-A.md` §8, §10, §14 y §16, `informes/3b/recuentos-f2.md`, `informes/3b/recuentos-f2-A.md`, `informes/3b/DECISIONES-3B.md` (M3B-06, -20, -23, -29).*
