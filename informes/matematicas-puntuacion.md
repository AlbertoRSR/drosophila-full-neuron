# Prueba de los 3 juguetes sobre la puntuación directa (PLAN-2 §P2-8)

*Matemático, 26/11/2026, misión 2 (preparación de las tandas 1 y 2). Regla: MISION §3.1 y L-29: antes de usar o cambiar `banco/f3/puntuacion_directa.js`, se comprueba con 3 modelos de juguete (perfecto, 1 disparo, 40 disparos) que los ordena bien, y se apunta aquí.*

**Siglas:** 3C = Fig. 3C de Barth-Maron 2023 (la Full registrada); R1–R6 = rasgos clave de sí o no (MISION §1.1 B); D = distancia (raíz de la media de z², sin topes); V4 = vía de la duración del escalón (3 o 6 s).

## 1. Qué son los juguetes

Guion: `matematicas/juguetes_puntuacion.js <carpeta> [DUR=6|3]` (determinista, con semilla). Fabrica archivos con el mismo formato que `banco/resultados/f2c_*.json` (30 semillas por juguete) para modelos cuyo orden correcto se sabe de antemano. No simula nada.

| Familia | Perfecto | 1 disparo | 40 disparos |
|---|---|---|---|
| **A · solo cambia el número** | los 8 disparos reales (± 10 ms), voltajes reales (± 0,3 mV), altura 27,5 mV | 1 disparo a 0,169 s; todo lo demás igual que el perfecto | 40 disparos desde 0,169 s, frenando poco (23 tras 2 s); lo demás igual |
| **B · realistas** | igual | como el motor 3 r4: 1 disparo a 0,20 s, altura en el soma ≈ 1 mV | como la fase 1: primero a 0,002 s, 24 antes de 2 s y 16 después, **sin forma de disparo (sin altura)** |
| **C · adversa** | igual | como B, y además dispara en reposo en 3 de 30 semillas (falla R1) | como B |
| D · extra (solo informa) | — | callado: 0 disparos, sin altura | tónico: 8 disparos regulares, sin frenar |

La familia C reproduce el caso real de la lista del 26/11: la fase 1 (39 disparos, sin forma) por delante del motor 3 con ruido sináptico (1 disparo, falla R1).

**Orden exigido en A, B y C: perfecto > 1 disparo > 40 disparos.** La real da 8: 1 está a 7 disparos y 40 a 32.

## 2. Resultado con la puntuación TAL COMO ESTABA (commit `ba99fbf`, sha256 2137c055…)

Copia idéntica (mismo sha) en el borrador, leyendo solo los juguetes:

| Puesto | Rasgos | D | Juguete |
|---|---|---|---|
| 1–3 | 6/6 | 0,09–0,10 | A, B, C perfecto |
| 4 | 6/6 | 0,40 | D tónico 8 |
| 5 | 5/6 | 0,94 | A 1 disparo |
| 6 | 4/6 | 2,38 | B 1 disparo |
| 7 | 4/6 | 3,99 | A 40 disparos |
| 8 | **3/5** | 1,08 | D callado |
| 9 | **3/5** | 4,53 | B 40 disparos |
| 10 | **3/5** | 4,70 | **C 40 disparos** |
| 11 | **3/6** | 2,45 | **C 1 disparo** |

- **A: bien. B: bien. C: MAL** — el de 40 disparos queda por delante del de 1.
- **Por qué:** el orden usaba la *proporción* de rasgos sobre los «aplicables». Un modelo sin forma de disparo no se examina de R6 (altura), así que saca 3 de 5 (0,60), que gana a 3 de 6 (0,50). Es el mismo sesgo que la diana del reposo de la misión 1 (L-30): **un modelo que no se puede examinar de algo sale ganando**.
- **No es un caso de laboratorio:** en la lista real del 26/11 pasaba lo mismo (fase 1, 3/5, puesto 12, por delante del r5 de ruido sináptico, 3/6, puesto 13).

**Veredicto: la puntuación tal como estaba NO pasa la prueba de los juguetes. Se arregla antes de puntuar nada (P2-8).**

## 3. Qué se ha cambiado (y nada más)

