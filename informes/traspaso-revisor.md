# Traspaso del revisor (22/11/2026, 00:36 — ronda 3, sesión permanente)

*Revisor del Equipo Full. Para quien siga revisando. Solo lectura: nunca he corrido simulaciones. Informes: `informes/revision-01-partida.md` … `revision-13-r1-firma-h7c.md`. Notas en la pizarra: `pizarra/n-*-revisor-*.json`. Traspasos anteriores: `traspaso-revisor.md.bak-*`.*

**Siglas:** CAL / COMP / EXIGIDA = diana de calibración / de comprobación / construida dentro del modelo · Rs = R del sello · ΔV = subida del escalón · EK = inversión del potasio · OU = ruido de corriente con memoria · R1 = reserva sellada (ruido en reposo, Fig. 3B) · sha = huella digital del archivo del motor.

---

## 1. Visados vigentes (en DIARIO)

| Visado | Qué cubre | Informe |
|---|---|---|
| OK REVISOR MONTAJE (23:47) | Copia sha `469af26b`. **Superada** por la de abajo. | rev. 07 |
| OK REVISOR LECTURA 3C (00:01) | 2.º método (JPEG) confirma la lectura vectorial | rev. 08 §1 |
| VISTO TABLA v3 (00:10) | `tabla-dianas.md` v3; sus condiciones ya están aplicadas | rev. 11 §1 |
| **OK REVISOR MONTAJE ronda 3** (00:3x) | **`motor/flybrain-real.js` sha `d4cad0f5…cdae04`** (sello + R pasiva no lineales, juntos; EK por protocolo). Solo vale para ese sha. | DIARIO |
| **OK REVISOR MONTAJE ronda 3b** (00:5x) | **`motor/ronda3b/flybrain-real.js` sha `b3836a72…0077a8`** (`rTotal.medida 'protocolo'`, `segmento.enSerie`). Las calibraciones hechas con d4cad0f5 siguen valiendo (diferencia de 0,0005 mV declarada); B 0,125 se repite. | rev. 14 §1 |
| **OK REVISOR CONFIG** (00:35) | **Caso principal**: B fuera, E 0,5535 nS, EK −97,9, C de uso y absoluta, 40/50/60 pA. B 0,125 FUERA del OK hasta repetir su D3 (§10.23). | rev. 11 §2 |
| Reglas de la cadena de calibración | `banco/examen/reglas/20261122-003353-banco-calibraciones.md`, aprobadas con 3 precisiones | rev. 11 §3 |

## 2. Lo decidido en la ronda (PLAN §10–§10.24), en corto

- D4 GASTADA. τ 66 es ⚪ de MBON-α3. Puntúa la lectura vectorial (escalón 6,0 s; aviso «3-s pulses» abierto). 8 disparos (D10 = 8). D1 y D3 son exactas por construcción. D5 = −0,69 para A.
- Sello y R pasiva se resuelven juntos con D1 −45,3 y ΔV 21,75. «R total» es derivada (cuerda 768/613/510 MΩ).
- EK: 3C −97,9 · Seki −84,9 · red −90.
- Ruido: H7b (potasio) DESCARTADA por dos patas (ORK1 medido + Seki). H7d escrita, sin probar; su firma en la 3C sale ausente, pero es una prueba débil. Candidato H7c (red por el árbol), sin programar; hoy tiene el signo en contra salvo con cloruro «natural» en las ramas ⚪. D13 está gastada para H7. **R1 sigue sellada.** El OU queda provisional en la cadena.
- H1 (geometría medida) queda como anatomía: en lo lento la zona va pegada al soma, así que no explica los tiempos (§10.24, predicción escrita antes de correr: correcto).
- Regla nueva: toda regla de decisión va en un archivo con hora (`banco/examen/reglas/`) ANTES de pedir la medida, con la ventana y el método fijados.

## 2b. Ronda 4 (revisión 14)

- Calibraciones conformes. La línea base es VÁLIDA: falta un mecanismo (D7 0,00 frente a 0,17 en todo el margen).
- Fallo de procedimiento: las corridas cal_A imprimen las COMP. Desde ahora, las calibraciones solo imprimen su diana.
- **PLAN §11 tenía un error de copia:** Seki SÍ dispara al empezar (+30: 2; +50: ráfaga de 10 + 1 a 1,20 s). Hay que vigilar que se corrija antes del diagnóstico (2).
- Vigilar: que nadie calcule «cuánto falta para 0,17 s» (gastaría D7); que H8 use todas las curvas medidas, declare el sostenimiento a −45 (⚪, el modelo usa 8 s) y rehaga la cadena; que H9 diga antes qué se rehace; que S6E–F (examen X3) quede sellado.

