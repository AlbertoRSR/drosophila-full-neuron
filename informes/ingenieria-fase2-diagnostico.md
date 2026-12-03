# Fase 2 · Diagnóstico del bloqueo tras el primer disparo (ingeniero)

*22/11/2026. Encargo del director (PLAN §13.17). Es un DIAGNÓSTICO: no toca `full2.js` ni la tabla, y no elige nada mirando la 3C.*

**Datos usados**
- Mis cuentas de estado estacionario (solo álgebra, en el servidor con REMOTO=0):
  - `ingenieria/diag_fase2_iv.js` → `diag_fase2_iv.log`;
  - `ingenieria/diag_fase2_iv2.js` → `diag_fase2_iv2.log` (la parte (b) corrió en el PC).
- Mis simulaciones de diagnóstico (quito o pongo una pieza cada vez), por `banco/turno.sh` en el PC:
  - `ingenieria/diag_fase2_t.js` → `diag_fase2_t_{A,B,D}.log`;
  - `ingenieria/diag_fase2_t2.js` → `diag_fase2_t2_{A,B,D}.log`.
- Las trazas del banco: `banco/registros/fase2/trazas_diagnostico.json`.
- El informe del matemático: `informes/matematicas-fase2-bloqueo.md`.
- La tabla `motor2/parametros-full2.json` (b0672785) y `full2.js` (84ec7b48), sin cambios.

**Puntos analizados** (los del banco; A = 3 nS):

| Punto | h∞ | k_a | P | s | τ lenta | g_Na (nS/pF, zona) | g_Kdr (nS/pF) |
|---|---|---|---|---|---|---|---|
| A | O'Dowd | 5 | 0 | Wang | 1,5 s | 11,3 | 1 |
| B | O'Dowd | 5 | 0 | TEH1 | 1,5 s | 90,5 | 1 |
| C | O'Dowd | 5 | 0 | TEH1 | 1,5 s | 128 | 3 |
| D (central) | O'Dowd | 4,3 | «wang» | Wang | 3,58 s | 8 | 1 |

**Marcas:** 🟢 medido · 🟡 leído de figura o tabla · ⚪ supuesto · 🔧 cuenta mía.

**Siglas:**
- SIZ o «zona» = zona donde nace el disparo;
- Ks/Kf = potasio lento y rápido del modelo de Gunay 2015;
- Kdr = rectificador retardado (aquí, Shab con la cinética Ks);
- I–V = curva corriente–voltaje;
- gdl = grados de libertad.

---

## 0. Resumen en seis frases

1. **La meseta no es un fallo numérico ni algo que «se va despacio»: es el ESTADO ALTO de una célula biestable.** Con la inactivación lenta s todavía disponible, la curva I–V de la célula tiene un pliegue. Para la misma corriente hay un estado bajo (reposo/umbral) y otro alto (zona −13 a −25 mV). El disparo empuja a la célula al alto y allí se queda. En A pasa incluso con la corriente de reposo. 🔧
2. **Lo que sostiene la meseta es la corriente de VENTANA de Para en la zona:** −40 a −120 pA, m∞³·h∞·s hasta el 4,3 % de la g máxima. Lo que se opone es sobre todo la fuga hacia las ramas por la unión (50–90 pA). El Kdr (Ks de Gunay) solo da 2–30 pA, porque a −20 mV está abierto un 2–3 %. Shaker y Shal dan 0: o están inactivados o casi no hay. 🔧 (estacionario y trazas, coinciden)
3. **Lo que falta para repolarizar son DOS cosas distintas:**
   - (a) un potasio RÁPIDO en la zona, para la anchura;
   - (b) un potasio que NO se inactive, o bien menos ventana, para que desaparezca el estado alto.

   La pieza que cubre (a) no cubre (b).
