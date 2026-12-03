# CATALOGO del Equipo Full — misión 3, entrega en revisión

*Bibliotecario, 28/11/2026 (tarea 0.10; pasadas de cierre de las Fases 0 y 1 de la 2B y de la Fase 3, hasta M3-17 y DIARIO 03/12 22:47). Cubre `MISION.md` (misión 3, con §9), `informes/ESTADO-3.md`, `DECISIONES-3.md` (M3-01), los informes `m3-*`, `revision-externa-2/` y el DIARIO hasta el 28/11 17:48. Lecciones: `LECCIONES.md` §0 (resumen ≤ 40 líneas; L-01…L-88). **Lo de la misión 2 (§2b, §3) y de la misión 1 (§3b, §4) es HISTORIA**: se queda donde está porque lo citan los resultados, pero una regla suya que contradiga la misión 3 no vale. Siglas: 3C = Fig. 3C de Barth-Maron 2023; S6E = su Fig. S6E; B-fiel = la 3C desde −45,3 mV; TEH1-s = solo la inactivación lenta de TEH1; V9-A = pérdida de sodio por disparo; RE2-0x = `revision-externa-2/0x-*`.*

## 1. Estado
**Misión 3: Fases 0, 1, 2B y 3 cerradas** (M3-02, M3-04, M3-15, M3-16). **Entrega `entrega/full-v3/` en revisión final**: faltan la firma del matemático y «OK REVISOR entrega». Lo vigente, en `informes/ESTADO-3.md`.
- **Final: `f2r_0_g45`** (g45 sin KCNQ); **alternativa: `f2k_g45_k16`**. `elegir.js` decidió por B-fiel: el que menos falla la 3C fiel (`banco/registros/m3/eleccion_20261203-220617_fase3.json`). Reservas del biólogo en M3-17.

## 2. Disparadores de la misión 3 (si vas a… → lee…)
- **Empezar o reanudarte** → `roles/COMUN.md` (MISION entera, tu papel, `ESTADO-3.md`, 30 líneas de DIARIO). Este catálogo y `LECCIONES.md` §0, como índice.
- **Comparar dos candidatos** → `banco/m3/juicio.js` (regla z) y `banco/m3/bootstrap.js` **emparejado**; elegir, solo con `banco/m3/elegir.js` (MISION §2.2); `informes/m3-reglas-calculo.md`; L-67, L-73. `banco/m2/d_bootstrap.js` y `matematicas/bootstrap_D.js` = historia.
- **Poner o mirar una tolerancia (σ_dato)** → `banco/m3/tolerancias.json` (lo que usa el código) e `informes/m3-tolerancias.md` (origen, y tabla «qué pieza produce cada rasgo» para refutar); lecturas del lector en `informes/m3-lectura-tolerancias.md` y `figuras/m3-*.json`; L-31, L-78.
- **Usar la 3C (B-fiel)** → desde −45,3 mV, ≥ 12 s (≥ 20 s con TEH1), sello a 0 mV o corriente; 100 y 125 pA (50 pA pendiente de §9); 3 s (60/40). Cifras en `informes/m3-estado-estacionario.md` (sello 2,184 nS / +98,9 pA para TEH1; Wang no llega) y protocolo en `informes/m3-lectura-tolerancias.md`; R1–R8 con `banco/f3/puntuacion_directa.js --m3 fiel`; L-69, L-77. *(No existe `figuras/m3-3C-protocolo.md`.)*
- **Puntuar en la red (A1, A2-r/m/g)** → `banco/f3/puntuacion_red.js` (`bloqueA_m3()`, siempre con desglose célula a célula); L-68.
- **Hacer una cuenta antes de cribar** → `ingenieria/m3_estacionario.js`, `m3_fcrit.js`, `m3_iv_wang.js` (célula entera, no solo el soma); MISION §4.9; L-77.
- **Poner una marca a un número** → origen Y uso (`roles/COMUN.md`); bloque «uso» de los `parametros.json` e `informes/m3-biologia-fase0.md` §1; L-70.
- **Montar o tocar un candidato** → `nucleo_v6/` (código, `CAMBIOS.md`) y `candidatos/<nombre>/` (solo parámetros); código congelado con trabajos en cola (MISION §4.14); L-65.
- **Saber con qué código salió un resultado** → huella en el JSON (`banco/huella.js`, 0.2) y `banco/manifiestos/<id>.json`; L-39.
- **Lanzar simulaciones / el PC no está** → `banco/turno.sh`; `remoto/remoto.py estado`; un trabajo perdido ahora FALLA (código 4, `ERROR cola` en `.sync/eventos.log`, 0.1); aviso a Alberto ya (MISION §5.4); L-74, L-75.
- **Decidir algo que cambia un protocolo** → casilla «decidido = hecho» en `ESTADO-3.md`; L-71.
- **Calibrar** → una línea en `ESTADO-3.md` («Calibraciones») ANTES; el dato no puede ser una exigencia (MISION §4.3).
- **Algo de la misión es imposible o choca con un dato** → una línea en MISION §9 (lo apunta el director); L-78.
- **Escribir una conclusión negativa** → las tres frases de MISION §4.12 con todas sus condiciones; L-76.
- **Algo parece de la red** → antes, quitar y poner la pieza de la neurona (MISION §4.10); luego a `entrega/full-v3/para-mision-4.md` (MISION §7; aún no existe). No se arregla aquí.
- **Dibujar el modelo encima del dato** → `entrega/full-v2/figuras/hacer_figuras.py` (0.9).
- **Hacer la tabla del sodio antes de una criba (regla 4.9)** → tramo a tramo y bajo el escalón (`ingenieria/m3_despues_montaje.js`, `m3_f2_tabla.js`), pliegue solo con residuo comprobado (`m3_pliegue_v2.js`); L-79.
- **Cambiar un programa compartido (`integrar.js`, `huella.js`…)** → correrlo entero en una prueba corta antes de lanzar; L-80.
- **Diseñar la membrana de F1** → `informes/m3-investigador-salman-pasivo.md` (dos tiempos 1,8 y 43 ms, R 46 MΩ, lineal; N7 y n10 no caben en Rm uniforme), `informes/m3-investigador-lecturas.md` (no hay Rm no uniforme ni inactivación lenta de Para medidas en neuronas de mosca), `m3-plan-2B-borrador.md` §1.
- **Repetir B-fiel** → `banco/m3/bfiel.js` y `banco/m3/ordenes_fase1.sh` (técnico); tabla por programa `banco/m3/tabla_fase1.js` → `banco/registros/m3/fase1.md`; rama `node banco/m3/rama_fase1.js`.
- **Algo es de la red** → borrador `entrega/full-v3/para-mision-4.md` (115447, il3LN6, freno, A3, olor, A4, choque de R), con su archivo por cifra.
- **Preparar la Fase 3** → `informes/m3-expediente-fase3.md` y `banco/m3/expedientes/fase3_*.json`; semillas 101–120 `_comprobar_`; L-85.
- **Cerrar una opción de F2 o comprobar estabilidad** → `informes/m3-f2-sodio.md` (§8–§11, autovalores), `informes/m3-revision-F2.md`; L-81, L-83.
- **Membrana (F1)** → `informes/m3-f1-membrana.md` (membrana A, `candidatos/f1s_margen`); `informes/m3-revision-F1.md`.
- **Ruido de un montaje** → `banco/m3/ruido_bfiel.json` (B-fiel con TTX), `SALMAN_SD_BASE_MV`; L-82.
- **Mirar el resultado final** → `entrega/full-v3/RESULTADO.md`, `tabla.md` (`regenerar.sh`, `resultados.sha256`, `archivos.json`), `parametros.json`, `figuras/`, `alternativas/`; elección en `informes/m3-eleccion-fase3.md`.
- **Lanzar muchas simulaciones a la vez** → como mucho 10 en el PC (`remoto/puente_pc.py`, `MAX_PC`); L-86.
- **Comparar o reproducir algo con ruido (B-fiel, A3-n)** → en la misma máquina; el trabajador local (servercasa) no da lo mismo bit a bit; `informes/m3-revision-trabajador.md`; L-87.
- **Informe a Alberto** → uno por fase, una página (MISION §5.9); L-08, L-26.

