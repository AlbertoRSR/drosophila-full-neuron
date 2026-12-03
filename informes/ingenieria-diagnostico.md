# Propuesta: diagnóstico mínimo para separar las hipótesis de adaptación lenta

*Ingeniero del Equipo Full, 22/11/2026. **Es una PROPUESTA: decide el director con el visto del revisor.** Base: `informes/ingenieria-sistema.md` (tablas de τ y ganancias), `ingenieria/servilleta.py`, `figuras/deriva_extra.json` (lector), PLAN §12.23–12.25. Motor 2a173a72, sin tocar.*

**Marcas:** 🟢 medido · 🟡 leído de figura · ⚪ supuesto · 🔧 cuenta mía.

**Siglas:** D = bomba de sodio-potasio · C = inactivación lenta del sodio · B = potasio KCNQ (se abre con el voltaje, lento) · sAHP = potasio lento activado por los disparos (por calcio o por sodio) · Rin = resistencia de entrada · θ = umbral efectivo.

---

## 1. La idea en tres frases

Las candidatas a «adaptación lenta» se diferencian en tres cosas físicas que se pueden ver sin mirar D8–D16:
1. **qué las mueve:** el número de disparos o el voltaje por debajo del umbral;
2. **qué tocan:** el voltaje (corriente o conductancia) o solo el umbral;
3. **cómo cambian la Rin:** la bajan, la suben o no la tocan.

Cada combinación deja una **firma en el voltaje por debajo del umbral DESPUÉS de la ráfaga**, y esa firma está medida en dos trazos de Seki y en la meseta de la 3C (pendiente de la deriva, lector), datos que no son dianas D8–D16. Propongo registrar ahora la previsión de signo de cada hipótesis, comprobar el dato y correr un barrido barato del modelo (≈ 100 corridas de una neurona, sin ruido, de 3–15 s) con una regla escrita antes.

---

## 2. Las hipótesis y su firma, escritas ANTES de correr nada

Ventanas de la deriva del lector: Seki +30 pA de 0,454 a 2,9 s (2 disparos al principio) y Seki +50 pA de 0,616 a 2,9 s (ráfaga de 10 y uno suelto a 1,20 s).

| Hipótesis | La mueve | Actúa sobre | Rin durante el escalón | Pendiente tras la ráfaga (Seki) | Cociente de pendientes +50/+30 | Memoria entre pulsos de Seki (11 s) | ¿Está en el motor? |
|---|---|---|---|---|---|---|---|
| **H-D bomba** (Pulver y Griffith 2010) | nº de disparos | corriente que baja V | no cambia | **POSITIVA** (la bomba se recupera tras la ráfaga: +0,02 … +1,1 mV/s según γ) 🔧 | ≈ cociente de disparos (≈ 5) | **sí** (21–58 % queda) | sí (D, γ) |
| **H-C sodio lento, solo umbral** | voltaje subumbral | θ | no cambia | **0** | — | no (2 %) | sí (C) |
| **H-Cp sodio lento que también apaga una corriente persistente** (Sun 2012: hay sodio persistente en LN, sin curvas) | voltaje subumbral | corriente de entrada que se apaga | **sube** | **negativa** | por voltaje (≈ 1,5–3) | poca | no |
| **H-Kv potasio lento por voltaje** (tipo KCNQ) | voltaje subumbral | conductancia que baja V | **baja** | **negativa** | por voltaje (≈ 1,5–3) | poca (τ 1,7 s) | sí (B, nS) |
| **H-Ks potasio lento por disparos** (sAHP, KNa; dSK y dSlo2 sin cinética medida) | nº de disparos | conductancia que baja V | baja | negativa mientras sube y **positiva** cuando decae | ≈ cociente de disparos (≈ 5) | según su τ | no |

**Por qué la bomba da pendiente positiva:**
- La corriente de la bomba sigue al sodio acumulado. Cuando acaba la ráfaga, el sodio se va con τ 7–20 s y la hiperpolarización se deshace: el voltaje SUBE.
- La acumulación de sodio en un soma o neurito pequeño se iguala en < 1 s, así que no hay un retraso de segundos que dé la vuelta al signo ⚪.

---

## 3. Lo que ya está medido (lector, `figuras/deriva_extra.json`) 🟡

