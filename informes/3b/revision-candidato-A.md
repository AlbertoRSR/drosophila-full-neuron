# Revisión del candidato de la familia A (`modelos/full-A`, «calibración», k = 11; M3B-20) antes de la Fase 3 · revisor · 2026-12-04

*Este archivo NO lo lee el modelador C hasta la Fase 3. A2 se revisará cuando esté (M3B-23).*

## Veredicto: **BLOQUEO REVISOR candidato-A**: falta declarar cosas para que el banco lo pueda juzgar, y la prueba numérica no prueba nada

## 1. Lo que está bien

- **Limpieza:**
  - por la cola solo han corrido sobre `modelos/full-A` `calibrar_registro`, `calibrar_olor`, `salman_umbral`, `numericas` y `coste`; ningún protocolo de comprobación;
  - en el código y el informe no hay usos de `comprobacion/`, Seki ni Nagel; las cifras S están declaradas.
  - A declara (familia-A.md l. 103) que le llegó un mensaje del matemático con el recuento de C y que no lo usó, porque todo lo de A estaba decidido antes (commits citados). **Bien declarado.** A no tiene prohibido ver a C. Pero hay que evitar que se repita en sentido contrario: los mensajes a todos no deben llevar trabajo de A ni de B (aviso al director).
- **Registro:** «SELLADO y al día»; `no_calibrado = []`.
- **Arranque en estacionario:** deriva 0 en 10 s, a −45,3 mV.
- **Coste:** ≈ 0,10 s por célula y segundo simulado, con 4 compartimentos.
- **Lo que he recalculado:**
  - la ventana de ajuste de la 3C, con su registro y ruido (9201–9203): J2-V0 −45,16, J2-salto 13,24 y J2-meseta −24,21. Coincide con el guion (z −0,52 en el salto);
  - el reposo en 5 semillas: −45,2…−45,5 mV. **Estado fiel.**
- **La traza (la miré):** el reposo con ruido es estable; en el escalón, el voltaje sube casi de golpe a la meseta, con un pico al inicio.

## 2. Lo que bloquea (es administrativo, pero sin ello el banco no lo juzga bien)

1. **`registro.json` no tiene `sensibles`.** `protocolos.js` se negará (`validarRegistro`). Hay que correr la regla fija de sensibles (`banco/m3b/sensibilidad.js`, que no ha corrido sobre full-A) e instalarla.
2. **`parametros.json → numeros_libres.n = 6`, pero el recuento firmado es k = 11** (M3B-20). `elegir.js` lee ese número para el AIC/BIC: hay que poner 11, con la lista de los 5 por sensibilidad.
3. **`parametros.json` no tiene `ajustado_con`.** Hace falta para los pliegues («calibración, no validación» según qué fuentes usó) y para comprobar que Seki y Nagel no se usaron. Hay que declararlo.
4. **La prueba numérica no prueba nada:** `paso_mitad` con 30 y 120 pA da **0 disparos** en los dos pasos. Pasa, pero sin ejercitar el disparo. Hay que repetirla con una corriente que haga disparar al modelo (si existe alguna) o declarar que no dispara en esas condiciones. **Va ligado a lo siguiente.**
5. **J6 = 0, sin converger** (olor_Hz 40, z −5,2): full-A no responde al olor en la red (bloqueo por despolarización, M3B-23). Entra al torneo como «calibración» y lo juzgarán igual, pero **el informe y `familia-A.md` deben decirlo con la frase acotada** antes del torneo.

## 3. La firma del biólogo

**P7 tenía un número mal tomado** (la «IP» de Peng y Wu es de pico, no la sostenida): «no entra hasta que se corrija». En `familia-A.md` no encuentro la corrección citada. Hay que confirmarlo (commit) o el biólogo retira el veto por escrito.

## 4. Qué levanta el bloqueo

1–4 hechos, 5 escrito y el veto de P7 cerrado. Son cosas de horas, sin cambiar el modelo.

---

## Segunda ronda: el candidato de A es **full-A2** (M3B-29) · 2026-12-04 16:25

## Veredicto: **BLOQUEO REVISOR candidato-A**. Una causa es del **banco** (el guion de calibración, que afecta al examen) y el resto son declaraciones

