# SELLADO — Nota del matemático para su tarea 0.5 (examen) · 04/12/2026

*Bloque S visto en las pruebas baratas (M3B-02 c). Los modeladores no leen esto hasta la Fase 3. La decisión final se toma en 0.5, antes de que exista ningún modelo, y se escribe en `examen/` y `DECISIONES-3B.md`.*

## Qué rasgos del bloque S he visto (y con qué detalle)
| Rasgo S | Lo visto | Detalle |
|---|---|---|
| F–I de cada célula | **Sí, entero** (reobase, tasas, clases de disparo, por célula) | `pruebas-baratas-cifras.md` §1 |
| F–I frente a R | **Sí, entero** (ρ e IC) | §2 |
| Umbral frente a voltaje previo | **Sí** (pendientes por célula, 5 estimables) | §3 |
| Rebote | **Sí** (nulo en 16/16) | §4 |

El biólogo y el documentalista también los han visto. Los modeladores, no (si se cumple M3B-02).

## Propuestas (mi juicio; se deciden en 0.5)
1. **Los cuatro rasgos S siguen siendo de comprobación para los modeladores** (no los han visto). La contaminación afecta a quien escribe el examen: por eso **las tolerancias y definiciones del bloque S se fijan con reglas generales (regla z, Wilson, pendientes), no con los valores vistos**, y el revisor lo comprueba.
2. **Rebote → «solo informa».** Es nulo en 16/16 con 0,5 s desde −60 pA: no separa modelos con rebote lento (que no lo darían en 0,5 s) de modelos sin rebote. Un rasgo que todos aciertan o fallan por la misma razón no discrimina. El rebote se juzga en el bloque N (Nagel y Wilson 2016, 10 s).
3. **Umbral frente a voltaje previo → «solo informa»**, salvo en las células de disparos grandes y dentro del barrido, y aun así con poca potencia (3 células: A-N5, A-N8, S-N2). Razones: depende de la clase de disparo; mezcla la historia de disparos (J4, de ajuste); 5 kHz. Propuesta: medirlo en el modelo con la misma regla y enseñarlo, sin que decida.
4. **F–I por célula → se queda y decide, pero sin escala de corriente:** el eje x en **empuje pasivo (mV) = R_medida·ΔI** de cada célula, para que la escala desconocida del DAC no cuente; se juzga la **distribución entre células** (fracción que no dispara hasta un empuje dado; reobase en mV de las que sí), como pide MISION §2.3. Con **dos clases de disparo**: la definición de disparo del examen debe fijarse antes (propongo: altura ≥ 2 mV con la forma de `salman_leer.py`, contando las clases por separado; la de prominencia ≥ 20 mV del documentalista deja fuera 5 células que sí tienen acontecimientos).
5. **F–I frente a R → «solo informa»** como rasgo propio: con R y ΔI medidos con la misma escala, «más R, dispara antes» lo da cualquier modelo óhmico (Bio §3); no discrimina H2. Su información ya está dentro de la F–I en mV del punto 4.
6. **Nuevo rasgo que propongo estudiar en 0.5 (sin decidirlo aún): la proporción de células con disparos pequeños frente a grandes** como dato sobre dónde nace el disparo (H2). Riesgo: lo he visto antes de proponerlo; si entra, entra como «solo informa».
7. Ningún rasgo S pasa a ajuste: no hace falta (J1, J3, J4 ya cubren lo pasivo, el umbral y su subida).
