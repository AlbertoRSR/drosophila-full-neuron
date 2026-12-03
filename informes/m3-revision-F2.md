# Revisión antes de la rejilla de F2-(ii) (revisor, 2026-11-28 20:28)

*Sobre `informes/m3-f2-sodio.md` §4–§5 (commit df56d0d). Siglas: A = membrana de F1 (`f1s_margen`); zona49 = sodio en toda la zona (20–150 µm) con s∞ −49,5; cerca49 = el mismo sodio solo en 20–66,5 µm; R6 = altura del disparo en el soma; F–I = disparos frente a corriente.*

## Veredicto: **OK REVISOR F2-rejilla**, con 5 correcciones de texto que se hacen antes de lanzar (no hace falta otra revisión)

## 1. Lo que he recalculado (programa mío, desde los JSON en bruto)

**Salman sin ruido, −60 pA** (`salman_v6_f2_{zona49,cerca49}_h-60_elegir_*`, dt 0,025 ms). La rama decide con el código de las dos pruebas, que es el mismo archivo a archivo.

| | Barridos con disparos | Disparos en 0,5 s | Pico − umbral: mediana (el 1.º) | Pico − base: mediana (el 1.º) |
|---|---|---|---|---|
| zona49 | 250 / 300 / 350 pA | 40 / 39 / 41 (intervalo entre disparos ≈ 7 ms) | **19,2 / 18,0 / 14,2** (43,2 / 34,8 / 35,2) | 26,7 / 25,0 / 22,3 (50,6 / 48,8 / 52,4) |
| cerca49 | desde 200 pA | 28–70 | 40,1 → 30,3 (57,9–61,2) | 47,1 → 37,9 (70,7–95,5) |

**Red, semilla 1:**
- zona49: 171 / 174 / 174 / **156 Hz** (la 115447);
- cerca49: 0 en las 4;
- reposo: 0 en las 8.

Coincide con el ingeniero.

## 2. Las bases de medida y la condición 2 de M3-06
- **R6 de la 3C** (`rasgosM3`, `D14_altura_soma`) mide **pico − base previa**; el dato es 29,1 ± 2 (8 disparos sueltos).
- **Salman** (`puntuacion_salman.py`) mide **pico − umbral**; el dato es 22,8 / 23,7 / 30,8 en las células que disparan, y los primeros disparos 22,8–41,4.
- **El «21–24 mV» del informe no es la mediana:** son los disparos 2.º a 5.º del tren. La mediana del barrido es **14–19 mV**, con trenes de 80 Hz (40 disparos en 0,5 s), y en un tren rápido la altura baja. Las células reales disparan mucho menos (F–I 0–11). Comparar la mediana del modelo con la real no compara lo mismo.
- **Lo justo es comparar disparo con disparo, y aislado:** el **primero** da 35–43 mV (pico − umbral), dentro del margen de los primeros reales (22,8–41,4). Así que **la membrana A no se come el disparo**, que es lo que preguntaba la condición 2: **se cumple y F1 no se reabre.** Lo que queda (trenes de 80 Hz y alturas bajas dentro del tren) es del sodio y de la F–I, no de la membrana.
- **¿Basta con 1 semilla?** Sí. Salman va **sin ruido**, así que no depende de la semilla, y la condición era una refutación, no una elección. La red con 1 semilla solo informa, como dice el informe.
- **El descarte del reparto cercano** se sostiene por Salman, que no depende de la semilla: pico − umbral con mediana 30–40, z ≈ +4…+6 frente a 25,8 ± 2,5, y además demasiado alto. **No** se sostiene por la red con 1 semilla. Hay que citarlo así (MISION §1: no se cierra nada «todo o nada» con 1 semilla).

## 3. La rejilla (§5): bien diseñada
- 3 × 3 valores (V½ dentro del margen biológico, con su demostración escrita; g_Na con margen para ampliar a 15 o 240). 3 semillas emparejadas en la red. La altura se mide desde la primera corrida. Regla de parada de M3-05.
- **Presupuesto: 56 de 70** (5 ya gastadas), con 14 de margen para ampliar el borde. Quedan sin gastar 14, menos de la mitad (35). Cumple la regla de cierre.
- La identificación está bien pensada: la red fija sobre todo g_Na (a −65, s∞ vale 0,94–0,99) y B-fiel fija sobre todo la V½ (a −45,3, h·s vale 0,23–0,52).