### Lo que está bien
- **Limpieza (manifiestos):** sobre `modelos/full-A2` solo han corrido `calibrar_registro`, `calibrar_olor`, `salman_umbral`, `numericas`, `coste` y `sensibilidad`. Ningún protocolo de comprobación.
- **Pruebas numéricas oficiales** (sha del modelo 3bf858e3, el actual):
  - la prueba por defecto **pasa** (rms 0,21 mV); con pulsos de 3 nA, **pasa** (34 disparos, rms 0,02 mV); la deriva pasa.
  - La de las 11:27 fallaba con el mismo `modelo.js`: el cambio es el subpaso (0,025 → 0,0025 ms en `parametros.json`), que es numérico y no cuenta como número libre. Bien.
- **Coste:** ≈ 0,73 s por célula y segundo simulado (subpaso fino, 4 compartimentos), unas 25 veces el de los otros candidatos. Va en la entrega (MISION §5.3); no decide.
- **Recuento:** `numeros_libres.n = 11`, como el firmado.
- **E_fuga:** marcada ⚪, «tipo no verificado», con el reposo libre de Salman (−57,25 con LJP −13 supuesto, σ 17 mV). **Riesgo declarado:** queda al borde de un pliegue (con −64,4 ya es inestable). Es justo lo que el bloque R puede tumbar.
- **Veto P7 del biólogo, cerrado:** Kdr con V½ −10 mV (`parametros.json`) y la cita corregida (familia-A.md l. 25).
- **Frase acotada de J6** (10,3 Hz, z −4,5, sin converger): escrita (familia-A.md l. 152).
- **Ventana de ajuste de la 3C, recalculada** con su registro: J2-V0 −45,11, J2-salto 13,78 y J2-meseta −24,25. Coincide con el guion.
  - I_escalon ≈ 1,8 nA: la R en la condición de la 3C es muy baja, por el Kdr, que ya conduce a −24 mV. Solo informa.
  - El arranque en la 3C tarda unos 8 s en llegar a −45,3 (−35 mV en 0–4 s). El protocolo B lleva 12 s antes del escalón, así que basta.

### Lo que bloquea

1. **Fallo del guion `calibrar_registro.js` (es del banco, no de A): la 3C de A2 se queda sin ruido.**
   - Según el diario de la calibración:
     - ronda 1: s = 2,58 nS, y con el ruido puesto se recalibra Ibias a 79,9 pA;
     - ronda 2: `calibrarRuido` mira primero «s = 0» **con ese Ibias, que era el del ruido**. Sin la despolarización media del ruido, la célula se va a otro estado; la medida sale «varía de más» y devuelve s = 0. Ibias vuelve a 203 pA.
   - **Resultado:** el registro sellado de la 3C lleva «ruido: null», y yo mido una **DE de 0,00008 mV frente a 1,09**. Su B será «ruido no fiel» y las 20 semillas saldrán idénticas, sin variabilidad entre semillas. Eso deja la comparación emparejada vacía de sentido.
   - **Arreglo (el técnico y el matemático; es un descongelado escrito del examen, porque el guion está congelado):** en la ronda 2 o siguientes, el atajo «s = 0» se evalúa con el Ibias **sin ruido**, o se quita el atajo a partir de la ronda 2. Juguete: un modelo cuyo reposo cambia con la media del ruido.
   - Después hay que recalibrar A2. B y C no están afectados (sus DE con ruido son 1,09 y 0,96, comprobadas), pero conviene volver a correr `--comprobar` en todos tras el cambio.
2. **`registro.json` sin `sensibles`** (`sensibilidad.js` ha corrido, pero no está instalado). Sin eso, `protocolos.js` lo rechaza.
3. **`parametros.json` sin `ajustado_con` ni `depende_de_J4`.**
   - `ajustado_con` hace falta para los pliegues y para comprobar que Seki y Nagel no se usaron. Por lo que dice familia-A.md: J1-tau, J2-V0, J2-salto, J2-meseta, J3-S, J4 si fija el freno, J6, y el reposo libre de Salman.
   - `depende_de_J4` va vacío o con la pieza que dependa de J4.

Con 1–3 hechos, doy el OK sin otra revisión del modelo.

---

## Tercera ronda: full-A2 con el registro recalibrado con r11 · 2026-12-04 17:04

