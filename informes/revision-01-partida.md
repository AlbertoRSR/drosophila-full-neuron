# Revisión 01 — Auditoría de partida de la Full aislada (bancos de las pruebas 29–32)

*Revisor del Equipo Full, 21/11/2026 (22:47–22:58, hora del servidor). Solo lectura: no he corrido ninguna simulación. Lo único ejecutado fue leer números ya guardados (tabla de membrana `fly/fusion/salida/membrana2_fusion.npz` y `lab/motor/adapt-fusion.bin.gz`, neurona 7178) y extraer texto de la Tabla S1 de Wang 2013.*

**Marcas:** 🟢 medido y escrito en el artículo · 🟡 leído de una figura · ⚪ supuesto o deducción nuestra.

**Veredictos (los de la misión, §2):**
- **DATO:** valor medido, bien copiado y bien aplicado.
- **HIPÓTESIS RAZONABLE:** ⚪ con base biológica, escrita, refutable, no elegida mirando una diana.
- **CALIBRADO (diana):** fijado con UNA diana declarada; esa diana queda gastada.
- **SOSPECHA DE PARCHE:** el número coincide con el que hacía cuadrar una diana y su justificación escrita es débil o llegó después.
- **PARCHE:** elegido para cuadrar sin dato.
- **ERROR DE APLICACIÓN:** el dato está bien, pero el banco usa otro número sin que nadie lo decidiera.

**Siglas:** Full = lLN2F_b, neurona 7178 (interneurona local de GABA que llega a casi todo el lóbulo antenal) · LN = interneurona local · R = resistencia de entrada · τ = constante de tiempo de la membrana · C/C2 = capacidad de la parte cercana / lejana · A = potasio activado por calcio (tipo SK) · B = potasio KCNQ (se abre al subir el voltaje) · C (pieza) = inactivación lenta del sodio · D = bomba de sodio-potasio · E = potasio rápido tipo Shaker · F = inactivación rápida del sodio · AHP = poshiperpolarización (el bajón tras un disparo) · OU = ruido con memoria (Ornstein-Uhlenbeck).

---

## 1. Resumen en 8 líneas

1. **Error vigente en los bancos 29–32: E va × 1,9 y B «10 %» es en realidad un 19 %.** Los rho de A, B y E son «× 1/R»; la tabla los guarda para R 1 200 MΩ y el banco usa R 630 sin reescalarlos. A sí se compensó (× 0,5 ≈ 0,525); B y E no. E queda en 1,05 nS en vez de los 0,55 nS medidos (0,041 nS/pF × 13,5 pF).
2. **B ≤ 10 % es sospecha de parche:** no hay ningún cálculo escrito que dé «10 %»; se fijó justo después de que la prueba 26 diera exactamente 7 disparos con B × 0,1, y se apoya en la misma meseta con la que ya se sacó R.
3. **La Fig. 3C (una sola célula) está casi gastada:** de ella salen R (meseta), la fuga del sello (−46), A (cambio tras disparo), el ruido (sd y autocorrelación), el umbral −40 (silencio a −46) y B (meseta). Solo quedan como comprobación los tiempos y el número de disparos y algunas formas finas. Elegir el umbral por el número de disparos (prueba 31) sería calibrar con una comprobación.
4. **Las piezas de Seki 2010 vienen de clases distintas para la misma célula:** huella del soma 1,5 mV = AHP de Krasavietz_class1; bajón 4,6 mV = AHP de NP2426_class1; A calibrada con una célula de Krasavietz_class1. La misma medida (AHP en el soma) se usa dos veces, con dos clases, en dos sitios distintos (soma y zona de disparo). Nadie ha emparejado la Full con ninguna clase.
5. **El escalón no está medido:** la corriente (≈ 50 pA) es ⚪ (sin escala en la figura) y la duración es 3 s según el pie del artículo y la tesis 🟢, frente a ≈ 6 s de la barra 🟡. Alberto decidió la barra; es una decisión en vigor, pero todas las dianas de tiempo, la memoria del ruido (80 ms) y la R dependen de ella.
6. **R 630 no es un dato:** es ΔV / corriente supuesta, corregida con una fuga deducida. Además, con la definición «R TOTAL, canales incluidos», añadir A, B, E y F encima en la meseta cuenta dos veces los canales abiertos a −24 mV; por eso la meseta del modelo sale ≈ 2 mV baja y por eso «sobra» B.
7. **El registro real es in vivo** (antenas intactas, red activa); el banco es una célula aislada con un ruido de corriente fijo. El ruido sube de 1,21 mV (antes del escalón) a 1,87 mV (meseta): no se comporta como una corriente fija.
8. **Lo que está bien:** los valores de Wang 2013 (F y C), Seki 2010 (Tabla 1) y Peng y Wu 2007 están bien copiados; dos partes con τ 66 y C 13,5 pasan la forma de la subida sin ajuste (prueba 27); la calibración del ruido declaró antes su diana y no miró los disparos; el reinicio de 6 mV y τ 373 ya no se usan.

