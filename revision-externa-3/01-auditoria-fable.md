# Tercera auditoría externa del Equipo Full · misión 3 (Full v3) · 04/12/2026

*Auditor externo (Claude Fable). Solo lectura: no he tocado ningún archivo del equipo, no he lanzado simulaciones y no he hecho commits. He rehecho los números que deciden con dos guiones propios, que no usan ningún programa del equipo: `revision-externa-3/01-recalculo.js` (16 s) y `revision-externa-3/01-recalculo-b.js` (< 1 s). Rutas relativas a `~/jarvis-hud/fly/fusion/ln/equipo/`. Lo que es opinión va marcado como «mi juicio».*

**Siglas y nombres**
- **Full**: la neurona local lLN2F_b del lóbulo antenal (la primera estación del olfato de la mosca). Hay 4 en la red: 7178, 58146, 110077 y 115447 (la que recibe menos entrada).
- **Final / alternativa**: los dos candidatos de la Fase 3. Final = `f2r_0_g45` («g45»: 45 nS/pF de canales de sodio). Alternativa = `f2k_g45_k16` (lo mismo más un potasio lento, KCNQ).
- **3C**: Fig. 3C de Barth-Maron 2023, el único registro real de una Full con un escalón de corriente (8 disparos). **B-fiel**: repetir la 3C con la célula llevada antes a −45,3 mV, como se registró. **R1–R8**: los ocho rasgos de la 3C que se puntúan.
- **Salman**: registros en bruto de 7 Full de otro laboratorio. **F–I**: disparos frente a corriente inyectada.
- **A / B / C / D**: los cuatro bloques de exigencias (A = en la red; B = B-fiel; C = Salman; D = distancia global a la 3C). **A1** callada en reposo; **A2-r** cada Full responde al olor; **A2-m** pico medio (real 83,5 Hz); **A2-g** respuesta graduada.
- **Semilla**: una repetición con otro azar. **z**: cuántos errores separan modelo y dato (|z| ≤ 2 cumple; > 3 falla). **Exceso**: lo que |z| pasa de 2. **IC**: intervalo de confianza del 95 %.
- **g_Na**: cantidad de canales de sodio. **TTX**: sodio bloqueado. **⚪**: supuesto o calibrado.
- **ORN / PN / LN**: receptores del olor / neuronas de proyección / neuronas locales.

---

## 1. Resumen en 10 líneas

1. **Las cuentas del equipo son correctas.** He rehecho la elección, el bloque A célula a célula, B-fiel y C desde los archivos en bruto, con código mío, y sale lo mismo: A +0,90 [−0,12 a 1,80]; B +26,69 [22,8 a 28,5]; C −7,90 [−8,25 a −7,67].
2. **Las reglas se fijaron antes de ver las semillas y se respetaron**: el código que juzga se congeló a las 15:39 del 03/12 y las semillas nuevas se lanzaron a las 17:10; nada se tocó después.
3. **El equipo ha sido honrado en lo esencial**: dice «el que menos falla», «ráfaga casi fija, no graduada», «más calibración que biología» y que C iba al revés.
4. **Hallazgo grave 1 (nuevo): en B-fiel el modelo no responde al escalón.** Ya dispara solo antes (5,5–5,8 Hz) y durante el escalón dispara igual o menos (4,5–5,1 Hz). Los «cumple» de R3 y R7 y el «casi» de R4 son actividad espontánea, no parecido con la 3C. La entrega no lo dice.
5. **Hallazgo grave 2: el acierto en la red (pico de 74 Hz) está afinado a un punto.** Con g_Na 30 cada Full da 1–2 disparos; con 45, 7; con 60, 24–49. La prueba de robustez de ± 10 % que el propio equipo anunció no se corrió, y el informe PDF no lo cuenta. Sobre eso descansa la recomendación de llevarla a la red real.
6. **El final dispara solo a −45,3 mV también sin ruido** (31–72 disparos en 20 s). La entrega dice «con el ruido real dispara»: se queda corta.
7. **La Full sigue siendo un interruptor** (hallazgo S3 de la revisión 2, abierto): 62 de 80 respuestas son exactamente 7 disparos, todas acaban antes de 0,11 s (una, a 0,22 s) y ninguna tiene un disparo después de 0,3 s.
8. De la revisión 2 se ha corregido de verdad casi todo lo de método (estadística emparejada, huellas, cola, prueba fiel, etiquetas). Siguen abiertos: el interruptor, las revisiones en minutos y la prisa al cerrar.
9. **Mi juicio sobre la entrega:** válida como «estado del trabajo» y como demostración de método; **no la llevaría todavía a la red real**.
10. **Mi juicio sobre cómo seguir:** ni (1) ni (2) tal cual. La analogía de Van der Waals sirve, pero el «gas ideal» de una neurona no es el modelo de canales actual, sino un modelo mínimo de pocas variables. Propongo una tercera vía: primero ese modelo mínimo ajustado a todos los datos, después la biofísica que lo explique (§9).

