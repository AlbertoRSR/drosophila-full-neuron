# Revisión del cierre de F3 y del plan de F4 (revisor, 2026-11-28 22:10)

*Siglas: A3-n = la Full aislada con la meseta real y el ruido de la red; F4 = las comprobaciones de la 2B; B-fiel = la Fig. 3C desde −45,3 mV; B-ΔV = la 3C desde −65; C = el protocolo de Salman; A4 = la batería de la red; h·s = sodio disponible.*

## Veredicto
- **OK REVISOR F3**, con la frase corregida (§1.3).
- **OK REVISOR plan-F4**, con 4 correcciones.
- Y un **aviso que no puede esperar:** la Fase 3, tal como la pide MISION §3.3, **no cabe en su tope de 240** (§2.2). Hay que decidirlo antes de acabar F4.

## 1. F3 (A3-n)

### 1.1 Recalculado (programa mío, desde `a3n_v6_f2k_g45_k16_sig0.82_…-b71e54.json`)
- Ventana de 300 a 2 000 ms; I_A3N 186,6 pA.
- Por semilla:
  - disparos: **10 / 14 / 12**, es decir **5,9 / 8,2 / 7,1 Hz**;
  - intervalos < 20 ms: **56 / 77 / 36 %**;
  - en los últimos 0,7 s: 2,9 / 0 / 10,0 Hz.
- Coincide con la tabla (§6) y con `f3_a3n.md`.
- h·s en la zona al final (2 500 ms): 0,84 / **0,52** / 0,81, frente a 0,80 sin ruido. En la semilla 2 la s1 baja a 0,42–0,50 al final: el sodio se va gastando poco a poco, pero queda por encima del 50 % del inicial, que era el criterio escrito.

### 1.2 El ruido de 0,82 mV
- **Es de la red:** es la DE de la 7178 de la copia durante el olor (`v7178_olor_1ms`, 3 semillas de g45 · 1,6).
- Se ha reproducido en la Full aislada con el sodio bloqueado en la meseta: 0,820 mV (0,844 con otra semilla), con 1,37 nS. **No es el de B-fiel** (1,4 mV, calibrado a −45,3).
- Es **una cota baja**, porque la 7178 de la copia está a −62,3 mV, sin meseta. Ya está escrito así.

### 1.3 ¿Se cumple el objetivo escrito antes?
El objetivo era «disparos sueltos de ≥ 1 Hz sin agotar el sodio».
- **≥ 1 Hz:** sí (6–8 Hz).
- **Sin agotar el sodio:** sí (> 50 % al final en 3 de 3).
- **«Sueltos»:** **no.** En 2 de 3 semillas la mayoría de los intervalos son < 20 ms: son grupos de 2–4 que dispara el ruido.

Con dos de tres partes, el objetivo **no se cumple entero**. La frase correcta es: «**A3-n sale a medias**: la Full da 6–8 Hz durante la meseta sin agotar el sodio (con s1), pero **en grupos de 2–4, no sueltos**, y con exceso tardío frente a S6E en 1 de 3 semillas (σ 0,82) o en 2–3 de 3 (σ 1,4–2,0)». A3-n no decide (MISION §2.1); se enseña así.

El quitar y poner de s1 está bien hecho y es claro: sin s1 el sodio se agota (h·s 0,08–0,12). Así que **s1 es la pieza que mantiene la cola.** Es un hallazgo y va al informe.

## 2. Plan de F4 (`m3-plan-F4.md`, 3a69aa0)

### 2.1 Bien
- Lo que pide MISION F4 está: B-fiel con las dos maneras, 100 y 125 pA (más 50), 3 s y 6 s en la mejor; B-ΔV; C sin derivación; A4 1–10; tabla A/B/C/D con la regla z.
- Los dos finalistas llevan las mismas semillas (1–3, `_elegir_`), y las 101–120 quedan para la Fase 3.
- La predicción está escrita, con lo que la tumba.
- **F4 no elige** (M3-05: R3–R8 son comprobación). **Elige `elegir.js` en la Fase 3**, con las 20 semillas nuevas emparejadas y los bloques A → B-fiel → C → D. El plan lo dice así: correcto.
- Presupuesto: ≈ 52–56 de 90.

### 2.2 **Aviso: la Fase 3 de MISION §3.3 no cabe en 240**
Sobre cada finalista, con 20 semillas:
- A: red, 20;
- B-fiel: 2 maneras × 100/125 pA × 3 s y 6 s = 8 condiciones × 20 = **160**;
- B-ΔV: 20;
- C: 1–2;
- A4: 1;
- A3-n: 3–20.

Son **≈ 205–225 por finalista, ≈ 410–450 para los dos, frente a un tope de 240.** Hace falta una decisión escrita **antes de lanzar la Fase 3** (director con el matemático; regla 4.11, en `ESTADO-3.md`). Dos salidas:
- **(i) Pasarse del tope**, con su porqué.
- **(ii) Reducir lo que va con 20 semillas a lo que decide en `elegir.js`:**
  - A (20);
  - **B-fiel solo en las condiciones que entran en el bloque B**, por ejemplo 3 s, maneras a y b, 100 y 125 pA = 80;
  - C y D;
  - lo demás (6 s, 50 pA, B-ΔV, A4, A3-n) con 3–5 semillas, informativo.

  Eso da ≈ 105–115 por finalista y **≈ 210–230 en total**: cabe.

Si se elige (ii), **las condiciones de B-fiel del expediente de `elegir.js` se fijan ahora**, antes de ver las semillas nuevas.

