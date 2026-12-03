# LECCIONES del Equipo Full

*Mantiene el bibliotecario. Primera pasada: 25/11/2026 (misión 1: DIARIO hasta 23/11 17:27, PLAN hasta §14.52, revisiones 01–62). Segunda pasada: 26/11/2026 21:17, tanda 0 de la misión 2, a la luz de `revision-externa/01…06` y `MISION.md`. Numeración fija: una lección falsa se tacha (~~así~~) con su porqué, no se borra. Las nuevas de método son L-29…L-39 (sección D, revisión externa) y L-40…L-49 (sección E, tandas 0 y 1) y L-50…L-66 (sección F, tanda 2) y L-67…L-78 (sección G, revisión externa 2 y Fase 0 de la misión 3, 28/11) y L-79…L-80 (sección H, Fase 1) y L-81…L-85 (sección I, Fase 2B) y L-86…L-88 (sección J, Fase 3; resumen en §0) (tanda 2: 2.ª pasada 27/11 23:21; pasada del 27/11 09:37); pasada de cierre del 26/11 21:58). Cada una dice dónde aplica y se cita en `CATALOGO.md`.*
*Si una lección contradice `MISION.md`, manda la misión (COMUN: «una regla de la misión 1 que contradiga la misión 2 no vale»).*
*Siglas: 3C = Fig. 3C de Barth-Maron 2023; RE-0x = `revision-externa/0x-*.md`; D7 = primer disparo; D10 = nº de disparos; D17 = disparos en reposo; LL = log-verosimilitud (puntuación); gdl = grados de libertad; ⚪ = supuesto.*

## 0. Resumen para la misión 3 (lo vigente; una línea cada una)

*Bibliotecario, 28/11/2026 (Fase 0, 0.10). Detalle y fuentes, abajo. Si choca con MISION.md, manda la misión.*

- **Comparar y contar:** L-67 emparejado si hay semillas comunes · L-68 media con desglose por célula, y decide · L-73/L-62 nunca 1 semilla (≥ 3 emparejadas).
- **Protocolo:** L-69 replicar el estado de la célula (−45,3 mV), no solo el estímulo · L-77 el soma no es la zona: cuenta en la célula entera.
- **Marcas:** L-70 origen Y uso (🟢 solo en las mismas condiciones) · L-50 un ajuste vale en su rango · L-61 calibración contra el dato de la pieza.
- **Decidido = hecho:** L-71 se comprueba en el JSON · L-39 resultado rehacible (nombre único, commit, huella de todo el código).
- **Cerrar vías:** L-72 nunca con 1 valor en el borde · L-33 nada que pasa se queda sin correr · L-76 negativas con todas sus condiciones.
- **Entregar:** L-74 sin trabajos perdidos ni prisa · L-75 avisar a Alberto en cuanto el PC no está · L-64 si el PC pierde latido, buscar trabajo repetido.
- **Exigencias:** L-78 comprobarlas contra el dato antes de correr (si chocan, §9) · L-31 tolerancia = error del dato · L-55 un rasgo blando aprueba formas malas.
- L-01 figuras con la misma regla (centro del trazo) y dos métodos.
- L-04 apartarse de una regla solo con sus 4 condiciones · L-05 recortar un margen mirando la diana es un parche.
- L-08 informes a Alberto sin pasar de los datos · L-26 sin preguntas técnicas · L-27 pizarra en el momento.
- L-10 y L-36 la cuenta barata (teoría, diagnóstico) antes que la malla.
- L-29 y L-40 toda puntuación nueva pasa por los juguetes; «no medible» = no cumple.
- L-30 mismas dianas para todos · L-35 no desempatar con diferencias menores que su error.
- L-37 lo que hay en la biblioteca no se pide.
- L-38 un fallo de más de 3 márgenes refuta (hoy |z| > 3, MISION §4.4) · cimientos heredados no son intocables.
- L-41, L-49 y L-57 en la red cuenta entrada × R; el reposo lo pone la entrada, el pico la neurona.
- L-42, L-43 y L-46 registro en bruto, mismo protocolo y filtro; un canal se identifica por lo que mide.
- L-44 el origen del tiempo es parte del dato.
- L-45 «no empeorar» se mide contra el dato real, no contra la red de hoy.
- L-47 choque entre laboratorios: manda el orden de la misión, no el dato que conviene.
- L-48 un integrador de umbral fijo no da A1 + A2 · L-60 el choque entre pruebas define la pieza que falta.
- L-51 al probar «dónde», dejar igual «cuánto» · L-52 lo que deja libre un despeje, contra su rango biológico.
- L-53 el ruido sesga lo pasivo: ≥ 10 semillas, calibrar a través de la medida.
- L-54 más Kdr no frena (sube los disparos); «ráfaga y silencio» no es la forma real.
- L-56 si todos fallan igual, mirar antes la entrada · L-58 un error puede compensar otro.
- L-59 un número resumen se comprueba con su ponderación.
- L-63 la media esconde el todo o nada (ver L-68).
- L-65 una sola copia del código (`nucleo_v6/`) · L-66 el registro en bruto puede decidir entre mecanismos.
- Física ya probada (consultar antes de repetir): L-11, L-14–L-19, L-21, L-23, L-24.
- **Fase 1:** L-79 la tabla de sodio tramo a tramo y bajo el escalón (y pliegue solo con residuo comprobado) · L-80 un cambio en código compartido se corre entero antes de lanzar.
- **Fase 2B:** L-81 cumplir la regla no basta: mirar la forma (ráfaga fija) · L-82 primero el ruido del montaje · L-83 autovalores cierran vías sin corridas · L-84 lo determinista no decide sin ruido y semillas · L-85 expediente fijado antes de las semillas nuevas.
- **Fase 3:** L-86 no saturar el PC (≤ 10 a la vez) · L-87 con ruido, una comparación en una sola máquina · L-88 «el que menos falla» no es «el que reproduce».
- **Tachadas:** L-02, L-07 (en parte), L-09, L-12, L-13, L-20, L-22, L-28. **En parte por la misión 3:** L-40 (40/50/60 pA sin base), L-55 (R5 sí cambia: R7), L-63 (el desglose decide, no solo informa).

## A. Método (parches cazados y errores de procedimiento)

**L-01. Las figuras se leen SIEMPRE con la misma regla (centro del trazo), y con dos métodos independientes.** El 592 MΩ salió del borde de abajo del trazo (−24,4); por el centro (−23,4) la R es 605–619 MΩ. La 2.ª lectura (JPEG) y la lectura vectorial descubrieron que el 8.º evento (5,98 s) es un disparo: son 8, no 7. Fuente: revisión 03 §1.4; PLAN §8, §10.8, §10.12; revisiones 08–09. Aplica a: lector, banco, director.

