# Equipo Full — MISIÓN 3 (fija): rematar la Full o hacerla «física»

*Escrita el 28/11/2026 por encargo de Alberto, tras la segunda revisión externa (`revision-externa-2/01…06`: Fable y cinco jueces). Sustituye a la misión 2, que pasa a `archivo/MISION-2.md` como historia. Se lee ENTERA al empezar, al reiniciar y antes de cada decisión importante. Lo que no está aquí no está pedido; lo que está aquí no se reinterpreta. Si algo de esta misión resulta imposible o contradictorio, se apunta en la lista de §9 (como mucho una página) y se sigue: no se arregla con adendas.*

---

## 0. En diez líneas (lo que Alberto ha decidido)

1. La Full v2 (`entrega/full-v2/`) es **provisional**: se calla en reposo en la red (lo único firme) y no va a la red real.
2. Primero se **arregla sin simular** lo que los jueces encontraron mal: estadística, textos, cola del PC y huellas (Fase 0).
3. Después se hace **la prueba decisiva**: repetir la Fig. 3C **como se registró**, con la célula a −45,3 mV antes del escalón (Fase 1).
4. **Si la Full con sodio TEH1 pasa la prueba decisiva** → Fase 2A: rematar esa Full (pocas pruebas).
5. **Si no la pasa** → Fase 2B: construir la **Full «física»** del juez ingeniero: membrana distinta por zonas, un sodio que no haga de interruptor y respuesta graduada en cada célula.
6. Fase 3: elegir con **20 semillas nuevas y emparejadas**, con un programa que decide solo, y entregar `entrega/full-v3/`.
7. **La red no se arregla en esta misión.** Lo que es de la red se apunta para la misión 4 (la de la red), que viene después.
8. «Mejor» se decide por **el tamaño del fallo**, no por casillas cumplidas.
9. **Toda media sobre varias células va con su desglose célula a célula.** Una media que mezcla una célula muda con tres que se pasan no cumple.
10. **No hay prisa.** La misión acaba cuando la lista de §6 está completa, no antes. Si falta algo, se entrega al día siguiente.

---

## 1. Lo que ya sabemos (no se repite, no se discute)

De la misión 2 y de la segunda revisión externa (todas las cifras comprobadas por al menos dos jueces):

| # | Hecho | Fuente |
|---|---|---|
| S1 | La Full con R ≈ 200 MΩ, árbol real de la 7178 y solo en las 4 lLN2F_b **se calla en reposo en la red** (0 Hz, 20 semillas). Es el avance real. | `entrega/full-v2/tabla.md`; 01-auditoria §3 |
| S2 | La membrana genérica de las LN (≈ 1 200 MΩ) hacía disparar sola a la Full. | `informes/tanda1-red.md` |
| S3 | **Cada Full del modelo es un interruptor:** o da 13–24 disparos en ≈ 0,1 s (≈ 150 Hz), o da 0. La ráfaga acaba siempre a los 109–142 ms. | 03-juez-ingeniero M1 |
| S4 | **La Full 115447 (k=2849) calla en 18 de 20 semillas.** Recibe un 13–17 % menos de excitación que las otras tres (3 353 sinapsis de ORN frente a 3 923–4 333; 1 833 de LN excitadoras frente a 2 072–2 165). | 03-juez-ingeniero M1; `informes/investigador-corte.md` §1 |
| S5 | El «A2 ✓» de la v2 era una moneda al aire: P(en banda) ≈ 0,5; IC 95 % 80–115 Hz (finalista) y 67–100 (V9-A). Sin la 115447, 128 y 108 Hz. | 02-juez-matematico §3.2 |
| S6 | **El desempate D era un error:** finalista y V9-A comparten semillas 1–20; emparejado, D(V6) − D(V9-A) = +0,105 [0,046–0,203]. V9-A es mejor. | 02-matemático §3.1; 05-programador §3.1 |
| S7 | Con la curva TEH1 del modelo (s∞ V½ −60,2, k 5), el sodio disponible es 72 % a −65 mV, **4,8 % a −45,3 mV** y 0,07 % a −23,6 mV. | 01, 02, 03 y 04 (cuatro cuentas iguales) |
| S8 | La célula de la 3C estaba a **−45,3 mV** antes del escalón (corregido el potencial de unión) y dio 8 disparos sueltos desde una meseta de −23,6 mV, la mitad en la segunda mitad del escalón. El modelo v2 parte de −65 y da 24 disparos en 0,2 s y calla. | `figuras/bm3C.md` §2; 04-juez-biologo §3.1 |
| S9 | Con escalón de 6 s, R3 falla para la v2 (primer disparo a 0,031 s): como mucho 4/6. Con tolerancias = error del dato, 3/6. | 02 §3.7; 05 §3.2 |
| S10 | **La prueba C (Salman) de la v2 se corrió sin la corrección de soma decidida en P2-38** (`derivacion_soma_nS: null`). El «fuera de Salman» es en buena parte por construcción. | 04-juez-biologo §3.3 |
| S11 | La «derivación» de P2-38 empuja hacia E_fuga (≈ −65), no hacia 0 mV: **no es una fuga de pipeta**, es una conductancia de reposo de la célula ⚪. Una fuga de pipeta de 16,7 nS dejaría la célula a ≈ −15 mV. | 03-juez-ingeniero M3; `motor3/full3.js:92-93` |
| S12 | «TEH1 solo en s∞» toma 1 de los 3 efectos que TEH1 produce a la vez (Wang 2013, Tabla 1) y el valor más extremo. Es una **calibración ⚪**, no un dato 🟢. Igual: τ lenta 3,58 s (medida a −10 mV) y 230 ms de V9-A (medida a −120 mV). | 04-juez-biologo §3.2 |
| S13 | Pasar el reposo de −65 a −61,8 mV quita un 21 % del sodio disponible con TEH1-s. **g_Na y el reposo no se pueden separar** con ese modelo. | 03-juez-ingeniero M2.1 |
| S14 | La batería A4 (medidas 7–10) se corrió con `candidatos/v6` (sodio Wang), **no con el finalista**. La carpeta `candidatos/v6` es a la vez código común y candidato. | 01 §5.4; 05 §3.3 |
| S15 | Con ninguna Full callada se cumple A4-5 en esta copia de la red (7,1–7,8 Hz frente a tope 7,4). **A4 no sirve para juzgar a la Full** mientras la red sea esta. | 03-juez-ingeniero M4 |
| S16 | La il3LN6 va a ≈ 105 Hz en la copia; en Salman, 0,03 Hz en el soma (7 de 8 no disparan ni a −5 mV: dato débil). Chou 2010 y Nagel 2015 la ponen también muy por debajo. **Es de la red (misión 4).** | 04 §3.7; 01 §5.5 |
| S17 | El freno presináptico en el código es p = max(0,07; 4,6 / max(tasa,1)) con la tasa ponderada por sinapsis de las LN que contactan cada ORN; el informe del equipo lo describía como media simple. | 03-juez-ingeniero M4; `motor2/flybrain-real.js:794-796, 833-836` |
| S18 | La prueba de 6 s (trabajo ba6f1f) quedó huérfana: `remoto.py` espera para siempre al agotar reintentos y la vuelta a la cola se decidía con un latido viejo. | 05-juez-programador §3.2 |
| S19 | Los resultados no guardan la huella de `v6.js` ni de `full3.js`; las 20 semillas del finalista salieron con 4 versiones de `integrar.js`; no hay orden para regenerar `tabla.md`. | 05 §3.4–3.5 |
| S20 | Los bordes del escalón de la Full en la 3C coinciden con los de la Patchy del mismo panel (< 0,3 ms): **probablemente recibió el mismo protocolo, 50/75/100/125 pA**. Con 100 pA la 3C da R = 217 MΩ; con 125 pA, 174 MΩ. Las corrientes 40/50/60 pA de la misión 1 no tienen base. | 04-juez-biologo §2.3 y §3.8 |
| S21 | El «100 Hz» de A2 es el techo del eje de S6E; al menos 2 de las 6 células reales lo pasan. La media real (83,5) tiene un error de muestreo de ≈ ± 10 Hz (6 células), no ± 1,5. | 02 §3.2; 04 §3.4 |
| S22 | Con olor, la Full real se mantiene +14,5 ± 2,6 mV sobre el reposo (13 células, Fig. 2D); la copia, +4,1. Falta excitación sostenida (≈ +45 pA). **Es sobre todo de la red, pero con TEH1-s tampoco saldría la cola aunque llegara** (6 % del sodio a −47 mV). | `informes/ingenieria-a3.md`; 03 M2.2 |

