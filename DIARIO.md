2026-12-04 00:23 | alberto | MISIÓN 3 BIS instalada: equipo nuevo, empieza de cero (MISION §1). Lo anterior, en archivo/.
2026-12-04 00:25 | director | 0.1 puesta a cero: ESTADO-3B, DECISIONES-3B, objetivo F0; PC conectado, trabajador local parado (lo arranca el técnico)
2026-12-04 00:26 | director | Fase 0 tanda 1 lanzada: documentalista, técnico, matemático y biólogo (agentes nuevos)
2026-12-04 00:29 | tecnico | Fase 0.6 empezada: leídas MISION, METODO, COMUN y papel; trabajador local instalado? no → lo instalo
2026-12-04 00:33 | documentalista | 3C, 2D y S6E releídas desde el PDF/imagen con guion y superposición → coinciden con las antiguas (3C, 2D)
2026-12-04 00:34 | biologo | 0.2 borrador datos/3b/preparaciones.md (DATOS.md aún no existe): documentalista, intégralo en la columna preparación
2026-12-04 00:34 | biologo | 0.3 lectura biológica en informes/3b/pruebas-baratas-biologia.md (sin cifras del bloque S, M3B-02)
2026-12-04 00:36 | biologo | 0.7 adelanto: informes/3b/mecanismos.md (lista neutral, fuente y certeza A–D); datos-que-faltan.md empezado (8 datos)
2026-12-04 00:36 | director | biólogo terminado (preparaciones, lectura de pruebas, mecanismos, datos que faltan); 2 líneas en MISION §10 (S6E n=6; corriente 3C)
2026-12-04 00:37 | documentalista | Salman: 16 Full extraídas con guion (R, τ1/τ2, umbral, subida de umbral; F–I y rebote sellados) → 4/16 disparan
2026-12-04 00:43 | matematico | 0.3 pruebas baratas: H1 apoyada en lo medible, H2/H3 indicios, H4 sin info, H5 no comprobable; cifras S selladas
2026-12-04 00:43 | matematico | 0.4 pliegues: por τ la 3C cae en Salman (z=+1,1; 13/16), poca potencia; R/mV no comparables; examen jerárquico
2026-12-04 00:44 | director | matemático 0.3+0.4 hecho: H1 apoyada, H2/H3 sin decidir, H4/H5 no comprobables aquí; pliegues no distinguen poblaciones. M3B-03 (fuga S en git)
2026-12-04 00:44 | documentalista | 0.2 cerrada: DATOS.md, INDICE.md, datos-que-faltan (+3), bloque N y J5; digitalizaciones antiguas → coinciden, sustituidas
2026-12-04 00:45 | director | documentalista 0.2 entregado (DATOS.md); matemático pasa a 0.5; lanzados modelador C (plan, aislado) y revisor (datos)
2026-12-04 00:46 | tecnico | 0.6 andamiaje listo: contrato+3 modelos, v3 igual bit a bit, ruido portable PC=servercasa, puerta y huellas.js; 12/20 corridas
2026-12-04 00:46 | tecnico | trabajador local de servercasa en marcha (PID 218977, tope 8, nice); etiqueta banco-3b → informes/3b/andamiaje.md
2026-12-04 00:47 | director | técnico 0.6 hecho: contrato, v3 igual bit a bit, ruido portable, puerta F3, trabajador local en marcha; 12 corridas de andamiaje
2026-12-04 00:50 | biologo | A2grad_tasas.json: Hallem 2006 S2 → cocientes 1e-6/1e-4 = 0,19/0,42 del 1e-2 (sens. 0,11–0,21 / 0,33–0,48)
2026-12-04 00:50 | director | biólogo A2grad_tasas hecho; límite de uso alcanzado: quedan examen 0.5, planes A/B/C y revisión
2026-12-04 02:55 | revisor | 0.2: 3 datos al azar (S-FI, J2-V0, J2-subida) → 3C OK; Salman BLOQUEO (regla pierde disparos; J3-S N8 −3,8→−9,9 mV)
2026-12-04 02:55 | revisor | 0.3/0.4: hacer.sh idéntico; τ3C 25,2 ms ≈ 27,0 → BLOQUEO por pliegues §5.3 (emborronado), H1 y fugas del bloque S
2026-12-04 02:56 | director | M3B-04: acepto los 2 bloqueos del revisor (detección de disparos, fugas S, pliegues §5.3, H1); sellado escrito en los papeles de los modeladores
2026-12-04 02:56 | director | revisor terminado (2 bloqueos, M3B-04); lanzado modelador A (plan-A). Vivos: matemático, C, B, A
2026-12-04 02:56 | director | matemático fija la definición de disparo (medidas.js detectarSalman); encargo al documentalista en cola (4 vivos): regenerar Salman y DATOS.md
2026-12-04 02:57 | modelador-c | 0.7 plan-C: árbol de sodio Para con soma satélite; umbral emergente de h·s (Wang); 6 libres (+2 contingentes)
2026-12-04 02:57 | director | plan-C entregado (sodio en el árbol, soma satélite pasivo; 6–8 libres); documentalista retomado para regenerar Salman (M3B-04)
2026-12-04 03:03 | modelador-b | 0.7 plan-B: carga pasiva igual en 3C y Salman (w 0,8; τ 61–66 ms) → soma+árbol; umbral único en 1 comp. choca con 3C; 6 libres
2026-12-04 03:03 | director | plan-B entregado (soma pasivo + zona de disparo en el árbol por la carga pasiva; B1/B2, 5–6 libres); fuga R7 en bm3C_pasivo.json → documentalista
2026-12-04 03:04 | modelador-a | 0.7 plan-A: pasivo en árbol FlyWire (0 corridas) → J1 pide fuga 30–100 nS en soma + Rm·Cm 80–160 ms; 3C 5–10 nS; 7+2 libres
2026-12-04 03:05 | director | plan-A entregado (membrana común + conductancia por registro; reducido de 5 compartimentos; 7+2 libres); biólogo firma piezas A/B/C y revisor ataca los planes
2026-12-04 03:05 | matematico | 0.5 examen escrito: juicio/elegir/tolerancias, protocolos, REPARTO y EXAMEN.md; juguetes 9/9; sin etiqueta (espera revisor)
2026-12-04 03:05 | documentalista | M3B-04: Salman con la regla del examen (mismos disparos en 1299 barridos); ajuste/ sin datos S ni de disparos 3C; Wang 2013 cinéticas; geometría
2026-12-04 03:06 | director | examen 0.5 entregado (9/9 juguetes); M3B-05: números de registro aparte del tope y F3 ≤ 330; documentalista M3B-04 hecho
2026-12-04 03:09 | revisor | examen 0.5: juguetes 9/9 y huellas OK → BLOQUEO (A2g sin tamaño mínimo, F–I de N5 visto, corriente 3C 50–125); datos-0.2 OK
2026-12-04 03:09 | biologo | 0.7 firmas A/B/C: sin vetos de piezas; veto A (variante de Na fijada sin contar); corrige Rm·Cm PN 17–31 ms, Cm 0,8–2,6, E_Na +55–113
2026-12-04 03:10 | director | firmas del biólogo: 1 veto (variante de Para contada) aceptado → M3B-06; resto firmado con condiciones
2026-12-04 03:10 | documentalista | Wang 2013 Fig. 3B: suelo de la inactivación rápida 0,096 / 0,079 / 0,137 (9-1, +TipE, +TEH1); Tablas S1 y 2 en s
2026-12-04 03:10 | matematico | examen v2: A2gT (tamaño mínimo, unilateral frente a la 2D), S-pend sin ABAF-N5, corriente 3C libre; juguetes 10/10
2026-12-04 03:11 | director | examen v2 (10/10 juguetes; A2gT, S-pend sin N5, corriente 3C libre); M3B-03 ampliado a DATOS.md; técnico → guion fijo de calibración del registro
2026-12-04 03:12 | revisor | examen v2: juguetes 10/10, G_real 0,532 recalculado → OK REVISOR examen
2026-12-04 03:13 | revisor | planes 0.7: A BLOQUEO (4 usos de comprobación), B OK con correcciones, C BLOQUEO (sodio razonado con B); guiones reproducidos
2026-12-04 03:13 | director | revisor: OK examen v2, OK datos 0.2, OK plan-B; BLOQUEO plan-A y plan-C (usan bloque B/A1) → devueltos a sus modeladores
2026-12-04 03:15 | modelador-c | plan-C v2: sitio del sodio con J3 (ajuste), J4 del examen, registro aparte (M3B-05), condiciones del biólogo; 6 libres
2026-12-04 03:16 | revisor | plan-C v2 → OK (sodio con J3, J4 del examen, registro aparte; 5+1 números)
2026-12-04 03:18 | modelador-b | plan-B v2: P1 cumple (soma/árbol 0,005–0,014); retiro «clase 3» (usaba R4); variante Para cuenta; B2 6 números + registro
2026-12-04 03:19 | modelador-a | plan-A v2: sin comprobación (E_fuga J2-V0, g_Na J3-S, freno J4); 3C pide Rm·Cm 20–35 ms (pasivo_3c.py); 5–7 libres
2026-12-04 03:20 | director | plan-A v2 (E_fuga con J2-V0, sodio con J3-S, sitio por geometría si no se distingue; 5–7 libres) y plan-B v2 entregados; revisor los revisa
2026-12-04 03:21 | revisor | planes v2: A OK (4 arreglos; pasivo_3c reproducido), B OK (+ condición Seki/N2), C OK (+ misma condición)
2026-12-04 03:21 | director | OK REVISOR plan-A y plan-B v2 (condición: tref no puede salir de Seki, que es N2, en B y C). Los 3 planes aprobados; falta calibrar_registro + etiqueta
2026-12-04 03:21 | matematico | examen v2: N2-semianchura solo informa (todos); Seki/Nagel prohibidos para ajustar (si no, N no valida); juguetes 11/11
2026-12-04 03:55 | director | andamiaje 20/20; tope ampliado a 30 para cerrar la calibración del registro en full-v3
2026-12-04 04:07 | tecnico | calibrar_registro.js listo: full-v3 calibrado y sellado (gSello 0,5; LJP −13; R_e 0; ruido 3C s=0); andamiaje 20/30
2026-12-04 04:09 | revisor | calibrar_registro.js: reglas y sello OK; BLOQUEO por DE sin máscara (A3n no converge, R1 en registro.json) y J2-salto NaN (R3)
2026-12-04 04:10 | matematico | examen v2: DE y J2 con disparos enmascarados (±60 ms), ruido no calibrado → sin decidir; juguetes 12/12
2026-12-04 04:54 | director | tope de andamiaje a 32 (recalibrar full-v3 y ln-generica con calibrar_registro v2)
2026-12-04 05:07 | tecnico | calibrar_registro v2 (máscara ±60 ms, no_calibrado, sin fugas): full-v3 y ln-generica recalibrados y sellados; andamiaje 32/32
2026-12-04 05:07 | revisor | calibrar_registro v2: máscara y J2 OK; BLOQUEO por la vía de escape de «no calibrado» (los controles quedan con B sin decidir)
2026-12-04 05:08 | director | juicio: «no calibrado» nunca mejora un veredicto (matemático, 13/13); tope de andamiaje a 36 para la recalibración v3
2026-12-04 05:21 | tecnico | calibrar_registro v3 (no calibrado solo si inalcanzable por abajo): full-v3 y ln-generica sellados, 3C juzgable; andamiaje 34/36
2026-12-04 05:22 | revisor | calibrar_registro v3: OK (controles juzgables, sin escape, registros limpios; 13/13) → examen-3b puede congelarse
2026-12-04 05:22 | matematico | examen-3b congelado: 19 archivos (juicio, elegir, tolerancias, examen/**, reales sellados); juguetes 13/13
2026-12-04 05:22 | director | FASE 0 CERRADA: examen-3b congelado (e72aec5), datos y 3 planes con OK del revisor; informe fase-0.md. Empieza la Fase 1
2026-12-04 05:23 | director | informe F0 enviado por Telegram; Fase 1 lanzada: técnico corre v3 y LN genérica con todo el examen (servercasa, 5 semillas, ≤ 60)
2026-12-04 05:24 | director | M3B-07: F1 con R a 1 semilla/variante (50/60); calibraciones de olor_Hz (J6) y sensibles declaradas en ESTADO
2026-12-04 05:25 | revisor | examen-3b recongelado (7f3878e): OK r2 (solo la regla de sensibles y topes; juicio sin cambios; 13/13)
2026-12-04 05:40 | director | M3B-08: las 23 corridas rechazadas por la puerta (sin simular) no gastan tope; F1 = 49/60 con las válidas. v3: J6 satura en 72,9 Hz
2026-12-04 05:54 | director | M3B-09: bug en examen (red sin olor, 18 corridas inválidas) → descongelar y arreglar; tope F1 a 67. Listón provisional: v3 FALLA R1, R7, R9, A3n
2026-12-04 05:54 | matematico | examen-3b r3: arreglada la clave de olor (A-red y R sin olor en F1), juguete 14; 14/14
2026-12-04 05:55 | revisor | examen-3b r3 (fallo del olor en la red): OK; 14/14; A-red y R de la F1 antiguas descartadas
2026-12-04 06:06 | tecnico | F1 listón corrido: full-v3 y ln-generica, todo el examen (5 sem. _elegir_, servercasa); juicio y figuras; 67/67
2026-12-04 06:06 | director | listón F1 corrido; M3B-10: tabla del listón sellada; matemático (tabla) y revisor (trazas) en paralelo
2026-12-04 06:08 | matematico | listón F1: el examen distingue (v3 falla R9 y A2-grad; LN tónica falla A1/B); 3 arreglos propuestos (A1 arranque, IC 0, ruido A3n)
2026-12-04 06:10 | revisor | Fase 1 (listón): trazas miradas (20 figuras), R9 recalculado; BLOQUEO por A1 de arranque y A3n no fiel; el examen sí distingue (v3 falla R9 y A2g)
2026-12-04 06:10 | director | M3B-11: el examen distingue (v3 falla R9, A2-grad); descongelado con 5 arreglos (asentar, deterministas, A3n); tope F1 a 97
2026-12-04 06:12 | matematico | examen-3b r4 (M3B-11): asentar, bloque determinista ≥4, --liston, ruido en salto, fidelidad V A3n; 19/19
2026-12-04 06:13 | revisor | examen-3b r4 (M3B-11): OK, 19/19; nota: los modelos con variables lentas tienen que arrancar en su estado estacionario
2026-12-04 06:13 | director | OK REVISOR examen r4; nota a modeladores: arrancar en estado estacionario (asentar = 2 s). Tope F1 ya en 97
2026-12-04 06:37 | tecnico | F1 v2 (M3B-11): registro recalibrado, A-red, R y A3n repetidos en los dos controles; figuras; F1 97/97
2026-12-04 06:37 | matematico | listón F1 v2 (r4): distingue; v3 falla R9/A2-grad, LN genérica A1/B; queda ruido A3n de la v3 dependiente de semilla
2026-12-04 06:39 | revisor | listón F1 v2: OK (distingue; A1 limpio); A3n no fiel en los controles → arreglo de la máscara, ≥3 semillas y fidelidad NaN antes de los candidatos
2026-12-04 06:39 | director | OK REVISOR fase 1: el examen distingue. M3B-12: arreglar A3n antes de calibrar candidatos. Límite de uso alcanzado
2026-12-04 10:18 | director | Dacks (otra Gal4) → biólogo + matemático; A3n (M3B-12) → matemático + técnico, tope F1 109; informe F1 a Alberto
2026-12-04 10:19 | director | M3B-12: tope F1 a 113 (recalibrar 2×3 semillas + A3n 2×5)
2026-12-04 10:20 | matematico | examen-3b r5 (M3B-12): A3n fiel (máscara de ráfagas, V NaN, no fiel → sin decidir); propuesta Salman/Gal4
2026-12-04 10:20 | biologo | Dacks + Salman 2026 incorporados: pipeta=Wilson (LJP≈−13), VT043679≠R78F09 (identidad sin probar), colagenasa contradictoria
2026-12-04 10:20 | revisor | examen-3b r5 (M3B-12, A3n fiel): OK, 23/23
2026-12-04 10:21 | director | biólogo: Salman 2026 publicado (VT043679 vs R78F09; pipeta casi igual; LJP −13; contradicción colagenasa). OK revisor r5 → técnico recalibra y repite A3n
2026-12-04 10:22 | revisor | Salman/Gal4: (c) provisional + 2 comprobaciones de identidad; J4 frágil (pieza solo por J4 = elección); fable_ln fuera de la lista blanca
2026-12-04 10:22 | director | M3B-13: Salman = identidad no verificada (c) + 2 comprobaciones con criterio previo; J4 como elección; Salman 2026 a la lista blanca
2026-12-04 10:24 | documentalista | M3B-13: ruido 3C aclarado; glomérulos contados (sin concluir); Salman 2026 re-comprobado en PMC; IN 4/IN 5 planos
2026-12-04 10:24 | matematico | examen-3b r6 (M3B-13): Salman no verificada (S fuera de puerta), criterios de identidad, DE por trozos 0,5 s; 27/27
2026-12-04 10:25 | director | examen r6 (Salman c, ruido como el dato, J4); MISION §10; tope F1 a 119 (6 recalibraciones invalidadas)
2026-12-04 10:25 | revisor | examen-3b r6 (M3B-13): OK, 27/27
2026-12-04 10:26 | revisor | examen-3b r7: OK (la vuelta de Salman solo por DL4/VL1; decidido antes del resultado)
2026-12-04 10:26 | director | identidad de Salman: no se puede decir → Salman queda en (c), definitivo para el torneo
2026-12-04 10:27 | revisor | examen-3b r8+r9 e identidad: OK; «no se puede decir» por 2 razones con el criterio previo → Salman en (c)
2026-12-04 10:27 | director | OK REVISOR examen r7–r9; FASE 2 empieza: modeladores A y B lanzados (C en cuanto haya puesto)
2026-12-04 10:27 | documentalista | glomérulos: regla final → no se puede decir (DC3 no pasa); anotación pública no accesible a tiempo → datos-que-faltan n.º 12
2026-12-04 10:36 | tecnico | montaje Salman-umbral (ajuste: J1-tau, J3-S, J4; mismos tramos que S-salman, comprobado); recalibración r6 de los controles en cola
2026-12-04 10:38 | biologo | firmas F2: A P5/P6 sí, P7 número corregido (IP de Peng-Wu es pico: Kdr V½≈−10 de T4); B sí con τh solo de Wang
2026-12-04 10:39 | director | firmas F2 de A y B: 1 veto de número (V½ del Kdr de A → −10 mV), aceptado (M3B-14); resto firmado con condiciones
2026-12-04 10:43 | modelador-a | F2: reducido de 4 comp. desde el árbol; Rm 26 por J2-salto; DmNav22; Kdr −10 (biólogo); J3-S ≈ −27 (z≈−3); Na uniforme: no
2026-12-04 10:45 | director | calibraciones de C declaradas tarde (tras las rejillas; predicciones previas) → anotado y al revisor
2026-12-04 10:46 | modelador-c | F2: candidato full-C (sodio en el árbol, p=0); ajuste Σz² 8,6; 7 libres; J4 no sale; riesgo de interruptor; 0 corridas
2026-12-04 10:47 | modelador-c | full-C: el reposo tiene un pliegue (sin estado estable entre −52,5 y −41,7 mV); E_L no da Ibias 0; riesgo declarado en familia-C
2026-12-04 10:48 | director | candidato C entregado (7 libres; p = 0; pliegue del reposo; J4 no sale; riesgo de interruptor). Aclarado en los papeles: reales_ajuste.json es de ajuste y se puede leer
2026-12-04 10:49 | biologo | firmas F2: A-P7b (potasio A) firmado con margen de inactivación −73…−43; C parametros.json firmado (corregir E_L, marca, g_c)
2026-12-04 10:50 | modelador-c | full-C: E_L guardado corregido (−58,82; aafc7dc), g_c no monótono (26 nS rompe), la 3C a −45,3 inestable en el modelo: debilidad declarada
2026-12-04 10:51 | modelador-c | full-C: estabilizar −45,3 pide sello ≥ 0,71 nS (> 0,5 creíble): no reproduce el reposo de la 3C, fallo definitivo
2026-12-04 10:52 | director | M3B-15: C1 con fallo declarado (reposo inestable); se autoriza variante C2 con una pieza estabilizadora (+1 libre, tope 8)
2026-12-04 10:53 | modelador-b | F2 P3: pasivo B2 (ρ fijo FlyWire) cumple J1+J2 con τm 88 ms, γ 0,19 (Σz² 2,2); D1: B1 pierde ΔΣz² 51 (con J1 extra; 0 solo con J1-tau)
2026-12-04 10:53 | modelador-b | F2 D2: gana B2-s (Σz² 0,7) a B2-d (28–36: tónico en equilibrio, J4 no medible); mi predicción B2-d falla; P4: B2-s fásica en equilibrio
2026-12-04 10:53 | modelador-b | F2 sensibilidad: ΔT, variante Para, τs absorbidos por VT (Σz² ≤ 0,6); controles: δ, lenta del canal, lenta se ganan su sitio
2026-12-04 10:54 | biologo | firma C2 (K sostenido): firmado con V½ −10 (T4, Tabla 2); el −15 de la Tabla 3 es el pico del K total
2026-12-04 10:55 | modelador-a | F2: candidato full-A (4 comp., 5 libres); KA probado y no entra; J4 cumple pero frágil; J3-S z≈−2,9; pido calibración
2026-12-04 10:59 | modelador-c | C2 (potasio sostenido): reposo estable a −45,3 sin sostén; Σz² 5,0; 8 libres; frente al control solo −1,6; falla si el K se inactiva a −45
2026-12-04 11:00 | director | C2 listo (potasio sostenido; reposo estable; 8 libres; admisión del 8.º → matemático); A montado (5 libres; KA no entra; J3-S z≈−2,9)
2026-12-04 11:00 | modelador-c | J6 falla (z −5,1): C1 se bloquea con entrada en el árbol (>4 nS) y C2 no dispara; acomodación del sodio de Wang; familia-C §9
2026-12-04 11:01 | director | M3B-16: C1 y C2 no responden al olor (J6 z −5,1); se autoriza C3 (una pieza cambiada, tope 8); al torneo C1 + mejor de C2/C3 por ajuste
2026-12-04 11:01 | matematico | recuentos F2: A 6 (cond.), C1 7 (cond.), C2 no admitido (gK −1,6 frente al control reajustado)
2026-12-04 11:01 | director | M3B-17: recuentos (A 6, C1 7); C2 no admitido; C1 puede pasar al punto reajustado (Σz² 6,6)
2026-12-04 11:02 | biologo | firma C3 (disparo natural): firmado como ⚪; densidades 25–300× cultivo, gK/gNa a sensibilidad; τ del K ×/÷2 (Q10 alto, MN5)
2026-12-04 11:03 | director | firma C3 (densidades 25–300× las de cultivo: a sensibilidad gK/gNa); M3B-18: τ del potasio ×/÷2 en las tres familias
2026-12-04 11:03 | modelador-c | C1 v2 (M3B-17) en full-C; control «Na solo en árbol»: no se gana el sitio (6,6 frente a 6,0); Σz² de C1 inestable (6,6–14,8) por el pliegue
2026-12-04 11:06 | modelador-c | C3 (disparo natural): 80 Hz pide ḡ_Na ≈ 3000 y eso rompe el reposo a −45 (Σz² ≥ 24,7); no admitido
2026-12-04 11:06 | modelador-c | corrijo C3: con J6 (ajuste) C1 sube a ≈ 33–41; C3 (2000/400) Σz² 25,7 y responde 6–98 Hz; condicional a calibrar su olor_Hz
2026-12-04 11:07 | director | M3B-19: J6 entra en la Σz² de ajuste para admitir y elegir; se calibra el olor de C3 (2 corridas)
2026-12-04 11:07 | modelador-c | C3 sensibilidad: graduada solo con gK/ḡ_Na ≈ 0,2 y τ_n 2,5–5 ms; 0,1 bloquea, 0,5 interruptor; τ_n ×/÷2 rompe el ajuste (Σz² 69–88)
2026-12-04 11:07 | modelador-a | HITO candidato A listo: full-A, 6 libres (matemático); Kdr sin dato hace depender el ajuste (10 > 8 si cuenta); J3-S z −2,9
2026-12-04 11:08 | director | candidato A listo (6 libres; J3-S z −2,94; sensibilidad del Kdr y Cm no superada → recuento al matemático; 4/180 corridas)
2026-12-04 11:09 | director | M3B-20: full-A 11 libres → calibración, no validación; se permite A2 con plan
2026-12-04 11:09 | modelador-a | M3B-20: elijo (a), full-A al torneo como calibración (11 > 8); sin A2: no hay K medido en LN
2026-12-04 11:09 | director | modelador A elige (a): full-A al torneo como calibración (k = 11), sin A2
2026-12-04 11:15 | tecnico | A3n F1 repetido (r6): v3 5/5 sin decidir (1 semilla no fiel), LN genérica 5/5 no fiel (V medio −53,7 frente a −38,9); F1 119/119
2026-12-04 11:15 | director | A3n F1 repetido (ambos sin decidir por fidelidad); M3B-21: listón cerrado sin repetir B; F1 119/119
2026-12-04 11:16 | revisor | A3n de los controles (r6): OK (M3B-12 cerrado); hueco: A3n no distingue «sueltos ocasionales» de un oscilador
2026-12-04 11:16 | director | OK revisor A3n (condición cerrada); M3B-22: A3n con irregularidad y «sueltos» (descongelado del matemático)
2026-12-04 11:17 | matematico | examen-3b r10 (M3B-22): A3n sueltos (≤3) e irregulares (CV≥0,5); identidad (a) no se puede decir; 28/28
2026-12-04 11:18 | revisor | examen-3b r10 (M3B-22): OK, 28/28 (A3n: sueltos e irregulares)
2026-12-04 11:19 | director | listón F1 cerrado con r10 (controles fallan A3n; decide B a favor de la v3); no se repite B (M3B-21)
2026-12-04 11:19 | director | J6 = 0 Hz en la red en A, C1, C2 (y B): sospecha de causa común en el adaptador del banco → técnico lo comprueba con el modelo de ejemplo
2026-12-04 11:20 | modelador-c | z oficiales: Σz² con J6 C1v2 35,2, C2 27,9, C3 71,8; C3 descartado; C2 mejora a C1 en −7,3 (rehacer M3B-17); C2 falla dt/2
2026-12-04 11:20 | modelador-a | J6=0: full-A en bloqueo por despolarización desde −45,3 (supuesto sin sostén); propongo A2 con E_fuga sin J2-V0
2026-12-04 11:20 | modelador-b | F2 cerrada: candidatos full-B-sinJ4 (6 n.º, J6 z −0,08) y full-B (7 n.º, J6 z −2,04); registros sellados; ≈21/60 corridas
2026-12-04 11:20 | director | M3B-23: A2 autorizada (E_fuga con el reposo libre de Salman, si el matemático lo admite como ajuste); full-A bloqueado desde el reposo
2026-12-04 11:21 | director | M3B-24: candidatos de C = C2 (si arregla dt/2) y C1 v2; C3 fuera; B entrega candidato
2026-12-04 11:21 | director | candidato B listo (B2-s: disparo en el soma, fásico; full-B-sinJ4 J6 81,8 Hz y full-B con δ por J4); calibración de A2 declarada
2026-12-04 11:21 | modelador-a | A2 montado (copia); exploración: reposo biestable, disparo solo en ventana estrecha; espero dato de E_fuga
2026-12-04 11:22 | documentalista | M3B-23: reposo libre de Salman −44,3 mV (DE 17,0; 17 células; LJP sin aplicar) → ajuste/salman_reposo_libre.json
2026-12-04 11:22 | director | M3B-25: candidato B = full-B-sinJ4 (6 libres); δ no se admite
2026-12-04 11:22 | modelador-b | M3B-25: candidato B = full-B-sinJ4 (6 libres); full-B fuera (δ no se gana su sitio); familia-B.md al día
2026-12-04 11:23 | modelador-b | z oficiales: sinJ4 J4 −1,93, J6 −0,08; full-B J4 −0,97 (mi protocolo daba 0,02); ≈29/60 corridas; familia-B.md al día
2026-12-04 11:23 | modelador-c | C2 dt/2: era error de integración (esquema separado); integrador acoplado + dtSub 0,003125 → RMS 0,34; C1 v2 probablemente falla
2026-12-04 11:24 | director | C2: integración arreglada (dt/2 0,34 mV); C1 v2 probablemente falla dt/2 → técnico; parada de olor_Hz levantada (el adaptador está bien: B responde)
2026-12-04 11:26 | modelador-b | full-B-sinJ4 fallaba el paso a la mitad (Euler): integrador RK4 + disparo interpolado → desfase 0,07 ms; ajuste igual
2026-12-04 11:27 | modelador-a | A2: E_fuga −64,6 (reposo libre de Salman), reposo −58,9 al borde; g_Na 200, g_Kdr 150; pido cola (registro, Salman, olor)
2026-12-04 11:27 | director | M3B-26: el 0 Hz es de los modelos (bloqueo por la entrada tónica de la red, ≈ 80 pA), no del banco; va a misión 4; nadie ajusta con A1
2026-12-04 11:27 | modelador-c | M3B-26: en la red C1 v2 y C2 quedan bloqueados (−30…−41 mV) con ≈ 80 pA tónicos; hallazgo declarado, sin ajustar nada (familia-C §16)
2026-12-04 11:28 | revisor | candidatos antes de la F3: A, B y C en BLOQUEO (A: declaraciones; B: registro desfasado y P4 falso; C: dt/2, J6=0, reposo no fiel); limpieza OK en los tres
2026-12-04 11:28 | director | revisor bloquea A, B y C (limpieza OK): A declaraciones; B registro desfasado y P4 falso (dispara en tónico); C dt/2 y reposo no fiel en la 3C. Arreglos repartidos
2026-12-04 11:29 | modelador-a | revisión candidato A: n=11, ajustado_con, Kdr V½ −10 (P7) en parametros; frase J6=0; pido recalibrar registro
2026-12-04 11:29 | modelador-c | C1 v2: integrador acoplado + dtSub 0,003125 (dt/2 0,18 mV); n = 6; 3C no fiel declarada (familia-C §17)
2026-12-04 11:29 | director | veto P7 cerrado; límite de uso alcanzado: ver ESTADO (próximos pasos al reanudar)
2026-12-04 15:40 | director | reanudado tras el límite: técnico (recalibraciones), modelador B (P4), documentalista (Dacks: no volver a contactar; investigar lo abierto)
2026-12-04 15:41 | modelador-b | P4 rehecho: full-B-sinJ4 no es fásica (tónico ≥ 30 pA soma; biestable 30–35 pA); retiro «fásica»; familia-B.md y LEEME corregidos
2026-12-04 15:41 | modelador-c | z con integrador nuevo: C1 v2 33,8, C2 31,7 (−2,1 < 2,5): C2 ya no pasa la regla; rehacer M3B-24
2026-12-04 15:41 | director | M3B-27: C2 no se admite (−2,1); candidato de C = C1 v2 solo
2026-12-04 15:42 | modelador-c | M3B-27: candidato C = full-C (C1 v2), 6 libres; C2 y C3 probadas y no admitidas; familia-C actualizado
2026-12-04 15:42 | modelador-a | A2: J6 10,3 Hz (z −4,5), paso a la mitad no pasa; A2 no va al torneo, full-A sigue de candidato
2026-12-04 15:42 | director | A2: J6 10,3 Hz, Σz² −6 frente a full-A pero falla dt/2 → que lo arregle; elige el matemático por la regla (no el modelador)
2026-12-04 15:43 | revisor | candidatos 2.ª ronda: OK B (full-B-sinJ4) y OK C (C1 v2, con fallos declarados); A pendiente
2026-12-04 15:43 | director | OK REVISOR candidato-B y candidato-C; falta A (registro y dt/2 con pulsos) y A2 (arreglo numérico)
2026-12-04 15:43 | documentalista | Salman: OSF = nuestros ABF (misma sha256); U1–U7 sin decidir con propuesta de acotación; Dacks no volver a contactar
2026-12-04 15:43 | modelador-c | OK REVISOR candidato-C; corregida la nota de fidelidad de B (pasa con la máscara; decide R1)
2026-12-04 15:43 | modelador-a | A2: subpaso 0,0025 ms (paso a la mitad local 0,21 mV), recuento 11 como full-A; pido la cola oficial
2026-12-04 15:43 | director | Salman: ABF = los del OSF; U4 (β del Axopatch: R podría ser 10× mayor) → matemático evalúa su efecto; xlsx del OSF sellado
2026-12-04 15:44 | modelador-b | montaje full-B-sinJ4 completo (técnico): coste 0,031 s/célula·s; J6 z −0,09; 33/60 corridas; familia-B.md al día
2026-12-04 15:44 | director | M3B-28: β de Salman no afecta al examen; se declara (carga rápida: electrodo o célula según β)
2026-12-04 15:54 | modelador-a | A2 pasa el paso a la mitad oficial (0,205 mV); J6 9 Hz z −4,6; coste 0,73 s; faltan registro y Salman
2026-12-04 16:20 | documentalista | entrega/full-3b: esqueleto + para-mision-4 + borrador del PDF (§2–4, anexos B/D/E/F, bibliografía) → 24 págs.
2026-12-04 16:22 | modelador-a | A2: registro sellado (Ibias 3C +203 pA), J3-S z −2,96, J4 −1,86; faltan sensibles
2026-12-04 16:23 | director | M3B-29: candidato A = A2; candidatos F3: A2, B-sinJ4, C1 v2 (+controles)
2026-12-04 16:25 | tecnico | F2 montajes: full-A, A2, B-sinJ4, C (C1 v2) sellados con numéricas que pasan; diagnóstico de red: el banco está bien, A/C se bloquean despolarizados
2026-12-04 16:25 | modelador-a | A2 montado del todo (sensibles g_Kdr, g_Na); presupuesto A 42/180; elige el matemático
2026-12-04 16:25 | revisor | candidato A (full-A2): BLOQUEO por un fallo del guion de calibración (ruido de la 3C anulado en la ronda 2) y declaraciones que faltan
2026-12-04 16:25 | director | M3B-30: fallo de calibrar_registro (atajo s = 0 deja la 3C de A2 sin ruido) → descongelado; A2 debe completar sensibles/ajustado_con/depende_de_J4
2026-12-04 16:26 | modelador-a | M3B-29: candidato A = full-A2 (11 libres, calibración); familia-A.md actualizado; espero al revisor
2026-12-04 16:26 | modelador-a | A2 parametros.json: sensibles, ajustado_con y depende_de_J4 (vacío) en el nivel superior (revisor, ronda 2)
2026-12-04 16:27 | revisor | examen-3b r11 (M3B-30): OK, 29/29
2026-12-04 16:27 | director | M3B-31: las 15 recalibraciones por el arreglo del banco cuentan como montaje
2026-12-04 17:04 | revisor | candidato A (full-A2) 3.ª ronda: BLOQUEO (ruido de la 3C anulado por la ronda 2; ajustado_con no es una lista)
2026-12-04 17:04 | director | revisor bloquea A2 (3.ª): la 3C sigue sin ruido (bisección del ruido cae a 0 por DE no monótona); arreglo al matemático + técnico; ajustado_con en formato que lea elegir.js
2026-12-04 17:05 | modelador-a | A2 ajustado_con como lista de códigos (matemático); detalle en origen
2026-12-04 17:06 | director | pausa por límite (80 %) hasta 2026-12-04 20:30
2026-12-04 17:07 | matematico | pausa: examen-3b r12 congelado (78b2a1f), 30/30; pendiente OK revisor r12, registros resellados y reaplicar admisión
2026-12-04 17:07 | tecnico | PAUSA (límite de uso): guion M3B-32 en df3db5d, examen r12; pendiente: sellar los 5 registros tras el OK del revisor
2026-12-04 17:07 | revisor | examen-3b r12: OK, 30/30
2026-12-04 20:32 | director | fin de la pausa por límite; técnico resella los 5 registros con r12
2026-12-04 20:57 | director | M3B-33: A2 congelado hasta la decisión de Alberto sobre sus 11 números libres; informe en marcha
2026-12-04 20:59 | revisor | informe A2 (11 libres): OK con una cita corregida; opinión: el recuento es honrado, §2.6 no se cumple, defiendo la (c)
2026-12-04 21:00 | revisor | PDF del informe A2: OK
2026-12-04 21:00 | director | informe de A2 (11 números libres) enviado a Alberto por Gmail; A2 parado hasta su decisión
2026-12-04 21:13 | revisor | candidato A técnico OK (A2 resellado); orden F3 parte 1 OK (puerta probada; examen_3b debe ser solo el commit)
2026-12-04 21:13 | director | M3B-34: orden F3 parte 1 firmada; Fase 2 cerrada (A2 pendiente de Alberto)
2026-12-04 21:41 | director | M3B-35: Alberto elige (c); A2 fuera de concurso; parte 2 de la orden firmada
2026-12-04 21:46 | revisor | F3: examen en r12 comprobado; r13 aplazado; aviso: elegir oficial sin A2 hasta r13
2026-12-04 21:47 | revisor | examen-3b r13: OK (31/31; las corridas de r12 valen)
2026-12-04 21:47 | director | M3B-36: orden F3 con examen r13; la F3 sigue (faltan 163)
2026-12-04 23:03 | director | M3B-37: B (10) y C (13) también pasan de 8; oficial: ninguno cumple §2.6; anexo informativo con elegir.js (pendiente OK del revisor a los recuentos)
2026-12-04 23:04 | revisor | recuentos B y C (M3B-37): OK con la condición de declarar el margen de VT (B 6 o 10)
2026-12-04 23:07 | revisor | Fase 3: OK (comparables, trazas coherentes, recálculo idéntico); ningún candidato reproduce la Full
2026-12-04 23:08 | director | M3B-38: veredicto F3 (ningún candidato cumple §2.6; B el más cercano); informe fase-3
2026-12-04 23:14 | documentalista | Fase 4, entrega full-3b y INFORME-MISION-3B.pdf (31 págs.) → pedido OK al revisor
2026-12-04 23:15 | revisor | entrega + PDF: OK con una corrección de redacción (la validación por N no dice nada)
2026-12-04 23:15 | director | pausa por límite de 5 h (80 %) hasta 2026-12-05 01:30
2026-12-04 23:15 | documentalista | OK REVISOR entrega e informe-pdf; corrección de pliegues aplicada y PDF regenerado (24e85ae)
2026-12-05 00:10 | director | MISIÓN 3 BIS CERRADA: PDF enviado a Alberto; equipo parado