## 2c. Revisión 15 (H8)

- §11.6: Seki −13,8 aprobado (H9 tumbada).
- §11.7: **OK REVISOR H8-CAL**: D7 pasa a CAL (gastada) para elegir variantes del sodio en un conjunto cerrado de curvas medidas. Condiciones: malla entera y todas las admisibles; k 4/7,5 sin elegir; sostenimiento 8 s; 40/60 pA después; ovocito ⚪; tras D7 no se toca nada. **Vigilar que el banco aplique las 6 condiciones y que solo imprima D7 en el paso de admisibilidad.**

## 2d. Revisión 16 (H8 v3)

- OK a la v3 (V10–V13, curvas de neurona) con condiciones: k_a 4,3 en V10/V11 ANTES de cualquier D7 de V10–V13 (v3b); sensibilidad de la entrada de la lenta (10/30 s); consta que la v3 llegó con V1–V8 ya fallidas (H8-ovocito tumbada); **conjunto congelado, sin v4**.
- **Vigilar:** que la v3b tenga hora anterior al primer `d7_V10*`/`d7_V11*` de `banco/registros/h8/`; que no aparezca una v4; que las admisibles se informen todas y con su etiqueta (neurona/ovocito/préstamo; «solo con la entrada rápida»).

## 2e. Revisión 17 (cierre de H8, ronda 5)

- H8: «apoyo débil, no adoptada», bien dicho. D7 gastada para todo.
- Patrón de Seki (`banco/examen/reglas/20261122-014048-director-D2-admisibles.md`): **vigilar que se corrija ANTES de correr**: igual voltaje además de igual corriente (y cuál decide), decide sin ruido y A 3,97, V1 como referencia, interpretación en los dos sentidos.
- H10: sobre V1 y las admisibles; decir antes si D6 es CAL o comprobación; signo del ruido de la red (ACh) por resolver; sucesos con tamaño medido; comprobaciones limpias: D9, D11, pausa, D16, R1.

## 2f. Revisión 18 (patrón de Seki v2)

- Ninguna variante hace la ráfaga inicial de Seki; las admisibles de H8 sí se callan y V1 no. **Vigilar que el §12.6 se corrija:** H8 no cae por esta prueba; lo que falta es intrínseco (ráfaga). Patrón de Seki gastado.
- H11 (adaptación intrínseca medida en LN): valores de datos, no de Seki ni de la 3C; comprobaciones D8–D11, D16 y la pausa; si entra, se rehace la cadena (Seki → A → admisibilidad de H8, regla congelada).

## 2g. Revisión 19 (ronda 5, H10)

- **OK MONTAJE f02575ee y 2a173a72** (subir 2a173a72; contiene la ronda 4).
- **Vigilar en H10:** que el banco imprima ⟨g⟩ tras calibrar y que caiga toda combinación con ⟨g⟩ > conductancia total (≈ 1,6 nS); que no se cambie a 'añadida' después; «X de N» con medianas; las 4 dianas en la misma combinación; signo del ruido (ECl −74 frente a −121) en las que pasen; R1 una sola vez, frente a todas las admisibles.
- Calcio T descartado (aprobado). Sugerido: diagnóstico apagando piezas del generador para la ráfaga.

## 2h. Revisión 20 (A con Seki Fig. 2)

- H10 cayó por la condición física (0 de 36). El ruido sigue con el OU; R1 cerrada.
- **OK REVISOR A-SEKI-CAL** con 7 condiciones. **Vigilar:** que la regla incluya la corriente de igual ΔV con la Rin de Seki (0,74 GΩ) ANTES de que el lector lea las cifras; que el lector deje las cifras con hora antes de calibrar; malla y comprobación tardía definidas antes; que tras calibrar A se rehaga la cadena (umbral, H8 con v3b, 3C con el margen entero de A).

## 2i. Revisión 21 (A con Seki, v3)

- El eje x del panel 4 es el potencial: la v3 compara a igual potencial medio del trazo. Vale.
- **Vigilar:** ventana inicial = 200 ms TRAS EL 1.er DISPARO (no desde el inicio); si se calibró con la ventana mala, repetir; resultado también con la meseta sin disparos (si los márgenes no se solapan, A no queda cerrada); diferencia media del trazo − meseta por punto (> 1 mV, decirlo).

