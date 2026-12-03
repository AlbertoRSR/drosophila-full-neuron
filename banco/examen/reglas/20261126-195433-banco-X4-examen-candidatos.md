# Prueba en red (X4) y examen sellado de los dos candidatos — regla del banco, escrita ANTES de simular (SOLO INFORMATIVO)

*Banco, 26/11/2026. Orden del director tras la aprobación de Alberto (PLAN §14.53). Nada de esto cambia la elección por la regla (gana la fase 1, «mejor hasta ahora»).*

**Candidatos:** (F1) la referencia de la fase 1: V1, A 2, umbral −43 (motor 1); (M3) el mejor del motor 3: r4, zona distal 200 µm, O'Dowd × Wang, k_a 3,5, τ 3580, P 0, g_Na 60, g_Kdr 30, g_r 3 (full3 de la ronda 4).

## 1. X4 — prueba en red (motor del equipo `motor2/flybrain-real.js` con el gancho `full2`; datos de la red COPIADOS en `motor2/datos_red/`; la red del lóbulo `al_noche/` no se toca)
- **Red:** la misma construcción que `motor2/pruebas/red_tasas.js` (3 393 neuronas: receptores, PN y LN; opciones `opciones_al.js` sin diagnósticos; variante «uso» para todo lo que no es la Full).
- **Las 8 Full (lLN2F_a y lLN2F_b) llevan el candidato:**
  - **M3:** gancho `full2` con `modulo = full3` y la tabla del candidato pasada por `rPasivaPara` 'protocolo' a 50 pA (la célula del final); en la red EK −90 (la de la red, sin pipeta) ⚪; **el árbol de la 7178 se usa para las 8** ⚪ (no hay árbol de las otras 7). Sin ruido OU: la entrada es la de la red.
  - **F1:** neuronas de umbral con lo que el motor permite POR NEURONA: R = R pasiva de la célula de la 3C a 50 pA (rTotal), V0 −63, dist = umbral − V0 = 20, A.nS 2, E.nS 0,5535, B fuera (nS 0), F con k_a 5,5 y p 0,1 (V½/k de la h = valores por defecto del motor, que son los de V1), bajón 4,6, huella 1,5. **Desviación declarada ⚪:** la curva de la C (inactivación lenta) en el motor es GLOBAL (si se pusiera «absoluta» cambiaría casi todas las neuronas de la red), así que la Full de F1 va con la C «de uso» de la red (c de la tabla), no con la absoluta de V1.
- **Protocolo:** 2 s de reposo (se mide 0,5–2 s) y 1 s de olor con TODOS los glomérulos a su espontánea + 62 Hz (el de `red_tasas.js` y la fase A de `replicas.js`). 3 semillas del motor (12345, 2, 3).
- **Medidas:** por cada Full, tasa en reposo (Hz) y pico con olor (Hanning de 150 ms); medias de PN, LN sin Full y ORN.
- **Criterio X4 (informa):** Full en reposo ≤ 1 Hz («≈ 0») y pico con olor en 84–100 Hz. Se da cuántas de las 8 Full lo cumplen y la mediana. Referencia: la red de uso (26–46 Hz en reposo, 105–291 Hz de pico; técnico).
- **X5 (examen, solo se puede con la red):** en la 7178, voltaje del cuerpo cada 1 ms durante el olor; altura de los disparos de la ráfaga (0–0,4 s desde el inicio de la respuesta) como «pico − valle» en columnas de 31 ms y «pico sobre la meseta (0,6–1,6 s)», con el MISMO método que el lector de X5. En F1 el motor 1 no dibuja el disparo: X5 = no medible (se dice).

## 2. Examen sellado (X2 y R1), §5.5 final (`20261122-130341-banco-5.5-fase2.md`) y la potencia ya escrita (`20261122-125932`)
- **Célula y ruido:** la célula del final a cada escalón (40/50/60 pA) con el ruido del final de ese candidato (corriente OU en F1 con E_n de su calibración; conductancia con E_n en M3), lecturas de D6 1,71 y 1,87 → 6 células × 30 semillas.
- **X2:** reposo propio sin sello, episodios independientes (3 s de reposo y escalón de la duración del lector); escala a igual ΔV por mínimos cuadrados con los 5 barridos más bajos (rejilla sin ruido ±40 pA cada 2 pA); se juzgan el índice del primer barrido que dispara y los disparos por barrido que dispara (intervalos del lector).
- **R1:** reposo sin sello, ventana de la duración del lector, pluma propia de la 3B, sd y autocorrelación a 19 y 38 ms; márgenes = error de lectura medido (`R1_error_acf.json`).
- **Criterio:** «una semilla hace de real» por bloque (regla 032237). Se informa APRUEBA / SUSPENDE por bloque y candidato, con cifras SOLO en `banco/examen/` (el resumen al equipo y a Alberto da el veredicto por bloque y lo que el director autorice).
- **Coste:** X4 2 candidatos × 3 semillas = 6 corridas; examen 2 × (2 rejillas de escala + 6 células) ≈ 16 → ≈ 22 corridas (≈ 408 de 450).