**Cosas que quedan prohibidas desde ya** (por lo anterior):
- elegir o ajustar con **1 semilla** algo que es de «todo o nada» (mínimo 3, emparejadas);
- llamar «confirmado fuera de muestra» a repetir la misma medida con otras semillas: fuera de muestra es **otra** observable que no se miró al elegir;
- comparar dos candidatos con semillas comunes **sin emparejar**;
- dar un ✓ cuando el intervalo del modelo cruza los dos lados de la banda: eso es «sin decidir»;
- ajustar el sodio de la Full para compensar una célula que recibe poca entrada (eso es de la red);
- usar 40/50/60 pA como «las corrientes de la 3C».

---

## 2. Qué queremos, tal cual

**Una Full (lLN2F_b) que, dentro de la COPIA de la red, se calle en reposo y responda al olor como la real en cada una de las 4 células, y que aislada reproduzca la Fig. 3C partiendo del estado en que se registró. Con piezas que sean física y biología, no calibraciones que se compensan.**

### 2.1 Exigencias

**Regla de cálculo única para TODAS las exigencias numéricas** (la escribe el matemático como código en la Fase 0, `banco/m3/juicio.js`, y nadie juzga a mano):

```
z = (valor del modelo − valor real) / √(σ_dato² + σ_modelo²)
σ_dato   = error del dato real (1 desviación típica; sale de informes/m3-tolerancias.md)
σ_modelo = error de la media del modelo entre semillas (desviación típica / √n)
|z| ≤ 2        → CUMPLE
2 < |z| ≤ 3    → SIN DECIDIR (hacen falta más semillas; si con 20 sigue así, cuenta como "falla por poco")
|z| > 3        → FALLA, y la hipótesis que lo produce queda REFUTADA (regla 4.4)
```

Para recuentos (número de disparos) σ_dato = max(1, √real). Para rasgos de sí o no (callada / no callada), se usa la proporción de semillas con su intervalo de Wilson.

**A. En la copia de la red** (protocolo X4: 2 s de reposo + 1 s de olor, todos los glomérulos a su espontánea + 62 Hz; ventana Hanning de 150 ms). Se juzga en la copia tal como está hoy (la «copia oficial»). La variante «copia + sinapsis de 1–4» (P2-75) se corre también y se enseña, pero no decide.

