# M3 · Fase 0 · Biología: etiquetas de la v2 (0.6) y opinión sobre MISION §9 (biólogo, 28/11/2026)

*Sin simular. Siglas: Full = lLN2F_b; 3C = Fig. 3C de Barth-Maron 2023; S6E = su Fig. S6E; R = resistencia de entrada; τ = constante de tiempo; s∞ = sodio disponible tras la inactivación lenta; TEH1 = proteína acompañante de Para (el canal de sodio de la mosca); ovocito = huevo de rana donde se expresan canales. Marcas: 🟢 medido · 🟡 leído de figura · ⚪ supuesto o calibrado.*

## 1. Etiquetas de origen y uso (0.6, mi parte) — commit c66bda9

Archivos (los 7 que el técnico da por definitivos tras la 0.3): `entrega/full-v2/parametros.json`, `entrega/full-v2/alternativas/{v9a_K70_t230,v9b_sk3nS}/parametros.json`, `candidatos/{v6t_R200_na60_k150,v9a_K70_t230,v9b_sk3nS,v6_wang}/parametros.json`. **El bloque «valores» no cambia** (sha comprobado antes y después). Los históricos (`entrega/full-v2/candidatos/*`) no se tocan: son lo que corrió.

**Qué hay nuevo:** cada archivo lleva un bloque **«uso»** con una marca por número, al lado de «origen». **Ningún número sale 🟢 en el uso**: ninguno se usa en la célula, la preparación y el voltaje donde se midió. Cambios de fondo:

| Número | Antes | Ahora (origen · uso) |
|---|---|---|
| `para_s` TEH1 (−60,2/5) | «🟢 Wang 2013» | 🟢 Wang 2013 Tabla 1 (ovocito, prepulsos de 60 s), 1 de los 3 efectos de TEH1 y el más extremo · **⚪ calibración** (S12) |
| `para_tauLenta_ms` 3 580 | «🟢 entrada lenta 3,58 s» | 🟢 Tabla S1, **medida a −10 mV y con DmNav9-1 SOLA** (con TEH1: 2,37 s) · ⚪ de origen 🟢 (usada a −65…−24) |
| `para_uso_tau_ms` 230 (V9-A) | «🟢 recuperación 0,23 s (81 %)» | 🟢 Tabla 2, componente rápida a **−120 mV** y de **DmNav9-1 SOLA** (con TEH1: 0,24 s al 59 % + 7,1 s al 41 %) · ⚪ de origen 🟢 |
| `derivacion_soma_nS` (P2-38) | «calibrada con la R de cada célula ⚪» | **conductancia de reposo ⚪ hacia E_fuga, no pipeta** (S11); una pipeta a 0 mV dejaría la célula a −17,3 mV; y la C de la v2 se corrió sin ella (S10) |
| `para_P` 0 | «🟢 0 (Olson/Lin)» | **⚪ supuesto**: Wang midió ≈ 10 % de persistente en ovocito (l. 96), Lin 0,205 en embrión |
| `reposo_objetivo_mV` −65 (control Wang) | «🟢 Salman» | ⚪ calibrado de origen 🟢 (otro laboratorio; la Full de Barth-Maron reposa a −61,8 🟡) |
| `ruido_sd_objetivo_mV` 1,71 | 🟡 D6 | 🟡 tal como se ve (real ≈ 2,0 por el suavizado de la pluma, lector 0.8) · ⚪ de origen 🟡 |
| `para_h`, `shaker` | 🟢 | 🟢 en neuronas de embrión en cultivo · ⚪ de origen 🟢 en una LN adulta |
| `R_objetivo_MOhm` 200 | ⚪ | ⚪; el apoyo de S20 (100/125 pA → 217/174 MΩ) se debilita: la corriente más probable es 50 pA (→ 434 MΩ) |

**Hallazgo al citar (nuevo, sin cambiar valores):** la «quimera» de S12 es mayor de lo que dijo el juez. El modelo lleva la s∞ de **Para + TEH1** con los **tiempos de Para sola**: la entrada (3,58 s, no 2,37), el reparto 81/19 % de s1/s2 (con TEH1 es 59/41) y, en V9-A, los 230 ms. Con TEH1 completo, la recuperación sería más lenta (7,1 s al 41 %). Lo apunto para la Fase 2B (F2): si se mueve la V½ de la lenta, las τ deben ir con la misma preparación o declararse ⚪.

