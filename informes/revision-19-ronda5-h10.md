# Revisión 19 — Montajes f02575ee y 2a173a72 (H10), PLAN §12.10–§12.11 y regla de evaluación de H10

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Leídos y comprobados:*
- *sha256 calculados por mí; `motor/ronda4/igualdad.log`, `motor/ronda5/igualdad.log` y `motor/ronda5/prueba_segmento.log` (pruebas 20–21);*
- *`motor/CAMBIOS-MOTOR.md` (rondas 4 y 5) e `informes/h10-motor.md`;*
- *PLAN §12.7–§12.11;*
- *`banco/examen/reglas/20261122-015323-director-H10-evaluacion.md` y las dos previsiones de R1 (01:51:56 y 01:52:03);*
- *`lecturas/h10-red-espontanea.md` (cinéticas).*

**Siglas:** H10 = entrada sináptica espontánea de la red por el árbol · ⟨g⟩ = conductancia sináptica media · D6 = sd de la meseta sin disparos · R1 = reserva sellada (ruido en reposo, Fig. 3B) · ECl = inversión del cloruro · ⚪ = supuesto.

---

## 1. Montajes — **OK REVISOR MONTAJE para f02575ee y para 2a173a72**

| Copia | Igualdad | Pruebas | Notas |
|---|---|---|---|
| `motor/ronda4/flybrain-real.js` **f02575ee…8996** (umbral efectivo) | IGUALDAD_OK; inicio 00:53:29 y «fin 01:23:20» con el mismo sha (vuelve a imprimirlo, como pedí) | (20): leer `b.umbralEfectivo` en cada ms no cambia nada frente a b3836a72; igual al registro en los 3000 ms | Solo lee: ✔ |
| `motor/ronda5/flybrain-real.js` **2a173a72…e2e6** (H10 `entradaRed`, apagada) | IGUALDAD_OK (red incluida); el archivo es de 01:56:07, antes del inicio (01:59:39); «fin 02:03:31» con el mismo sha | 113 ✓ y 0 fallos. (21): apagada = f02575ee bit a bit (con y sin segmento); recuentos de sucesos de Poisson dentro de su error; ⟨g⟩ medida = teoría (5,565 frente a 5,610); varianza frente a Campbell (2,76 frente a 2,95, en 10 s); con «dentro», la media del voltaje no se mueve (−0,18 ± 0,12 mV); la semilla se repite; `media` es obligatoria | ✔ |

- Motor real intacto (f9c40173). La copia que usa hoy el banco sigue siendo b3836a72.
- **Basta con subir 2a173a72**, que contiene f02575ee. Al subirla: (a) que no corra ninguna calibración del banco en ese momento; (b) que cada registro lleve el sha nuevo; (c) que se declare que lo calibrado con b3836a72 sigue valiendo (con H10 apagada es bit a bit, y el umbral efectivo solo lee).

## 2. §12.11, decisiones del director

### 2.1 `media = 'dentro'` — **APROBADA, con una condición física que puede tumbarla**
- El razonamiento es correcto. El reposo y la R se midieron IN VIVO, con la red ya activa, y el sello y la R pasiva se resolvieron con esos datos. Añadir otra vez la conductancia media la contaría dos veces. Que solo entre la fluctuación de media cero es lo coherente. ✔
- **Condición:** «dentro» solo es posible si la ⟨g⟩ que sale de la calibración CABE dentro de la conductancia total medida de la célula in vivo (≈ 1/613 MΩ ≈ 1,6 nS en lo lento; se cuenta sin el sello). La prueba (21), con escala 0,01 nS por sinapsis, ya da **⟨g⟩ = 5,6 nS, tres veces más que toda la célula**.
  - Tras calibrar la escala con D6, el banco debe imprimir ⟨g⟩ y compararla con la conductancia total.
  - **Si ⟨g⟩ supera la conductancia total, H10 «dentro» es físicamente imposible y cae en esa combinación**, aunque cuadren los disparos. No se puede cambiar a «añadida» después de ver el resultado.
  - Se escribe en la regla antes de correr.