## 4. Correcciones antes de lanzar
1. **§4, punto 2:** cambiar «21–24 mV» por «mediana 14–19 mV en trenes de 80 Hz; el primer disparo, 35–43 mV, dentro del margen de los primeros reales (22,8–41,4)», y decir que la condición 2 se juzga con el primer disparo. Lo mismo para pico − base: 22–27 de mediana y 49–52 el primero, frente a 29,1 de la 3C, que son disparos sueltos. **Si el primer disparo de B-fiel sale ≈ 50 mV sobre la base, R6 fallará por alto**: se apunta como predicción.
2. **La F–I (C) entra en la regla de parada.** zona49 da 40 disparos en 0,5 s a 250 pA, y la real da 0–11. Es un |z| enorme, medido sobre la pieza. Los 8 Salman de la rejilla ya lo miden: añadirlo a «qué decide» (§5), junto a R6.
3. **La identificación con B-fiel tiene que decir qué observables usa:** R1 y R2 (estabilidad, la frontera estable/inestable) y R6. Y escribir que **R4 y R7 no se usan para elegir** (M3-05: la 3C es comprobación en R3–R8). Hoy «B-fiel fija la V½» no dice con qué número. Lo firma el matemático.
4. **La fila «(−44,5; 60) (i) ✗ ya refutada en la 1.1».** Eso se refutó con la membrana de la v2, no con la A. Hay que escribir «refutada con la membrana v2; aquí se vuelve a medir con la A». Es la misma regla de parada, pero sobre otra pieza.
5. **B-fiel con 1 semilla en los 5 puntos inestables:** vale para confirmar que fallan. Si alguno **se queda quieto** a −45,3, se le añaden 2 semillas antes de contarlo como estable. Sale del margen de 14.

## 5. Lo que hay que mirar al leer la rejilla (abogado del diablo)
- Con g_Na 30, el pico medio puede bajar a la banda solo porque responden menos Full: **A2-r y A2-g célula a célula siempre**, y el desglose de la 115447 semilla a semilla.
- Kdr está atado a 2,5·g_Na ⚪. Si la mejor sale con g_Na 30, su Kdr es la mitad. Esa es la otra mitad de la F–I: hay que decirlo en las condiciones de cualquier «no ha salido».

---

## 6. Revisión de la rejilla de (ii) (2026-11-28 20:50; `m3-f2-sodio.md` §8, commit ef3cfc6)

### Veredicto: **OK REVISOR F2-ii, con 3 condiciones.**
- Se puede correr g_Na 45 en V½ −44,5.
- **Pero (ii) no se cierra citando R1.** Tampoco se empieza (iii) ni (iv) hasta corregir el ruido del montaje de B-fiel (§6.3).

### 6.1 Recalculado (programa mío, desde los JSON en bruto)

**Red, V½ −44,5, semillas 1–3, pico por Full:**

| g_Na | 7178 | 58146 | 110077 | 115447 | A2-m (pico de la curva media) | Reposo |
|---|---|---|---|---|---|---|
| 30 | 27 / 26 / 27 | 13 / 13 / 13 | 13 / 13 / 13 | 13 / 0 / 13 | **14,5** | 0 |
| 60 | 152–161 | 128–177 | 155–180 | 174–177 | **162,9** | 0 |
| 120 | | | | | **90,8** | hasta **139 Hz** → A1 ✗ |

Coincide con §8. Con g_Na 30, A2-r falla porque 3 de las 4 Full solo dan un disparo (13 Hz).

**B-fiel: solo hay manera b (corriente constante)** en los 9 puntos. No se ha corrido la manera a (sello) en la rejilla.