## 2. Opinión sobre las tres propuestas del lector (MISION §9)

### 2.1 Añadir 50 pA a B-fiel — **sí, como corriente del protocolo**
- El dato (lector §3.1) es fuerte: la línea de corriente de la Full es la de 50 pA de la Patchy vértice a vértice (50,0 ± 0,03 pA), y el barrido es el mismo al ms. 50 pA está en el protocolo del pie (50/75/100/125 🟢). No es volver a «40/50/60».
- Lo biológico: si fue 50 pA, la célula de la 3C tenía **R ≈ 434 MΩ a −45 mV**. Con un sello flojo en paralelo, la R de la propia célula sería aún mayor. Es mucho para la LN más grande (Salman: 34–116 MΩ). Pero **cuanto más alta la R, menos encaja con una célula «dañada»**, porque el daño baja la R (ver §3).
- Lo que espero (con las cuentas del ingeniero, §5): manera (b), +31 pA de pliegue → 50 pA lo cruza ×1,6: ráfaga corta (2–5 disparos) y silencio. Manera (a), +56 pA → **0 disparos**. R8 falla por construcción (ΔV ≈ 10 mV con R 200): se lee como fallo de R, no de sodio. **No cambia la decisión de rama** (R7 sigue sin salir).
- Coste: solo finalista y V9-A, las dos maneras, 3 s, 3 semillas = 12 corridas×semilla. La 1.1 pasa a ≈ 57 (tope 54); la Fase 1 entera queda en ≈ 89 de 90. Si no cabe, quitar 50 pA del control Wang (ya informativo).

### 2.2 R5 = 2 de 8 tras la mitad — **sí, el dato manda**
- Tiempos (lector §3.3, escala 6 s): 0,17 · 0,59 · 0,87 · 1,00 · 2,08 · 2,89 | 4,22 · 5,98 s. Tras los 3 s hay **2**. S8 («la mitad en la segunda mitad») está mal y se corrige igual.
- Biología: lo que R5 quiere ver es la **adaptación** (frena con el tiempo): 6 disparos en la primera mitad y 2 en la segunda (3:1), con los intervalos creciendo de 0,13–0,43 s a 1,3–1,8 s. Eso es real.
- Aviso: con σ = max(1, √2) ≈ 1,4, R5 casi no discrimina (cumple de 0 a ≈ 5). El rasgo de forma que decide es **R7** (≥ 2 en la segunda mitad y último en el último 25 %), que el dato cumple justo en el límite. No hay que relajar R7.

### 2.3 Umbral de A2-r a 20 Hz — **sí, con dos condiciones**
- El fin de A2-r es biológico: **ninguna Full muda** (13/13 en 2D responden, la más baja +8,7 mV 🟡; 6/6 en S6E). La célula real más baja en el pico está a ≈ 45 Hz (segura) o ≈ 25 Hz (dudosa). Un umbral de 40 Hz puede suspender a una real; eso está prohibido (MISION §4.2).
- Con la ventana Hanning de 150 ms un disparo suelto da ≈ 13 Hz de pico; **20 Hz ≈ 2 disparos juntos**. Separa bien una Full muda (0) de una que responde, y A1 (≤ 1 Hz en reposo) impide que lo den disparos espontáneos.
- Condiciones: (i) calculado con la **misma** ventana Hanning de 150 ms que S6E; (ii) **coherencia con A2-g**: la real más baja está al 30–56 % de la media; si fuera la de 25 Hz, el suelo del 40 % de A2-g también suspendería a una real. Propongo al matemático dejar el 40 % y anotar la sensibilidad con 30 % (25/83,5), sin decidir con ella.

## 3. Pregunta del ingeniero: ¿la célula de la 3C estaba despolarizada entera o solo el soma?

**Mi respuesta: lo más probable es que solo el soma y lo cercano (sello flojo en la pipeta), como en las maneras (a) y (b) de la misión.** Razones:

1. **Física del sello:** la fuga del sello es una conductancia puntual en la punta de la pipeta, en el soma. Lo que entra por ahí se reparte por el árbol y se atenúa: el árbol lejano queda más cerca de su reposo. Es justo lo que calculó el ingeniero (soma −45,3; zona −53 de media). En las LN el soma cuelga de una neurita fina, lo que aísla todavía más el soma del árbol ⚪ (conocimiento general de anatomía de LN).
2. **El tamaño de sello que hace falta es corriente:** de −61,8 (reposo de la Full en Barth-Maron 🟡) a −45,3 con una fuga que invierte a 0 mV hace falta g_sello ≈ 0,36 × g_célula. Con la R medida de 174–217 MΩ (100–125 pA) sale un sello de ≈ 0,65–0,8 GΩ (≈ 1,2–1,5 nS) ⚪, y con 50 pA (434 MΩ) de ≈ 1,6 GΩ (0,6 nS): un sello mediocre o normal, frecuente en registros in vivo. El laboratorio de Wilson lo conoce y lo compensaba (Chou 2010, l. 652 🟢).
3. **Un daño repartido por todo el árbol bajaría la R**, y la 3C da R ≥ 174 MΩ con cualquier corriente del protocolo (434 MΩ si fue 50 pA), 4–9 veces la mediana de Salman. Una célula «agujereada» por todas partes no tendría esa R.
4. **La célula dispara 8 veces desde una meseta de −23,6 mV con alturas de 29 mV en el soma.** Una célula despolarizada entera durante segundos, con cualquier inactivación lenta parecida a la de Wang (V½ −44,5), tendría muy poco sodio en la zona de disparo. Que dispare indica que su zona estaba bastante más negativa que el soma, o que su inactivación lenta real está más a la derecha que la del modelo. Las dos cosas van en contra de «entera a −45».
5. **Lo que no puedo descartar:** una despolarización repartida por la propia preparación (entrada sináptica tónica in vivo, potasio fuera alto, diálisis de la pipeta que cambia el interior durante minutos). No hay dato en Barth-Maron que lo diga (ausencia 🟢). Como cota, la cuenta del ingeniero ya basta y no hace falta simularlo: **con la zona a −45, el TEH1 se queda con un 3,4 % del sodio y daría 0 disparos**. Propongo que `m3-prueba-decisiva.md` lo cite como tercera lectura, sin correrlo.

**Consecuencia para la Fase 1:** las maneras (a) y (b) desde el soma son las correctas; (a) es la más fiel al mecanismo probable (sello), (b) es la que usaba el laboratorio para compensar.

## 4. Predicción de la 1.2 (Salman con la conductancia de reposo de P2-38) — también en la pizarra

Protocolo del banco (`banco/m2/v1_salman.js`): mantenimiento −60 pA, 2 s antes, escalones de −100 a +350 pA durante 500 ms. Con 16,8 nS hacia E_fuga la R baja a 46 MΩ (por construcción).

- **Cuenta:** con −60 pA el soma queda a ≈ −67,8 mV; +350 pA (neto +290) lo sube ≈ 13 mV, a ≈ −51,5 mV. El pliegue con la s congelada está con el soma a ≈ −50 (ingeniero §5). **+350 pA queda en el borde.**
- **Finalista, mantenimiento −60 pA:** reobase (corriente mínima que hace disparar) **≥ 300 pA** (lo más probable, 350 o ninguna); **0–2 disparos a +350 pA** (mediana 0–1), todos en los primeros ≈ 100 ms.
- **V9-A:** lo mismo, ± 1 disparo (su pieza actúa después de disparar).
- **Con mantenimiento 0 (sensibilidad):** 1–4 disparos a +350, reobase 250–350.
- **Altura del disparo en el soma ≤ 12 mV** (la conductancia en el soma achica el disparo que llega de la zona), frente a 23–42 mV del primer disparo en Salman. Si sale así, dice que la R baja de Salman **no** es una conductancia en el soma, sino otra membrana (apoya la F1 de la Fase 2B).
- **Esto cae en la banda de Salman (0–4 disparos a +350) en buena parte por construcción** (la conductancia se calibró con su R): no cuenta como acierto.
- **Qué la tumbaría:** reobase ≤ 200 pA o ≥ 6 disparos a +350 pA (mediana) con −60 pA; o disparos repartidos por los 500 ms; o altura ≥ 20 mV.
