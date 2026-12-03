# Revisión 13 — PLAN §10.17–§10.20: R1 sellada, firma de H7d y H7c como candidato

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Leídos: PLAN §10.17–§10.20, `figuras/tramos_3C.json`, `figuras/deriva_extra.json` (vía PLAN), horas de los archivos (`stat`) y de las copias del PLAN, DIARIO l. 70–79.*

**Siglas:** R1 = reserva sellada (ruido de la Full en reposo, Fig. 3B, ≈ −61 mV) · D6 / D13 = ruido en la meseta / antes del escalón · H7c = ruido de la red (sináptico) · H7d-2 = ruido de los propios canales de sodio · ACh = acetilcolina · ECl = inversión del cloruro · OU = ruido de corriente con memoria.

---

## 1. ¿Algo gasta R1? — **No, de momento.** Pero falta registrar UNA previsión

- R1 sigue sellada y sus previsiones por fuente están escritas antes de abrirla (§10.18): ACh 1,35–1,44 · GABA_A 0,79 (cloruro de pipeta) / 0,20 (natural) · potasio 0,70 · sodio 0,12. ✔ Abrirla una sola vez, con un candidato cerrado, es lo correcto. ✔
- **Falta la previsión del candidato REAL.** H7c tal como la define el §10.20 es una MEZCLA (ACh de ORN/PN + GABA de LN, con las proporciones de FlyWire). Las previsiones registradas son por fuente pura, y la mezcla puede dar cualquier cosa entre 0,20 y 1,44. Si se abre R1 sin haber escrito antes la previsión de la mezcla, R1 serviría para elegir la mezcla, y se gastaría. **Condición:** antes de abrir R1, escribir la previsión numérica de la mezcla concreta (pesos de FlyWire × frecuencias de disparo de los presinápticos con dato, y ECl decidido), con su margen.

## 2. Problema de fondo con H7c: con lo registrado, su signo es el equivocado en la Full

D13 está gastada para ELEGIR, pero sigue siendo un dato: un candidato no puede contradecirlo sin decirlo.
- La previsión del cociente meseta/antes para la ACh es **0,38–0,52 (el ruido encoge)**, y el 52 % de las entradas de la 7178 son de ACh (§10.9). El GABA con el cloruro de la pipeta da 1,28. Cualquier mezcla de las dos queda **por debajo de 1,28**, pero la real es **1,38**.
- Solo el GABA con cloruro «natural» en las ramas (−65/−70 ⚪, ×1,9–2,1) puede subir la mezcla a 1,38. Esto exige dos supuestos que hay que escribir ANTES de programar: (a) que en el árbol, lejos de la pipeta, el cloruro NO lo fija la pipeta (Wilson y Laurent 2005 dicen que con esta pipeta el GABA invierte cerca de ECl de la pipeta, al menos cerca del soma); y (b) que el ruido de la red en la Full es sobre todo de GABA, no de ACh, aunque haya más sinapsis de ACh.
- Si para que H7c dé 1,38 hace falta elegir el ECl de las ramas o el peso del GABA, eso es una **CAL con D13**. Se puede hacer (D13 ya está gastada), pero hay que declararlo así, un solo número, y entonces **R1 queda como única comprobación**.
- **Además, lo escrito para Seki:** H7c prevé en Seki ×0,7–1,4, sin llegar al ×1,8 (DIARIO 00:26). Seki está gastada para H7d, pero no para H7c: su crecimiento ×1,8 en el cerebro AISLADO queda sin explicar por H7c y debe constar como dato en contra, o como «otra fuente en Seki» (sodio cerca de su umbral) escrita como tal.

**Veredicto:** H7c es aceptable como candidato que se va a programar, y no es un parche, porque no se ha movido ningún número. Pero no está «elegida por los datos»: hoy tiene el signo en contra con la mezcla medida, salvo un supuesto ⚪ sobre el cloruro de las ramas. El PLAN debe decirlo así.

## 3. Firma de H7d en la 3C (§10.19–§10.20) — **válida como prueba débil**

- Método y ventanas: lectura vectorial con pluma (como D6), tramos 0,3–2,0 · 2,0–3,7 · 3,7–5,5 s, sin ±60 ms de los disparos, sin quitar deriva (la meseta no tiene: −0,05 ± 0,15 mV/s). Los números coinciden con `tramos_3C.json`: 1,82 ± 0,39 · 1,38 ± 0,38 · 1,85 ± 0,37; cociente 1,01 ± 0,30. ✔ Ningún número movido: no es un parche.
- La conclusión que da el director («no hay prueba de que domine; no demuestra que no haya sodio») es la correcta. Una precisión: el error ±0,30 hace que el umbral 0,75 quede a menos de 1 error. La prueba **no tenía potencia** para separar las dos hipótesis, y así debe constar.
- **Orden temporal (aviso, no fallo):** la regla del §10.19 entró en el PLAN entre las 00:27:16 (copia sin §10.19) y las 00:28:07 (copia con §10.19). La medida (`tramos_3C.py/.json`) es de las 00:27:42. El diario (00:27) dice «registrada antes de medir», y es creíble: el lector tuvo que recibir las ventanas de alguien. Pero los archivos no lo demuestran. **Desde ahora, cada regla de decisión se escribe en un archivo propio con hora (por ejemplo, `banco/examen/reglas/<id>.md`) ANTES de enviar la orden de medir**, y la orden lo cita.
- Los «tramos de la meseta» quedan gastados para H7d (ya se han usado para decidir sobre ella).

## 4. OU provisional en la cadena (§10.17) — ✔
Es honesto: se calibra con D6, se declara que no explica D13 ni el crecimiento, y se rehace todo lo que dependa de él si entra otra pieza de ruido.
