# El examen 3b: reparto, definiciones y protocolos — matemático, 04/12/2026 (Fase 0.5)

*v2 (04/12, tras `informes/3b/revision-examen.md`): A2gT, S-pend sin ABAF-N5, corriente de la 3C libre, calibración del registro por guion. Escrito antes de que exista ningún modelo de la misión 3 bis. Ninguna regla se ha escrito mirando resultados de modelos. Se congela con la etiqueta `examen-3b` (`node banco/m3b/congelar.js examen` + los archivos de datos de §8) tras el «OK REVISOR examen». Desde entonces, cambiar una regla = volver a juzgar a todos y apuntarlo en MISION §10.*

Siglas: J = dato de ajuste; R, S, N, A = bloques de comprobación (MISION §2.3); σ = error; LJP = potencial de unión; DAC = orden de corriente; R_e = resistencia del electrodo sin compensar; IC = intervalo de confianza del 95 %.

**Código:**
- `banco/m3b/juicio.js`: la regla z.
- `banco/m3b/elegir.js`: decide el torneo.
- `banco/m3b/tolerancias.json`: cada rasgo, su regla y el origen de cada σ.
- `banco/m3b/examen/`:
  - `protocolos.js`, `medidas.js`, `rasgos.js`, `robustez.js`;
  - `reales.py`, `reales_ajuste.json` (abierto); el archivo de comprobación está sellado;
  - `juguetes.js` (el revisor: `node banco/m3b/examen/juguetes.js`; hoy da 31/31).

**Cadena de una corrida del torneo:**
1. `protocolos.js modelos/<x>` escribe los protocolos.
2. La cola corre `aislada.js`, `red.js` y `robustez.js`.
3. `rasgos.js modelos/<x>` junta los rasgos.
4. `juicio.js` juzga a cada candidato.
5. `elegir.js` decide entre todos.

---

## 1. Lo que cambia respecto al reparto por defecto de MISION §2.2–2.3 (y por qué)

| Cambio | Razón (dato) |
|---|---|
| **R8 (meseta de la 3C, en mV) pasa a AJUSTE**: es J2-meseta. | Es la misma magnitud que J2 (DATOS.md, nota J2/R8). Un dato no puede ser de ajuste y de comprobación a la vez. |
| **J1 = τ de una sola exponencial** de la carga registrada. No se usa R de Salman en valor absoluto ni τ2. | La escala de la corriente de Salman no se puede comprobar (`informes/3b/pruebas-baratas.md` §0). τ2 está mal determinada en 7/16 (DATOS.md, nota a). |
| **J3-S y J4 se recalculan con la definición de disparo del examen** (§2). Real: J3-S −12,2 mV (DE 4,9 entre 4 células), J4 +1,04 mV/disparo. | La regla antigua perdía disparos grandes (revisor, `informes/3b/revision-datos-f0.md` §1.2; M3B-04). |
| **Bloque S: de la F–I solo decide la PENDIENTE** (Hz por mV de empuje pasivo, por encima de la reobase, en la clase de disparo del modelo). La reobase, la fracción que dispara, la clase, el rebote, el umbral frente al voltaje previo y la F–I frente a R pasan a **solo informa**. | §3.3: contaminación. |
| **B se juzga con el escalón dibujado (5,98 s)**; el de 3 s de la leyenda solo informa. | La traza de la 3C que se cuenta es la dibujada: replicar el protocolo real (MISION §4.9). La leyenda de los 3 s es la de la Patchy (DATOS.md §7.3–7.4). |
| **Bloque N: decide la pendiente del rebote** frente a la duración (Nagel 2016, Fig. 7B, en mV y en Hz), **la adaptación y la semianchura** (Seki 2010, Tabla 1). Lo demás informa. | Son formas o magnitudes que no dependen del LJP ni de la escala de corriente. El umbral y la amplitud absolutos de Seki sí dependen (LJP no dicho). |

## 2. Definición de disparo (M3B-04)

La regla es `detectar()` de `banco/m3b/fase0/salman_leer.py`. Está copiada en JavaScript en `medidas.detectarSalman()`; el juguete 6 comprueba que da lo mismo en 8 barridos reales.

1. V suavizada con una media móvil de 3 muestras; dV/dt en mV/ms.
2. Candidato: máximo local de dV/dt ≥ 2 mV/ms. El ruido da 0,12–0,38 en su percentil 99.
3. Pico: máximo en los 3 ms siguientes. Pie: mínimo en los 4 ms anteriores. Exige pico − pie ≥ 2 mV y una caída ≥ 1 mV en 6 ms.
4. Estrecho: vuelve por debajo de la mitad de la altura en ≤ 4 ms.
5. Tras un disparo se salta hasta el mínimo de su poshiperpolarización (≤ 15 ms) + 2 ms.
6. Umbral: V en la última muestra con dV/dt ≤ 0,2·máximo, buscando hacia atrás hasta 4 ms.
7. No cuentan los que nacen en 0–10 ms tras el inicio o el fin del escalón, ni los que tienen el pico en los 3 ms antes del fin.
8. **Dos clases**, por la altura (pico − umbral):
   - **pequeños**, 2 ≤ altura < 10 mV;
   - **grandes**, ≥ 10 mV.

   La clase de una célula (o de un modelo) es la de la mayoría de sus disparos.

**Cómo se usa:**
- **En el modelo, para Salman:** la misma regla sobre su voltaje registrado, V + I·R_e (§4), remuestreado a 5 kHz.
- **En B, N y A:** cuentan los disparos que el modelo declara (contrato). En la 3C se contaron por su forma (> 10 mV sobre la base). Si un modelo declara disparos que no se ven en su voltaje, R6 (altura) lo enseña.

**Por qué una regla local y no la prominencia global:** la prominencia global se mide desde la base de antes del escalón, y con el filtro de anchura pierde los disparos bajos respecto a la meseta (revisor §1.2).

