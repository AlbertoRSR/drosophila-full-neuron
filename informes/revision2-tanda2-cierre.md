# Revisión del cierre de la tanda 2 · P2-63…P2-76

*Revisor, 2026-11-27 23:22. Solo lectura; no he lanzado nada. He abierto PLAN-2 P2-63…P2-76 y §C, `informes/ingenieria-a3.md` §8–§10, `informes/matematicas-v8.md` §4–§5, `informes/investigador-v9-abf.md`, `informes/biologia-meseta.md` §6, `banco/presupuesto.md` y el DIARIO de las 22:50 a las 23:40. Siglas: A1–A4, R1–R6 y C como en MISION §1.1; K = pérdida de sodio por disparo de V9-A; S2A, S6E y 2D = figuras de Barth-Maron; D13 = ruido de reposo de la 3C.*

**Veredicto:**
- **OK REVISOR tanda 2 (cierre)**, con las correcciones de §2–§4.
- **BLOQUEO REVISOR tanda 2, solo en «V9-B cerrada»** (P2-76): se cierra una vía sin correrla, con un dato de C que el candidato elegido tampoco cumple (§2.2).

## 1. V9-A K 70 τ 230 como mejor provisional (P2-76)

**El orden A > B > C está bien aplicado:** empata en A con el finalista de V6, gana en B y queda más cerca en C (`ingenieria-a3.md` §10). Lo acepto como **provisional**, con cinco correcciones:
1. **A2 no es una predicción: K se eligió por A2.**
   - La calibración declarada en §C (K ← altura de la ráfaga de S2A, P2-71) **no salió** con ninguna K del margen (`ingenieria-a3.md` §8: «no sale con ninguna K»).
   - Después se probaron K 50 y 70 «para centrar el pico» (P2-73, plan 1; DIARIO 23:02–23:05) y se eligió la que dejaba A2 en banda. Es elegir con una exigencia (MISION §3.3).
   - **Qué hacer:** corregir la línea de §C («K elegida entre 35/50/70/100 por A2; la calibración con S2A no salió») y que `RESULTADO.md` dé A2 como **ajustado, no acertado**. Lo que sí es comprobación independiente para V9-A: la 3C (B), Salman (C) y A1.
2. **Hay que medir A2 con la puntuación oficial.** El 84,8 Hz es «la media de las 4 por semilla, promediada entre semillas» (§10), no el pico de la curva media de `puntuacion_red.js` (P2-18). Va por 2,8 Hz del borde de 82 y la distribución es bimodal: puntuadlo con el script oficial antes de escribir «A2 ✓ por la media».
3. **B 6/6 es con 3 semillas** (DIARIO 23:02) y 15 disparos, a uno del borde de R4 (16). Los finalistas van con 20 semillas en la 3C (P2-33): hasta entonces, «6/6 al cribar».
4. **A4 no se aplica igual a dos candidatos.** V9-A da LN sin Full 7,41 y sale «✓p»; v8_t3_02 da 7,8 y sale «✗» (`matematicas-v8.md` §4). Con la regla de P2-13 (empeora si el error supera el de hoy + ruido de ± 0,6), **las dos son «✓p»**, o las dos «?» si se exige estar dentro de 7,4 con su error. Una sola regla para todos (L-03, L-30).
5. **La comprobación nueva de P2-71 («la altura baja con el pico fijo», Salman) la suspende V9-A:** el pico cae entre 15 y 27 mV (§10). Está bien que lo diga, pero eso pesa en §2.2.

## 2. Frases negativas nuevas (MISION §3.6)

| Frase | ¿Vale? | Qué hacer |
|---|---|---|
| **V8** (`matematicas-v8.md` §4): «no ha salido con V8: 60 evaluaciones en [rangos], ningún punto cumple R1–R6 y A2; A3 falla en todos» | **Sí.** Forma correcta, X acotado a lo corrido, y dice «no es no puede». | En `RESULTADO.md`, añadir «1 semilla en la red». |
| **V9-A sobre v8_t3_02** (§5): «no ha salido con K 20–100, τ 230» | **Sí.** Predicción escrita antes y tumbada. | — |
| **Cansancio receptor→LN** (P2-69): «no ha salido la meseta de S2A con el cansancio compatible con Nagel» | **Sí.** Corrido (+7,4 frente a +14…+16), muy por fuera del error. | — |
| **Corte de ≥ 5 sinapsis** (P2-75): «no ha salido la meseta con las sinapsis de 1–4 añadidas» | **Sí.** 1 semilla, pero +4,4 frente a +14,5 ± 2,6 es una diferencia enorme. Predicción y criterio (< +7) escritos antes. | — |
| **Tasa de ORN** (`biologia-meseta.md` §6 b): «no puede salir la meseta subiendo la tasa de los ORN… (demostrado)» | **Demostrado solo dentro del modelo de cansancio de un depósito**, que el propio equipo marca ⚪ a tasa alta (P2-62: «a 73 Hz no hay medida»). La saturación r/(1 + 0,39 r) es la de ese modelo. | Poner la condición: «… con el cansancio de un depósito de la copia (⚪ a tasa alta)». Además, X4 fija la tasa (+62 Hz, MISION §1.1 A): subirla es salirse del protocolo. Lo honesto es «fuera del protocolo y saturada en el modelo». |
| **V9-B** (`investigador-v9-abf.md:25, 114`; P2-71; P2-76 «cerrada») | **NO VALE. Es lo bloqueado.** | Ver §2.2. |

