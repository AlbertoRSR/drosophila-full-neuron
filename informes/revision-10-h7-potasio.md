# Revisión 10 — PLAN §10.13: H7 como ruido de conductancia del potasio; ¿D13 queda gastada?; EK −90 frente a −97,9

*Revisor del Equipo Full, 22/11/2026, 00:08. Solo lectura. Leídos: PLAN §10.13, `lecturas/h7-ruido-crece.md` (entera, 90 líneas), curvas de E en `motor/flybrain-real.js` (l. 209–210), `figuras/bm3C.json` (D6, D13). Cuentas mías en Python, abajo.*

**Siglas:** H7 = hipótesis del ruido que crece al despolarizar · D6 / D13 = ruido en la meseta / antes del escalón · R1 = reserva sellada (ruido en reposo, Fig. 3B) · EK = potencial de inversión del potasio · γ = conductancia de un canal · E = Shaker (potasio del modelo) · ORK1/KCNK = canales de fuga de potasio · sd = desviación típica.

---

## 1. Respuesta corta a la pregunta del director

**El cociente D13/D6 queda GASTADO para H7.** El motivo no es que el investigador lo viera, sino que **la elección se hizo por su tamaño**, no solo por su signo:
- El signo («el ruido crece») descarta solo la acetilcolina (0,38–0,52).
- Quedan cuatro candidatas que crecen: potasio en cantidad fija (1,41), potasio que se abre más al subir (> 1,41), GABA_A con cloruro de pipeta (1,28) y GABA_A con cloruro natural (1,9–2,1). Lo que separa «potasio fijo» de las otras tres es el tamaño. Y la propia nota dice: «Lo medido (D13 → D6): 1,21 → 1,71, cociente 1,41. Coincide con el ruido de potasio de cantidad fija» (`h7-ruido-crece.md` l. 23).
- Que la cuenta no tenga números libres hace que no haya ajuste DENTRO de la variante; pero elegir ENTRE variantes mirando el número es calibrar la estructura con él (es mi regla de la revisión 05 §2, que el director adoptó en §10.7).
- **Consecuencia:** D13 (sd y cociente) se informa, pero no cuenta como acierto de H7. La comprobación del ruido pasa a **R1** (sellada, nadie la ha visto) y a la **autocorrelación de D6** (ver §3). Nota: con la lectura que puntúa, el cociente real es 1,71/1,24 = **1,38**, no 1,41; la «coincidencia exacta» venía de la lectura vieja.

## 2. Problema de fondo: tal como está escrita, la variante elegida no es la que se va a programar

El §10.13 dice: «ruido de conductancia de los canales de potasio… varianza ∝ γ·g_abierta(V)·(1−p)·(V − EK)²», y la nota (l. 27) propone ponerlo «en las corrientes de potasio que ya tiene el modelo». He hecho la cuenta con las curvas de E del motor (`vHalfAct −12,1, kAct 11, vHalfInact −40, kInact 5`; E 0,5535 nS):

| V (mV) | fracción abierta m∞·h∞ | g abierta de E |
|---|---|---|
| −61 | 0,011 | 0,006 nS |
| −45,3 | 0,035 | 0,019 nS |
| −23,6 | 0,009 | 0,005 nS |

- **El potasio de E se CIERRA al subir a la meseta** (se inactiva por encima de −40). Con su g_abierta, el cociente previsto es 1,41 × √(0,009/0,035) = **0,74: el ruido ENCOGE.** Es el signo equivocado.
- Además, 0,02 nS abiertos son ≈ 1–3 canales: su ruido sería despreciable frente a 1,2 mV.
- B está fuera y A depende del calcio (sin disparos, cerrado).
- **Conclusión:** el 1,41 solo sale con un potasio **abierto en la misma cantidad a −45 y a −23 mV**, es decir, una **fuga de potasio** (tipo ORK1/KCNK ⚪, que la nota cita pero no ha podido medir). Eso NO está en el modelo: es una pieza nueva. Hay que escribirlo así, con estas condiciones:
  1. **La pieza es «parte de la fuga pasiva es de potasio»**, con γ medida (6–40 pS, Solc y Aldrich 1988 🟢, larva en cultivo ⚪ para la Full adulta). Si se añade como conductancia EXTRA, cambia la R, D1 y el sello: tiene que entrar en `rPasivaPara` (la fuga total sigue dando D1 −45,3 y ΔV 21,75; la parte de potasio sale de la fuga, no se suma). Se escribe antes cuál de las dos cosas se hace.
  2. **Un solo número sin dato se calibra con D6 (sd de la meseta):** la cantidad de fuga de potasio por γ. Condición: el resultado debe quedar dentro de lo físico (que la g de potasio abierta no supere la fuga pasiva total, ≈ 1,6 nS; γ dentro de 6–40 pS). Si para cuadrar D6 hiciera falta salirse, la variante cae; no se estira.
  3. **El ruido de corriente actual (OU 4,9 pA, 80 ms) sale.** Si se quedaran los dos, habría dos amplitudes con una sola diana (D6). Se escribe antes.
  4. **El tiempo de correlación es medido** (ráfagas 9–17 ms 🟢) y no se toca: se da el margen entero. Entonces la autocorrelación de D6 (0,93 · 0,77 · 0,57 · 0,23), que antes era CAL de la memoria del OU, pasa a ser una **predicción** de la pieza. La puntúa el banco con la pluma elíptica, porque a 19 ms la marca sobre todo la pluma.

