# Revisión de la Fase 1 (listón) «con otra pregunta» · revisor · 2026-12-04

*Sin cifras de comprobación: están en `datos/3b/comprobacion/f1/revision-f1-cifras.md` (sellado). He mirado las trazas, los resultados en bruto y los JSON, no solo la tabla.*

Siglas: A1 = cada Full calla en reposo en la red; A2g/A2gT = la respuesta crece con el olor (pendiente y tamaño); A3n = Full aislada en la meseta con ruido; R9 = responde al escalón de la 3C; DE = desviación típica del voltaje.

## Veredicto: **BLOQUEO REVISOR fase 1**

**La parte central sí funciona:**
- el examen distingue;
- la v3 falla R9 y A2-grad, como pedía MISION §3, y en las dos trazas se ve lo que dice la tabla.

Pero hay **tres defectos de protocolo o de calibración** que hacen que A1 y A3n no midan lo que dicen. Afectarían a todos los candidatos de la Fase 3, así que se arreglan ahora.

## Figuras que miré (las 20: `datos/3b/comprobacion/f1/{full-v3,ln-generica}/*.svg`, pasadas a imagen)

- **B_3C** (los dos):
  - **v3:** las ráfagas antes del escalón y la meseta callada se ven, y concuerdan con R1, R7 y R9 en FALLA.
  - **ln-generica:** dispara regular antes y durante, y no sigue el escalón (corrida no fiel, ver abajo).
- **A_red_tasas y A_gradacion** (los dos):
  - **v3:** gradación casi plana (ráfaga casi fija), que concuerda con que falle A2-grad;
  - **pico de arranque en t ≈ 0** (defecto 1).
- **A3n** (los dos): ninguno de los dos es fiel (defecto 2).
- S_FI, S_barridos, N_*, R_variantes: no he visto nada que contradiga la tabla. No las he analizado en detalle porque los defectos 1–3 obligan a repetir A y R.

**Recálculo:** he contado yo los disparos en el resultado en bruto de B (semilla 1001) y R9 sale **idéntico** al del juicio en los dos modelos.

**Datos de las corridas (los JSON):** servercasa, semillas `_elegir_` 1001–1005, FASE=1, el modelo correcto en la huella. Las A-red y R anteriores al arreglo del olor (M3B-09) no se usan.

## Los tres defectos (cada uno con su arreglo)

1. **A1 (y R-A1) cuentan el arranque de la simulación.**
   - `protocolos.redTramos` empieza el tramo «reposo» en t = 0, sin asentar.
   - En la v3, **todos** los disparos del reposo caen en los primeros ≈ 300 ms (el transitorio de arranque). Después, la Full calla.
   - Así, A1 FALLA por un artefacto, y le pasaría a cualquier candidato cuya red tarde en asentar.
   - **Arreglo:** un tramo «asentar» de duración fija, el mismo para todos y que no se mide, antes del X4. Lo decide el matemático sin mirar candidatos, por ejemplo con la constante de tiempo más lenta del motor. Después hay que repetir A-red y R de los dos controles.
2. **A3n: el ruido de la v3 se queda en el lado silencioso de un salto.**
   - La búsqueda de s encuentra un salto: un poco más de ruido y la célula pasa de no disparar a disparar mucho.
   - La regla «el más cercano» descarta el lado NaN y elige el silencioso, con una DE **muy por debajo** del dato.
   - La corrida no es fiel (`rasgos.js` lo avisa) y A3n FALLA por construcción del mando, no por la célula.
   - **Arreglo:** si el objetivo queda dentro de un salto, se toma el **primer s que alcanza o supera** la DE del dato (el lado de arriba, el ruido real) y se juzga. Si eso produce disparo continuo, A3n lo dirá, y es un rasgo del modelo. Hay que escribirlo en REPARTO §4.
3. **La fidelidad de A3n no mira el voltaje medio.**
   - La LN genérica se queda clavada muy por encima del objetivo (bloqueo por despolarización) y **no salta ningún aviso**, porque la fidelidad de A3n solo comprueba la DE.
   - **Arreglo:** `rasgos.js` avisa también si el voltaje medio de A3n se aleja más de ±1 mV del objetivo (reposo + 14,5 mV), como ya hace B con −45,3 mV.
   - Si el Ibias no puede llevarlo ahí (como en la LN genérica), la corrida es **no fiel** y el revisor decide, como en B.

## Decisiones mías sobre las corridas que no son fieles (REPARTO §5)