## 2j. Revisión 22 (Tabla 1 frente a Fig. 2 de Seki)

- No hay contradicción: media de umbrales frente al arranque de una curva promediada (empieza en la célula más excitable). El umbral no queda en duda por esto.
- **Vigilar:** regla v6 de A con una población de modelos cuyos umbrales sigan la DE medida (7,9 mV), con cuantiles fijados antes y mi visto antes de correr; lectura (b) «media del trazo» descartada; la comprobación tardía de la Fig. 2 sin correr hasta la v6; la cadena posterior parada.

## 2k. Revisión 23 (A, v6 de población)

- **OK REVISOR A-POBLACION** (v6b, cuantiles fijos). Criterio obligatorio: χ² con SE sobre −35…−15 y margen χ² ≤ mín + 4; tardía con χ² en −25/−20/−15; 7,5 mV aceptado con 5/10 y DE 5/12 como sensibilidad. **Vigilar que esté escrito (v6c o detalles v3) antes de correr.** Lo anterior de la revisión 23, en lo que no choque: DE 5/12 como información; recorte de umbrales; salto uniforme 5–10 mV por célula; ajuste chi² con SE sobre −35…−15; margen = 4 de 5 y siempre −20 y −15; los 0 Hz aparte; tardía con el mismo criterio sin tocar A; declarar si algo corrió con la v6.

## 2l. Revisión 24 (A = 2 nS)

- A = 2 nS (χ² 3,9–4,7), **provisional hasta la sensibilidad** (saltos 5/10, DE 5/12), que faltaba en `banco/resultados/pob_eval.json` ("info" vacío).
- La tardía falla; el χ² tardío pide A 6–20: dos escalas de adaptación. Tardía gastada; nadie recalibra A con ella.
- **Vigilar** la cadena con A 2: las 21 combinaciones de H8 informadas (también las de ovocito, si pasan); la misma tabla base→efectivo; 3C con D8–D16 sobre las admisibles y V1.

## 2m. Revisión 25 (H12, adaptación lenta)

- A quedó en «2–3 nS, depende de la dispersión» (§12.26). Contabilidad del matemático aceptada: ≈ 10 gdl gastados; D8–D16 ya no son ciegas; no hay diana ciega de adaptación lenta.
- H12 (bomba / sodio lento con suelo): no tumbada, con 5 correcciones antes de correr (D7/θ0 declarado; deciden D11, D12 y D15; fracción de la malla con valores centrales; adopción solo con la diana ciega; suelo p sin doble cuenta). **Vigilar** la regla corregida antes de que corra y que nunca se adopte una combinación concreta.

## 2n. Revisión 26 (firma subumbral y orden)

- Entran: H12 v3 FINAL, H12 v2 (bomba 0,03–5 mV/disparo), el criterio global (la admisibilidad con D7 sigue con la v3b) y la firma subumbral como diagnóstico de signo.
- No entra: calibrar la ganancia con la pendiente de Seki +50. Si Seki y la 3C chocan, manda la 3C.
- **Vigilar** el orden (lector → firma → H12 entera → diana ciega), que la firma no recorte la malla de H12, y que se diga que H12b es «solo umbral» (H-C).

## 2o. Revisión 27 (saltos de la 3C y Ra)

- No aplicar la regla de las 03:18 es correcto (estaba mal planteada; D4 ya era la parte rápida; Ra 280 MΩ implausible).
- **Vigilar:** que los ±1,5 mV se propaguen a R y al sello (ΔV 20,25 como margen); que la comprobación con las Patchy se reescriba para distinguir (mV a 50 pA frente a 15).
- Sigue abierto el aviso estructural del ingeniero (§12.32: el aislamiento de dos partes no lo da la anatomía), para el informe a Alberto.

## 2p. Revisión 28 (parada por I·Ra)

- Parada levantada: la prueba con las Patchy no informaba; Gouwens y Wilson 2009 🟢 (mismo laboratorio): puente compensado y Ra ≈ 30 MΩ → I·Ra ≤ 1,5 mV (⚪ para Barth-Maron). **Vigilar** la propagación de ΔV 20,25 a R y al sello.

## 2q. Revisión 29 (montaje ronda 6)

- **OK MONTAJE f830af8f** (P una sola vez; bomba en pA). La V1 de H12 ya no es exactamente la de antes (el suelo de F pasa a ser P).
- **Vigilar:** que H12 corra con la v3 FINAL y el orden del 032518; resultados con el criterio global; «X de N» solo como información; nunca una combinación como modelo.