| Código | Qué | Se exige | De dónde |
|---|---|---|---|
| **A1** | Cada una de las 4 Full en reposo | ≤ 1 disparo/s en ≥ 95 % de las semillas | Fig. S6E 🟡; Salman 0,01 Hz 🟢 |
| **A2-r** | Reclutamiento: cada una de las 4 Full **responde** al olor (pico ≥ 40 Hz) | en ≥ 90 % de las semillas, **cada célula por separado** | Fig. 2D: 13/13 responden; S6E: 6/6 🟡 |
| **A2-m** | Pico medio de las 4 Full | 83,5 Hz, σ_dato que fije el lector en la Fase 0 (provisional ± 5 Hz, es decir ± 10 al 95 %) | Fig. S6E 🟡 + error de una media de 6 células |
| **A2-g** | **Respuesta graduada:** la Full que menos entrada recibe (115447) responde menos que las otras, pero responde | pico de la 115447 entre el 40 % y el 100 % de la media de las otras tres | 03-juez-ingeniero M1 ⚪ (física de una célula no-interruptor) |
| A3 | Forma en el tiempo: ≈ 10 Hz a 0,3 s, ≈ 4 a 0,55 s, 0–1 desde 1,3 s | **Se mide y se enseña. No decide en esta misión** (es sobre todo de la red, S22) | Fig. S6E |
| A3-n | **Prueba de neurona para A3:** Full aislada con la meseta real (+14,5 mV sobre el reposo, por corriente sostenida) más el ruido sináptico de la red | debe poder dar disparos sueltos ocasionales (≥ 1 Hz) sin que el sodio se agote; se enseña siempre | 03-juez-ingeniero M2.2 ⚪ |
| A4 | Resto de la red: medidas 1–10 de `banco/m2/a4_bateria.js` | **Se mide y se enseña con la orden exacta. No decide** (S15). Medida 5 con el error de la media de Nagel 2015 (3,8–5,4 Hz) | `informes/red-validacion-actual.md`; Nagel 2015 n = 45 |

**B. Aislada, Fig. 3C, en dos versiones.** Los rasgos R1–R7 se calculan con `banco/f3/puntuacion_directa.js` (versión m3, con la regla z).

- **B-fiel (la que decide):** la célula se lleva a **−45,3 mV durante ≥ 12 s** antes del escalón, de dos maneras que se corren las dos:
  - **(a) sello flojo:** una conductancia en el soma que invierte a 0 mV, de tamaño justo para llegar a −45,3;
  - **(b) corriente constante** negativa o positiva que lleve a −45,3.

  Escalón de **100 pA y de 125 pA, por separado** (protocolo de la Patchy del mismo panel, S20). Duración **3 s y 6 s**; vale la que el lector deja como más probable (hoy 3 s, 60/40), y se enseña la otra.
- **B-ΔV (informativa):** la de la misión 2, desde −65 mV con I_ΔV. Se enseña; no decide.

| Código | Qué | Real (3C) | Tolerancia |
|---|---|---|---|
| R1 | Callada antes del escalón | 0 disparos | ≥ 95 % de semillas sin disparos |
| R2 | Voltaje de partida | −45,3 mV (B-fiel); −61,8 reposo de Barth-Maron (informativo) | regla z con el error del lector |
| R3 | Primer disparo | 0,169 s (escala 6 s) / 0,085 s (escala 3 s) | regla z |
| R4 | Disparos en el escalón | 8 | regla z, σ = √8 |
| R5 | Frena con el tiempo | 4 de 8 tras la mitad | regla z |
| R6 | Altura del disparo en el soma | ≈ 28 mV (± 3) | regla z |
| **R7 (nuevo)** | **Disparos repartidos, no «ráfaga y silencio»** | el último disparo cae en el último 25 % del escalón y ≥ 2 disparos en la segunda mitad | sí/no por semilla, ≥ 50 % de semillas |
| R8 (nuevo) | Meseta durante el escalón | −23,6 mV | regla z con el error del lector |

**C. Salman 2026 (7 Full en bruto).** τ, R, umbral, altura, F–I (disparos frente a corriente) y adaptación. **Sin derivación especial para Salman en el modelo físico (Fase 2B).** En la Fase 1 se repite la v2 **con** la corrección de P2-38, etiquetada como lo que es (S11), y se enseñan las dos. Con n = 2 células que disparan, umbral y altura solo informan (04 §3.9).

**D. Distancia a la 3C** (`puntuacion_directa.js`), **siempre emparejada** cuando hay semillas comunes.

### 2.2 Cómo se decide «mejor» (lo calcula un programa: `banco/m3/elegir.js`)

1. Para cada exigencia que decide (A1, A2-r, A2-m, A2-g, R1–R8 de B-fiel, C, D), el **exceso** = max(0, |z| − 2). Un CUMPLE tiene exceso 0.
2. Se comparan los candidatos **por bloques y en este orden**: bloque A (suma de excesos de A1, A2-r, A2-m, A2-g), luego bloque B-fiel, luego C, luego D.
3. En cada bloque, la diferencia entre dos candidatos se calcula **emparejada por semilla**, con su IC 95 % por bootstrap emparejado (2 000 remuestreos). Si el IC no contiene el 0, gana el de menor exceso y se acaba. Si lo contiene, se pasa al bloque siguiente.
4. Si empatan en los cuatro bloques: gana el de **menos parámetros ⚪ calibrados**. Esta regla de sencillez se escribe ahora y es la única.
5. El programa escribe su veredicto en `banco/registros/m3/eleccion_<fecha>.json`. El director lo copia; **no lo argumenta de nuevo**.

### 2.3 Qué se entrega exactamente (`entrega/full-v3/`)

1. `full.js` + `parametros.json` + **todo el código que necesita copiado dentro** (`entrega/full-v3/nucleo/`): la carpeta funciona sola si se copia a otro sitio.
2. `parametros.json`: cada número con **dos** marcas: su origen (🟢/🟡/⚪ con cita) y su **uso** (🟢 solo si se usa en las mismas condiciones en que se midió; si no, ⚪ «de origen 🟢»). Lo firma el biólogo.
3. `RESULTADO.md`: **una página, que empieza por «Te recomendamos…»**, en español llano, cada sigla explicada entre paréntesis. Lleva:
   - la tabla A/B/C/D con CUMPLE / SIN DECIDIR / FALLA y por cuánto (z);
   - **el desglose de A2 célula a célula**;
   - lo que sale «por construcción» (no cuenta como acierto);
   - qué se cambió respecto a la Full v2 y por qué;
   - los supuestos ⚪ que quedan.