---

## 2. Qué he rehecho y qué sale

Todo desde `banco/resultados/*_comprobar_*.json` (semillas 101–120) y `banco/salman_7full.json`. Mi bootstrap usa otro generador de azar y otra semilla que el del equipo.

| Número | Equipo (`entrega/full-v3/tabla.md`) | Mío | |
|---|---|---|---|
| Elección, bloque A (alternativa − final) | 0,90 [−0,10 a 1,80] | 0,90 [−0,12 a 1,80] | igual |
| Elección, bloque B | 26,69 [22,88 a 28,37] | 26,69 [22,76 a 28,49] | igual |
| Bloque C | −7,90 [−8,24 a −7,67] | −7,90 [−8,25 a −7,67] | igual |
| A2-m final / alternativa | 74,3 Hz (z −0,96) / 93,8 (z 1,07) | 74,3 (−0,96) / 93,8 (1,07) | igual |
| A2-g final / alternativa | 0,96 / 1,32 (z 2,90) | 0,96 / 1,32 (2,90) | igual |
| A1 y A2-r, cada célula | 20/20 en las 4 | 20/20 en las 4 (también con umbral de 40 Hz) | igual |
| B-fiel, exceso del final, 4 condiciones | 48,2 / 45,1 / 55,4 / 52,8 | 48,23 / 45,11 / 55,38 / 52,79 | igual |
| B-fiel, los 64 valores de z (R1–R8 × 4 × 2) | tabla | iguales al segundo decimal (R3 difiere en 0,02) | igual |
| C: R del final | 80,4 MΩ | 80,6 MΩ (medida mía sobre la traza) | igual |
| C: F–I del final / alternativa | 77,0 / 41,6 (detector) | detector: igual; contando los disparos del simulador: **54–57 / 47–52** | ver I4 |

**La elección es robusta** a las variantes que he probado: sin R8, 16,2 [12,3 a 17,9]; con |z| recortado a 10, 15,9 [12,9 a 17,4]; sin R4 ni R5, 13,8 [10,6 a 14,6]; quitando R8, R4 y R5 a la vez, 3,3 [0,13 a 4,0]. Además el bloque A apunta en la misma dirección (P = 0,96). Las dos corridas usan el mismo código (huellas idénticas salvo el candidato), la misma máquina (PC, win32) y los candidatos solo difieren en el KCNQ. **Gana el final, sin duda. Otra cosa es cuánto vale ese «ganar» (G1).**

Cómo se reparte la diferencia de 26,7 en B: R8 (meseta) 10,5 · R4 (número de disparos) 7,9 · R5 5,0 · R2 1,7 · R6 1,6 · R1, R3 y R7, 0.

---

## 3. Hallazgos graves

### G1 · En la 3C fiel el modelo no responde al escalón: lo que se puntúa como «disparos del escalón» es actividad espontánea — GRAVE (para lo que se entiende, no para la elección)

Cada archivo de B-fiel guarda los disparos de los 20 s de espera a −45,3 mV. Los he contado (`01-recalculo.js`, bloque B):

