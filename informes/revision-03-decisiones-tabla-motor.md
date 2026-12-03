# Revisión 03 — Decisiones del PLAN §4, tabla de dianas del banco, motor del técnico y pieza E

*Revisor del Equipo Full, 21/11/2026, 23:07 (hora del servidor). Solo lectura: no he corrido nada. He leído `informes/PLAN.md` §4, las notas del director (nS, cfix, umbral, seki, escalon, examen2), `informes/tabla-dianas.md`, el `diff` entre la copia `equipo/motor/flybrain-real.js` (23:02) y el motor real, `motor/igualdad.js`, `DIARIO.md` y `lecturas/pieza-E-shaker.md`. Las cuentas de E y de R son mías, a mano, con las curvas del motor.*

**Marcas:** 🟢 medido y escrito · 🟡 leído de figura · ⚪ supuesto. **Siglas:** Full = lLN2F_b (neurona 7178, interneurona local de GABA) · R = resistencia de entrada · A = potasio por calcio · B = KCNQ · C = inactivación lenta del sodio · E = potasio rápido tipo Shaker · F = inactivación rápida del sodio · OU = ruido con memoria · CAL = diana de calibración · COMP = diana de comprobación · p5/p95 = percentiles 5 y 95 de las semillas.

---

## 0. Resumen

| N.º | Asunto | Veredicto |
|---|---|---|
| 1 | Fuga pasiva calculada para que R 630 sea la TOTAL | **Aprobada**: es una cuenta, no un ajuste, con 3 condiciones (§1.1). Con B = 0 y E 0,55 nS casi no cambia nada: la doble cuenta que queda es la de A. |
| 2 | Umbral base calibrado con Seki | **Aprobada con condiciones** (§1.2). Mejor que dejar −40 escondido, pero con el margen ±1 desviación (−43 a −27) D10 deja de discriminar. Exijo el error de la media, el protocolo exacto de Seki y prohibición escrita de elegir un punto del margen mirando D7–D10. |
| 3 | A = 3,97 nS «de la prueba 29b» | **Aprobada como provisional, NO como calibrada** (§1.3): la 29b se hizo con B al 19 %, E × 1,9 y con una diana mal medida (−0,3; con la misma regla en los dos, −0,54). Hay que repetir la calibración de A con el montaje corregido. |
| 4 | R 592 frente a 630 («duda para Alberto») | **Retiro mi cifra de 592**: la calculé con el borde inferior del trazo (−24,4). Con la mitad del trazo, igual en la meseta y antes del escalón, sale **R ≈ 605–619 MΩ** (§1.4). La duda baja a ≤ 4 %. |
| 5 | Tabla de dianas del banco | **Firmada con 6 condiciones** (§2). La más importante: la parte de voltaje de D17 no es comprobación (V0 −63 es dato de entrada). |
| 6 | Motor del técnico: igualdad | **NO comprobada para la copia actual** (§3): el IGUALDAD_OK del diario (23:00) es ANTERIOR a los cambios (copia modificada a las 23:02). Hay que repetirla. |
| 7 | Opciones nuevas | nS: bien hecha. Segmento: un fallo (con `dibujar` el sodio se inactiva dos veces en cada disparo). **C absoluta y fuga calculada: todavía no están en el código.** |
| 8 | E sobre toda la membrana | **Incompatible tal como está el motor** (§4): 24,4 nS puestos en la parte cercana serían ≈ 3 veces toda la conductancia de la célula al empezar el escalón y romperían D4. En la meseta las dos versiones son compatibles con R 630 (E se inactiva). |

---

## 1. Decisiones del PLAN §4

### 1.1 Fuga pasiva calculada para que 630 MΩ sea la R TOTAL — aprobada

- **No es un ajuste:** se despeja una sola cantidad (la fuga pasiva) para cumplir una decisión de Alberto ya tomada (R 630 total) y una diana ya EXIGIDA (D3). No se mira ningún disparo.
- **Cuánto cambia (cuentas mías con las curvas del motor):**
  - E (0,55 nS) en la meseta casi no conduce más que en reposo: apertura m·h = 0,0096 a −63 y 0,0087 a −23 (inactivado). Aporte ≈ 0.
  - B = 0 (caso principal): aporte 0. Con B 10 % (0,125 nS): apertura 0,056 → 0,385, o sea +0,04 nS frente a 1,59 nS de la célula (2,6 %).
  - A solo conduce tras los disparos: en una prueba sin disparos aporta 0.
  - **Conclusión:** con el montaje corregido la fuga calculada sale casi igual a la de hoy. La doble cuenta grande venía de B al 19 % y de A inflada, ya corregidos.