## 2a. Informes de la misión 3 (vigentes)
- `informes/ESTADO-3.md` — lo que vale hoy (≤ 2 páginas). `informes/DECISIONES-3.md` — rumbo (M3-NN).
- `informes/m3-reglas-calculo.md` — matemático, 0.5: `juicio.js`, `bootstrap.js` emparejado, `elegir.js`, R1–R8 y A2-r/m/g, juguetes 34/34; D emparejado +0,105.
- `informes/m3-tolerancias.md` — matemático, 0.5/0.8: σ_dato de cada exigencia y tabla «qué pieza produce cada rasgo».
- `informes/m3-estado-estacionario.md` — ingeniero, 0.7: sodio disponible en la zona (22,6 % a −45,3), sello/corriente de B-fiel, Wang inestable, predicción.
- `informes/m3-lectura-tolerancias.md` — lector, 0.8: σ de A2-m (9 Hz), R2, R3, R6, R8; protocolo de la Patchy, 50 pA ≈ 55 %, 3 s 60/40; R5 = 2 de 8 tras la mitad.
- `informes/m3-biologia-fase0.md` — biólogo, 0.6: etiquetas origen/uso, opinión sobre MISION §9, sello de la 3C ≈ 0,65–0,8 GΩ, predicción 1.2.
- `entrega/full-v2/figuras/*.svg` — banco, 0.9: traza v2 sobre la 3C (3 y 6 s), tasa de las 4 Full sobre S6E.

- `informes/m3-revision-fase0.md` — revisor: OK Fase 0; correcciones C1–C8; postura sobre las 4 líneas de §9; 3 bloqueos del plan de la Fase 1.
- `informes/m3-plan-fase1.md` — director: plan de la Fase 1 (§7, cambios tras la revisión, M3-03).
- `informes/m3-investigador-lecturas.md` — investigador: Para lenta, Rm no uniforme y potasios de reposo (ausencias en mosca; rebote de Nagel y Wilson 2016).
- `informes/m3-investigador-salman-pasivo.md` — investigador: lo pasivo de las 7 Full de Salman en bruto (objetivo de F1).
- `banco/registros/m3/fase1.md` (+ `.json`) — banco: tabla de la Fase 1 por programa.
- `informes/m3-rama-fase1.md` — matemático: NO PASA en las 14 condiciones; frase negativa con condiciones; predicción de recuentos tumbada.
- `informes/m3-prueba-decisiva.md` — biólogo (con ingeniero y matemático): resultado, por qué y las tres lecturas; anexo con las 14 filas, 1.2 y 1.3.
- `informes/m3-revision-fase1.md` — revisor: OK Fase 1, rama recalculada con programa propio; presupuesto 72/90; lección de la tabla por tramos.
- `informes/m3-plan-2B-borrador.md` — ingeniero: borrador de la 2B (F1-U/T/S, tabla de F2 (i)–(iv), F3, F4), a revisión.
- `informes/fase-0.md`, `informes/fase-1.md` — director: informes de una página a Alberto.

