# Revisión 30 — Veredicto de H12, informe de la noche a Alberto y regla H13 (prueba previa con la deriva de la 3C)

*Revisor del Equipo Full, 22/11/2026 (mañana). Solo lectura. Leídos: PLAN §12.41–§12.46, `banco/registros/h12/veredicto.md` (las 56 filas), `informes/ronda-5-6-noche.md` (entero), `banco/examen/reglas/20261122-062439-director-H13.md`, `informes/h13-diseno.md` y `figuras/deriva_extra.json`.*

**Siglas:** H12a / H12b = bomba / sodio lento con persistente (solo umbral) · H13 = corriente persistente de sodio que se inactiva despacio (con corriente) · NaP = sodio persistente · D7 = primer disparo · A = potasio activado por calcio · ⚪ = supuesto.

---

## 1. Veredicto de H12 — **bien dicho**
- Lo he comprobado fila a fila: las 48 de H12b quedan «sin umbral admisible» (ninguna pasa D7), y H12a solo cumple con 0,03 mV por disparo (V11, umbral −40, A 2), que es casi no tener bomba. Cumple 1 de 56, y 0 de 16 en la sub-malla central. ✔
- **Precisión de lenguaje:** H12b no llegó a las comprobaciones (D11/D12/D15): falla en la CALIBRACIÓN con D7, es decir, no puede dar el primer disparo tardío con ningún valor medido. Es más fuerte que «no se apoya»: **«H12b no puede dar el primer disparo con sus valores medidos»**. Hay que escribirlo así.
- El aviso de potencia del banco (la referencia sin H12 cumple 3 de 4 con D11, D12 y D15) es importante y debe ir en todo veredicto: con esas tres dianas se distingue poco.

## 2. Informe de la noche a Alberto — **seis frases van más allá de los datos; corregir antes de enviarlo**

| Dice | Problema | Debe decir |
|---|---|---|
| «hemos probado… **todas** las piezas con datos medidos» y «hemos llegado al **límite de los datos publicados**» | No todas: H13 está pendiente, y dSK, KNa y la inactivación lenta a −30/−20 no tienen cinética (sin probar, no descartadas). Y «publicados» lo afirma sin una búsqueda exhaustiva | «todas las piezas para las que hemos **encontrado** datos medidos» · «al límite de los datos que hemos encontrado» |
| H12: «56 combinaciones con valores medidos y **sin ajustar nada**» | El umbral y A se recalibraron con Seki en cada combinación, y D7 eligió el umbral (calibración declarada) | «sin ajustar nada con las dianas de comprobación; el umbral y A se calibraron con Seki y con el primer disparo, como estaba escrito» |
| Saltos: «son de la propia neurona (su parte rápida), **no un error del aparato**» | No está demostrado: se acota el error de la pipeta a ≤ 1,5 mV con la práctica del MISMO laboratorio (Gouwens y Wilson 2009), y se supone ⚪ que Barth-Maron hizo lo mismo | «casi todo es de la propia neurona, según la física y la práctica de ese laboratorio; no está demostrado para estos registros (por eso la pregunta 2 al laboratorio)» |
| «a la meseta de la Full, la de Seki dispararía **30 veces por segundo** y la Full lo hace **1,3**» | Compara la frecuencia INICIAL de Seki (200 ms tras el primer disparo, y además extrapolada: la meseta de la Full, −9,8 sin corregir, está fuera del eje de Seki, que acaba en −15) con la MEDIA de la Full en 6 s. Y los estados son distintos: la Full parte sostenida en −45 por el sello (lo que podría inactivar sodio, H8) | «a voltajes donde la de Seki todavía dispara ≈ 7,5 veces por segundo pasados 2 s, la Full da 1,3 de media; parte de la diferencia puede ser el protocolo (sostenida en −45), no la clase de célula» |
| Calcio T: «en mosca frena las ráfagas» | El dato es de PN, no de LN | «en las PN de la mosca frena las ráfagas» |
| Siguiente paso: pasar al motor real «**fuga del sello** bien resuelta» y «A 2–3 nS» | El sello es una fuga del EXPERIMENTO, no de la neurona: no se pasa a la red. Lo que pasaría es la R pasiva y la R total coherentes con el registro. Y A sale de Seki, el supuesto más frágil: debe ir con ese aviso | «la R pasiva y la R total coherentes con el registro (sin el sello, que es del experimento) · A 2–3 nS, con el aviso de que sale de la clase de Seki, el supuesto más frágil» |

