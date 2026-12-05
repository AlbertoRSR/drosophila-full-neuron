# Plan de la familia A: la Full biofísica, rehecha desde la biología (Fase 0.7) — v2

*Modelador A, 04/12/2026. v2 tras el BLOQUEO del revisor (`informes/3b/revision-plan-A.md`), el veto del biólogo (M3B-06, `informes/3b/firma-biologo-A.md`) y el examen v2 (`examen/EXAMEN.md`, `banco/m3b/examen/REPARTO.md`). Agente nuevo, sin nada de misiones anteriores. No he leído `modelos/full-v3/`, `entrega/full-v3/`, `plan-B.md`, `plan-C.md`, `datos/3b/comprobacion/` ni el historial de git de las rutas selladas. 0 corridas×semilla de la cola; dos cuentas ligeras en servercasa con `nice` (§3).*

**Siglas.** SIZ = zona donde nace el disparo. R = resistencia de entrada. τ = constante de tiempo. Rm, Cm, Ri = resistencia de la membrana (kΩ·cm²), capacidad de la membrana (µF/cm²) y resistividad del citoplasma (Ω·cm). R_e = resistencia del electrodo sin compensar. LJP = potencial de unión líquida. HH = Hodgkin-Huxley. Na, K, Ca = sodio, potasio, calcio; K(Ca) = potasio activado por calcio; KA = potasio transitorio tipo A; Kdr = potasio retardado. BIC = criterio de información bayesiano. Marcas: 🟢 medido · 🟡 de figura · ⚪ supuesto o calibrado; «⚪ de origen 🟢» = medido en otra preparación.

## 0. Limpieza (declaraciones)

**Cifras S que he visto por accidente** (en `DIARIO.md`, la versión anterior de `datos/3b/DATOS.md` y `informes/3b/pruebas-baratas.md`): «4 de 16 disparan»; los umbrales J3-S de la regla antigua (5HT-N2 −9,1; ABAF-N5 −20,1; ABAF-N7 −9,0; ABAF-N8 −3,8 mV; y el «−3,8 → −9,9» del revisor); los recuentos de disparos grandes de las dos lecturas (ABAF-N5 271/272, 5HT-N2 75/79, ABAF-N8 18/33); qué células tienen disparos pequeños y cuáles grandes; y los veredictos cualitativos de 0.3 (F–I crece con R; sin rebote con 0,5 s; pendiente del umbral positiva en la mayoría). **No uso ninguno para elegir nada.** (Los J3-S nuevos, −12,17 mV y por célula, son de ajuste: `reales_ajuste.json`.)

**Detalle de J4 y `datos/3b/ajuste/` antes de 4ebdd8c (REPARTO §3.3):** abrí `datos/3b/ajuste/salman_ajuste.json` con Python hacia las 02:58–03:00, **antes** del commit 4ebdd8c (03:01). Imprimí solo: los nombres de las claves de primer nivel (entre ellas `J4_subida_umbral_por_disparo`), los nombres de las claves de cada célula (entre ellas `J3_detalle` y `n_disparos_total_estandar`) y, para las 16 células, solo R_neg, τ1, τ2, peso de τ1 y Vpre (J1). **No imprimí ni leí los valores** de `J4_subida_umbral_por_disparo`, `J3_detalle`, `n_disparos_total_estandar` ni ninguna F–I. No he leído el historial de git de `datos/3b/ajuste/` ni de `DATOS.md`.

---

## 1. Hipótesis que encarna la familia A

**HA (una frase):** la Full es una sola membrana sana —la misma en la 3C, en Salman y en la red— con canales de mosca en sitios concretos de su árbol real; lo que difiere entre registros es **el registro** (su conductancia propia, su sostén, su electrodo y su LJP: `registro.json`, común a todas las familias), no la célula.

- **HA1 (pasivo):** una membrana uniforme (Rm, Cm, Ri) sobre el árbol de FlyWire, con las condiciones de registro del examen, da a la vez la forma de la carga de Salman (J1-tau) y la de la 3C (J2-salto/J2-meseta).
- **HA2 (sitio del disparo):** con las condiciones de la 3C, la célula tiene un reposo estable a −45,3 mV, y su umbral visto desde el soma es compatible con J3-S (Salman) y no queda por debajo de la cota J3-3C.
- **HA3 (graduación y freno):** el freno por disparo (J4) sale de piezas lentas con dato en la mosca (primero la inactivación lenta del Na; después la bomba Na/K; después Ca + K(Ca)), no de un umbral puesto a mano.