- **ln-generica, bloque B:** no es fiel (el voltaje antes del escalón está muy por debajo de −45,3 mV porque el Ibias no converge). Sus veredictos de B (incluido R9) **solo informan** en el listón. R1 FALLA se mantiene: dispara a cualquier voltaje.
- **v3, bloque B:** fiel en voltaje; la DE alta es suya (ráfagas). Vale.
- **v3 y ln-generica, A3n:** no son fieles. No cuentan hasta los arreglos 2 y 3.

## Otros puntos que pidió el director

- **`puerta.js` en el espejo (6c009d6):** solo deja de comprobar los .md y .py del examen congelado en el espejo, que allí no se copian ni los carga ninguna corrida. **OK.**
- **Presupuesto:** `node banco/presupuesto.js` → la Fase 1 lleva el tope gastado entero (67). Las corridas que la puerta rechazó sin simular no cuentan (M3B-08). **Repetir A-red y R** tras los arreglos 1–3 pide subir el tope de la Fase 1. Lo decide el director; son las mismas que en M3B-09.
- **La tabla sellada y el resumen sin cifras del matemático** (`comprobacion/f1/liston.md`, `informes/3b/liston-f1.md`) todavía no existen. Los reviso cuando estén.

## Qué levanta el bloqueo

1. Los arreglos 1–3 en el examen: un descongelado con su razón escrita y un juguete para cada uno, como mínimo un arranque con transitorio que no debe contar en A1.
2. Repetir A-red, R y A3n de los dos controles.
3. Mirar otra vez las trazas.

---

# Segunda ronda: listón v2 (examen r4; rasgos de las 05:36) · revisor · 2026-12-04 06:39

## Veredicto: **OK REVISOR fase 1** (el examen distingue). Con una condición para A3n antes de la Fase 3 (§3)

## 1. Lo que he mirado y recalculado

- **Figuras nuevas** (`datos/3b/comprobacion/f1/*/`, pasadas a imagen):
  - **A_red_tasas de la v3:** el arranque queda dentro de «asentar» y el reposo, después, está callado.
  - **B_3C:** igual que en la v1.
  - **A_gradacion de la v3:** sigue casi plana (no hay respuesta graduada).
  - **A3n:** ver §2.
- **Recálculo desde el bruto:** disparos de la v3 en la ventana de reposo de la red (2–4 s), en las 4 Full y las 5 semillas → **0 en todos los casos**. El arranque cae entero en «asentar». Coincide con la tabla sellada (A1 5/5 en cada Full).
- **JSON:** servercasa, semillas 1001–1005 `_elegir_`, modelo correcto en la huella.
- **El examen distingue,** como pide MISION §3:
  - la v3 falla R9 y A2-grad (pendiente y tamaño) y la puerta de B y A;
  - la LN genérica falla B (R1, R4 y R5) y A1;
  - ninguno pasa la puerta;
  - en la comparación emparejada (`--liston`) decide B.

  En las trazas se ve lo que dice la tabla.
- **`informes/3b/liston-f1.md`:** no lleva cifras de comprobación, solo veredictos de los controles y hechos sobre los modelos. Correcto. **`comprobacion/f1/liston.md`:** la tabla rasgo a rasgo cuadra con los juicios de las 05:37.

## 2. A3n: el problema abierto (lo pide el director)

Lo he recalculado yo, semilla a semilla, desde el bruto (DE y voltaje medio con la máscara de ±60 ms, en 1–11 s):

- **v3:**
  - el voltaje medio está bien (≈ −50,0 frente a −50,5);
  - en 4 de 5 semillas la DE con máscara sale alrededor de 1,95, y en la que no tiene ráfaga, ≈ 0,19.
  - **La DE «buena» no viene del ruido: viene de las colas de las ráfagas,** que duran cientos de ms y que la máscara de ±60 ms no tapa. El ruido de verdad por debajo del umbral está unas 7 veces por debajo del dato.
  - Así que la fidelidad **pasa en falso** en esas semillas, y A3n de la v3 no mide lo que dice.
- **LN genérica:**
  - con Ibias 332 pA está en bloqueo por despolarización;
  - el modelo «declara» miles de disparos;
  - la máscara lo tapa todo, así que el voltaje medio sale NaN y **la fidelidad no avisa**;
  - el cálculo pasivo (14,5 mV / R libre) daría ≈ 31 pA: el Ibias «más cercano» se fue un factor 10 porque la secante perdió el hilo con los NaN.