**Por qué dos clases:**
- el histograma de alturas es bimodal (hueco en 8–12 mV) y cada célula tiene una sola clase (`datos/3b/comprobacion/pruebas-baratas-cifras.md`, sellado);
- con un umbral de 20 mV desaparecen cinco células que sí tienen sucesos con forma de disparo.

## 3. Reparto ajuste / comprobación

### 3.1 Ajuste (con ellos se fijan los números; abierto, `banco/m3b/examen/reales_ajuste.json`)

| Código | Dato | σ_lectura | σ_entre_células | Corrida donde se mide en el modelo |
|---|---|---|---|---|
| J1-tau | τ de 1 exponencial de la carga, escalones negativos (Salman) | 0,1 en ln | DE de ln entre 16 células | S-salman |
| J2-V0 | −45,3 mV antes del escalón (3C) | 0,16 | 4 mV (§3.2) | B |
| J2-salto | salto en ±40 ms | 0,2 | 0,5·real | B |
| J2-meseta (= R8) | meseta 0,2–0,7 s | 0,16 | 4 mV | B |
| J3-3C | máximo sin disparo en la meseta | 0,8 | 4 mV | B |
| J3-S | umbral del primer disparo grande (escala del archivo) | 1 | DE entre 4 células | S-salman |
| J4 | subida del umbral por disparo (ABAF-N5) | IC/3,92 | 0,5·real | S-salman |
| J5 | curvas de los canales: valores de partida con margen, no rasgos | — | — | — |
| J6 | pico medio de S6E (solo una escala) | 1,4 Hz | 16 Hz (cota, n = 6) | A-red |

### 3.2 σ entre células cuando el dato es de una sola célula (MISION §2.1, obligatoria)

- **3C y J4: σ_entre = 0,5·|real|** en tiempos, recuentos y pendientes. Es mi juicio con datos:
  - la DE de ln τ entre las 16 de Salman es 0,55;
  - J3-S varía 4,9 mV sobre 12.
  
  Es ancho, y se dice: con R4 = 8, cumple un modelo con 0–17 disparos. **La 3C es n = 1 y no da para más.**
- **Voltajes absolutos de la 3C: σ_entre = 4 mV.** Es la cota baja de las DE de umbral entre LN (Seki 2010, Tabla 1: 3,8–8,4 mV, publicada). No se usa la de Salman (DE 16 mV de J1-Vpre), porque lleva saltos del cero del amplificador.
- **S6E (J6): 16 Hz,** cota del documentalista (célula más alta − media, n = 6). Como J6 solo fija una escala, su z sale ≈ 0 por construcción.

### 3.3 Comprobación (sellada hasta la Fase 3, `datos/3b/comprobacion/matematico/reales_comprobacion.json`)

**Bloque B (3C; corrida B-3c-5977, 20 semillas):**

| Rasgo | Tipo | Exige |
|---|---|---|
| R1 | sí/no ≥ 95 % | 0 disparos en los 2,02 s antes |
| R3 | número | latencia del 1.er disparo (sin disparo: = duración, censurada) |
| R4 | recuento | disparos durante el escalón |
| R5 | recuento | disparos en la 2.ª mitad (frena) |
| R7 | sí/no ≥ 50 % | último disparo en el último 25 % y ≥ 2 en la 2.ª mitad |
| R9 | pendiente | tasa durante − tasa antes, con t ≥ 2 |
| R6 | informa | altura del disparo |
| B3s | informa | lo mismo con 3 s |

**Bloque S (Salman; corrida S-salman), decisión sobre la contaminación (M3B-02 c y M3B-04):**
- **Fuera del sellado se ha leído:**
  - si hay rebote (`informes/3b/pruebas-baratas.md` de antes del arreglo; nota de pizarra del biólogo);
  - el signo y la fuerza de F–I frente a R;
  - el signo del umbral frente al voltaje previo;
  - cuántas células disparan y qué clase tiene cada una (DIARIO 00:37, DATOS.md, `ajuste/salman_ajuste.json`).
  
  El modelador C ya ha podido leerlo; borrar no lo arregla.
- **Además, J3-S y J4 (ajuste) EXIGEN saber qué células disparan y con qué corriente.** El umbral de un disparo solo existe donde hay disparo. Así que «qué células disparan» y «su reobase» son, por fuerza, información de ajuste, y no pueden decidir en comprobación. Es estructural, no un descuido que se pueda tapar.
- **Decisión:**
  - **S-pend decide:** pendiente de la F–I (Hz/mV de empuje) por encima de la reobase, frente a las células reales de la MISMA clase que el modelo.
    - **v2: ABAF-N5 queda FUERA del valor real** (grandes: n = 3, ABAF-N7, ABAF-N8 y 5HT-N2; pequeños: n = 3). Su F–I completa estuvo legible en `ajuste/salman_ajuste.json` (umbrales por barrido = disparos por barrido) hasta el commit 4ebdd8c, y el guion del modelador C cargó ese archivo (revisión del examen §2.2).
    - **Por qué quitarla y no pasar S-pend a «solo informa»:** las otras tres células de disparos grandes no tuvieron su F–I a la vista; solo su reobase (por J3-S) y totales de disparos. Una pendiente no se deduce de una reobase y un total sin saber cómo se repartían los disparos entre barridos.
    - **Riesgo residual declarado:** los totales permiten una cota tosca. Con n = 3, la DE entre células es poco precisa; se acepta y se dice.
    - Además, cada modelador declara en su plan si abrió `J4…detalle` o el historial de `datos/3b/ajuste/` y `DATOS.md` anterior a 4ebdd8c (la ampliación de M3B-03 la decide el director).
  - **Solo informan:** S-reobase, S-clase (fracción que dispara), S-rebote, S-umbral-previo y S-FI-R.
  - **Modelo que no dispara en S:** S-pend «no medible», z = 2,5 (SIN DECIDIR). No falla la puerta, porque hay células reales que no disparan (dato ya contaminado, ver arriba), pero no se le premia el silencio.
