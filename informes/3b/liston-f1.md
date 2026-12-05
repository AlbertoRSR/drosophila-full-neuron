# Listón de la Fase 1: ¿el examen distingue? — matemático, 04/12/2026 (v2: examen r4, M3B-11)

*Resumen sin cifras de comprobación (M3B-10). La tabla completa (rasgo a rasgo, por semilla y por Full, con la comparación emparejada) está SELLADA en `datos/3b/comprobacion/f1/liston.md`. Se rehace con `node banco/m3b/fase1/tabla_liston.js banco/registros/m3b/rasgos_full-v3_202612040536.json banco/registros/m3b/rasgos_ln-generica_202612040536.json` (v2; la v1 usaba los de las 05:06).*

Siglas: v3 = la Full de la misión 3, control congelado; LN genérica = la neurona local del motor; R1–R9 = rasgos de la Fig. 3C; A1 = reposo en la red; A2g/A2gT = respuesta graduada (pendiente y tamaño); Σz² = suma de errores al cuadrado.

**Condiciones del listón:**
- 5 semillas _elegir_ (1001–1005), una máquina (servercasa);
- R con 1 semilla por variante (M3B-07);
- examen-3b congelado (r3), y las corridas de red repetidas tras el arreglo del olor (M3B-09).

## Veredicto: sí, el examen distingue, pero hay tres cosas que arreglar antes de la Fase 3

**Ninguno de los dos controles pasa la puerta.** Los dos caen en B, A y R, por razones distintas y con sentido:

| Bloque | full-v3 | LN genérica | ¿Distingue? |
|---|---|---|---|
| B (3C) | Falla R1, R7 y **R9**: no responde al escalón como la célula; dispara antes. Es lo que se esperaba (MISION §3, Fase 1). | Falla R1, R4 y R5: dispara muchísimo más que la célula. | Sí, y por motivos opuestos. |
| A (red) | Falla **A2-grad** (pendiente o tamaño) en parte de las Full y A3n. Lo esperado: la v3 no da una respuesta graduada. Falla A1 por un artefacto (abajo). | Falla A1 (dispara sola en reposo) y A3n; pasa A2-grad. | Sí. |
| S (Salman) | Sin decidir, y pasa la puerta | Sin decidir (no medible), y pasa la puerta | Poco: S tiene poca potencia con controles que no casan con Salman. |
| N | Pasa | Pasa | No: N1 tiene poca potencia (ver 3). |
| R | Falla, en parte por el artefacto de A1 | Falla por A1 | Ver 1. |

**Comparación emparejada:** `elegir.js` compara los dos controles como candidatos en memoria, con el código congelado sin tocar. **El par lo decide el bloque B, a favor de la v3, con el IC del 95 % lejos de 0.** No hay ganador «de torneo»: ninguno pasa la puerta, y lo dice la frase acotada. **Firmo la comparación** (`datos/3b/comprobacion/f1/eleccion_liston_F1.json`).

## Lo que está mal en el examen y cómo se arreglaría (no se toca nada sin decisión del director)

1. **A1 mide el arranque de la red.** La ventana de reposo empieza en t = 0, cuando la red acaba de arrancar. La v3 da una pequeña ráfaga en los primeros 0,5 s y después calla del todo; con eso falla A1, y también R-A1 en todas las variantes. No es el reposo biológico.
   - **Arreglo:** un tramo «asentar» de 2 s, sin medir, antes del reposo de 2 s en `protocolos.redTramos`, que vale para A-red y para R.
   - Hay que descongelar, volver a congelar y repetir las corridas de red y de R de los dos controles (≈ 18 corridas×semilla).
   - La LN genérica seguiría fallando A1, porque su disparo en reposo es tónico. La v3 seguiría sin pasar A, por A2-grad y A3n.
2. **Bloques deterministas en `elegir.js`.** S y N (una sola corrida sin ruido) y R (resumen por variante) dan un IC de anchura cero. Así, cualquier diferencia de Σz², por pequeña que sea, «excluye el 0» y decidiría el par si B empatara.
   - **Arreglo:** si el IC de un bloque tiene anchura 0, ese bloque solo decide si |ΔΣz²| ≥ 4 (un rasgo a 2σ de diferencia); si no, empate y se pasa al bloque siguiente.
   - Hay que cambiarlo antes de la Fase 3, con un juguete: «dos modelos deterministas casi iguales empatan en S».