Pone a prueba H1 (núcleo), H2 (variantes de SIZ), H4 (P6–P8) y H5 (estabilidad a −45,3 mV). H3 sale, si sale, como consecuencia.

---

## 2. Las piezas (firma del biólogo: `informes/3b/firma-biologo-A.md`)

| # | Pieza | Qué es en la célula | Dato, margen y certeza | Números | Firma |
|---|---|---|---|---|---|
| P1 | Geometría | Árbol real de cada Full: esqueleto de FlyWire (`descargas/geometria/`, nm), área escalada a la malla (≈ 58 000–61 000 µm²) | 🟢 conectoma; radios ⚪ (≈ 2 000 nodos/célula con radio 0) | fijados; sensibilidad ±30 % al área y al radio mínimo en el informe | Firmada |
| P2 | Membrana pasiva común | Fuga + bicapa | Gouwens y Wilson 2009, Tabla 1 (PN DM1, misma pipeta que la 3C): Rm 8,3–20,8 kΩ·cm²; **Cm 0,8–2,6 µF/cm²**; Ri 102,5–266,1 Ω·cm; **Rm·Cm 17–31 ms** → ⚪ de origen 🟢 | **Rm libre**; Cm = 1 (margen 0,8–2,6); Ri = 200 (100–300) | Firmada |
| P3 | Fuga: su E | Mezcla de K⁺ y Na⁺ de fuga (Na7, grado C) | Sin dato en la Full. Ver §2.1 | **E_fuga libre** | Firmada (calibración declarada antes en ESTADO-3B) |
| P4 | Condiciones de cada registro | 3C: sello, sostén, corriente del escalón, ruido; Salman: fuga, LJP (0 o −13), sostén, R_e | `registro.json`, calibrado por el **guion fijo del banco** (REPARTO §4; M3B-05), igual para todas las familias; **nunca viajan a la red** | contados **aparte** (M3B-05), no por mí | Firmada |
| P5 | Sodio Para (DmNav) | Canal del disparo | Wang 2013, Tablas 1, 2, S1 y Fig. 2A, 3B, 5 (ovocito); O'Dowd y Aldrich 1988 (neuronas de mosca en cultivo, ≈ 21,6 °C): V½ inact. −40 ± 1, k ≈ 6,0; recuperación a −70 mV τ = 4,6 ms → ⚪ de origen 🟢. **E_Na +55…+113 mV**; **fracción persistente 10 % (0–14 %)** (Wang Fig. 2A y suelo de Fig. 3B, `J5_canales.json → Fig3B_suelo`); **τ ×/÷1,4** (temperatura, Q2) | **g_Na libre**; **variante: elección discreta (§2.2)** | Firmada con condiciones (veto 1 aplicado) |
| P6 | Inactivación lenta del Na | Estado lento del mismo canal | Wang 2013 Tabla 1 (s∞), Tabla S1 (entrada, **en s**: DmNav9-1 ≈ 3,6 s a −10 mV), Tabla 2 (recuperación, **en s**: 0,23 s 81 % y 5,1 s 19 % a −120 mV; pesos fijos a otros voltajes = ⚪, a la sensibilidad) | fijada con la variante | Firmada |
| P7 | Kdr (Shab) y, si gana su sitio, KA (Shal/Shaker) | Repolarización; retraso del primer disparo | Grado C; **ninguna medida de K en LN** | **g_Kdr libre**; g_KA libre solo si su control baja Σz² de ajuste > 2,5 | Firmada con condición |
| P8 | Un freno lento, en este orden: P6 sola → bomba Na/K → Ca + K(Ca) | Lo que sube el umbral con cada disparo (J4) | Wang 2013; Pulver y Griffith 2010; Ryglewski y Duch 2009 (grado C). El calcio baja en ≈ 0,5 s (Pulver y Griffith 2010): un freno de > 1 s con Ca pide un dato que no hay | **≤ 1 libre** (0 si P6 basta) | Firmada |
| — | Unión eléctrica | — | Sin dato en la Full (G4): **I_gap = 0** | — | Biólogo |