4. `tabla.md` (detalle), `regenerar.sh` (una orden que rehace `tabla.md` idéntica desde los resultados en bruto), `resultados.sha256` (huella de cada archivo de resultados usado).
5. `figuras/`: para el candidato final y la alternativa, **la traza del modelo encima de la 3C real** (B-fiel y B-ΔV) y **la tasa de las 4 Full encima de S6E**.
6. `pruebas/`: igualdad bit a bit con la copia **y** reproducción de una semilla guardada de la red y una de la 3C.
7. `para-mision-4.md`: todo lo encontrado que es de la red (lista de §7), con sus cifras.
8. `portar-al-motor-real.md`: qué hay que añadir al motor real (gancho, archivos), cuánto más lento va (≈ ×3,4) y la prueba de igualdad que habría que pasar. **No se porta: lo aprueba Alberto.**

---

## 3. El plan: fases fijas, en este orden

### Fase 0 — Arreglar sin simular (medio día; nada de cola salvo las pruebas de la cola misma)

| # | Qué | Responsable | Cierre (cómo se sabe que está hecho) |
|---|---|---|---|
| 0.1 | **La cola del PC** (`remoto/remoto.py`, `remoto/puente_pc.py`): volver a la cola solo si el latido es **posterior** a la recogida; al agotar reintentos, el trabajo **falla** con estado «perdido» en su manifiesto y una línea `ERROR cola` en `.sync/eventos.log`; tiempo máximo por trabajo (5 × lo que tardó uno parecido, o 2 h). | técnico | prueba con un trabajo de juguete que se «pierde» a propósito y sale como ERROR, no se queda esperando |
| 0.2 | **Huellas:** cada resultado guarda el commit **en el momento de ejecutar** y la huella de **todos** los archivos de código que cargó (lista de `require`), más todas las opciones de entorno (CANS_*, K_*, etc.) dentro del JSON y en el nombre del archivo. El manifiesto guarda la huella de cada archivo de salida. | técnico | un resultado nuevo de juguete con todo eso; el revisor lo abre |
| 0.3 | **Separar código de candidatos:** `nucleo_v6/` (código común) y `candidatos/<nombre>/` (solo parámetros). Prueba de igualdad bit a bit de que nada cambia. | técnico | igualdad en las 3 células v2 (finalista, V9-A, V9-B) **y comprobación de que las tres son distintas entre sí** |
| 0.4 | **Regenerar:** `entrega/full-v2/regenerar.sh` y `resultados.sha256` para la v2 (con la lista exacta de archivos). Ya sirve de plantilla para la v3. | banco + técnico | ejecutarlo rehace `tabla.md` (corregida en 0.6) idéntica |
| 0.5 | **Reglas de cálculo como código:** `banco/m3/juicio.js` (regla z), `banco/m3/elegir.js` (§2.2), bootstrap **emparejado** (sustituye a `d_bootstrap.js` y `matematicas/bootstrap_D.js`, que quedan como historia), A2-r/m/g, R7 y R8 en `puntuacion_directa.js` y `puntuacion_red.js`. **Juguetes:** cada cambio pasa por los tres modelos de juguete y por dos casos de comparación (uno con diferencia real, otro sin ella) emparejados. | matemático | `informes/m3-reglas-calculo.md` + commit; el revisor ejecuta los juguetes |
| 0.6 | **Corregir la entrega v2** (solo texto): V9-A gana en D emparejado; A2 «sin decidir» con su IC y P(en banda); B con sus condiciones (5/6 solo con I_ΔV, 3 s y desde −65; con 6 s, 4/6; B-fiel sin probar); C corrida sin la corrección de P2-38; A4: medidas 7–10 de otro modelo y la medida 3 fuera de banda en los dos lados; etiquetas de TEH1 en `parametros.json` a ⚪ «de origen 🟢»; la prueba de 6 s **no se corrió**. Quitar «EN CURSO» y «confirmado fuera de muestra». | director + banco + biólogo | `entrega/full-v2/RESULTADO.md` corregido; commit «v2 corregida según revisión externa 2» |
| 0.7 | **Cuentas de estado estacionario** para los 3 candidatos v2 y para el control (sodio Wang, `candidatos/v6`): disponibilidad del sodio (h∞·s∞) a −65, −61,8, −59,4, −47,5, −45,3, −43 y −23,6 mV; umbral en el soma; R efectiva. Con eso, **cada uno escribe su predicción numérica de la prueba decisiva** antes de la Fase 1. | ingeniero + matemático | `informes/m3-estado-estacionario.md` |
| 0.8 | **Tolerancias nuevas:** el lector afina σ_dato de A2-m con S6E célula a célula; R2, R3, R6, R8 con el error de lectura de la 3C; confirma (o descarta) que la 3C usó el protocolo de 50/75/100/125 pA (S20) y fija la duración más probable. El matemático lo pasa a `informes/m3-tolerancias.md`. | lector + matemático | tabla con cada σ y su origen |
| 0.9 | **Dibujos de lo que ya hay** (sin simular, con los JSON de la v2): traza del finalista y de V9-A encima de la 3C; tasa de las 4 Full encima de S6E. Si no hay matplotlib, SVG hecho a mano con Python. | banco | `entrega/full-v2/figuras/*.svg` |
| 0.10 | **Biblioteca:** `informes/ESTADO-3.md` (lo vigente, ≤ 2 páginas), resumen de lecciones arriba de `LECCIONES.md` (≤ 40 líneas), catálogo con los informes de la revisión 2. | bibliotecario | archivos y commit |
| 0.11 | **PC:** comprobar `python3 remoto/remoto.py estado`. Si el PC no está, aviso a Alberto **ya** (§5.4). | director | línea en DIARIO |

**Revisión de la Fase 0:** el revisor ejecuta `regenerar.sh` de la v2 y los juguetes de 0.5 y abre un resultado de 0.2. Sin eso, no hay Fase 1.

