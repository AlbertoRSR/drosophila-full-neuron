# 5. Resultados del torneo (tablas y trazas)

**Cómo se hizo** (M3B-34, M3B-35; `datos/3b/comprobacion/f3/LEEME.md`): todo el examen de comprobación (bloques B, S, N, A y R) sobre los tres candidatos y los dos controles, con las 20 semillas nuevas 121–140, en una sola máquina (servercasa). 318 corridas×semilla de 330, todas terminadas con código 0. La parte 1 (full-B-sinJ4, full-C, full-v3, ln-generica) y la parte 2 (full-A2, fuera de concurso) usan el mismo banco y las mismas opciones; el examen pasó de la versión r12 a la r13 a mitad del torneo, pero solo para tratar a A2 como «fuera de concurso», y el revisor comprobó que no cambiaba ninguna medida (M3B-36).

**Resultado oficial:** ningún candidato cumple §2.6 (§1). Lo que sigue es el **anexo informativo** de `elegir.js` (`banco/registros/m3b/eleccion_anexo_M3B37_202612042205.json`), con los tres candidatos como «calibración, no validación».

<!-- INCLUIR: entrega/full-3b/tabla.md -->

*Σz² = suma de errores al cuadrado en unidades del error del dato (cuanto más pequeña, más cerca del dato); AIC = criterio de Akaike, que suma la Σz² de ajuste y castiga cada número libre (k).*

**Cómo se ejecutó `elegir.js`.** Se negó a comparar porque un archivo ajeno estaba sin guardar (`modelos/full-C2/registro.json`, de un modelo que no compite). El matemático comprobó aparte que, sin ese archivo, todo es comparable (una máquina, mismo código, mismas opciones) y lo ejecutó saltando esa comprobación; el revisor lo repitió sobre las 318 fuentes (`informes/3b/revision-f3.md` §1).

**Avisos de fidelidad** (corridas en las que el estado de partida no era el del dato): full-C, voltaje antes del escalón en 10 semillas; full-v3, en las 20; ln-generica, en las 20. full-A2 y full-B-sinJ4, ninguno.

**Pliegues** (si el modelo acierta en datos que no usó para ajustarse): la marca «validación» solo sale por el bloque N (el único sin fuente de ajuste), que no distingue entre modelos (lo pasan hasta los controles y tiene poca potencia): no valida nada.

## Trazas

Figura 1 (`entrega/full-3b/figuras/trazas-3C.png`, dibujada con `figuras/dibujar.py` desde los brutos, semilla 121). Azul: el modelo en el protocolo de la 3C (escalón de 5,98 s, en gris). Rojo: los 8 disparos de la Full real de la Fig. 3C de Barth-Maron 2023.

<img src="trazas-3C.png" width="470"/>

Lo que se ve, y coincide con lo que escribió el revisor tras mirar las trazas (`revision-f3.md` §2):
- **full-A2:** un disparo al arrancar y después una meseta plana, pegada a la de la 3C, sin más disparos (falla R7, el reparto de disparos);
- **full-B-sinJ4:** callada antes; una ráfaga de unos 13 disparos en el primer medio segundo; después, silencio y una meseta unos 5 mV más baja (falla R7);
- **full-C:** no reposa: salta entre unos −55 y −25 mV antes y durante el escalón (falla R3, R7 y R9);
- **full-v3:** dispara en salvas antes del escalón y se queda plana durante él; **ln-generica:** no responde al escalón.

Recálculo del revisor desde el bruto (full-B-sinJ4, semilla 121): 0 disparos antes, 13 en el escalón, 0 en la segunda mitad, R9 = 2,175 Hz, idéntico a `rasgos_full-B-sinJ4_202612042203.json`.

Figura 2 (`figuras/trazas-salman.png`): los primeros escalones del protocolo de Salman (solo el modelo; los barridos reales están en `datos/3b/comprobacion/figuras/salman_todos_barridos.png`). Las corridas de la red (bloque A, Fig. 2D y S6E) no guardan la traza, solo sus rasgos; sus números están en la tabla.

<img src="trazas-salman.png" width="470"/>