| | Antes del escalón (20 s de espera) | Durante el escalón de 100 / 125 pA | Semillas con más disparos en los 3 s de antes que en el escalón |
|---|---|---|---|
| Final (corriente) | 5,82 Hz | 4,87 / 4,45 Hz | 12 y 15 de 20 |
| Final (sello) | 5,56 Hz | 5,07 / 4,92 Hz | 12 y 13 de 20 |
| Alternativa (corriente) | 17,2 Hz | 15,7 / 14,4 Hz | 15 y 17 de 20 |
| Alternativa (sello) | 15,5 Hz | 15,0 / 14,3 Hz | 13 y 15 de 20 |

Con 50 pA (informativo, 3 semillas) pasa lo mismo: 5,2–6,2 Hz antes y 5,7–7,3 Hz durante. Es decir, **la tasa del modelo no sube con la corriente; baja** (50 pA ≈ 6,4 Hz; 100 ≈ 5,0; 125 ≈ 4,7). Sin ruido es más claro: el final da 17 disparos con 50 pA, 4 con 100 y 2 con 125 (campo `sin_ruido.disparos_escalon`): entra en bloqueo por despolarización. La célula real hace lo contrario: callada antes, 8 disparos durante.

Consecuencias:
- **R4** (13–15 disparos frente a 8, «sin decidir», y **CUMPLE con corriente de 125 pA**, z 1,84) no mide una respuesta: mide que el marcapasos del final va a ≈ 5 Hz. El único «cumple» de R4 sale porque con más corriente el modelo dispara menos.
- **R7** («disparos repartidos», 20 de 20, CUMPLE) y **R3** («primer disparo a tiempo», CUMPLE) son el mismo artefacto: un modelo que ya venía disparando «reparte» sus disparos y da un «primer disparo» al azar (mediana 0,03–0,06 s, desviación 0,18 s, frente a 0,085 ± 0,003 real; cumple porque la regla z divide por la dispersión del modelo).
- El informe PDF los cuenta como aciertos: «Cumple… algunos rasgos de la 3C fiel: R2 (impuesto), R3 (primer disparo a tiempo) y R7 (disparos repartidos, 20 de 20)» (`entrega/full-v3/informe/informe.md` §5). **No lo son.** De los 8 rasgos, el final no acierta de verdad ninguno: R2 se impone, R3/R4/R5/R7 son espontáneos y R1/R6/R8 fallan.
- La mitad de la ventaja del final en B (R4 + R5 = 12,9 de 26,7) quiere decir «su marcapasos es más lento», no «se parece más a la 3C». La elección aguanta sin ellos (§2), pero la frase justa es: **ninguno de los dos reproduce ni un rasgo de la 3C fiel; el final es el que dispara solo más despacio y tiene la meseta menos baja.**

Nadie lo escribió: ni `informes/m3-f4.md`, ni `informes/m3-eleccion-fase3.md`, ni las tres revisiones del 03/12 comparan la tasa de antes con la de durante. Los datos estaban guardados (mérito del técnico, `banco/m3/bfiel.js`).

### G2 · El acierto en la red está afinado a un punto y sin prueba de robustez; la recomendación de portar descansa en él — GRAVE (para la recomendación)

Disparos de cada Full en 1 s de olor, en la rejilla de la Fase 2B (semillas de búsqueda 1–3; `01-recalculo-b.js`, bloque 2):

| g_Na (misma inactivación, −44,5 mV) | Disparos por Full | Pico (Hz) |
|---|---|---|
| 30 | 1–2 (la 115447, 0–1) | 13–27 |
| **45 (el final)** | **7–8** | **72–84** |
| 60 | 24–49 | 128–180 |
| 120 | 55–68 | 92–140 |