### 2.1 E_fuga: cómo se fija sin datos de comprobación

Arreglo 1 del revisor. Ya **no** uso A1 (reposo en la red, comprobación). Con el examen v2, el `Ibias` de cada registro lleva al modelo a su voltaje de partida, así que J2-V0 no fija E_fuga por sí solo. Decido, **antes de mirar nada**:
- **E_fuga es un número libre de la neurona**, con margen biológico −75…−45 mV (⚪: mezcla de K⁺ y Na⁺ de fuga; sin dato de la Full).
- **Se calibra con J2-V0 bajo el supuesto escrito de que la 3C no llevaba sostén** (Barth-Maron 2023 no declara ninguno: `preparaciones.md` §1.1): E_fuga es la que, con la gSello que fije el guion del banco, da −45,3 mV con Ibias_3C = 0. Regla para la degeneración gSello–E_fuga: la del banco (gSello mínima compatible con J2). Se declara en ESTADO-3B («Calibraciones») antes de hacerla.
- **Sensibilidad obligatoria:** E_fuga en todo su margen; si un resultado de ajuste cambia más que su σ, se dice. El reposo en la red **se mira en el torneo**, no antes.

### 2.2 La variante de sodio (M3B-06, veto 1)

Elijo la opción **(c) de Q3**: la variante se toma **con un dato de ajuste**, J5-OD (O'Dowd y Aldrich 1988, la inactivación rápida medida en **neuronas de mosca**), y **cuenta como elección discreta**. Regla fijada ahora, antes de calcular nada: de las 9 combinaciones de Wang 2013 Tabla 1, la que minimiza |ΔV½| + |Δk| de la inactivación rápida frente a O'Dowd (−40 mV, 6,0 mV), con O'Dowd como dato (EEM 1 mV y 0,3 mV). Además, **opción (a) como control**: sensibilidad sobre las 9 combinaciones en J3-S, J3-3C y J4; si el resultado depende de la variante más que su σ, se dice y la variante pasa a contar como número libre (no solo como elección).

**Cuenta como elección discreta: 1.**

### 2.3 Recuento de números libres (lo firma el matemático)

| | Números | Cuenta |
|---|---|---|
| Membrana | Rm, E_fuga | 2 |
| Sodio | g_Na | 1 |
| Potasio | g_Kdr | 1 |
| Freno lento | 1 densidad (0 si P6 basta) | 0–1 |
| Elecciones discretas con datos de ajuste | variante de Na (§2.2); sitio de la SIZ (§5.3, solo si se elige con datos) | 1–2 |
| Regla del reducido de 5 compartimentos (§6) | fijada antes de mirar disparos → no cuenta (revisor §2) | 0 |
| **Total de la neurona** | | **5–7** (8 con KA) |
| Números de registro (`registro.json`, guion fijo del banco) | aparte del tope (M3B-05) | los del examen |

Más números solo si la sensibilidad obliga (fracción persistente 0–14 %, E_Na +55…+113, τ ×/÷1,4, Cm 0,8–2,6, Ri 100–300): si el resultado de ajuste cambia más que su σ dentro del margen, ese número cuenta como libre (MISION §2.6). Meta: 5; tope duro 8.

---

## 3. Lo pasivo, calculado (sin simular por la cola)

**Guiones** (servercasa, `nice -n 10`, 0 corridas×semilla; huellas de los SWC, de los guiones y máquina en sus salidas):
- `modelos/full-A/cuentas/pasivo_arbol.py` → `salida/pasivo_arbol.json` (183 s; el revisor lo repitió y salió idéntico).
- `modelos/full-A/cuentas/pasivo_3c.py` → `salida/pasivo_3c.json` (225 s; v2): forma de la 3C con el margen del examen (gSello 0–2 nS) y J1-tau de 1 exponencial.

Cable pasivo uniforme sobre el esqueleto de FlyWire (≈ 21 000 compartimentos de ≤ 2 µm), área de malla, escalón en el soma, medido con la **misma función** que el dato (`ajusta_2exp` copiada de `datos/3b/guiones/extraer_salman.py`). Exploración, no ajuste: el ajuste formal es el paso 1 de §5. Full 7178; las otras tres dan R a ±25 %.

**Geometría (🟢):** 4 Full de 120 000–128 000 nodos, ≈ 28–29 mm de cable, radio mediano 0,19 µm, soma de 5–6 µm de radio, caminos soma→puntas de 170–195 µm (mediana) y hasta 300–410 µm. Área de malla → **C ≈ 600 pF con Cm = 1**.

1. **El árbol no es compacto visto desde el soma.** Sin conductancia añadida, R ≈ 2,1–3,5 veces la de una esfera con la misma área (Rm 20, Ri 200: 70 MΩ frente a 34), con una componente de igualación de ≈ 25 % del peso. La τ más lenta es Rm·Cm (autovalor).
2. **La forma de la 3C (ajuste: J2-salto/J2-meseta = 17,9/21,13 = 0,85 a ≈ 40 ± 13 ms del inicio, sin depender de la corriente) pide Rm·Cm ≈ 20–35 ms** con gSello 0–2 nS: con Rm·Cm = 30 ms la fracción a 40 ms es 0,81–0,86; con 20 ms, 0,91–0,93 (0,81–0,85 a 27 ms); con 40 ms, 0,72–0,80; con 80 ms, 0,50–0,64. **Esto cae dentro del rango de las PN (17–31 ms; corrección del biólogo).** Con esa membrana, R(3C) ≈ 70–100 MΩ y la meseta pediría ≈ 220–340 pA (**solo informa**; el examen v2 ya no ata la corriente a 50–125 pA).
3. **J1-tau** (1 exponencial; real 6,75 ms, σ_log 1,09 entre 16 células, `reales_ajuste.json`): con Rm·Cm = 20–30 ms, sin nada en el soma da 15–24 ms; con una conductancia en el soma de 10–30 nS, 5–12 ms. **Encaja con una fuga propia del registro de Salman** —o con el electrodo R_e—, y la σ entre células es tan ancha que J1-tau **no** fija Rm por sí solo: Rm lo fija sobre todo la 3C.
4. **Corrección de la v1 (revisor):** mi §3.2–3.4 anterior decía que la forma de dos exponenciales de Salman salía con «Rm·Cm 80–160 ms y 30–100 nS». **Era más de lo que daba la rejilla:** con la forma rápida de J1 (τ1 1–2,5 ms, peso ≥ 0,7), la τ2 llega como mucho a **33 ms** (Rm 160, Ri 300, 100 nS), con R ≈ 10 MΩ; ninguna llega a los 66 ms de la mediana. Además, el examen v2 usa J1 como τ de 1 exponencial y deja τ2 fuera (mal determinada en 7/16). Retiro aquella conclusión. Lo que queda de ella: **si la componente lenta de ≈ 60 ms de Salman es real y pasiva, choca con Rm·Cm ≈ 20–35 ms de la 3C** → se prueba como control (condición 2 de Q4 del biólogo) que sea **activa** (p. ej. recuperación de la inactivación lenta del Na), pero no se ajusta a ella.
5. **Lo primero que no se sabe (revisor §2):** si la carga rápida de Salman es **una fuga en el soma** (HA1) o **el electrodo** (R_e). Prueba con ajuste, en el paso 1: R_e produce un salto en la **primera muestra** (0,2 ms; el filtro del electrodo, R_e·C_pipeta ≈ 30 MΩ × 3 pF ≈ 0,1 ms, es más rápido que el muestreo), mientras que una fuga en el soma carga con τ ≈ 1–5 ms. J1-extra (`salto_instantaneo_fraccion`, mediana 0,033) dice cuánto de la respuesta está en la primera muestra. Predicción escrita: si R_e explicase la carga rápida, esa fracción sería ≥ 0,3 en las células con carga rápida grande; si es ≤ 0,1, la carga rápida es de membrana (fuga en el soma). El guion del banco calibra R_e (mínima compatible con J1); A se adapta a lo que dé.
6. **Identificabilidad:** la forma fija Rm·Cm y Ri (débil); Rm y Cm por separado, no (la corriente es desconocida en los dos conjuntos). **Cm = 1 µF/cm² (margen 0,8–2,6) y Rm es el número libre.** Sensibilidad del biólogo (Q4.3): **Rm·Cm ≤ 60 ms** como tope en la sensibilidad, que con la 3C ya se cumple.

---

## 4. Qué dato fija qué (solo ajuste: `banco/m3b/examen/reales_ajuste.json`)

| Dato | Uso en A | Qué fija |
|---|---|---|
| J2-salto / J2-meseta (forma, 0,85) | Fracción de la meseta a 40 ± 13 ms, con las condiciones 3C del guion del banco | **Rm** (con Cm, Ri fijados) |
| J1-tau | Con el extractor del examen sobre V + I·R_e, condiciones Salman del banco | Comprobación interna de Rm; la fuga/R_e de Salman son del banco |
| J2-V0 (supuesto: sin sostén en la 3C) | §2.1 | **E_fuga** |
| J3-S (umbral del primer disparo grande, −12,17 mV en la escala del archivo; σ_entre 4,86) | Umbral visto desde el soma, en condiciones Salman (sostén, R_e, LJP del `registro.json`), con la regla de disparo del examen | **g_Na** (con la variante) y la SIZ (§5.3) |
| J3-3C (−17,0 mV) | **Solo como cota**: con las condiciones 3C, el umbral visto desde el soma no puede quedar por debajo de −17 mV − 2σ (si el modelo no puede estar a −17 mV sin disparar, contradice el dato). **No** se exige que dispare durante el escalón (eso es R4/R9, comprobación) | Acota g_Na por arriba |
| J4 (+1,04 mV/disparo, IC 0,76–1,30; ABAF-N5) | Subida del umbral por disparo en barridos de Salman con ≥ 3 disparos grandes | **Freno lento** (P6 sola o P8) |
| J5 (Wang, O'Dowd) | Cinética del Na: un solo esquema que cumpla a la vez activación, inactivación rápida (s∞, entrada a −45 mV, recuperación a −70 mV), suelo persistente y lenta (s∞, entrada, recuperación en s). Si un HH no puede, Markov de 3–4 estados; si tampoco, el Na se declara ⚪ | Cinética fijada (no libre) |
| J6 (83 Hz) | Solo al final, una escala (la del olor, en `registro.json`) | La escala |

**Ningún dato de B, S, N, A ni R** entra en la construcción. Las corridas de la Fase 2 de A usan solo protocolos de ajuste (§5).

---

## 5. Orden de trabajo (Fase 2, ≤ 180 corridas×semilla)

1. **Pasivo (0 corridas):** ajuste formal de Rm a J2-salto/meseta y comprobación en J1-tau, con las condiciones de registro del guion del banco; prueba fuga-frente-a-R_e (§3.5); reducido de 5 compartimentos (§6). Predicción escrita antes en la pizarra.
2. **Estacionario y autovalores a −45,3 mV en condiciones 3C (0 corridas):** reducido con P2–P5; para la variante elegida y cada g_Na: ¿reposo estable a −45,3 mV?, ¿dónde está la bifurcación (Hopf o nodo-silla) frente a la corriente?, ¿qué Na queda disponible a −24 mV (J2-meseta)? Lo que se mira es estabilidad y umbral, no disparos durante el escalón.
3. **Sitio del disparo (≤ 30 corridas, protocolo de ajuste «Salman-umbral»):** (a) Na uniforme en el árbol; (b) Na en soma y neurita primaria; (c) Na en una zona del tronco a la entrada del neuropilo. Se juzgan **solo** con J3-S (umbral) y con la **clase de disparo** de las células de ajuste de J3-S (disparos grandes, ≥ 10 mV en el soma: REPARTO §3.3, información de ajuste por fuerza). **No** con R6 ni con nada de la 3C salvo la cota J3-3C. **Regla si no se distinguen (|Δz| < 1): se fija por geometría la (b)**, la más cercana al electrodo, y no cuenta como elección.
4. **Sodio con cinética coherente** (0 corridas para el ajuste a Wang/O'Dowd; ≤ 10 en el árbol).
5. **Kdr, luego KA, luego freno lento** (≤ 40 cada uno; 3 semillas `_elegir_` emparejadas; quitar y poner; juez: J3-S y J4; listón BIC para KA y freno).
6. **J6** (≤ 20).
7. **Robustez propia (arreglo 4; ≤ 30):** ±10 % en cada número libre y en los márgenes de §2.3, medida **solo con protocolos de ajuste**: J3-S y J4 en condiciones Salman, y un escalón genérico de umbral (rampa lenta en el soma, sin registro, que no es ningún protocolo del examen). Medida de interruptor: la elasticidad e del examen aplicada al recuento de ese escalón genérico. De aquí salen los 2 «sensibles» de `registro.json`.
8. Reserva hasta 180, que no se gasta sin razón escrita.

**Protocolo «Salman-umbral»** (se lo pido al técnico): las condiciones Salman de `registro.json` y escalones que solo extraigan J1-tau, J3-S y J4 con las rutinas del examen; **sin** calcular la F–I, el rebote ni nada del bloque S. Si el banco solo tiene la corrida S-salman completa, pido que la puerta deje sacar únicamente J1/J3-S/J4.

**Coste (MISION §5.3):** el árbol entero (≈ 21 000 compartimentos) no cabe en la red de 162 000 neuronas; el producto es el reducido.

---

## 6. Árbol completo o reducido (decisión firmada por el biólogo)

**El producto es un reducido de 5 compartimentos** (soma · neurita primaria · tronco/entrada al neuropilo · árbol proximal · árbol distal); **el árbol completo es la comprobación**.
- El árbol no es compacto (§3.1): un compartimento falsearía J1 y el acoplamiento soma–SIZ (H2).
- **Regla de equivalencia (fijada ahora, antes de mirar disparos; no cuenta como elección):** longitudes y diámetros del reducido salen del árbol para que, con la misma membrana, den la R, τ1, peso, τ2 y τ de 1 exponencial del árbol en el soma (a ±5 %, mismo extractor) y su atenuación soma→tronco, en Rm·Cm = 20, 30 y 40 ms.
- Cada pieza activa se prueba en el reducido y se repite una vez en el árbol; si el árbol cambia el resultado más que su σ, el reducido no vale para esa pieza y se dice.

---

## 7. Qué tumbaría el plan

| # | Resultado (todo con datos de ajuste) | Qué significa | Qué se hace |
|---|---|---|---|
| T1 | Ninguna membrana común (Rm con Cm 0,8–2,6, Ri 100–300) con las condiciones de registro del banco da a la vez la forma de la 3C (0,85 ± σ a 40 ms) y J1-tau (|z| ≤ 2) | HA1 falsa con el árbol real | Frase acotada; control: membrana no uniforme (soma distinto, como Gouwens y Wilson 2009) como 1 número más; si tampoco, se dice |
| T2 | **Ningún Na de Wang** (9 combinaciones, con sus márgenes) deja un **reposo estable a −45,3 mV** en condiciones 3C **con un umbral compatible con J3-S y con la cota J3-3C** | HA2 falsa con estos canales | «no puede salir con los datos publicados (falta: el Na de la Full)», datos-que-faltan n.º 3 |
| T3 | La cinética del Na no cumple a la vez las medidas de Wang/O'Dowd | El Na es ⚪, no ⚪ de origen 🟢 | Se declara; su margen va a la robustez |
| T4 | Hacen falta > 8 números de la neurona | Calibración, no modelo | Se entrega como tal y se dice |
| T5 | Un ±10 % en un número libre cambia el recuento del escalón genérico o J4 como un interruptor (|e| > 5) | Modelo interruptor | Se busca la pieza lenta que lo amortigüe (P6–P8); si no, se dice |
| T6 | Nada de P6–P8 da J4 (+1,04 mV/disparo) dentro de su σ | HA3 falsa con piezas de la mosca | Frase acotada con las condiciones |

---

## 8. Lo que pido

- **Matemático:** firma del recuento (§2.3) y de la regla de §2.2.
- **Técnico:** el protocolo de ajuste «Salman-umbral» (§5) y el guion fijo de calibración del registro (REPARTO §4) antes del paso 1.
- **Director:** apuntar en ESTADO-3B («Calibraciones») las de A antes de hacerlas: Rm con J2-salto/meseta; E_fuga con J2-V0 (supuesto sin sostén); g_Na con J3-S; freno con J4.
- **Biólogo:** confirmar que la regla de §2.2 (variante más cercana a O'Dowd, contada como elección) cumple su veto.