- `informes/m3-revision-plan-2B.md`, `informes/m3-plan-2B.md` — revisor e ingeniero: plan definitivo de la 2B (M3-05); el borrador es historia.
- `informes/m3-f1-membrana.md`, `informes/m3-revision-F1.md` — F1: membrana A; R6 refuta la conductancia cercana; τ rápida FALLA.
- `informes/m3-f2-sodio.md`, `informes/m3-revision-F2.md` — F2 (ii), (iii), (iv): frases de cierre y finalistas.
- `informes/m3-biologia-piezas-2B.md` — biólogo: firmas de las piezas de la 2B (membrana, sodio, KCNQ, A3-n).
- `informes/m3-f3-a3n.md` — F3: A3-n a medias (6–8 Hz en grupos).
- `informes/m3-plan-F4.md`, `informes/m3-revision-F3F4.md` — plan de F4 (56/90) y revisión de F3, F4 y el expediente.
- `informes/m3-expediente-fase3.md` — matemático: expediente de `elegir.js` (bloques, semillas, ⚪ 9 frente a 8).
- `entrega/full-v3/para-mision-4.md` — bibliotecario: borrador de lo que es de la red.

- `informes/m3-f4.md`, `informes/m3-revision-2B.md` — F4 (tabla A/B/C/D de los dos finalistas) y cierre de la 2B (M3-15).
- `informes/m3-eleccion-fase3.md`, `informes/m3-revision-eleccion.md` — matemático y revisor: veredicto de `elegir.js` con 20 semillas (M3-16).
- `informes/m3-biologia-mecanismo.md` — biólogo: reservas a la entrega, sin veto (M3-17).
- `informes/m3-revision-trabajador.md` — revisor: el trabajador local (servercasa), con 3 condiciones.
- `entrega/full-v3/` — la entrega: `RESULTADO.md`, `tabla.md`, `parametros.json`, `figuras/`, `pruebas/`, `para-mision-4.md`, `portar-al-motor-real.md`.