- El dato real (83,5 Hz) solo se alcanza en el punto 45, que se añadió como «relleno interior» **después de ver** que 30 y 60 lo dejaban a un lado y a otro (M3-08, `informes/DECISIONES-3.md`; `informes/m3-f2-sodio.md` l. 191, 209 y 270).
- El ingeniero predijo, antes de correrlo: «sensibilidad con g_Na ± 10 %: predigo un cambio de A2-m de más del 50 %, es decir, sin robustez» (`informes/m3-f2-sodio.md` l. 288). M3-08 anunció esa prueba y M3-09 la quitó («sin sensibilidad ± 10 %: no cambia el cierre»). **No se corrió nunca.**
- El propio equipo escribió que A2-m cumple «por la cuenta de disparos de la ráfaga (7 en ≈ 75 ms dan 75 Hz con la ventana de 150 ms)» (`informes/m3-f2-sodio.md` l. 336). El informe PDF dice «pico medio 74 Hz, CUMPLE» en el resumen y no menciona ni el afinado ni la falta de robustez; solo, en §6.3, que g_Na se eligió «mirando la exigencia».
- Las 20 semillas nuevas prueban que el resultado **no depende del azar**. No prueban que sea una predicción: la regla de la propia misión es que «fuera de muestra es otra observable que no se miró al elegir» (`MISION.md` §1, prohibiciones), y A2 se miró al elegir g_Na.
- La red real no es la copia (la igualdad copia–real es la prueba P1 de `entrega/full-v3/portar-al-motor-real.md`, sin hacer). Con una pendiente así, basta un cambio pequeño de entrada para pasar de 7 disparos a 2 o a 40. La variante «sinapsis 1–4» movió el pico del final de 74,7 a 82,9 Hz (`informes/m3-f4.md`): cayó bien, pero es un solo punto.

**Mi juicio:** A1 (callada en reposo) es sólido. A2-m y A2-r deben presentarse como «ajustados», al lado de la R de Salman, en «lo que sale por construcción».

---

## 4. Hallazgos importantes

**I1 · «Con el ruido real dispara antes del escalón» se queda corto.** `RESULTADO.md` («Fallos de fondo») y el PDF (§5, R1) lo atribuyen al ruido. En los archivos, **el final dispara solo sin ruido**: 31 disparos en la espera con corriente y 72 con sello, en las 8 tandas (`sin_ruido.disparos_espera`); el soma ni siquiera se queda en −45,3 (−47,7 de media con corriente). Es un marcapasos, no una célula «al borde». La alternativa sí está quieta sin ruido (0–2 disparos) y es el ruido de 1,4 mV el que la pone a 15–17 Hz. Los informes internos lo dicen bien («g45 es inestable a −45,3», `informes/m3-f4.md`; `informes/m3-biologia-mecanismo.md`); el texto para Alberto, no. Además, el ruido del modelo antes del escalón es de 5–7 mV en el final (campo `D13_sd_antes`), frente a 1,4 mV en la célula real: se ve en la figura 1, pero no se puntúa ni se comenta.

**I2 · «La célula deja de ser un interruptor entre células» (`RESULTADO.md`, «Qué cambió», punto 3) no se sostiene.** En las 80 respuestas del final (4 células × 20 semillas): 62 son exactamente 7 disparos, 11 son 8, 5 son 9 y 2 son 6; la ráfaga acaba a los 92–108 ms (mediana); 0 de 80 tienen un disparo pasados 0,3 s. Es el mismo «ráfaga y silencio» de la v2 (hallazgo S3 de `MISION.md` §1: «acaba siempre a los 109–142 ms»). Lo que ha cambiado es que ahora las cuatro quedan por encima del umbral. En los puntos vecinos de la rejilla la 115447 vuelve a callar (g_Na 30: 0–1 disparos; KCNQ 3,2: callada en 2 de 3 semillas). Y «graduada» no se ha probado: A2-g compara 4 células con un solo olor; no hay ninguna corrida con la entrada más débil o más fuerte que mire a la Full.

**I3 · La lista «por construcción» está incompleta.** Faltan: A2-m, A2-r y A1 (criterios con los que se eligió g_Na; G2) y R3/R7 (G1). `MISION.md` §4.3 dice que «el dato de calibración no puede ser una exigencia»; el equipo lo esquiva llamando a g_Na y a la posición de la inactivación «parámetros de búsqueda ⚪ ajustados mirando exigencia, no calibración» (`informes/ESTADO-3.md`). Está declarado, pero el efecto es el mismo que el de una calibración con la exigencia.

