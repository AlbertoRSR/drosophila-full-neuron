# M3 · Fase 3 · Elección con `elegir.js` (firma del matemático)

*03/12/2026. Orden: `nice -n 10 timeout 3000 node banco/m3/elegir.js banco/m3/expedientes/fase3_f2k_g45_k16.json banco/m3/expedientes/fase3_f2r_0_g45.json --etiqueta fase3`. Veredicto: `banco/registros/m3/eleccion_20261203-220617_fase3.json` (commit 4ee6327 al ejecutar, sin código sin commit). Modo **estricto**: solo archivos `_comprobar_`, semillas 101–120, B-fiel con sus 4 condiciones y `RUIDO_BFIEL=ttx45`, C con 5 semillas. **`vale_para_fase3: true`**, sin avisos. Expediente con OK REVISOR (`informes/m3-revision-F3F4.md` §3–§3.5).*

## Veredicto: **gana f2r_0_g45 (g45 sin KCNQ), en el bloque B**

**Los dos finalistas FALLAN el bloque B (la 3C fiel). f2r_0_g45 es el que menos falla, no uno que la cumpla:**
- R1: 0 de 20 semillas calladas antes del escalón, en los dos;
- R4: 13–15 disparos frente a 8 (f2k da 43–47);
- R6: alturas de 12–16 mV frente a 29,1.

Corrección del revisor, `informes/m3-revision-eleccion.md`.

| Bloque | f2k_g45_k16 | f2r_0_g45 | Diferencia emparejada (IC 95 % básico; 20 semillas) | ¿Decide? |
|---|---|---|---|---|
| **A** (red) | 0,90 | 0 | +0,90 [−0,10 a +1,80] | no (contiene el 0, por poco) |
| **B** (B-fiel, media de 4 condiciones) | 77,1 | 50,4 | **+26,7 [+22,9 a +28,4]** | **sí → gana f2r_0_g45** |
| C, D | no se llega | | | |

Si hubieran empatado en todo, el desempate por sencillez también habría dado f2r_0_g45 (6 parámetros ⚪ frente a 7).

## Bloque A, célula a célula (20 semillas)

| | A1 | A2-r (≥ 20 Hz) | A2-m (83,5 ± 9) | A2-g (40–100 %) |
|---|---|---|---|---|
| f2k_g45_k16 | CUMPLE | CUMPLE (las 4 en 20/20) | 93,8 Hz, z +1,07 CUMPLE | **1,32, z +2,90: SIN DECIDIR** (la 115447 responde **más** que las otras) |
| f2r_0_g45 | CUMPLE | CUMPLE (las 4 en 20/20) | 74,3 Hz, z −0,96 CUMPLE | 0,96 CUMPLE |

- Pico de cada célula (media de semillas). **f2k:** 7178 95,0 · 58146 83,6 · 110077 84,6 · **115447 115,6** Hz. **f2r:** 74,4 · 75,4 · 75,7 · **72,1** Hz.
- **Aviso (revisión F2 §7.2.4, sigue en pie):** en f2r las cuatro Full dan casi el mismo pico (72–76 Hz), con la 115447 al 96 % de las otras. A2-g CUMPLE por la regla, pero es una **ráfaga casi fija en cada célula, no una respuesta graduada**. No se presenta como «responde como la real».

## Bloque B (B-fiel, 3 s, 20 semillas, ruido ttx45): lo que pesa

| Rasgo (media de las 4 condiciones) | f2k_g45_k16 | f2r_0_g45 | Real |
|---|---|---|---|
| R1 callada antes del escalón | **FALLA** (0 de 20) | **FALLA** (0 de 20) | callada |
| R2 partida (mV) | −47,2 (z −4,6 / −2,8) | −44,8 CUMPLE | −45,3 |
| R3 primer disparo | CUMPLE | CUMPLE | 0,085 s |
| R4 disparos | 43–47, FALLA (z ≈ +10) | 13–15, z +1,8 / +2,5 | 8 |
| R5 tras la mitad | 17–20, FALLA | 6–7, z ≈ +3 | 2 |
| R6 altura (mV) | 9–12, FALLA | 12–16, FALLA | 29,1 |
| R7 repartidos | CUMPLE (20/20) | CUMPLE (20/20) | sí |
| R8 meseta (mV) | −38 a −41, FALLA (z −34 a −42) | −33 a −37, FALLA (z −23 a −33) | −23,6 |

- **f2r_0_g45 sale mejor en casi todos los rasgos a la vez**, no en uno solo. Quitando rasgos al exceso (cuenta puntual, informativa), la diferencia sigue a su favor: sin R8, 16,2; sin R8 ni R1, 16,2; sin R8 ni R4, 8,3; sin R8, R4 ni R5, 3,3.
- **Los dos finalistas FALLAN la 3C fiel**, con varias hipótesis refutadas (regla 4.4):
  - R1: disparan en el segundo antes del escalón en las 20 semillas, con el ruido calibrado con TTX ⚪;
  - R6: disparos bajos en el soma;
  - R8: meseta demasiado baja (R efectiva baja con la membrana A).
  - Que gane f2r_0_g45 quiere decir que **falla por menos**, no que reproduzca la 3C.