- **Empuje pasivo:**
  - el eje de la F–I es D = R_c·ΔI_c (mV): la R de la célula por la corriente que se le dio. Es igual con cualquier escala del DAC.
  - en el modelo, ΔI_modelo = D / R_modelo,Salman, donde R_modelo,Salman es su R registrada en las condiciones de Salman, con R_e incluida.
  - el protocolo da al modelo todos los empujes que recibió alguna célula real (112 escalones de 1 s, redondeados a 0,5 mV) y 3 negativos (−5, −10 y −20 mV).

**Bloque N:**

| Rasgo | Fuente | σ_entre | Corrida |
|---|---|---|---|
| N1-mV, N1-Hz | Nagel y Wilson 2016, Fig. 7B: pendiente del rebote (2 s tras soltar frente a 2 s antes) frente a log10(0,2, 2, 10 s) | DE entre las 8 LN | N-nagel: −20 mV de empuje (= −20 pA en una LN de 1 GΩ), sin sello |
| N2-adapt | Seki 2010, Tabla 1, 4 clases agrupadas | √(DE dentro² + DE entre clases²) | N-seki: desde −50 mV, escalones de 3 s de 2–30 mV de empuje cada 11 s |
| N2-semianchura | ídem | — | **informa** (v2, abajo) |
| N2-acomod | ídem | — | informa |

**v2 (revisión de los planes B y C): N2-semianchura pasa a «solo informa» PARA TODOS.**
- En un modelo cuyo disparo es una plantilla, o cuyo periodo refractario se elige, la semianchura mide esa elección y no la célula.
- Una regla que solo valiera para unas familias no sería el mismo examen para todos.

**Prohibido usar Seki 2010 o Nagel y Wilson 2016 para fijar ningún número de un modelo** (anchuras, tref, adaptación, rebote).
- Quien lo haga lo declara en `parametros.json → ajustado_con` («Seki2010» o «Nagel2016»).
- Entonces el bloque N no le cuenta como validación (`elegir.js` → pliegues) y lleva la marca «calibración, no validación» en N.
- El revisor busca «Seki» y «Nagel» en el campo «origen» de cada `parametros.json`.

Las LN de Nagel y de Seki no son la Full: se juzgan con la σ entre LN, y su etiqueta de preparación (in vivo GH298; cerebro aislado) va en el informe.

**Bloque A (red; corrida A-red, 20 semillas):**
- **Protocolo:**
  - 2 s de reposo y 1 s de olor 10⁻² (es el X4);
  - 8 s de pausa; después la serie creciente 10⁻⁶, 10⁻⁴ y 10⁻², de 1 s cada una con 8 s de pausa entre ellas;
  - ventana de Hanning de 150 ms.
- **Rasgos:**
  - A1: cada Full ≤ 1 disparo/s en el reposo, en ≥ 95 % de semillas;
  - A2r: cada Full con pico ≥ 20 Hz en el X4, en ≥ 90 % de semillas;
  - **A2g:** cada Full, pendiente del pico frente a log10(concentración), con t ≥ 2. Una ráfaga fija falla (juguete 4);
  - **A2gT (tamaño mínimo, v2, tras la revisión del examen §2.1):** cada Full, G = (Δpico(10⁻²) − Δpico(10⁻⁶)) / Δpico(10⁻²), con Δ = pico − tasa de reposo. Se juzga **unilateral** frente a la G del voltaje de las 6 Full de la Fig. 2D que tienen los tres puntos: z = max(0, (G_real − G_modelo)/σ), con σ entre células = DE de esas 6.
    - **Razón física:** cerca del umbral, la tasa de disparo es una función convexa del voltaje. Por eso su ganancia relativa entre la intensidad baja y la alta no puede ser menor que la del voltaje. Se exige solo el mínimo: una G mayor (por ejemplo, 0 Hz a 10⁻⁶) no penaliza.
    - **Sin este rasgo,** un modelo con poco ruido cumplía A2g con una subida de 0,2 Hz/década sobre 60 Hz, una ráfaga casi fija (juguete 10 del revisor). Ahora falla por tamaño: G ≈ 0,01, z ≈ 4.
  - **A3n** (aislada, 20 semillas): ≥ 1 disparo en los últimos 4 s y ≤ 10 Hz, en ≥ 50 % de semillas;
  - A2cel y la 2D en mV: informan.
- **Intensidades de A2-grad:**
  - olor_extra(10⁻²) = el que fija J6 en cada modelo;
  - 10⁻⁴ y 10⁻⁶ = ×0,419 y ×0,188. Es la media de 24 receptores ante la 2-heptanona, con las inhibiciones (Hallem y Carlson 2006, Tabla S2; biólogo, `banco/m3b/examen/A2grad_tasas.json`; ⚪ de origen 🟢).
  - **Decido:** la variante principal decide. La variante sin Or85b/VM5d (×0,334 y ×0,106) se corre **solo para el ganador**, como prueba de sensibilidad que informa. Razón: el olor de la red es un extra uniforme, y la media con signo es la carga neta (criterio del biólogo). Como las dos variantes son crecientes, A2g no debería cambiar de signo; si cambia, se dice.
- **Por qué la serie va DESPUÉS del X4, y no mezclada:** A1 y A2r tienen que ser el X4 fiel, sin olor previo. La serie creciente, con pausas de 8 s, deja un posible arrastre de un estímulo al siguiente. Eso favorecería una pendiente positiva solo si la respuesta crece con la repetición, algo que no tiene base. El arrastre se mira con el 10⁻² repetido: el del X4 frente al último de la serie informa como «recuperación».

**Bloque R (robustez; robustez.js, 3 semillas, 121–123):**
- **Variantes:** los **dos parámetros más sensibles** que declara cada modelador (`registro.json → sensibles`, tras su análisis de sensibilidad con datos de ajuste, MISION §2.6), cada uno ×1,1 y ×0,9; y la entrada de olor ×1,15 y ×0,85.
- **En cada variante:**
  - A1 en las 4 Full y en todas las semillas;
  - A2r en ≥ 66 % de (Full × semilla);
  - A2g con pendiente media > 0 en cada Full.