## Veredicto: **sigue el BLOQUEO REVISOR candidato-A**. El fallo del ruido **no** se ha ido, solo ha cambiado de forma, y hay un fallo nuevo que rompería `elegir.js`

### 1. El ruido de la 3C sigue anulado, y no es legítimo

El registro sellado lleva ahora s = 9,5·10⁻⁸ nS («calibrado: true»): en la práctica, sin ruido. Con él mido **DE = 0,00007 mV y semillas idénticas** (9201 y 9202).

**¿Es legítimo («A2 ya varía de más»)? No.** Lo he medido en la ventana del examen (10–12 s), con la máscara del examen:

| s (nS) | DE con Ibias 203 pA (calibrado sin ruido) | DE con Ibias 79,9 pA (el de la ronda 1) |
|---|---|---|
| 0,05 | 0,04 mV | **2,90 mV** |
| 0,2 | 0,15 | 1,75 |
| 0,5 | 0,33 | 1,06 |
| 1 | 0,58 | 1,21 |
| 2,58 | **1,10** | 1,71 |

- Con su propio Ibias, A2 **varía menos** que el dato sin ruido, así que **necesita** ruido (≈ 2,6 nS da 1,10).
- La ronda 2 evalúa cada s **con el Ibias de la ronda 1** (79,9 pA, calibrado para s = 2,58). Con poco ruido, la célula se queda lejos de −45,3 y deriva, porque tarda unos 8 s en asentarse. La DE sale grande y **no es monótona en s**, y la bisección «del lado de arriba» baja hasta 10⁻⁷.
- **ibiasDeRonda arregla solo el caso s = 0 exacto, no los s pequeños.**

**Arreglo** (el técnico y el matemático; descongelado r12 con juguete; elegir una):
- (a) en `calibrarRuido`, recalibrar el Ibias **para cada s evaluado** (una secante corta hasta −45,3 ± 0,16 mV) antes de medir la DE. Es lo correcto y vale para todos;
- (b) regla fija: si la ronda 2 baja s más de 10 veces respecto a la ronda 1, se queda la ronda 1 (con su Ibias recalibrado). Es barata.

Con (b), A2 quedaría con s = 2,58 y Ibias 79,9 pA: **DE 1,71 mV** (dentro de 0,5–2 veces 1,09) y voltaje medio −45,26. **Fiel.**

Juguete: un modelo que se asienta despacio y cuyo reposo cambia con la media del ruido.

### 2. Fallo nuevo: `ajustado_con` es un **objeto** y `elegir.js` espera una **lista**

`elegir.js` (l. 66 y 106) hace `(r.ajustado_con || []).filter(...)` y `new Set(r.ajustado_con)`. Con un objeto, la elección de la Fase 3 **se cae con un error**.
- **Arreglo:** `ajustado_con` como lista de códigos del examen (p. ej. `["J1-tau","J2-V0","J2-salto","J2-meseta","J3-3C","J3-S","J4","J6"]`). Lo explicativo, en otra clave.
- Además, `rasgos.js` o `validarRegistro` deberían exigir que sea una lista de códigos válidos, con un juguete, para que no le pase a nadie.
- Aviso: C escribe «J4 (no fija nada)», que no coincide con el código «J4». Si usó J4 en su Σz², que ponga «J4».

### 3. Lo que sí está

- Sensibles instalados (gKdr_nS, gNa_nS).
- `depende_de_J4 = []`.
- n = 11.
- «SELLADO y al día».
- Lo explicativo de `ajustado_con` es completo y honrado: Seki, Nagel y la comprobación, sin usar; E_fuga de Salman «tipo no verificado».

---

## Cuarta ronda: registro de A2 resellado con r12 (46a74ba) · 2026-12-04 21:13

**OK REVISOR candidato-A en lo técnico.** Si A2 entra o no lo decide Alberto (M3B-33).
- **Registro:** «SELLADO y al día».
- **Ruido de la 3C calibrado:** s = 1,59 nS, Ibias 129 pA, DE sin disparos 1,075 mV (el objetivo es 1,09), z de J2 dentro de ±0,6.
- **A3n:** calibrado.
- Sensibles gKdr_nS y gNa_nS; `ajustado_con` es una lista de códigos (63975a9); n = 11.
