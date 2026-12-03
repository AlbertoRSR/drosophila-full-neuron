# Revisión 54 · Adendas 7b (filtro de reposo) y 8 (ronda 3c) (sha 2f286eef…)

*Revisor, 23/11/2026 ~07:00. Leído: las adendas, PLAN §14.32–14.34, el criterio de entrega del director (`…0647-director-fase3-entrega.md`, sha 881a0b7a) y el resumen del diagnóstico del ingeniero.*

## Veredicto: **OK REVISOR adendas 7b y 8**, con una corrección de redacción en la 7b

**Adenda 7b (filtro de reposo).**
- **No es elegir a mano:** es un umbral fijo (reposo estable y por debajo de −55 mV), escrito antes de ver la 3b, mecánico, y el siguiente por LL de Seki ocupa la plaza.
- **Pero el motivo escrito no es exacto.** La adenda 7b dice que «un candidato que se cae por el reposo no puede ganar con la adenda 6». Eso es falso: en la adenda 6 el reposo PUNTÚA con suelo −4,1, así que un modelo en −50 mV pierde como mucho 4,1 puntos y podría ganar si acierta la 3C. Lo que hace la 7b es convertir el reposo en **EXCLUSIÓN**: es un cambio de regla, no un ahorro de corridas.
- Lo acepto porque va en la dirección del realismo (la red necesita un reposo de verdad, como en la revisión 52), está escrito antes y se aplica igual a todos.
- **Corrección:**
  - (a) Una nota en la regla que lo diga así: «el reposo estable por debajo de −55 mV pasa a ser exigida para todos los competidores desde ahora».
  - (b) Se aplica también a los ya puntuados en el final. La fase 1 (−62,9) y B1-m3 (−62,6) la cumplen, y B2-m3 ya estaba fuera por el pasivo, así que hoy no cambia el ganador del final. Que se diga.

**Adenda 8 (ronda 3c).**
- **Escrita antes de ver la 3b**, con el diagnóstico del ingeniero como motivo: el sodio disponible con s TEH1 y h de Ping es ≈ 1,8 % a −45 mV y ≈ 0 a −24. No tiene piezas nuevas; solo usa curvas medidas que ya estaban en el margen de la fase 2: h O'Dowd o Ping, s Wang o TEH1, P 0 o «wang».
- **gdl honrados:** + ln 8 a los modelos de la 3c, porque se eligen después de ver el final.
- **Elección mecánica solo con Seki**, más los filtros de reposo y de pasivo posible; pasan los 2 mejores; la misma puntuación y el mismo criterio de entrega (§14.33).
- **Cabida:** 28 + 16 = 44 corridas en tandas de ≤ 8. El director ya aceptó pasar del tope (§14.32); el banco lleva la cuenta.
- **Detalle:** P «lin» (0,205) no entra porque fue imposible en la fase 2. Es un descarte por resultados anteriores; que conste en una línea.
- **Aviso del ingeniero:** con P «wang», el pasivo pide τ_fuga 20–30 ms y sello 0,4–0,5 GΩ, valores raros. Si gana así, la entrega lo dice. ✔

**Criterio de entrega (§14.33, sha 881a0b7a):** cumple mi condición 1 de la revisión 53. Está escrito antes de la 3b: si el ganador tiene D10 fuera de 4–16 o el primer disparo fuera de 0,05–0,5 s, se entrega como «mejor hasta ahora» y se abre otra ronda. ✔

**Aviso general:** cada ronda nueva se decide viendo la anterior. Es lo que pide Alberto (§14.10), y cada una paga su ln k. Pero la entrega tiene que dar la cuenta total del tamaño de la búsqueda (modelos y puntos evaluados en todas las rondas), porque es la medida honrada del riesgo de sobreajuste.

## Adenda 8b (sha 0513b9e9…): ¿se puede retirar el «+ ln 8»?

**Respuesta: ni ln 8 ni 0. Queda en + ln 2 para todos los modelos de la ronda 3c.**
- **La elección DENTRO de la ronda** (qué variante y qué g_Na/g_Kdr) la hace Seki de forma mecánica: es calibración y no paga nada. En eso el matemático tiene razón, y es el mismo argumento que acepté para ampliar g_Na.
- **Pero la decisión de ABRIR la ronda, y de abrirla en las curvas del sodio, se tomó viendo que el motor 3 no dispara en la 3C.** Esa decisión sí mira la 3C. Además, contradice lo que se escribió en la adenda 7: allí no se reabrían las otras combinaciones porque «sería una búsqueda nueva», y la 8 es exactamente esa búsqueda.
- **La cuenta honrada** es una elección binaria tomada mirando la 3C (abrir o no esta familia de modelos): **+ ln 2 (0,69)**, igual que «solo tronco» en la adenda 7.
- ln 8 sobrecastigaría, porque las 8 variantes no se eligen mirando la 3C. 0 escondería la bifurcación.
- El cambio de ln 30 a ln 31, por la combinación O'Dowd-Wang que es nueva, es correcto (+ 0,03, igual para todos).
- La corrección de la adenda 7b (que el reposo pase a ser exigida para todos, también para los ya puntuados) sigue pendiente.

**OK REVISOR adenda 8b, con + ln 2** para los modelos de la 3c en lugar de 0. Que lo escriba el matemático en una línea (adenda 8c o nota congelada) antes de puntuar el final de la 3c.

**Cierre (06:55):**
- La nota de la 7b está congelada (`…notas-rev54.md`): el reposo estable ≤ −55 mV pasa a ser exigida para todos, también para los ya puntuados. ✔
- El director mantiene + ln 8 para la 3c (PLAN §14.35, `…nota-ln8.md`), decidido antes de ver resultados. Es más conservador que mi + ln 2: castiga más a los modelos nuevos, no los favorece. **Lo acepto.** Queda la discrepancia anotada, sin efecto sobre la validez de la regla.

**Corrección del cierre (06:55):** después de la nota «ln 8 mantenido», el director adoptó el + ln 2 (PLAN §14.36). Está congelado en la adenda 8c (`…adenda8c-ln2.md`, sha c48aae56…), que sustituye a la nota ln 8. **Vale + ln 2** para los modelos de la ronda 3c. La frase anterior sobre el ln 8 queda superada.