### 6.2 ¿R1 falla por la pieza o por el ruido? **Sobre todo por el ruido del montaje**, con los datos:
- **Sin ruido,** los puntos estables se quedan quietos a −45,3 mV: 0 disparos en la rampa y en la espera. Son −49,5·30 y −44,5·30, y −39,5·30 da 12 disparos.
- **El ruido de entrada se ha recalibrado para la membrana A:** 2,86–3,10 nS, frente a 1,60 nS en la Fase 1. Se calibra para que dé 1,5–1,7 mV de DE **a −65**.
- **A −45,3,** la DE antes del escalón en los puntos estables es de **2,6–6,5 mV por semilla** (−49,5·30: 2,58 / 2,64 / 3,41; −44,5·30: 3,46 / 4,04 / 5,16). La real es **≈ 1,4** (lector 0.8).
  - Parte de eso son disparos dentro de la ventana, y otra parte es que cerca del umbral la célula amplifica el ruido.
  - Pero en las dos causas el ruido de entrada es el ⚪ del montaje, no la pieza.
  - Y esos puntos dan **46–107 disparos en la espera de 20 s**.
- **Conclusión:** con este ruido, **R1 fallará con cualquier pieza de sodio sobre la membrana A.** Cerraría opciones por el montaje.

**Que en (ii) no cambia nada:** ningún punto se salva por R1. g 30 cae por A2-r y A2-m, g 60 por A2-m, F–I y R6 de Salman, y g 120 por A1. Todos con |z| > 3 sin contar R1. Por eso **la decisión sobre los 9 puntos se sostiene.**

### 6.3 Condiciones
1. **El montaje del ruido de B-fiel** (técnico; va aparte en el presupuesto y se declara como calibración ⚪ en `ESTADO-3.md`):
   - el ruido de entrada se calibra para que la DE del soma **a −45,3 y con el sodio bloqueado** (TTX, que `bfiel.js` ya corre) sea ≈ 1,4 mV;
   - D13 no es una exigencia de §2.1, así que se puede calibrar con ella (§4.3);
   - **sin esto no se lanza ni (iii) ni (iv).**
2. **g_Na 45** (7 corridas, 64 de 70): es un relleno legítimo. La mejor está **dentro** de la rejilla, no en el borde, y es un valor interior para ver el salto. Las 3 semillas de B-fiel van **con el ruido de la condición 1**. Si se puede, una semilla más con el ruido de ahora, para comparar (65 de 70).
   - Con un solo valor basta para cerrar (ii): ya hay 3 valores en cada eje, el mejor no está en el borde y se ha gastado más de la mitad.
   - Pero el salto de 15 a 163 Hz entre 30 y 60 dice que **la respuesta a g_Na es un interruptor.** Aunque g 45 cayera en la banda, sería frágil. Si pasa, hay que dar la sensibilidad (A2-m con ± 10 % de g_Na, por cuenta o con una corrida del margen).
3. **La frase de cierre de (ii):** «Lo que bloquea» **no puede ser «R1 con ruido»**. Hay que poner:
   - A2-m con salto (interruptor respecto a g_Na) entre 30 y 60;
   - la F–I fuera y R6 de Salman alto con g ≥ 60;
   - A1 con 120;
   - y **R6 de B-fiel bajo en todos** (pico − base 4–13 mV frente a 29,1). Ese rasgo decide (M3-05) y falta en la tabla de §8.

   En las condiciones: ruido ⚪ del montaje 2–4 veces el real a −45,3; Kdr atado; solo la manera b.

### 6.4 Abogado del diablo
- R6 de B-fiel bajo (4–13 mV) en los 9 puntos, mientras R6 de Salman sale bien con g 30 (22–24). En B-fiel la célula parte de −45,3, con menos sodio disponible, y en trenes. **Hay que medirlo otra vez con el ruido corregido antes de leerlo como fallo de la pieza.**
- La manera a (sello) no se ha corrido en (ii). En la Fase 1 dio el ruido más cercano al real (1,39 mV). Con la condición 1 deja de ser decisiva, pero si el ruido no se puede calibrar bien, la manera a es la comparación de reserva.

---

## 7. g_Na 45 y cierre de (ii) (2026-11-28 21:11; `m3-f2-sodio.md` §9.1, commit 5270faf)