**I4 · Bloque C: tres debilidades de medida.**
- El dato real «4,5 ± 4,5 disparos» esconde que **5 de las 7 Full reales no dan ni un disparo** con hasta +350 pA, una da 0,4 y una da 31 (mediana 0). El modelo da 54–57 o 77. La frase justa es «casi ninguna Full real dispara en esa prueba; el modelo dispara mucho a partir de 250 pA».
- El detector del equipo (`banco/f3/puntuacion_salman.py`) y el simulador no cuentan lo mismo, y en sentidos opuestos: final 77 frente a 54–57; alternativa 42 frente a 47–52. Con el contador del simulador la ventaja de la alternativa en C baja de 7,9 a ≈ 1,6 de exceso. La dirección no cambia, el tamaño sí. El revisor lo vio y pidió una nota en `tabla.md` (`informes/m3-revision-entrega.md` §1); la nota no está.
- La regla z premia al modelo ruidoso: σ_modelo va en el denominador. Por eso la τ lenta «cumple» con 125 ms (una semilla de 511 ms; el equipo lo detectó y lo anotó, bien) y por eso R3 «cumple» (G1). Hace falta, decidido antes, un tope a σ_modelo o usar la mediana.

**I5 · La membrana A quedó refutada dos veces y se entregó sin reabrir F1, con presupuesto de sobra.** M3-06 puso la condición: si la altura del disparo en el soma no llegaba a |z| ≤ 3, «F1 se reabre». M3-07 la dio por cumplida cambiando la medida al **primer** disparo. En la Fase 3 la altura falla con z de −6,7 a −8,4 en B-fiel, y en Salman mi mediana es 13,3 mV frente a 25,8 ± 4,4 reales. La regla 4.4 permite declararlo «fallo de fondo», y se hizo; no es una infracción. Pero la 2B se cerró con 106 de 300 corridas sin gastar, hecha casi entera en tres horas (28/11, de 19:35 a 22:14, según `git log`), sin tocar las dos cosas a las que apuntaban los fallos: la posición de la zona de disparo (el biólogo dice que el dato apunta más cerca del soma, `informes/m3-biologia-mecanismo.md`) y el potasio atado al sodio (2,5 veces, nunca variado en la misión 3). Los «no ha salido» llevan sus condiciones, como manda la regla; el espacio explorado fue estrecho.

**I6 · Las revisiones del cierre fueron de minutos y la misión decía «no hay prisa».** Según `git log` del 03/12: cierre de F4 a las 17:07 y OK del revisor a las 17:08; elección firmada a las 22:07 y OK a las 22:08; entrega a las 22:46 y OK a las 22:53; borrador del PDF a las 23:09, revisiones del matemático y del biólogo a las 23:10–23:11, OK del revisor a las 23:13 y cierre a las 23:14. El revisor recalcula (es una mejora real sobre la misión 2), pero recalcula **los mismos números**; nadie tuvo tiempo de mirar los datos con otra pregunta, y por eso G1 pasó tres filtros. La revisión del PDF reconoce que no volvió a comprobar las 15 referencias (`informes/m3-revision-informe-pdf.md` §1).

**I7 · «En la red es mejor que la Full de hoy» solo está demostrado para el reposo de la propia Full.** La entrega compara final con alternativa, no con la red actual. Con lo que hay en `banco/resultados` (semillas distintas, así que es orientativo): al callar las Full, las LN que no son Full pasan de 6,0 a 7,5 Hz en reposo (el tope de Nagel 2015 es 7,4) y las PN de 1,13 a 1,47 Hz. Con olor, la Full pasa de 115 disparos por segundo (demasiados) a 7 disparos en la primera décima y nada después (la real mantiene ≈ 10 Hz). **Mi juicio:** ni una ni otra hacen el papel de la Full real durante el olor; llevarla a la red real hoy cuesta × 1,9 de tiempo y cambia un defecto por otro. Esperaría.

---

## 5. Hallazgos menores