- **Condiciones:**
  1. Calcularla en el estado escrito en el PLAN (escalón sin disparos, con la fuga del sello, en la meseta) y escribir el número con su cuenta. Con 40/50/60 pA se recalcula cada vez (R × I fijo).
  2. En el motor, R fija la unión entre las dos partes (con τ y capacidades fijas): cambiar la fuga pasiva cambia esa unión y, con ella, la forma de la subida (D4). Hay que decirlo y medir D4 después, sin tocar nada si se mueve.
  3. Con el segmento (H1), la R de entrada incluye la rama del segmento (el técnico ya la calcula en `segmento(i).R_entrada_MOhm`): la fuga debe calcularse con el segmento puesto, no antes.
- Lo que la fuga calculada NO arregla: los disparos reales de la meseta abrieron algo de A. La R de Barth-Maron, si es «total», incluye ese A medio. El efecto es pequeño (A × 0,5 baja la meseta ≈ 1 mV); se informa, no se corrige.

### 1.2 Umbral base calibrado con Seki — aprobado con condiciones

**Comparación:**

| | −40 declarado CAL de la Fig. 3B/3C | Umbral calibrado con Seki |
|---|---|---|
| De dónde | «callada a −46» (3C, ya con el sodio algo inactivado) + «ráfaga por encima de −40» (3B, olor, en la red) | Umbral efectivo medido 🟢 de otra clase (NP2426_class1), en otra preparación |
| Qué gasta | D2 (y deja dudas de doble cuenta con F/C a −46). **No gasta D10**: −40 no se eligió por el número de disparos. | X1 (ya no sería examen) |
| Supuestos ⚪ | lectura cualitativa de la figura | clase no emparejada; corrección de −13 mV deducida (el texto no habla de unión) ; definición «voltaje medio del trazo» |
| Riesgo | elegido con la misma célula que se comprueba | margen tan ancho que D10 deja de discriminar |

- Mi corrección a lo que dije en la revisión 01: «renunciar a D10» solo hacía falta si el umbral se eligiera por el número de disparos. Declarar −40 como CAL de la Fig. 3B/3C gasta D2, no D10.
- **La calibración con Seki la acepto** porque usa un dato externo y deja intactas D7–D10. Condiciones:
  1. **Margen:** Seki da media ± desviación (−22,2 ± 7,9, n = 4–6). Para calibrar una MEDIA se usa el error de la media: ± 7,9/√4 ≈ ± 4,0 → **−39 a −31 corregido** (centro −35). El margen ±1 desviación (−43 a −27) se informa como secundario. Con el ancho (prueba 31: de 27 a 0 disparos) cualquier resultado de D10 «cabe»: eso no es una comprobación.
  2. **Prohibición escrita:** dentro del margen no se elige ningún punto mirando D7–D10. Si se informa una tabla por umbral, la conclusión se saca del margen entero.
  3. **Protocolo de Seki exacto** (Seki 2010, métodos 🟢): cerebro aislado (sin la red: sin el ruido OU de la Fig. 3C, que es in vivo; escribir antes qué ruido se usa, yo propongo ninguno y, como secundario, el de D13), célula llevada a −50 sin corregir (≈ −63) con corriente, escalones de 3 s cada 11 s, crecientes de forma que muevan 5–10 mV; umbral = voltaje medio, en el SOMA, del primer trazo con disparo.
  4. **Se recalibra con cada cambio de piezas** que muevan el umbral efectivo (C absoluta, segmento H1): el umbral base es una correspondencia, no un número fijo.
  5. Correr también −40 como referencia, sin elegir.
- Aviso: si Seki SÍ hubiera corregido la unión (no consta ni en un sentido ni en otro), el efectivo sería −22 y con la prueba 28 la Full no dispararía. Informarlo como límite.

### 1.3 A = 3,97 nS «de la prueba 29b» — provisional

