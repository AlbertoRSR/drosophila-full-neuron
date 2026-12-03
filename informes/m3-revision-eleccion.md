# Revisión de la elección de la Fase 3 (revisor, 2026-12-03 22:08)

*Sobre `banco/registros/m3/eleccion_20261203-220617_fase3.json` (commit 4ee6327, `vale_para_fase3: true`) e `informes/m3-eleccion-fase3.md`.*

## Veredicto: **OK REVISOR elección.** Gana **f2r_0_g45** (g45 sin KCNQ) en el bloque B. Hay una corrección de texto: hay que decir «el que menos falla».

## Recalculado
- **La misma orden** (`elegir.js` con los dos expedientes y `--etiqueta fase3`, salida a mi carpeta de trabajo) da **lo mismo**:
  - A: +0,898 [−0,101 a 1,796], no decide;
  - B: **+26,689 [22,881 a 28,367]**, decide → f2r_0_g45.
- **Bloque A con un programa mío** (Hanning de 150 ms, semillas 101–120):
  - las **4 Full responden en 20 de 20** semillas en los dos candidatos, y reposo 0;
  - f2k: picos medianos 86–124 Hz (la 115447, 124, por encima de las otras);
  - f2r: 73–75 Hz y 6–9 disparos en las 4.

  El empate de A cuadra: los dos cumplen, y la pequeña diferencia viene de que en f2k la 115447 se pasa de las otras (A2-g).
- **Bloque B con un programa mío** (16 archivos de 5 semillas por candidato; 3 s; corriente y sello × 100 y 125 pA):

  | | Disparos en el escalón (mediana; la real da 8) | R1 (callada antes) | R6 (mediana, frente a 29,1) | Voltaje antes |
  |---|---|---|---|---|
  | f2k | 35–53 | 0 de 20 | 8,4–12,0 mV | −46,5 / −47,7 |
  | f2r | 12–17 | 0 de 20 | 11,0–17,0 mV | −43,8 / −45,3 |

  **Los dos fallan B. f2r falla menos** en número de disparos, en altura y en voltaje de partida. Eso es lo que mide la diferencia.
- **Una sola máquina y el ruido fijado:** los 72 archivos `_comprobar_` (red y B-fiel) son del **PC (win32)**, y los 32 de B-fiel llevan **RUIDO_BFIEL=ttx45** en la huella y en el nombre.

## Corrección (texto de `m3-eleccion-fase3.md`, RESULTADO y el informe a Alberto)
- Hay que decir con estas palabras que **elige B entre dos candidatos que lo fallan los dos**: **f2r_0_g45 es el que menos falla**, no el que «cumple». No se tiene ninguna callada a −45,3 con el ruido real (R1 0/20), y los disparos son 12–17 frente a 8, con alturas de 11–17 mV frente a 29.
- Lo de «ráfaga casi fija, no graduada» ya está escrito (l. 23). Bien.
- Una nota, porque se ve en los datos: el **desempate por sencillez no hizo falta**, pero **el ganador es también el de menos parámetros ⚪ (8 frente a 9)**: el KCNQ no ha aportado nada medible a su favor.
