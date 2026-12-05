# SELLADO — Cifras de la revisión de la Fase 1 (listón) · revisor · 2026-12-04

*Datos y resultados de comprobación: los modeladores no leen esto hasta la Fase 3. El resumen sin cifras está en `informes/3b/revision-f1.md`.*

Fuentes:
- juicios: `banco/registros/m3b/juicio_{full-v3,ln-generica}_202612040506.json`;
- rasgos: `rasgos_*_202612040506.json`;
- resultados en bruto: `banco/resultados/m3b/`.

Datos de la corrida: máquina servercasa; semillas 1001–1005 (`_elegir_`); FASE=1; MODELO correcto en la huella; abierto en `aislada_*_B-3c-5977_s1001_*` y `red_full-v3_A_s1001_*`.

## Recálculo desde el bruto (R9, semilla 1001; disparos contados por mí en `resultado[0].disparos`)

| Modelo | Disparos en los 2,02 s antes | Disparos durante el escalón (+12 ms) | R9 (Hz) | Juicio | Latencia |
|---|---|---|---|---|---|
| ln-generica | 20 | 77 | **2,982** | 2,9817 ✔ | 1,6 ms |
| full-v3 | 6 | 1 | **−2,803** | −2,8030 ✔ | 1,9 ms |

**Las 5 semillas de la v3 son idénticas** (R4 = 1, R9 = −2,803, R3 = 1,93 ms): la 3C de la v3 va sin ruido («el modelo ya varía de más»).

## Bloque B, lo que se ve en la traza (`B_3C.svg`)

- **v3:** dos ráfagas largas antes del escalón (≈ −1,4 s y −0,4 s, subiendo a ≈ −14 mV y con oscilación densa) y una al arrancar. Después, la meseta sin disparos. **R1 FALLA, R7 FALLA y R9 FALLA (negativo) se ven en la traza.** Las ráfagas explican la DE de 4,69 mV antes del escalón (máscara de ±60 ms: las ondas lentas de la ráfaga duran más de 60 ms).
- **ln-generica:** dispara a ≈ 10 Hz de forma regular antes y durante, con V ≈ −52…−56 mV. **El voltaje no sube con el escalón** (I_escalon 6,25 pA del registro, J2-salto 0). R9 = +2,8 Hz (13 frente a 10 Hz), de forma constante en las 5 semillas: la regla lo da por CUMPLE (t grande). Pero **la corrida no es fiel** (V antes −51,5 a −56 mV frente a −45,3 ± 1), así que sus veredictos de B solo informan.

## Bloque A (red), lo que se ve (`A_red_tasas.svg`, `A_gradacion.svg`)

**A1 de la v3 es un artefacto del arranque.** Disparos de cada Full en el reposo (0–2000 ms) de la semilla 1001:

| Full | 0–2000 ms | 0–300 ms | 300–2000 ms |
|---|---|---|---|
| 0 | 21 | 21 | 0 |
| 1 | 21 | 21 | 0 |
| 2 | 12 | 11 | 1 |
| 3 | 21 | 21 | 0 |

- Todos caen entre 73 y 300 ms: es el **transitorio de arranque de la simulación**, no el reposo. Lo mismo pasa con R-A1 en todas las variantes.
- `protocolos.redTramos` empieza el tramo «reposo» en t = 0, sin asentar.
- **A2g y A2gT de la v3:** la curva relativa a 10⁻² es casi plana (≈ 0,87–0,96 en 10⁻⁶ y 10⁻⁴), frente al dato 2D (≈ 0,47 / 0,77). Es una **ráfaga casi fija**: los veredictos de la tabla (A2gT FALLA en 2 Full y SIN DECIDIR en 2; A2g FALLA en una) se ven en la figura.
- **ln-generica en la red:** dispara de forma continua (≈ 30–100 Hz) en reposo y entre olores. A1 FALLA y es real. Su gradación (A2g y A2gT CUMPLE) se monta sobre una actividad de fondo enorme.

## A3n (`A3n.svg`)

- **v3:** está en ≈ −50 mV (objetivo −50,5) con DE 0,14–0,17 mV, frente al objetivo de 1,37. **No es fiel.**
  - Según el diario del guion, la búsqueda de s del ruido encontró un salto: con s ≈ 0,15 nS la DE es 0,16 mV y sin disparos; un poco más arriba, la máscara lo tapa todo (dispara mucho).
  - La regla «el más cercano» descarta el lado NaN y se queda con el **lado silencioso**: así A3n FALLA por construcción del mando.
- **ln-generica:** se queda en **≈ −13 mV** (bloqueo por despolarización) con el objetivo en −40,4 mV. **No hay aviso de fidelidad,** porque la fidelidad de A3n solo mira la DE, y la DE es nula con ruido 0.

## Presupuesto
`node banco/presupuesto.js`: Fase 1 = 67 de 67 corridas×semillas válidas (F1-calib 5, F1 62); 23 rechazadas por la puerta sin simular, que no gastan (M3B-08). Las 18 de A-red y R anteriores al arreglo del olor están dentro y no valen (M3B-09).
