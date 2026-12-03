# Revisión 02 — Clasificación de dianas (PLAN §1) y comprobación de H2, H3 y H6

*Revisor del Equipo Full, 21/11/2026, 22:58 (hora del servidor). Solo lectura. Base: `informes/PLAN.md`, copia del motor `equipo/motor/flybrain-real.js` (idéntica byte a byte al motor real, comprobado con `cmp`), Wang 2013 (texto y Tabla S1), Seki 2010, `opciones_al.js`, `full_membrana/INFORME.md`, tabla de membrana y de adaptación de la 7178. Detalle de cada valor en `revision-01-partida.md`.*

**Marcas:** 🟢 medido y escrito · 🟡 leído de figura · ⚪ supuesto. **Siglas** como en PLAN.md.

---

## 1. Clasificación de dianas (PLAN §1): APROBADA con 5 cambios

**Columnas:** **ID** · **Lo que dice el plan** · **Mi veredicto** · **Por qué**.

| ID | Plan | Veredicto | Por qué |
|---|---|---|---|
| D1 | EXIGIDA | ✔ | Construida con la fuga. |
| D2 | COMP | ✔, pero débil | Sin ruido es casi automática (−46 frente a −40 + F). Solo cuenta con ruido. |
| D3 | EXIGIDA | ✔ + aviso | R se sacó de aquí. Ojo: la meseta del modelo sale 2 mV baja porque A, B, E se suman encima de una R «total» (revisión-01 §3.6). Si D3 falla, NO se arregla bajando B: es la definición de R. |
| D4 | CAL usada (estructura) | ✔ (conservador) | En rigor τ 66 y C 13,5 son valores por defecto que no se ajustaron; D4 sirvió para descartar τ 373. Darla por gastada es lo prudente porque −28 a 50 ms depende también de R y de la fuga (CAL). |
| D5 | CAL usada (A × 0,5) | ✔ | Diana floja (admite × 0,3 a × 0,7). A × 0,5 tiene además la justificación del reescalado (630/1 200 = 0,525). |
| D6 | CAL usada (ruido) | ✔ | Bien declarada antes y sin mirar disparos. |
| D7–D10 | COMP | ✔ con condición | Condición: **ni el umbral base, ni B, ni A se vuelven a fijar mirando disparos** (pruebas 28 y 31 lo rozaron). Si alguien elige umbral por el número de disparos, D10 pasa a CAL gastada. |
| D11 | COMP | ✔ con cautela | Con 19 ms por píxel un pico de −17,5 podría ser un disparo mal dibujado. El banco debe decir cómo distingue «pico sin disparo». |
| D12 | COMP | ✔ | — |
| **D13** | COMP | **✔, sí puede ser comprobación** | No se usó para calibrar (la prueba 30 solo la usó para un caso alternativo de amplitud, sin elegir nada). Reglas que fijo ANTES: (a) se juzga con el MISMO ruido OU calibrado (4,9 pA, 80 ms), sin retocar amplitud por voltaje; (b) si falla, se busca una pieza (ruido que depende del voltaje, entradas de la red: el registro es in vivo 🟢), no un número; (c) ojo: el fondo de la propia figura (grosor de línea, píxel de 0,25 mV) suma igual antes y después: el banco debe estimar ese suelo. |
| **D14** | COMP con reserva de CAL | **No aprobada todavía** | (1) El motor no dibuja el disparo (H4): hoy no hay con qué compararla. (2) Con 19 ms por píxel, un disparo de ≈ 2 ms en la figura rasterizada puede salir recortado: hay que demostrar primero que la altura en la traza es fiable. (3) La reserva como CAL solo la acepto si, ANTES de ver cómo afecta a D7, se escribe qué ÚNICO valor fijaría (acoplamiento zona–resto) y con qué margen; y si D14 es CAL, el resto de formas del disparo en el soma ya no cuentan. |
| D15 | COMP | ✔ | No usada. |
| D16 | informativa | ✔ | — |
| D17 | COMP | ✔ | — |
| X1 (Seki) | EXAMEN | ✔ con 3 avisos | (a) No es del todo independiente: el bajón 4,6 y el argumento del umbral salen de la misma tabla y clase; «terminated spiking after a few action potentials» ya se leyó (prueba 28). (b) Cerebro aislado, célula llevada a −50 sin corregir con corriente: sin la red, el ruido debe decidirse ANTES (¿sin ruido? ¿el de D6?) y escribirse en el sobre sellado. (c) Escalones de 3 s y 3–20 pA, desde −50: hay que replicar eso, no la Fig. 3C. |
| X2 (Salman) | EXAMEN cualitativo | ✔ | Su R es 5–20 veces menor; solo forma. |
| X3, X4 | red | ✔ | — |