- **Interruptor:** e = ln((y₊+1)/(y₋+1)) / ln(f₊/f₋), con y = disparos medios en el X4. |e| > 5 FALLA: de 2 a 40 disparos con ±10 % da e = 13 (juguete 8).
- **Regla fija para elegir los «sensibles»** (v2.1, 04/12, para todos; la ejecuta el técnico con su guion, sin ruido, solo con rasgos de AJUSTE):
  1. Candidatos: los números escalares y positivos de `parametros.json → valores`, salvo los numéricos o de protocolo (dtSub_ms, zona, zona_banda_um, rm_cerca_hasta_um, zona_tronco_desde_um, ruido_*).
  2. Cada uno a ×1,1 y ×0,9, con los mandos del registro fijos (sin recalibrar). Se miden J2-V0, J2-salto y J2-meseta (registro de la 3C) y J1-tau y J3-S (registro de Salman).
  3. S = máximo sobre esos rasgos de |Δz| / 0,2, con Δz = z(×1,1) − z(×0,9). Un rasgo sin valor en una de las dos perturbaciones da S = ∞.
  4. Sensibles: los 2 de mayor S; si empatan, el orden alfabético.
  5. Un control sin parámetros propios (`valores` vacío, como ln-generica) lleva `sensibles: []`, y R corre solo la entrada ±15 %.
- **Semillas de R:** en la Fase 1, 1 por variante (solo marca el listón; tope de 60). En la Fase 3, 3 semillas (121–123).
- **Si los parámetros declarados no son de verdad los más sensibles:** el revisor lo ataca con el análisis de sensibilidad del modelador. Si el revisor encuentra otro parámetro más sensible, se añade.

## 4. Las condiciones de cada registro (`modelos/<x>/registro.json`; cuentan como números ajustados)

Estructura jerárquica (`informes/3b/pliegues.md` §6): **una membrana común** (la del modelo) y **condiciones propias de cada registro**, calibradas por el modelador **solo con datos de ajuste**.

- **"3C":**
  - `gSello_nS` y `ESello_mV`: la conductancia propia, el sello;
  - `Ibias_pA`: lleva al modelo a −45,3 mV (J2-V0);
  - `I_escalon_pA`: **la corriente desconocida de la 3C, libre (> 0) y calibrada solo para dar J2-meseta.**
    - **v2:** se quita la cota 50–125 pA. Es de la Patchy, no de la Full (MISION §10, 00:36).
    - Con el árbol real de FlyWire, el cálculo pasivo da ≥ 160 pA para los ≈ 21 mV del escalón con la τ de la 3C (revisión del examen §2.3). La cota habría sido una restricción oculta sobre la membrana sin dato de la Full.
    - Su valor frente a 50–125 pA **solo informa**, en el informe. Cuenta como número de registro (M3B-05).
  - `ruido`: el sináptico in vivo, calibrado para que la DE antes del escalón sea 1,09 mV (J2).
  - **No se elige la corriente mirando los disparos.**
  - **Calibración del registro con un guion fijo del banco** (condición del revisor para M3B-05; lo escribe el técnico):
    - igual para todos, con objetivo solo de ajuste (J2-V0, J2-meseta, DE de 1,09 mV antes del escalón; en Salman, J1-Vpre, J1-tau y J3-S);
    - con regla para la degeneración: en la 3C, la **gSello mínima** compatible con J2; en Salman, la **R_e mínima** compatible con J1;
    - con márgenes declarados: gSello 0–2 nS (orden del sello de 10 GΩ medido en PN, Gouwens y Wilson 2009) y R_e 0–30 MΩ;
    - ejecutado y apuntado en el manifiesto **antes** de cualquier corrida de B.
    
    Si un modelador calibra el registro a mano, esos mandos cuentan como números libres de su modelo.
  - **El guion es `banco/m3b/examen/calibrar_registro.js` (técnico).** Lo acordado con él el 04/12:
    - todas sus corridas son de bloque «ajuste»; la 3C, con solo 0,7 s de escalón y sin guardar trazas ni disparos del escalón; Salman, solo con escalones negativos, y los positivos hasta el primer disparo grande (J3-S);
    - ESello = 0;
    - ruido como conductancias OU con mediaE = mediaI = 3·s, sigmaE = sigmaI = s, τ = 3 ms, Ee = 8,9 mV y Ei = −71 mV; un solo mando, s, calibrado a la DE objetivo;
    - LJP: el de menor |z| en J3-S; −13 si el modelo no da disparos grandes;
    - R_e: la mínima con |z(J1-tau)| ≤ 2, y se apunta el |z| con R_e = 0.
- **"Salman":**
  - `gSello_nS` y `ESello_mV`: la fuga propia;
  - `LJP_mV`: **0 o −13**, elegido con J3-S (ajuste);
  - `Ibias_pA`: lleva al modelo a −49,5 + LJP mV, el J1-Vpre mediano en la escala del archivo;
  - `R_MOhm`: su R registrada en esas condiciones, con R_e;
  - **`Re_MOhm`: resistencia del electrodo sin compensar, entre 0 y 30 MΩ.**
- **"libre"** (sin registro): `R_MOhm`, `Ibias_seki_pA` (a −50 mV), `Ibias_A3n_pA` (+14,5 mV sobre el reposo) y `ruido_A3n` (DE 1,37 mV, la de la meseta J2).
- **"red":** `olor_Hz` (J6).
- **"sensibles":** 1–2 rutas de `parametros.json`.

**Electrodo (aviso de un modelador, 04/12):** en 8 de 16 células de Salman la carga rápida mide 18–27 MΩ, casi constante. Puede ser el electrodo sin compensar.
- **Decido:** entra como R_e del registro de Salman. El voltaje que se compara es V + I·R_e (`medidas.vRegistro`) en todo Salman: J1, J3-S, J4 y S.
- Así, J1-tau y la parte de R que son del electrodo no se cargan a la membrana. Y el umbral de Salman, medido con corriente inyectada, lleva su I·R_e igual que el real.
- Cuenta como un número del registro.

