# Resultado de la Fase 3 (torneo) — matemático, 04/12/2026 (M3B-37)

*Las siglas: Σz², suma de errores al cuadrado en unidades del error del dato; IC, intervalo de confianza del 95 %; AIC y BIC, criterios que penalizan los números libres; las letras B, S, A, R y N son los bloques del examen (`examen/EXAMEN.md`).*

## Resultado oficial: **ningún candidato cumple MISION §2.6**

Con la misma regla para los tres (la que Alberto aplicó a A2, M3B-35), **los tres candidatos pasan el tope duro de 8 números libres**. No hay ganador.

**Frase acotada:** «no ha salido un modelo de la Full con ≤ 8 números libres cuyo ajuste no dependa de valores sin dato (condiciones: recuento de MISION §2.6 con sensibilidad en los extremos de cada margen y reajuste de los libres por sus reglas; candidatos full-A2, full-B-sinJ4 y full-C; datos de ajuste J1–J6). **No puede salir con los datos publicados** (falta: las curvas del sodio y del potasio medidas en la Full o en LN del lóbulo, su Cm y la temperatura de los registros)».

| Candidato | Números libres | Por qué pasa de 8 | Fuente |
|---|---|---|---|
| full-A2 (familia A) | **≈ 10–11**: «6 ajustados + 4–5 que dependen de valores sin dato; medido en full-A, no en A2» (rótulo de los jueces) | forma del potasio que repolariza, Cm, escala de τ del sodio | `recuentos-f2-A.md`, `informe-A2-numeros-libres.md` |
| full-B-sinJ4 (familia B) | **10** | ΔT, variante del sodio, τ de su inactivación lenta, fracción persistente | `recuentos-f2-B.md` |
| full-C, C1 v2 (familia C) | **13** | E_Na, Cm, curvas del sodio, τ de la inactivación lenta, escala de τ del sodio, V_r, criterio de despegue | `recuentos-f2-C.md` |

**Condición del revisor, tal cual:** «B = 10 con VT dentro del rango de Wang; B = 6 si VT puede salir de él».
- El margen de VT (−58 ± 8,5 mV) lo fijé yo el 04/12 a las 23:03, cuando los resultados en bruto de la Fase 3 ya existían (22:48).
- Lo fijé con una razón física previa: la mitad de la dispersión de los V½ de activación de Wang 2013.
- No miré ninguna cifra de comprobación para fijarlo: el recuento solo usa datos de ajuste.

## Anexo informativo (no es un ganador): `elegir.js` con los tres como «calibración, no validación» y su k honrado

Archivo: `banco/registros/m3b/eleccion_anexo_M3B37_202612042205.json`. Semillas 121–140, una máquina (servercasa).

**Puerta:** los cinco modelos fallan B, A y R; los cinco pasan S y N (S, fuera de la puerta por M3B-13).

| | B | A | R | S | N | Σz² de ajuste | k | AIC |
|---|---|---|---|---|---|---|---|---|
| full-A2 | 26,9 | 467,7 | 498,9 | 3,5 | 12,9 | 38,3 | 11 | 60,3 |
| **full-B-sinJ4** | 57,9 | **9,1** | **39,6** | 1,0 | 9,1 | **6,7** | 10 | **26,7** |
| full-C | 96,0 | 372,8 | 355,8 | 0,2 | 13,5 | 35,8 | 13 | 61,8 |
| full-v3 (control) | 163,0 | 50,4 | 81,5 | 4,3 | 14,0 | 16,3 | — | — |
| ln-generica (control) | 75,5 | 168,8 | 72,0 | 6,3 | 11,0 | 91,0 | 0 | 91,0 |

**Pares** (primer bloque, por orden B → A → R → S → N, cuyo IC excluye el 0):
- full-B-sinJ4 gana a todos.
  - A **full-A2** le gana en el bloque **A** (en B el IC incluye 0: −33,4…+5,4).
  - A **full-C**, a **full-v3** y a **ln-generica** les gana en el bloque **B**.
- full-A2 gana en B a full-C, a full-v3 y a ln-generica.
- ln-generica gana en B a full-C y a full-v3.
- **Lectura:** full-B-sinJ4 es el más cercano a los datos en ajuste y en comprobación. Aun así, falla la puerta en B, A y R.

**Avisos de fidelidad** (`rasgos.js`; corridas en las que el estado de partida no era el del dato):

| Modelo | Avisos |
|---|---|
| full-C | V antes del escalón en 10 semillas; DE antes del escalón en 3; V de la meseta de A3n en 3 (A3n no fiel → sin decidir, nunca mejor) |
| full-v3 | V antes del escalón en las 20 |
| ln-generica | V antes y DE antes del escalón en las 20; V de la meseta de A3n en 5 (A3n no fiel) |

full-A2 y full-B-sinJ4 no tienen ningún aviso.

**Cómo se ejecutó:** `elegir.js` (examen-3b r13) se negó a comparar porque todas las corridas se hicieron con un archivo sin guardar, `modelos/full-C2/registro.json`. Es de C2, que no está admitido ni se compara. Comprobé aparte con `huellas.comparables`, quitando solo ese archivo, que todo es comparable: una máquina, mismo código del banco y mismas opciones. Después ejecuté `elegir.js` con `juguete=true`, que salta esa comprobación ya hecha. Está escrito en el propio archivo de elección.

**Pliegues:** los cinco salen «validación», pero solo por el bloque N, el único sin fuente de ajuste.

Firmado: matemático. Pendiente: revisión con trazas del revisor.

## Revisión con trazas (OK REVISOR fase 3, `informes/3b/revision-f3.md`, 5e3b1da)

Trazas dibujadas por el revisor desde los brutos (semilla 121, la 3C con el escalón de 5,98 s, encima de la traza real):
- **full-B-sinJ4:** callada antes del escalón; una ráfaga de unos 13 disparos en el primer medio segundo y después silencio; la meseta, unos 5 mV por debajo de la 3C. Por eso falla R7: la célula real reparte sus disparos hasta el final.
- **full-C:** no reposa; salta entre unos −55 y −25 mV. Fallan R3, R7 y R9.
- **full-A2:** un disparo al arrancar y después la meseta sin disparos (falla R7). En la red falla J6, A1, A2r y A2-grad.

**Lectura (revisor, la suscribo):** que full-B-sinJ4 sea el «más cercano» no lo hace buen modelo. Su ráfaga seguida de silencio contradice lo más característico de la 3C. **Ningún candidato reproduce la Full.** El informe final lo dice con la frase acotada y con la lista de datos que lo decidirían: las curvas del sodio y del potasio, la Cm y la temperatura de la Full.