~~**L-02. La regla de decisión se escribe y se congela (con sha) ANTES de simular; si se escribe o se cambia viendo resultados, se declara y se cobra en gdl.** Casos: H8 v3 escrita tras fallar V1–V8 (rev. 16); elegir la ronda 3c, la distancia de 200 µm y DmNav15 mirando la 3C cuestan + ln 2, + ln 3 y + ln 33 (PLAN §14.36, §14.42, §14.43; rev. 54–56); ronda 6 + ln 2 (§14.50). Aplica a: matemático, director, revisor.~~
  **Tachada en parte (misión 2, 26/11):** la parte «se congela con sha y se cobra en gdl (+ ln k)» queda fuera: las penalizaciones no tienen escala calibrada (RE-02 §3.3) y la misión prohíbe penalizaciones inventadas y adendas (MISION §3.1, §4). Lo que sigue en pie: la predicción y el criterio se escriben ANTES de probar (METODO §1; nota `hipotesis` en la pizarra), y calibrar se declara en una línea de PLAN-2 §C (MISION §3.3).

**L-03. «Igual para todos» no es «sin sesgo»: una regla que ablanda una diana favorece a quien la falla.** La adenda 5 (D17 puntúa en vez de excluir) favorecía al motor 2 frente a la fase 1; el revisor la corrigió: D17 sigue excluyendo salvo que fallen todos (adenda 5b). Fuente: rev. 48; PLAN §14.22–§14.24. Aplica a: matemático, revisor.

**L-04. Apartarse de una regla escrita solo es legítimo si se cumplen las cuatro condiciones:** el defecto se ve sin mirar el resultado; la razón es independiente de que el resultado convenga; se declara; lo que la sustituye es igual de exigente y se propaga. Caso: saltos «= artefacto I·Ra» (Ra ≈ 280 MΩ, imposible con pipetas de 6–10 MΩ). Fuente: rev. 27–28; PLAN §12.36, §12.40. Aplica a: director, revisor.

**L-05. Recortar un margen mirando una diana es un parche disfrazado.** El margen del sodio persistente P se recortó porque «con P ≥ 0,015 se perdía D7» y dejaba fuera los valores medidos (10 % y 20,5 %). Fuente: rev. 33 (corrección 1); PLAN §13.6. Aplica a: matemático, biólogo, revisor.

**L-06. Un dato queda «gastado» si se elige por su tamaño, no solo por su signo; hay que apuntar qué queda ciego.** El cociente D13/D6 queda gastado para H7 (rev. 10); la reserva sellada R1 se abre UNA sola vez, con un candidato cerrado (rev. 13); al cierre de la fase 1 quedaban unos 10 datos gastados y ≈ 6 comprobaciones de verdad (FINAL.md). Aplica a: director, banco, matemático.

~~**L-07. Ningún experimento corre sin «MONTAJE OK» del revisor sobre los sha exactos, y la igualdad (todo apagado = bit a bit igual) se repite si la copia cambia después.** El banco lanzó la malla distal (23/11 11:39) sin MONTAJE OK y sus resultados fueron «provisionales» hasta la revisión 57; el IGUALDAD_OK de las 23:00 del 21/11 era anterior a cambios de las 23:02 (rev. 03 §3). Fuente: DIARIO 23/11 11:39–11:41; rev. 03, 57. Aplica a: banco, técnico, ingeniero.~~
  **Tachada en parte (misión 2, 26/11):** el «MONTAJE OK del revisor por cada experimento» lo sustituye una revisión por tanda (MISION §4) y el commit de git con la versión exacta (MISION §2 T0.1; RE-05 §3.4). Sigue valiendo: si la copia cambia, la prueba de igualdad (todo apagado = bit a bit igual) se repite.

**L-08. Los informes para Alberto no pueden ir más allá de los datos.** Corregidas en informes: «todas las piezas con datos medidos» → «las que hemos encontrado»; «sin ajustar nada» → «sin ajustar con las dianas de comprobación»; «confirma que falta un dato» → «con ESTAS piezas y suposiciones no sale» (puede faltar una pieza o una suposición de la 3C). Fuente: rev. 30 (6–8 frases), 32, 38 (8 correcciones). Aplica a: director, revisor.
  **Misión 2:** reforzada por las tres frases de MISION §3.6. La entrega del 26/11 la incumplió al dar por demostrado «no se puede con los datos publicados» (RE-02 §3.6; RE-06 §3.6).

~~**L-09. La independencia del examen sellado se protege.** El matemático abrió las fichas `.md` de `banco/examen/` (22/11 12:47); el revisor dictaminó que no anula el examen pero «contamina» lo que escribió sabiendo las cifras; el banco certifica a ciegas. Nadie abre el examen sin dejarlo en el DIARIO. Fuente: DIARIO 12:47, 13:03; rev. 33 §3. Aplica a: todos.~~
  **Tachada (misión 2, 26/11):** en la misión 2 no hay examen sellado: los datos de Salman pasan a ser de calibración y de la comprobación C (MISION §1.1 C, §2 T0.2). Sellarlos dejó sin usar la mejor fuente de datos de la Full (RE-04 §3.3; RE-06 §3.7). Ver L-37.

**L-10. Cuando teoría y experimento no cuadran, el orden no se salta (METODO §2.1):** teoría, experimento, y solo entonces «falta algo». Alberto propuso comprobar el equilibrio a −45 mV (22/11 22:15); se probó y apenas cambió, y se le contó el resultado. Fuente: chat 22/11 22:15–22:17; fase2-informe.md. Aplica a: director, todos.

## B. Física de la Full (lo que se probó y cayó; no repetir sin motivo nuevo)

**L-11. La fase 1 (motor de umbral) gana por puntuación pero NO es entregable:** D7 a 2 ms (real 0,17 s), 39 disparos (real 8), sin pausa, meseta −28,7 (real −23,6). La puntuación sola no decide: manda el criterio de entrega §14.33. Fuente: PLAN §14.31, §14.39, §14.47–§14.48. Aplica a: banco, director.
  **Misión 2:** confirmada: la fase 1 no vale (39 disparos, primero a 0,002 s; puesto 12 de 53 con la puntuación directa; MISION §6).