| Trazo | Pendiente de la meseta | Disparos en el trazo |
|---|---|---|
| Seki +30 pA (cerebro aislado, NP2426_class1, UNA célula) | **−0,78 mV/s** | 2 (0,06 y 0,15 s) |
| Seki +50 pA (misma célula) | **−1,17 mV/s** | 10 en 0,03–0,32 s + 1 a 1,20 s |
| 3C, Full in vivo (lectura «mitad») | **−0,05 ± 0,15 mV/s** | 8 |

**Declaración de honestidad:** yo he visto estas cifras al leer el archivo (el lector las midió para el ruido, §10.17–10.19), así que **no son ciegas**. Las previsiones de signo del §2 salen de la física y no tienen ningún número libre, pero el revisor debe decidir si este dato está «limpio» para elegir. Hasta donde veo, la deriva no se ha usado nunca para elegir ni calibrar nada: solo se quitó para medir la sd.

**Lectura provisional (⚪, no decide nada):**
1. En Seki la pendiente es **negativa en los dos trazos**, y el cociente es **1,5**, no 5. Eso va **contra la bomba como adaptación lenta principal de NP2426** (signo contrario y cociente equivocado) y a favor de algo **movido por el voltaje que baja V** (H-Kv o H-Cp).
2. **Choque con la 3C:** un proceso por voltaje que en Seki da ≈ −1 mV/s daría en la 3C, a −23,6 mV y con el sello (× ≈ 0,7), del orden de −0,5 mV/s. La 3C mide −0,05 ± 0,15.
   - O la Full **no es** como NP2426_class1 en esto (el supuesto «NP2426_class1 ≈ Full» ya es el más cargado del modelo, revisión 20);
   - o la deriva de Seki es un artefacto del registro (una sola célula, sin controles);
   - o el sello de la 3C la tapa.
   - Esto es en sí un resultado para el director.
3. **H-C (solo umbral) no deja deriva:** es la única compatible con la 3C plana. Pero no explica la deriva de Seki.

---

## 4. El experimento mínimo (barato, en tres pasos)

### Paso 0 — sin coste (ya hecho aquí)
- Previsiones de signo y de cociente registradas en el §2.
- Propongo copiarlas tal cual a `banco/examen/reglas/<hora>-ingeniero-firmas-adaptacion-lenta.md` antes de correr el paso 2 (regla de la revisión 13).

### Paso 1 — lector (minutos): ¿la deriva de Seki es de la célula o del registro?
En Seki Fig. 2D1/2D2, mismo método que la deriva:
- (a) el voltaje en el tramo DESPUÉS del pulso, si la figura lo trae. Las previsiones de cada hipótesis para ese tramo:
  - pendiente hacia abajo por voltaje (H-Kv o H-Cp): **subida pasajera** (rebote, porque la conductancia sigue abierta un tiempo);
  - bomba: **bajada** que se recupera en 7–20 s;
  - deriva del registro: nada especial;
- (b) la pendiente en la parte del trazo +30 sin disparos (de 0,454 a 2,9 s ya lo es).

Si la figura no trae el tramo de después, se dice y se sigue.

### Paso 2 — banco (≈ 100 corridas cortas de una neurona, sin ruido)

**Protocolos:**
- el de Seki a IGUAL VOLTAJE (como la regla v2 del patrón: 55,48 pA para el «+50» y la corriente equivalente para el «+30»), pulsos de 3 s;
- la 3C sin ruido (escalón de 6 s).

**Células:** V1 y las admisibles de H8 con A 2 y A 3 (las que tenga el banco).

**Piezas, una a una, en su margen FÍSICO (no en uno elegido mirando nada de la 3C):**

| Pieza | Valores | Origen del margen |
|---|---|---|
| ninguna | base | — |
| D, bomba (γ, mV por disparo; τ 7 y 15 s) | 0,07 · 0,3 · 1 · 3 | 🔧 ingenieria-sistema §5.2(e): de solo el segmento a todo el árbol |
| B, KCNQ (nS) | 0,125 · 0,5 · 1 · 2 | 0,125 del PLAN; el resto, 🔧 hasta ≈ la conductancia de toda la célula (1,6 nS), tope físico de la revisión 19 |
| C | uso y absoluta | no deja deriva (sin corriente): solo confirma el 0 |

