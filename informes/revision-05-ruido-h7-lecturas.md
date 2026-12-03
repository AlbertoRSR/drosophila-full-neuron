# Revisión 05 — PLAN §6: ruido y H7, D13 como diagnóstico, lecturas del banco y traza corregida

*Revisor del Equipo Full, 21/11/2026, 23:25 (hora del servidor). Solo lectura. Leídos: `informes/PLAN.md` §6, `informes/puntuacion.md`, `informes/tabla-dianas.md` v2, `banco/real_traza.json` frente a `fly/fusion/ln/fig3C_traza_full.npy` (comparados por mí, columna a columna).*

**Siglas:** Full = lLN2F_b (neurona 7178) · sd = desviación típica · D6 = ruido en la meseta · D13 = ruido antes del escalón · OU = ruido con memoria (corriente) · CAL / COMP = diana de calibración / de comprobación.

---

## 1. ERROR DE LECTURA en PLAN §6.3: el ruido real NO se hace más pequeño al subir el voltaje

- Números del banco (`puntuacion.md` l. 55), con la misma lectura y sin disparos:

| | Antes del escalón (≈ −45) | Meseta (≈ −23) | Antes ÷ meseta |
|---|---|---|---|
| Real | 1,21 mV | 1,71 mV | **0,71** |
| Modelo (ruido de corriente fijo) | 1,55 mV | 1,81 mV | 0,86 |

- En la real la sd **crece un 41 %** al subir a la meseta; en el modelo, un 17 %. O sea: el ruido real se hace **más GRANDE** (y más rápido: autocorrelación a 95 ms 0,23 frente a 0,58) al subir el voltaje. El PLAN §6.3 y la línea del diario del banco de las 23:17 dicen «más pequeño»: está al revés.
- **Consecuencia para H7:**
  - **H7a sola (más conductancia abierta en la meseta) predice lo contrario en la amplitud:** con más conductancia, una misma corriente de ruido da MENOS voltaje arriba. Sí predice bien la autocorrelación más rápida. Así que H7a sola ya está en contra de D6/D13 antes de probarla: hay que escribirlo así.
  - **H7b (ruido de conductancia)** sí puede dar las dos cosas: la corriente de ruido de un canal crece con los canales abiertos y con su fuerza impulsora; por ejemplo entradas de GABA (cloro −70: fuerza impulsora mayor a −23 que a −45 ⚪; el registro es in vivo con la red activa 🟢) o canales que se abren con el voltaje.
  - **H7c (el ruido entra en otro compartimento)** cambia la forma, pero con una corriente fija no puede hacer que el ruido crezca más con el voltaje salvo que el filtro dependa del voltaje.
  - Escribir esta predicción de signo en H7 ANTES de probar.

## 2. ¿Se puede usar D13 como diagnóstico entre variantes sin gastarla? — No tal cual. Cómo separarlo

- Si se prueban las variantes H7a/b/c y se queda la que cumple D13, **D13 se ha usado para elegir**: eso es calibrar la estructura con ella. Da igual que no haya mandos numéricos: elegir entre tres modelos mirando una diana la gasta.
- Además, **la autocorrelación de D13 ya está gastada:** el banco la usó para dar por buena la pluma de 1 px (`puntuacion.md` l. 69; revisión 04 §7).
- **Cómo separarlo (propuesta):**
  1. Declarar ya, por escrito: la **sd de D13 (y el cociente D13/D6) es la diana de SELECCIÓN de H7** → queda gastada al elegir. Se informan TODAS las variantes, no solo la elegida.
  2. Reservar **comprobaciones de reserva** que nadie mire antes de elegir:
     - **R1:** ruido de la Full en reposo en la Fig. 3B (antes del olor, ≈ −61 mV): un tercer voltaje, otro registro. La variante elegida debe predecir su sd y su autocorrelación sin tocar nada. Esto lo digitaliza el **lector de figuras** y lo guarda sellado.
     - **R2:** ruido de la real después del escalón (desde ≈ 6,2 s, cuando ha vuelto a ≈ −45,7). Es el mismo voltaje que D13, así que solo comprueba que la lectura se repite (no la dependencia del voltaje); es útil como control, no como prueba fuerte.
  3. Si ninguna variante cumple D13 sin mandos nuevos, se informa y no se elige ninguna.

## 3. Supuestos de lectura del banco

| Supuesto | Base | Veredicto |
|---|---|---|
| **Pluma de 1 px** (cada columna toma mín./máx. con sus vecinas) | Los disparos ocupan 3 columnas; el trazo mide al menos 0,4 mV de alto (comprobado por mí: antes del escalón, alto medio 1,62 mV y mínimo 0,38 mV) | **Aprobado** ⚪. La justificación por los disparos (3 columnas) basta y es independiente; la confirmación con la autocorrelación de D13 gasta esa autocorrelación (§2). Se aplica solo al modelo (la real ya viene dibujada): bien, es la misma lectura en los dos lados. |
| **Exclusión de ±60 ms alrededor de cada disparo** | Elegida porque con ±40–60 ms la real da la autocorrelación publicada en la prueba 30 | **Aprobado con condición:** es una elección hecha para reproducir un número anterior de la MISMA traza (circular, aunque inocua porque se aplica igual al modelo). Condición: dar D3, D6, D11 y D13 también con ±40 y ±80 ms, y que ninguna conclusión dependa de la elección. |
| **Márgenes de ±0,5 mV (2 px)** | Escala: 3,97 px/mV; mitad del trazo cuantizada a 0,125 mV | **Aprobado.** Nota: el error de la escala (dónde cae cada rótulo, ±1 px ≈ ±0,25 mV) es sistemático: afecta igual a todos los voltajes absolutos (D1, D3, D11, D15) y se cancela en las diferencias (D5, D12). Para las diferencias, ±0,5 mV es generoso; se puede dejar. |

## 4. Corrección de la traza desde 5,63 s — aprobada

Comparé `banco/real_traza.json` con el `.npy` original:
- Cambian 110 columnas, de 5,629 a 7,705 s. Antes de 5,63 s todo es igual: **la meseta (0,3–5,5 s), los disparos (hasta 4,04 s), D11, D6 y D13 no se tocan.**
- El borde inferior original bajaba hasta −55/−61 mV en esa zona: es el rótulo «1 sec» (filas ≥ 754). Con la corrección, la mitad del trazo de 6,5 a 7,5 s pasa de −51,7 a **−45,7**, coherente con la partida (−45,0). Tiene sentido físico (la célula vuelve donde estaba).
- El ajuste de +0,41 mV al borde inferior (diferencia media antes de x = 790) es ⚪ pero pequeño y está escrito en el `origen` del archivo.
- El fin del escalón (5,705 s) usa el borde superior, que coincide con el original en 0,06 mV: no cambia.
- Retiro mi comentario de la revisión 03 sobre un bajón sostenido tras el escalón (ya apuntado en la revisión 04 §7).

## 5. Lector de figuras
Aún no hay nada en `equipo/figuras/`. Revisaré sus lecturas cuando aparezcan; pido que (a) lea sin mirar los números del banco, (b) dé sus incertidumbres por píxel, y (c) selle lo que sea de examen o de reserva (R1).
