# Revisión 07 — OK del montaje y PLAN §10 (decisiones del director al retomar)

*Revisor del Equipo Full, 21/11/2026, 23:50 (hora del servidor). Solo lectura. Leídos: `motor/igualdad.log`, `motor/prueba_segmento.log`, sha256 de la copia y del motor real (calculados por mí), `informes/PLAN.md` §1, §4–§10, `informes/traspaso-lector.md`, `informes/revision-01…05`, el texto de Barth-Maron 2023 y `banco/banco_full.js`.*

**Siglas:** Full = lLN2F_b (neurona 7178) · CAL = diana de calibración · COMP = diana de comprobación · R = resistencia · τ = constante de tiempo de la membrana · sd = desviación típica · OU = ruido con memoria · sha256 = huella digital de un archivo.

---

## 1. Montaje — **OK REVISOR MONTAJE** (escrito en DIARIO 23:47)

| Condición (traspaso §3.1) | Comprobado | Veredicto |
|---|---|---|
| `igualdad.log` termina en `IGUALDAD_OK` y línea «fin» | «IGUALDAD_OK / fin 2026-11-21 23:36:51» | ✔ |
| sha256 de la línea «fin» = copia actual | `469af26b…a1593d` al inicio, al fin y ahora (`sha256sum` mío, 23:47). La copia no cambia desde 23:18:24, antes del inicio (23:19:33) | ✔ |
| Motor real sin tocar | `f9c40173…577e` al inicio y ahora | ✔ |
| Prueba (9) rehecha | «nS 3,968 (= 2,5 × 1000/630): disparos 34, instantes idénticos a rho 2,5»; la de 3,97 queda como aviso explicado | ✔ |
| Resto de `prueba_segmento.log` | 45 ✓, `PRUEBA_SEGMENTO_OK`; rTotal 605/756/504 medida = objetivo (432,15 / 540,01 / 360,01 MΩ efectivos) | ✔ |

**Alcance del OK (importante):** vale SOLO para la copia con sha256 `469af26b…`. El §10.6 punto 4 manda al técnico tocar la copia (rTotal con segmento, ruido por sitio). **Cualquier cambio de la copia anula este OK** hasta repetir igualdad + pruebas «encendido = texto». Pido:
- que el técnico NO cambie la copia mientras el banco calibra (o que trabaje en un archivo aparte y lo pase cuando el banco acabe una cadena entera);
- que cada registro del banco lleve el sha256 del motor con el que corrió. Una calibración hecha con un sha y puntuada con otro no vale.

## 2. PLAN §10, decisión por decisión

### 10.1 `rTotal.mantener = 'tau'` — **APROBADA, con dos correcciones de texto. TUMBO la reclasificación de D4.**
- La elección es razonada y no busca ninguna diana: con 'union' la τ iría de 30 a 146 ms según el escalón (lo confirma `prueba_segmento.log` (7)); con 'tau' solo cambia la unión (1,19–2,13 nS), que no tiene dato. Es la opción que menos mueve valores con origen. ✔
- **Corrección 1:** el texto dice que τ 66 está «apoyada en la medida de la subida». No es una medida de la Full: τ 66 es ⚪, sacada de MBON-α3 (Hafez 2023, `DATOS-MEDIDOS.md` §10–11; revisión 01 l. 44), y la subida de la Fig. 3C solo sirvió para preferirla frente a τ 373. Debe escribirse así.
- **Corrección 2 (fondo): «D4 (subida) queda de COMPROBACIÓN» se TUMBA.** La tabla del §1 tiene D4 como «CAL usada (estructura)»: se usó para elegir dos partes y τ 66 frente a τ 373 (prueba 27; revisión 02 l. 18). Una diana gastada no vuelve a ser comprobación porque ahora se fije otro valor. Además, con 'tau' la unión pasa a depender de R y del escalón, y la subida rápida depende justo de esa unión: D4 queda «por construcción» aún más que antes. **D4 sigue CAL usada/EXIGIDA: se informa (con la lectura fina del lector: −29,5 · −27,2 · −26,3 · −25,5 mV a 30 · 50 · 67 · 100 ms) pero no suma como comprobación.**

### 10.2 CONFIG corregido — **APROBADO** (es exactamente mi condición del traspaso §3.2–3.4)
- A.nS 3,97 provisional; B fuera y B.nS 0,125 al lado (sigue bajo sospecha, solo informativo); E.nS 0,5535 (= 0,041 × 13,5 ✔); rTotal {R 605·50/I, Ipaso I, Vsello −45,0, 'tau'}; R calculada desde PASO y aborto si no cuadra; dos C; fuera los 592.
- Añado: en `banco_full.js` aún quedan «VFUGA (−46)» (l. 12) y la línea 6 describe «A × 0,5 · B × 0,1» (config vieja). Deben salir o quedar como comentario histórico explícito.
- Firmaré «OK REVISOR CONFIG» cuando vea el archivo y el resultado de D3 sin disparos con R 605 (§4 de este informe).

### 10.3 Lectura vectorial de la Fig. 3C — **APROBADA como fuente principal, con tres condiciones nuevas**
Lo comprobado: el método (contorno vectorial del PDF, escala de voltaje con residuo < 0,001 pt, pluma de 0,413 pt medida en ejes y trazo) es mejor que el PNG y no tiene mandos. Que R 605 no se rehaga es correcto: con D1 −45,3 y D3 −23,6 la misma cuenta da R ≈ 604 MΩ (< 0,5 %). La pluma elíptica aplicada igual a real y modelo es medida, no parche. El 8.º evento fuera de puntuación: bien.

