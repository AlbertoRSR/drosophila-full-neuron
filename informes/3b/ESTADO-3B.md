# ESTADO de la misión 3 bis (vigente) — 2026-12-04 05:22

**Fase en curso:** 2 (construir las tres familias), desde 2026-12-04 10:27. Fase 1 CERRADA (OK REVISOR fase 1, 2026-12-04 06:39; M3B-12). Pendiente antes de la Fase 2: arreglo de A3n (M3B-12). Fase 0 CERRADA a las 05:22 (informes/3b/fase-0.md).

## Lo más importante que no sabemos (y quién lo hace)
1. ¿El examen distingue? La v3 debería fallar R9 y A2-grad/A2gT; si los «cumple», el examen está mal y se arregla antes de la Fase 2 → técnico (corre), matemático (tabla), revisor (trazas).
2. ¿Cómo responden los controles a las tres intensidades de olor en la red? (primer uso real de A2gT).

## Máquinas
- Servercasa: trabajador local en marcha (PID en remoto/.trabajador_local.pid, --max 8, nice; no arranca solo tras reinicio). LOCAL=1 → servercasa. Toda la Fase 1 en servercasa (una máquina).
- PC de Alberto: desconectado desde la madrugada; no hace falta.

## Candidatos vivos por familia (2026-12-04 11:29; números libres de la neurona)
- A: full-A2 (11, «calibración, no validación»; M3B-29). full-A queda como variante (J6 = 0).
- B: full-B-sinJ4 (6; J6 81,8 Hz; M3B-25). Bloqueo del revisor: registro desfasado y P4 «fásica» falso.
- C: C1 v2 = full-C (6) y C2 = full-C2 (7) (M3B-24); C2 entra si sigue bajando Σz² > 2,5 tras recalibrar; C3 fuera. Ninguno responde al olor.
- Todos: bloqueados por el revisor hasta arreglos numéricos y de declaración (revision-candidato-*.md). Ninguno entra en F3 sin pasar sus pruebas numéricas.
- Controles: full-v3 y ln-generica.

## Calibraciones declaradas (antes de hacerlas)
- Registro de todos los modelos: calibrar_registro.js (fijo, ajuste; REPARTO §4).
- F1 · técnico · full-v3 y ln-generica: red.olor_Hz calibrado SOLO con J6 (S6E: media de las 4 Full de pico Hanning del X4 − reposo), una escala global; secante sobre olor_Hz con el X4 (2 s reposo + 1 s olor), semillas 9301 y 9302, bloque «ajuste»; no se mira A2-grad, A1 ni A2r; guion banco/m3b/calibrar_olor.js. (declarada 2026-12-04 05:24)
- F1 · técnico · full-v3: «sensibles» = los 2 parámetros de mayor sensibilidad local (×1,1/×0,9) sobre rasgos de AJUSTE (J2-V0, J2-salto, J2-meseta, J1-tau, J3-S) con el registro sellado fijo, por la regla del matemático; guion banco/m3b/sensibilidad.js. ln-generica: sensibles = [] si el matemático lo acepta. (declarada 2026-12-04 05:24)
- F2 · modelador A (declarada 2026-12-04 10:30): Rm (Cm = 1, Ri = 200 fijos) con J2-salto/J2-meseta, Rm·Cm 15–60 ms, registro del guion del banco · E_fuga con J2-V0 (supuesto escrito: la 3C sin sostén), −75…−45 mV · variante DmNav22 elegida frente a O'Dowd (elección discreta) y g_Na con J3-S (LJP del guion), cota J3-3C, 0–2000 nS en el soma · g_Kdr: el mínimo que repolariza < −40 mV en 5 ms (criterio físico; 1 libre) · freno (inactivación lenta del Na; si no basta, bomba Na/K) con J4, densidad 0–3× la de partida, depende_de_J4.
- F2 · modelador A · añadido (declarada 2026-12-04 10:47, antes de hacerla): g_A (P7b, potasio A, solo si baja Σz² de ajuste > 2,5) con J3-S (LJP −13 del guion), 0–1000 nS en el bloque del soma; g_Na pasa a regla física (mínimo con disparo grande ≥ 10 mV en el soma desde −62,5 mV); g_Kdr con su regla; la variante DmNav22 queda fija (la sensibilidad sobre las 9 cambia J3-S < 1σ).
- F2 · modelador B · B2 (y B1 para el diagnóstico) (declarada 2026-12-04 10:29): (1) τm y γ = Gc/Gd con J1 de ajuste (τ1, τ2, w y fracción de la 1.ª muestra por célula; σ = DE entre células) y J2 (salto/meseta y τ lenta de la 3C), con ρ = Cs/Cd fijo por las áreas de FlyWire y Cm = 1 µF/cm² (margen 0,8–2,6); (2) EL con J2-V0 (gSello mínima del guion, sin sostén en la 3C); (3) VT y Δ_Na (variante de Para, M3B-06 forma b; −12…+6 mV) con J3-S, J3-3C solo como cota; (4) δ con J4 (depende_de_J4, elección discreta; en F3 también sin δ); (5) fijados con margen y sensibilidad: ΔT 3–7,5, p 0–14 %, τh/τs ×/÷1,4, tref 2 ms ⚪ (no de Seki), pico ⚪. Registro y olor_Hz por los guiones del banco. AIC con y sin los J de Salman.
- F2 · modelador C · full-C (**declarada TARDE**, 2026-12-04 10:45, después de las rejillas; predicciones previas en pizarra n-…-modelador-c-hip-K1 y hip-M3; lo juzga el revisor): números fijados solo con ajuste (J2-V0, J2-salto, J2-meseta, J3-3C, J3-S, J1-tau, J4) por rejillas sin ruido sobre aislada.js, bloque «ajuste», 0 corridas de cola. Rangos: τ_m 12–50 ms; ΔV_Na −5…+15 mV (dentro de Wang Tabla 1); ḡ_Na 100–1200 nS; p 0–0,1. E_L con J2-V0 (sin sostén en la 3C). Resultado: τ_m 20, ΔV_Na +2,5, ḡ_Na 500, p 0; Σz² de ajuste 8,6, |z| ≤ 1,8. Sensibles para R: tau_m_ms y g_c_nS.