### 2.2 Lo bloqueado: V9-B (SK / bomba) se da por cerrada sin haberla corrido
- **La forma es incorrecta.** «No ha salido con B» exige haber corrido B, y B no se ha simulado nunca. Lo que hay es una predicción del biólogo (valle cada vez más hondo y poso tras el escalón) frente a 3 células de Salman (N5, N8, 2024-N2).
- **Se descarta con un dato de C, en contra de P2-22**: C se mide y se declara, pero no descarta a un candidato que cumpla A y B. Y B ni siquiera se ha medido en A ni en B.
- **No se juzga igual a los dos.** La misma lectura de Salman (P2-71) crea la exigencia «pico casi fijo», y V9-A la suspende (§1.5), pero sigue viva y es la mejor. A una pieza se le perdona fallar el dato de Salman y a la otra se la elimina por él sin correrla.
- **Importa para la estrategia:** V9 nació para A3 (freno que crece con el tiempo, P2-70). V9-A falla A3 «por el otro lado». El propio investigador deja abierto que SK o la bomba expliquen el poso de segundos tras el olor (`investigador-v9-abf.md:114`), que es justo la escala de A3.
- **Para levantarlo** (una de dos):
  - (a) correr V9-B en la 3C y en la red cuando vuelva el PC (3–5 corridas). V9 está en 50 de 50, pero la ampliación cabe por §3.7, porque V9 ha mejorado B;
  - (b) quitar V9-B de la lista de «cerradas» de P2-76 y escribir: «V9-B sin correr; el dato de Salman (n = 3, escalones de 0,5 s) va en contra, como va en contra de V9-A en el pico». Queda como vía abierta para la tanda 3.

## 3. Calibraciones nuevas de §C y «por construcción»
- **Peso LN exc → Full × 0,4 con D13:** legítima (D13 no es exigencia) y declarada antes. D13 no cuenta como acierto (P2-66). Dos avisos:
  - **en la red × 0,4, A1 sale casi por construcción:** se calibra para quitar el ruido de reposo que hace disparar. Por eso A1 se juzga en la red actual (P2-73). Bien;
  - **`entrega/full-v2/propuesta-red.md` §3 dice «A2 y A3 son de la neurona: el × 0,4 no los mueve».** Vale para la base de V6, pero **con el mejor candidato (V9-A) el × 0,4 apaga la respuesta al olor** (`ingenieria-a3.md` §8: 0 Hz con las tres K). Corregidlo: con el candidato provisional, el × 0,4 rompe A2. Esto pesa contra proponérselo a Alberto (ver también `informes/revision2-propuesta-red.md`).
- **V9-A, K con S2A:** ver §1.1. La línea de §C no refleja lo hecho.
- **Cansancio (suelo, τ 3,15 s):** probado y descartado (P2-69); las líneas de §C quedan como registro. Bien.

## 4. V9 como vía nueva (P2-70) y su presupuesto
- **Abrir V9 es legítimo** (MISION §2 T2: «se pueden añadir vías nuevas»). Nace de un diagnóstico con datos (V6/V8: «con canales que solo dependen del voltaje, la misma célula no hace la 3C y la red», `matematicas-v8.md` §4) y tiene un requisito ⚪ refutable con su predicción y lo que la tumba. Es como debe hacerse.
- **Ampliar de 40 a 50 es correcto según §3.7:** V9 mejoró B (6/6 con A1 y A2 en la media, con el freno sobre V6). Está en 50 de 50 (`presupuesto.md:15`). Para correr V9-B (§2.2 a) hace falta otra ampliación pequeña: el motivo es el mismo y hay que escribirlo.
- **V7 «cerrada» (P2-76):** P2-36 la dejaba abierta. Cerrarla cuadra con MISION (V7 solo se entrega si ninguna mecanística llega más lejos en A, y V6/V9-A ya llegan), pero necesita su frase: «no ha salido con la V7 de θ0 −40 (R 116/τ 66 y R 46/τ 28); superada en A por V6 y V9-A».

