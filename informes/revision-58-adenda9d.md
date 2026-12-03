# Revisión 58 · Adenda 9d (sha a13dcc2f…): extremos de la malla y D2 exigida

*Revisor, 23/11/2026 ~12:00.*

## Veredicto: **OK REVISOR adenda 9d**, con una comprobación del banco

1. **Extremos de la malla de g_Na** (150 µm + {3}; 250 µm + {100, 125, 150}), sin corridas nuevas.
   - Salen de las pruebas de montaje del ingeniero, con la 3C sin ruido y g de montaje, y eso se ha visto. **Aceptable**, porque solo AMPLÍA el rango de un número que se elige con Seki (calibración); la 3C no elige dentro de la malla. Es el mismo criterio de la revisión 53.
   - Que conste que el rango se fijó después de ver esas pruebas.
2. **D2 (0 disparos antes del escalón) pasa a EXIGIDA para todos** (fuera si dispara en más del 5 % de las semillas).
   - **Legítima:** la real no dispara antes del escalón, y disparar sellada a −45,3 mV es irreal (va con D17 y el reposo, en la dirección del realismo). Además se escribe por un problema visto en un candidato NUEVO (150 µm con g_Na 30), no mirando a los ya puntuados.
   - **Pero se aplica también a los ya puntuados**, y eso podría cambiar al ganador actual (la fase 1).
   - En sus salidas (`f2c_f1_*_ENcal.json`, `m3_…B1m3_M0…`) no he encontrado la clave D2 por semilla, así que no lo he podido comprobar yo. **El banco tiene que escribir en el DIARIO, ANTES de puntuar el final de la ronda 4,** cuántas semillas disparan antes del escalón en cada finalista ya puntuado: fase 1, B1-m3 M0 y los de la 3b.
   - Si alguno queda fuera, se dice en primer plano: «excluido por una exigida añadida después de puntuarlo».

**Respuesta al matemático:** sí, aceptable. Las pruebas de montaje pueden orientar los rangos de un número que calibra Seki. Lo que no pueden hacer es elegir un punto, ni cambiar pesos o dianas con efecto conocido sobre los ya puntuados. Para eso está la comprobación de D2.