- F2 · modelador C · full-C2 (declarada 2026-12-04 10:53, antes de hacerla): gK (potasio sostenido en el árbol, 0–120 nS) con τ_m, ḡ_Na, ΔV_Na y E_L reajustados solo con ajuste (J2-V0, J2-salto, J2-meseta, J3-3C, J3-S, J1-tau, J4); rejillas sin ruido, 0 corridas de cola; E_L por «reposo estable sin sostén a −45,3 mV»; p = 0; control gK = 0 (= C1); admisión si Σz² de ajuste < 6,1.

- F2 · modelador C · full-C3 (declarada 2026-12-04 11:02, antes de hacerla): disparo natural (sin plantilla) con el potasio Shab de C2 como repolarizador; gK 100–3000 nS, τ_n 1–5 ms ⚪ (sensibilidad), con τ_m, ḡ_Na, ΔV_Na y E_L reajustados solo con ajuste (J2, J3-3C, J3-S, J1-tau, J4); J6 como exigencia de forma (tasa del árbol con entrada sostenida ≥ 83 Hz sin bloqueo) y luego escala única con calibrar_olor.js; 0 corridas de cola hasta el montaje; control: mismo gK con la plantilla de C2. C2 no admitido (M3B-17).

- F2 · modelador A · full-A2 (declarada 2026-12-04 11:21, antes de hacerla; M3B-23): E_fuga con el reposo libre de Salman (sostén 0, LJP −13; solo si el matemático lo admite como ajuste), −75…−45 mV; g_Kdr por la misma regla; g_Na con J3-S (mínimo |z| con reposo estable); Rm 26, DmNav22 y Na en el bloque del soma sin cambios; Ibias_3C por el guion; J6 como escala del olor y en la Σz² de ajuste.

## «Decidido = hecho»
- [x] M3B-02/04 sellado → datos/3b/comprobacion/ (revisor OK datos-0.2).
- [x] M3B-05 registro por guion fijo → calibrar_registro.js (OK revisor 05:22).
- [x] Examen congelado → etiqueta examen-3b (e72aec5), banco/m3b/examen-3b.json.
- [x] M3B-05 tope F3 = 330 → banco/m3b/fases.json (commit 1bbfdf1).

## Presupuesto (corridas×semilla)
- F0: andamiaje 34 (montaje, tope 36); examen 0. Topes: F1 ≤ 119 (M3B-09, M3B-11, M3B-12, M3B-13) · F2 ≤ 360 (A ≤ 180, B ≤ 60, C ≤ 60 de la cola) · F3 ≤ 330 · F4 ≤ 60.

## Lista de fin (MISION §7)
- [x] Examen congelado examen-3b + OK REVISOR examen · [x] DATOS.md · [ ] Listón F1 · [ ] Candidatos A, B, C · [ ] elegir.js 121–140 · [ ] Pliegues + robustez · [ ] Fase 4 · [ ] entrega/full-3b · [ ] Revisor recalcula · [ ] git limpio + OK REVISOR entrega · [ ] PDF enviado + parada