**Falta en el plan (añadir):** dos avisos globales que afectan a todas las COMP de tiempo: (1) la duración del escalón (3 s escritos 🟢 frente a ≈ 6 s de la barra 🟡, decisión de Alberto: barra); (2) la corriente ≈ 50 pA ⚪. Toda COMP de tiempo debe darse también con 40 y 60 pA.

---

## 2. H2 — F y C en el código (motor l. 85–100 y 283–317) y en Wang 2013

**Columnas:** **Punto** · **Qué hace el código** · **Qué dice el dato** · **Veredicto** (dato bien aplicado / simplificación declarada / simplificación no declarada / error de aplicación / parche).

| Punto | Código | Dato | Veredicto |
|---|---|---|---|
| ka de C frente a ka de F | C: `kaC = CC.ka ?? 5` (l. 284), sin origen. F: `kaF = 5,5` (l. 313) | Wang Tabla 1 🟢: pendiente de activación de DmNav9-1 = 5,5 ± 0,7. En la regla de Platkiewicz y Brette la subida del umbral es −ka·ln(h·s) con la ka de la activación del MISMO canal | **Error de aplicación menor** (no es parche: no se eligió mirando una diana; es un valor por defecto heredado). Lo correcto es 5,5 en las dos. Efecto: C sube un 10 % más (≈ +0,6 mV a los 5,7 s). |
| Curva de C relativa al umbral | `vHalfC = umbral propio − 5·(c − 1)` (l. 285), pendiente `kC = 5` | Wang Tabla 1 🟢: V½ −44,5 ± 1,8, k 5,6 (absoluta). c 1,35 se dedujo con el umbral antiguo de −45 para dar ≈ −46,75 | **Simplificación heredada que ya no reproduce el dato:** con umbral −40, V½ = −41,75 (2,75 mV más arriba que lo medido) y k 5 (medido 5,6). Además **acopla dos variables**: al barrer el umbral (prueba 31, −43 … −27) la curva de C se movió con él, así que esa prueba cambió dos cosas a la vez. Lo correcto según el dato: V½ y k absolutos. Con la curva absoluta C sería algo MÁS fuerte a −25 (coincide con lectura 33). |
| Entrada 3,58 s a cualquier voltaje | `tEntC` igual siempre (l. 289) | Tabla S1 🟢 (comprobada: «3.58 ± 0.81», media ± error estándar, n 10; desviación ≈ 2,6 s), medida solo a −10 mV, ovocitos | **Simplificación declarada** (el comentario l. 96 lo dice ⚪). Dato bien copiado. |
| Recuperación de C | 0,23 s (80 %) y 5,1 s (l. 284) | Tabla 2 🟢, a −120 mV | **Simplificación NO declarada**: se usa a −63/−46 sin decirlo. Añadirla a las hipótesis. |
| Recuperación de F 3,8 ms | `tauRec 3,8` (l. 313) | Wang Fig. 5D 🟡: τ a varios voltajes; 3,8 = media de ≈ 2,1 (−70) y ≈ 5,5 (−50) | **Simplificación declarada** (⚪ en el comentario l. 311 y en CAMBIOS 20/11). Pesa poco: arriba manda la entrada (7 ms, medida a −45 🟡), no la recuperación. |
| Normalización al reposo −63 con partida en −46 | F: `h∞(V)/h∞(V0)` (l. 314–315); C: `sAbs(V)/sAbs(V0)` (l. 287, 291) | — | **En el código no hay doble cuenta:** el umbral base es el de la célula en reposo y la partida a −46 sube el umbral por física (antes del escalón: F ≈ +1,5 mV; C ≈ +1,7 mV con 8 s a −46). **Pero sí hay riesgo de doble cuenta en el ORIGEN de −40:** se leyó en parte de «callada a −46» en la Fig. 3C (`full_membrana/INFORME.md` Tabla 8), o sea, de una célula ya con el sodio algo inactivado. Si −40 es el umbral visto a −46, ponerle además F y C de −46 lo cuenta dos veces (≈ 3 mV). Hay que escribir si −40 es umbral «en reposo» o «visto en el registro». |
| Dónde actúan F y C | Con el voltaje de la zona (`um`, l. 357), que hoy es la parte cercana = casi el soma | — | Correcto para el modelo actual; con H1 deben ir en el segmento. Escribirlo. |