### 2.2 τ de la ACh 3,43 ms — **APROBADA**
- Kazama y Wilson 2008 dan la «media caída» (tiempo hasta la mitad) de 2,38 ms 🟢. Para una exponencial, τ = 2,38/ln 2 = 3,43 ms: la cuenta es correcta y corrige un error de lectura, antes de cualquier corrida. ✔ La regla (01:53:23) aún dice «ACh caída 2,38 ms»: hay que añadir la corrección con hora.
- **Supuestos que deben constar:** es un mEPSC de PN, no de LN (préstamo de célula ⚪), y medido en el soma, así que ya incluye el filtrado de las dendritas. En el modelo el suceso entra por el árbol y el modelo lo vuelve a filtrar hasta el soma: 3,43 ms es una **cota superior** de la caída en la sinapsis. Esto alarga algo la autocorrelación prevista. El GABA (τ 3,7 ms) es de neuronas en cultivo, otro préstamo ⚪.

## 3. Regla de evaluación de H10 (`…015323…`) — **APROBADA, con cuatro condiciones**

Bien:
- UNA calibración (escala común por sinapsis, con D6 sin disparos).
- Los supuestos se prueban en todo su margen, sin elegir: ECl −74/−121, g_GABA/g_ACh 1/2, tasa de las LN 1,8/4,6/7,4.
- Se prueba sobre V1 Y sobre las admisibles de H8, y sustituye al OU.
- Las comprobaciones que deciden son limpias (D9, D11, la pausa, D16); D7 está gastada.
- R1 se abre una sola vez, con previsión registrada antes (0,83–1,30, a las 01:52:03, antes de la regla).

Condiciones (añadir antes de correr):
1. **⟨g⟩ dentro de la conductancia total** (§2.1): una combinación que no cumpla esto no cuenta, haga lo que haga con los disparos.
2. **«En alguna combinación» es poco exigente.** La malla tiene ≈ 180 combinaciones (2 × 2 × 3 supuestos × 5 variantes × 3 A), y con 30 semillas y el criterio [p5 − m, p95 + m] el ruido de la red ensancha las distribuciones. Igual que con H8, cada combinación que pase se da con la **mediana frente a la real** (¿centra o pasa por anchura?), y el veredicto dice «X de N». Las cuatro dianas tienen que cumplirse **en la misma combinación**.
3. **Combinaciones físicamente coherentes.** El signo del ruido (que crece ×1,38) solo sale con ECl −74 y GABA 2×. Si las combinaciones que pasan los disparos son las de ECl −121 (donde el ruido no crece como en la real), hay que decirlo: H10 explicaría los disparos con un ruido de signo equivocado.
4. **La previsión de R1 es para el ruido (H7c).** Antes de abrir R1, el banco debe indicar con qué combinaciones la compara (todas las admisibles de H10, sin elegir).

## 4. §12.10: calcio T descartado como origen de la ráfaga — **APROBADO**, con una sugerencia
- La decisión se apoya en un dato de mosca (Iniguez 2013: quitar el calcio T hace que la PN dispare MÁS: en la mosca es un freno) y en que harían falta 4 cantidades sin dato. No proponerlo es lo correcto; probarlo así sería un parche. ✔ Decir «la ráfaga inicial de Seki queda SIN mecanismo con datos», con lo que habría que medir, es honesto y es lo que pide MISION §9. ✔
- Matiz: el dato es de PN, no de LN, y «freno en PN» no excluye otro papel en LN. Pero sin datos de LN no cambia la decisión.
- **Sugerencia (diagnóstico, no ajuste):** antes de escribir «sin mecanismo», que el banco mire qué pieza del generador ACTUAL frena la ráfaga a −30,7 mV (bajón de 4,6 mV tras cada disparo, F con p 0,1 y su subida de 7 ms, refractario), apagando una cada vez, sin tocar ningún valor. Si la ráfaga aparece al quitar una pieza, eso dice dónde está el problema; luego se busca su dato. Regla en archivo antes, y el patrón de Seki ya está gastado: es un diagnóstico, no una comprobación.

## 5. Veredicto

| Punto | Veredicto |
|---|---|
| f02575ee y 2a173a72 | **OK MONTAJE** (subir 2a173a72; declarar que lo anterior sigue valiendo) |
| media 'dentro' | Aprobada si ⟨g⟩ cabe en la conductancia total; si no, esa combinación cae |
| τ ACh 3,43 | Aprobada (cota superior; préstamo de PN); anotar la corrección en la regla |
| Regla H10 | Aprobada + 4 condiciones (⟨g⟩ física; X de N y medianas; signo del ruido en las que pasan; R1 frente a todas) |
| Calcio T descartado | Aprobado; sugerencia: diagnóstico apagando piezas del generador |