---

## 2. Tabla valor por valor

**Columnas:** **Valor** (lo que usa hoy el banco de las pruebas 29–32) · **Qué es** · **Origen** (archivo / artículo / figura) · **¿Copiado bien?** (comprobado por mí en el original cuando se pudo) · **Marca** · **Veredicto**.
**Qué mirar:** las filas con ERROR, SOSPECHA y las de veredicto CALIBRADO (cada una gasta una diana).

| Valor | Qué es | Origen | ¿Copiado bien? | Marca | Veredicto |
|---|---|---|---|---|---|
| **R 630 MΩ** | Resistencia total de la Full | Fig. 3C de Barth-Maron 2023: (meseta − (−46)) / 50 pA, corregida por la fuga del sello. `PRUEBAS-19-NOV.md` nota de la prueba 15 y prueba 16 | La cuenta es coherente solo con meseta ≈ −23 mV. Con la fuga como se deduce (fuga = 2,706 × R) la R efectiva es 0,73 R: meseta −22 → 657 MΩ; meseta −24,4 (lectura actual por píxeles) → 592 MΩ. Con 50 ± 10 pA, ± 20 % más | ⚪ (no 🟡: la corriente no está en la figura) | **CALIBRADO** con la meseta (D3). Decisión de Alberto en vigor. No es «dato de la Fig. 3C» como dice MISION §3: depende de la corriente supuesta |
| **Fuga del sello ≈ 1,7 GΩ hacia 0 mV** | Imita que la célula del registro partiera de −46 | Deducción (nota de la prueba 15; `full_membrana/METODOS_FIG3C.md`): no consta corriente de mantenimiento 🟢; reposo real −60/−62 🟡 | Bien calculada en el banco: `FUGA = 46/((−46−V0)/R)` | ⚪ | **CALIBRADO** con D1 (−46). Hipótesis razonable en su forma; el valor está construido para dar −46, así que «−46 antes» y «0 disparos antes» no comprueban nada por sí solos (el segundo sí, con ruido) |
| **V0 −63 mV** | Reposo sin fuga | Tabla de membrana (7178: −63) | Real −61 (Fig. 3B) y −60/−62 (S2A) 🟡 | 🟡/⚪ | HIPÓTESIS RAZONABLE (1–3 mV de diferencia; mueve la fuga deducida y la normalización de F y C) |
| **C 13,5 pF** | Capacidad de la parte cercana | `DATOS-MEDIDOS.md` §11: mediana de Sheeba 2008 (12 pF 🟢) y MBON-α3 despejada (15 pF) | Sí | ⚪ | HIPÓTESIS RAZONABLE (no elegida con la Full) |
| **C2 581 pF** | Capacidad del resto | Superficie × 1 µF/cm² − C (tabla: 581,21) | Sí | 🟢 superficie / ⚪ 1 µF/cm² | HIPÓTESIS RAZONABLE |
| **τ 66 ms** | Constante de la membrana | Valor por defecto ⚪ despejado de MBON-α3 (Hafez 2023, `DATOS-MEDIDOS.md` §10–11); no medido en la Full | Sí | ⚪ (otra célula) | HIPÓTESIS RAZONABLE. Con C y C2 pasa la forma de la subida sin ajustar (prueba 27: −27 / −24,5 a 50 / 300 ms; real ≈ −28 / −24) ✔. τ 373 retirado: bien |
| **Soma aparte** | El soma no se reinicia con el disparo | Motor, opción `disparo.huella` (17/11; base: en la PN el disparo llega al soma con 5–15 mV, Gouwens y Wilson 2009 🟢) | — | ⚪ para LN | HIPÓTESIS RAZONABLE |
| **Huella 1,5 mV** | Lo que baja el soma en cada disparo | `al_noche/opciones_al.js` l. 34; CAMBIOS 17/11 03:02: «LN 1,5 / 6,9 / 4,3 mV según clase, Seki 2010 Tabla 1». 1,5 = AHP de **Krasavietz_class1** (1,5 ± 1,2 🟢), asignada a Full, lLN2X04 e il3LN6 | El número está bien copiado | 🟢 dato / ⚪ que sea la clase de la Full | **INCOHERENTE** con el bajón (fila siguiente): misma magnitud medida, otra clase. Ver §3.4 |
| **Bajón 4,6 mV** | Tras cada disparo la zona de disparo vuelve a «soma − 4,6» | Seki 2010 Tabla 1, NP2426_class1: AHP 4,6 ± 2,3 mV 🟢 | Sí (comprobado: n = 4(6); definida como «minimum peak minus the mean potential of the trace (“at rest”)», en el soma, con el primer disparo junto al umbral, cerebro aislado, célula llevada a −50 sin corregir) | 🟢 en el soma / ⚪ en la zona | **DATO MAL UBICADO**: se midió en el soma y se aplica a la zona de disparo, sin justificación escrita. La tamaño casi no influye (2,3 y 6,9 dan lo mismo, prueba 29). Ojo: «(“at rest”)» es ambiguo (¿media del trazo o reposo antes del escalón?) |
| **Umbral base −40 mV** | Voltaje de disparo de la zona con el sodio entero | `full_membrana/INFORME.md` Tabla 8 (l. 215): «≈ −40 (margen −45 a −35) 🟡/⚪: callada a −46 (Fig. 3C) y en la meseta −45/−50 (Fig. 3B); ráfaga por encima de ≈ −40; NP2426_class1 −35 corregido» | La tabla de membrana tiene −52 (dist 11); el banco lo cambia a −40 con `DIST=23` | 🟡/⚪ | HIPÓTESIS sacada en parte de la misma figura que se usa para comprobar. Riesgo: la prueba 28 descartó −35 porque daba 0 disparos y la 31 barre umbrales mirando el número de disparos → si se elige el umbral por eso, pasa a **CALIBRADO con una diana de comprobación** (prohibido) |
| **A rho 5 × 0,5** | Cantidad de potasio por calcio (≈ 4,0 nS en el banco) | `adapt.py` (ALLN: A 5) calibrada el 16/11 con R 1 200 MΩ contra la célula de ejemplo de **Krasavietz_class1** de Seki (22→8 y 34→17 Hz); × 0,5 por la prueba 29b | Escalado comprobado: 5 × 1000/1200 = 4,17 nS calibrados; banco × 0,5 → 2,5 × 1000/630 = 3,97 nS (0,95 del calibrado) | ⚪ cantidad | **CALIBRADO** (D5, cambio del soma tras disparo −0,3; además equivale a deshacer el escalado con R, lo que es la mejor justificación). Base calibrada con OTRA clase (tónica). D5 es una diana floja (acepta × 0,3 a × 0,7). La prueba 29 enseñó los números de disparos antes de decidir: riesgo pequeño, anotado |
| **A: τCa 150 ms, K 10, Hill 1** | Forma de A | Motor l. 86 y 272 | Hill de dSK 1,34 (Abou Tayoun 2011, fotorreceptores 🟢); τCa y K sin dato | ⚪ | HIPÓTESIS (sin origen; K está en «disparos», no en µM) |
| **B rho 1,5 × 0,1** | KCNQ | `adapt.py` (B 1,5 ⚪; el reparto A/B no está medido); «≤ 10 %» decisión de Alberto en la prueba 27 | En el banco: 0,15 × 1000/630 = **0,24 nS = 19 %** de lo calibrado (1,5 × 1000/1200 = 1,25 nS), no 10 % | ⚪ | **SOSPECHA DE PARCHE** + ERROR DE APLICACIÓN. Ver §3.2 |
| **B: V½ −15, k 17, 79 ms / 1,7 s** | Forma de B | Cavaliere y Hodge 2011 (células HEK) 🟢; mitad y mitad ⚪ | No releído por mí | 🟢/⚪ | DATO (de otra preparación) |
| **C: c 1,35** | Centro de la inactivación lenta | Wang 2013 Tabla 1 (V½ −44,5 … −49) pasado a «umbral − 5·(c − 1)» con el umbral antiguo de −45 (`DATOS-MEDIDOS.md` §17) | Tabla 1 bien copiada (DmNav9-1: −44,5 ± 1,8; k 5,6 ± 0,8) | 🟢 → ⚪ | HIPÓTESIS (traslado). Con umbral −40 el centro queda en −41,75, 2,75 mV por encima del medido. Ver informe revisión-02 |
| **C: entrada 3,58 s** | Velocidad de entrada | Wang 2013 Tabla S1 (`pdf/Wang_2013_TablaS1.docx`) | Comprobado: «τ (msec) 3.58 ± 0.81, f 0.99, n 10» — media ± error estándar (desviación ≈ 2,6 s); el rótulo «msec» es errata por el protocolo de 0–25 s | 🟢 a −10 mV en ovocitos | DATO aplicado con simplificación declarada (la misma velocidad a cualquier voltaje) |
| **C: recuperación 0,23 s (80 %) / 5,1 s** | Vuelta del sodio | Wang 2013 Tabla 2, a −120 mV | Sí | 🟢 a −120 mV | DATO con simplificación NO declarada en el motor (se usa a −63/−46) |
| **«Sodio que falta → umbral»: −ka·ln(disponible)** | Regla que pasa C y F a subida de umbral | Platkiewicz y Brette 2011 🟢 (teoría). F usa ka 5,5; **C usa ka 5** (valor por defecto del motor, l. 284, sin origen) | ka 5,5 = pendiente de activación de DmNav9-1 (Wang Tabla 1: 5,5 ± 0,7) ✔ | 🟢 teoría / ⚪ ka de C | HIPÓTESIS RAZONABLE; la ka de C es una inconsistencia sin origen (debería ser la misma: mismo canal). Efecto ≈ 10 % de lo que sube C |
| **F: Vi −41,4, ki 4,8, ka 5,5** | Inactivación rápida | Wang 2013 Tabla 1, DmNav9-1 | Comprobado ✔ | 🟢 (ovocitos) | DATO |
| **F: p 0,10** | Parte que no se inactiva | Wang 2013, pie de la Fig. 2A: «persistent current (10% of the maximal transient peak current)» | ✔ | 🟢/⚪ (corriente persistente ≈ fracción no inactivable: traslado razonable) | DATO / HIPÓTESIS RAZONABLE. Pesa mucho (con p 0 se calla tras 1 disparo, prueba 26) |
| **F: entrada 7 ms, recuperación 3,8 ms** | Velocidades | Wang 2013 Fig. 5 🟡 (entrada medida a −45 mV; recuperación a varios voltajes; 3,8 = media de 2,1 a −70 y 5,5 a −50) | No comprobado en la figura | 🟡/⚪ | HIPÓTESIS RAZONABLE (declarada ⚪ en el motor) |
| **D gamma 0,07 mV/disparo; techo 23 mV; vuelta 7 s** | Bomba | `adapt.py`: mediana de PN (0,01) y motoneuronas de larva (0,13, Pulver y Griffith 2010 🟡) | ✔ | ⚪ | HIPÓTESIS (pesa poco con 7 disparos: quitar D cambia 32 → 34, prueba 22) |
| **E 0,041 nS/pF** | Shaker | Peng y Wu 2007: 27,4 − 21,7 pA/pF (WT − Sh) a +60 mV, ÷ 140 mV | Comprobado (27,4 ± 0,2 frente a 21,7 ± 0,2) ✔. Neuronas de embrión en cultivo | 🟢 (otra preparación) | DATO, pero **ERROR DE APLICACIÓN** en el banco: rho 0,664 (para R 1 200) con R 630 → **1,05 nS** en vez de 0,55 nS |
| **E: curvas (−12,1/11, −40/5, 45/115 ms)** | Forma de E | Motor l. 302 (heredadas del motor antiguo) | Origen no escrito en el motor | ? | SIN ORIGEN ESCRITO en el código: pedir al investigador |
| **Refractario 2 ms** | Tiempo muerto tras disparo | Anchura del disparo, Seki Tabla 1 (1,86–2,12 ms) | ✔ | ⚪ | HIPÓTESIS RAZONABLE |
| **Reinicio** | Opción «umbral − x» | Prueba 16: 6 mV elegido entre 4 y 6 por el número de disparos | — | ⚪ | **PARCHE histórico**; hoy NO actúa (el bajón tiene prioridad y `REINICIO=0`). Retirarlo por escrito |
| **Escalón 50 pA** | Corriente inyectada | Altura del trazo gris igual a la del de 50 pA de la Patchy (`METODOS_FIG3C.md` §1.4) | El pie solo da corrientes de la Patchy | 🟡/⚪ | HIPÓTESIS. Todo lo que depende de R depende de esto |
| **Duración 5,7 s** | Largo del escalón | Barra de «1 sec» 🟡; el pie dice 3 s 🟢 y la tesis (Fig. 8B) dice 3 s para la Patchy 🟢; las dos trazas del panel tienen el mismo largo 🟡 | Dos fuentes escritas contra una barra | 🟡 | Decisión de Alberto en vigor; **ambigüedad seria sin resolver** (§3.5) |
| **Ruido OU 4,9 pA, 80 ms** | Ruido de la meseta | Prueba 30: calibrado con sd 1,87 mV y autocorrelación de la meseta, sin disparos | Método de lectura igual que la figura (columnas de 19 ms, punto medio) ✔ | 🟡 | **CALIBRADO** (D6), bien hecho (diana declarada antes, disparos no mirados). Dudas: corriente fija ⚪; el ruido antes del escalón es menor (1,21); 80 ms depende de la escala de tiempo |
| **8 s de partida a −46** | Tiempo previo en el banco | `full_prueba29–32.js` | C (3,58 s) queda al 89 % de su equilibrio | — | Detalle menor (≈ 0,2 mV); la célula real llevaba probablemente minutos a −46 |