### Fase 1 — La prueba decisiva y dos pruebas baratas (≤ 90 corridas×semilla)

**1.1 Prueba decisiva: B-fiel** (≤ 54 corridas×semilla).

| | Modelos | Cómo llegar a −45,3 mV | Corriente | Duración | Semillas |
|---|---|---|---|---|---|
| Diseño | finalista v2 (TEH1-s), V9-A, control sodio Wang (`candidatos/v6`) | (a) sello flojo a 0 mV · (b) corriente constante | 100 y 125 pA | 3 s (las 12 combinaciones); 6 s solo la mejor de cada modelo | 3, emparejadas (las mismas en todos) |

- **Predicción** (escrita ANTES en la pizarra, nota `hipotesis`, por el matemático y el ingeniero con las cuentas de 0.7). Predicción de la revisión: TEH1-s da 0–2 disparos; la tumba que dé ≥ 4.
- **La Full con TEH1 PASA la prueba decisiva** si el finalista **o** V9-A, con al menos una manera y una corriente del protocolo, cumple a la vez: R1, R4, R6 y R7 (|z| ≤ 2 o sí/no cumplido) en la mediana de las 3 semillas.
- **Si pasa → Fase 2A. Si no pasa → Fase 2B.** No hay término medio ni «casi»: si queda SIN DECIDIR, se corren 3 semillas más (una vez) y se decide con 6.
- **Se lee también al revés** (juez generalista): el resultado se escribe en `informes/m3-prueba-decisiva.md` con las dos lecturas: «si la célula de la 3C era representativa, entonces…» y «si estaba dañada, entonces B pesa menos y manda A». La decisión de rama es la de arriba (orden de Alberto): no se reabre.

**1.2 C con la corrección decidida** (≤ 20 corridas×semilla): Salman sobre el finalista y V9-A con la conductancia de reposo en el soma de P2-38, etiquetada «conductancia de reposo ⚪, no pipeta» (S11). Predicción del biólogo del equipo: 0–5 disparos a +350 pA.

**1.3 Sensibilidad al reposo** (≤ 12 corridas×semilla): finalista en la red con reposo −62 frente a −65 mV, 3 semillas emparejadas cada uno; A1, A2-r, A2-m por célula.

**Revisión de la Fase 1** (el revisor recalcula la decisión de rama desde los JSON). Informe de una página a Alberto: «la prueba decisiva ha dado X, así que vamos por 2A/2B».

### Fase 2A — Si la Full TEH1 pasa: rematar (≤ 150 corridas×semilla)

1. Batería A4 completa (medidas 1–10) sobre **el** candidato (no sobre otro).
2. A en la copia oficial y en la copia + sinapsis 1–4 (P2-75), 3 semillas emparejadas.
3. Prueba de 6 s, 100/125 pA, y C con y sin la conductancia de reposo, sobre finalista y V9-A.
4. A3-n.
5. Si A2-r o A2-g fallan **por la 115447**: no se ajusta el sodio para compensarlo. Se escribe en `para-mision-4.md` y la Full se juzga con lo que hay.
6. → Fase 3.

### Fase 2B — Si no pasa: la Full «física» (≤ 300 corridas×semilla)

Responsable: **ingeniero**, con el biólogo (firma cada pieza), el matemático (identificación y estadística) y el técnico (montaje). Un cambio cada vez, cada uno con su prueba de quitar y poner.

| Paso | Qué | Objetivo medible (escrito antes) | Presupuesto |
|---|---|---|---|
| **F1** | **Membrana no uniforme:** soma y tronco más permeables que el árbol (Rm por zonas), con la fuga hacia el reposo. **Sin derivación especial para Salman.** Primero cálculo pasivo (sin cola); después pocas corridas. | una sola membrana que dé a la vez: R y τ de Salman (con su fase rápida de ≈ 4 ms y cola de ≈ 41 ms), la subida «en dos tiempos» de la 3C y A1 en la red | ≤ 40 |
| **F2** | **Sodio sin interruptor.** Opciones, en este orden (se para en la primera que cumpla): (i) Para sola con la s∞ de Wang sin desplazar (−44,5/5,6); (ii) V½ de la inactivación lenta dentro del margen biológico −49,5…−39,5 mV (`informes/biologia-v3-sodio.md` §1), **identificada con dos ecuaciones**: la red (desde −65) fija g_Na·s∞(−65) y B-fiel (desde −45) fija g_Na·s∞(−45) — rejilla 3 × 3 (V½ × g_Na) en las dos pruebas a la vez; (iii) s1 con su τ × 3 o sin s1; (iv) un potasio de reposo (KCNQ o KvD, hoy a 0) que compense la corriente de ventana del sodio. | **A2-r y A2-g** (las 4 responden, la 115447 menos pero responde) y **robustez**: la disponibilidad del sodio en reposo cambia < 10 % al mover el reposo ± 3 mV (cuenta estacionaria, sin simular) | ≤ 150 |
| **F3** | **A3-n** con la mejor de F2, quitando y poniendo la pieza que corta la ráfaga (s1). | la Full aislada con la meseta real da disparos sueltos (≥ 1 Hz) | ≤ 20 |
| **F4** | **Comprobaciones:** B-fiel (las dos maneras, 100/125 pA, 3 y 6 s), B-ΔV, C sin derivación, batería A4 completa. La 3C es **comprobación, no molde**: no se eligen piezas mirando la 3C mientras la célula sea dudosa. | tabla A/B/C/D con la regla z | ≤ 90 |

- **Regla de cierre de cada opción de F2:** no se cierra con menos de 3 valores, ni con el mejor en el borde (se amplía), ni con más de la mitad del presupuesto de la opción sin gastar, salvo demostración escrita. El revisor lo comprueba.
- Si en F2 ninguna opción da A2-r: se escribe «no ha salido con (i)–(iv)» con sus condiciones, y se pasa a F3–F4 con la mejor. No se entrega «no se puede».
- **El TEH1 completo** (P2-53/P2-65) no se reabre, pero su frase se reescribe con todas sus condiciones (Kdr = 2,5·g_Na, sin potasios de reposo, Rm uniforme, rejilla concreta): «no ha salido con…».

