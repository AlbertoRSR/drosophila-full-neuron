# Revisión 47 · full2.js 42b1beef y la malla de M3

*Revisor, 23/11/2026 ~02:30. Visto rápido: el diff contra 4ae1e948, `motor2/pasivo_f3/igual_864.log` y el plan del banco (`banco/registros/fase3/etapa1_t1.txt` y `_t2.txt`).*

**OK REVISOR full2.js 42b1beef.**
- **Cambios aditivos:**
  - (a) Los barridos del respaldo del estacionario llegan ahora hasta +50 mV en lugar de −10. Solo actúan cuando el Newton normal no converge.
  - (b) `rPasivaPara` crea sus neuronas `sinReposo`. Sus cuentas fijan el electrodo, así que no usan el reposo libre.
- **Igual bit a bit** que antes (pasivo estacionario y protocolo, reposo y 3 s de 3C) en B1/B2 × M0, M1, M2, M2×2, M2 τ400, M4 y M5.
- **Las dos «✗» del registro son M3** (P medido). Dan imposible con la versión antigua y con la nueva; solo cambia el texto del error. No son una diferencia de resultado.

**M3 y su malla:**
- La regla v3 lo prevé: en §1, «g_Na y g_Kdr se rehacen con la malla», y en §3 son 12 corridas para M3 (4 de malla + 4 de curva + 4 de 3C, en las dos bases).
- El banco ya lo tiene en el plan: `etapa1_t1/t2`, `malla.js P=wang/lin` con su propia lista de g_Na por base.
- Si ninguna g_Na de la malla da un pasivo posible y Seki dentro de la admisión absoluta, M3 queda «no calibrable», no corre curva ni 3C y se informa. Es lo mismo que pasó en la fase 2 (§13.23), y no es motivo para tocar nada.
- **Cuenta:** 4 corridas como mínimo y 12 como máximo, dentro del tope.