- La cuenta es correcta: rho 2,5 × 1000/630 = 3,97 nS, ≈ 4,17 nS originales (0,95).
- Pero la 29b se calibró: (a) con B al 19 % y E a 1,05 nS (inflados); (b) sin ruido; (c) contra −0,3 mV, que con la misma regla en la real y en el modelo es **−0,54** (banco, tabla §5.2). Con −0,54 ± 0,5, los valores de la 29b que caben son A × 0,5 a × 0,7 (−0,13 · −0,45 · −0,97), centro ≈ × 0,6 (≈ 4,8 nS).
- **Exijo:** repetir la calibración de A con D5 medida con la regla común, con el montaje corregido (B = 0, E 0,55, C la que se adopte), declarada antes, y dar A como **margen** (los valores que caben), no un punto. Mientras tanto 3,97 nS vale como valor provisional; no se dice «calibrada».

### 1.4 R 592 frente a 630 — corrijo mi cifra

- La cuenta de 592 MΩ de la revisión 01 usaba −24,4, que el banco ha visto que es el **borde inferior** del trazo. Con la mitad del trazo (la misma lectura en todo):
  - D1 −45,0 y D3 −23,4: fuga = 45/(18/R) = 2,5 R; R efectiva = R·2,5/3,5 = 0,714 R = (21,6 mV / 50 pA) = 432 → **R ≈ 605 MΩ**.
  - D1 −46 y D3 −23,4: 0,730 R = 452 → **R ≈ 619 MΩ**.
- La diferencia con 630 es ≤ 4 %. Propongo quitar la duda a Alberto o dejarla como nota menor, y **usar la misma lectura (mitad del trazo) en D1 y D3**: hoy la fuga del banco se calcula con −46 y la tabla mide −45,0.

---

## 2. Tabla de dianas del banco (`informes/tabla-dianas.md`) — FIRMADA con 6 condiciones

El método es bueno: la figura se lee igual en la real y en el modelo, los márgenes se dan antes, y el criterio (real dentro de p5–p95 de 30 semillas) es honesto para una sola célula. Condiciones antes de la primera prueba nueva:

1. **D17, parte de voltaje: no es comprobación.** V0 = −63 es dato de entrada y el criterio pide −62,5 … −59,5: falla por construcción (o se aprueba si algo despolariza). O se deja solo «0 disparos en reposo» como COMP, o se decide V0 (−61 🟡 de la Fig. 3B) como dato antes de puntuar.
2. **Pluma (grosor del trazo dibujado):** es una decisión de lectura que cambia D6 y D13. Antes de puntuar: (a) estimar el grosor del trazo de la real en un tramo sin disparos; (b) fijar PLUMA con eso; (c) **recalibrar el ruido OU con esa misma lectura** (D6 medida igual da sd 1,71, no 1,87: el ruido actual está ≈ 9 % alto). Recalibrar D6 con la lectura correcta es legítimo (es su CAL), siempre antes de mirar disparos.
3. **D1 y la fuga:** una sola lectura (−45,0 con la mitad del trazo) para la diana y para calcular la fuga. Hoy el banco calcula la fuga con −46.
4. **D5 queda con −0,54** (regla común). Cualquier recalibración de A se hace con ese valor (§1.3).
5. **Muchas dianas a la vez:** con 10 COMP y un intervalo p5–p95, por puro azar puede fallar ≈ 1 aunque el modelo sea bueno. Informar cuántos fallos se esperan por azar y no tumbar un candidato por un único fallo marginal sin repetirlo con más semillas.
6. **Cada puntuación lleva su escalón** (40/50/60 pA con R × I fijo) y el aviso de la escala de tiempo (barra de 6 s, decisión de Alberto; el pie dice 3 s).

También apruebo: exclusión ± 60 ms alrededor de los disparos y márgenes ± 0,5 mV / ± 0,02 s (decisiones de lectura iguales en los dos lados); D12 como «+1,0 mV antes del disparo respecto a la meseta»; D14 fuera de la puntuación hasta que el motor dibuje el disparo; D15 como COMP (la real baja a −50,6/−52,5 tras el escalón, por debajo del −45 de partida: es una diana buena para A y la bomba D, que no se han ajustado con ella).

---

## 3. Motor del técnico

### 3.1 Igualdad
- El diario (23:00) dice IGUALDAD_OK, pero la copia del motor se modificó a las 23:02 (opción nS, segmento, registro) e `igualdad.js` también a las 23:02. **La igualdad de la copia actual no está demostrada.** Hay que repetirla y guardar el registro (`motor/igualdad.log`), con la hora.
- La igualdad solo prueba «apagado = igual». Hace falta además probar «encendido = lo que dice el texto» (abajo).