**Además, falta un aviso que estaba vigente:** el escalón de la Fig. 3C es de 50 pA ⚪ (sin escala de corriente) y su duración choca (el pie dice «3-s pulses» y la barra 6 s). Todas las conclusiones de tiempos dependen de eso. Debe ir en el informe, y es una pregunta más para el laboratorio.

El resto del informe está bien y es honesto: H10 (2,8–9,7 veces), A frente a la decisión de Alberto, el criterio de «cumple», que D8–D16 ya no son ciegas, «manda la 3C», la lista de qué medir y el ofrecimiento del correo. Una mejora: en «H10… imposible», añadir «con estas tasas y sucesos independientes», como dice el PLAN.

## 3. ¿Es legítimo usar la deriva de la 3C como prueba que tumba H13? — **Sí en principio, pero la prueba previa tal como está NO compara lo mismo**

**Por qué es legítimo:**
- Es un rasgo medido de la real (−0,05 ± 0,15 mV/s con la mitad del trazo; −0,12 ± 0,14 con el borde inferior), nunca usado para calibrar nada.
- Se miró como contexto (H7d) y en el diagnóstico del ingeniero, pero mirar no es gastar, y menos para REFUTAR.
- La previsión de H13 (deriva negativa de ≈ 7 mV en segundos) y el umbral (0,35 mV/s = −0,05 − 2 × 0,15) están escritos antes de correr.
- Refutar con un dato no usado, con la previsión y el criterio escritos antes, es la prueba más limpia que tenemos. ✔

**El problema: la comparación no es igual a igual.**
- La regla mide la deriva del modelo **SIN disparos** (umbral inalcanzable). La de la real se midió **CON sus 8 disparos** (quitando ± 60 ms alrededor de cada uno).
- En una célula que dispara, hay efectos que dejan su propia deriva y pueden compensar la de la NaP. Por ejemplo, **A (potasio-calcio) se carga con la ráfaga inicial (4 disparos antes de 1 s) y luego se descarga, lo que da una deriva POSITIVA** mientras la NaP se inactiva y da una negativa. Lo mismo con el bajón y la inactivación por uso.
- Sin disparos, solo queda la NaP: la prueba está sesgada EN CONTRA de H13. Si cae así, podría ser un falso negativo.

**Corrección (escribir antes de correr):**
1. La prueba sin disparos se hace, pero **solo puede tumbar si la deriva negativa supera lo que los efectos de los disparos pueden compensar**. Hay que medirlo: correr también el modelo de referencia (sin NaP), CON disparos y con el mismo método de lectura que la real (mitad del trazo con pluma, 0,3–5,5 s, sin ± 60 ms de cada disparo), y dar su deriva. Esa es la deriva que aportan los disparos.
2. **Criterio:** H13 cae sin más solo si, en todo el margen central, (deriva sin disparos de H13) + (deriva que aportan los disparos en la referencia) < −0,35 mV/s. Si queda dudoso, no se tumba: se corre la cadena completa y la deriva se mide CON disparos y con el mismo método que la real, y esa es la que decide.
3. Si la deriva con disparos de H13 es plana y la sin disparos es negativa, se dice claramente: «la NaP queda compensada por los efectos de los disparos». Eso es una predicción del modelo que habría que comprobar.

**Lo demás de la regla H13 está bien:** un solo número libre (g_NaP), con margen ×0,5/×2 desde la densidad de aCC, sin elegir; límite físico de estabilidad; s única (sin doble cuenta); P = pF = 0,205 del mismo trabajo que la densidad; sello y R rehechos con la NaP dentro; aviso de que puede empeorar D7; la cadena completa, como H12, si pasa.

## 4. Veredicto
- H12: bien dicho, cambiando «no se apoya» por «no puede dar el primer disparo con sus valores medidos», y con el aviso de potencia.
- Informe de la noche: **corregir las 6 frases y añadir el aviso del escalón (50 pA ⚪; 3 s / 6 s) antes de enviarlo.**
- H13: la deriva de la 3C es una prueba legítima para tumbar, **pero comparando igual a igual**: añadir la deriva que aportan los disparos (la referencia con disparos y la misma lectura) antes de tumbar con la versión sin disparos.