### Veredicto: **OK REVISOR g45 / cierre de (ii)**
- **(2) sí:** se cierra (ii) con «no ha salido» y se pasa a (iii)/(iv) desde g45 / −44,5.
- **(1) no:** la sensibilidad a ± 10 % no cambia el cierre y pasaría el tope. (ii) se queda en 66 de 70.
- Antes de escribir el cierre hay **4 correcciones**.

### 7.1 Recalculado (programa mío, desde los JSON en bruto)

**Bloque A, g45, semillas 1–3** (`integrar_f2r_0_g45_*`, commit 3e0e1a9):

| Full | Pico s1 / s2 / s3 (Hz) | Disparos en 0–1 s del olor | Reposo |
|---|---|---|---|
| 7178 | 73 / 73 / 73 | 7 / 7 / 7 | 0 |
| 58146 | 75 / 75 / 75 | 7 / 7 / 7 | 0 |
| 110077 | 75 / 75 / 75 | 7 / 7 / 7 | 0 |
| 115447 | 83 / 72 / 78 | 8 / 7 / 7 | 0 |

- Pico de la curva media: **74,7 Hz** (a los 54 ms). Coincide con el ingeniero.
- **Lo que esconde la tabla:**
  - cada Full da **una ráfaga de 7 disparos a ≈ 100 Hz** entre los 18 y los 100 ms del olor, **y después calla el resto del segundo**;
  - la ráfaga es igual en las 3 semillas (± 3 ms) y casi idéntica en 58146 y 110077.
- Es el «interruptor» de S3 (ráfaga y silencio), solo que más corto. El A2-m en banda sale de que **7 disparos en ≈ 75 ms dan 75 Hz con la Hanning de 150 ms**.
- **A2-g = 1,04** (por semilla 1,12 / 0,97 / 1,05). Cumple por la regla z (z ≈ +1, banda 0,4–1,0). Pero **no** es lo que A2-g quiere decir («la que menos entrada recibe responde menos»): la 115447 da la misma ráfaga que las demás.

**Salman, g45 (sin ruido):**
- disparos: 13 / 19 / 26 a 250 / 300 / 350 pA, frente a un máximo real de 9 / 10 / 11 → **la F–I falla**;
- altura del 1.er disparo (pico − umbral): 39,0 / 28,7 / 28,8 mV; la mediana del tren, 15,0 / 14,3 / 10,8.

**B-fiel con el ruido nuevo** (calibrado con TTX, 2,15–2,22 nS):

| Punto | R1 (disparos antes del escalón) | Disparos en la espera | **R6 según la regla** (`D14` = media de los disparos del escalón) | 1.er disparo |
|---|---|---|---|---|
| g30 | 3 | 72 | 8,6 | 27,1 |
| g45 | 4 / 4 / 15 | 121 / 98 / 92 | **16,6 / 12,9 / 17,5** | 32,2 / 24,0 / 19,0 |
| g60 | 6 | 111 | 8,1 | 11,5 |

### 7.2 Correcciones (en `m3-f2-sodio.md` §9.1 y en `tolerancias.json`)

1. **R6 de Salman, «z +3,02»: compara cosas distintas.**
   - Pone el **1.er disparo** del modelo (39,0) frente a la **media de los disparos** reales (25,8 ± 4,4, `R6_salman` en `tolerancias.json`).
   - Comparando lo mismo con lo mismo:
     - 1.er disparo contra 1.er disparo real (41,4 / 25,4 / 22,8; media 29,9, DE 9,9): z ≈ +0,9;
     - mediana contra mediana (15,0 frente a 25,8 ± 4,4): z ≈ −2,4.
   - **En ninguna de las dos sale +3,02.**
   - Y MISION §2.1 C dice que la altura de Salman **solo informa** (pocas células disparan). En M3-06 la puse yo como **refutación de la membrana** (que no se coma el disparo: cota baja), no como regla de parada por arriba. **Mi condición se usó más allá de su intención: la corrijo aquí.**
   - Cambio: `R6_salman` = la misma medida en el dato y en el modelo; solo refuta por abajo; por arriba, informa.
