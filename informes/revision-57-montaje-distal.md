# Revisión 57 · MONTAJE de la zona distal del motor 3 (full3.js 941bb0a9…, parametros-full3.json c626b80f…)

*Revisor, 23/11/2026 ~11:55. Comprobado: los sha con `sha256sum` (son los del DIARIO y de CAMBIOS-MOTOR3; los primeros que dio el ingeniero, de9d1f6b y 6c6d4a15, estaban mal escritos y él mismo lo corrigió); el diff con `full3_v1.js` (8 líneas) y los registros `m3_4_*.log`.*

## Comprobado
- **Código:**
  - `zona: 'distal'` con `zona_desde_um` (da error si no tiene valor);
  - la clase siz = compartimentos de primarias y núcleo con `dist_um ≥ desde`;
  - el cuerpo sigue siendo cuerpo; el tronco, las primarias más cercanas y los equivalentes pasan a ramas;
  - 'repartida' y 'tronco' van por la MISMA función de antes. ✔
- **Igualdad:** la zona 'repartida' (B1-m3) es igual a la v1 bit a bit (0 mV, mismo reposo y disparos). ✔
- **150/200/250 µm** (O'Dowd × Wang, g de montaje):
  - zonas de 8,07 / 2,69 / 0,62 pF;
  - pasivo de la 3C posible a 40 y 50 pA en 6 de 6;
  - reposo libre en −62,9…−63,0 mV, con residuo ≤ 7e-11 pA. ✔
- **El banco arrancó la malla a las 11:39**, después del montaje (11:36) y con estos sha. **No hay que repetir nada.**

## Avisos (no bloquean)
1. **La 3C sin ruido del montaje la vio el ingeniero** (un primer disparo a 0,34 s con 200 µm y g_Na 30). Es informativa y con g de montaje, no de calibración, y no ha servido para elegir nada: la elección es por Seki (adenda 9). Pero ya no es del todo «a ciegas» para el ingeniero; que conste.
2. **El detalle del árbol llega a 276 µm** (no se extendió a 300). La variante de 250 µm deja una zona de 0,62 pF. Está declarado. Si gana la de 250, se dirá que la zona es muy pequeña.
3. **La condición M3-3 de la revisión 45** (paso de tiempo con la primera célula calibrada que dispare) sigue abierta. Este puede ser el primer motor 3 que dispara en la 3C: que se haga con el candidato de la ronda 4 antes de su final.

**MONTAJE OK zona distal.**

## M3-3 cerrada (13:32)

`motor3/m3_3_distal_comparacion.log`: **M3_3_OK**. Candidato distal 200, O'Dowd × Wang, g_Na 60, g_Kdr 30; 10 semillas emparejadas.
- D7, D10, D11, D15 y D2 coinciden entre 0,025 y 0,0125 ms, con diferencias por debajo de la 4.ª cifra decimal, muy por debajo de sd/4.
- Los instantes de disparo coinciden en la rejilla de 0,05 ms del banco (declarado).
- Que el paso fino se aplicó de verdad lo confirma el coste: 8,5 s de CPU frente a 4,7 s por 3C.
- **Se queda el paso de 0,025 ms.** Queda cerrada la condición de las revisiones 45 y 57.

Información para la entrega:
- este candidato da un solo disparo por semilla (D10 = 1, real 8) y D11 −19,3 (real −17,6);
- su E_n de −93,87 mV está FUERA de −90…0, así que se informa sin recortarlo (adenda 5c).