---

## 3. Problemas, por gravedad

### 3.1 (ALTA) A, B y E se escalan con 1/R sin que nadie lo decida — error vigente
- **Comprobado** (`membrana2_fusion.npz` y `adapt-fusion.bin.gz`, neurona 7178): R 1 200 MΩ, A 5, B 1,5, C 1,35, D 0,07, E 0,6642. El motor convierte rho a nS con `x · 1000 / R` (l. 349, `gxa = x*1000/R[i]`).
- Con R 630 en el banco: A × 1 = 7,9 nS (calibrado 4,2) · B × 0,1 = 0,24 nS (calibrado × 0,1 = 0,125) · **E = 1,05 nS** (medido: 0,041 × 13,5 = 0,55).
- E: 0,6642 = 0,041 × 13,5 × 1 200 / 1 000 ✔, así que el valor medido entró bien en la tabla y se rompe al cambiar R en el banco. MISION §3 dice «E medido 0,041 nS/pF»: **el banco no lo cumple**.
- **Exijo:** que el banco dé A, B y E en nS absolutos (o rho reescalado × 630/1 200 para B y E) y que se repita la línea base antes de cualquier hipótesis nueva. Que el técnico pruebe que con E en 0,55 nS cambia lo que cambie (puede tocar el primer disparo, H4).