### 3.2 Opción nS (A.nS, B.nS, E.nS, E.capacidad) — bien hecha
- `rho = nS × R / 1000` y el motor usa `x · 1000 / R` → la conductancia es exactamente nS. ✔
- Prueba que pido: A.nS 3,97 con R 630 debe dar los MISMOS disparos que rho 2,5 (± el redondeo de 3,97); E.nS 0,5535 igual que nSporPF 0,041 con la parte cercana.

### 3.3 Opción segmento — un fallo con `dibujar`
- Las ecuaciones de los tres compartimentos y la R de entrada (`g1 + serie(gc, g2) + serie(gs, gl)`) están bien.
- **Fallo (solo con `dibujar: true`):** al disparar, F y C ya se actualizan como «1 ms a +20 mV» (`spF`, `spCf`). Después, durante `msDisparo`, el segmento se queda fijo en vDisparo y `relaxF`/`relaxC` se llaman con `us` = +20 → **el sodio pasa dos veces por el disparo** (F se inactiva ≈ 13 % más por disparo). Con `dibujar: false` no pasa. Arreglo: no relajar C y F mientras `t < segPico`, o no aplicar `spF`/`spC` cuando se dibuja.
- El soma aparte con segmento: el propio técnico avisa de que contaría dos separaciones; apagarlo (huella < 0) cuando haya segmento.

### 3.4 C absoluta y fuga calculada
- **No están en el código** (busqué en el `diff`: solo nS, segmento, registro y `setCurrentEn`). No puedo aprobar lo que no existe; lo revisaré cuando el técnico las escriba.

---

## 4. E sobre la parte cercana o sobre toda la membrana

- **Origen:** Peng y Wu 2007 normalizan «to membrane capacitance» de la célula entera, en neuronas de cultivo (casi todo soma) 🟢 (`lecturas/pieza-E-shaker.md`). Así que 0,041 nS/pF es una densidad por superficie total.
- **Cuentas (curvas del motor: activación −12,1/11, inactivación −40/5):**

| Estado | Apertura m·h | E parte cercana (0,55 nS) | E toda la membrana (0,041 × 594,7 = 24,4 nS) | Conductancia de toda la célula (1/630 MΩ) |
|---|---|---|---|---|
| Reposo −63 | 0,0096 | se descuenta (ya está en R) | se descuenta | 1,59 nS |
| Antes del escalón −46 | 0,034 | +0,01 nS | **+0,59 nS** (+37 %) | |
| Primeros ms del escalón (h aún 0,77; parte cercana a −30 … −23) | 0,13–0,21 | +0,07–0,11 nS | **+2,8–4,8 nS** durante ≈ 45 ms | parte cercana ≈ 1,85 nS (fuga 0,2 + unión 1,65) |
| Meseta −23 (inactivado) | 0,0087 | ≈ 0 | ≈ −0,02 nS | |

- **Veredicto:**
  1. **En la meseta las dos son compatibles con R 630 total:** E se inactiva y vuelve casi al valor de reposo.
  2. **Toda la membrana, tal como está el motor (E solo en la parte cercana de 13,5 pF), es incompatible:** al empezar el escalón añadiría 3–5 nS a una parte cuya conductancia total es ≈ 1,85 nS y cortaría la subida «de golpe» unas 2,5–3,5 veces (rompería D4, que es estructural). Además meter la densidad de toda la célula en 13,5 pF es poner allí 1,8 nS/pF, 44 veces la densidad medida: no es físico.
  3. Repartida de verdad por toda la membrana haría falta E también en la parte lejana (pieza que el motor no tiene) y recalcular la fuga del sello a −46 (E sumaría +37 % de conductancia ahí).
  4. **Por tanto:** 0,55 nS en la parte cercana es la única opción coherente con el motor actual; es ⚪ y probablemente se queda corta para la célula entera. La opción `E.capacidad = 'total'` que ya ha programado el técnico **no debe usarse** mientras E solo actúe en la parte cercana.

---

## 5. Lo que no he podido comprobar
- No he corrido igualdad ni ninguna prueba (no experimento).
- No he medido el grosor del trazo en la figura.
- Las cuentas de E son de estado estable con las curvas del motor; la dinámica fina la dirá el banco si se prueba.