## Próximos pasos (2026-12-04 06:39)
1. M3B-12: matemático + técnico arreglan la calibración y fidelidad de A3n (descongelado, juguete, OK revisor, repetir A3n de los controles; pedirá tope).
2. [hecho] Informe F1 a Alberto. 2b. Dacks (otra línea Gal4): biólogo incorpora y lee H1; matemático propone qué supone para Salman en el examen.
3. Fase 2: lanzar modeladores A, B y C (+ biólogo firmas; C aislado), con la condición Seki/Nagel, arranque estacionario y calibraciones declaradas en ESTADO.
- Límite de uso alcanzado a las 2026-12-04 06:39: al reanudar, empezar por el punto 1.
- Para para-mision-4.md (cuando exista la entrega): propuesta del biólogo de que el sello creíble (≈ 0,1 nS, Gouwens y Wilson 2009) pese en el examen (firma-biologo-C-f2.md, adenda).
- Para para-mision-4.md: la copia de la red da a cada Full ≈ 80 pA de excitación tónica en reposo (≈ 145 pA con olor; diag_red_s9501); con ella, full-A, C1 v2 y C2 quedan en bloqueo por despolarización (M3B-26).
- **Límite de uso alcanzado (2026-12-04 11:29).** Al reanudar: (1) esperar/recoger del técnico las recalibraciones (A, B, C1 v2, C2), dt/2 oficiales y coste; (2) modelador B rehace P4 (dispara en tónico); (3) C2: recuento 7 y nueva admisión frente a C1 v2 (matemático); (4) A2 en cola; (5) revisor: segunda ronda de candidatos; (6) después, Fase 3. Vetos del biólogo: ninguno abierto.
- **PAUSA por límite (91 % ≥ 80 %) desde 2026-12-04 17:06 hasta 2026-12-04 20:30.** Al volver: (1) matemático + técnico terminan el arreglo del ruido de calibrar_registro (M3B-30 bis: Ibias por cada s, o quedarse con la ronda 1), congelan r12 y OK del revisor; (2) técnico recalibra y sella los registros (montaje, M3B-31), incluido el formato nuevo de ajustado_con de A2 y C; (3) OK REVISOR candidato-A → cierre de Fase 2 → firmar ORDEN-FASE3.json (318/330, ≈ 2 h en servercasa) → Fase 3.
- **2026-12-04 21:00 · Fin de la pausa (20:30). M3B-33:** informe de los 11 números libres de full-A2 enviado a Alberto (Gmail, OK REVISOR informe-pdf-A2). **A2 parado** (ni comprobación ni elegir.js) hasta que Alberto decida; recomendación del equipo: (c), fuera de concurso. En curso: el técnico resella los 5 registros con r12; F3 en dos partes (parte 1: B-sinJ4, C, v3, LN; parte 2: A2 si se aprueba); elegir.js solo con las dos. Vigilar también el límite semanal (67 % a las 21:00; se reinicia el 10/12 a las 07:00).
- **M3B-35 (21:40): Alberto elige (c).** A2 corre la F3 fuera de concurso (parte 2 encolada). Para el documentalista (informe final y para-mision-4.md), diagnóstico del juez biofísico (revision-externa-3b-A2/02-juez-biofisico.md, 93756c7; solo director y documentalista pueden leerlo): (i) el fallo principal de A2 es el sodio de ovocito DmNav22, de inactivación lenta: provoca el pliegue del reposo, J6 y J3-S; (ii) el sodio está en el soma, cuando en la mosca está en un segmento tipo inicio de axón (Ravenscroft 2020); (iii) el Kdr hace también de fuga bajo el umbral; (iv) Cm se puede acotar a 0,9–1,3 µF/cm² (Gentet 2000; Ryglewski y Duch 2009). Además, en el informe: B y C no se contaron con el mismo procedimiento que A (juez matemático); el matemático lo rehace antes de elegir.js.
- **PAUSA por límite de 5 h (82 %) desde 2026-12-04 23:15 hasta 2026-12-05 01:30** (semanal 74 %, se reinicia el 10/12 07:00). Hecho: F3 cerrada (M3B-38: ningún candidato cumple §2.6; B el más cercano; OK REVISOR fase 3); informes fase-3.md enviado por Telegram; el documentalista ha hecho la Fase 4 y la entrega con el PDF (31 páginas) y tiene «OK REVISOR entrega e informe-pdf» CONDICIONADO a una corrección (RESULTADO.md l. 17 e informe l. 291: N no distingue, la marca «validación» por pliegues no vale). **Al volver:** (1) comprobar la corrección del documentalista y pedir al revisor el OK final de entrega e informe-pdf; (2) git status limpio; (3) enviar el PDF a Alberto por Gmail (asunto «Equipo Full · Informe de la misión 3 bis», cuerpo de cinco líneas con la recomendación), aviso por chat y Telegram; (4) PARAR.
- **2026-12-05 00:10 · MISIÓN 3 BIS CERRADA** (autorización de Alberto para cerrar saltándose la pausa, 05/12 00:10). Fase 4 y entrega hechas (OK REVISOR entrega e informe-pdf, 24e85ae); PDF en entrega/full-3b/INFORME-MISION-3B.pdf enviado al Gmail de Alberto; aviso por chat y Telegram. **Equipo PARADO: no se empieza otra misión sin decisión de Alberto.**