**Resumen H2:** ningún parche. Dos errores de aplicación de los datos de Wang (ka 5 en C; curva de C relativa en vez de absoluta), una simplificación no declarada (recuperación de C a −120 mV) y una duda de origen (−40 ¿en reposo o visto a −46?). Corregir los dos errores es aplicar el dato, no ajustar: está permitido, con igualdad y repetición de la línea base.

---

## 3. H3 — Orígenes escritos

| Valor | Origen escrito encontrado | Veredicto |
|---|---|---|
| **Huella 1,5 mV** | `fly/fusion/al_noche/opciones_al.js` l. 31–34: conjunto K1 = {lLN2F_a, lLN2F_b, lLN2X04, il3LN6} → 1,5; `CAMBIOS.md` 17/11 03:02: «LN 1,5 / 6,9 / 4,3 mV según clase, Seki 2010 Tabla 1 🟢/⚪». 1,5 = AHP de Krasavietz_class1 (1,5 ± 1,2 🟢, comprobado); 6,9 = Krasavietz_class2 (lLN2T_d). No he encontrado por qué K1 = Krasavietz_class1 | Dato bien copiado, **asignación de clase ⚪ sin justificar**. |
| **Umbral base −40** | `~/proyectos/mosca-lecturas/full_membrana/INFORME.md` Tabla 8 (l. 215): «≈ −40 mV (margen −45 a −35) 🟡/⚪: callada a −46 (Fig. 3C) y en la meseta de −45/−50 (Fig. 3B); ráfaga por encima de ≈ −40; NP2426_class1 −35 corregido»; `RESUMEN-19-20-NOV.md` §1.2 | **Hipótesis leída de la misma figura** que se usa para comprobar. Aceptable como ⚪ si no se vuelve a tocar con disparos. Ver la duda de doble cuenta en §2. |
| **Bajón de Seki aplicado en la zona** | Motor l. 250–253 (21/11): «Representa la poshiperpolarización rápida… Seki 2010 Tabla 1 la mide como “mínimo tras el disparo − voltaje medio del trazo”»; prueba 29: «⚪ que valga para la Full» | **No hay ninguna justificación escrita** de por qué una medida del soma se aplica a la zona. Además la misma medida (AHP del soma de Seki) ya se usa como huella del soma con otra clase. Hoy el soma del modelo baja 1,5 mV por disparo y la zona 4,6: en Seki, para la clase elegida, lo que baja el SOMA es 4,6. **Supuesto no declarado + incoherencia de clases.** Ambigüedad extra: Seki define la AHP respecto al «mean potential of the trace (“at rest”)». |

**Propuesta para H1 (no ajusta nada):** si se mete el segmento con cable, el bajón medido en el soma (4,6) debería ser lo que el cable deja ver en el soma; la huella fija dejaría de hacer falta. El técnico debe comprobar que no se cuentan a la vez huella + cable.

---

## 4. H6 — Escalado de A, B y E con 1/R: CONFIRMADO

Valores guardados para la 7178 (comprobado en `membrana2_fusion.npz` y `adapt-fusion.bin.gz`): R 1 200 MΩ · A 5 · B 1,5 · C 1,35 · D 0,07 · E 0,6642. El motor convierte con `gxa = x · 1000 / R` (l. 349).

| Pieza | Calibrado o medido (con R 1 200) | En los bancos 29–32 (R 630) | Relación |
|---|---|---|---|
| A | 5 × 1000/1200 = 4,17 nS | × 0,5 → 3,97 nS | 0,95 ✔ (compensado) |
| B | 1,25 nS; «10 %» = 0,125 nS | × 0,1 → **0,24 nS** | **19 %**, no 10 % |
| E | 0,041 nS/pF × 13,5 pF = **0,55 nS** 🟢 | 0,6642 × 1000/630 = **1,05 nS** | **× 1,9** |
| D | en mV por disparo | igual en mV | sin efecto (definido en mV) |
| C, F | no dependen de R | — | — |

**Veredicto:** error de aplicación vigente para B y E. Corregir dando los tres en nS absolutos y repetir la línea base.
