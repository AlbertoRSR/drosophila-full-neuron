# Revisión 08 — 2.ª lectura de la Fig. 3C, CONFIG corregido, D3 y PLAN §10.10 (sello no lineal)

*Revisor del Equipo Full, 22/11/2026, 00:05. Solo lectura. Leídos: `figuras/bm3C_jpeg_leer.py` y `bm3C_jpeg.json`, `banco/config_corregido.json`, `banco/banco_full.js` (l. 36–100, 272–317), `motor/flybrain-real.js` (`rPasivaPara`, l. 195–216; bloque `rTotal`, l. 236–247; paso de nS a rho, l. 344–376), `banco/registros/aborto_R_incoherente.log` y `d3_sin_disparos.log`, `banco/resultados/d3_PASO_50.json`, PLAN §10.8–§10.10.*

**Siglas:** D1 = voltaje antes del escalón · D3 = meseta · D5 = cambio del soma tras cada disparo · ΔV = subida del escalón · R = resistencia · Rp = R pasiva (la fuga del modelo) · Rs = R del sello (fuga de la pipeta) · I(V) = curva corriente-voltaje · CAL / COMP / EXIGIDA = tipos de diana.

---

## 1. 2.ª lectura de la Fig. 3C (JPEG del editor) — **OK REVISOR LECTURA 3C** (DIARIO 00:02)

- **Independencia:** el script solo abre el JPEG (no lee el vector, el `.npy` ni el banco). Sus métodos son distintos (centroides de gris; tiempos por el centroide horizontal del trazo vertical). ✔
- **Coincidencias:** escalón 6,002 s (vector 6,005); 8 disparos a ≤ 2 ms del centro de banda del vector; D1 −45,31 y D3 −23,57 (mitad del trazo), iguales en ≤ 0,05 mV; residuos de las marcas del eje ±0,04 px; barra del olor de la 3B 1,977 s frente a los 2 s del pie. ✔
- **Límites (que deben constar):**
  - Los dos métodos leen el mismo dibujo: el conflicto con «3-s pulses» del pie 🟢 sigue abierto (el PLAN §10.8 ya lo dice).
  - El JPEG va a 20 ms/px; su «sd 0» en los tiempos es redondeo, no precisión. Margen de los tiempos de disparo = máx(±0,02 s; ±1,2 % de escala) (±0,05 s a 4 s).
  - De paso se aclara de dónde salía el error del `.npy`: su barra (52,5 px/s) está entre el exterior por umbral (53,9) y el centro (50,0) del mismo JPEG; con el centro, la escala casa con la 3B.

## 2. CONFIG corregido y código del banco — **correctos**

- `banco/config_corregido.json` lleva todos los valores del §10.2 con su origen 🟢/🟡/⚪. ✔
- R se calcula como r50·50/PASO y el banco aborta si recibe otra: lo he visto en el código (l. 39–44) y en el registro (PASO 40 con R 605 → «R INCOHERENTE… Aborto», código 1). ✔ El primer intento de la prueba de aborto falló por una ruta relativa (ENOENT): no cuenta, y el segundo sí es válido.
- A, B y E en nS: con rTotal, el motor sustituye R por la Rp ANTES de pasar los nS a rho (l. 247 → 344/348/376), así que no hay doble cuenta. B = 0 borra la pieza. ✔
- El sha256 del motor se imprime en cada registro (469af26b, el del OK). ✔
- Nota: la variante C «uso» lleva ka 5, que no tiene origen (revisión 02). Se acepta como referencia «la de antes»; no puede ganar a la absoluta por cuadrar mejor.

## 3. Resultado de D3 (sha 469af26b, sin disparos)

| Escalón | D1 modelo | D3 modelo | ΔV | Real (vector) |
|---|---|---|---|---|
| 50 pA / 605 | −45,46 | −23,87 | 21,59 | −45,30 / −23,57 (ΔV 21,73) |
| 40 pA / 756 | −45,57 | −23,98 | 21,59 | ídem |