## 2b. Disparadores de la misión 2 (HISTORIA; valen solo si no chocan con la misión 3)
- **Empezar o reanudarte** → orden de `roles/COMUN.md`: MISION entera, tu papel, este catálogo, LECCIONES, METODO, PLAN-2, últimas 30 líneas de DIARIO.
- **Puntuar la parte aislada (B, D)** → `banco/f3/puntuacion_directa.js` ARREGLADA (commit 457904b: rasgos siempre sobre 6, corrientes 40/50/60 por separado, `--dur 3` para V4) e `informes/matematicas-puntuacion.md`; MISION §1.1 B y §1.2 (A > B > C > D); L-29, L-30, L-40. El archivo `banco/registros/fase3/puntuacion_directa_2026-11-26T19-43*.json` es la versión SIN arreglar (fase 1 puesto 12; arreglada, 15 de 53 o 29–31 con corrientes separadas). D se compara en ΔV desde la base previa (commit 73243aa, P2-52) con tolerancia √(e² + 0,36²) = 0,62 mV (D4 1,54) y se da también «D sin D11» (P2-63; `matematicas-puntuacion.md` §9); el centinela ±1e9 es dato que falta (P2-60). NO usar `puntuacion.js`, `matematicas-fase3-regla.md` ni `final.md`.
- **Puntuar en la red (A1–A4)** → `banco/f3/puntuacion_red.js` (P2-7, P2-11, P2-13, P2-61; 20 semillas entre finalistas, P2-33; pasar el archivo explícito, P2-47); tolerancias en `informes/matematicas-tolerancias.md` y `figuras/bmS6E_tolerancias.md`; A3 se mide desde el ARRANQUE del modelo, con olor de 2 s (P2-7, P2-11; L-44).
- **Puntuar contra Salman (C)** → `banco/f3/puntuacion_salman.py` (filtro Bessel de 1 kHz y 5 kHz, como el amplificador; banda [mín − ancho, máx + ancho] ± 1,4 mV con n = 2); datos `banco/salman_7full.json`; protocolo con −60 pA de mantenimiento y escalones de 500 ms (P2-10, P2-11); ≥ 10 semillas y calibrar «a través de la medida» (P2-37); L-42, L-43, L-53.
- **Cambiar la puntuación** → MISION §3.1 (3 modelos de juguete antes, y se apunta); L-29.
- **Poner una tolerancia o un filtro** → MISION §3.2; `informes/matematicas-tolerancias.md` (tabla A/R/C con origen; §5: «pasivo imposible» con V antes ± 0,36 mV y ΔV ± 0,5 mV, encargo al técnico en P2-15); L-31; `figuras/bm3C.md` §2.
- **Calibrar un número** → MISION §3.3: una línea en PLAN-2 §C antes de probar, dato que no sea de comprobación, margen biológico, ⚪; L-05. Salman: lo pasivo (τ, R) calibra; lo activo solo comprueba (P2-6).
- **Escribir una conclusión negativa o un informe a Alberto** → MISION §3.6 (tres frases) y §4 (una página por tanda); L-08, L-26; revisión obligatoria (MISION §4).
- **Probar un candidato en la red** → `entrega/full-v2/integrar.js` (`banco/turno.sh entrega/full-v2/integrar.js CANDIDATO=<carpeta> SEMILLA=… [OLOR_MS=1000|2000] FULL_TIPOS=b`; carpeta con `full.js` + `parametros.json`; referencias `candidatos/red-actual` y `candidatos/fase1`); `FULL_TIPOS=b` es la configuración de trabajo (P2-12). Referencia: `banco/registros/m2/referencia-red.md`; `banco/m2/x4_ref.js`, `x4_medir.py`.
- **Medir A4** → lista `informes/red-validacion-actual.md` (10 medidas; la 7 hay que remedirla); se juzga contra el dato real con su error, no contra la red de hoy (P2-13); las medidas sin dato solo informan («cambia, sin dato») y las lLN2F_a entran en la medida 5 (P2-17). Medidas 1–6 salen de X4; las 7–10 con `banco/m2/a4_bateria.js` (`FASES=RTAPL SUF=<nombre> [CANDIDATO=…]`; igual 99/99 a `al_noche/ret_1_fijo.log`), solo sobre el candidato final. Callar la Full empeora las medidas 4 y 5 (L-45).
- **Tocar la red** → `informes/tanda1-red.md` (§5: tanda 1b) y anexo `informes/ingenieria-tanda1.md` (`ingenieria/t1_red.js`); L-24, L-32, L-41. La red real `al_noche/` NO se toca; si hiciera falta: `propuesta-red.md` para Alberto (tanda 3).
- **Las LN de GABA grandes sobreexcitadas (il3LN6, lLN2F_a…)** → `tanda1-red.md` §5 (iii) (tasa frente a sinapsis de ORN en las 429 LN; corriente propia + R genérica); P2-19: propuesta de red de la TANDA 3 (R según tamaño o sin corriente propia, A4 de árbitro); P2-23 (repasar la Full final con esa red).
- **Cambiar la R de la Full o la entrada de la red para ganar A1/A2** → en este modelo «R alta + menos entrada = R baja»: solo cuenta entrada × R (R 430 con excitación × 0,107 = R 46); subir los ORN sube también el reposo (pico/reposo ≤ 3,2). A1/A2 no deciden la R: la decide C (P2-19 (ii); L-49).
- **Diseñar la Full de la tanda 2** → un integrador de umbral fijo no basta (τ 66, 28 y 10 ms; L-48): hace falta detector de cambio (V2, V3, V7) o entrada con más contraste (P2-19).
- **Calibrar el peso por sinapsis hacia LN (0,99 pA ⚪)** → margen biológico × 0,1 a × 3 (P2-22; `lecturas/epsc-ln.md`: no hay EPSC unitaria publicada; EPSC compuesto ORN→LN < 80 pA, Nagel y Wilson 2016); línea en PLAN-2 §C antes.
- **Datos que chocan entre laboratorios o exigencias** → orden de MISION §1.2: A > B > C (P2-22). A1 reforzada por Salman; A2–A3 con S6E; C se mide y el choque se declara en `RESULTADO.md` con cifras; no descarta un candidato que cumpla A y B, pero quien falle C no está «terminado» (P2-23); L-47.
- **Simular el protocolo de Salman (C)** → −60 pA como OFICIAL y 0 pA como sensibilidad, las dos siempre; no se elige la que encaje (P2-21). «Im_scaled» es voltaje (`lecturas/salman-7full.md` §2; L-46).
- **A1 con datos de Salman / registros continuos** → `lecturas/salman-continuos.md` (callan en reposo: 0,01 Hz en 583 s; subidas tipo olor sin marca ⚪ de 3–12 mV y casi sin disparos), `banco/salman_continuos.json`, `figuras/salman_continuos*.py`.
- **Escribir «cumple» en A1–A3** → P2-17 («compatible» solo para cribar; entre finalistas «sin decidir», nunca ✔), P2-18 (A2 con ≥ 16 semillas: cumple si el pico medido cae en 82–100 Hz, con su ± y la marca 82–85). A2 se informa además por célula: «✓ por la media, ✗ por célula» si es bimodal (P2-72); L-63.
- **Hablar de cuántas Full hay en la red** → decidido: solo las 4 LN2F_b (P2-12; `tanda1-red.md` §2.5).
- **Usar la zona de disparo a 200 µm** → REFUTADA por R6 (MISION §6; RE-04 §3.4); L-13 tachada.
- **Cimientos de la Full (R, τ, reposo, sello, Seki)** → `informes/biologia-veto-pasivo.md`, `biologia-veto-seki.md` (P2-26); `informes/biologia-choque-R.md`, `informes/ingenieria-choque-R.md` §4 (árbol limpio 49 768 µm²; P2-35 en suspenso → P2-38, P2-39); `motor3/tabla_subida.log`; `lecturas/salman-7full.md` §8 (sin salto instantáneo; la R sube con el tiempo); L-38, L-52.
- **V1, más Kdr** → `banco/registros/m2/v1.md` (60/150 a 40 pA: 5/6 sobre cimientos retirados, P2-34); en el árbol nuevo «subir Kdr no frena» (P2-51; L-54). Frase pendiente del revisor.
- **V2, cuello / zona** → `informes/ingenieria-v2.md` y `informes/revision2-v2.md` (frases (1)–(2) OK REVISOR; P2-40, P2-49); a 100 µm y por bandas: trasladada a V6; bandas con g_Na reescalado (sodio total igual) lanzadas 03:04, sin resultado (P2-58; L-51). `lecturas/zona-disparo.md`, `geometria-7178.md`.
- **V3, sodio desplazado** → CERRADA: `informes/matematicas-v3.md` (§4–§8; frases acotadas a los puntos corridos, P2-63), `biologia-v3-sodio.md`, `banco/registros/m2/v3/`; signo a la IZQUIERDA (P2-46); R4 y R6 tiran en contra (P2-55, P2-57). TEH1 completo: «no puede salir… con y sin TTX» (cuenta de estado estacionario, `matematicas/teh1_biestable.js`; P2-64, P2-65).
- **V4/V5, duración y corriente del escalón** → `figuras/bm3C.md` §7 (3 s más probable, ⚪ 60/40; V4 corre las dos; `puntuacion_directa.js --dur 3`); MISION §1 (40/50/60 pA por separado); `~/proyectos/mosca-lecturas/full_membrana/METODOS_FIG3C.md`; L-31 (no exigir las tres a la vez).
- **V6 (vía principal)** → `informes/biologia-v6.md` (plan y predicción), `banco/registros/m2/v6.md` (diagnóstico, criba, zonas, finalista), P2-31, P2-44, P2-45, P2-48, P2-51, P2-53, P2-54, P2-56, P2-58; candidatos `entrega/full-v2/candidatos/v6*`; presupuesto 100.
- **Datos de Salman** → `lecturas/salman-7full.md` (investigador: tabla pasiva y activa de las 7, protocolos, −60 pA), `figuras/salman_7full.md` (lector: comprobación independiente, `figuras/salman_activo.py`), `figuras/salman_abf_leer.py`, `banco/salman_7full.json`; PLAN-2 P2-4, P2-6, P2-10, P2-11, P2-14; los .abf en `descargas/` (fuera de git); L-42, L-43. Choque de R con la 3C: P2-14 (biólogo + V2 + V6).
- **V7, Full sencilla** → cerrada como respaldo (P2-76): `informes/biologia-v7.md`, `banco/registros/m2/v7.md` (callada pero sorda; θ0 no se mueve para encajar; P2-25, P2-32, P2-36).
- **V8, optimizador** → CERRADA 60/60: `informes/matematicas-v8.md` §4 (frase y requisito ⚪: falta un freno que dependa de los disparos), `banco/registros/m2/v8/`; mejor en A v8_t3_02 (red × 0,4: A2 98 Hz, 1 semilla; 41 disparos en la 3C), mejor en la 3C v8_t3_01 (6/6 repartido, 13–15 Hz en red); orden interno A1 + A2 → A3 continuo → 3C (P2-67).
- **V9, freno que depende de la actividad** → `informes/biologia-v9.md` (no hay K lento medido en LN de mosca; A > B), `informes/investigador-v9-abf.md` + `figuras/v9_abf.py` (en Salman el umbral sube y la altura baja 9–20 mV con el pico fijo, sin poso → gana A), `informes/ingenieria-a3.md` §8–§10 (criba, K 70, 20 semillas); P2-70–P2-73, P2-76; §C: `para_uso_K` calibrado con la ráfaga de S2A, τ 0,23 s de Wang 2013. Comprobación nueva en C: la altura baja 10–20 mV con el pico fijo. V9-A sobre v8_t3_02 no baja de 24 disparos. Presupuesto 50.
- **A3 / la meseta de la entrada** → `informes/ingenieria-a3.md` (§5–§10), `informes/biologia-meseta.md` (H1 corte ≥ 5 sinapsis, H2 cansancio, (a)/(b) ORN, (e) inhibición LN→Full), `figuras/bmS2A_forma.md`, `lecturas/barthmaron2023_2D.md` (13 Full: +14,5 ± 2,6 mV; ventana no escrita), `lecturas/nagel2016_5E.md` (corriente neta en LN ≈ 0 desde 0,5 s), `lecturas/nagel2016_6B.md`; `figuras/bmS6E_tolerancias.md` §7. Tumbadas: cansancio compatible con Nagel (+7,4 mV, P2-69), H1 sin corte (+4,4 mV, P2-75; sí reparte el pico entre las 4 Full), (b) ORN. A3 se ordena en continuo en V8 (P2-67); ninguna vía se cierra por A3 mientras la rama red siga abierta (P2-63 (f)); L-56, L-60.
- **Cansancio receptor→LN («deposito2»)** → MONTAJE OK (22:18) pero NO adoptado (P2-66 → P2-68 → P2-69): suelo 0,10 solo cabe en Nagel 6B con τ 3,15 s y f 0,74, y aun así la meseta pasiva llega a +7,4 mV (S2A +14…+16). Opciones `CANS_LN_SUELO`, `CANS_LN_TAU`, `CANS_LN_F` en `integrar.js`/`a4_bateria.js`; las corridas con él solo informan; L-50, L-61.
- **Peso LN exc → Full / propuesta de red** → `entrega/full-v2/propuesta-red.md` (× 0,4 calibrado con D13: Full callada, ruido 0,96 mV; A4 pareado con 3 semillas: medida 5 sin cambio, −0,04 ± 0,21 Hz) y `informes/revision2-propuesta-red.md`; opción `K_LNEXC_FULL` en `integrar.js`; con × 0,4 ninguna Full responde al olor: no sirve para juzgar A2 (P2-73). Candidato secundario: sin corte hacia las LN2F_b (`SIN_CORTE_FULL=1`, `motor2/datos_red/sin_corte_fullb.json`; P2-75). P2-50, P2-59, P2-69; L-57, L-62.
- **Arreglar la red (LN de GABA, espontánea de ORN)** → `informes/ingenieria-familia-red.md` (§6–§7), `lecturas/orn-espontanea-nativa.md` (10,5–12,6 Hz, no 8); P2-40–P2-43: no hay pieza con dato, no se propone; L-58, L-59.
- **Abrir una vía nueva o ampliar una rejilla** → MISION §2 T2, §3.7 (60 simulaciones por vía), §3.8 (diagnóstico de 2–5 antes); L-33, L-36; `banco/presupuesto.md`.
- **Cambiar un cimiento (frenos B–F, dos compartimentos…)** → R 630/605, τ 66, sello −46, bajón de Seki y número del freno A ya RETIRADOS (P2-26); MISION §3.4; `informes/biologia-supuestos.md`; RE-04 §3.2; L-38.
- **Usar datos de Seki** → solo informa (MISION §3.5); L-19; `lecturas/seki-protocolo.md`, `seki-tabla-vs-fig2.md`, `seki-detalle.md`.
- **Medir A2/A3 (S6E)** → MISION §1.1 A; `lecturas/s6ef-protocolo.md` (protocolo; las cifras ya están en la MISION, no hay sello).
- **Leer o digitalizar una figura** → L-01; `figuras/bm3C.json` (fuente única), `figuras/bm3C.md`.
- **Lanzar simulaciones** → `banco/turno.sh` (≤ 16 a la vez; motor 3 ≤ 8, 133–158 MB por proceso); `python3 remoto/remoto.py estado`; presupuesto `banco/presupuesto.md`; tabla `banco/registros/m2/TABLA.md`; L-25, L-39.
- **El PC se desconecta o pierde el latido** → `remoto/puente_pc.py` (caché de huellas en `.shas_cache.json`: el puente recarga el módulo en cada petición y recalculaba 229 MB; DIARIO 27/11 22:00); `python3 remoto/remoto.py estado`; L-64.
- **Crear o tocar un candidato** → las carpetas nuevas llevan solo `parametros.json` y un `full.js` que reexporta `candidatos/v6/full.js`; NO copiar `v6.js` (las 43 carpetas v6c_/v6t_/v6tz/v6d_ tenían copias viejas; unificado en 5132d34); L-65.
- **Saber con qué código salió un resultado** → `banco/manifiestos/<id>.json` (commit, script, parámetros, semillas, archivos) e `indice.jsonl`; `CAMBIOS-GIT.md` §Manifiesto.
- **Tocar el ruido** → L-15 (ojo E_n −98…−102, RE-03 M8), L-16; `informes/ingenieria-ruido-d17.md`, `informes/tecnico-ruido-conductancia.md`.
- **Proponer algo ya descartado (H1, H7b, H9–H13, ruido de red)** → L-17; `informes/FINAL.md`. Puede reabrirse con un motivo nuevo (MISION §3.4).
- **Pedir un artículo a Alberto** → antes, `~/proyectos/mosca-lecturas/texto/` y pregunta al bibliotecario (L-37). Gouwens y Wilson 2009 YA está.
- **Integrar la Full en la red / entregar** → MISION §1.3 (`entrega/full-v2/`: `full.js`, `parametros.json`, `RESULTADO.md`, `integrar.js` del técnico).
- **Aplicar algo al motor real** → solo Alberto (MISION §1.3.4); `informes/tecnico-motor-real-f3.md`; L-23.
- **Cambiar un archivo** → git, un commit por cambio, sin `.bak` (MISION §2 T0.1; `CAMBIOS-GIT.md`).