2. **R6 de B-fiel:** la regla (`rasgosM3`, `D14_altura_soma`) es la **media de los disparos del escalón**, como el dato (media de 8 disparos sueltos).
   - En g45 da 16,6 / 12,9 / 17,5 frente a 29,1 ± 2: **FALLA** (z ≈ −6).
   - Lo de «el 1.º disparo cumple en 2 de 3» no es la regla. Se puede decir como explicación (los disparos de un tren son más bajos), pero no como veredicto.
3. **R1 con el ruido corregido sigue fallando,** y en g30 con 1 semilla también: 72 disparos en la espera aunque sin ruido estaba quieta.
   - **Esto corrige mi §6.2:** con el ruido real (1,4 mV con TTX), R1 falla igual. **Es de la pieza:** el margen hasta el umbral a −45,3 es pequeño. No es del montaje.
   - Para (iii)/(iv) ya no hay excusa de montaje: R1 cuenta.
4. **El cierre tiene que decir lo de §7.1:** la «respuesta graduada» **no** sale. g45 es una ráfaga fija de 7 disparos en cada Full, también en la que recibe menos. El bloque A se cumple con la regla, pero **por la cuenta de disparos de la ráfaga, no por una respuesta graduada.** No se presenta como «la Full responde como la real».

### 7.3 Sobre las dos propuestas del director
- **(1) Sensibilidad 40,5 / 49,5 (6 corridas, 72 de 70): no.**
  - g45 ya no «cumple» por la regla de parada: tiene la F–I fuera y B-fiel inestable incluso sin ruido, con |z| > 3 medidos sobre la pieza. La sensibilidad no cambia el cierre.
  - Pasarse del tope por un dato que solo informa no está justificado (regla 4.11).
  - Es más, la sensibilidad se puede predecir sin simular: con ± 10 % de g_Na la ráfaga ganará o perderá disparos (6–8), y A2-m pasará por ≈ 65–85 Hz.
  - Se mide en F4 sobre el candidato final.
- **(2) Cerrar (ii) y pasar a (iii)/(iv) desde g45 / −44,5: sí.**
  - **Regla de cierre:** 3 × 3 valores más el punto interior 45; la mejor no está en el borde; se han gastado 66 de 70.
  - **Frase de cierre:** «no ha salido con la V½ de la inactivación lenta en −49,5…−39,5 y g_Na 30–120 (+ 45 en −44,5)».
  - **Condiciones:** membrana A (1,0 / 50); sodio en toda la zona; Kdr = 2,5·g_Na ⚪; reposo −65; sin potasios de reposo; ruido de B-fiel calibrado con TTX a 1,4 mV ⚪; **solo la manera b** (corriente constante); 3 semillas en la red; R6 de B-fiel con la definición de la regla.
  - **Lo que lo tumba:** F–I (Salman), estabilidad a −45,3 (R1 y R2), R6 de B-fiel y la falta de respuesta graduada (la ráfaga fija).
  - **Para (iii) y (iv), escribir antes la predicción** de la duración de la ráfaga y de A2-m. (iii) cambia la s1, que es la que corta la ráfaga: si la ráfaga dura más, A2-m sube. (iv) KCNQ ataca la inestabilidad a −45,3 y la F–I. **Que A2 no se pierda por el camino:** se mide desde la primera corrida.

---

## 8. (iii) y diseño de (iv) (2026-11-28 21:23; `m3-f2-sodio.md` §10–11, commits 37554af y b4b5f9b)

### Veredicto: **OK REVISOR iii/iv, con 2 condiciones que no gastan corridas.**

### 8.1 Recalculado
`SINS1=1 VS=-45.3 node ingenieria/m3_estabilidad.js candidatos/f2r_0_g45/parametros.json auto …` + `m3_estabilidad.py`, con nice y timeout (18 s en el servidor):
- 1 371 estados; residuo 2,6·10⁻¹⁰; I = 179,4 pA;
- **autovalor máximo +0,09652 /ms, real** (frecuencia 0);
- igual que `autovalores_iii.jsonl`.