## Firma

Firmo el veredicto: **f2r_0_g45**, por el bloque B, con la diferencia emparejada de 20 semillas nuevas y su IC 95 % básico sin el 0. Es la regla de MISION §2.2, sin interpretación. El revisor lo recalcula con la misma orden.

## Nota sobre la τ lenta de C (aviso del banco, 03/12)

En la Fase 3 C no decide, porque B decide antes. Aun así, el «CUMPLE» de τ lenta tiene un número engañoso:
- por semilla (101–105), f2r_0_g45 da 25,7 / **511,1** / 30,9 / 37,7 / 18,6 ms, y f2k_g45_k16 da 24,0 / **509,1** / 29,8 / 36,4 / 16,6 ms;
- en la semilla 102, en los dos, **el ajuste de dos exponenciales se va**. Con el protocolo del modelo cada semilla solo tiene 2 escalones negativos, y un ajuste suelto pesa mucho;
- la media sube a 124,8 y 123,2 ms y el error de la media a ≈ 96, así que la z (+0,85) sale «CUMPLE» por un error inflado.

El estado **no cambia** con una cuenta robusta (solo informa):
- mediana de las 5 semillas: 30,9 ms, z −1,58 (f2r); 29,8 ms, z −1,73 (f2k);
- quitando la semilla 102: media 28,2 ms, z −1,71 (f2r); 26,7 ms, z −1,87 (f2k).

**Decisión:** no cambio `c_salman_semillas.py` ni la regla después de ver los resultados, porque es código congelado y C no ha decidido. `tabla.md` tiene que poner, al lado del CUMPLE de τ, «media inflada por un ajuste perdido en la semilla 102; mediana 30,9 ms, z −1,6». **Para la misión 4:** τ por semilla con solo 2 escalones negativos es frágil. Hay que medirla con más escalones negativos o con la mediana entre semillas, decidido antes de correr.

## Firma de la entrega (MISION §6; `entrega/full-v3/tabla.md` y `RESULTADO.md`, commits e86e68e y 6013530)

He comprobado cada comparación de la entrega contra el veredicto de `elegir.js` (`banco/registros/m3/eleccion_20261203-220617_fase3.json`). Todas van con las 20 semillas 101–120 emparejadas (C con 101–105) y con el IC 95 % básico del bootstrap emparejado (2 000 remuestreos):

| Comparación | En la entrega | Comprobado | Firma |
|---|---|---|---|
| Elección por bloques (A → B → C → D) | gana el final (g45) en B | A +0,90 [−0,10 a 1,80] no decide; B +26,69 [22,88 a 28,37] decide. Lo recalculó el revisor | ✔ |
| D emparejada | −0,22 [−0,84 a 0,76], empate | igual (no decide, y no se llega a mirar) | ✔ |
| A2-m | final 74,3 Hz (z −0,96), alternativa 93,8 Hz (z +1,07), los dos CUMPLEN con σ_dato 9 | igual; desglose célula a célula en la tabla | ✔ |
| A2-r, A1, A2-g | célula a célula, con la regla z y Wilson | igual | ✔ |
| B-fiel R1–R8, las 4 condiciones | los dos FALLAN; el final falla por menos | igual | ✔ |

**Tres cosas que tienen que quedar dichas (no cambian la elección):**
1. **C, si se hubiera llegado a mirar, iba al revés.** La diferencia es −7,90 [−8,24 a −7,67] a favor de la **alternativa**, sobre todo por la F–I: el final da 77 disparos y la alternativa 42, frente a 4,5 reales. Los dos FALLAN la F–I. Por la regla de MISION §2.2 decide B antes, y la tabla lo enseña. El texto de la entrega debería decir en una línea que **los bloques no van en la misma dirección**: el final falla menos la 3C y la alternativa falla menos Salman.
2. **τ lenta de C:** el «125 ms, cumple» está inflado por un ajuste perdido en la semilla 102 (511 ms; 2 escalones negativos por semilla). **Con la mediana de las 5 semillas sale 30,9 ms frente a 42,8 (z −1,6) y también cumple** (§«Nota sobre la τ lenta»).
   - `RESULTADO.md` dice «no lo contamos» y, en «por construcción», que el tiempo lento «aun así no sale». Lo justo es: «cumple, pero no cuenta como acierto porque la membrana se calibró con Salman; el 125 de la tabla es una media inflada, la mediana es 31 ms».
   - `tabla.md` debería llevar esa misma nota al lado de la fila de τ. La tabla sale por programa: la pone el banco en `hacer_tabla.js`.
3. **A2-g del final CUMPLE (0,96) por la regla, pero no es una respuesta graduada.** Las 4 Full dan 72–76 Hz. `RESULTADO.md` ya lo dice.

**Firmo** las comparaciones de la entrega v3: elección, D, A2-m y el resto de A, y B. Las dos correcciones de texto de los puntos 1 y 2 no cambian ningún número ni la elección.