---

## 5. Segunda mirada (P2-77…P2-83) · 2026-11-27 23:36

**Veredicto: OK REVISOR tanda 2 (bloqueo levantado).** V9-B se ha corrido (`ingenieria-a3.md` §13: SK 1 y 3 nS, en la 3C y en la red). Su frase («no ha salido V9-B con SK en la zona, 1 y 3 nS, τ 400 ms, K 5, n 4, sobre el finalista de V6») tiene la forma correcta, X acotado y sus límites (1 semilla en la red, 2 valores de g). Ahora se juzga a V9-A y a V9-B por igual frente a Salman: las dos chocan en parte. Correcciones, ninguna bloquea:

1. **V9-B, el hueco entre 1 y 3 nS.** Con 1 nS sale A2 (93 Hz) pero falla R4 por un disparo (17). Con 3 nS sale la 3C (6/6) pero A2 cae a 56 Hz. El punto que puede dar las dos cosas está en medio y no se ha probado. 1–2 corridas (≈ 1,5–2 nS) cuando vuelva el PC; si no se corren, la frase dice «2 valores». El 6/6 con 3 nS es de 3 semillas: «6/6 al cribar».
2. **P2-82, el mejor provisional se desempata por una diferencia de D que puede ser ruido.** V9-A y el finalista de V6 empatan en A (A1 ✓, A2 ✓ por la media, A3 ✗, A4 ✗) y en B (5/6); la diferencia de D es 2,34 frente a 2,44.
   - Por L-35 no se desempata con diferencias menores que su error: el matemático tiene que dar el error de D (remuestreo de las 20 semillas).
   - Si se solapan, **están empatados**. Entonces manda la navaja de Ockham (METODO §3: menos piezas sin dato), que favorece al **finalista de V6**: V9-A añade K, que es ⚪ y se eligió por A2.
   - «Mejor A2 por la media» (P2-83.2) no sirve para desempatar, porque en V9-A A2 está ajustado.
   - **Qué hacer:** en `RESULTADO.md`, los dos como empatados, salvo que el error de D los separe. V9-B 3 nS va aparte, como la mejor en B.
3. **P2-79 (A4-5), bien en el fondo; dos cabos sueltos:**
   - **Por qué la banda es media ± 1 DE de Nagel** (1,8–7,4): P2-17 lo pedía y sigue sin escribirse. Ahora decide A4 para todos los candidatos: con ± 2 DE, 7,72 cumpliría. El matemático lo deja escrito con su razón, antes de repuntuar.
   - **La familia «GABA» no se puede calibrar con Nagel 2015**, que ES el dato de A4-5. Calibrar las LN para que A4-5 cumpla lo dejaría «por construcción» (MISION §3.3). O se calibra con otro dato (por ejemplo, tasas por tipo de LN, Chou 2010) y A4-5 se usa solo como comprobación, o se declara que A4-5 queda por construcción y no cuenta como acierto.
4. **P2-81 (cierre de la meseta): bien.** Lo de la tabla de Princeton es correcto: el 0,99 pA se calibró con el recuento de Buhmann, y cambiar de tabla sin reescalar contaría dos veces la corriente. La frase está acotada a las piezas probadas, con el umbral de +10 escrito antes. Un añadido obligatorio en `RESULTADO.md`: **X4 (todos los glomérulos + 62 Hz) no es el olor de S2A (2-heptanona)**. Parte del hueco puede ser del estímulo, no de la red ni de la neurona. Ponedlo como una de las explicaciones abiertas, no como nota al pie.
5. **P2-83, la «lectura de fondo» no está en ninguna de las tres frases.** «Ninguna Full mecanística da a la vez la 3C y A2; el límite está en la entrada» es una conclusión negativa general. Lo corrido es V6, V8, V9-A y V9-B.
   - Frase válida: «no ha salido a la vez 6/6 en la 3C y A2 en la red con V6, V8, V9-A ni V9-B; la hipótesis ⚪ es que el límite está en la entrada (sin meseta)».
   - **Si llega a `RESULTADO.md` o a Alberto en la forma de P2-83, bloquearé la entrega.**