- **m1.** `informes/ESTADO-3.md` quedó sin actualizar al cerrar: aún dice «faltan la firma del matemático y OK REVISOR entrega» y tiene casillas sin marcar; las casillas de `MISION.md` §6 tampoco se marcaron.
- **m2.** Las medidas 7–8 de la batería A4 siguen sin extraerse («la batería las imprime, pero no las guarda», `tabla.md`).
- **m3.** La corriente más probable de la 3C según el lector (50 pA, ≈ 55 %) quedó fuera de lo que decide, con 3 semillas y una sola manera; los 6 s, solo con corriente. Está declarado (M3-12) y va en la misma dirección.
- **m4.** Citas comprobadas contra `~/proyectos/mosca-lecturas/texto/`: Wang 2013 Tabla 1 (−44,5/5,6 y −60,2/5; persistente 10 %) ✓; Barth-Maron 2023 (2,29 Full por lado; ventana Hanning de 150 ms; Fig. 3C) ✓. La cita literal de Schenk y Gaudry («mostly in the primary neurites») es una paráfrasis: el texto dice «with most of the staining located in the primary neurites». Salman 2026 no está en la carpeta de textos: no he podido comprobar su referencia.
- **m5.** Hay dos «τ lenta real» distintas: 42,8 ± 7,5 ms en la elección (`elegir.js`) y 49,75 ± 12,1 en la calibración de F1 (`banco/m3/tolerancias.json`).
- **m6.** El veto del biólogo sobre el mecanismo se escribió después de la elección (él mismo lo dice).
- **m7.** El número de parámetros ⚪ baila: 6 frente a 7 (expediente y matemático) y «8 frente a 9» (revisor, `informes/m3-revision-eleccion.md`). No cambia nada.
- **m8.** `ESTADO-3.md` habla de «13 alertas de cola» sin explicarlas; el presupuesto de la Fase 3 quedó justo en 240 de 240.
- **m9.** No he podido leer el PDF (no hay lector de PDF en el servidor); he comprobado su fuente (`informe.md`) y el HTML del que sale, que contiene las tablas y los avisos.

---

## 6. ¿Se respetaron las reglas fijadas antes de ver las semillas?

**Sí.** Comprobado con `git log` y con las huellas de los resultados:
- `juicio.js`, `elegir.js`, `bootstrap.js`, `tolerancias.json`, `puntuacion_directa.js`, `puntuacion_red.js` y los expedientes: último cambio el 03/12 a las 15:39 (commit 947b4ea, fijar el ruido `ttx45`); lanzamiento de la Fase 3 a las 17:10. Ningún cambio posterior.
- `elegir.js` en modo estricto rechaza archivos de búsqueda y semillas fuera de 101–120; lo he leído y mis recuentos confirman 20 semillas por condición, sin repetidas.
- Los 72 archivos que deciden son de una sola máquina y comparten las huellas del código.
- El director copió el veredicto sin reargumentarlo, y la entrega enseña que C iba en contra.
- Las correcciones de `MISION.md` §9 (9 líneas) están justificadas con dato y no relajan nada sin motivo. La única que me deja duda es bajar A2-r de 40 a 20 Hz, y no cambia nada: con 40 Hz también salen 20 de 20.

Dos sombras, no infracciones: la condición de reabrir F1 se cumplió cambiando la medida (I5), y g_Na se eligió mirando A2 bajo otro nombre (I3).

---

## 7. Hallazgos de la revisión 2: qué se ha corregido de verdad

| Hallazgo (`MISION.md` §1) | Estado |
|---|---|
| S5–S6: estadística sin emparejar, «✓» con intervalos que cruzan | **Corregido.** Bootstrap emparejado, regla z, «sin decidir». |
| S7–S8: la 3C desde −65 en vez de −45,3 | **Corregido.** Se hizo la prueba fiel; tumbó la pieza TEH1 (0 disparos; lo confirmo: 0 en 46 semillas). |
| S10–S11: Salman sin la corrección; «fuga de pipeta» que no lo era | **Corregido** (se repitió; la v3 no lleva derivación). La membrana A es la misma idea con otro nombre y queda refutada (I5). |
| S12: etiquetas de origen y uso | **Corregido.** Ningún número figura como 🟢 en su uso. |
| S14: batería A4 sobre otro modelo | **Corregido a medias** (m2). |
| S18–S19: cola del PC, huellas, regenerar la tabla | **Corregido** y probado de verdad: el PC cayó dos veces y no se perdió nada. |
| S20–S21: corrientes y tolerancias | **Corregido** (m3). |
| S4: la 115447 muda | **Corregido en la copia**, por afinado de g_Na (G2), no por arreglo de la red. |
| **S3: cada Full es un interruptor** | **Abierto** (I2). |
| S9: 6 s | Hecho, informativo y con una sola manera. |
| S15–S17, S22: la red | Apuntado para la misión 4, como se pidió. |
| Revisiones en minutos y sin recalcular (01 §5.6) | **A medias**: ahora recalculan, siguen siendo de minutos (I6). |
| Prisa al cerrar (06 §3.2) | **Abierto** (I6). |
| Burocracia (01 §5.8) | **Mejor**: 17 decisiones (meta ≤ 25), un `ESTADO-3.md` corto. Siguen siendo 300 commits. |

