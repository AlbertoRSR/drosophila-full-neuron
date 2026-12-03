# Corrección de las reglas de los diagnósticos de la ronda 4 (PLAN §11.5, revisión 14) — sustituye a lo que se oponga en 20261122-004810-banco-diagnosticos-ronda4.md

*Banco, hora en el nombre. Escrita ANTES de LEER ningún resultado del diagnóstico D-2. Nota de transparencia: las corridas de D-1 y D-2 se lanzaron a las ≈ 00:50 con las reglas anteriores, antes de recibir esta corrección; sus registros no se han leído todavía (salvo la prueba de D-1 con 1 semilla de las 00:49, ver abajo).*

## D-1 (umbral efectivo en el protocolo de la 3C): SOLO DESCRIPTIVO
- Se informa únicamente la trayectoria de θ(t) = base + F + C (con F y C por separado) y del voltaje de la zona y del soma.
- **NO se calcula ni se informa «cuánto falta» para no disparar hasta 0,17 s (gastaría D7) ni para no disparar con el soma a −17,6 (gastaría D11).** Esos campos se borran del código, de los registros y de los JSON.
- Transparencia: en la corrida de prueba de las 00:49 (1 semilla, C de uso, umbral −42) el programa llegó a imprimir esos dos números antes de esta corrección. Quedan declarados aquí como vistos por el banco; no se usan para nada ni se comunican.

## D-2 (el modelo en el protocolo de Seki): se compara el PATRÓN
- Seki 🟡 (`figuras/seki2D_ruido.md`): +30 pA: 2 disparos a 0,064 y 0,154 s y luego silencio; +50 pA: ráfaga de ≈ 10 disparos de 0,03 a 0,32 s, silencio y un disparo aislado a 1,20 s; +70 pA: ≈ 92 disparos, durante todo el escalón.
- **Regla:** si el modelo dispara SOSTENIDO durante el pulso (en vez de ráfaga inicial y silencio) a +30 y +50 pA → el fallo está en el generador de disparos (F/C). Si hace RÁFAGA Y SILENCIO como Seki → la diferencia con la 3C está en el estado de partida (H8).
- «Sostenido»: disparos en la segunda mitad del pulso (1,5–3 s) en la mayoría de las semillas; «ráfaga y silencio»: los disparos concentrados en los primeros 0,4 s y ≤ 1 disparo en 1,5–3 s.