H-Cp y H-Ks no están en el motor. Se dejan con la previsión de signo del §2; si alguna sobrevive al paso 2 por descarte, se le pide al técnico.

**Qué se mide en cada corrida** (lecturas fijadas aquí):
1. La pendiente en las ventanas del lector (0,454–2,9 s y 0,616–2,9 s), con la pluma de la 3C emulada como hizo el lector.
2. **Rin al final del pulso:** −5 pA durante 100 ms a 2,6 s, comparada con la misma prueba antes del pulso. Va con `PIEZA corriente`, sin tocar el motor.
3. El voltaje 0,2–1 s después de quitar el pulso.
4. En la 3C sin ruido: la pendiente de 0,3 a 5,5 s.
5. **Solo información, sin puntuar:** disparos en 0–0,35 s y 0,35–3 s.

**Coste:** (2–3 células × 2 A) × (1 + 4·2 + 4) × 3 protocolos ≈ 100–150 corridas de 3–15 s simulados. En el PC de Alberto, ≈ 1 s cada una (mi prueba `ahp_A.js` tardó 1 s); en el servidor, por turno, unos 10–20 min. Nada que estorbe al banco.

### Regla de decisión propuesta (para escribirla antes, con el visto del revisor)

Una hipótesis es **COMPATIBLE** si existe algún valor de su margen físico que dé a la vez:
- (i) el **signo** de la pendiente de Seki en los dos trazos;
- (ii) su **tamaño** dentro de un factor 2 (es una sola célula);
- (iii) en la 3C, una pendiente |s| ≤ 0,35 mV/s (−0,05 ± 2 × 0,15).

Resultados posibles:
- **Ninguna compatible con las tres:** se informa «Seki y 3C discrepan en la deriva» → o falla el supuesto NP2426 ≈ Full o la deriva de Seki es un artefacto. **El director decide qué protocolo manda.** No se mete ninguna pieza lenta hasta resolverlo.
- **Una compatible:** pasa a ser la candidata. Su ganancia se puede **CALIBRAR con UN número** (la pendiente de Seki +50, declarada como CAL antes de correr), con la de +30 y la de la 3C de comprobación.
  - Después va a la 3C con D8–D16 como comprobación limpia, y se rehace la cadena (Seki → A → H8), como dice §12.7.
- **Varias compatibles:** se informan todas. La que se mueve por voltaje y la que se mueve por disparos se separan con la medida (2) del paso 2: la bomba deja la Rin igual, H-Kv la baja y H-Cp la sube. Si eso no basta, es un dato que tendría que medirse (§5).

**Lo que esta propuesta NO usa:** D7–D16, el patrón de Seki (gastado), la tardía de Seki (gastada), D13 ni R1.

---

## 5. Opcional (lo dejo escrito, no lo recomiendo sin el revisor): factibilidad con la tardía de Seki

La tardía de Seki está GASTADA (revisión 24). Solo serviría para **refutar** (nunca para elegir un valor): «con su margen físico entero, ¿esta pieza puede siquiera acercar la tardía a −25?».

Antes de usarla así, ver `informes/ingenieria-precision.md` §3: la discrepancia de la tardía a −25 son **≈ 2 disparos esperados en el modelo frente a ≈ 0,2 en la real**, en toda la población y en una ventana de 200 ms. Pesa bastante menos de lo que dice su χ².

---

## 6. Qué mediría alguien en el laboratorio para cerrarlo del todo (para el informe de atasco, si llega)

En una Full o NP2426_class1, con fijación de corriente:
- **(a) Repetir un pulso con la bomba bloqueada** (ouabaína, o sustituir el K externo):
  - si la deriva y la adaptación lenta no cambian → no es la bomba;
- **(b) Pulsos de prueba de −5 pA durante el escalón,** para ver si la Rin baja (potasio) o sube (sodio persistente que se inactiva);
- **(c) El mismo escalón con TTX en el árbol o sin disparos** (subiendo el umbral con un prepulso):
  - si la deriva sigue → es por voltaje;
  - si desaparece → es por disparos.

Son tres experimentos de una tarde. Separan las cinco hipótesis del §2 sin ambigüedad.