### 3.2 (ALTA) B «≤ 10 %»: sospecha de parche
- Prueba 26: B × 0,1 con reinicio al reposo da **7 disparos** (el número real). Prueba 27: «Decisión de Alberto: B como mucho el 10 % del genérico». La justificación escrita («segunda ecuación de Alberto: B de uso es incompatible con la subida de 24 mV») no trae ninguna cuenta que dé 10 %: con B × 0,25 la meseta ya era −27,7 (a 3 mV de la real) y sin B −23/−27.
- La meseta con la que se acota B es la misma con la que se sacó R (§3.6): el dato no da para dos números.
- Y por §3.1 el «10 %» del banco es un 19 %.
- **Exijo:** (a) escribir B en nS; (b) o B = 0 o B con una cota calculada (qué B máximo deja la meseta dentro de su error, con la R fija) escrita ANTES de mirar disparos; (c) informar siempre B = 0 junto al valor elegido. Mientras, B es ⚪ «cota», no dato.

### 3.3 (ALTA) La Fig. 3C está casi gastada; vigilar el umbral
Lo que ya salió de esa misma traza (una sola célula): R (meseta), fuga (−46), A × 0,5 (cambio tras disparo), ruido (sd y autocorrelación), umbral −40 (callada a −46), B ≤ 10 % (meseta), y antes τ 373 y reinicio 6 (retirados). Quedan como comprobación: número y tiempos de disparos, picos sin disparo, ruido antes del escalón, caída al final, y el reposo sin disparos de la Fig. 3B.
- **Circularidad viva:** la prueba 28 abandonó −35 «porque da 0 disparos» y la prueba 31 barre umbrales con el número de disparos. Si el equipo se queda con −38 porque da 7,8 disparos, eso es calibrar con D10. **Exijo** que el umbral base quede fijado por un argumento escrito que no use disparos de la Fig. 3C, o que se declare CAL y se renuncie a D10 como comprobación.

