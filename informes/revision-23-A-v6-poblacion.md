# Revisión 23 — Regla v6 de A: réplica de población de Seki Fig. 2D4

*Revisor del Equipo Full, 22/11/2026, con el banco arrancando. Solo lectura. Leídos: `banco/examen/reglas/20261122-022434-director-A-con-Seki-fig2-v6-poblacion.md`, PLAN §12.19 y `lecturas/seki-tabla-vs-fig2.md` (citas literales de los métodos y de la Tabla 1).*

**Siglas:** DE = desviación típica entre células · SE = error de la media · N(μ; σ) = distribución normal · A = potasio activado por calcio · ⚪ = supuesto.

---

## 1. Veredicto general — **la v6 VALE (no se tumba)**
Replicar la operación de Seki (varias células con umbrales dispersos, escalones de 5–10 mV, frecuencia tras el primer disparo, interpolación a la rejilla de 5 mV y media de las células) con una población de modelos es lo correcto. La dispersión sale de un dato (DE 7,9 🟢), no se ajusta. Coincide con lo que propuse en la revisión 22. ✔ Hay que arreglar cuatro cosas, ANTES de usar el resultado.

## 2. Los tres puntos que pregunta el director

### 2.1 Umbrales sacados de N(−36,0; 7,9) — ✔, con dos añadidos
- La media y la DE son de la Tabla (n = 4), corregidas −13,8, y la conversión a umbral base usa la tabla del banco con la misma A y variante: correcto.
- **La DE con n = 4 es muy incierta:** su intervalo del 95 % va de ≈ 0,57 a 3,7 veces el valor (≈ 4,5–29 mV), y la media tiene un SE de ≈ 4 mV. Además, la figura tiene 2 células que no están en la Tabla. **Añadir como información** (sin elegir): DE 5 y 12 mV. Si el margen de A cambia mucho, se dice «A depende de la dispersión supuesta».
- **Recorte:** hay que escribir qué se hace con un umbral sacado que quede fuera de la tabla «base → efectivo» del banco (por ejemplo, por debajo del reposo). Propongo volver a sacarlo (normal truncada a la zona de la tabla) y decir cuántos se han vuelto a sacar.

### 2.2 Escalones fijos de 7,5 mV — **mejor de otra forma**
- Seki dice «3 to 20 pA to induce **5–10 mV** step changes … **depending on the input resistance of the neurons**» 🟢: el salto lo eligieron por CÉLULA.
- Con 7,5 fijo desde −50, todas las células caen en los mismos voltajes (−42,5, −35, −27,5, −20…), y dos de ellos coinciden con puntos de la rejilla (−35 y −20). Eso crea un patrón de interpolación común a toda la población que la real no tiene.
- **Propuesta (sin números nuevos):** el salto de cada célula se saca de una uniforme entre 5 y 10 mV (el intervalo que da el artículo). Con 5, 7,5 y 10 fijos al lado, como información. Si se mantiene el 7,5 fijo como decisión, hay que dar la sensibilidad y decir que puede sesgar justo los puntos −35 y −20.

### 2.3 Criterio de «6 de 8 puntos» — **demasiado blando: cambiarlo**
- Los puntos −50, −45 y −40 son 0 Hz en la real, y la población casi nunca dispara ahí: con umbrales N(−22,2; 7,9) sin corregir, la probabilidad de un umbral por debajo de −40 es ≈ 1 %. Se cumplen casi siempre y no dicen nada de A. **«6 de 8» equivale a acertar 3 de los 5 puntos que informan**, y deja fallar los que importan.
- Además, el ajuste por «error relativo al cuadrado» da un peso enorme a −35 (real 1,05 Hz). Ese punto lo deciden los umbrales, no A.
- **Cambiar antes de usar:**
  - **ajuste:** chi cuadrado con la SE de la figura, Σ((f_modelo − f_real)/SE)², sobre los puntos con frecuencia real > 0 (−35 … −15);
  - **margen:** las A cuyas réplicas (p5–p95) contienen la real en **al menos 4 de los 5 puntos de −35 a −15, y siempre en −20 y −15** (donde A pesa).
  - Los puntos de 0 Hz se comprueban aparte (que la población no dispare ahí) y no cuentan para A.

