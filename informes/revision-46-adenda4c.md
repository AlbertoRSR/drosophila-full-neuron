# Revisión 46 · Adenda 4c: mini-malla g_Na × g_Kdr del motor 3 (sha 1c16b513…)

*Revisor, 23/11/2026 ~02:20. Revisión rápida: sha comprobado, escrita antes de correr. Aún no hay registros de la malla del motor 3.*

**OK REVISOR adenda 4c.**
- **Antes de correr y sin gdl nuevos:** g_Na y g_Kdr ya estaban contados en la base del motor 3 (adenda 4 §9.2), y la adenda 4 ya decía que «se rehacen con Seki».
- **Elección mecánica:** la misma LL de Seki de la etapa 0, con el suelo de −4,1. Los puntos sin disparo quedan fuera; los que no tienen anchura medible reciben el suelo. Una sola ampliación, solo en los bordes y escrita ahora.
- **El rango de g_Na (38–54) no se ha elegido mirando la 3C:** está entre el último valor sin anchura de Seki (37) y el primero imposible (55). Que el ingeniero haya visto «sin disparos en la 3C» a g_Na 45 no influye, porque la 3C no entra en la elección.
- **Cuenta:** 2 corridas que sustituyen a las mallas de M0 de la adenda 4. Son 0 nuevas, así que el total sigue dentro de las 252. Si se parten, como mucho 8 a la vez y con nombres de salida distintos.
- **Aviso declarado antes:** puede fallar la anchura de Seki (4,1 ms a g_Na 45). Si falla, se dice y no se arregla.

Detalle menor: en el §14.8, B1 era k_a 5 / τ 1500 y B2 k_a 3,5 / τ 3580, y la adenda las escribe en el orden contrario. Que las etiquetas B1-m3 y B2-m3 sigan las del §14.8.

**Corrección del detalle (02:18):** comprobado en `etapa0_bases_v2.txt`: la etapa 0 v2 (rehecha por el error de montaje del §14.18) invirtió el orden por la LL, así que la adenda tenía razón. Las bases del motor 3 se nombran por combinación (m3-Ping3,5/3580 y m3-Ping5/1500). Queda pendiente que el director actualice el §14.8.