3. **Rasgos con poca potencia, por límite del dato y no por un fallo:** R3 (latencia), R4 y R5 (σ entre células al 50 %, una sola célula) y N1 (σ entre las 8 LN de Nagel). Un control que dispara al instante o que no tiene rebote los «cumple». Ya estaba dicho en REPARTO §9; el listón lo confirma. Lo que separa en B es R1, R7 y R9.
4. **El ruido de A3n en la v3 no llegó a su objetivo** y no lleva la marca «no calibrado»: la variación del voltaje sale muy por debajo de la pedida. Con la regla de la 4.ª ronda tendría que estar marcado: el objetivo es inalcanzable por abajo, o la medida de la calibración no es la misma que la de la fidelidad. Lo revisa el técnico. El veredicto no cambia, porque A3n ya FALLA y «no calibrado» nunca lo mejora.
5. **`elegir.js` sin candidatos** (solo controles) da un ganador vacío y avisos sin sentido. Es cosmético, porque en la Fase 3 habrá candidatos; lo arreglaría con un `--liston` al tocar el punto 2.

**Propuesta:** arreglar 1, 2 y 5 en un solo descongelado escrito (M3B-xx), con sus juguetes, el OK del revisor, y repetir A-red y R de los controles. Después, el listón definitivo.

## v2 (examen r4, tras M3B-11): sigue distinguiendo, y queda una cosa

- **A1 ya no cuenta el arranque de la red.** La v3 cumple A1; la LN genérica sigue fallándolo, porque dispara sola de verdad. El arreglo 1 hace lo que debía.
- **La v3 falla R9 y A2-grad** (pendiente y tamaño) en parte de las Full: no da una respuesta graduada. La LN genérica falla A1 y B. **Ninguno pasa la puerta**, y la comparación emparejada (`elegir.js --liston`) la vuelve a decidir B, a favor de la v3. La firmo.
- **Queda un punto: el ruido de A3n de la v3 sigue sin ser fiel.**
  - El «lado de arriba» del salto se eligió con una sola semilla de calibración y una ventana de 3 s.
  - Con las semillas de la corrida y su ventana de 10 s, la célula casi no dispara y la variación sale muy por debajo de la pedida: el salto **depende de la semilla**.
  - El veredicto de A3n de la v3 (sin decidir) no cuenta hasta arreglarlo.
  - **Arreglo propuesto** (`calibrar_registro.js`, técnico): calibrar el ruido con la misma ventana que mide el examen (1–11 s de la meseta; 2 s antes del escalón en la 3C) y con la media de al menos 3 semillas de calibración. `elegirS` elige sobre esa media.
  - No cambia ninguna regla de juicio. Tiene que estar antes de la Fase 3, porque afectaría a cualquier candidato cerca de un umbral.

## v3 (examen r10, cerrado): el examen distingue; los controles vueltos a juzgar con la regla nueva de A3n

- Rejuzgados con `juicio.js` r10, sobre los mismos resultados en bruto: los tiempos de disparo estaban, así que no hubo corridas nuevas.
- **A3n: los dos controles FALLAN** con la regla nueva (sueltos e irregulares): la v3 hace dobletes rítmicos y la LN genérica es un reloj (lo vio el revisor en el bruto).
- **Los dos A3n siguen sin ser fieles** (el ruido de la v3 sigue por debajo del pedido; la LN genérica no llega a la meseta). Por la regla «no fiel nunca mejora», el veredicto se queda en FALLA.
- **Nada más cambia:** la v3 falla R9 y A2-grad, la LN genérica falla A1 y B, ninguno pasa la puerta, y en la comparación decide B, a favor de la v3. **Firmo la comparación. Listón cerrado.**
- **Aviso para la Fase 3** (no cambia el listón): con la DE ya definida como en el dato, las corridas B de la v3 de la primera F1 tampoco son fieles en el ruido, porque se hicieron con el registro de entonces. No cambia su veredicto. Si se quiere el listón B estrictamente fiel, son 5 corridas×semilla. Para los candidatos, la calibración del ruido tiene que llegar a la fidelidad; si no, sus A3n y B quedarán marcados.