ΔV es exacto (432 MΩ efectivos). Todo el nivel baja 0,15–0,27 mV (0,45 con el `.npy`), porque la fórmula del sello supone una célula lineal y E conduce a −45 (lo predecía el propio `rPasivaPara`: −45,48). **Tal como está, NO doy el OK CONFIG**: con la lectura que puntúa, D3 queda en el límite (−0,30 a 50 pA) o fuera (−0,41 a 40 pA), y el error es de construcción, no del azar.

## 4. PLAN §10.10: sello calculado con la I(V) no lineal — **APROBADO, con una corrección de fondo y tres condiciones**

**No es un parche.** El sello es una deducción ⚪ (la de Alberto) con una sola incógnita, su conductancia, y siempre se ha fijado con D1 (EXIGIDA). Quitar la simplificación lineal no añade ningún mando: es la misma incógnita fijada con la misma diana. No se mira D3 ni ninguna COMP. ✔

**Corrección de fondo: hay que fijar las DOS incógnitas a la vez, con los dos datos medidos, no con «605».**
- Las incógnitas son dos (Rs del sello y Rp de la fuga) y hay dos datos exigidos: **D1 = −45,3** y **ΔV = 21,75 mV a 50 pA** (435 MΩ efectivos, medidos tal cual en la figura).
- 605 MΩ («R total») es una cifra DERIVADA con la fórmula lineal: 435 × 63/45,32. Si el sello pasa a ser no lineal, mantener 605 como objetivo y usar a la vez la fórmula lineal para el objetivo de Rp (`objetivo = Rtotal·Rs/(Rtotal + Rs)`, l. 206) con un Rs no lineal mezcla dos modelos. El fallo es pequeño (décimas de mV), pero es incoherente.
- **Lo correcto:** resolver Rs y Rp juntos para que el modelo dé V antes = −45,3 y ΔV/I = 435 MΩ (con R × I fijo: ΔV 21,75 mV también a 40 y 60 pA). «R total» se informa después como número derivado (y se dice cuál: cuerda o pendiente), no como dato de entrada.

**Condiciones:**
1. **D1 y D3 pasan a ser EXIGIDAS «por construcción exacta».** Que cuadren no prueba nada y no se puntúan como acierto. Hay que escribirlo en la tabla.
2. **Un solo sitio calcula el sello.** Ahora lo calculan el motor (`rPasivaPara`) y el banco por separado: si difieren, la R medida deja de ser la pedida. El banco debe usar el Rs que devuelve el motor (`b.rTotal(i)`) e imprimirlo en el registro. La prueba (7) del técnico se repite con el sello no lineal: el V antes y la R efectiva medidos en el motor deben ser = −45,3 y 435 MΩ a 40, 50 y 60 pA.
3. **Cada variante lleva su propio sello** (B 0,125, C absoluta…; B conduce y C no), siempre fijado solo con D1 y ΔV. Se informa el Rs de cada una. Ningún otro valor se toca.

**Vsello −45,3 y R 604,7:** cuentas correctas (21,75/50 = 435; × 63/45,32 = 604,7). ✔ Se aplica lo dicho arriba.

**D5 = −0,69 (lectura vectorial) para calibrar A:** ✔. Sale del banco con la misma regla aplicada a la traza vectorial (`d3_PASO_50.json`: D5_cambio −0,690, n = 6), y está declarado antes de calibrar. Condición: A se calibra con −0,69 dando el margen entero; el valor del `.npy` (−0,54) se da al lado y no se elige entre los dos mirando los disparos.

**D4** (gastada, solo informa): modelo −26,43 frente a la real −27,41 (vector) a 50 ms. Queda apuntado; no se usa.

## 5. Qué falta para «OK REVISOR CONFIG»
- El sello no lineal en el motor (copia aparte, con su igualdad, y el nuevo sha con OK MONTAJE) y en el banco tomado del motor.
- D3 repetido a 40, 50 y 60 pA: D1 = −45,3 ± 0,05, ΔV = 21,75 ± 0,05 mV, y el registro con el sha y el Rs.