## 3. Misión 2: HISTORIA (los citan los resultados; `informes/PLAN-2.md` y `archivo/MISION-2.md` incluidos)
- `informes/PLAN-2.md` (P2-1…P2-76); `informes/tanda-0.md`; `informes/revision2-tanda0.md`, `revision2-tanda1.md`; `informes/tanda1-red.md` + `ingenieria-tanda1.md`; tanda 2: `revision2-tanda2.md`, `revision2-propuesta-red.md`, `entrega/full-v2/propuesta-red.md`, `biologia-v9.md`, `investigador-v9-abf.md`, `biologia-meseta.md`, `lecturas/nagel2016_6B.md`, `nagel2016_5E.md`, `barthmaron2023_2D.md`, `biologia-veto-pasivo.md`, `biologia-veto-seki.md`, `biologia-choque-R.md`, `ingenieria-choque-R.md`, `biologia-v6.md`, `biologia-v7.md`, `biologia-v3-sodio.md`, `ingenieria-v2.md`, `revision2-v2.md`, `ingenieria-familia-red.md`, `ingenieria-a3.md`, `matematicas-v3.md`, `matematicas-v8.md`, `lecturas/orn-espontanea-nativa.md`, `figuras/bmS2A_forma.md`, `banco/registros/m2/{v1,v6,v7}.md`, `v3/`, `v8/`; `lecturas/salman-continuos.md`; `lecturas/epsc-ln.md`; `informes/red-validacion-actual.md`; `informes/matematicas-puntuacion.md`; `informes/matematicas-tolerancias.md`; `lecturas/salman-7full.md`; `figuras/salman_7full.md`; `figuras/bmS6E_tolerancias.md`; `figuras/bm3C.md` §7; `banco/registros/m2/` (`referencia-red.md`, `TABLA.md`).

