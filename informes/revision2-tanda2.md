# Revisión de cierre · TANDA 2 (misión 2): frases negativas, puntuación en ΔV y P2-54…P2-62

*Revisor, 2026-11-27 09:37. Solo lectura: no he lanzado nada a la cola (norma vigente, PC apagado). He abierto PLAN-2 P2-49…P2-62 y §C, el commit 73243aa (`banco/f3/puntuacion_directa.js`), `informes/matematicas-puntuacion.md` §8, `informes/matematicas-v3.md` §4–§7, `banco/registros/m2/v6.md`, el DIARIO del 27/11 y la existencia de cada archivo citado. Siglas: D = distancia de desempate; ΔV = voltaje respecto a la base previa al escalón; R4 = 4–16 disparos; R6 = altura en el soma ≥ 15 mV; g_Na/Kdr = sodio/potasio de la zona; dh = desplazamiento de la inactivación del sodio; TEH1-s = inactivación lenta de TEH1 sola.*

**Veredicto: OK REVISOR tanda 2**, con las correcciones de redacción de §1 y §3. No hay bloqueos: ninguna frase negativa usa «no puede» sin demostración. Las que se pasan de la raya son «no ha salido» con un X más ancho que lo corrido, y se arreglan acotando X.

Aviso de alcance: la tanda 2 **no está cerrada en los hechos**. V2 está trasladada a V6, V3 sigue abierta dentro de V8 y A3 tiene dos ramas abiertas (P2-61, P2-62). Esto revisa lo escrito hasta P2-62; el cierre de las vías se revisa cuando se corran.

## 1. Las frases negativas frente a MISION §3.6