**Mi propuesta (arreglar; no pasarlo a «solo informa»).** A3n es un rasgo que decide y le afectará a cualquier candidato cerca del umbral:
1. Calibrar el ruido **con la ventana del examen (1–11 s) y la media de ≥ 3 semillas** (la propuesta del matemático, que firmo).
2. **La máscara tiene que tapar ráfagas enteras,** no solo ±60 ms por disparo. Por ejemplo, desde 60 ms antes del primer disparo de un grupo hasta que el voltaje vuelve a ±1 DE de la mediana previa. Tiene que ser la misma en la calibración y en la fidelidad. Si no, la DE mide las ráfagas.
3. **Si el voltaje medio sale NaN** (todo tapado), la fidelidad lo marca **NO fiel**. Y si la secante del Ibias no converge, se arranca desde el Ibias pasivo (depolarización / R libre) y no desde un punto perdido.
4. Si tras 1–3 una corrida de A3n sigue sin ser fiel, A3n de ese modelo queda **SIN DECIDIR (z = 2,5)**, por coherencia con «no calibrado», no «solo informa».

Para el listón: **A3n de los dos controles no cuenta** (no fiel). No cambia la conclusión, porque los dos ya caen por otros rasgos.

## 3. Condición

Los arreglos 1–3 de §2 tienen que estar en el examen (descongelado escrito, con juguete) y los A3n de los controles repetidos (son baratos, sin red) **antes de calibrar el registro de ningún candidato**. No hace falta repetir el resto del listón.

---

# Tercera ronda: A3n de los controles con el examen r6 (rasgos de las 10:15) · revisor · 2026-12-04 11:16

## Veredicto: **OK REVISOR A3n.** Mi condición de M3B-12 queda cerrada. Aparte, señalo un hueco en la definición de A3n (§2)

## 1. Lo que pedí, comprobado en las trazas y en el bruto

He mirado `f1/{full-v3,ln-generica}/A3n.svg` y he contado los disparos en los resultados en bruto de las 5 semillas.

- **v3:**
  - el voltaje medio está bien;
  - la máscara de ráfagas y la DE por trozos funcionan;
  - 1 de 5 semillas queda marcada «no fiel» (DE del ruido baja), y por eso A3n queda **SIN DECIDIR, no CUMPLE** («nunca mejor»). Es correcto.
- **LN genérica:**
  - dispara sola, su Ibias_A3n queda en 0 y el voltaje medio está unos 15 mV por debajo del objetivo;
  - **la fidelidad lo detecta ahora en las 5 semillas** (antes salía NaN sin aviso), y A3n queda SIN DECIDIR. Es correcto.
- La calibración con 3 semillas, la ventana del examen, la máscara de ráfagas, «voltaje no medible → NO fiel» y «no fiel → sin decidir» funcionan sobre modelos de verdad, no solo en los juguetes.

## 2. Hueco nuevo (no es de M3B-12): A3n no distingue «sueltos ocasionales» de un reloj

MISION §2.3 pide para A3-n «**disparos sueltos ocasionales** sin agotarse». La regla del examen (`tolerancias.json`, A3n) es «≥ 1 disparo en los últimos 4 s y ≤ 10 Hz de media». En el bruto de las 5 semillas:

- **v3:** unos 22 sucesos **regulares** en la meseta, de ≈ 2 disparos cada uno (dobletes). En la traza son ráfagas rítmicas. **Pasaría** la regla.
- **LN genérica:** disparo **tónico de reloj** (CV de los ISI ≈ 0,09). **También pasaría.**

**Ninguno de los dos hace «disparos sueltos ocasionales».** La regla actual solo pone un techo a la tasa; no mide «sueltos» ni «ocasionales». Hoy no cambia nada (los dos quedan sin decidir por fidelidad), pero en la Fase 3 un candidato con un oscilador de 2–5 Hz cumpliría A3n.

**Propuesta para el matemático, que tiene que decidirse antes de calibrar candidatos y sin mirar el bloque B:**
- añadir a A3n una condición de **irregularidad** de los sucesos (agrupando los ISI < 20–50 ms como un suceso), por ejemplo CV de los intervalos entre sucesos ≥ 0,5, que es lo que da un disparo movido por el ruido;
- y una de **sueltos** (como mucho k disparos por suceso).

Los umbrales salen de la teoría (un proceso guiado por el ruido) o se dejan con margen ancho. **No** se pueden fijar mirando los disparos de la 3C (R5 y R7 son de comprobación).

Si no se quiere cambiar el examen, al menos que REPARTO §9 diga que A3n solo controla el techo de la tasa y la falta de agotamiento.