---

## 8. Lo que está bien (y conviene conservar)

- La prueba decisiva de la Fase 1: una predicción escrita antes, tumbada, y el equipo cambió de rama sin discutir.
- Predicciones previas del ingeniero con su «qué la tumba», y el reconocimiento de las que fallaron (`informes/m3-f3-a3n.md` §6).
- `elegir.js` y las huellas: he podido rehacer todo sin preguntar a nadie.
- Guardar en cada archivo de B-fiel el control sin ruido y los disparos de la espera: sin eso G1 e I1 no se podrían ver.
- Los informes internos son más francos que los textos para Alberto. El defecto de la entrega no es de honradez, es que al resumir se pierden las frases duras.

---

## 9. Cómo seguir: mi opinión («mi juicio» de principio a fin)

### 9.1 Qué dicen los fallos de fondo

Los fallos no son desviaciones pequeñas alrededor de un comportamiento correcto. Son de **régimen**:

1. **En la red:** todo o nada. 1–2 disparos, o 7, o 40, según un ± 33 % de sodio; siempre ráfaga y silencio.
2. **A −45,3 mV:** el modelo es un marcapasos (o lo es con 1,4 mV de ruido); la célula real está quieta.
3. **Con más corriente dispara menos** (bloqueo por despolarización); la real dispara desde una meseta de −23,6 mV con disparos de 29 mV.
4. **En Salman dispara mucho** donde 5 de 7 células reales no disparan nada.
5. El único intento de «corrección física de una en una» de esta misión, el KCNQ, es un ensayo en pequeño de la misión 3 bis: arregló la estabilidad sin ruido y empeoró el recuento (43–47 disparos), la meseta y A2-g. Compensó, no corrigió.

### 9.2 ¿Vale la analogía de Van der Waals?

Vale la idea, falla el punto de partida. Van der Waals funciona porque el gas ideal ya acierta el comportamiento general y las correcciones son pequeñas, separables y medibles cada una por su lado. El modelo actual de la Full no es un «gas ideal»: es ya un «gas real» con unas 30 piezas, de las que ninguna se usa en las condiciones en que se midió (lo firma el biólogo, `entrega/full-v3/parametros.json`), y que está en el régimen equivocado. Añadirle términos no lo saca de ese régimen; solo añade números libres frente a muy pocos datos (una traza de la 3C, 7 células de Salman de las que disparan 2, una curva media de 6 células con olor).

En neuronas, el equivalente honrado de «ideal → real» existe y está muy probado: el **integrador con fuga** (la neurona más simple) es el gas ideal, y sus «correcciones de Van der Waals» son tres o cuatro términos con sentido físico cada uno: una corriente de adaptación (el potasio lento o la inactivación lenta del sodio), un umbral que se mueve, y un segundo compartimento (soma separado de la zona de disparo). Así que la intuición de Alberto es buena **si se aplica a un modelo mínimo, no al de canales**.

### 9.3 Los dos caminos propuestos

- **(1) Misión 3 bis tal como está esbozada:** no la recomiendo. Sus reglas 3 y 4 (separar datos de ajuste y de comprobación; rechazar si hay más números libres que rasgos) son excelentes y hay que conservarlas. Su premisa («no tirar el modelo de canales actual») es lo que los fallos desaconsejan.
- **(2) Un modelo desde cero:** es el más prometedor de los dos, con una condición: que «desde cero» no sea otro modelo grande de canales en un árbol de cientos de compartimentos. Tropezaría con lo mismo: demasiadas piezas sin medir en esta célula.