1. **Rasgos siempre sobre 6.** Un rasgo que no se puede medir (R6 sin forma de disparo, R2 sin reposo medido) cuenta como NO cumplido. Se sigue mostrando «—» para que se vea que no era medible.
2. **R3 con las semillas calladas.** Una semilla sin disparos cuenta como «primer disparo = nunca» en la mediana. Antes, un modelo que disparaba en el 40 % de las semillas podía cumplir R3 con la mediana de solo ese 40 %.
3. **Cada corriente es un modelo distinto** (MISION V5: «40, 50 y 60 pA por separado, sin mezclarlos»). Antes se juntaban las tres. Queda `--juntar-corrientes` para comparar con lo viejo. Las dos lecturas del ruido (d1.71/d1.87) se siguen juntando: son sensibilidad de una lectura, no modelos distintos.
4. **Los recuentos se recalculan con los tiempos de cada semilla**, con las mismas ventanas del banco (`banco_full.js` `medir`, lectura vectorial). Comprobado: en las 4 080 semillas guardadas, los 16 320 recuentos recalculados son idénticos a los guardados (0 diferencias). Hace falta para el escalón de 3 s.
5. **Escalón de 3 s (V4): `--dur 3`** (o `DUR=3`), §4.
6. **`--dir`** para leer otra carpeta (juguetes, resultados de la misión 2) y **`puntuar()` exportado** para que la puntuación de red y las pruebas usen exactamente la misma función.
7. **El nombre de salida lleva la duración** (`puntuacion_directa_dur6_<fecha>.json`) y la fecha: no se pisa nada (L-39).

Sin cambiar: los 6 rasgos y sus límites (MISION §1.1 B), los 17 datos de la distancia y sus errores, la fórmula de z y el RMS. Ni suelos, ni pesos, ni penalizaciones.

## 4. Resultado con la puntuación ARREGLADA

Mismos juguetes (`node banco/f3/puntuacion_directa.js --dir <carpeta>`):

| Puesto | Rasgos | D | Juguete |
|---|---|---|---|
| 1–3 | 6/6 | 0,08–0,09 | A, B, C perfecto |
| 4 | 6/6 | 0,39 | D tónico 8 |
| 5 | 5/6 | 0,94 | A 1 disparo |
| 6 | 4/6 | 2,38 | B 1 disparo |
| 7 | 4/6 | 3,99 | A 40 disparos |
| 8 | 3/6 | 1,08 | D callado |
| 9 | 3/6 | **2,45** | **C 1 disparo** |
| 10 | 3/6 | 4,53 | B 40 disparos |
| 11 | 3/6 | **4,70** | **C 40 disparos** |

- **A: perfecto (6/6) > 1 disparo (5/6) > 40 disparos (4/6). ✔**
- **B: perfecto (6/6) > 1 disparo (4/6) > 40 disparos (3/6). ✔**
- **C: perfecto (6/6) > 1 disparo (3/6, D 2,45) > 40 disparos (3/6, D 4,70). ✔** Empatan en rasgos y decide la distancia, como debe.
- D: el callado queda por delante del de 40 (0 está a 8 de la real; 40, a 32). Razonable.

**Con escalón de 3 s** (`juguetes_puntuacion.js <carpeta> DUR=3` y `puntuacion_directa.js --dur 3`): **el mismo orden y las mismas distancias**, puesto por puesto (los tiempos de la real pasan a 0,085 s el primero, 4 disparos tras 1 s). Si a la puntuación de 3 s se le dan semillas de 6 s, no las mezcla: las rechaza con un aviso.

**Veredicto: la puntuación arreglada PASA la prueba de los 3 juguetes, con 6 s y con 3 s.**

### Efecto en los 53 modelos ya simulados
- Con las corrientes juntas (como antes): la fase 1 baja del puesto 12 al **15 de 53** (3/6, D 4,41). Arriba siguen los motor 3 de 1 disparo (4/6).
- Con las corrientes separadas (lo oficial ahora): 76 «modelos» (modelo × corriente); la fase 1 queda en los puestos **29–31** (40/50/60 pA, D 4,66–4,84).
- **Ninguno da 4–16 disparos** (MISION §6 sigue siendo cierto).

## 5. Escalón de 3 s (V4): qué cambia exactamente

Con `--dur 3`, K = 0,5:
- **R3:** primer disparo 0,025–0,25 s (real 0,085). **R5:** disparos tras **1 s** < total/2 + 2 (real 4 de 8).
- **Distancia:** el primer disparo real pasa a 0,0845 s con error 0,01 s (el error de lectura en tiempo también se reduce a la mitad); las ventanas de recuento (0,5–1 s, 1–2 s, tras 2 s) pasan a la mitad, con los mismos recuentos reales (3, 0, 4); la deriva real y su error, en mV/s, se multiplican por 2.
- **Lo que la puntuación NO puede hacer y tiene que hacer el banco:** los voltajes (meseta, subida a 30/50/100 ms, tras quitar la corriente) se miden en las semillas al simular. Con 3 s, el banco tiene que medirlos con las ventanas de `medir` multiplicadas por 0,5 (la subida «a 30 ms» de la figura sería a 15 ms) y declarar `duracion_escalon_s: 3` en el archivo de semillas. Sin esa declaración, la puntuación de 3 s no lo lee.