4. **g_Kdr alta hace imposible la célula, pero no por −45 mV:** allí la Ks aporta 0,09 pA por nS/pF. El problema está en la meseta de la 3C, donde añade ≈ 3,3 pA por nS/pF. El límite exacto es 11,25 nS/pF (matemático). La rejilla de `pasivoBanco` lo hace parecer < 10.
5. **No encuentro error de montaje** en unidades, signos, compartimentos, transcripción de Gunay ni integrador. Hay un error de montaje SECUNDARIO en la búsqueda del pasivo, que no explica la meseta. **Es de ESTRUCTURA:** la zona tiene unas 100 veces menos potasio, en proporción al sodio, que la SIZ de Gunay. Ese potasio no le cabe porque el tallo de 51 MΩ deja ver desde el soma todo lo que la zona tiene abierto a −25 mV.
6. **Recomendación para la v2 (§4):** «potasio de la SIZ con la composición de Gunay». El Shaker axonal de la zona pasa a estar atado a Para, g_Kf = 1,11 × g_Na (Tabla 6 de Gunay). Corrige la ANCHURA, cabe en la 3C y añade 0 gdl. **No basta** para quitar la meseta: eso necesita además menos ventana o un Kdr con inactivación lenta medida. Lo detallo con números y sin elegir mirando la 3C.

---

## 1. Qué sostiene la meseta (descomposición de corrientes)

### 1.1 Diagrama de bloques (la zona como nudo)

```
            tallo 19,6 nS (51 MΩ)               unión 1–3 nS (despejada)
 CUERPO 13,5 pF ─────────────────── ZONA 2,44 pF ───────────────────── RAMAS 581 pF (τ ≈ 60 ms)
 electrodo, fuga 0,2 nS,            Para (ventana, ENTRA)              fuga 8,8 nS hacia −63
 Shal/Shaker (inactivados),         Kdr-Ks (SALE, poco)                → hacen de SUMIDERO
 A (3 nS, casi todo aquí)           Shaker 0,1 nS, fuga 0,04 nS
```

### 1.2 Curva I–V rápida (s congelada; el resto de compuertas en equilibrio; `diag_fase2_iv.log`)

Recorro el voltaje de la zona, despejo ramas y cuerpo, y calculo la corriente de electrodo que sostiene cada estado. Si esa corriente BAJA cuando sube Vz, hay un pliegue, es decir, biestabilidad.

| Punto | s congelada en | Pliegue (corriente sobre la de mantenimiento a −63,8) | Estado alto con la corriente de mantenimiento |
|---|---|---|---|
| A | s∞(−63,8) = 0,97 | de **−37,8 a +8,0 pA** (incluye el reposo) | zona −23,3 · cuerpo −23,8 · ramas −57,6 |
| A | s∞(−40) = 0,31 | 18,2 a 18,8 pA (casi desaparece) | — |
| A | s∞(−36) = 0,18 | ninguno | — |
| B | s∞(−63,8) = 0,67 (TEH1) | de −427 a −0,2 pA | zona −13,3 · cuerpo −14,3 |
| C | 0,67 | de −630 a +0,6 pA | zona −12,3 · cuerpo −13,5 |
| D | 0,97 | de +18 a +36 pA | zona −27…−22 · cuerpo −27…−20 |

**Balance de la zona en el estado alto** (pA; + = sale):

| | Para (ventana) | Kdr (Ks) | Shaker | Fuga | Hacia ramas | Desde cuerpo |
|---|---|---|---|---|---|---|
| A (mant. + 0,5) | **−62** | +2,9 | 0 | +1,5 | **+47** | +10 |
| B | **−91** | +10 | 0,1 | +1,8 | **+59** | +19 |
| C | **−109** | +35 | 0,1 | +1,9 | **+48** | +24 |
| D (mant. + 19) | **−74** | +1,6 | 0 | +1,3 | **+79** | −9 |