### 9.4 Tercera vía: de arriba abajo, en dos pasos

**Paso 1 — Modelo mínimo «de fenómenos» (barato: corre en el servidor en milisegundos, sin cola del PC).**
- Dos compartimentos (soma y zona de disparo) y como mucho 5–7 números: acoplamiento entre los dos, umbral, una variable lenta de adaptación, ruido.
- Antes de ajustar nada, el equipo (con el juez nuevo de sistemas dinámicos) escribe **qué comportamientos exige cada dato**: quieta y estable a −45,3 mV; disparos sueltos y escasos con el soma a −23,6; arranque fuerte y caída a ≈ 10 Hz en 0,3 s con olor; respuesta que crece con la entrada; casi muda con corriente en el soma en Salman. Y comprueba sobre el papel (plano de fases, sin simular) si existe **algún** modelo pequeño que los dé todos.
- Hay un indicio que ese análisis debe resolver primero: con el soma a unos −46 mV la célula real **dispara** si la entrada llega por las sinapsis (olor: +14,5 mV sobre el reposo, Fig. 2D) y **calla** si llega por la pipeta (3C a −45,3). O la zona de disparo está eléctricamente lejos del soma y lo que manda es la entrada en el árbol, o es un efecto del tiempo (20 s sostenida frente a un arranque brusco). Son dos hipótesis rivales, baratas de separar en un modelo de dos compartimentos y carísimas de separar en el actual.
- Datos de ajuste y de comprobación fijados antes, como pide el esbozo. Si ningún modelo pequeño puede con todo, ese es el resultado, y es valioso: quiere decir que **los datos no son de la misma célula o del mismo estado** (la 3C con R ≥ 174 MΩ y Salman con mediana de 46 MΩ ya lo sugieren) y que hay que modelar la variabilidad entre células o elegir qué dato manda.

**Paso 2 — Solo después, la biofísica.** El modelo mínimo que funcione es la **especificación**: cada término se traduce a un mecanismo con nombre y bibliografía (¿la adaptación es KCNQ, es inactivación lenta de Para?), y ahí sí encaja la disciplina de Van der Waals: una pieza cada vez, con su control. El modelo de canales actual se guarda como banco de piezas, no como base.

**Ventajas prácticas:** para la red, lo que hace falta de la Full es cuándo dispara según su entrada; un modelo mínimo lo da sin el × 1,9 de coste y sin el afinado a un punto de G2. Y se puede validar aislado, inyectándole la entrada sináptica que la red le da y, aparte, la meseta real (lo que el equipo llamó A3-n), sin esperar a que la red esté arreglada.

### 9.5 Tres cosas previas, valgan para el camino que valgan

1. **Datos.** El cuello de botella no es el modelo, son los datos. Lo que más valdría de lo que Alberto pide a los laboratorios: la traza en bruto de la 3C con su corriente, y curvas F–I de Full desde el reposo. Un solo registro más valdría más que otra misión de simulación.
2. **Corregir la regla z** antes de volver a usarla: que un modelo ruidoso no «cumpla» por serlo (I4), y un rasgo nuevo que compare la tasa durante el escalón con la de antes (G1).
3. **Añadir al cierre de cada misión una revisión «con otra pregunta»**: alguien que no recalcule la tabla, sino que mire las trazas y diga qué ve. G1 se ve en la figura 1 del propio informe.

---

## 10. Límites de esta auditoría

- No he simulado nada: todo sale de archivos guardados. No he ejecutado `regenerar.sh` (el equipo lo estima en minutos); a cambio he rehecho los números con código independiente.
- No he leído enteros el `DIARIO.md` (334 kB) ni `informes/m3-f2-sodio.md` (43 kB): los he consultado por búsqueda. De `revision-externa-2/` he leído la auditoría 01 y los índices de las demás, y he usado la lista S1–S22 de `MISION.md` §1, que las resume.
- La comparación con la red actual (I7) usa semillas distintas: es orientativa.
- Las ideas de §9.4 sobre la zona de disparo son hipótesis mías, sin probar.
