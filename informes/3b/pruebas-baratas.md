# Pruebas baratas (MISION §2.4, Fase 0.3) — matemático, 04/12/2026

*Veredicto sobre las sospechas H1–H5 «con lo justo» (DECISIONES M3B-02). Las cifras del bloque S (F–I por célula, pendientes del umbral, rebote) están SELLADAS en `datos/3b/comprobacion/pruebas-baratas-cifras.md`. La lectura biológica es del biólogo: `informes/3b/pruebas-baratas-biologia.md` (se cita como «Bio §n»).*

Siglas: F–I = disparos frente a corriente; R = resistencia de entrada; IC = intervalo de confianza del 95 %; LJP = potencial de unión líquida; DAC = convertidor que da la orden de corriente; SIZ = zona donde nace el disparo.

**Cómo se rehace:** `./banco/m3b/fase0/hacer.sh` (una orden; servercasa, con nice; 0 corridas×semilla). Guiones `banco/m3b/fase0/salman_leer.py`, `pruebas_baratas.py`, `pliegues.py`; huellas en `banco/m3b/fase0/salida/manifiesto.json`. Predicciones escritas antes: pizarra `n-20261204-0028-matematico-p1…p4`.

## 0. Tres hechos de los registros de Salman que cambian el examen (🟢, datos de ajuste o de forma)

1. **La escala de la corriente no se puede comprobar.** Los escalones solo graban voltaje; la corriente es la orden del DAC (documentalista, 04/12). Con esa orden, la R sale de **16 a 112 MΩ** (mediana ≈ 46; dos lecturas independientes, la mía y la del documentalista, coinciden ±10 % en 14/16 células: `banco/m3b/fase0/salida/pasivo_salman.json`, `datos/3b/ajuste/salman_ajuste.json`). Es de 10 a 100 veces menos que lo publicado para LN de la mosca (1–4 GΩ, Wilson y Laurent 2005, citado en Bio §3) y que lo que da la 3C (170–425 MΩ si se le dieron 125–50 pA). O la corriente real era una fracción de la orden, o las células tenían una fuga enorme: **con voltaje solo, no se distingue**. Además, el canal «Im_scaled» de los registros de olor copia el voltaje (la mediana de «I» en pA va con la de V en mV, a ±10 %, en la mayoría de los 31 archivos; excepción clara: ABAF-N4 23n08043, I ≈ 0), así que tampoco sirve para medir la corriente.
2. **El voltaje absoluto de Salman no es estable entre archivos de la misma célula:** saltos de base de 8–13 mV (A-N4: −45 → −53 → −58 mV en 11 min) y de 46 mV (A-N2: −104 → −58 mV), con el mismo sostén. Mi juicio: deriva del cero del amplificador o del electrodo, no fisiología.
3. **Todo escalón parte de −60 pA de sostén y dura 0,5 s, a 5 kHz** (Bio §0).

Consecuencia (mi juicio, con los datos de arriba): de Salman solo valen para el examen las medidas **que no dependen de la escala de corriente ni del cero de voltaje**: constantes de tiempo, formas, y la corriente expresada como **empuje pasivo en mV** (R·ΔI, que es la misma con cualquier escala de corriente), umbrales relativos dentro de un barrido. Propuesta concreta en la nota para 0.5 (sellada).

> *Nota del 04/12 (`informes/3b/salman-escala.md`): las R y C de Salman de este informe están en la escala de la ORDEN del DAC. Si el Axopatch tenía β = 1 (documentalista, DATOS.md §8 U4), serían R × 10 (≈ 430 MΩ) y C × 0,1. Ningún rasgo del examen depende de ello: todos son voltajes, tiempos o empujes en mV, donde k se cancela.*

## 1. Umbral frente a voltaje previo (H3)

- **Salman:** el resultado (pendientes por célula) está SELLADO (`datos/3b/comprobacion/pruebas-baratas-cifras.md` §3). Lo que se puede decir sin él es de método:
  - la pendiente entre barridos está contaminada por la corriente: con el puente sin equilibrar, el umbral y el voltaje previo suben juntos con I·R del electrodo y dan una pendiente 1 falsa. La válida es **dentro de cada barrido**.
  - en el soma de Salman hay **dos clases de disparo** (pequeños y grandes; definición en `banco/m3b/examen/REPARTO.md` §2). En un disparo pequeño, el «umbral» medido en el soma no es el de la zona donde nace el disparo.