## 2r. Revisión 30 (H12, informe de la noche, H13)

- H12: 1 de 56; H12b falla ya en la calibración con D7; H12a solo con la bomba casi nula.
- **Informe a Alberto (`informes/ronda-5-6-noche.md`): vigilar que se corrijan las 6 frases y que se añada el aviso del escalón (50 pA ⚪; 3 s / 6 s) antes de enviarlo.**
- H13: la deriva de la 3C es legítima para tumbar, pero igual a igual. **Vigilar** que la regla añada la deriva que aportan los disparos (referencia con disparos, misma lectura que la real) antes de tumbar con la prueba sin disparos.

## 2s. Revisión 31 (montaje ronda 7, H13)

- **OK MONTAJE 1dbde731.** La prueba previa no cae (4 de 4); no se repite por los 0,05 mV.
- **Vigilar:** que la deriva con disparos (medida igual que la real) se declare como comprobación ANTES de correr la cadena H13; la referencia ya la falla (+0,9…+1,8 frente a −0,05 ± 0,15).

## 2t. Revisión 32 (H13 e informe final)

- H13 no se apoya (1 de 12). Se cierra la fase con el informe de atasco.
- **Vigilar el FINAL antes de enviarlo:** las 8 frases corregidas, los 6 avisos añadidos, y la propuesta sin R 600 ni A 2–3 (en su lugar, los errores de aplicación 1/R y `dibujar`, con igualdad y comprobación de red). Nada se toca en el motor real sin la aprobación de Alberto.

## 3. Pendiente para el siguiente revisor

1. **Condiciones del OK CONFIG por cerrar:**
   - los avisos de sha del banco (`banco_full.js` l. 299, `calibrar_ruido.js` l. 9, `banco_seki.js` l. 38) aún comparan con `469af26b`;
   - **Seki debe usar la misma célula:** `banco_seki.js` pasa `ek −84,9` y el motor rehace la R pasiva y la unión con esa EK. O se le pasa la de la 3C, o se imprime y se comprueba que difiere < 0,5 %.
2. **Revisar los RESULTADOS de cada calibración antes de usarlos**, contra las reglas del archivo de las 00:33:53:
   - ruido: τI y amplitud elegidos como dice la regla; corridas iguales para las dos C;
   - Seki: el margen entero −39…−31 (y −43…−27), el −40 al lado y la tabla sin corrección;
   - A: el margen con D5 −0,69 (y −0,54 al lado); umbrales con < 5 semillas válidas → «sin dato»;
   - cierre: ¿se mueve el umbral con la A nueva? (con SIG 0 no debería);
   - en todo: que nadie haya leído D7–D12 en esas corridas (mirar qué imprime cada registro).
3. **Línea base corregida:** 30 semillas, margen entero, las dos lecturas (puntúa la vectorial), bordes de ventana ±1,2 %. Un fallo marginal único se repite con 30 semillas más.
4. **B 0,125:** repetir su D3 cuando el técnico resuelva el sello con la media de la meseta (necesita igualdad y un sha nuevo → nuevo OK MONTAJE).
5. **H7c:** antes de abrir R1, previsión numérica de la MEZCLA (pesos × frecuencias con dato, ECl decidido). Si el ECl de las ramas o el peso del GABA se fijan mirando D13, es una CAL declarada.
6. **Menores en el PLAN:** §10.1 aún dice «la R movería una constante medida» (τ es ⚪); §6.3 sin la marca «CORREGIDO en §10.4».
7. **Para el informe a Alberto:** MISION §4 superada (8 disparos, escalón 6,0 s, tiempos +4,5 %); −13 mV de Seki es un supuesto ⚪ clave; R 605 pasa a ser una cifra derivada; H7b descartada.

## 4. Criterios que he aplicado

- Una diana usada para ELEGIR, aunque sea entre estructuras sin números, queda gastada.
- Toda lectura y toda regla se fijan antes de medir (ventana y método incluidos); si hay dos lecturas, se dice antes cuál manda.
- Cualquier cambio de la copia del motor anula el OK MONTAJE hasta repetir la igualdad.
- Dos incógnitas se fijan con dos datos medidos, no con una cifra derivada de un modelo más simple.
- Previsión y medida se comparan con el mismo método de lectura (p. ej., la pluma).
- «Gastada» no quiere decir «ignorada»: un candidato que contradice un dato gastado lo tiene que decir.