- **Las trazas del banco dicen lo mismo:** de +10 a +50 ms tras el disparo, Para −40…−120 pA, Kdr +2…+33, Shaker ≈ 0, A de la zona ≈ +2.
  - El cuerpo tiene +11…+15 pA de A (los 3 nS de A van sobre todo al cuerpo, por capacidad) y una fuga de +8…+11.
  - h vale 0,01–0,08: la ventana vive del pie de h∞ (O'Dowd −40/6), no de una persistente.
  - **P = 0 en A–C:** no es el NaP de la tabla.
- **La meseta se acaba cuando s baja.** Según el matemático, el pliegue desaparece con s < s_crit ≈ 0,40. Eso da 84 / 200 / 560 ms con τ lenta 1,5 / 3,58 / 10 s. En las trazas, s1 cae de 0,93 a 0,44 en 50 ms (punto A).

### 1.3 Qué NO la sostiene (quitando piezas; `diag_fase2_t_*.log`)

- **Las ramas no la sostienen, la combaten.** Si quito la unión (0,001 nS), la meseta SUBE: en A, de −24 a −19 mV en la zona; en B, de −16 a −10. Las ramas hacen de sumidero (50–90 pA). Lo que yo sospechaba, que la zona estaba «cargada por las ramas», es al revés.
- **El sello y el electrodo tampoco.** En el protocolo de Seki no hay sello: la corriente es constante.
- **Shal y Shaker inactivados:** a −20 mV, b∞ = 0,02–0,09 y a∞⁴ = 0,03. Aunque estuvieran disponibles, en la zona hay 0,1 nS de Shaker y en el cuerpo, 0,55.

### 1.4 Qué falta

- **(b) Para que no exista el estado alto** (estático) hace falta, en la zona, una conductancia de K **constante** extra de:
  - ≈ 5 nS (2 nS/pF) en A;
  - 30 nS (12 nS/pF) en B;
  - 50 nS (20 nS/pF) en C;
  - 2 nS (0,8 nS/pF) en D.

  Esto es con s recuperada (`diag_fase2_iv.log`, «sin pliegue»). Con la Ks de Gunay, que a −20 mV solo está abierta un 2,9 %, eso pide g_Kdr ≈ 20–40 nS/pF: la Hopf del matemático.
- **(a) Para la anchura** (dinámico): la Ks tarda τ ≈ 4 ms. 1–2 ms después del pico, n⁴ está al 0,4–1,3 %. Para 2 ms de anchura harían falta 80–500 nS/pF (matemático).

---

## 2. Por qué g_Kdr alta hace imposible la célula

**Ks de Gunay estacionaria, por cada nS/pF en la zona (2,44 pF), con E_K −97,9** 🔧:

| V (mV) | n∞⁴ | g (nS) | I (pA) |
|---|---|---|---|
| −63 | 3·10⁻⁵ | 0,0001 | 0,00 |
| **−45,3** | 7·10⁻⁴ | 0,0018 | **0,09** |
| −26 (zona en la meseta de la 3C) | 0,012 | 0,029 | **2,0** |
| −20 | 0,029 | 0,070 | 5,4 |
| 0 | 0,185 | 0,45 | 44 |

- **En −45 la Ks casi no hace nada.** La imposibilidad viene de la meseta de la 3C: la zona está a ≈ −26 mV, porque el tallo de 51 MΩ la deja 2,3 mV por debajo del cuerpo.
  - Allí cada nS/pF añade ≈ 2,4 pA en la zona (3,26 pA netos al escalón, según el matemático).
  - El escalón de 50 pA tiene que dar 21,75 mV con el sello: no queda sitio.
- Con g_Kdr 5 la unión ya baja de 1,38 a 0,95 nS, y el sello sube de 3,5 a 5,6 GΩ (`diag_fase2_iv.log`, (2)).
- **Límite real: 11,25 nS/pF** (matemático, comprobado con Ipara). `pasivoBanco` y `rPasivaPara` dicen «imposible» desde < 10 por la rejilla de 0,25 décadas (§3.1, M2).
- **Contribución a la conductancia de reposo:** a −45,3, 0,0018 nS por nS/pF. Con 10 nS/pF, 0,018 nS, frente a ≈ 1,65 nS de la célula: ≈ 1 %. **No es el reposo, es la meseta.**

---

## 3. ¿Montaje o estructura?

### 3.1 Montaje: lo comprobado

| Pieza | Comprobación | Resultado |
|---|---|---|
| Unidades | nS/pF × pF = nS; 1 nS/pF = 1 mS/cm² | bien |
| Convenio de signos de Gunay | Gunay escribe x∞ = 1/(1 + e^((V − V½)/k)) con k < 0 para activación (Tabla 5). Ks −12,85/−19,91 → nuestra boltz(vh −12,85, k +19,91); Kf inact. −45/6 → k −6 | bien, transcrito igual |
| Exponentes y τ | Ks n⁴, τ 2,03 + 1,96/(1 + e^((V − 29,83)/3,32)); Kf a⁴·b, τ como la Tabla 5 | bien (P3 OK, 41) |
| Compartimento del Kdr | `siz.shab` = g_Kdr del banco; cuerpo 0,07 (§13.15) | bien |
| Balance de corriente | el estado alto de mi álgebra coincide con el de las trazas del banco, a ±1–2 mV | bien |
| Topología | ramas DETRÁS de la zona (serie), como el plano | bien (es la decidida) |
| **M1. Pasivo «estacionario» frente a lo medido** | D1/ΔV se despejan con TODAS las compuertas en equilibrio. Con τ lenta 3,58–10 s, la s NO está en equilibrio en la ventana 0,3–5,5 s de la 3C. Además existe el modo `'protocolo'` de `rPasivaPara`, que mide como la diana | **corrección de montaje pendiente** (no explica la meseta, pero cambia sello/unión) |
| **M2. Rejilla de `pasivoBanco`** | 0,25 décadas y exige dos puntos válidos seguidos. Marca imposibles casos con solución (Wang g16 k10: unión 0,554 nS, sello 17,1 GΩ; matemático) | **corrección de montaje** (rejilla más fina o bisección en el intervalo válido) |

**Conclusión:** ningún error de montaje explica la meseta. M1 y M2 se corrigen gratis, pero el límite real de g_Kdr sube solo a 11,25 nS/pF y la meseta sigue con 11,25 (matemático).

### 3.2 Estructura: comparación con Gunay 2015 (`descargas/fase2_canales/Gunay_2015.txt`, Tablas 4 y 6)

| | **Gunay 2015, modelo de 2 compartimentos** (aCC) | **Nuestra zona** |
|---|---|---|
| C de la SIZ | 1,8 pF | 2,44 pF |
| NaT | 180 nS (100 nS/pF) | 20–312 nS (8–128 nS/pF) |
| **Ks (no inactiva)** | **700 nS (389 nS/pF), 3,9 × NaT** | 2–7 nS (1–3 nS/pF), 0,01–0,1 × Na |
| **Kf (rápido, inactiva)** | **200 nS (111 nS/pF), 1,1 × NaT** | 0,1 nS (0,041 nS/pF), 0,0005 × Na |
| Acoplamiento soma–SIZ | **1,3 nS (770 MΩ)** | **19,6 nS (51 MΩ)** |
| Dónde está el árbol | dentro del soma (la SIZ es un apéndice sin salida) | DETRÁS de la zona (la corriente del soma al árbol cruza la zona) |
| Ventana NaT (m∞³h∞, máx.) | **0,35 %** (h −47/5 y m −29,13/8,92 de Gunay) | **4,0–4,3 %** (h O'Dowd −40/6 y g∞ −25/4,3–5) |
| Modelo morfológico (Tabla 4, SIZ a 70 µm en el axón) | Ks 850, NaT 240 mS/cm² (3,5 ×) | — |

Lo que hace que la SIZ de Gunay repolarice:
- su K es 4–5 veces su Na (nosotros, 0,01–0,1);
- su ventana es 12 veces menor;
- su SIZ está detrás de 770 MΩ, así que el soma «ve» como mucho 1,3 nS de lo que la SIZ tenga abierto. El texto de Gunay lo dice: la conductancia de entrada del soma sube solo ≈ 1 nS de −60 a −30 mV, aunque la SIZ tiene 700 nS de Ks.

Nuestra zona no puede llevar ese K por dos motivos:
- (i) está a 51 MΩ del soma (anatomía) y el árbol cuelga detrás, así que cualquier K abierto a −25 se ve entero en la 3C;
- (ii) la ventana de Para con las curvas MEDIDAS en neurona de mosca (O'Dowd, media de n = 15) es 12 veces la de Gunay.

**Tres datos que lo confirman:**
1. **Aislar la zona como Gunay no sirve con nuestra topología** (`diag_fase2_iv2.log` (b)):
   - con un tallo de 770 MΩ y el árbol detrás, ninguna unión da ΔV 21,75 (sale 26–36 mV): la célula queda demasiado resistiva;
   - y aunque se pusiera la zona como apéndice lateral, el cuerpo (13,5 pF) detrás de 1,3 nS tendría τ ≈ 10 ms. La joroba del soma tendría ≫ 2,12 ms de anchura.

   **La anchura de Seki obliga a un acoplamiento cuerpo–zona ≥ C_cuerpo/1 ms ≈ 13 nS (≤ 75 MΩ)** 🔧. Es una razón independiente de la 3C contra la «zona aislada».
2. **El Kf de Gunay en la zona cabe en la 3C y arregla la anchura:**
   - estacionario a −26: a∞⁴·b∞ = 1,3·10⁻⁴ por nS (inactivado);
   - B con g_Kf = 1,11 × g_Na: sello 5,7 GΩ, unión 0,97 nS (`diag_fase2_iv2.log`);
   - en el tiempo (B): anchura en la zona **3,39 → 1,65 ms**; en el cuerpo, **sin repolarizar → 2,96 ms**; altura en la zona 61 mV.

   **Pero la meseta sigue** (cuerpo −20 mV de +10 a +40 ms), porque el Kf se inactiva y la ventana gana. En A, con poca g_Na, apenas cambia nada (zona 5,8 ms; cuerpo 47 ms).
3. **Kdr ×10 (fuera de la 3C)** baja la meseta solo 3–4 mV (A: −24 → −28; B: −16 → −18). Es la consecuencia de la n∞⁴ tan plana de la Ks.

**Veredicto:** ESTRUCTURA. Hay dos defectos que suman:
- **E1. Composición de K de la zona.** Falta el K rápido axonal. Su densidad se tomó del CUERPO en cultivo (0,041 nS/pF). Gunay muestra que el K de la SIZ se ve muy filtrado desde el soma, así que la medida somática no vale para la SIZ.
- **E2. Ventana de Para frente a K no inactivante con una zona pegada al soma.**
  - Con las curvas medidas de mosca, la zona necesita ≥ 2–50 nS de K constante a −20 mV para no ser biestable.
  - La 3C, vista a través de 51 MΩ, solo admite ≈ 0,3 nS de K constante a −26 mV.
  - Con la Ks de Gunay (sin inactivación) no hay g_Kdr que cumpla las dos cosas (factor ≈ 3 en el caso base; matemático §1).

---

## 4. Opciones y clasificación

**Criterio:** cada opción se juzga por Seki (umbral y anchura, datos de calibración ya gastados) y por la física. Ninguna se elige por cómo queda la 3C.

### 4.1 Correcciones de montaje (no gastan nada)

| | Qué | Efecto esperado |
|---|---|---|
| **M1** | D1/ΔV con `medida: 'protocolo'` (la misma medida que la diana), no con compuertas en equilibrio | cambia sello y unión cuando τ lenta ≥ 3,58 s; no quita la meseta |
| **M2** | `pasivoBanco`/`rPasivaPara`: rejilla fina (o bisección dentro del intervalo con sello posible) | el límite de g_Kdr pasa de < 10 a 11,25 nS/pF; no quita la meseta |
| M3 | El banco mide la anchura también en la ZONA (además del cuerpo) y apunta si el cuerpo vuelve por debajo del umbral en 20 ms | diagnóstico, no cambia el modelo |

### 4.2 Revisión estructural v2 (la regla permite UNA; razón independiente de la 3C)

**Recomendada: V2-K «potasio de la SIZ con la composición de Gunay 2015».**

- **Qué cambia:**
  - Shaker (Kf) de la zona = **1,11 × g_Na** (200/180 nS de la Tabla 6 de Gunay, 🟡 prestado ⚪ de una motoneurona);
  - cinética Kf de Gunay con la k de inactivación 11 de Ryglewski y Duch (ya en la tabla);
  - se quita el margen F {0; 0,041} de la zona, que venía de una densidad SOMÁTICA en cultivo.
- **Razones independientes de la 3C:**
  - (1) el único modelo publicado de neurona de mosca con SIZ separada pone en la SIZ un K rápido de la misma magnitud que el Na;
  - (2) Shaker es axonal (biología v2: «0 en ramas, axonal») y la densidad somática no vale para la SIZ (Gunay, filtrado);
  - (3) la anchura de Seki (2,12 ms) no se puede alcanzar con la Ks sola (τ 4 ms: harían falta 80–500 nS/pF).
- **gdl: 0 nuevos.** La razón es prestada y fija. Quita el margen F de la zona: −ln 2 si contaba.
- **Lo que hace (medido, punto B):**
  - anchura de la zona 1,65 ms;
  - anchura del cuerpo 2,96 ms (Seki 2,12 ± 0,40, ya a ≈ 2 SE con la anchura del dato);
  - cabe en la 3C (sello 5,7 GΩ, unión 0,97 nS).
- **Lo que NO hace:** quitar la meseta (E2). En A, con g_Na baja, ni siquiera arregla la anchura. Funciona solo cuando hay Na suficiente para un disparo nítido (zona ≥ 45 mV de altura).
- **Para E2 no tengo una segunda revisión estructural limpia.** Las dos salidas físicas son:
  - **(i) un Kdr que se inactive lento** (segundos), así no pesa en la meseta de 6 s de la 3C pero sí está disponible tras ≤ 3 s a −36 en Seki.
    - La Ks de Gunay se ajustó con escalones de 50 ms y prepulsos de 200 ms: no puede ver una inactivación de segundos.
    - Shab de *Drosophila* sí tiene inactivación lenta descrita, pero esto es un ⚪ de memoria: **pido al investigador la curva medida** (V½, k y τ de inactivación de Shab en neurona de mosca o en expresión).
    - Si existe medida, entra como DATO, sin gdl nuevos, dentro de la misma revisión V2-K («K de la SIZ»), porque es el mismo canal.
    - Aviso: si su inactivación ya es grande a −36 mV, tampoco estará en Seki. Funciona solo si b∞(−36) ≫ b∞(−26)/0,03. Lo comprueba la cuenta en cuanto haya curva.
  - **(ii) menos ventana:** h∞ de Ping (−48,3/6,1) da 1,2–1,3 % en vez de 4,0–4,3 %. Es un valor del MARGEN, no estructura: elegirlo es el parche n.º 1. La tanda `diag_fase2_t2` (Ping + Kdr 10 + Kf) está en la cola del PC (§6).
- **Rechazada: «zona aislada como en Gunay»** (apéndice lateral detrás de ≈ 1 GΩ). La anchura de Seki obliga a un acoplamiento cuerpo–zona ≥ 13 nS, y en serie la 3C se vuelve imposible (ΔV 26–36 mV). Razón: Seki y el cable, no la 3C.

### 4.3 Parches (lista congelada §13.8; solo si falla la v2 según su regla)

| N.º | Parche | ¿Sirve para esto? |
|---|---|---|
| 1 | h∞ Ping (0,69 gdl) | baja la ventana × 0,3; necesario casi seguro para E2 si no hay Shab con inactivación medida; solo no basta: en A y B la meseta sigue (−20…−27 mV) |
| 14 | inactivación lenta por disparo (Mickus, 1 gdl) | acorta la meseta (s cae antes), pero tapa el síntoma: la célula sigue siendo biestable |
| 5 | τ de entrada lenta en un punto (1 gdl) | ídem que el 14: la meseta dura 84 ms con τ 1,5 s y 560 con 10 s |
| 8 | k_a en un punto (1 gdl) | mueve la ventana poco (4,0 → 4,3 %) |
| 3 | KCNQ {0; 0,125 nS} | 0,125 nS × 0,23 a −23 = 0,03 nS: irrelevante |

**Mi recomendación de orden:**
1. M1 + M2 (gratis);
2. V2-K con el Kf de Gunay (0 gdl);
3. el investigador busca la inactivación lenta de Shab (si existe, entra en V2-K como dato);
4. solo si sigue la meseta, el parche n.º 1 (Ping) por su regla.

No propongo ninguno de los parches 5 y 14 para esto: acortan la meseta pero no quitan la biestabilidad, y fallarían con otro protocolo (por ejemplo, el experimento nuevo de Alberto).

---

## 5. Alcance y honradez

- Mis simulaciones son de DIAGNÓSTICO (una pieza cada vez, sin ruido, protocolo X1 de Seki). No calibran, no son candidatos y no miran la 3C salvo para comprobar si existe sello/unión (D1/ΔV).
- La razón 1,11 de Gunay es de una motoneurona larvaria (aCC), no de una LN ⚪. Es la única SIZ publicada de mosca.
- La anchura medida en el cuerpo depende de cómo `f2lib.anchura` encuentra el comienzo en una joroba lenta. Con el disparo nítido (V2-K) eso deja de importar.

## 6. Pendiente en la cola del PC (no cambia el diagnóstico)

- Estas tandas estaban todavía en la cola del PC a las 15:04, detrás de la malla del banco:
  - `diag_fase2_t2_{A,B,D}.log`, con las variantes 6–9: h Ping + Kdr 10 (3C despejada), Ping + Kdr 10 + Kf de Gunay, Kdr 10 + Kf, y Ping + Kdr 10 + Kf con el sello de Kdr 5;
  - `diag_fase2_t_D.log`.
- Dicen si «menos ventana + Kdr en el límite de la 3C + Kf» quita la meseta, es decir, la combinación V2-K + parche n.º 1.
- **Cuenta previa** 🔧: la ventana de Ping es ≈ 0,3 de la de O'Dowd. El K constante que hace falta baja de 20–40 a ≈ 6–12 nS/pF, lo que roza el límite de 11,25: si sale, será justo y poco robusto. El que lea los registros lo apunta aquí.

**Resultado (añadido al cerrar; ya no se necesita para la v2, rev. 37):** en `diag_fase2_t2_{A,B,D}.log` la meseta SIGUE en todas las combinaciones (h Ping + Kdr 10 ± Kf de Gunay: el cuerpo queda en −21…−25 mV de +20 a +100 ms en A, B y D). El Kf vuelve a estrechar el disparo en B (zona 1,6–1,8 ms; cuerpo 2,65–2,98 ms). Se confirma que «menos ventana + Kdr en el límite de la 3C + Kf» no basta (§1.4, E2). `diag_fase2_t_D.log` no devolvió resultados.