**Cómo cuentan (MISION §2.6), mi recuento:**
- 3C: gSello, Ibias e I_escalon, calibrados (3; el ruido son 2 más). ESello se fija a 0 mV salvo razón escrita.
- Salman: gSello, LJP (elección discreta), Ibias, R_e (4).
- libre: Ibias_seki, Ibias_A3n y el ruido_A3n. Son condiciones de protocolo calibradas a un objetivo fijo, no a un dato de comprobación: **no cuentan** como números libres del modelo, pero se declaran.
- red: olor_Hz (1, J6).
- **Las Ibias no cuentan:** solo llevan al modelo al voltaje de partida del registro (estado del sistema, METODO §5).
- **Total de registro que cuenta:** gSello_3C, I_escalon, ruido_3C (2), gSello_S, LJP, R_e y olor_Hz = 8. **Esto rompería el tope de 8 de cualquier modelo.**
- **Decido:** los números de REGISTRO se cuentan **aparte** de los del modelo. El tope de MISION §2.6 (≤ 5, máximo 8) es para la neurona. AIC/BIC usan k = neurona + registro.
- Razón: son iguales en número para todos los candidatos (mismo `registro.json`). No cambian el orden por AIC, pero sí el listón absoluto de BIC.
- Esto va como corrección en MISION §10. **Lo decide el director; yo lo propongo.**

**v2, tercera ronda del revisor (`informes/3b/revision-examen.md`):**
- **La DE del ruido se mide como en el dato:** sin las muestras a ±60 ms de cada disparo (`medidas.deSinDisparos`), en la calibración (`calibrar_registro.js`) y en la fidelidad (B y A3n).
- **J2-V0 y J2-salto** se miden sobre la traza con los disparos enmascarados y el hueco interpolado en línea recta (`medidas.enmascarar`), como en la figura. Nunca salen NaN, y no delatan un disparo al arrancar el escalón (R3).
- **Si el ruido no converge,** se toma la s más cercana y `registro.json` lleva `no_calibrado: ['3C' | 'A3n']`, o `3C.calibrado: false` / `libre.ruido_A3n_calibrado: false`. Lo que depende de ese ruido (todo B si es la 3C; A3n) queda **SIN DECIDIR (z = 2,5)**, sin fallar la puerta, igual que S-pend cuando no es medible (juguete 12).
- **Cuarta ronda del revisor (la apoya el director): «no calibrado» nunca mejora un veredicto.**
  - Si el rasgo se puede medir: z = max(|z medido|, 2,5), y un FALLA sigue siendo FALLA. Si no se puede medir: z = 2,5.
  - «No calibrado» solo se marca cuando el objetivo es inalcanzable por abajo: el modelo varía menos de lo pedido incluso con el ruido máximo.
  - Si con s = 0 ya varía de más, o si dispara solo, se calibra con ruido 0, se corre B y se juzga normalmente.
  - Si Ibias no converge porque dispara sin parar, se toma el Ibias más cercano y se juzga.
  - Estas dos últimas reglas son del guion del técnico. Lo prueba el juguete 13: si dispara en reposo, FALLA R1.
- **Si Salman no se puede calibrar** (`Salman.calibrado: false`: ningún punto con una R física de 10 MΩ a 100 GΩ o con una J1-tau compatible), no se genera el protocolo S. Todo el bloque S, y J1-tau, J3-S y J4, quedan SIN DECIDIR (z = 2,5) (juguete 12). J3-S fuera de −150…100 mV cuenta como sin valor.
- **En `_calibracion` y en los registros de las corridas de calibración no queda nada que dependa de disparos:** ni motivos, ni DE con disparos, ni recuentos. Solo «no calibrable» o «no calibrado», genérico.

## 5. Fidelidad de cada corrida (replicar el estado, METODO §5)

`rasgos.js` avisa, y el revisor decide si la corrida vale, cuando:
- **B:** el voltaje medio de los 2 s antes del escalón se aleja más de ±1 mV de −45,3, o la DE sale fuera de 0,5–2 × 1,09 mV;
- **A3n:** la DE de la meseta sale fuera de 0,5–2 × 1,37 mV.

## 6. Cómo decide `elegir.js` (MISION §2.5)

1. **Comparable:** una máquina y mismas opciones (`huellas.exigirComparables`), las mismas semillas para todos (si no, se niega: juguete 7). Fuera de 121–140 avisa de que no es el torneo.
2. **Puerta absoluta** por bloque: ninguna exigencia que decide con FALLA, incluida la variabilidad. Si ningún candidato pasa todos los bloques: «NINGUNO PASA» con la frase acotada, antes de ordenar.
3. **Σz² por bloque**, con las z de la regla (las z equivalentes de sí/no, pendientes y elasticidad están en `tolerancias.json` → `regla_z`; tope 6 por rasgo).
4. **Comparación emparejada:** 2000 remuestreos de las semillas comunes, las mismas para todos en cada remuestreo; IC 95 % de cada diferencia, todos contra todos, controles incluidos.
5. **Cada par se decide por bloques** en el orden B → S → A → R → N: el primer IC que excluye 0 decide. Sin decisión: AIC del ajuste (|Δ| > 2), y luego menos números libres; si no, empate.
6. **Gana** el candidato que no pierde contra ningún otro; si hay varios o hay ciclos, el de más victorias menos derrotas, y luego AIC. Avisa si un control gana a todos.
7. **Pliegues:**
   - «validación» si el candidato pasa la puerta en un bloque cuya fuente no usó para ajustar: B ↔ J2/J3-3C; S ↔ J1/J3-S/J4; A ↔ J6; N ↔ Seki2010/Nagel2016 (prohibidos para ajustar; quien los use no valida con N).
   - si no, **«calibración, no validación»** (juguete 5).
   - A cuenta como de J6, porque todos calibran la escala del olor con S6E: pasar A2r no valida nada.

