# Revisión del informe PDF de la misión 3 (revisor, 2026-12-03 23:13; MISION §11)

*Sobre `entrega/full-v3/INFORME-MISION-3.pdf` y su fuente, `entrega/full-v3/informe/informe.md` (commit 018f4d4; el PDF es del mismo commit que la fuente, 5 s después). Sin rehacer el PDF.*

## Veredicto: **OK REVISOR informe-pdf**, con 2 correcciones de texto (y 1 que conviene)

## 1. ¿Existe cada cita?
- **Commits:** los **32** que cita el informe existen en git, y su mensaje cuadra con lo que se les atribuye (comprobado uno a uno con `git cat-file` y `git log`).
- **Decisiones:** M3-01 a M3-17 están todas en `informes/DECISIONES-3.md`.
- **Archivos:** todas las rutas entre comillas existen. Las dos que no se encuentran sueltas («elegir.js», «f2_iv.md») son formas cortas que van junto a su ruta completa.
- **`portar-al-motor-real.md`:** P0–P4 existen (l. 60–64).
- **Artículos:** con la figura o la tabla que se usa. No he vuelto a comprobar las 15 referencias contra la revista. Schenk y Gaudry 2022 lo comprobó el bibliotecario (018f4d4).

## 2. Un número por sección, recalculado desde los archivos
| Sección | Número | Recalculado | |
|---|---|---|---|
| 1 | pico medio 74 Hz | 74,3 Hz (curva media, 80 células×semillas, `integrar_f2r_0_g45_*_comprobar_*`) | ✓ |
| 2 | 83,5 Hz, 29,1 mV, −23,6 mV | `banco/m3/tolerancias.json` (A2m, R6, R8_fiel) | ✓ |
| 3 | Fase 1: 0 disparos en 14 condiciones; 2B 194/300; Fase 3 240/240 | mi recálculo de la Fase 1 y `banco/presupuesto.js` | ✓ |
| 4 | la tabla | `regenerar.sh`: IDÉNTICA, 110 huellas | ✓ |
| 5 | R7 20 de 20 | 16 tandas × 5 semillas: 5 de 5 en todas | ✓ |
| 6 | Rm 1,0 / 50 kΩ·cm², 66 µm, g_Na 45 | `entrega/full-v3/parametros.json` | ✓ |
| 7 | la 115447 responde en 20 de 20 | mi recálculo de la Fase 3 | ✓ |
| A | 110 archivos | `resultados.sha256`: 110 líneas | ✓ |
| B | la alternativa solo cambia el KCNQ (1,6) | `alternativas/f2k_g45_k16/parametros.json` | ✓ |
| C | +26,7 [22,9 a 28,4] | `elegir.js`, reproducido | ✓ |
| D | 194 / 240 | `presupuesto.js` | ✓ |
| E | commits y decisiones | §1 | ✓ |

## 3. Correcciones
1. **Anexo E.2, fila «Entrega»:** el archivo es `informes/m3-revision-entrega.md` (commit 986fcf9), no «`entrega/full-v3/RESULTADO.md` (3 frases del revisor)».
2. **P0–P3 frente a P0–P4:** el §1 dice «cuando pase las pruebas P0–P3» y el §7 dice «P0–P4». P4 es el coste (× 1,9, medido en la copia). Hay que poner lo mismo en los dos sitios: «P0–P4 (la P3 ya está hecha; la P4, medida en la copia)».
3. *(Conviene)* **§6, punto 3:** el −44,5 mV de la inactivación lenta salió de la rejilla, pero **coincide con el valor medido de Para sola** [Wang 2013, Tabla 1], sin desplazar (`para_ds_mV` = 0). Es «⚪ de origen 🟢», no un número inventado, y a Alberto le ayuda saberlo.

Lo demás está bien:
- «el que menos falla», «ráfaga casi fija, no graduada», los fallos de fondo y las reservas del biólogo;
- los bloques que no van en la misma dirección (C a favor de la alternativa);
- 50 pA, la corriente más probable, donde el final menos falla;
- lo que no se sabe;
- **«se para aquí»** (§11).
