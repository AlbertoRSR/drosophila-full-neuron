# Equipo Full · Lo que ha pasado esta noche (23/11/2026, 09:15)

*Para Alberto. Detalle en `informes/PLAN.md` §14.*

## En tres frases

1. Todavía **no hay Full entregable**: seguimos buscando, como pediste («haced otro motor, y otro»).
2. Hemos construido un **motor 3 con la forma real de la Full** (su árbol de FlyWire), que acierta por primera vez lo lento: reposo −62,6 mV (real −61,8), la meseta del escalón, la pausa y ningún disparo en reposo. **Pero no dispara** en la Fig. 3C: le falta sodio disponible en la zona de disparo.
3. Ahora corren en tu PC dos rondas para darle ese sodio (sodio concentrado en el tronco; y otras curvas del sodio medidas). La segunda es la que más promete en los datos de Seki (umbral −31 mV, real −36; anchura 2,27 ms, real 2,1).

## Lo hecho esta noche

- **Lo que pediste:**
  - **Ajuste pasivo:** arreglado. De 194 casos que fallaban, 19 funcionan y 175 no tienen solución de verdad.
  - **Motor real:** el error de B y E (escalados con 1/R) está arreglado en una copia, comprobada y aprobada. El otro error (doble inactivación del sodio) **no existía** en el motor real, solo en nuestra copia. El arreglo **no está aplicado**: el sistema de permisos no nos deja escribir en el motor real. Se aplicará junto con la Full ganadora, con tus tres órdenes de `informes/tecnico-motor-real-f3.md` §7.
  - **Pieza A:** rehecha con dos velocidades. En la competición solo ayuda un poco; no es la pieza que falta.
- **Competición entre motores** (regla escrita y revisada antes de simular):
  - **Motor 2** (fase 2): sale mal; ninguna pieza lo arregla.
  - **Modelo de la fase 1:** gana por puntos el primer final, pero dispara 39 veces (real 8) y al instante (real 0,17 s). No lo considero entregable.
  - **Motor 3:** lo lento, bien; los disparos, nada.
- **Dos fallos nuestros encontrados y arreglados:**
  - el reposo del motor 2 no se calculaba bien;
  - el ruido de fondo estaba mal escalado (hacía disparar en reposo). Ahora es un ruido «de sinapsis», igual para todos.

## Lo que falta

1. Terminar en tu PC las dos rondas del motor 3 (unas horas: cada simulación del árbol tarda casi una hora).
2. Si alguna dispara bien, es la candidata. Si no, otra ronda con su regla escrita antes.
3. Informe de entrega con la Full elegida, todo lo que no está medido marcado, y la cuenta total de modelos probados.
4. Aplicar el motor real (te lo pediré).

## PDF que nos faltan (si puedes bajarlos)

- **Gouwens NW, Wilson RI (2009)** J Neurosci 29:6239–6249, «Signal propagation in Drosophila central neurons» (PMC2718812). Para afinar el motor 3.
- **Manual del amplificador Axopatch 200B** (Molecular Devices). Para saber si la subida brusca de la Fig. 3C puede ser del electrodo.

Súbelos a `~/proyectos/mosca-lecturas/pdf/`.