## 3b. Misión 1: lo que seguía vigente en la misión 2 (HISTORIA; `figuras/bm3C.*` sigue siendo la lectura de la 3C)
- `figuras/bm3C.md` y `bm3C.json`: lectura cerrada de la 3C (8 disparos, D4, alturas 27,5–30,7 mV en el soma).
- `informes/biologia-supuestos.md`: los supuestos frágiles (sello, R, τ, estado de la célula). Base de MISION §3.4.
- Juntas finales: `informes/biologia-junta-final.md` (5 datos para Wilson), `informes/matematicas-junta-final.md`, `informes/ingenieria-junta-final.md` — vigentes como diagnóstico; sus recomendaciones de «cerrar con entrega honesta» y «otra ronda no» son historia.
- Diagnósticos del ingeniero: `ingenieria-junta-final.md` (bloqueo por despolarización), `ingenieria-motor3-excitabilidad.md`, `ingenieria-motor3.md` (árbol, Rm 376 kΩ·cm² necesaria), `ingenieria-ruido-d17.md`; cuentas de servilleta `ingenieria-sistema.md`, `ingenieria-precision.md`, `ingenieria-diagnostico.md`.
- Lecturas del investigador (`lecturas/*.md`): datos con su origen; valen salvo lo de «examen sellado».
- Banco y motores: `banco/` (turno, f3red, puntuacion_directa), `motor2/`, `motor3/`, `motor/`; `banco/registros/fase3/x4.md` (referencia en red).
- `informes/tecnico-motor-real-f3.md` (órdenes para el motor real, solo con Alberto) y `METODO.md`.