- **3C:** el umbral no se puede leer: la pluma de la figura mide ≈ 26–40 ms. Frase: **«no puede salir con los datos publicados (falta: la traza de la 3C a ≥ 5 kHz)»**.
- **Veredicto H3:** no se decide con esta prueba. Va a las familias B y A.

## 2. Rebote (H3, H4)

- **Salman:** resultado SELLADO (§4 de las cifras). Sea cual sea, con escalones de 0,5 s desde −60 pA de sostén **no puede tumbar** un rebote tras hiperpolarizaciones largas: Nagel y Wilson 2016 lo ven con 10 s, y crece con la duración (Bio §2).
- **Veredicto H4:** estas pruebas no la apoyan ni la tumban. Lo que apunta a un «freno» que se acumula es J4, un dato de ajuste: el umbral sube con cada disparo en ABAF-N5 (`banco/m3b/examen/reales_ajuste.json`).

## 3. F–I frente a R (H2)

- **Salman:** resultado SELLADO (§2 de las cifras).
- **Lectura, sea cual sea el resultado:** «más R, dispara antes» es lo que da la ley de Ohm en cualquier célula, con la zona de disparo separada o sin ella (Bio §3). Así que esta prueba **no puede decidir H2**.
- **Veredicto H2:** sin decidir. Se decide con las familias A y B.

## 4. Potencial de unión: Salman y la 3C en la misma escala (H1, H5)

| | Valor | Origen |
|---|---|---|
| 3C, voltaje de partida | −45,3 mV, ya corregido −13 mV | Barth-Maron 2023, métodos (texto l. 1665); `datos/3b/ajuste/bm3C_pasivo.json` 🟡 |
| Salman, reposo con I = 0 estimado (base con −60 pA + 60 pA·R; no depende de la escala de corriente) | mediana **−47,5 mV** (IC −51,0 a −42,5), rango −97,6 a −33,5, sin corregir | `pruebas_baratas.json` → `escala` 🟢 |
| Salman, mismo dato con LJP −13 mV (si usó la pipeta de Barth-Maron y no corrigió) | −60,5 mV | Bio §4: llevar 0 y −13 mV |
| Salman, reposo en los registros con sostén 0 | entre −67 y −16 mV; no coincide célula a célula con el estimado de arriba | ídem (`fi_frente_a_R_covariables`) |

- Con LJP 0, Salman y la 3C parten casi del mismo voltaje (−47,5 frente a −45,3); con LJP −13, Salman está 15 mV más abajo. Mi predicción (≥ 5 mV más negativo) **no se puede juzgar**.
- **Veredicto:** «no puede salir con los datos publicados (falta: pipeta y corrección del LJP de Salman, corriente medida y cero del amplificador)». Ya está en `informes/3b/datos-que-faltan.md` (dato n.º 1). Todo lo que compare voltajes absolutos entre Salman y la 3C (J3) se juzga con los dos valores o pasa a «no se sabe».
- **H5** (borde estable a −45,3 mV) no se puede probar con estas pruebas; el biólogo enseña que su verdad depende de la variante de sodio y del LJP (Bio §4).

## 5. Resumen

| Hipótesis | Veredicto de 0.3 | Quién la decide |
|---|---|---|
| H1 (preparaciones distintas) | **Sin decidir:** los registros de Salman no permiten comparar escalas (falta: corriente medida, LJP, cero del amplificador). Por la forma no se separan (`pliegues.md`). *(Corregido el 04/12 tras la revisión: antes decía «apoyada».)* | familia A |
| H2 (zona de disparo separada) | Sin decidir; esta prueba no puede decidirla | A y B |
| H3 (umbral que acompaña al voltaje) | Sin decidir con esta prueba | B |
| H4 (potasio A y freno lento) | Sin información de estas pruebas; J4 (ajuste) apunta a un freno por disparo | A |
| H5 (borde estable) | No comprobable aquí (falta el LJP y la variante de sodio) | A, B, C (R1, R7) |

*Corregido el 04/12 por la revisión (`informes/3b/revision-datos-f0.md` §2.4): este informe dejaba ver el resultado de tres rasgos del bloque S. Lo que ya se leyó no se puede deshacer; el examen trata esos rasgos como contaminados (`banco/m3b/examen/REPARTO.md` §3.3).*
