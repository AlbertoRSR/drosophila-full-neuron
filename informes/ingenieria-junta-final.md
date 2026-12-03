# Junta de evaluación: por qué el mejor del motor 3 da un solo disparo, y qué queda (ingeniero)

*23/11/2026. PLAN §14.48. Dos pruebas cortas en el PC: 3C sin ruido, quitando o cambiando piezas de una en una.*

**Pruebas:**
- `motor3/pruebas/junta_r4.js` → `motor3/junta_r4.log`: mismo pasivo que el banco; diagnóstico, no candidato.
- `motor3/pruebas/junta_kdr.js` → `motor3/junta_kdr.log`: pasivo recalculado de verdad.

**Modelo:** el mejor de la ronda 4: zona distal 200 µm, O'Dowd × Wang, g_Na 60, g_Kdr 30, A 3.

## 1. Qué pasa tras el primer disparo

En la zona, con el compartimento más alto:

| Momento | V | h | s1 | s2 | Shab abierto | g de A |
|---|---|---|---|---|---|---|
| antes del escalón | −57,7 | 0,95 | 0,91 | 0,91 | 0 | 0 |
| +5 ms | −49 | 0,85 | 0,88 | 0,91 | 0,0002 | 0 |
| **+50 ms** | **−23,4** | **0,06** | 0,74 | 0,90 | 0,009 | ≈ 0 |
| +200 ms | −23,4 | 0,06 | 0,30 | 0,87 | 0,009 | ≈ 0 |
| +1 000 ms | −29,1 | 0,14 | 0,06 | 0,70 | 0,002 | ≈ 0 |

**Lectura:**
- Tras el disparo, la zona NO se queda «comprimida» en −36 como predije en la ronda 4: sube a −23 (como el soma) y ahí se queda. Su propia corriente de ventana la sostiene arriba. **Es un bloqueo por despolarización:** h ≈ 0,06 y no hay potasio que la baje.
- **No es la inactivación lenta s:** quitándola sale igual, 1 disparo.
- **No es A:** tal como está (K 10, repartida por capacidad), en la zona vale ≈ 0,0003 nS tras un disparo. Quitarla o triplicarla no cambia nada.
- **Es la falta de potasio que no se inactive en la zona.** Prueba de quitar y poner, con el pasivo fijo:

| Cambio | Disparos | Zona a +1 s |
|---|---|---|
| base (g_Kdr 30) | 1 | −29,1 |
| sin Shab | 1 | −26,6 (peor) |
| Shab sin su inactivación lenta hK | 2 | −36,5 |
| Shab × 3 (g_Kdr 90) | 3 (0,238–0,250 s) | −32,6, h 0,23 |

**Con el pasivo recalculado de verdad (`junta_kdr.log`):**

| g_Kdr (nS/pF) | Pasivo a 40/50/60 pA | Disparos en la 3C sin ruido |
|---|---|---|
| 30 | posible | 1 (0,130 s) |
| 60 | posible | 1 (0,141 s) |
| 90 | posible | 2 (0,202 y 0,208 s) |
| 150 | posible | **7, pero en RÁFAGA** (0,237 a 0,279 s, cada ≈ 7 ms) |

En ningún caso hay disparos antes del escalón.

## 2. ¿Hay una vía con datos?

**Sí, una, y es barata: más Shab en la zona distal.**
- **Por qué es razonable con datos, sin mirar la 3C:**
  - en la ronda 4 la malla de g_Kdr acababa en 30 nS/pF y el mejor punto cayó en ese BORDE;
  - la única SIZ publicada de mosca (Gunay 2015, Tabla 6) lleva 700 nS de Ks en 1,8 pF ≈ **390 nS/pF**, 13 veces más que nuestro borde;
  - el pasivo de la 3C sigue siendo posible hasta 150 nS/pF, porque el Shab está inactivado a −45 mV (hK).
- **Lo que espero, escrito ANTES de correr con ruido:**
  - una ráfaga inicial de 2–7 disparos a 0,2–0,28 s: demasiado juntos frente a la 3C real (0,17; luego 0,58, 0,85, 0,98…);
  - después, la zona queda más baja (−30…−33 mV, h ≈ 0,2) y no bloqueada, así que **con el ruido pueden salir disparos tardíos sueltos.** Esa es la parte que de verdad falta: pausa y tardíos;
  - riesgos: Seki cambia (umbral y anchura) y hay que recalibrar g_Na; la ráfaga puede hacer D10 demasiado alto y D16 malo.
- **Lo que NO da disparos con base en datos:** A más fuerte o más rápida (con K 10 no actúa en la zona; cambiar su forma sería un parche sin dato) y un Kv rápido nuevo (no hay medida de su densidad en una SIZ de LN).

## 3. Recomendación

**Una ronda más (ronda 6), corta y escrita antes; si no da pausa y tardíos, se cierra con lo que hay:**
1. **Modelo:** el mejor del motor 3 de la ronda 4 (zona distal 200 µm, O'Dowd × Wang, P 0, A 3), con el ruido de la ronda 4 (E_n). No uso el ruido sináptico, que cayó por D2.
2. **Ampliar g_Kdr de la zona a {60, 90, 150, 250} nS/pF** (por encima del borde 30; motivo: Gunay, no la 3C), con g_Na recalibrado por Seki en cada uno, como en la ronda 4. Filtros: reposo, D2 y pasivo a 40/50/60 pA.
3. **Final de la 3C** con los 2 mejores por Seki, con la misma puntuación.
4. **Coste:** ≈ 4 mallas de Seki más ≈ 16 corridas del final, unas 25 en total (tope 450).
5. **Criterio para cerrar, escrito ahora:** si el mejor de la ronda 6 no tiene al menos un disparo después de 0,5 s en la mayoría de semillas (pausa y tardíos), el motor 3 ha llegado a su techo con los datos que hay. Entonces se cierra con la entrega honesta (§14.33) y se piden datos al laboratorio de Wilson:
   - registro desde la zona o desde las neuritas;
   - corrientes de K en LN;
   - si el escalón de la 3C es de 40, 50 o 60 pA.

**Si el director prefiere no abrir más rondas:** cerrar ahora es defendible. El motor 3 de la ronda 4 acierta lo lento, el reposo y el primer disparo, y su fallo (un solo disparo) tiene una causa identificada (§1) con una palanca concreta y barata (§2) que quedaría como primera recomendación de la entrega.
