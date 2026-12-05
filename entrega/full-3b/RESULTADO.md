# Resultado de la misión 3 bis (torneo de modelos de la Full)

**Te recomendamos no cambiar todavía el modelo de la Full en la red y pedir primero un dato: las curvas del sodio medidas en la Full** (o en otras neuronas locales, LN, del lóbulo antenal). El torneo no tiene ganador: ninguno de los tres candidatos cumple la regla de ≤ 8 números libres (MISION §2.6) y ninguno reproduce la Full. Si la misión 4 necesita probar otra Full en la red antes de tener ese dato, la pieza más cercana es **full-B-sinJ4**, siempre rotulada «calibración, no validación», con **full-v3** (la de ahora) como referencia.

**Veredicto oficial** (M3B-38, `informes/3b/resultado-f3.md`, «OK REVISOR fase 3» en `informes/3b/revision-f3.md`): «ningún candidato cumple MISION §2.6».
- **full-A2** (familia A, modelo de canales; fuera de concurso, M3B-35): 6 números ajustados + 4–5 que dependen de valores sin dato, recuento ≈ 10–11, medido en full-A y no en A2.
- **full-B-sinJ4** (familia B, reducido de dos compartimentos): B = 10 con VT en el rango de Wang; B = 6 si sale. El margen de VT (−58 ± 8,5 mV) se fijó a las 23:03, después de que existieran los brutos de las 22:48, con una razón física previa y sin mirar comprobación.
- **full-C** (familia C, C1 v2): 13.

**Frase acotada:** no ha salido un modelo de la Full con ≤ 8 números libres cuyo ajuste no dependa de valores sin dato; **no puede salir con los datos publicados** (faltan las curvas del sodio y del potasio de la Full o de LN del lóbulo, su capacidad de membrana, Cm, y la temperatura de los registros).

**Qué cumple, qué no y qué no se sabe** (anexo informativo de `elegir.js`, semillas 121–140, servercasa; `tabla.md`):
- **Cumple:** los cinco modelos pasan S (escalones de Salman; fuera de la puerta por M3B-13) y N (Nagel y Seki).
- **No cumple:** los cinco fallan B (la Fig. 3C), A (respuesta al olor en la red) y R (robustez). full-B-sinJ4 es el más cercano en todo (Σz² de ajuste 6,7; gana todos los pares), pero dispara una ráfaga de ≈ 13 disparos y se calla, cuando la Full de la 3C reparte sus disparos durante los 6 s (`figuras/trazas-3C.png`).
- **No se sabe:** si con el sodio y el potasio reales de la Full alguno bajaría a ≤ 8 y pasaría la puerta. El juez biofísico externo apunta a cuatro causas: sodio de ovocito, sodio en el soma en vez de en un segmento tipo inicio de axón, un potasio que hace también de fuga y un margen de Cm demasiado ancho (`informes/3b/fase-4.md` §2).

**Pliegues y robustez:** la marca «validación» solo sale por el bloque N, que no distingue entre modelos (lo pasan hasta los controles): no valida nada; en robustez (R) los cinco fallan. No hay ganador al que hacer la prueba de robustez del ganador.

**Qué pedir y a quién:** `datos-que-faltan.md` (primero el sodio, luego el potasio, la Cm y la temperatura; al laboratorio de Rachel Wilson; **a A. M. Dacks no se le vuelve a contactar**). **Qué queda para la misión 4:** `para-mision-4.md`. **Informe completo:** `INFORME-MISION-3B.pdf`.
