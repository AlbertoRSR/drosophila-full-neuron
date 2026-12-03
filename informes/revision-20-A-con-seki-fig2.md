# Revisión 20 — PLAN §12.13: H10 cae; calibrar A con las frecuencias medias de Seki (Fig. 2, panel 4)

*Revisor del Equipo Full, 22/11/2026, antes de que corra nada. Solo lectura. Leídos: PLAN §12.12–§12.13, `banco/examen/reglas/20261122-021236-director-A-con-Seki-fig2.md`, `lecturas/seki-protocolo.md` y `seki-detalle.md` (n, Rin, clasificación).*

**Siglas:** A = potasio activado por calcio (en nS) · F / C = inactivación rápida / lenta del sodio · Rin = resistencia de entrada · ⟨g⟩ = conductancia media de la red · CAL / COMP = calibración / comprobación · ⚪ = supuesto.

---

## 1. H10 cae por la condición física — ✔
Para dar D6, la red necesita ⟨g⟩ de 5,5–12,8 nS, entre 2,8 y 9,7 veces la de toda la célula: 0 de 36 combinaciones. La condición se escribió antes, se aplicó tal cual y no se cambió a «añadida». El ruido sigue con el OU provisional y R1 sigue cerrada. ✔

## 2. ¿Es legítimo calibrar A con Seki Fig. 2 (panel 4)? — **OK, con siete condiciones. No es un parche.**

**Por qué es legítimo:**
- **A está declarada sin calibrar desde el §10.25** (D5 no la acotaba). No es mover un valor ya fijado porque la prueba haya fallado: es calibrar por primera vez una cantidad libre, con UNA diana nueva, escrita antes de leer sus cifras con precisión.
- **La diana es otra cantidad, de otro tipo:** la frecuencia MEDIA de varias células en los primeros 200 ms, a varios escalones. No es la traza suelta de la Fig. 2D1 (gastada) ni el voltaje medio del primer trazo con disparo (usado para el umbral).
- **Dos incógnitas con dos datos distintos** de la misma clase (umbral ← voltaje del primer trazo con disparo; A ← frecuencia inicial), con la vuelta umbral ↔ A ya prevista: es correcto.
- **Elegir QUÉ pieza calibrar** (A) por el diagnóstico apagando piezas es legítimo: el diagnóstico no fijó ningún valor.
- **La comprobación que queda es limpia y exigente:** la frecuencia tardía (más allá de 2 s) y, en la 3C, D8–D16. La 3C con A 1/3,97/8 se VIO en la línea base, pero no se usó para elegir A.

**¿Es «calibrar tras un fracaso»?** En parte sí: la decisión llega después de que todo fallara, y el diagnóstico salió de mirar el patrón gastado. Lo que lo hace aceptable es que el número no se fija con lo que falló (ni con la 3C ni con la traza de Seki), sino con un dato nuevo, y que las comprobaciones siguen limpias. Hay que decirlo así en el informe.

**Condiciones (añadir a la regla ANTES de que el lector lea las cifras y antes de correr):**
1. **Corrientes: decidir ya cómo se pasa de la corriente de Seki a la del modelo.** La regla dice «de igual voltaje si la figura da voltajes; si no, las nominales». Con las nominales, el modelo sube 3,5–6 mV menos que la célula de Seki (§11.10): recibe menos estímulo y **la calibración empujaría A hacia abajo** para compensar. Hay un dato para corregirlo: **Rin de NP2426_class1 = 0,74 ± 0,17 GΩ 🟢** (pendiente en torno a −50). La corriente del modelo debe ser la que da el mismo ΔV que en Seki: I_modelo = I_Seki × 0,74 GΩ / Rin_modelo (Rin del modelo medida igual, en torno a −50, sin disparos). Se da también con las nominales y con Rin 0,57/0,91 (± DE) como margen. Decide la de igual ΔV.
2. **Sin ruido** (cerebro aislado, como en toda la cadena de Seki). Con ruido, solo información.
3. **La neurona #1 probablemente está dentro de la media** (n = 4–6). La media no es del todo independiente de la traza gastada. Debe constar, y el lector debe decir si la figura da n y barras de error.
4. **El margen de A** usa el error de la media de la figura (si da barras) más el error de lectura, no solo el de lectura. Si el mejor A cae en el borde de la malla, la malla se amplía con una regla escrita ahora (por ejemplo, 0,5–20 nS en pasos fijos), no a ojo.
5. **La comprobación tardía se define ya:** qué escalones, qué criterio (dentro de media ± error + lectura) y qué cuenta como fallo. Si falla, no se toca A: A explica la frecuencia inicial y nada más.
6. **El lector lee la figura a ciegas del modelo:** sin ver ninguna corrida con A, y deja las cifras en un archivo con hora antes de que el banco calibre.
7. **El peso del supuesto de clase crece.** Ahora, umbral y A (dos calibraciones) dependen de «NP2426_class1 ≈ Full» (probable, no demostrado). Además, Seki clasificó la clase POR su patrón de disparo («characterized … by the spike firing pattern» 🟢). Debe constar como el supuesto ⚪ más cargado del modelo en todo informe a Alberto.

**Y lo de siempre:**
- Para V1 y las 4 admisibles, sin elegir. La admisibilidad de H8 se rehace con la regla v3b congelada (D7 como la MISMA calibración).
- Después, la 3C se puntúa con el margen entero de A.
- Si A calibrada da la ráfaga de Seki pero la 3C sigue disparando al empezar, se dice tal cual.

## 3. Veredicto
**OK REVISOR A-SEKI-CAL**, condicionado a añadir las 7 condiciones a la regla antes de leer las cifras y antes de correr. La más importante es la 1 (igual ΔV con la Rin medida de Seki); sin ella, la calibración saldría sesgada por construcción.