## 7. Presupuesto de la Fase 3 (corridas×semilla; lo decide el director)

| Por candidato | B (5,98 s) | B (3 s, informa) | S | N | A-red | A3n | R (6 variantes × 3) | Total |
|---|---|---|---|---|---|---|---|---|
| Mínimo propuesto | 20 | 0 | 1 | 2 | 20 | 5 | 18 | **66** |

S y N no llevan ruido y son deterministas: 1 semilla cada protocolo. Con 3 candidatos y 2 controles salen ≈ 330. El director subió el tope de la Fase 3 a 330 (M3B-05, MISION §10).

## 8. Qué se congela con `examen-3b`

- **El código:** `banco/m3b/juicio.js`, `banco/m3b/elegir.js`, `banco/m3b/tolerancias.json` y todo `banco/m3b/examen/**`, con `A2grad_tasas.json` y `reales_ajuste.json`.
- **Los datos de comprobación**, para que no cambien después: `datos/3b/comprobacion/matematico/reales_comprobacion.json`, `salman_barridos.json`, `juguete_barridos.json`, y los de fase0 de los que salen (`banco/m3b/fase0/salman_leer.py`, `salida/pasivo_salman.json`).
- **Orden:** `node banco/m3b/congelar.js examen banco/m3b/juicio.js banco/m3b/elegir.js banco/m3b/tolerancias.json $(git ls-files banco/m3b/examen) datos/3b/comprobacion/matematico/reales_comprobacion.json datos/3b/comprobacion/matematico/salman_barridos.json datos/3b/comprobacion/matematico/juguete_barridos.json banco/m3b/fase0/salman_leer.py banco/m3b/fase0/salida/pasivo_salman.json`, y después commit + `git tag examen-3b`.

## 8 bis. Correcciones tras congelar (cada una con su descongelado escrito)

- **04/12, v2.1:** `sensibles: []` para un control sin parámetros, y regla fija de los «sensibles» (§3.3, R).
- **04/12, v2.2 (FALLO del técnico en la F1):** en `protocolos.js` y `robustez.js`, `…olor_extra_relativo_a_1e-2` se leía en JavaScript como una resta, daba NaN, y la red corría SIN olor.
  - Arreglado con `['olor_extra_relativo_a_1e-2']`.
  - Ahora `redTramos` se para si un olor no es numérico.
  - Nuevo juguete 14: genera A-red y R con el registro real de full-v3 y exige los 3 olores numéricos y distintos. No hay otras claves con «-» leídas con punto en `banco/m3b/examen`, `juicio.js` ni `elegir.js` (revisado con grep). Lo autoriza M3B-09.
  - **Las corridas A-red y R de la F1 hechas antes no valen y se repiten;** las B, S, N y A3n sí valen.
  - Ninguna regla de juicio cambia.

- **04/12, v3 (M3B-11, listón de la F1; `informes/3b/liston-f1.md` e `informes/3b/revision-f1.md`):**
  1. `redTramos` empieza con **2 s de «asentar» que no se miden**, antes del reposo de A1 (A-red y R). El arranque de la red daba una ráfaga de menos de 0,5 s que A1 contaba como reposo. Los 2 s son el mismo margen para todos, cuatro veces el transitorio visto. Juguete 15.
  2. En `elegir.js`, un bloque **determinista** (IC de anchura 0: S y N de una sola corrida, R resumido) solo decide un par si |ΔΣz²| ≥ 4, es decir, un rasgo a 2σ de diferencia; si no, empate y se pasa al bloque siguiente. Juguete 16.
  3. `elegir.js --liston`: con solo controles se niega salvo con `--liston`, que los compara como candidatos (Fase 1). Juguete 17.
  4. **Ruido en un salto** (`calibrar_registro.elegirS`, técnico): si la DE objetivo cae dentro de un salto de DE(s), se toma el **primer s que la alcanza** (el lado de arriba; una DE NaN porque dispara sin parar cuenta como «alcanza»), calibrado, y A3n juzga lo que pase. «No calibrado» solo si es inalcanzable por abajo (4.ª ronda). Vale para la 3C y para A3n. Juguete 18.
  5. **La fidelidad de A3n mira también el V medio**, enmascarado, frente al objetivo `libre._calibracion.A3n.objetivo_mV` (reposo + 14,5 mV): avisa si se aleja más de ±1 mV, como B con −45,3 mV. La LN genérica quedó despolarizada sin aviso. Juguete 19.

- **04/12, v4 (M3B-12; 2.ª ronda del revisor en `informes/3b/revision-f1.md`): A3n fiel.**
  1. **Ruido calibrado en la ventana que mide el examen:** A3n completo y [2000, 11000] ms, que es la ventana de `medirA3n` (1 s tras empezar la meseta hasta el final); en la 3C, los 2 s antes del escalón. Se usa la **media de 3 semillas** (9201–9203) y `elegirS` elige sobre esa media (técnico, `calibrar_registro.js`). Juguete 23.
  2. **Máscara de ráfagas enteras** (`medidas.mascaraRafagas`): disparos con ISI < 300 ms forman un grupo; se tapa desde 60 ms antes del grupo hasta que V vuelve a ±max(DE previa, 0,5 mV) de la mediana previa (tope 2 s). Es la misma en la calibración y en la fidelidad (`deSinDisparos`, `vMediaSinDisparos`). Las colas de las ráfagas no cuentan como ruido. Juguete 20.
  3. **V medio no medible** (todo tapado) → la corrida de A3n es **NO fiel**. Si la secante de Ibias no da nada, se reintenta desde el Ibias pasivo (14,5 mV / R libre). Juguete 21.
  4. **A3n no fiel** (V fuera de ±1 mV, V no medible, o DE fuera de 0,5–2 × 1,37) → SIN DECIDIR, z = max(|z|, 2,5); nunca mejor. Juguete 22.

