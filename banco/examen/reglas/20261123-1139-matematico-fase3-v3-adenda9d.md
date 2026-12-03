### 14.9 Adenda 9d (datos de montaje del ingeniero; antes de correr la malla de la ronda 4)

1. **Cómo se corre:** `turno.sh motor3/banco3.js SCRIPT=banco/f2/malla.js H=… KA=3.5 P=0 TAU=3580 SS=… M3_VARIANTES=m3_distal_{150|200|250} GNA=… GK=<uno>`.
   - Tamaño de la zona: 20 compartimentos y 8,07 pF a 150 µm; 10 y 2,69 pF a 200 µm; 4 y 0,62 pF a 250 µm.
2. **La malla de g_Na se amplía en los extremos** (en la MISMA corrida por g_Kdr, así que no añade corridas):
   - **150 µm:** se añade g_Na 3;
   - **250 µm:** se añaden g_Na 100, 125 y 150, porque la zona es muy pequeña.
   - 200 µm queda como estaba ({4…80}).
   - Lo elige Seki, como siempre. Los rangos salen de las cuentas de montaje del ingeniero: las corridas de prueba de la 3C sin ruido las hizo él, no el banco, y ninguna puntúa.
3. **D2 (0 disparos antes del escalón) pasa a ser EXIGIDA para todos los modelos desde ahora,** también para los ya puntuados.
   - **Motivo:** el ingeniero vio que con zona de 150 µm y g_Na 30 la célula dispara antes del escalón, con el sello a −45,3. Eso no lo tiene la Full real.
   - Se comprueba en las semillas del final: el candidato queda fuera si dispara antes del escalón en más del 5 % de las semillas.
   - No cambia los puntuados hasta ahora: en la fase 1 y en el motor 3 de las rondas 3b y 3c no hay disparos antes del escalón en la tabla del banco. Si los hubiera, el banco lo dice.
4. **El resto de las adendas 9, 9a, 9b y 9c no cambia.** La distancia ya paga ln 3 en todos los modelos distales.