## 6. Límites conocidos (no se cambian ahora; se vigilan)

1. **R5 es blando.** Un modelo tónico de 8 disparos regulares, sin frenar, cumple R5 (5 tras 2 s < 6) y saca 6/6. Lo separa la distancia (0,39 frente a 0,08), sobre todo la pausa de 1–2 s. R5 está escrito así en la misión (MISION §1.1 B); no lo cambio. Si en la tanda 2 un candidato 6/6 es tónico, lo diré.
2. **z usa la dispersión del propio modelo.** Un modelo muy irregular entre semillas se acerca a z = 0 aunque ninguna semilla se parezca a la real. Los rasgos van con la mediana, que no se deja engañar así; la distancia sí. Si aparece un candidato así, se mira su distribución de recuentos.
3. **Datos que faltan.** Un dato que falta en más de la mitad de las semillas no entra en la distancia. Solo pasa cuando su rasgo ya ha fallado (D7 ⇒ R3; D14 ⇒ R6; reposo ⇒ R2) o con datos condicionales (D5 y D12 solo existen si hay disparos en su ventana). La salida dice «datos n/17».

## 7. Cómo repetirlo

```bash
cd ~/jarvis-hud/fly/fusion/ln/equipo
node matematicas/juguetes_puntuacion.js /tmp/jug6            # y DUR=3 para la otra
node banco/f3/puntuacion_directa.js --dir /tmp/jug6 --json /tmp/jug6.json
node banco/f3/puntuacion_directa.js --dir /tmp/jug3 --dur 3 --json /tmp/jug3.json
```

## 8. Cambio del 27/11: voltajes de la distancia en ΔV (P2-26)

- **Problema:** desde P2-26 la 3C se compara en ΔV, porque el modelo reposa a −65 mV sin sello y la 3C estaba a −45,3. Pero la distancia comparaba siete voltajes ABSOLUTOS (máximo de la meseta, los tres tras quitar la corriente y la subida a 30/50/100 ms) con los de la figura. Todos los modelos V6/V3 pagaban ≈ 20 mV por construcción: z de −9 a −16 en cada uno, lo que domina la distancia (D ≈ 8 para el mejor de V3).
- **Cambio:** esos siete voltajes se miden respecto a la base previa al escalón (D1) de cada semilla, y el dato real respecto a la suya (−45,3). Igual para todos.
- **Juguetes repetidos** (con la D1 real ± 0,15 mV puesta en las semillas): mismo orden y mismas distancias, con 6 s y con 3 s.
- **Juguete nuevo:** el perfecto con todos los voltajes 20 mV más abajo. Con la puntuación vieja, D = 17,05; con la nueva, D = 0,09, igual que el perfecto. ✔
- **Efecto:** en los 53 modelos viejos, que ya tenían la base de la 3C, las distancias apenas cambian. En V3, el mejor pasa de D 8 a 3,6–4,5, y el orden entre los 5/6 se reordena por la meseta y los disparos, no por la base.

## 9. Cambio del 27/11 (P2-63, revisión de la tanda 2): tolerancia de los voltajes en ΔV y «D sin D11»

- **Tolerancia:** en ΔV, el dato real lleva además el error de su propia base (± 0,36 mV de pluma, `figuras/bm3C.md` §2). La tolerancia de los 7 voltajes medidos respecto a D1 pasa a √(e² + 0,36²): 0,5 → **0,62** (D11 y los tres D15) y 1,5 → **1,54** (los tres D4). Solo cuando el modelo trae D1; si no, sigue como antes (regla 3.2).
- **«D sin D11»:** D11 (el máximo de la meseta) es en parte «por construcción», porque I_ΔV se calibra con el salto de la meseta (P2-44, §C). La salida da ahora la distancia también sin D11 (columna entre paréntesis y `distanciaSinD11` en el JSON), solo como información. El orden no cambia: sigue con D. En `RESULTADO.md`, D11 no se cuenta como acierto.
- **Juguetes repetidos** (6 s, 3 s y la familia con D1, incluido el desplazado −20 mV): el mismo orden. Las distancias cambian ≤ 0,01 (perfecto 0,08–0,10).
- **Efecto en V3:** a igualdad de rasgos (5/6), dh −6,75 y −7 pasan delante de −6,5 (D 2,50 / 2,53 frente a 3,38). Sin D11: 1,61 / 1,93 frente a 2,80.