**Es una silla:** la curva I–V tiene pendiente negativa en −45,3. No es una oscilación. Cuadra con lo que hizo g45 sin ruido: se va a −47,7 mV (R2 z ≈ −4,8).

### 8.2 (iii): ¿basta la demostración? ¿«No puede» o «no ha salido»?
- **El razonamiento está bien:**
  - el modo inestable es de ≈ 11 ms (sodio rápido y potasio), mucho más rápido que s1 (161–480 ms);
  - cambiar s1 lo empeora un poco (+0,087 → +0,097);
  - la cuenta lineal ha acertado 5 de 5 en la rejilla.

  Es una demostración, no una predicción, y la regla de cierre la acepta en vez de gastar la mitad del tope.
- **Pero solo cubre la manera b** (corriente constante): `m3_estabilidad.js` no tiene opción de sello. Una silla en corriente constante puede **estabilizarse con una conductancia en paralelo** (la manera a) si esa conductancia es mayor que la pendiente negativa. En Wang no llegaba (−78 MΩ frente a 2,2 nS de sello), pero **en g45 no está calculado**.
- **Condición 1:**
  - antes de escribir «no puede», añadir el sello (g·(0 − V) en el soma) al guion y calcular los autovalores de las 4 variantes con la manera a. Son segundos;
  - si las dos maneras dan inestable, la frase queda «**no puede salir con (iii) porque** el reposo a −45,3 es inestable por un modo de ≈ 11 ms en el que s1 no entra (demostrado con la estabilidad lineal; condiciones: membrana A, g_Na 45, Kdr 112,5, V½ −44,5, reposo −65, sin potasios de reposo, **maneras a y b**, desde g45)»;
  - si la manera a fuera estable, no se puede decir «no puede»: (iii) se corre con la manera a.
- **0 corridas, sin las 2 informativas: de acuerdo.** F3 ya quita y pone s1 sobre la mejor, y la duración de la ráfaga se verá allí.

### 8.3 (iv): diseño y regla de cierre: bien
- **Valores:**
  - con g45, KCNQ {0 (ya corrido), 1,6, 3,2};
  - con g60, {0 (de (ii)), 3,2, 4,8}.

  Son 3 por serie. El borde de arriba (4,8) se amplía si la mejor cae ahí: quedan 12 corridas.
- **Presupuesto:** 28 de 40, más de la mitad.
- La tabla de la regla 4.9 está hecha antes (estabilidad, margen y umbral desde −65), y la predicción, escrita con lo que la tumba.
- **El compromiso que se va a ver** (más margen a −45,3 = umbral más alto desde −65) está escrito antes. Bien.
- **Condición 2:** para cada punto de (iv), los autovalores **con las dos maneras** antes de lanzar (0 corridas). B-fiel se corre en la manera que salga estable; si salen las dos, la b como hasta ahora y la a con 1 semilla de margen.

  Así la regla de parada no tira un punto por R1 o R2 cuando la otra manera del protocolo lo tendría quieto (MISION B-fiel: las dos maneras).
- La firma del biólogo va antes de lanzar (KCNQ ⚪: curva de HEK, sin densidad medida en LN).
- **Al leer:**
  - el KCNQ baja la R a −65 (de 82 a 70 MΩ). Hay que dar R y τ de Salman otra vez, por construcción frente a lo nuevo;
  - A2-r y A2-g célula a célula, por si la ráfaga se acorta tanto que alguna Full deja de responder (lo predice 45 · 3,2).

---

## 9. Cierre de F2 entera (2026-11-28 21:54; `m3-f2-sodio.md` §10.1, §11.1–11.3; `banco/registros/m3/f2_iv.md`)

### Veredicto: **OK REVISOR cierre-F2.** (iii) y (iv) se cierran, y se pasa a F3–F4 con g45 · KCNQ 1,6. Hay 2 correcciones de texto.

### 9.1 Recalculado (programa mío, desde los JSON en bruto)

**R1 (la discrepancia con el banco).** Es `D2_disp_antes` con `D2_ventana_s` = 1, el último segundo antes del escalón, en g45 · 1,6:
- manera b: **12 / 10 / 21** disparos; manera a: **12**;
- en los 1,8 s: 28 / 18 / 34 y 32;
- en los 20 s de espera: 331–348.