### 3.4 (ALTA) Clases de Seki mezcladas para una misma célula
| Pieza | Clase de Seki de la que sale | Medida |
|---|---|---|
| Huella del soma 1,5 mV | Krasavietz_class1 | AHP en el soma |
| Bajón 4,6 mV (en la zona) | NP2426_class1 | AHP en el soma |
| A rho 5 | Krasavietz_class1 (célula de ejemplo, tónica) | frecuencias 22→8, 34→17 Hz |
| Umbral alto, «se calla», Rin 0,74 | NP2426_class1 | argumento para −40 y R |

- La Full no está emparejada con ninguna (prueba 28: NP2426_class1 «parecida 🟡, no verificada»).
- **Exijo:** elegir UNA clase de referencia por escrito (o ninguna) y aplicar todas sus medidas con coherencia; no tomar de cada clase lo que conviene. Si la referencia es NP2426_class1, la huella del soma debería ser 4,6 (es lo que se mide en el soma) y el bajón de la zona queda sin dato.

### 3.5 (ALTA) El escalón: corriente supuesta y duración dudosa
- **Corriente:** ≈ 50 pA es ⚪. R, la fuga, la meseta y el primer disparo dependen de ella. **Exijo** que toda conclusión se compruebe con 40 y 60 pA (con R recalculada para la misma meseta), como ya pide el director en H6.
- **Duración:** pie del artículo «3-s pulses» 🟢 y tesis «duration of 3s» (Patchy) 🟢, frente a la barra (≈ 6 s) 🟡; el panel muestra el mismo largo para Patchy y Full. Es 2 escritos contra 1 dibujo. Alberto eligió la barra (decisión en vigor; no la cambio). Pero si fuera 3 s, todos los tiempos se dividen por 2 (primer disparo 0,09 s; τ del ruido ≈ 40 ms). **Propongo** al director preguntar a Alberto si se escribe al laboratorio (los datos están «upon request») y, mientras, avisar en cada conclusión temporal de que depende de esta decisión.