- **04/12, v5 (M3B-13): Salman de identidad no verificada y DE del ruido como en el dato.**
  1. **Opción (c)** (`informes/3b/propuesta-salman-gal4.md`, `informes/3b/revision-salman-gal4.md`). Con `banco/m3b/examen/identidad.json` en «no_verificada»:
     - S **sale de la puerta** y el orden es B → A → R → S → N (juguete 25);
     - J1-tau, J3-S y J4 llevan la marca «tipo no verificado» (`reales_ajuste.json`);
     - `elegir.js` informa el AIC **con y sin** ellos y avisa si el orden cambia (juguete 26);
     - el pliegue con Salman es «otra población».
  2. **Regla de vuelta, escrita antes de mirar** (añadido a M3B-13: los canales IN 4/IN 5 de Salman están planos, sin marca de olor, así que la comprobación (b) es «no se puede decir» y **decide solo la (a)**): si la comprobación (a) de §3.4 (DL4/VL1 en FlyWire) sale «compatible», `identidad.json` pasa a «compatible», y S vuelve a la puerta y al orden B → S → A → R → N. Si alguna sale «incompatible», se queda la (c), y toda conclusión que use Salman lleva «suponiendo que VT043679 y R78F09 marcan el mismo tipo». Con «no se puede decir», se queda la (c).
  3. **Piezas que dependen de J4:** una pieza (freno, KA, bomba…) que se añade solo porque la pide J4 cuenta como **elección discreta**. Se declara en `parametros.json → depende_de_J4`, y `elegir.js` la enseña (juguete 27). En la Fase 3 ese candidato se informa **también sin esa pieza** (o con ella a 0), como sensibilidad.
  4. **DE del ruido, definida como en el dato** (documentalista, `leer_3C.ruido`, `datos/3b/guiones/ruido_3C_variantes.py`): mediana de las DE de trozos de 0,5 s, cada una respecto a la media de su trozo.
     - Así se quita la deriva lenta, que no es ruido. Aplicada a la misma traza, la DE de la ventana entera daba 1,27 / 1,79.
     - **Los objetivos 1,09 (antes del escalón, 3C) y 1,37 (meseta, A3n) se mantienen**, porque esa es su definición. El modelo se mide igual: `medidas.deSinDisparos` usa los mismos trozos, con la máscara de ráfagas (juguete 24).
     - El efecto de la máscara sobre el dato es despreciable: igual antes del escalón y −2 % en la meseta.

- **04/12, v6 (M3B-22; 3.ª ronda del revisor en `informes/3b/revision-f1.md`): A3n = «sueltos e irregulares».**
  - Además de ≥ 1 disparo en los últimos 4 s y ≤ 10 Hz, A3n exige:
    - (a) **sucesos sueltos:** ≤ 3 disparos por suceso, donde un suceso son disparos separados menos de 50 ms;
    - (b) **irregularidad:** CV de los intervalos entre sucesos ≥ 0,5. Un proceso de Poisson da 1 y un reloj ≈ 0; el 0,5 es un margen ancho entre los dos. Con menos de 4 sucesos el CV no se puede estimar y no se exige.
  - Los umbrales salen de la teoría, sin mirar disparos de la 3C ni de candidatos.
  - Juguete 28: un reloj (CV 0,09) y unos dobletes rítmicos fallan; un proceso de Poisson cumple; las ráfagas de 5 disparos fallan.
  - Agrupado aquí: el resultado de la comprobación de identidad (a) es «no se puede decir» (el control DC3 no pasa), apuntado en `identidad.json`. Salman sigue en (c).

- **04/12, v7 (M3B-30; `informes/3b/revision-candidato-A.md`, 2.ª ronda): «s = 0 va siempre con el Ibias SIN ruido».**
  - En cada ronda de la calibración del ruido (3C y A3n), la DE con s = 0 se mide con el Ibias calibrado **sin** ruido, nunca con el de la ronda anterior con ruido.
  - Si al final queda s = 0, el registro se queda con el Ibias (y la I_escalon) sin ruido.
  - Así Ibias y s siempre son coherentes. Antes, el Ibias con ruido sin el ruido llevaba a la célula a otro estado y salía «varía de más» de forma artificial: la 3C de A2 se quedó sin ruido.
  - Función `calibrar_registro.ibiasDeRonda` (técnico). Juguete 29.

- **04/12, v8 (`informes/3b/revision-candidato-A.md`, 3.ª ronda): cada s con su propio Ibias.**
  - En la calibración del ruido (3C y A3n), **la DE de cada s probado se mide con el Ibias recalibrado con ese mismo ruido** (`deConIbiasPropio`), no con el de una ronda anterior. Así la curva DE(s) es de estados coherentes y deja de haber rondas.
  - **s = 0 solo si DE(0) ≥ objetivo − 0,02,** con el Ibias sin ruido. Nunca por una bisección que caiga a 0.
  - **Coste acotado:** la secante del Ibias arranca desde el del s anterior; como mucho 6 pasos por s y 12 s por búsqueda.
  - Función pura `calibrar_registro.buscarS` (técnico). Juguete 30: una DE(s) no monótona, con objetivo 1,09, no da s = 0; DE(0) ≥ objetivo sí da 0.