## 3. Comprobaciones que quedan (y una que puede tumbar la idea)

- **R1 (Fig. 3B en reposo, ≈ −61 mV):** con potasio fijo, sd(−61)/sd(−45,3) = **0,70**; con GABA_A de pipeta, 0,79. Discrimina poco, pero es independiente: el lector la sella y nadie la mira antes de que el banco dé su predicción por escrito.
- **Seki 2010 (cerebro aislado, sin antenas, misma pipeta):** la nota dice que sus mesetas son casi lisas (≲ 1 mV, figura 🟡). **Un ruido propio de canales de potasio estaría también ahí**, a voltajes parecidos, y con una Rin parecida (0,74 GΩ) daría ≈ 1–1,7 mV. Si Seki es liso de verdad, eso va CONTRA H7b (y a favor de que el ruido sea sináptico). Pido que, antes de programar nada, el investigador o el lector cuantifiquen el ruido de las trazas de Seki y que el banco escriba la predicción de H7b para ese montaje. Es la prueba más fuerte que tenemos, y sale gratis.
- **D13 / cociente:** se informan, sin contar como acierto (§1).

## 4. EK −90 (motor) frente a −97,9 (soluciones de Barth-Maron)

- −97,9 sale de Nernst con las soluciones escritas 🟢 (K 141 mM dentro, 3 mM fuera) y 22 °C ⚪. En un registro de célula entera, el interior lo fija la pipeta: para REPLICAR la Fig. 3C, la EK del protocolo es −97,9 (MISION §6.5: replicar las condiciones). La −90 del motor es la de la red in vivo, sin pipeta.
- **No es un parche usar −97,9 en el banco de la Fig. 3C**, porque viene de los métodos, no de una diana. Tampoco lo es dejar −90, si se dice. Lo que NO vale es decidirlo después de ver resultados.
- **Discrepo de «no se cambia en esta ronda»:** EK entra en A, B, E y en `rPasivaPara` (l. 205, `EK = −90`), así que cambiarla después obliga a rehacer el sello, D3 y toda la cadena de calibraciones que está a punto de empezar. Pido **decidir YA, antes de la primera calibración**, y escribirlo. Mi recomendación es −97,9 en los bancos de la Fig. 3C, como condición del protocolo (`opciones.adapt.EK` ya existe en la llamada a `rPasivaPara`), y −90 en la red. Para Seki, su propia solución, si la escriben.
- Si se mantiene −90: el cociente previsto de H7b es 1,49 y se informa así; no se elige EK mirando D13.

## 5. Veredicto

| Punto | Veredicto |
|---|---|
| H7b «potasio» por el signo | Signo ✔ frente a la acetilcolina; elegir potasio fijo frente a GABA_A fue por el tamaño → **D13 GASTADA** para H7 |
| «Sin números libres» | Cierto para el 1,41 con potasio fijo; **falso para los canales del modelo** (E se inactiva: cociente 0,74). La pieza real es una fuga de potasio NUEVA ⚪: escribirla así |
| Densidad calibrada con D6 | ✔ como única CAL, con límites físicos, y quitando el OU |
| Comprobaciones | R1 (sellada) + autocorrelación de D6 (predicción) + **ruido de Seki (puede tumbarla)** |
| EK | Decidir YA (recomiendo −97,9 en los bancos de la 3C, por protocolo) |