### 3.6 (MEDIA-ALTA) «R TOTAL con canales» + canales añadidos encima = doble cuenta
- La decisión dice que 630 MΩ ya incluye los canales abiertos en la meseta. El motor cuenta A, B, E respecto al REPOSO (−63): todo lo que se abre a −24 (B, E, A tras disparos) se suma otra vez.
- Consecuencias ya vistas: meseta del modelo −26,4 frente a −24,4 (prueba 29), y «B tiene que bajar». Es la misma meseta explicando dos cosas.
- **Exijo** escribir qué representa R 630 en el modelo (¿resistencia a −24 con todo abierto o en reposo?) y que la meseta de los bancos se compare con eso de forma coherente. No es un parche; es una inconsistencia de definición que empuja a parchear B.

### 3.7 (MEDIA) La célula real no estaba aislada
- Barth-Maron, métodos 🟢: registro in vivo, antenas secas e intactas, sin bloqueantes. La Full recibía la entrada espontánea de la red durante el escalón.
- El ruido medido sube de 1,21 mV (antes) a 1,87 mV (meseta) con la misma autocorrelación: no es lo que daría una corriente fija (con más canales abiertos arriba debería bajar). Encaja mejor con ruido que depende del voltaje (por ejemplo, entradas de GABA, cuya fuerza crece al subir el voltaje ⚪).
- **Exijo:** usar D13 (1,21 antes del escalón) como comprobación del modelo de ruido SIN retocar la amplitud por voltaje; si falla, es una pieza que falta, no un número que mover.

