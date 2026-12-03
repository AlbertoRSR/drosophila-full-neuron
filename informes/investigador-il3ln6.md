# il3LN6 de Salman 2026: tasa de disparo en reposo, célula a célula (P2-83/84, familia GABA)

*Investigador, 27/11/2026. Todo 🟢 medido por nosotros en los .abf de OSF; lo que es interpretación va ⚪.*

**Código y datos:**
- registros continuos: `figuras/salman_continuos.py` + `salman_continuos_juntar.py` → `banco/salman_il3ln6_continuos/*.json` y `banco/salman_il3ln6_continuos.json`;
- escalones: `figuras/il3ln6_escalones.py` → `banco/salman_il3ln6_escalones.json`.

**Siglas:** il3LN6 = LN de GABA gigante con ramas en los dos lóbulos (1 por lado; «Keystone» en los datos de Salman).

## 0. Respuesta corta

- **En reposo, las il3LN6 de Salman casi no disparan: 0,026 ± 0,068 disparos/s** (media ± DE de 8 células; mediana 0).
  - **6 de 8 no dan ningún disparo en reposo**, en 120–260 s cada una.
  - N2 da 1 en 257 s y N7 da 2 en 177 s.
  - Solo **N8 (de 2024) dispara: 0,19 Hz**, pero está a −34 mV, por encima del criterio de exclusión del propio Salman («> ~−40 mV»).
  - Sin N8: **0,002 ± 0,004 Hz** (n = 7).
- 🟢 Coincide con el artículo: «Although all three LN types had relatively little spontaneous activity, both the lLN2F_bs and il3LN6s produced action potentials, while the lLN2Ps did not» (Salman 2026, Resultados, `fable_ln/Salman_2026.txt` l. 43).
- **Además, 7 de las 8 no disparan ni con escalones grandes.**
  - Hasta +175…+1 400 pA, con el voltaje del escalón llegando a −5 mV, no hay ni un disparo ni ningún suceso de ≥ 2 mV de prominencia; la dV/dt máxima es ≤ 0,8 V/s.
  - Solo N8 dispara (desde 0 pA; 4 disparos a +350 pA).
  - ⚪ En el soma de estas il3LN6, los disparos no se ven: o no los hay, o nacen lejos y no llegan.

## 1. Material

- **Archivo:** `il3LN6s Keystones current clamp and I0 experiments.rar`, componente «Figure 3b» de OSF.
  - https://osf.io/download/p5w6u/
  - 122 MB; sha256 3b8ba255…, igual al publicado.
  - Público y gratis; abierto con el unrar de rarlab sin sudo.
  - En `descargas/salman-il3ln6/` (fuera de git).
- **Células:** 8 (N1–N8; N1–N7 de julio–agosto de 2023 y N8 de mayo de 2024).
  - La hoja `cc_analysis.xlsx` trae 7 pestañas «KS» (il3LN6).
  - El artículo dice n = 17.
- **Archivos por célula:**
  - 2 registros continuos «Opto_odor_stim_new» de 48–154 s, a 50 kHz y sin corriente inyectada (N6 no tiene);
  - 11–17 archivos de escalones (5 kHz, 1 kHz de filtro, escalón de 500 ms, −480…+1 400 pA).
- **Detector:** el de P2-11: prominencia ≥ 10 mV, subida ≥ 5 V/s, bajada ≥ 5 mV en 10 ms.
- **Reposo en los continuos:** tiempo con la célula entera, fuera de eventos y escalones de voltaje, como en `lecturas/salman-continuos.md`.
- **Reposo en los escalones:** de 0 a 65 ms y de 596 a 1 000 ms de cada barrido.

## 2. Tabla por célula

Columnas:
- **Continuos:** segundos de reposo, disparos, Hz y V de reposo (mediana, mV).
- **Escalones, fuera del escalón:** segundos, disparos y V base (mediana).
- **Total:** suma de los dos, en Hz.
- **Disparos con escalones:** máximo de disparos en 0,5 s y a qué ΔI.

| Célula | Continuos: s · disparos · Hz · V | Escalones (fuera): s · disparos · V base | **Total (Hz)** | Disparos con escalones |
|---|---|---|---|---|
| N1 | 101 · 0 · 0 · −52,5 | 80 · 0 · −51,0 | **0** (181 s) | ninguno hasta +175 pA |
| N2 | 191 · 1 · 0,005 · −41,4 | 66 · 0 · −45,7 | **0,004** (257 s) | ninguno hasta +840 |
| N3 | 92 · 0 · 0 · −54,5 | 70 · 0 · −42,5 | **0** (161 s) | ninguno hasta +1 400 (el escalón llega a −7 mV) |
| N4 | 53 · 0 · 0 · −42,9 | 89 · 0 · −38,3 | **0** (142 s) | ninguno hasta +1 050 (llega a −5 mV) |
| N5 | 97 · 0 · 0 · −46,3 | 52 · 0 · −41,3 | **0** (149 s) | ninguno hasta +700 |
| N6 | — (sin continuos) | 121 · 0 · −45,5 | **0** (121 s) | ninguno hasta +1 050 |
| N7 | 94 · 0 · 0 · −55,2 | 84 · 2 · −52,2 | **0,011** (177 s) | 0,14 de media a +210 (1 de 7 barridos) |
| N8 (2024) | 136 · 29 · 0,21 · −34,2 | 19 · 1 · −33,8 | **0,19** (155 s) | 0,5 a 0 pA … 4 a +350 |
| **Media ± DE (8)** | | | **0,026 ± 0,068** (mediana 0) | |
| Sin N8 (7) | | | 0,002 ± 0,004 | |
| Solo continuos (7) | 0,031 ± 0,080 Hz | | | |

**V de reposo:** mediana −46 mV en los continuos, de −55 a −34; sin corregir el potencial de unión, ≈ −13 mV ⚪.

## 3. Qué significa para la red (⚪, para el ingeniero y el biólogo)

- **Dato para A4 y la familia GABA:** la il3LN6 real, in vivo y sin corriente, está callada (≈ 0–0,03 Hz). La red de la copia la tiene a ≈ 105 Hz (`informes/tanda1-red.md`, ingeniero). La sobreexcitación de las LN de GABA grandes en la copia queda medida contra un dato.
- **Ojo con la excitabilidad:** 7 de 8 no disparan en el soma ni llevándolas a −5 mV.
  - Un modelo de il3LN6 que imite a Salman no debería disparar con la entrada de reposo.
  - Pero el artículo dice que «produced action potentials» (Fig. 3B); en estos datos públicos, solo N8.
  - Con n = 8 de los 17 del artículo, no se puede decir si las que disparan son minoría o si en estas células registradas faltan disparos que nacen lejos del soma.
- **Mismo laboratorio y misma preparación que las Full de Salman:** colagenasa, R baja y −60 pA en el protocolo de escalones, sin comprobar que llegaran (`lecturas/salman-7full.md` §2). Los límites de aquellas valen aquí.