### Fase 3 — Elección y entrega (≤ 240 corridas×semilla)

1. **Dos finalistas** (los dos mejores según `elegir.js` con lo que haya).
2. **20 semillas NUEVAS** (101–120), nunca usadas para elegir, **las mismas para los dos** (emparejadas). En los nombres de archivo: `_elegir_` para las de búsqueda, `_comprobar_` para estas.
3. Sobre cada finalista: A completa (A1, A2-r, A2-m, A2-g, A3, A3-n, A4 1–10), B-fiel (las dos maneras, 100 y 125 pA, 3 y 6 s), B-ΔV, C, D.
4. `elegir.js` decide. Revisión. Entrega §2.3. Informe final.

---

## 4. Reglas fijas

1. **Puntuar:** solo con los programas de la Fase 0 (`juicio.js`, `elegir.js`, `puntuacion_directa.js`, `puntuacion_red.js`, `puntuacion_salman.py`), iguales para todos los modelos. Cualquier cambio pasa por los juguetes y se commitea con su porqué.
2. **Tolerancia = error del dato** (`informes/m3-tolerancias.md`), con la regla z. Prohibido exigir igualdad exacta con datos leídos de figuras.
3. **Calibrar está permitido** si se declara ANTES, en una línea de `informes/ESTADO-3.md` (apartado «Calibraciones»): qué número, con qué dato, en qué margen biológico. **El dato de calibración no puede ser una exigencia de §2.1.** Lo calibrado es ⚪ en su **uso**, aunque el número venga de un artículo.
4. **Refutación:** una exigencia con |z| > 3 refuta la hipótesis que la produce. Para aplicarla, el matemático mantiene en `informes/m3-tolerancias.md` una tabla «qué pieza produce cada rasgo». La hipótesis refutada se cambia o se declara como fallo de fondo en la entrega; no se arrastra como «otro fallo».
5. **Comparar siempre emparejado** cuando hay semillas comunes; si no las hay, se corren. Lo firma el matemático.
6. **Toda media sobre células va con su desglose célula a célula.** Lo exige el revisor.
7. **Semillas:** mínimo 3 emparejadas para cualquier elección; 20 nuevas para la elección final. Las semillas de elegir y las de comprobar llevan nombre distinto.
8. **Replicar el protocolo real** (regla de Alberto): voltaje de partida, corriente, duración, ventana. Si por una razón se compara de otra forma (como ΔV), se corre también la versión fiel y se enseñan las dos.
9. **Lo barato antes:** cuenta de estado estacionario y prueba de quitar y poner (2–5 corridas) antes de cualquier rejilla. **Antes de cada criba, el ingeniero hace la tabla de disponibilidad, umbral y R efectiva** de lo que se va a cribar.
10. **Antes de decir que algo «es de la red»**, se quita y se pone la pieza de la neurona que podría causarlo.
11. **Presupuesto en corridas × semillas**, contado por un programa (`banco/presupuesto.js`, que lee los manifiestos), no a mano. Los topes son los de cada fase. Pasarse de un tope se decide y se escribe en `ESTADO-3.md`.
12. **Conclusiones negativas, solo con tres frases:**
    - «no ha salido con X (condiciones: …)»;
    - «no puede salir con X porque Y (demostrado; condiciones: …)»;
    - «no puede salir con los datos publicados» (no se usa en esta misión).

    **«Condiciones» lleva TODO lo que se fijó** (supuestos ⚪, rejilla, reposo, Kdr atado…).
13. **«Decidido = hecho»:** cada decisión que cambia un protocolo lleva una casilla en `ESTADO-3.md` que el banco marca con el archivo de resultados que la cumple. El revisor abre ese JSON y mira el campo.
14. **Código congelado con trabajos en cola:** no se cambia `integrar.js`, `nucleo_v6/` ni `motor*/` mientras haya trabajos de ese código en cola o en curso. El técnico puede rechazar el cambio.
15. **Sin inventar datos.** Lo que no se pueda conseguir va a `dudas/` con el enlace exacto.
16. **No se toca:** el motor real, la red real (`al_noche/`), la app, el puente, Hermes, secretos, `sudo`, cortafuegos, SSH, cuentas ni dinero. Todo en copias.

---

## 5. Menos papel y avisos a tiempo

1. **Lo que cada agente lee al empezar** (y nada más, salvo que su tarea lo pida): esta `MISION.md`, `roles/COMUN.md`, su papel, `informes/ESTADO-3.md` y las últimas 30 líneas de `DIARIO.md`. `CATALOGO.md` y `LECCIONES.md` se consultan como índice (resumen arriba, ≤ 40 líneas).
2. **`informes/ESTADO-3.md` (lo vigente, ≤ 2 páginas):** fase en curso, candidatos vivos, calibraciones declaradas, casillas «decidido = hecho», presupuesto gastado, próximos pasos. Se **sobrescribe** (con commit), no se le añaden correcciones encadenadas.
3. **`informes/DECISIONES-3.md`:** solo las decisiones que **cambian el rumbo** (meta: ≤ 25 en toda la misión). Una por asunto. **Las decisiones de elegir candidato o cerrar una vía se toman DESPUÉS de la revisión**, no antes.
4. **Avisos a Alberto que no esperan:**
   - **PC apagado o desconectado:** aviso por Telegram en < 1 h si es de día (08:00–23:00); si es de noche, a las 08:00. Mientras, se trabaja en la lista de tareas sin simular (§5.6).
   - Lo que solo él puede hacer (§5.5): en el momento, como duda.