### 3.8 (MEDIA) Pieza C trasladada con libertades (detalle en revisión-02)
Curva relativa al umbral propio (al barrer el umbral en la prueba 31 también se movió la curva de C: dos variables a la vez), ka 5 sin origen, recuperación de −120 mV usada en reposo.

### 3.9 (BAJA)
- Reinicio 6 mV: parche histórico inactivo; retirarlo por escrito del motor y de las notas.
- D, refractario, V0, C, τ: hipótesis razonables de poco peso.
- E: las curvas de Shaker no tienen origen escrito en el motor.
- El banco deja 8 s a −46; C no llega del todo al equilibrio (≈ 0,2 mV).

---

## 4. Lo que exigiría antes de dar algo por bueno

1. Corregir el escalado de B y E (nS absolutos) y repetir la línea base (pruebas 29–31) antes de nada nuevo.
2. Fijar por escrito qué dianas son CAL y cuáles COMP (ver revisión-02 sobre PLAN §1). No volver a mirar el número de disparos para fijar umbral, B o A.
3. Una sola clase de referencia de Seki (o ninguna), aplicada con coherencia (huella y bajón).
4. Toda conclusión, estable con la corriente del escalón entre 40 y 60 pA.
5. D13 (ruido antes del escalón) como comprobación del ruido.
6. B: cota calculada o 0, nunca «10 %» sin cuenta.
7. Escribir qué representa R 630 en el motor (con o sin canales) y comparar la meseta en coherencia.

## 5. Lo que no he podido comprobar
- Wang 2013 Fig. 5 (tiempos de F) ni Cavaliere y Hodge 2011 (B): no los he mirado en la figura.
- No he medido nada en la traza `fig3C_traza_full.npy` (no experimento).
- Abou Tayoun 2011 (Hill de dSK): me fío de `lote5-sodio-calcio.md`.