| Vía | Frase | ¿Vale? | Qué hacer |
|---|---|---|---|
| **V1** (P2-51) | «no ha salido con más Kdr (sube los disparos)» | **Forma bien; X demasiado ancho.** Sale de UNA corrida de diagnóstico con 1 semilla (Kdr = 4 × g_Na sobre el V6 central, 192 disparos). Y el mejor candidato en A lleva Kdr 150 (`v6.md:85`): Kdr alto sí está en lo que funciona. | Acotar: «no ha salido con Kdr = 4 × g_Na sobre el V6 central (O'Dowd × Wang, g_Na 60), 1 semilla, en la 3C». La pregunta de V1 sigue viva en V6 y V8 (g_Kdr/g_Na de 1 a 5). Lo de V1 sobre cimientos retirados (60/150 a 40 pA, R6 0,1 mV; P2-34) se dice aparte, con su cimiento. |
| **V3** (P2-60) | «no ha salido con un desplazamiento solo de la V½ de h (dh −10…+10, g_Na 23–120) sobre V6» | **Forma bien y respaldada en la franja:** dh −6,5 y −6,75 se corrieron en la 3C (`matematicas-v3.md:140, 159`). **Pero el rectángulo dh × g_Na no está cubierto:** son líneas sueltas (dh a g_Na 60; g_Na sin dh). | Escribir los puntos corridos, no el rectángulo («dh −10, −7, −6,75, −6,5, −6, −5, +10 con g_Na 60; g_Na 23 sin dh; …»). Además, **el fallo de A3 en la red no se carga a V3:** P2-61 muestra que A3 es sobre todo de la entrada. V3 se vuelve a juzgar en la red cuando se resuelva la rama de red de A3. |
| **TEH1 completo** (P2-53) | «no puede salir con TEH1 completo y reposo −65 mV, porque la ventana de sodio hace el reposo biestable (demostrado en el despeje del pasivo)» | **Demostrado solo para el g_Na con que se hizo el despeje** (el de v6-teh1; DIARIO 27/11 00:56 no da el valor). La corriente de ventana escala con g_Na, y los mejores candidatos van con g_Na 23–45 (P2-52, P2-54). Con menos sodio puede no haber biestabilidad. | Poner la condición en la frase («con g_Na ≥ X»). Mejor: una cuenta sin simular, del mismo despeje, que dé el g_Na por debajo del cual hay solución con Rm biológica. Si existe un g_Na útil con solución, TEH1 completo vuelve a la criba. Sin esa condición, la frase es un «no puede» demostrado en un punto y presentado como general. |
| **V2** (P2-58) | «sin correr de forma justa» (las bandas mezclan dónde con cuánto sodio) | **Correcta.** Es la honrada. Ojo: la línea del banco del DIARIO de las 03:02 escribe «no ha salido con la zona en banda (g_Na 60)», y P2-58 la corrige; vale P2-58. | Correr las 2 bandas con el sodio total conservado cuando vuelva el PC (cuentan para V2 y V6). Hasta entonces, V2 trasladada a V6, no cerrada (P2-49). |

## 2. El cambio de D a ΔV (`puntuacion_directa.js`, commit 73243aa)

- **Coherente.** Los 7 voltajes que eran absolutos pasan a medirse respecto a la base previa (D1) de cada semilla, y el dato real respecto a la suya (−45,3). Son D11, los tres D15 y los tres D4. Los demás ya eran relativos o no son voltajes. Lo he comprobado con `f2lib.real3C()`: D12 = +0,67 (subida previa), D5 = −0,69 (cambio) y DD (pendiente). El reposo (D17_v) sigue absoluto, como debe.
- **Juguetes** (MISION §3.1): repetidos con 6 s y 3 s, mismo orden. Hay uno nuevo con −20 mV que pasa de D 17,05 a 0,09 (`matematicas-puntuacion.md` §8). Cumple §3.1. Además quita un sesgo real: todo modelo sin sello pagaba ≈ 20 mV por construcción.
- **¿Declarado en PLAN-2 §C?** No, y **no tiene por qué**: §C es para calibraciones (MISION §3.3). Un cambio de la puntuación se rige por §3.1 (juguetes y apuntarlo), y está apuntado en P2-52 y en `matematicas-puntuacion.md` §8. Está bien así.
- **Tres matices (no bloquean):**
  1. En ΔV, el dato real lleva también el error de su base (± 0,36 mV de pluma; vaivén 1,24). La tolerancia de esos 7 voltajes debería ser √(0,5² + 0,36²) ≈ 0,62 en vez de 0,5 (y 1,5 → 1,54 en D4). Cambia poco, pero es la regla 3.2.
  2. **D11 (máximo de la meseta) es en parte «por construcción»:** I_ΔV se calibra con el salto de la meseta (P2-44, §C). Dad D también sin D11, como información, y que `RESULTADO.md` no lo cuente como acierto.
  3. **D17_v compara un reposo calibrado a −65 (Salman, P2-31) con el −61,8 de la 3C.** Es un desfase fijo de ≈ 3 mV por construcción (z ≈ 1 con error 3), igual para todos los de V6/V3/V8. Basta con decirlo.

## 3. P2-54…P2-62: ¿respaldadas?

Todos los archivos citados existen: `v6.md`, `matematicas-v3.md`, `matematicas-v8.md`, `ingenieria-a3.md`, `figuras/bmS2A_forma.md`, `ingenieria-familia-red.md`, `lecturas/orn-espontanea-nativa.md` y `bmS6E_tolerancias.md` §7. Las cifras que he comprobado coinciden: P2-56 con `v6.md:85, 111`; P2-55 y P2-60 con `matematicas-v3.md:118-159`. Lo que corregir:

1. **P2-56, «primer candidato con A1 y A2 a la vez», se pasa.**
   - A2 da 116,6 ± 25 Hz con 3 semillas: el valor está **por encima** del techo de 100, y es «compatible» solo por el error de muestreo. Con la regla de P2-18 (≥ 16 semillas: el valor medido dentro de 82–100), hoy no cumpliría.
   - Frente al dato de la media (83,5 ± 1,5), 117 está a más de 20 errores. La 7178 sola da 97–172.
   - **Qué hacer:** escribir «A1 ✓ y A2 compatible al cribar (117 ± 25; por encima de 100)», y no venderlo como A1 + A2 hasta el finalista con 20 semillas. Subir el presupuesto a 100 sí es legítimo: el pico bajó de ≈ 170–290 a 117, más cerca del dato, y eso es «mejora alguna exigencia» (§3.7).
2. **P2-54, el 6/6 de TEH1-s g_Na 45 (D 2,21):** el aviso de que R5 es blando está bien recogido. El orden de la misión pone A delante, y ese candidato da 11 Hz en la red. Que no se presente como «el mejor» por el 6/6.
3. **P2-59, §C: peso LN exc → Full calibrado con D13.** D13 no está entre R1–R6 ni en D (lo he mirado en `DATOS`), así que la calibración es legítima. Dos condiciones:
   - el valor que salga se mide DESPUÉS en A1–A4 con A4 completo, como ya se dice;
   - al ruido aislado de la 3C también se le calibró la escala con la 3C (P2-44). Hay que declarar que D13 informa a los dos y que ninguno de los dos se cuenta como acierto.
4. **P2-61 y P2-62 (A3 de la entrada):** bien razonadas, con su dato (S2A, lector, n = 2, ≥ 5 mV fuera, más de 3 veces el error) y con el supuesto ⚪ dicho (meseta propia de la neurona).
   - La línea de §C (suelo del cansancio ← meseta de S2A) está escrita a las 03:11, antes de correr nada. Bien.
   - Aviso: la meseta de S2A sirve para calibrar SOLO si A3 se juzga con S6E (tasas) y no con el voltaje de S2A. Mantenedlo así.
5. **P2-61, el cociente de S6F:** si `puntuacion_red.js` cambia a «máximo de los últimos 250 ms / máximo de los primeros 350 ms», tiene que pasar los juguetes (§3.1) y entrar en TABLA desde una fecha, con las filas anteriores repuntuadas. Si no, las comparaciones se mezclan.
6. **P2-57 y P2-60, A3 falla en todos:** correcto no cerrar ninguna vía por A3 mientras la rama de red esté abierta. Es un fallo común de la entrada, no de cada vía (lo mismo que en §1, fila V3).