5. **A Alberto solo se le pregunta** lo que el equipo no puede hacer: descargar algo de pago, escribir a otro laboratorio, algo que necesite su PC, aprobar un cambio en la red o el motor real. Nada técnico.
6. **Tareas sin simular para las esperas** (siempre hay alguna): cuentas de estado estacionario, dibujos, desgloses por célula, regenerar tablas, revisar etiquetas de `parametros.json`, preparar `para-mision-4.md`.
7. **DIARIO.md:** una línea por cosa hecha, **≤ 160 caracteres**.
8. **Pizarra:** una nota por hito, decisión, resultado o vía cerrada, en el momento (regla de Alberto del 22/11).
9. **Informe a Alberto: uno por fase**, una página, empieza por lo que significa para él, cada sigla explicada. El último es el `RESULTADO.md`.

---

## 6. Criterio de fin (la misión acaba cuando TODO esto está, no antes)

- [ ] `elegir.js` ha decidido con 20 semillas nuevas emparejadas, y el veredicto está en `banco/registros/m3/`.
- [ ] El candidato final tiene **todas** las pruebas de Fase 3.3 corridas **sobre él mismo** (no sobre otro), sin ningún trabajo perdido ni «en curso».
- [ ] `entrega/full-v3/regenerar.sh` rehace `tabla.md` idéntica (lo ejecuta el revisor).
- [ ] El revisor ha recalculado **al menos un número de cada tabla** desde los archivos en bruto.
- [ ] El biólogo ha firmado `parametros.json` (origen y uso de cada número).
- [ ] El matemático ha firmado cada comparación de la entrega (emparejada, con IC).
- [ ] Figuras de §2.3.5 hechas.
- [ ] `para-mision-4.md` y `portar-al-motor-real.md` escritos.
- [ ] `git status` limpio.
- [ ] «OK REVISOR entrega».
- [ ] **Informe final en PDF para Alberto** (§11), con «OK REVISOR informe-pdf», y **parada**: no se empieza nada más hasta que Alberto lo lea y decida.

Si a la hora de cerrar falta algo, **no se cierra**: se termina y se entrega cuando esté.

---

## 7. Lo que NO es de esta misión (va a `para-mision-4.md`, la misión de la red)

Se apunta todo lo que se encuentre, con cifras, pero no se arregla aquí:
- la Full 115447 que recibe menos (corte de ≥ 5 sinapsis por pareja, P2-74/P2-75);
- las LN de GABA grandes sobreexcitadas (il3LN6 ≈ 105 Hz, lLN2F_a 26–43 Hz): membrana según la superficie de cada célula (Chou 2010, Nagel 2015);
- el freno presináptico (p ≈ 0,66 en reposo cuando debería ser ≈ 1) y el exceso ORN→PN (× 1,4) que enmascara;
- la excitación sostenida hacia la Full que falta (A3, +45 pA);
- un olor realista (X5: 2-heptanona según Hallem y Carlson 2006 / DoOR, con pico y adaptación según Nagel y Wilson 2011);
- las pruebas de callar o activar las Full de Barth-Maron (Fig. 5E–H, 6A–D, S4) como el A4 propio de la Full;
- A4 con los márgenes del error de la media (Nagel 2015, n = 45);
- el × 0,4 de `propuesta-red.md` (no se aplica).

---

## 8. Roles (el mismo equipo, con encargos nuevos; detalle en `roles/*.md`)

| Rol | Encargo principal en la misión 3 |
|---|---|
| **Director** | Orden de las fases, reparto, presupuesto, `ESTADO-3.md`, avisos a Alberto a tiempo. Decide después de la revisión, una vez. |
| **Ingeniero** | Cuentas de estado estacionario antes de cada criba; diseño de la prueba decisiva; **responsable de la Fase 2B (Full física)**. |
| **Biólogo** | Abogado de la biología: firma cada pieza y `parametros.json` (origen y uso); veto también sobre el mecanismo final; interpreta la prueba decisiva en las dos lecturas. |
| **Matemático** | **Responsable de estadística:** regla z, `juicio.js`, `elegir.js`, bootstrap emparejado, tolerancias, identificación de F2-(ii). Firma cada comparación. |
| **Técnico** | Cola, huellas, `nucleo_v6/`, montaje de B-fiel y de la Full física, entrega autónoma, `portar-al-motor-real.md`. |
| **Banco** | Corre todo, `presupuesto.js`, `regenerar.sh`, dibujos, tabla; vigila que ningún trabajo quede perdido. |
| **Investigador** | Datos: Salman (conductancia de reposo, fase rápida y lenta de la subida), curvas de Para medidas en neuronas, Rm no uniforme en neuronas de insecto. |
| **Lector** | Tolerancias de la Fase 0: S6E célula a célula, protocolo y duración de la 3C, error de R2/R3/R6/R8. |
| **Bibliotecario** | `ESTADO-3.md` con el director, resumen de lecciones, catálogo; memoria para la misión 4. |
| **Revisor** | Abogado del diablo **con los datos en la mano**: recalcula, ejecuta `regenerar.sh`, revisa el plan de cada fase **antes** de empezarla, y comprueba las reglas de cierre. |

---

## 9. Correcciones a esta misión (como mucho una página)

*Si algo de esta misión resulta imposible, contradictorio o claramente mejorable con un dato, el director lo apunta aquí en una línea (qué, por qué, con qué dato, fecha) y sigue. No se usa para ampliar la misión ni para relajar exigencias sin dato. Alberto lo lee en cada informe.*

