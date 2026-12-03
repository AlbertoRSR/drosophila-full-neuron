# Revisión del cierre de la Fase 2B (revisor, 2026-12-03 17:08)

*Sobre `informes/m3-f4.md` y `banco/registros/m3/f4.md`. F4: 56 de 90; 2B: 194 de 300; 0 trabajos perdidos.*

## Veredicto: **OK REVISOR cierre-2B. La Fase 3 puede arrancar** tal como la fijan M3-12 y M3-13.

## Recalculado desde los JSON (un número de cada finalista; programa mío)
| | f2k_g45_k16 | f2r_0_g45 |
|---|---|---|
| B-fiel, manera b (corriente), 125 pA, 3 s: disparos en el escalón | 62 / 47 / 67 (real: 8) | 14 / 14 / 15 |
| B-fiel: R1 (disparos en el segundo antes del escalón) | 12 / 10 / 21 | 4 / 4 / 15 |
| B-fiel: R6 (media del escalón, frente a 29,1 ± 2) | 9,3 / 10,4 / 8,5 mV | 13,4 / 9,0 / 12,5 mV |
| A en la red «sinapsis 1–4» (`SIN_CORTE_FULL1`, semillas 1–3): A2-m | **73,8 Hz** | **82,9 Hz** |

Coincide con `m3-f4.md`.

## Comprobado
- **Las 4 correcciones de M3-12 están en F4:**
  1. C a −60 pA, sin derivación; HOLD 0 solo como sensibilidad.
  2. F–I con ruido de Salman (`SALMAN_SD_BASE_MV0.3`).
  3. A4 con su orden (`a4_f4_*`, los dos finalistas).
  4. Las sinapsis 1–4 (`SIN_CORTE_FULL1`, 3 semillas cada uno) y A3-n de g45 (`a3n_v6_f2r_0_g45_*`).
- **Nada de F4 entra en la Fase 3:** todos los archivos son `_elegir_`, semillas 1–3, y `elegir.js` estricto los rechaza. El ruido `ttx45` está fijado (revisado en `m3-revision-F3F4.md` §3.5).
- **Frases negativas, con sus condiciones:**
  - (ii) «no ha salido», en `m3-f2-sodio.md` §9.2;
  - (iii) «no puede salir», demostrado con las dos maneras (sello +0,084…; corriente +0,087…), en §10.1;
  - (iv) «no ha salido», con membrana, Kdr atado, KCNQ ⚪, ruido ⚪ y maneras a y b, en §11.4;
  - A3-n «sale a medias» (`m3-f3-a3n.md`, l. 122; y g45 agota el sodio en 1 de 3 semillas).
- **«Ráfaga y silencio, no graduada»** está escrito en `m3-f4.md` (l. 18) y en `m3-f2-sodio.md` §11.4.

## Para la Fase 3 (aviso, no bloquea)
- Se esperan ≈ 220 de 240, con 2 finalistas y 20 semillas 101–120 `_comprobar_` en A y en B-fiel (3 s, maneras a y b × 100/125 pA), C con 5 semillas y lo demás con 3–5, informativo. **Cabe.**
- Lo que se ve venir, para leerlo con calma:
  - si A empata, **B-fiel decidirá con dos finalistas que fallan los dos**: k16 por los disparos de más y por R6, g45 por la inestabilidad. Se elegirá «el que menos falla», y el informe tiene que decirlo así;
  - **el ruido de C es distinto en F4 y en la Fase 3** (0,3 mV en F4, 0,17 en la Fase 3). Está bien porque F4 no entra, pero el informe tiene que decir cuál es cuál.