## 4. Misión 1: HISTORIA (no se lee salvo que esto te mande)
- **Plan y adendas:** `informes/PLAN.md` (§1–§14.54), `PLAN-s13-congelado.md`, `banco/examen/reglas/*` (adendas), `informes/revision-01…62` (visados de la misión 1), traspasos `traspaso-*.md`, `pendiente-para-director.md`, `manana-23.md`, `ronda-3/4/5-6-noche.md`.
- **Puntuación vieja:** `matematicas-fase3-regla.md` (suelo −4,1 y gdl), `matematicas-fase2-regla.md`, `puntuacion.md`, `banco/f3/puntuacion.js`, `banco/registros/fase3/final.md`, `tabla-dianas.md` v3 (las exigencias son ahora MISION §1.1). Contradicen MISION §3.1–§3.2.
- **Entrega de la misión 1:** `informes/ENTREGA-FULL.md` (la fase 1 «no vale», MISION §6; su «no se puede con los datos publicados» incumple §3.6), `entrega-5-datos-y-pdf.md` y `pdf-pendientes-f3.md` (piden Gouwens 2009, que ya está; el correo a Wilson está enviado, MISION §6).
- **Examen sellado:** `banco/examen/` (X1–X5, R1) y `lecturas/examen-seki-salman.md`: en la misión 2 no hay sello; Salman es calibración + C.
- **Hipótesis descartadas** (porqué en L-17): `h1-geometria`, `h7b-fuga-k`, `h7c-diseno`, `h10-motor`, `h12-motor`, `f-c-suelo`, `h13-diseno`, `ruido-conductancia`. Descriptivos: `f-c-partida`, `biologia-fase2`, `biologia-fase3-A`, `biologia-ronda4`, `biologia-adaptacion`.
- **Fases 1–2:** `FINAL.md` (lista de supuestos e hipótesis caídas, útil), `fase2-informe.md`, `ingenieria-fase2*.md`, `matematicas-{contabilidad,criterios,dinamica,fase2-bloqueo,fase2-nap-s}.md`, `banco-ronda{4,5,6}-*.md`, `parches-fase2-lista.md`, `ingenieria-ronda4.md`, `ingenieria-ronda5.md`, `mapa-motor.md`, `segmento-motor.md`, `fuga-calculada.md`, logs.
- **Gobierno de la misión 1:** `archivo/MISION-1.md`, `archivo/mision-1/` (CLAUDE, DIRECTOR-SESION, METODO y roles viejos). Copias `.bak`: `archivo/copias/<carpeta>/` (fuera de git).

## 5b. Revisión externa 2 (28/11; base de la misión 3, MISION §1 S1–S22)
- `01-auditoria-fable.md` — auditor: A2 mezcla una muda con tres que se pasan (§5.1); el 5/6 de la 3C depende de tres decisiones y B-fiel sin hacer (§5.2); red cerrada antes de tiempo (§5.3); la tanda 3 no hizo lo pedido (§5.4); il3LN6 de Salman, dato débil (§5.5).
- `02-juez-matematico.md` (+ `-a2.js`, `-d.js`, `-sodio.js`, solo leen) — D emparejado: gana V9-A (§3.1); A2 con IC a los dos lados (§3.2); la 3C en otro estado y el sodio a −45,3 (§3.3); 1–3 semillas en todo o nada (§3.4); alcance del «no puede» de TEH1 (§3.5); bandas más anchas que el dato (§3.7).
- `03-juez-ingeniero.md` (+ `-3c45.js` sin ejecutar, `-entradas.js`) — cada Full es un interruptor (M1); TEH1-s corta la ráfaga y choca con la 3C real (M2); la «fuga de pipeta» no lo es (M3); A4 no juzga a la Full (M4); el × 0,4 mezcla cosas (M5); Kdr 150 ⚪ (M8).
- `04-juez-biologo.md` — la 3C desde otro estado (§3.1); TEH1-s quimera mal etiquetada (§3.2); C sin la corrección (§3.3); una Full muda no es biológica (§3.4); X4 no es el olor de S6E (§3.6); la 3C usó 50/75/100/125 pA (§3.8); C con n = 2 (§3.9).
- `05-juez-programador.md` — D mal desempatado (§3.1); prueba de 6 s huérfana (§3.2); A4 de otro modelo y una medida fuera (§3.3); huellas incompletas (§3.4); tabla sin regenerar (§3.5); entrega no autónoma (§3.7).
- `06-juez-generalista-fable.md` — la entrega no sirve para decidir (§3.1); tanda 3 con prisa (§3.2); el fondo es la red (§3.3); 18 h esperando al PC (§3.4); defectos de diseño de la misión (§3.5); director deprisa (§3.6); revisor en las frases (§3.7); burocracia (§3.8).