- 28/11 · R5 y S8: en la 3C hay **2 disparos de 8 tras la mitad**, no 4 (4 tras el primer tercio). Dato: `informes/m3-lectura-tolerancias.md` (lector). **Decidido (M3-03): R5 sigue «tras la mitad», con real = 2 (σ = √2).**
- 28/11 · Corriente de la 3C: el esquema de la Full copia la línea de 50 pA de la Patchy (50,0 ± 0,03 pA; juicio 50 pA ≈ 55 %). **Decidido (M3-03): se añade 50 pA (finalista y V9-A); si pasa solo con 50 pA, se dice.** Dato: ídem.
- 28/11 · A2-r: la Full real más baja en el pico de S6E está entre 25 y 47 Hz; el umbral de 40 Hz podría suspender a una célula real. **Decidido (M3-03): 20 Hz**, misma Hanning de 150 ms; se enseña también con 40 Hz. Dato: ídem.
- 28/11 · El control con sodio Wang **no se puede mantener a −45,3 mV** (pendiente corriente-voltaje negativa, R −78 MΩ): con (b) se queda en −55,0 y con (a) en −52,4. Dato: `informes/m3-estado-estacionario.md` (ingeniero). **Decidido (M3-03):** el control se corre desde donde se quede, solo informativo, manera b × 100/125 pA (6 corridas×semilla).
- 28/11 · 0.6 pedía escribir «la prueba de 6 s no se corrió»: sí se corrió (4 trozos de 5 semillas, 28/11 00:44; 4/6). Dato: `entrega/full-v2/tabla.md` (banco). La v2 corregida lo dice así.
- 28/11 · R7 sin «sin decidir»: con 3 semillas un modelo perfecto pasaría al 50 % (revisor, m3-revision-fase0.md §5.1). **Decidido (M3-03):** R7 en 1 de 3 → SIN DECIDIR → 3 semillas más una vez; pasa con ≥ 3 de 6.
- 28/11 · Reglas de `elegir.js` que la misión no fija (revisor C2): **D se compara tal cual (sin exceso)** y **el bloque B es la media de las condiciones del protocolo**. El recorte |z| ≤ 10 se quita salvo para lo infinito/no medible (puede invertir una elección). Decidido (M3-03).
- 28/11 · Papel de la 3C en F2 (revisor, m3-revision-plan-2B.md B1): F2-(ii) la usa como ecuación y F4 la llama «comprobación, no molde». **Decidido (M3-05):** con el juicio del biólogo (m3-prueba-decisiva.md: lo más probable, sello flojo en el soma), la 3C ya no es «dudosa» para **no disparar sola y aguantarse a −45,3 (R1, R2)**, y entra como segunda ecuación de F2-(ii) tal como dice la misión; R3–R8 siguen siendo comprobación (F4). **Regla de parada de F2:** una opción no «cumple» si una exigencia ya medida sobre esa misma pieza tiene |z| > 3 (regla 4.4): hoy, (i) en B-fiel R1/R4 (control Wang de la 1.1).
- 28/11 · Fase 3.3 no cabe en su tope (revisor, m3-revision-F3F4.md §2.2): todo con 20 semillas son ≈ 410–450 corridas×semilla para dos finalistas frente a 240. **Decidido (M3-12):** con 20 semillas nuevas solo lo que decide `elegir.js`: A completa, **B-fiel 3 s con las maneras a y b a 100 y 125 pA** (las corrientes que fija §2.1 B), C y D; lo demás (B-fiel 6 s y 50 pA, B-ΔV, A4, A3-n) con 3–5 semillas `_comprobar_`, informativo. Total ≈ 210–230.

---

## 10. Orden de Alberto que sigue en pie (23/11)

«Vuestro trabajo es entregarme esa neurona: haced TODO LO QUE NECESITÉIS.»
- Si un motor no sirve, se hace otro.
- Se entrega la mejor posible, con sus diferencias medidas.
- Nada técnico se le pregunta.
- Sin inventar datos.

---

## 11. Orden de Alberto (03/12/2026): informe final en PDF, y parar

«Cuando acabe el equipo, antes de continuar con otra misión, quiero que me hagan el informe, en PDF y bien currado, con sus anexos de las simulaciones, citando documentos, etc. Para leérmelo bien antes de cualquier otra decisión.»

- **Qué:** `entrega/full-v3/INFORME-MISION-3.pdf`, hecho a partir de `RESULTADO.md` y del resto de la entrega. Se escribe para Alberto, que no es programador: en español claro, con cada sigla y nombre de neurona explicados la primera vez.
- **Cuerpo:** (1) resumen y recomendación («Te recomendamos…»); (2) qué se buscaba y por qué; (3) qué se hizo, fase a fase, con las decisiones (M3-xx) y las correcciones de §9; (4) resultados de cada exigencia, con la tabla, las figuras de §2.3.5 y la regla z; (5) qué cumple, qué no y qué no se sabe, sin esconder lo que contradice; (6) supuestos ⚪ y calibraciones declaradas; (7) qué queda para la misión 3 bis (modelo nuevo de la Full, `archivo/MISION-3BIS-MODELO-NUEVO-esbozo.md`) y para la misión 4 (red).
- **Anexos:** (A) cada simulación usada: id del trabajo y manifiesto, candidato, semillas, protocolo, resultado y ruta del registro en bruto; (B) parámetros con su origen y uso (`parametros.json`, firma del biólogo); (C) comparaciones emparejadas con IC (firma del matemático); (D) presupuesto gastado por fase; (E) lista de informes y commits que respaldan cada afirmación.
- **Citas:** cada dato medido, con su artículo (autores, año, revista, figura o tabla); cada afirmación del equipo, con el archivo (`informes/…`, `banco/registros/…`) o el commit que la respalda. Bibliografía completa al final.
- **Cómo:** lo redacta el bibliotecario con el director; el biólogo y el matemático revisan su parte; el revisor comprueba que cada cita existe y recalcula al menos un número por sección. El PDF se genera desde un guion que queda en la entrega, para poder rehacerlo.
- **Al terminar:** se avisa a Alberto por el chat del laboratorio con la ruta del PDF y **se para**. Ni la misión 3 bis ni la 4 empiezan sin su decisión.

