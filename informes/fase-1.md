# Misión 3 · Fase 1 cerrada: la prueba decisiva (28/11/2026, 19:28)

**Lo que significa para ti:** la prueba decisiva ha dado **«no pasa»**, así que **vamos por la Fase 2B: construir la Full «física»**. Hemos repetido la Fig. 3C (el único registro real de una Full con un escalón de corriente) partiendo de −45,3 mV, como se registró. La célula real da 8 disparos repartidos; nuestra Full con sodio TEH1 (proteína acompañante del canal de sodio, que el modelo usa solo en parte) **no da ninguno**, en ninguna de las 14 maneras probadas. No es un fallo de montaje: el revisor lo ha recalculado por su cuenta y lo ha comprobado. Esto confirma lo que decían los jueces: la pieza central de la Full v2 no describe bien a la célula.

## Qué ha salido
| Prueba | Resultado |
|---|---|
| **3C desde −45,3 mV** (sello flojo o corriente constante; 50, 100 y 125 pA; 3 y 6 s; 3 repeticiones con otro azar cada una) | Finalista y V9-A: **0 disparos en todas**. Regla de pase: NO PASA en las 14 |
| Control con el sodio original (Wang, sin TEH1) | No se puede mantener a −45,3 mV: se queda en −55 y dispara solo (51–92 disparos) |
| Salman (7 Full reales de otro laboratorio) con la corrección de soma decidida | 0 disparos hasta +350 pA (en Salman disparan 2 de 7). Sale «dentro» solo porque no dispara: no cuenta como acierto |
| Reposo a −62 en vez de −65 mV, en la red | No arregla nada: el pico con olor baja (51 frente a 76 Hz) y la Full 115447 sigue casi muda |

**Por qué no dispara** (cuenta del ingeniero): a −45,3 mV el poco sodio que queda está en ramas lejanas, adonde casi no llega la subida de voltaje; donde sí llega, apenas hay sodio.

**Lo que no sabíamos antes:** el ingeniero y el matemático predijeron por escrito una ráfaga corta de 6–9 disparos. Se equivocaron (dio 0), pero la conclusión era la misma: no pasa.

## Las tres lecturas (biólogo)
1. **Si la célula de la 3C era normal** (lo más probable: un sello flojo en el soma), la pieza TEH1 queda refutada. Proponemos (hipótesis ⚪, sin dato todavía) que la Full real está entre TEH1 y el sodio original.
2. **Si estaba dañada**, mandan la red y Salman, y tampoco ahí sale bien TEH1.
3. **Si estaba despolarizada entera**, también daría 0 disparos.

## Qué viene: Fase 2B
El ingeniero ya tiene el borrador de la Fase 2B. Ahora lo revisa el revisor, y solo entonces se empieza, un paso cada vez:
- **F1:** membrana distinta por zonas, que explique a la vez Salman (46 MΩ) y la 3C (≥ 174 MΩ). MΩ es la resistencia de la célula: cuánto sube el voltaje por cada pA de corriente.
- **F2:** un sodio que no haga de interruptor.
- **F3:** disparos sueltos.
- **F4:** comprobaciones.

Tope: 300 simulaciones. Gastado en la Fase 1: 72 de 90. No hace falta nada de ti.

*Detalle: `informes/m3-prueba-decisiva.md`, `informes/m3-revision-fase1.md`, `banco/registros/m3/fase1.md`. Decisión M3-04 en `informes/DECISIONES-3.md`.*