- **04/12, v9 (M3B-35, decisión de Alberto: A2 fuera de concurso; revisor, formato):**
  - **Fuera de concurso.** Un archivo de rasgos con `fuera_de_concurso: true` y `rotulo` (lo pone `rasgos.js` con `FUERA_DE_CONCURSO=1 ROTULO='…'`, sin tocar el modelo) se juzga igual: entra en la puerta, los pares, los pliegues y el informe. Pero **no gana, no desempata y no tiene AIC/BIC**. Si gana a todos los candidatos, `elegir.js` lo dice como aviso, igual que con un control. Juguete 31.
  - **Formato.** `elegir.js` se niega si `ajustado_con` no es una lista de códigos del examen (J1-tau, J2-V0, J2-salto, J2-meseta, J3-3C, J3-S, J4, J6, Seki2010, Nagel2016) o si `depende_de_J4` no es una lista. Juguete 31.
  - **Cómo se corre `elegir.js` en la Fase 3: dos veces, con los mismos archivos de rasgos de los demás.**
    1. **OFICIAL, sin A2:** `node banco/m3b/elegir.js rasgos_full-B-sinJ4.json rasgos_full-C.json rasgos_full-v3.json rasgos_ln-generica.json`. Escribe `eleccion_<fecha>.json`, que es la que vale.
    2. **ANEXO, con A2:** `FUERA_DE_CONCURSO=1 ROTULO='6 números ajustados + 4–5 que dependen de valores sin dato; recuento ≈ 10–11, medido en full-A y no en A2' node banco/m3b/examen/rasgos.js modelos/full-A2 …`, y después `elegir.js` con los cuatro de arriba más el de A2. El resultado se guarda aparte (`eleccion_anexo_A2_<fecha>.json`) y solo informa. Las semillas son las mismas y es la misma máquina.
  - Con el anexo, el ganador no puede cambiar (A2 no gana ni desempata). Sí puede cambiar algún par, porque A2 aparece en todos contra todos. Eso se informa.

### 3.4 Criterios de identidad de las células de Salman (escritos ANTES de mirar; M3B-13)

Los aplican el documentalista y el biólogo. Las cifras van a `datos/3b/comprobacion/identidad/`, y al equipo solo sale «compatible / incompatible / no se puede decir».

**(a) Morfología en FlyWire, las 4 Full de la copia de la red.**
- Para cada glomérulo G ∈ {DL4, VL1}: f_G = sinapsis de entrada de esa Full en G / sus sinapsis de entrada en el lóbulo antenal.
- f_G < 0,5 % = no inerva; f_G ≥ 1 % = inerva; entre las dos, dudoso.
- **Razón:** una LN «Full» reparte su entrada entre ≈ 50 glomérulos, ≈ 2 % cada uno; el 0,5 % es un cuarto de ese reparto.
- Se compara con lo que dicen las descripciones publicadas de las dos líneas (el biólogo lo cita antes de contar).
- **COMPATIBLE** si ≥ 3 de las 4 Full coinciden en los dos glomérulos. **INCOMPATIBLE** si ≥ 3 de las 4 contradicen en al menos uno. Si no, no se puede decir.
- **Decisión del 04/12, antes de aplicar el umbral** (el documentalista avisa de que FlyWire no anota el glomérulo de cada sinapsis, solo AL_R/AL_L):
  - vale el **sustituto f_G'** = entrada de la Full desde los ORN y PN uniglomerulares de G / su entrada desde todos los ORN y PN uniglomerulares (conectoma de la fusión; `datos/3b/comprobacion/identidad/fG_sustituto.json`).
  - Los umbrales son los mismos (0,5 % / 1 %), con la misma razón: ≈ 50 glomérulos, ≈ 2 % cada uno.
  - **Lo que se compara** (cita del biólogo, commit 817ed6f):
    - VL1 lo excluyen las dos descripciones (Barth-Maron 2023 y Salman 2026);
    - DL4 solo lo excluye Salman 2026 («lack branching within two identified glomeruli, VL1 and DL4»).
  - **COMPATIBLE** si ≥ 3 de las 4 Full de FlyWire NO inervan ni VL1 ni DL4. **INCOMPATIBLE** si ≥ 3 de las 4 inervan DL4 o VL1. Si no, no se puede decir.
  - **Por qué vale f_G' (respuesta al biólogo).** Los axones de los ORN de G solo terminan en G, y las dendritas de los PN uniglomerulares de G están en G. Por eso una sinapsis de esas neuronas con la Full dentro del lóbulo antenal está, por construcción, dentro de G: es una sinapsis de la propia Full en G (por el lado de entrada; quedan fuera las de LN a LN).
  - **Control positivo, fijado antes de mirar:** DC3, que la Full inerva (Barth-Maron 2023, Fig. 3D–G). Si menos de 3 de las 4 Full dan f_DC3' ≥ 1 %, el sustituto no mide lo que debe y el resultado es «no se puede decir».

**(b) Olor en IN 4 / IN 5 de Salman.** *(Resultado: los canales están planos, sin marca de olor → «no se puede decir». No decide.)*
- Primero solo metadatos. Si no hay olor, la comprobación se cae.
- Solo la concentración más alta; nada entre concentraciones, porque eso sería A2-grad.
- **Por célula:**
  - base = tasa en los 2 s previos;
  - pico = máximo de la tasa (Hanning de 150 ms) durante el olor + 200 ms;
  - final = tasa en los últimos 0,5 s del olor;
  - responde si pico − base ≥ 10 Hz;
  - transitoria si (final − base)/(pico − base) ≤ 0,2. El 0,2 queda entre S6F de las Full (≈ 0–0,05) y las LN al azar (hasta ≈ 0,7).
- **Resultado:**
  - menos de 3 células que responden → no se puede decir;
  - transitorias ≥ ⌈0,75·n⌉ → COMPATIBLE;
  - transitorias < n/2 → INCOMPATIBLE;
  - si no, no se puede decir.
- Disparos con la regla del examen.

## 9. Lo que el examen NO puede hacer (dicho ahora)

- **Separar bien a dos candidatos solo con B:** la 3C es una célula, con σ_entre al 50 %.
- **Juzgar la reobase ni la fracción de células que disparan:** están contaminadas (§3.3).
- **Penalizar a un modelo que no dispara en Salman:** se queda en «sin decidir» (z = 2,5), porque hay células reales que no disparan; lo castigan B y A.
- **Quitar el arrastre de la serie de A2:** la serie va después del X4. Una célula que se adapta va contra A2g; lo enseña el informe de «recuperación».
- **Comprobar la Fase 1 sin corridas:** hasta que corran los controles (v3 y LN genérica), las medidas sobre modelos de verdad solo están probadas con trazas sintéticas (juguete 9) y la detección con trazas reales (juguete 6). **La Fase 1 es la prueba de que el examen distingue** (MISION §3): si no lo hace, se revisa antes de seguir.