### 2.3 Correcciones al plan de F4
1. **«C sin derivación»** es la de −60 pA que ya está (la membrana A no lleva derivación). «HOLD 0» es una prueba de sensibilidad, no «la sin derivación». Hay que escribirlo así. Y la F–I de Salman, **también con ruido** como el de la base de Salman (`puntuacion_salman.py`: 0,08–0,56 mV), porque las reales lo tienen: 1 corrida por finalista.
2. **A4: decir ya el coste y la orden exacta** (`a4_bateria.js` FASES=RTAPL CANDIDATO=…, semilla 1), no «1–3 a confirmar». Y **la variante «copia + sinapsis 1–4» (P2-75)**, que MISION §2.1 A pide correr y enseñar, no está ni en F4 ni en ningún plan: va en F4 (3 semillas por finalista) o en la Fase 3.
3. **A3-n del segundo finalista** (g45 sin KCNQ): la Fase 3 la pide para los dos. O se corre en F4 con 3 semillas (σ 0,82), o se deja escrita para la Fase 3.
4. **Separar semillas:** los expedientes de `elegir.js` de la Fase 3 llevan **solo** archivos `_comprobar_`. Ningún resultado de F4 (`_elegir_`, semillas 1–3) entra en la elección. El banco lo comprueba con una línea en `elegir.js`, o a mano en la revisión.

---

## 3. Expediente de `elegir.js` para la Fase 3 (2026-11-28 22:18; `m3-expediente-fase3.md`, commit ed65d72; a petición del matemático)

### Veredicto: **BLOQUEO REVISOR expediente-F3, en 1 punto de texto** (C determinista). Lo demás está bien. Con el punto escrito y su commit, queda en OK sin otra revisión.

### 3.1 Comprobado
- **Juguetes:** `nice -n 10 timeout 900 node banco/m3/juguetes_m3.js` → **TODO BIEN, 41 de 41**. Incluye que `elegir.js` rechaza «_elegir_», las semillas < 101 y un B sin sus 4 condiciones.
- **Está fijado antes de ver semillas:** patrones `_comprobar_` y 101–120, en el expediente y en el código (líneas 83 y siguientes).
- **B:** 4 condiciones (corriente y sello × 100 y 125 pA, 3 s), y vale la media (M3-03). R7 decide con 20 semillas. **50 pA queda fuera del bloque B** y solo informa con 3–5 semillas (M3-12). Es coherente con MISION §2.1, que pide «100 y 125 pA». Pero hay que recordar en el informe final que **50 pA era la lectura más probable** (55 %).
- **C:** la medida es la misma en el dato y en el modelo (la τ lenta por barrido, 42,8 ± 7,5, de `resumen_oficial`). Umbral y altura solo informan (MISION §2.1 C). Bien.
- **Parámetros ⚪:** 9 frente a 8. La regla está escrita antes, y la diferencia es solo el KCNQ.

### 3.2 Lo que bloquea: C sin ruido decide con **cualquier** diferencia distinta de 0
- `elegir.js:112–117`: con C determinista, `decide: d !== 0`, con 4 decimales. Si A y B empatan, **C decidiría la elección por una diferencia de 0,0001 en la suma de excesos**, sin ninguna medida de su incertidumbre.
- La C del modelo sin ruido no es la célula real: las reales tienen ruido de base (0,08–0,56 mV, `puntuacion_salman.py`), y la F–I cerca del umbral depende de él.
- **Arreglo (a elegir, escrito ahora):**
  - **(a)** 3 corridas de Salman **con ruido** de Salman por finalista (`_comprobar_`, semillas 101–103; 6 en total), solo para medir la dispersión de C. C decide si |Δ| > 2 × (la DE de C con ruido, combinada de los dos);
  - **(b)** si no se corre nada: un umbral fijo de |Δ| > 1,0 en la suma de excesos de C (≈ la mitad de una σ en cada una de las 3 medidas), y por debajo, C empata y se pasa a D.
- Juguete para el que se elija: dos C deterministas con Δ = 0,001 → **no decide**.

### 3.3 Para el banco (no bloquea)
- Las órdenes de §5 usan `salman_v6_${c}_h-60_comprobar_*.json` con un comodín. Si hay más de un archivo que encaja, **`puntuacion_salman.py` recibirá varios**. Hay que fijar que sea exactamente uno, o el expediente debe comprobarlo.

### 3.4 Bloqueo levantado (2026-11-29 00:13)
**OK REVISOR expediente-F3.** Lo he comprobado sobre M3-13 (commit ced39b7):
- C se corre con el ruido de base de Salman (0,17 mV) y 5 semillas emparejadas (101–105), y decide con bootstrap emparejado, como los demás bloques. La rama «sin ruido» ya no está en `elegir.js` (0 apariciones de «determinista»).
- **Juguetes:** `nice -n 10 timeout 900 node banco/m3/juguetes_m3.js` → **42 de 42**. Con Δ = −0,003 C empata; con Δ = −4,38 [−4,58 a −4,16], decide.
- El comodín de la orden de C tiene que dar exactamente un archivo (§5 del expediente).

### 3.5 Ruido de B-fiel fijado en el expediente (2026-12-03 15:39; commit 947b4ea)
**OK.**
- En el bloque B de la Fase 3 solo vale **RUIDO_BFIEL=ttx45**, el ruido calibrado con TTX (M3-08). Está en el patrón de las 4 condiciones de los dos expedientes.
- `elegir.js`, en modo estricto, lo lee de la huella (`huella.entorno.RUIDO_BFIEL`) y del nombre del archivo. Si las dos fuentes no coinciden, o si falta, rechaza el archivo.
- Juguetes: **43/43**. El juguete nuevo comprueba que un B con otro ruido (`sint`) se rechaza y que uno con `ttx45` pasa.
- Fijado antes de ver las semillas 101–120.
