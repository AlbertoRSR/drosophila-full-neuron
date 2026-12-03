# Revisión 62 · Adenda 11: ronda 6, la última (sha 5fbe8f33…)

*Revisor, 23/11/2026 ~15:20. Leído: la adenda 11 y PLAN §14.49.*

## Veredicto: **OK REVISOR adenda 11**, con 1 corrección barata

**Bien:**
- **Escrita antes de correr. Las 2 pruebas cortas del ingeniero** (2–7 disparos con g_Kdr 90–150) **están declaradas.**
- **El rango tiene base:** el r4 quedó en el BORDE de su malla de g_Kdr (30), y la única zona de disparo publicada en mosca (Gunay 2015) lleva ≈ 390 nS/pF de Shab.
- **gdl:** + ln 2 por abrir la ronda mirando la 3C. Ampliar la malla de un número que elige Seki no añade nada (el mismo criterio de las revisiones 53 y 54). El dato de Gunay no quita la penalización. Coherente. ✔
- **Elección mecánica con Seki;** los mismos filtros (reposo, pasivo a 40/50/60 pA y D2); los 2 mejores al final. ✔
- **Criterio de cierre escrito ahora:** F = fracción de semillas con ≥ 1 disparo después de 0,5 s, con su intervalo binomial. Si el intervalo cruza 0,5 cuenta como «no», que es lo conservador. Es la última ronda pase lo que pase. ✔
- **Cabida:** 20 corridas en tandas de ≤ 8, dentro de 450. ✔

## Corrección
1. **g_r (la A rápida) hay que recalibrarla con la curva inicial de Seki en los 2 finalistas.**
   - «A no depende de g_Kdr en Seki inicial» es una afirmación sin comprobar. La curva inicial de Seki es la relación frecuencia–corriente, y un Shab 2–8 veces mayor cambia la repolarización y la frecuencia.
   - g_r se calibró en el r4 con g_Kdr 30. Dejarla fija puede cargar el bloque de Seki de la puntuación con un desajuste que no es del modelo, sino de no haberla rehecho.
   - Es la regla de siempre (g_r «se rehace siempre», adenda 4b). Cuesta 2 corridas de `curva.js`: **total 22**.
   - Si no da tiempo, como mínimo hay que informar el χ² de la curva inicial con g_r 3 en cada finalista, frente al del r4.

Con esa corrección, que se apunta en una línea (11a) antes de puntuar el final, la ronda 6 puede correr ya.

**Adenda 11a (sha 08974268, 15:19):** corrección aplicada. g_r se recalibra con curva.js en los 2 finalistas (22 corridas); si no diera tiempo, se informa del χ² y se marca «no recalibrada». **OK REVISOR adenda 11 completo.**