~~**L-12. Con las curvas de sodio medidas (Wang, Ping, O'Dowd), en la meseta de −24 mV el sodio está inactivado y la zona actual del motor 3 no dispara nunca; con más sodio disponible el pasivo de la 3C a 40 pA se hace imposible.** No repetir mallas de g_Na en la zona actual: ronda 3b, 0 disparos en 240 semillas; ronda 3c, 15 candidatos sin pasivo; DmNav15 sin candidatos. Fuente: PLAN §14.34, §14.37–§14.39, §14.45; ingenieria-motor3-excitabilidad.md. Aplica a: ingeniero, matemático, banco.~~
  **Tachada (misión 2, 26/11):** la pared «más sodio ⇒ pasivo imposible» descansa en un filtro con tolerancia de 0,001 mV y que exigía 40, 50 y 60 pA a la vez (ver L-20, L-31); es «real en lo grueso» (RE-02 §3.4) pero no está demostrada, y las curvas de sodio (ovocito, neuronas embrionarias) no son intocables: desplazamientos de 5–10 mV son corrientes (RE-01 §3.7; RE-03 M1). La vía V3 (sodio desplazado) es obligatoria (MISION §2 T2).

~~**L-13. Solo una zona de disparo DISTAL (≈ 200 µm) da disparo en la 3C con datos medidos (1 disparo, 0,20 s), y es ⚪: la distancia se eligió por cálculo, sin dato anatómico.** 150 µm solo sirve con Ping×TEH1; 250 µm es malo. Con la zona distal, la anchura de Seki no se puede medir (disparo pequeño en el soma, término de anchura al suelo −4,1 y empates). Fuente: PLAN §14.40, §14.42, §14.44, §14.46; rev. 55. Aplica a: ingeniero, banco, director (la entrega lo dice en primer plano).~~
  **Tachada (misión 2, 26/11):** REFUTADA por R6: a 200 µm el disparo llega al soma con ≈ 1 mV y la real da ≈ 28 mV (MISION §6; RE-04 §3.4; regla de MISION §3.4: falla por más de 3 veces su margen).

**L-14. El 1 solo disparo del r4 es un bloqueo por despolarización (h ≈ 0,06 a −23 mV), no falta de A ni de s: falta potasio que no se inactive.** Con g_Kdr 90–150 el pasivo sigue posible y salen 2–7 disparos. Es la ronda 6 (la última), pendiente de su final. Fuente: ingenieria-junta-final.md; PLAN §14.49. Aplica a: banco, matemático.
  **Misión 2:** la ronda 6 NO probó lo que buscaba: el desempate mandó a la final 60/90 y 60/60 (los de menos potasio); 60/150, 60/250 y 70/250 pasaron los filtros y nunca se corrieron en la 3C (RE-01 §3.1). Es la vía V1.
  **Tanda 2:** en el árbol nuevo (V6) subir Kdr NO frena: sube los disparos (P2-51). Ver L-54.

**L-15. El ruido de corriente fija calibrado en la meseta está mal escalado en reposo** (sd 12,8 mV en el motor 2 con Rin 1 472 MΩ; el real va al revés, D13/D6 = 0,71): D17 fallaba por el ruido, no por el reposo. Se adoptó ruido de CONDUCTANCIA, igual para todos. Fuente: ingenieria-ruido-d17.md; PLAN §14.25–§14.27; rev. 49–50. Aplica a: ingeniero, técnico.
  **Misión 2:** ojo: el potencial de inversión del ruido de conductancia salió en −98…−102 mV, fuera del margen propio (−90…0) y por debajo del potasio: «ruido no físico» (RE-03 M8).

**L-16. El ruido sináptico en las ramas (ronda 5, R) hace disparar antes del escalón en el 37 % de las semillas y τ 20 ms queda en el borde; con las primarias conductoras (C) el pasivo es imposible en 8/8.** No repetir con la misma densidad. Fuente: PLAN §14.48; ingenieria-ronda5.md. Aplica a: ingeniero, banco.
  **Misión 2:** la variante C solo se probó con la misma densidad que la zona (8 puntos); densidades menores (10–30 %) quedan sin correr (RE-01 §3.7).

**L-17. Descartadas con su porqué:** H1 con la forma medida (el tallo va pegado al cuerpo en lo lento); H7b (el canal medido casi no hace ruido; Seki queda por debajo); H9 (la corrección de Seki es −13,8, casi igual); H10 (la red necesitaría 3–10 veces la conductancia de la célula, 0 de 36 combinaciones); H11 calcio T (en las PN de mosca frena las ráfagas); H12 (cumple 1 de 56, sub-malla central 0 de 16); H13 (no apoyada: 1 de 12, centrales 0 de 4). Fuente: FINAL.md; PLAN §10.16, §11.6, §12.13, §12.45, §12.51. Aplica a: biólogo, director.

**L-18. Una sola pieza A no da las dos frecuencias de Seki (inicial pide A ≈ 2 nS, tardía 6–20): hacen falta al menos dos escalas de tiempo.** A = 2 nS calibrada con la curva inicial de Seki (χ² 3,9–4,7). En la competición la A de dos velocidades solo ayuda un poco. Fuente: PLAN §12.23, §14.2; manana-23.md. Aplica a: biólogo, matemático.
  **Misión 2:** la A se calibró con Seki; en la misión 2 Seki es secundario (MISION §3.5) y los frenos A, B, C, E y F se pueden cambiar (§3.4).

**L-19. Calibrar con Seki supone «la célula de Seki es la Full», el supuesto más frágil.** La tabla de Seki (umbral −22,2) y su Fig. 2 (disparos desde −35) NO se contradicen: comparan cosas distintas (umbral de la célula media frente a media interpolada de 6 células con umbrales dispersos; DE 7,9). Fuente: FINAL.md; rev. 22–23; PLAN §12.19. Aplica a: investigador, banco.
  **Misión 2:** Seki es otra clase de neurona: informa, pero no filtra ni elige candidatos (MISION §3.5; RE-04 §3.9).

~~**L-20. El ajuste pasivo a 40 pA es un filtro duro:** de 194 casos 175 no tienen solución (114 V antes salta, 50 ningún sello, 11 ΔV salta); no gastar corridas del árbol (≈ 1 h por tanda) en candidatos sin pasivo posible. Fuente: PLAN §14.21, §14.37–§14.38. Aplica a: banco, técnico.~~
  **Tachada (misión 2, 26/11):** el filtro exigía clavar el voltaje de antes y la subida con ≤ 0,001 mV (`motor3/full3.js:257, 280`; `motor2/full2.js:416–423`) con un dato leído a ± 0,25–0,36 mV, y con tres corrientes a la vez; de 114 eliminados por «salto», 41 saltaban ≤ 0,5 mV y 22 ≤ 0,05 mV (RE-01 §3.2; RE-02 §3.4). No mide la física: ver L-31.

**L-21. `Neurona.estacionario()` de full2.js podía no converger sin avisar (B1: −73/−73/−65 mV con residuo de 2–14 pA).** Se arregló con error explícito; el reposo libre viejo era falso en 46 de 332 puntos; se rehizo la etapa 0 y el reposo de B1 queda en −46,0/−45,8/−62,0. Ante un reposo raro: comprobar convergencia y listar la repetición «por error de montaje» fuera del tope. Fuente: PLAN §14.16–§14.19; rev. 44, 47. Aplica a: técnico, banco.

~~**L-22. Con LL empatada (suelo −4,1) hace falta un desempate escrito y marcado ⚪:** umbral más cercano a −36 y luego menor g_Na (PLAN §14.44); g_r se recalibra con Seki en cada finalista, no se copia (§14.13, §14.50). Aplica a: matemático, banco.~~
  **Tachada (misión 2, 26/11):** desempatar por décimas de umbral frente a una dispersión real de 7,9 mV decidió por ruido, y la regla se improvisó viendo el empate (RE-01 §3.1, §3.8). En la misión 2 el desempate es la distancia de `puntuacion_directa.js` (MISION §1.1 D). Ver L-35.

**L-23. El «error (b)» del motor real (doble inactivación del sodio) NO existe en él:** era de la opción `segmento.dibujar` de nuestra copia (arreglado el 21/11). El arreglo (a) (B y E en nS fijos) es opcional y no cambia nada en la red hasta que su configuración pase a A.nS, B.nS y E.nS. Fuente: rev. 42; PLAN §14.9. Aplica a: técnico, director.

**L-24. En la red actual las Full dan 26–46 Hz en reposo y 105–290 Hz de pico con olor, igual con el motor real que con el candidato:** la comprobación «reposo ≈ 0 Hz, olor 84–100 Hz» no se cumple hoy, por la red y no por estos arreglos. Fuente: PLAN §14.9. Aplica a: técnico, director.
  **Misión 2:** el hecho se confirma, pero la causa NO es la red: es la ganancia de la Full (tanda 1; ver L-41). Era el punto de partida de la tanda 1: X4 del 26/11 da 0 de 8 Full con la fase 1 y con el motor 3 (`banco/registros/fase3/x4.md`; MISION §2 T1).

## C. Organización y trabajo con Alberto

**L-25. Memoria del servidor:** el 22/11 a las 03:45 el PC de Alberto perdió conexión, 191 simulaciones pasaron al servidor y el sistema cerró Jarvis y dos sesiones. Desde entonces: simulaciones SIEMPRE en el PC de Alberto, tandas ≤ 16 (≤ 8 en el motor 3: 133–158 MB por proceso), como mucho 4 agentes vivos, y todo lo que corre allí DENTRO de `equipo/`. Fuente: chat 22/11 12:42–12:44; PLAN §14.20; DIRECTOR-SESION §2. Aplica a: director, banco, ingeniero.
  **Misión 2:** en la tanda 0 de la misión 2 el servidor tiene ≈ 390 MB libres (PLAN-2 P2-1).

**L-26. Alberto no quiere preguntas técnicas: se decide, se escribe el motivo y se sigue; siempre se entrega UNA neurona (la mejor), con sus fallos medidos.** Y solo se le pregunta lo que solo él puede hacer (PDF, correo a Wilson, aplicar el motor real). Fuente: MISION §3, §11; chat 23/11 00:33; PLAN §14.4, §14.10. Aplica a: director.

**L-27. La pizarra se actualiza en el momento (regla de Alberto, 22/11 15:41, tras 12 h sin notas).** Cada hito, decisión y resultado lleva su nota. Fuente: chat 22/11 15:41; DIRECTOR-SESION §2. Aplica a: todos.

~~**L-28. Cuando dos adendas del mismo asunto discrepan, manda la del matemático; la del director es el mandato que la origina.** Y si el director escribe una decisión y el revisor razona mejor, se corrige por escrito (§14.35 «+ ln 8» → §14.36 «+ ln 2»). Fuente: PLAN §14.15, §14.51, §14.35–§14.36. Aplica a: director, matemático.~~
  **Tachada (misión 2, 26/11):** en la misión 2 no hay adendas: una regla se cambia en su archivo con un commit (MISION §4). Las adendas duplicadas fueron un síntoma de exceso de papeleo (RE-01 §3.10; L-34).

## D. Método: errores que destaca la revisión externa (misión 2, 26/11)

**L-29. Una puntuación con suelo no distingue «mal» de «muy mal».** El suelo de −4,1 por diana hacía valer lo mismo 1 disparo que 39 (la real da 8), y con él «ganó» la fase 1. Toda puntuación nueva se prueba antes con 3 modelos de juguete (perfecto, 1 disparo, 40 disparos) y se apunta que los ordena bien. Fuente: RE-02 §3.1; RE-03 M3; MISION §3.1; `banco/f3/puntuacion_directa.js` (cabecera). Aplica a: matemático, banco.

**L-30. «Igual para todos» quiere decir las MISMAS dianas para todos y sin penalizaciones sin escala.** La fase 1 no se examinaba del reposo (≈ 2 puntos a su favor) y la penalización por parámetros (AIC, + ln k) pesaba más que el parecido. Fuente: RE-02 §3.2–§3.3; RE-05 §3.3; MISION §3.1. Aplica a: matemático, revisor.

**L-31. Nunca igualdad exacta con datos leídos de figuras: la tolerancia es el error del dato.** El filtro pasivo (≤ 0,001 mV con 40, 50 y 60 pA a la vez) echó modelos por centésimas, entre ellos el finalista 60/90 («ΔV salta de 21,77 a 21,70»; objetivo 21,75). Si la corriente es dudosa, se pide que funcione con alguna o con la central, no con todas. Fuente: RE-01 §3.2; RE-02 §3.4; MISION §3.2. Aplica a: técnico, banco, matemático.

**L-32. La prueba en la red va el primer día, no el último.** X4 se corrió el 26/11 a las 20:10 y mostró que la red ya sobreexcita a cualquier Full (26–46 Hz en reposo; el motor 3 queda a ≈ −36 mV): días puliendo una pieza aislada que no podía arreglar lo que pide Alberto. Fuente: RE-05 §3.2; RE-06 §3.4; RE-03 M4; MISION §1.1 A y §2 T0.3, T1. Aplica a: director, banco, ingeniero.

**L-33. Ningún candidato que pasa los filtros se deja sin correr, y ninguna vía se cierra con una sola rejilla.** Sin correr: 60/150, 60/250, 70/250 (ronda 6); dos de la ronda 3c sin fallo a 50 pA; τ_s 10 s (8 simulaciones); densidades menores de sodio en las neuritas. Si el mejor cae en el borde (g_r 4, g_Kdr 30, τ 20 ms), se amplía antes de puntuar. Fuente: RE-01 §3.1, §3.7; RE-03 M9; MISION §2 T2, §3.7. Aplica a: director, banco, revisor.

**L-34. El papeleo no sustituye al diagnóstico.** 62 revisiones, ≈ 15 adendas, 801 copias .bak y un OK del revisor un minuto después de escribirse la regla de la ronda 6, que miró las formas y no que el desempate iba contra lo que se buscaba. Una revisión por tanda, de fondo (supuestos y estrategia). Fuente: RE-01 §3.11; RE-03 M6; RE-05 §3.6; RE-06 §3.8; MISION §4. Aplica a: todos, en especial revisor y director.

**L-35. No se desempata con un dato secundario ni con diferencias menores que su error.** Desempatar por el umbral de Seki (diferencias de décimas, DE 7,9 mV) mandó a la final lo contrario de lo que la ronda buscaba. Si empatan dentro del error, van todos o se mira el siguiente criterio de MISION §1.2 (A, B, C, D). Fuente: RE-01 §3.1, §3.8 y §6 punto 6; MISION §1.1 D, §3.5. Aplica a: matemático, banco, director.

**L-36. Diagnóstico barato antes que malla.** La causa del disparo único del motor 3 (bloqueo por despolarización) salió al final con dos pruebas cortas que podían haberse hecho el primer día. Fuente: RE-06 §3.5; RE-03 M5; MISION §3.8. Aplica a: ingeniero, banco.

**L-37. Los datos que ya tenemos se usan; y lo que hay en la biblioteca no se pide.** Los .abf de 7 Full de Salman no se abrieron «por no tener descompresor»; Gouwens y Wilson 2009 se pidió a Alberto estando en `~/proyectos/mosca-lecturas/texto/`. Fuente: RE-04 §3.3; RE-01 §3.10; RE-06 §3.7; MISION §2 T0.2, §6. Aplica a: investigador, lector, bibliotecario.

**L-38. Un cimiento heredado no es intocable, y un fallo de más de 3 veces su margen lo refuta.** R 630 MΩ, C 595 pF y τ 66 ms no caben juntos en el árbol real (haría falta Rm ≈ 376 kΩ·cm²; PN 8–26) y τ 66 viene de MBON-α3; la altura del disparo en el soma (1 mV frente a 28) se dejó fuera de la decisión. Llevar las disyuntivas abiertas como familias de modelos. Fuente: RE-04 §3.2, §3.4; RE-03 M2, M7; RE-06 §3.2; MISION §3.4. Aplica a: biólogo, ingeniero, revisor.
  **Tanda 2: aplicada.** El biólogo vetó R 605/630, τ 66, el sello a −46, el bajón de Seki y el número del freno A; el director los retiró (P2-26).

**L-39. Cada resultado se puede rehacer: nombre de archivo único por corrida y versión en git.** `modelos_final_adenda6_puntuacion.json` quedó pisado (−54,26 en disco frente a −52,24 en el informe) porque el nombre no llevaba el reposo. Fuente: RE-05 §3.4; RE-01 §3.10; MISION §2 T0.1, §5 (Banco). Aplica a: banco, técnico.
  **Misión 3:** ahora cada resultado guarda además el commit al ejecutar, la huella de TODO el código cargado y el entorno (`banco/huella.js`, 0.2); antes faltaban `v6.js` y `full3.js` (S19; RE2-05 §3.4).

## E. Tandas 0 y 1 de la misión 2 (26/11)

**L-40. Contar rasgos sobre los «aplicables» premia al modelo que no se puede medir.** Tal cual, `puntuacion_directa.js` ponía 40 disparos sin forma (3/5) por delante de 1 disparo (3/6): no pasaba los juguetes. Arreglo: rasgos siempre sobre 6, «no medible» = no cumple; corrientes 40/50/60 por separado. Con eso la fase 1 baja del puesto 12 al 15 de 53. La prueba de juguetes se hace SIEMPRE, también a la puntuación «nueva». Fuente: PLAN-2 P2-8; `informes/matematicas-puntuacion.md`; commit 457904b. Aplica a: matemático, banco.
  ~~**Tachado en parte (misión 3):** «corrientes 40/50/60 por separado».~~ Esas corrientes no tienen base; la 3C usó el protocolo de la Patchy: 100 y 125 pA (y quizá 50, §9) (S20; RE2-04 §2.3, §3.8; `m3-lectura-tolerancias.md`). El método (rasgos sobre el total, juguetes) sigue.

**L-41. Antes de culpar a la red, mirar la ganancia de la neurona (entrada × R).** La Full de la red llevaba la membrana genérica de LN (R 1200 MΩ ⚪, umbral 9,2 pA) y una corriente propia ⚪ que ya la hacía disparar sin entrada (2,7 Hz); recibe ≈ 85 pA, 9 veces su umbral. Con la R de Salman (46 MΩ 🟢) esos 85 pA solo la suben ≈ 4 mV. Aislada con la entrada grabada da lo mismo que en la red. Ninguna R sola da A1 y A2: hace falta un mecanismo que responda al cambio. Fuente: `informes/tanda1-red.md` §2–§3; PLAN-2 P2-12. Aplica a: ingeniero, biólogo, técnico.
  **Matiz (revisión 2 de la tanda 1, P2-16/P2-19):** «no sobra entrada» vale solo con la R de Salman; con la R de la 3C (≈ 430 MΩ) sobra 4–9 veces. «Red o neurona» queda ABIERTA. Y «ninguna R da A1 + A2» estaba demostrado solo con τ 66 ms (`revision2-tanda1.md` §2.1, §3.1): ver L-48.
  **Tanda 2:** la R de trabajo de la Full es ya 200 MΩ (175–250) por la forma de la subida en el árbol limpio, y R 605/630 está retirada (P2-26, P2-38); en la red la Full se juzga con la red de hoy (P2-43).

**L-42. La hoja resumen de un artículo no es el dato: se leen los registros en bruto y se reproduce su protocolo.** La hoja de Salman mezcla protocolos (en N4 y N8 la R sale inflada ×1,4 y ×2), y todos los escalones llevan −60 pA de mantenimiento aunque el artículo diga que no se usó. El modelo se simula con ese mismo protocolo (500 ms, −60 pA). Fuente: `lecturas/salman-7full.md` §1; PLAN-2 P2-10. Aplica a: investigador, lector, banco.

**L-43. Lo que pasó por el filtro del amplificador se compara filtrado.** Salman graba con filtro de 1 kHz: altura, pico y dV/dt son cotas inferiores, y el modelo pasa por el mismo filtro (Bessel 1 kHz, 5 kHz) antes de medir C. Un disparo se cuenta por su forma (prominencia ≥ 10 mV, subida ≥ 5 V/s): en N8 hay disparos reales sobre una meseta de ≈ 0 mV con solo 7–10 V/s, que el criterio de 10 V/s se saltaba. Fuente: `figuras/salman_7full.md`; PLAN-2 P2-11; `banco/f3/puntuacion_salman.py`. Aplica a: matemático, banco, lector.

**L-44. El origen del tiempo es parte del dato.** En S6E la respuesta arranca 0,09 s después de la barra del olor (retraso del tubo): medido desde la barra, a 0,3 s salen 26 Hz; desde el arranque, 12,4 (lo que cuadra con «≈ 10» de A3). A3 se mide desde el arranque del propio modelo. Y el «100» de A2 es el techo del eje, no un dato (⚪). Fuente: `figuras/bmS6E_tolerancias.md`; PLAN-2 P2-11. Aplica a: lector, matemático, banco.

**L-45. «No empeorar» se mide contra el dato real, no contra la red de hoy.** La red de hoy usa la Full sobreactiva (≈ 45 Hz) como freno de fondo: callarla, como la real, sube las PN > 19 Hz (8 → 13–16) y las LN (6,1 → 7,0–7,8). Compararse con la red de hoy premiaría el fallo de A1. Fuente: `informes/tanda1-red.md` §2.6; PLAN-2 P2-13. Aplica a: director, matemático, ingeniero.

**L-46. Un canal se identifica por lo que mide, no por su nombre.** En los registros continuos de Salman el canal «Im_scaled» es VOLTAJE (≈ 0,93 × 10_Vm), no corriente: se retiró el «≈ −50 pA medidos» y los −60 pA del protocolo quedan sin comprobar (al pasar a −60 la base solo baja en N6). Antes de usar un canal, se compara con los otros y se miran sus unidades. Fuente: `lecturas/salman-7full.md` §2; PLAN-2 P2-21; DIARIO 26/11 22:17. Aplica a: investigador, lector.

**L-47. Dos laboratorios pueden no describir la misma célula; ante el choque, manda el orden de la misión, no el dato que más conviene.** La Full de Salman (R ≈ 46 MΩ, callada, con subidas tipo olor de 3–12 mV casi sin disparos) no se parece a la de Barth-Maron (84–100 Hz con olor en S6E; 8 disparos con ≈ 50 pA en la 3C), y con estos datos no se sabe si es la preparación, el estímulo o el estado de las células. Decisión: A > B > C; C se mide y su choque se declara con cifras. Tampoco se elige el protocolo de simulación (−60 o 0 pA) que mejor encaje: se dan los dos. Fuente: PLAN-2 P2-21, P2-22, P2-23; `lecturas/salman-continuos.md`. Aplica a: director, biólogo, matemático.

**L-48. Ningún integrador de umbral fijo da A1 + A2 con el ruido de reposo de la red** (τ 66, 28 o 10 ms; R de Salman). Con la adaptación genérica de LN el pico no pasa de ≈ 40 Hz; sin ella llega (74–203 Hz), pero las fluctuaciones de la entrada lo disparan en reposo (10–25 Hz). La Full necesita un detector de cambio (V2, V3, V7) o una entrada con más contraste. Frase según MISION §3.6: «no ha salido con un integrador de umbral fijo». Fuente: `informes/tanda1-red.md` §5 (i); PLAN-2 P2-19; notas n-20261126-2203 y -2206. Aplica a: ingeniero, técnico, banco.

**L-49. En este modelo de red, «R alta + menos entrada» es lo mismo que «R baja»: A1 y A2 solo ven entrada × R.** R 430 MΩ con la excitación × 0,107 da lo mismo que R 46 (0/0 frente a 0,3/13 Hz), y subir los ORN sube también el reposo (pico/reposo ≤ ≈ 3,2). Por eso la prueba en red no decide la R: la decide C (Salman). Fuente: `informes/tanda1-red.md` §5 (ii); PLAN-2 P2-19. Aplica a: ingeniero, biólogo, matemático.
  **Matiz (misión 3):** «la decide C» con cuidado: la C de la v2 se corrió sin la corrección de P2-38 (S10) y esa «derivación» es una conductancia de reposo ⚪, no una pipeta (S11; RE2-03 M3, RE2-04 §3.3). En la Fase 2B, C sin derivación especial (MISION §2.1 C).

## F. Tanda 2 de la misión 2 (26–27/11)

**L-50. Un ajuste vale en su rango: fuera de él es extrapolación ⚪.** El cansancio receptor→LN del modelo es el de Nagel y Wilson 2016 (trenes de 10 Hz 🟢), pero con el olor X4 (≈ 73 Hz) deja la sinapsis al 3,4 % y borra la meseta de A3. Se añade un suelo («deposito2») calibrado con la meseta de S2A, declarado en §C. Fuente: `informes/ingenieria-a3.md` §5; PLAN-2 P2-62. Aplica a: ingeniero, técnico.

**L-51. Al probar «dónde», hay que dejar igual «cuánto».** Las zonas de disparo por banda, con la misma densidad, llevaban mucho menos sodio total y dieron 0 disparos: la prueba mezclaba ubicación y cantidad. Se repite con el sodio total conservado antes de escribir ninguna frase. Fuente: PLAN-2 P2-55, P2-58. Aplica a: banco, ingeniero, matemático.

**L-52. Lo que un despeje automático deja libre se comprueba contra su rango biológico.** `rPasivaV6` compensó la ventana de sodio con Rm 2,3 kΩ·cm² (no biológica); R 100 MΩ pedía Rm 4,8 y τ_m 5 ms. Se fija la R «con TTX» y se exige Rm dentro de lo medido en PN (8–26 kΩ·cm², Gouwens 2009). Fuente: PLAN-2 P2-38, P2-48, P2-53. Aplica a: técnico, ingeniero, biólogo.

**L-53. El ruido sesga lo pasivo medido (R baja, τ de una exponencial inflada).** En V7 `puntuacion_salman.py` medía 116 → 90 MΩ y 66 → 97 ms sin error de código. Se usa ≥ 10 semillas y se calibra «a través de la medida» (el parámetro que, medido igual, da la cifra de Salman). Fuente: PLAN-2 P2-36, P2-37; commit a08f01d. Aplica a: matemático, banco.

**L-54. Más Kdr no frena: sube los disparos** (V6, árbol nuevo). Lo que baja el número es menos g_Na o una h más a la izquierda; la forma «ráfaga y silencio» solo sale con la inactivación lenta de TEH1. Fuente: `banco/registros/m2/v6.md`; PLAN-2 P2-51. Aplica a: banco, biólogo, matemático.
  **Matiz (misión 3):** «ráfaga y silencio» NO es la forma real (8 disparos repartidos, nuevo R7), y TEH1-s es una calibración ⚪, 1 de 3 efectos de TEH1 (S3, S12; RE2-03 M2, RE2-04 §3.2). Ver L-70.

**L-55. Un rasgo blando puede aprobar una forma equivocada, y una franja estrecha no es un rasgo.** El primer 6/6 pasa R5 con 0 disparos tardíos (la real tiene 4 tras la pausa); en V3 la franja que cumple R4 y R6 mide ≈ 0,25 mV. R5 no se cambia: decide D y la red, y `RESULTADO.md` lo dice; un ajuste tan frágil se declara como tal. Fuente: PLAN-2 P2-54, P2-57. Aplica a: matemático, director, revisor.
  ~~**Tachado en parte (misión 3):** «R5 no se cambia: decide D y la red».~~ La misión 3 añade R7 (disparos repartidos) porque R5 aprobaba la ráfaga; y la 3C real tiene 2 de 8 tras la mitad, 4 tras el primer tercio (lector 0.8; MISION §9). La primera frase sigue en pie.

**L-56. Si todos los candidatos fallan igual, se mira antes la entrada que la neurona.** A3 fallaba en V3 y V6; una Full PASIVA en la red ya caía ≥ 5 mV por debajo de la meseta real de S2A (> 3 veces el error): A3 es sobre todo de la entrada. Fuente: `informes/ingenieria-a3.md`; PLAN-2 P2-57, P2-61. Aplica a: ingeniero, director.

**L-57. En la red, el reposo de la Full lo pone el ruido de la entrada y el pico lo pone la neurona.** El ruido de reposo es ≈ ×4,4 el real (ráfagas sincronizadas de las 43 LN colinérgicas, 0,99 pA ⚪ cada sinapsis); con LN exc → Full × 0,15 el reposo cae a 0 Hz y el pico sigue en ≈ 170 Hz: sobra excitabilidad en la neurona. Fuente: PLAN-2 P2-50, P2-59. Aplica a: ingeniero, banco.

**L-58. Un error puede estar compensando otro: arreglar una pieza sola puede empeorar el conjunto.** Las LN de GABA grandes disparan de más y eso sostiene un freno presináptico que hace cumplir A4; darles su R por tamaño desinhibe la red. Sin una pieza con dato que lo compense, no se propone el cambio. Fuente: `informes/ingenieria-familia-red.md` §6–§7; PLAN-2 P2-40, P2-41, P2-43. Aplica a: ingeniero, director.

**L-59. Un número resumen se comprueba con su ponderación.** El «≈ 8 Hz» de espontánea de los receptores era la media SIN ponderar de 22 basicónicas; ponderada por receptores da 10,5–12,6 Hz (como la red). La pieza «espontánea × 0,674» se retiró. Fuente: `lecturas/orn-espontanea-nativa.md`; PLAN-2 P2-42. Aplica a: investigador, ingeniero.

**L-60. Cuando dos pruebas piden cosas opuestas, el choque define el requisito de la pieza que falta.** Lo que da la 3C (pocos disparos, todos al principio) no respondía en la red, y lo que respondía en la red daba 27 disparos en la 3C (V6, V3, V8). Requisito ⚪ escrito: un freno que crezca con los disparos y el tiempo, no solo con el voltaje → vía nueva V9 (MISION §2 permite añadirlas). Fuente: PLAN-2 P2-70; `informes/matematicas-v8.md` §4. Aplica a: director, matemático, biólogo.

**L-61. Una calibración nueva se comprueba contra el dato original de la pieza antes de adoptarla.** El suelo 0,10 del cansancio, elegido con la meseta de S2A, dejaba la curva de Nagel 6B 3,5 SEM por encima; reajustada la curva entera (τ 3,15 s, f 0,74) cabía, pero la meseta solo subía a +7,4 mV (S2A +14…+16) y no se adoptó. Las líneas de §C quedan como «probada y descartada». Fuente: PLAN-2 P2-66, P2-68, P2-69; `lecturas/nagel2016_6B.md`. Aplica a: ingeniero, lector, director.

**L-62. Con una semilla no se puede decir «empeora».** En la propuesta de red, la medida 5 de A4 pasó de 7,29 a 8,04 Hz con 1 semilla; con 3 semillas pareadas la diferencia fue −0,04 ± 0,21 Hz: era ruido. Fuente: `informes/revision2-propuesta-red.md`; `entrega/full-v2/propuesta-red.md`; DIARIO 27/11 22:58–23:03. Aplica a: ingeniero, banco, revisor.

**L-63. La media puede esconder una respuesta de todo o nada.** El finalista de V6 cumple A2 por la media (98,6 ± 17,9 Hz, 20 semillas), pero de 80 célula × semilla 27 callan, 45 pasan de 100 y solo 4 caen en 82–100. Se informa por célula además de por media. Fuente: PLAN-2 P2-72, P2-76. Aplica a: banco, matemático, director.
  ~~**Tachado en parte (misión 3):** «se informa por célula además de por media».~~ Ya no basta informar: el desglose por célula DECIDE (A2-r cada Full por separado, A2-g la 115447); una media que esconde una muda no cumple (MISION §0.9, §2.1; S5; RE2-01 §5.1). Ver L-68.

**L-64. Si el PC pierde el latido, se busca trabajo repetido en cada petición.** El puente recargaba `puente_pc.py` en cada petición y recalculaba las huellas de 229 MB por cada archivo pedido: minutos sin latido y trabajos devueltos a la cola a los 120 s. Arreglo: caché de huellas en disco. Fuente: DIARIO 27/11 21:46–22:00; `remoto/puente_pc.py`. Aplica a: técnico, director.

**L-65. Una sola copia del código: las copias dentro de cada candidato divergen sin avisar.** 43 carpetas de candidatos llevaban su propia `v6.js`; las corridas de V9-A en red usaron una copia vieja sin la pieza nueva y no valían (6 repetidas). Las carpetas llevan ahora solo `parametros.json` y un `full.js` que reexporta el común; el manifiesto dice qué código corrió. Fuente: DIARIO 27/11 22:56–22:58; commit 5132d34. Aplica a: técnico, banco, ingeniero.
  **Misión 3:** el código común está en `nucleo_v6/` y cada `candidatos/<nombre>/` lleva solo parámetros (0.3, igualdad bit a bit); `candidatos/v6` es puente (S14).

**L-66. El registro en bruto puede decidir entre mecanismos sin simular.** En los .abf de Salman, dentro del tren el umbral sube (+4…+12 mV) y la altura baja (9–20 mV) con el pico fijo, el valle no se hunde y no queda poso: eso es inactivación del sodio por uso (V9-A), no una corriente de K lenta (SK). La predicción del biólogo estaba escrita antes. Fuente: `informes/investigador-v9-abf.md`; `informes/biologia-v9.md`; PLAN-2 P2-71. Aplica a: biólogo, investigador.

## G. Revisión externa 2 y Fase 0 de la misión 3 (28/11)

*RE2-0x = `revision-externa-2/0x-*.md`; Sx = hechos de MISION §1.*

**L-67. Dos candidatos con semillas comunes se comparan EMPAREJADOS.** El «empate» en D entre el finalista y V9-A era un error: emparejado, D(V6) − D(V9-A) = +0,105 [0,046–0,203], gana V9-A. Fuente: S6; RE2-02 §3.1; RE2-05 §3.1; `banco/m3/bootstrap.js` (0.5). Aplica a: matemático, banco, director.

**L-68. Toda media sobre varias células va con su desglose célula a célula, y el desglose decide.** El «A2 ✓» era una moneda al aire (P ≈ 0,5): la 115447 calla en 18 de 20 semillas y las otras tres se pasan. Fuente: S4, S5; RE2-01 §5.1; RE2-03 M1; RE2-04 §3.4. Aplica a: banco, matemático, revisor.

**L-69. Se replica el estado de la célula registrada, no solo el estímulo.** La 3C partía de −45,3 mV; el modelo, de −65: con TEH1-s eso cambia el sodio disponible de 72 % a 4,8 % (en el soma). Fuente: S7, S8; RE2-04 §3.1; RE2-02 §3.3. Aplica a: ingeniero, banco, lector.

**L-70. Las marcas van por origen Y por uso.** La s∞ de TEH1 es 🟢 en ovocito con prepulsos de 60 s, pero usada en la Full es ⚪; lo mismo τ 3,58 s (a −10 mV) y 230 ms (a −120 mV). En la v2 ningún número sale 🟢 en uso. Fuente: S12; RE2-04 §3.2; `m3-biologia-fase0.md` §1 (0.6). Aplica a: biólogo, todos.

**L-71. «Decidido = hecho» se comprueba en el archivo.** La corrección de soma de P2-38 estaba decidida, pero la C de la v2 corrió con `derivacion_soma_nS: null`. El revisor abre el JSON y mira el campo. Fuente: S10; RE2-04 §3.3; MISION §4.13. Aplica a: banco, revisor.

**L-72. No se cierra una familia con un valor solo, y menos en el borde.** El arreglo de las inhibidoras se probó con un único valor (el extremo), 2 simulaciones, y se cerró en 6 minutos. Fuente: RE2-06 §3.2; RE2-01 §5.3; MISION §3 (regla de cierre de F2). Amplía L-33. Aplica a: director, ingeniero, revisor.

**L-73. Nunca se elige con 1 semilla algo que es de todo o nada.** Cada Full es un interruptor (13–24 disparos o 0): con 1–3 semillas se elige por azar. Mínimo 3 emparejadas. Fuente: S3; RE2-02 §3.4; MISION §1 (prohibidas). Amplía L-62. Aplica a: matemático, banco.

**L-74. La entrega no se cierra con trabajos perdidos ni con prisa.** A las 00:05 seguía corriendo la prueba de 6 s del entregado (después «perdida», S18); el ganador cambió de argumento 4 veces en 19 min; no hubo informe de la tanda 3. Fuente: RE2-06 §3.2; RE2-05 §3.2; MISION §0.10, §6. Aplica a: director, banco.

**L-75. Se avisa a Alberto en cuanto el PC no está.** 18 h de espera (27/11 03:06 → aviso 20:56) con media hora de trabajo sin simular; parte era un fallo del propio puente. Fuente: RE2-06 §3.4; MISION §5.4, §5.6. Aplica a: director, todos.

**L-76. Una conclusión negativa lleva TODAS sus condiciones.** El «no puede» de TEH1 completo omitía Kdr = 2,5·g_Na, sin potasios de reposo, Rm uniforme y la rejilla: es «no ha salido con…». Fuente: RE2-02 §3.5; MISION §4.12. Aplica a: todos, revisor.

**L-77. El voltaje del soma no es el de la zona de disparo: la cuenta estacionaria se hace en la célula entera.** Con el soma a −45,3 la zona queda a −53 mV y el TEH1 conserva un 22,6 % del sodio, no un 3–5 %; y el control Wang no se puede tener a −45,3. Fuente: `informes/m3-estado-estacionario.md` §1 (0.7). Aplica a: ingeniero, matemático.
  **Matiz (Fase 1):** la media de la zona tampoco basta: el 22,6 % no predijo bien (0 disparos frente a 6–9 predichos). Ver L-79.

**L-78. Una exigencia se comprueba contra el dato antes de correr; si choca, va a MISION §9, no se reinterpreta.** R5 «4 tras la mitad» son 2 en la 3C; A2-r a 40 Hz podría suspender a una Full real (25–47 Hz). Fuente: `informes/m3-lectura-tolerancias.md` (0.8); MISION §9. Aplica a: lector, matemático, director.

## H. Fase 1 de la misión 3 (28/11)

**L-79. La tabla del sodio se hace tramo a tramo y bajo el escalón, no solo en reposo ni como media de la zona.** Con el soma a −45,3 quedaba un 23 % del sodio, pero el 78 % estaba a 100–150 µm (−57 mV) y el escalón solo lo subía 9 mV: 0 disparos en 14 condiciones, cuando la cuenta media predecía 6–9. Y un pliegue de la curva I–V solo vale si la cuenta convergió (residuo comprobado). Fuente: `informes/m3-estado-estacionario.md` §11; `informes/m3-revision-fase1.md` §5; `ingenieria/m3_pliegue_v2.js`. Aplica a: ingeniero, matemático (regla 4.9).

**L-80. Un cambio en un programa compartido se prueba corriéndolo ENTERO antes de lanzar.** La huella de 0.2 (fec057b) tapó la variable H de `integrar.js` y la rompió; ninguna prueba lo vio porque nadie corrió `integrar.js` entero hasta la 1.3: 6 trabajos fallaron (código 1, sin resultados) y se arregló en 53ef345. Fuente: DIARIO 28/11 19:17–19:18; `informes/m3-revision-fase1.md` §3. Aplica a: técnico, banco.

## I. Fase 2B de la misión 3 (28–29/11)

**L-81. Un objetivo cumplido «a la letra» puede esconder la forma equivocada: se mira la traza, no solo la regla.** g45 cumple A por la regla, pero con una ráfaga fija de 7 disparos en cada Full (A2 lo aprueba la Hanning, no hay respuesta graduada); g45·KCNQ 1,6 cumple el objetivo de F2 con una ráfaga casi fija de 12–15. Fuente: M3-09, M3-11; `informes/m3-revision-F2.md` §7, §9. Aplica a: revisor, ingeniero, matemático.

**L-82. Antes de culpar a la neurona de un fallo de B-fiel, se mira el ruido del montaje.** R1 fallaba en la rejilla (ii) por un ruido ⚪ de DE 2,6–6,5 mV a −45,3 frente a 1,4 real; se calibró con TTX y solo entonces R1 pasó a ser de la pieza. Fuente: M3-08; `informes/m3-revision-F2.md` §6. Aplica a: técnico, banco.

**L-83. La estabilidad lineal (autovalores) cierra una vía sin corridas, con las dos maneras.** (iii) se cerró con 0 corridas: el reposo a −45,3 es inestable por un modo de ≈ 11 ms en el que s1 no entra, con corriente y con sello. Fuente: M3-10; `informes/m3-f2-sodio.md` §10. Aplica a: ingeniero, revisor.

**L-84. Una comparación sin ruido decide con cualquier diferencia: lo determinista no se empareja, se le da ruido y semillas.** El bloque C de la Fase 3 sin ruido habría elegido con Δ ≠ 0 cualquiera; va con el ruido de base de Salman y 5 semillas emparejadas. Fuente: M3-13; `informes/m3-revision-F3F4.md` §3. Aplica a: matemático, revisor.

**L-85. El expediente de la elección se fija antes de ver las semillas nuevas, y el programa rechaza las de búsqueda.** `elegir.js` rechaza `_elegir_` y semillas < 101. Fuente: M3-12; `informes/m3-expediente-fase3.md`. Aplica a: matemático, banco.

## J. Fase 3 y entrega de la misión 3 (03/12)

**L-86. No se satura el PC: dos caídas con 14 trabajos activos y 0 núcleos libres.** El PC calló a las 17:25 y a las 21:27 del 03/12 en plena Fase 3; no se perdió nada porque la cola de 0.1 devolvía los trabajos sin gastar intento. Desde las 21:33, como mucho 10 a la vez (`puente_pc.MAX_PC`). Fuente: DIARIO 03/12 17:31, 21:32, 21:33. Aplica a: técnico, banco, director.

**L-87. Lo que lleva ruido puede no repetirse bit a bit en otra máquina: una comparación, una máquina.** B-fiel y A3-n salen distintos entre el PC y servercasa (el ruido usa log/cos); la red sale igual. La entrega lo declara y reproduce la 3C en el PC. Fuente: DIARIO 03/12 17:21, 22:17 (técnico, revisor); `informes/m3-revision-trabajador.md`. Aplica a: técnico, banco, revisor.

**L-88. Cuando todos fallan, el veredicto dice «el que menos falla», no «el que reproduce».** `elegir.js` eligió f2r_0_g45 por B-fiel (+26,7 [22,9–28,4]), con los dos fallando la 3C fiel; el informe se corrigió para decirlo así. Fuente: M3-15, M3-16; `informes/m3-eleccion-fase3.md` (c0179c9). Aplica a: director, matemático, revisor.