**R1 FALLA**, con las dos maneras. La lectura del banco («R1 ✓») está mal y hay que corregirla en `f2_iv.md` o donde se escribiera. En el resumen de `resumen_f2r.js` no hay campo R1.

**Red, g45 · 1,6, célula a célula y semilla a semilla:**
- cada Full da **12–15 disparos entre los 21 y los 175 ms** del olor y **ninguno pasados los 200 ms**, en las 12 combinaciones de célula y semilla;
- los picos van de 84 a 110 Hz. Coincide con el ingeniero.

### 9.2 Las preguntas
**(a) ¿Cumple el objetivo de F2 de MISION?** Sí, **a la letra**:
- A2-r: las 4 Full responden en 3 de 3;
- A2-g: 0,96, dentro de 0,4–1,0;
- robustez: el KCNQ no cambia h·s; la V½ −44,5 da −1,7 / +1,2 % con ± 3 mV, por debajo del 10 %.

**No cumple la regla de parada del equipo (M3-05)**, porque R1, R6 de B-fiel y la F–I tienen |z| > 3 medidos sobre la pieza. Hay que escribir las dos cosas, sin mezclarlas: «cumple el objetivo de F2 de la misión; no lo cumple con la regla de parada M3-05».

**(b) ¿Sigue siendo una ráfaga fija?** **Sí.**
- Es una ráfaga más larga que la de g45 (12–15 disparos frente a 7, hasta ≈ 160 ms en vez de 100), pero sigue siendo **ráfaga y silencio**: 0 disparos pasados los 200 ms en todas las combinaciones.
- La 115447 da lo mismo que las otras (12–15) aunque recibe un 13–17 % menos de entrada.
- A2-g 0,96 cumple por la regla z, pero **la respuesta no es graduada**: es la cuenta de disparos de una ráfaga casi fija. Va en el informe y en RESULTADO, con esas palabras.

**(c) ¿Cerrar (iv) con «no ha salido…» y pasar a F3–F4 con g45 · 1,6?** **Sí.**
- **Regla de cierre:**
  - 3 valores por serie (g45: KCNQ 0, 1,6, 3,2; g60: 0, 3,2, 4,8);
  - la mejor (1,6) está **dentro**, no en el borde;
  - se han gastado 32 de 40.

  F2 lleva 98 de 150.
- **Frase:** la del ingeniero (§11.3), con estas condiciones: membrana A; V½ −44,5; Kdr 2,5·g_Na ⚪; KCNQ con la curva de HEK ⚪; reposo −65; ruido calibrado con TTX ⚪; maneras a y b; 3 semillas.
- Además hay que añadir que **R1 depende del ruido ⚪** (1,4 mV con TTX): el margen hasta el umbral está dentro de 1–3 σ.
- MISION permite pasar a F3–F4 con la mejor («si ninguna opción da A2-r… con la mejor»), y aquí la mejor sí da A2-r: con más razón.

**(d) Segundo finalista:** propongo **g45 sin KCNQ** (`f2r_0_g45`). Es la segunda mejor de F2 que da A2-r: cumple el bloque A entero (A2-m 74,7).
- **Ventaja:** con g45 · 1,6 forma **una pareja que solo se diferencia en el KCNQ**. La elección emparejada de la Fase 3 dirá qué aporta esa pieza.
- **Lo que hay que saber de antemano:** g45 es inestable a −45,3 incluso sin ruido, así que en B-fiel perderá por construcción.
- V9-A de la v2 no vale: falla A2-r (la 115447 calla en 17 de 20).

### 9.3 Correcciones
1. **`banco/registros/m3/f2_iv.md`** (o la nota del banco): R1 ✗, con 12 / 10 / 21 (b) y 12 (a) disparos en el último segundo.
2. **El cierre de F2** (`m3-f2-sodio.md` §11.3 y el informe a Alberto) dice «ráfaga y silencio, no graduada» al hablar del bloque A, y separa **el objetivo de la misión (cumplido)** de **la regla de parada M3-05 (no cumplida)**.