## 3. Otras condiciones
1. **Interpolación fuera de rango:** escribir qué pasa si el último escalón de una célula queda por debajo de −15 (no extrapolar; seguir los escalones hasta pasar −15).
2. **El voltaje con que se interpola** es la base sin disparos (v4), y la media del trazo va como información. Está bien, pero queda como supuesto ⚪ (el artículo no lo dice), y la media del trazo del modelo tiene el sesgo medido de la revisión 22.
3. **Orden:** si el banco ya ha corrido algo con los criterios de la v6 antes de este cambio, se declara, y la calibración se rehace con los criterios nuevos, escritos en una v6b con hora. Los cambios que pido no dependen de ningún resultado.
4. **La comprobación tardía (□)** se puntúa con el mismo criterio nuevo (4 de 5, siempre −20 y −15; a −35/−30 la real tardía es 0), sin tocar A.

## 4. Resumen

| Punto | Veredicto |
|---|---|
| Población con N(−36; 7,9) | ✔ + sensibilidad a DE 5/12 + regla de recorte |
| Escalones 7,5 fijos | Mejor uniforme 5–10 por célula (dato del artículo); 5/7,5/10 como información |
| «6 de 8» y error relativo | **Cambiar:** chi² con SE sobre −35…−15; margen = 4 de 5 y siempre −20 y −15 |
| Resto | Sin extrapolar; interpolar con la base (⚪); v6b con hora si algo ya corrió |

---

## 5. Añadido: visto sobre la v6b y los detalles del banco v2 (escritos 02:24:52–02:25:29; nada corrido todavía)

**OK REVISOR A-POBLACION, con condiciones que sustituyen al §2–§3 de arriba donde choquen:**
- **Cuantiles fijos (i − 0,5)/6 de N(−36,0; 7,9)** (θ = −46,93 … −25,07 corregidos): mejor que las réplicas aleatorias para decidir (sin azar, cuentas reproducibles). ✔ Las 50 réplicas, como información. ✔ Con esos θ no hace falta recortar (caen dentro de la tabla −60…−20); el banco dirá si alguno usó el extremo.
- **Solo la base sin disparos; sesgo del umbral medido (punto 5 del banco v2):** ✔
- **Criterio (OBLIGATORIO cambiarlo antes de correr):** sigue siendo el error relativo con los 8 puntos (los de 0 Hz como (f/1,05)²) y T = 0,122. Eso pesa sobre todo −35 y los 0 Hz, que deciden los umbrales y no A. Sustituir por:
  - **χ²(A) = Σ ((f_modelo − f_real)/s)²** sobre −35, −30, −25, −20 y −15, con s = SE de la figura + 0,05 Hz de lectura;
  - **margen = A con χ²(A) ≤ χ²_mín + 4** (una cantidad, ≈ 95 %); si el mínimo cae en un borde, se amplía la malla según lo escrito;
  - los puntos de 0 Hz (−50…−40) se comprueban aparte (que la población no dispare) y no cuentan para A.
- **Comprobación tardía (□):** el mismo χ² sobre −25, −20 y −15 (los únicos ≠ 0), con la A del margen y sin tocarla; **pasa** si χ²/3 ≤ 4 para alguna A del margen y en −30/−35 la población da ≈ 0. Se escribe antes.
- **Escalones de 7,5 fijos:** se aceptan como decisión, en lugar de mi propuesta de salto por célula, para no rehacer la tabla. Pero los márgenes con 5 y 10 se dan al lado, y si alguno no se solapa con el de 7,5, el resultado es «A depende del salto de los escalones».
- **DE 5 y 12** (con cuantiles fijos): como información; si el margen no se solapa, «A depende de la dispersión».
- Todo esto en un archivo con hora (v6c / detalles v3) **antes de correr**.