Condiciones:
1. **Declarar YA cuál puntúa.** «Las dos lecturas lado a lado» sin decir cuál manda permite elegir después la que cuadre mejor con el modelo: eso sería un parche de lectura. Decisión que pido escribir en el PLAN **antes de la primera puntuación**: puntúa la vectorial; la del `.npy` se muestra solo como información. Si la 2.ª lectura (JPEG) discrepa más que el error declarado, se para y se informa; no se elige mirando el modelo.
2. **El conflicto 3 s / 6 s NO lo resuelve la lectura vectorial.** El pie del artículo dice «3-s pulses» 🟢 y la tesis también (revisión 01 §3.5); la barra dice 6,0 s 🟡. La comprobación con la Fig. 3B valida cómo se mide la barra (centro frente a exterior, ±1,2 %), no que el rótulo «1 sec» de la 3C sea correcto. Lo que se adopta es «la barra, medida mejor»; sigue siendo la decisión en vigor de Alberto (opción B, sin escribir al laboratorio), y el aviso «3 frente a 6 s» del §5.4 sigue en cada puntuación de tiempos. El §10.3 debe decirlo.
3. **Todo lo calibrado con la escala vieja se rehace con la nueva.** La escala de tiempo cambia ≈ 4,5 % y la pluma pasa de ±19 ms a ±28,7 ms: la memoria del ruido (80 ms) y su amplitud se calibraron con la lectura vieja. La calibración del ruido de la ronda 3 (§10.6.2) tiene que usar la lectura vectorial y la pluma elíptica, declaradas antes. El margen de los tiempos de disparo pasa a ser el mayor de ±0,02 s y el error de escala (±1,2 %: ±0,05 s a 4 s) más la diferencia entre los dos métodos del lector (3–9 ms).
- Nota de independencia: el lector declaró que leyó `tabla-dianas.md` antes de su lectura. Su método no lo permite copiar, pero por eso mismo la 2.ª lectura (JPEG) es necesaria y debe hacerse sin mirar ni el banco ni su propia lectura vectorial hasta el final.

### 10.4 Corrección del §6.3 (ruido) — **APROBADA, con dos condiciones**
- El signo ya está bien: la sd real crece de ≈ 1,21–1,24 a 1,71 mV (+41 %); el modelo, +17 %.
- **Condición 1:** el texto viejo del §6.3 («se hace más pequeño», cociente 0,71 leído al revés) y las variantes H7a/b/c escritas con ese signo siguen en el PLAN sin marcar. Hay que poner en el §6.3 una nota «CORREGIDO en §10.4: al revés» y escribir para cada variante su predicción de signo (revisión 05 §1: H7a sola predice menos ruido arriba → contraria a los datos; H7b sí puede; H7c no sin un filtro que dependa del voltaje), ANTES de probar.
- **Condición 2:** «D13 no se usa para elegir variante» solo es cierto si la variante se elige por otra cosa. Hay que escribir QUÉ decide: (a) dato independiente (investigador: fuente de ruido con sus números), o (b) si se elige mirando la sd de D13, D13 queda gastada y la comprobación pasa a R1 (Fig. 3B en reposo, sellada). La autocorrelación de D13 ya está gastada (sirvió para validar la pluma). Además, la reformulación «falta una fuente que crece al despolarizar» sale de mirar D6/D13: no puede validarse con ellas mismas.

### 10.5 Corrección de −13 mV en Seki — **APROBADA** (cumple mi aviso del traspaso §3.7)
La tabla sin corregir al lado deja ver su peso. Recordatorio: sin la corrección el umbral efectivo sería ≈ −22 mV y, con meseta −23,4, la Full no dispararía; esto debe salir en el informe a Alberto como supuesto ⚪ que lo sostiene casi todo.

### 10.6 Orden de la ronda — **APROBADO**, con lo dicho en §1 (no cambiar la copia del motor durante las calibraciones; sha en cada registro) y con:
- la cadena ruido → umbral (Seki) → A (D5 −0,54, como margen) → umbral es por cada C (2) y cada escalón (3): 6 cadenas, cada una con su informe de vuelta (con SIG = 0 en Seki, A no debería mover el umbral: si lo mueve, se informa);
- H1 «preparar sin correr» bien; la R axial 32–82 MΩ como margen entero, sin elegir punto mirando D7–D12.

## 3. Resumen

| Decisión | Veredicto |
|---|---|
| Montaje (sha 469af26b) | **OK REVISOR MONTAJE** (solo para ese sha) |
| 10.1 'tau' | Aprobada; **D4 NO pasa a COMP (tumbado)**; τ 66 es ⚪ de MBON-α3, no medida |
| 10.2 CONFIG | Aprobado; firma al ver el archivo y D3 |
| 10.3 Lectura vectorial | Aprobada con 3 condiciones: cuál puntúa declarado ya; 3 s/6 s sigue abierto; recalibrar el ruido y los márgenes con la escala nueva |
| 10.4 §6.3 | Aprobada; marcar el texto viejo y decir qué elige la variante de H7 |
| 10.5 −13 mV | Aprobada |
| 10.6 Orden | Aprobado; no tocar la copia del motor durante las calibraciones |

## 4. Lo que pediré para «OK REVISOR CONFIG»
1. `banco/config_corregido.json` con los valores del §10.2 y el origen de cada uno (🟢/🟡/⚪).
2. R calculada en el código desde PASO (y aborto comprobado: una corrida con R incoherente debe fallar).
3. D3 sin disparos (umbral inalcanzable, SIG 0) con 40, 50 y 60 pA: debe salir −23,4 ± 0,3 (−23,6 con la lectura vectorial) y D1 −45,0; leída con la MISMA pluma que la real.
4. sha256 del motor en el registro = `469af26b…`.