## 5. Revisión externa 1 (26/11; base de la misión 2, HISTORIA)
- `01-auditoria-fable.md` — auditor: la ronda 6 no corrió los de más potasio (§3.1); filtro pasivo a 0,001 mV y 3 corrientes (§3.2); zona tras el cuello sin probar (§3.4); vías cerradas con poca prueba (§3.7).
- `02-juez-matematico.md` — el suelo iguala 1 y 39 disparos (§3.1); sesgo de ≈ 2 puntos por el reposo (§3.2); «no se puede» no demostrado (§3.6); propone «¿qué tendría que ser verdad?» (§4).
- `02-juez-matematico-recalculo.js` — recálculo de la puntuación vieja con remuestreo de semillas (`F1REPOSO=1`, `SUELO=-6.9`); no simula.
- `03-juez-ingeniero.md` — problema de identificación, no de falta de datos: el registro pide sodio desplazado (M1); altura en soma fuera de la decisión (M2); la red es el cuello de botella (M4); ruido no físico (M8); bordes de malla (M9).
- `04-juez-biologo.md` — objetivo mal puesto (copiar una traza, §3.1); R 630/τ 66/sello incompatibles con la anatomía (§3.2); Salman sellado sin abrir (§3.3); 200 µm refutada (§3.4); 8 Full en la red frente a 4 (§3.7).
- `05-juez-programador.md` — código y cuentas correctos y repetibles; prueba en red tardía (§3.2); sesgos de la puntuación (§3.3); reproducibilidad: sin git, 801 .bak, archivo pisado (§3.4); propone «primero la red, después método automático» (§4).
- `06-juez-generalista-fable.md` — encargo inalcanzable (§3.1); supuestos cerrados por la misión (§3.2); red el último día (§3.4); diagnóstico tarde (§3.5); más datos guardados que usados (§3.7); burocracia (§3.8); escalera de criterios (§5.5).

## 6. Decisiones de Alberto (sus palabras valen más)
- 28/11: encarga la revisión externa 2 e instala la misión 3, fija (DIARIO 17:23); lo imposible va a MISION §9.
- 21/11: «¿dónde está su iniciativa propia?» → el equipo decide lo técnico (CLAUDE.md; MISION §4).
- 22/11: simulaciones SIEMPRE en su PC; pizarra siempre al día (L-25, L-27).
- 23/11 00:33: «hacer TODO LO QUE NECESITÉIS… sin inventar datos»; si un motor no sirve, otro (MISION §7).
- 26/11: encarga la revisión externa y la puntuación directa (cabecera de `puntuacion_directa.js`); instala la misión 2 (DIARIO 21:09). La misión 2 la cambia solo él.

## 7. Huecos de la misión 3 (entrega en revisión)
1. ~~`presupuesto.js` no existía~~ (hecho, con subtopes). 2. ~~R5 tercio frente a mitad~~ (M3-03: tras la mitad = 2).
3. `entrega/full-v3/para-mision-4.md`: el biólogo puso al día §1 y §7 con la Fase 3 (03/12 22:10). Faltan en §6 las cifras de A4 7–10 de F4 (`informes/m3-f4.md`).
4. `figuras/m3-3C-protocolo.md` (citado en `roles/bibliotecario.md`) no existe; el protocolo está en `m3-lectura-tolerancias.md` y `m3-estado-estacionario.md`.
5. Pizarra: la predicción del ingeniero (`n-20261128-1739`) sigue «abierta» aunque quedó tumbada; el arreglo de `integrar.js` (técnico, 19:17) no tiene nota.
6. Casillas 2–7 de `ESTADO-3.md` sin archivo puesto por el banco.

## 7b. Huecos de la misión 2 (cierre de la tanda 2; HISTORIA)
- Cerrados: `TABLA.md` y `presupuesto.md` al día (banco, 09:39); frases negativas acotadas (P2-63); igualdad de deposito2 (MONTAJE OK 22:18).
1. **PLAN-2 §C desfasado:** las líneas del cansancio (P2-62 y «22:50, P2-68») no llevan «[RETIRADA/DESCARTADA por P2-69]», y la del peso LN exc → Full sigue diciendo × 0,24 (ahora × 0,4, P2-66).
2. **PLAN-2 desordenado en el tiempo:** P2-69 (22:40) va tras P2-68 (22:50) y P2-75 (23:25) tras P2-74 (23:30); P2-63 en adelante va en viñetas, no en apartados `###`.
3. **P2-74 (1), clase de los pares de 1–4 sinapsis hacia la 7178** (investigador): sin informe (no existe `investigador-corte`); solo está `sin_corte_fullb.json` del técnico.
4. **Hipótesis (e) de la meseta** (inhibición LN→Full, amperímetro lanzado 23:19): sin resultado.
5. **C fuera en todos los candidatos** (F–I con demasiados disparos): nadie lo tiene asignado aún para la tanda 3, salvo la frase de P2-76.
6. Clasificación de los 53 sin JSON con nombre único; A4 medida 7 sin remedir.
