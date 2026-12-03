# ESTADO-3 — lo que vale hoy (misión 3)

*Se sobrescribe con commit. ≤ 2 páginas. Última versión: 03/12/2026 22:55 (bibliotecario, por encargo del director). Siglas: 3C = Fig. 3C de Barth-Maron 2023; B-fiel = la 3C con el soma a −45,3 mV; KCNQ = un potasio lento que abre al despolarizar; F–I = disparos frente a corriente; IC = intervalo de confianza; ⚪ = supuesto o calibrado.*

## Fase en curso
- Fases 0, 1 y 2B cerradas (M3-02, M3-04, M3-15). **Fase 3 CERRADA: 240 de 240**, 88 trabajos, 0 perdidos (M3-16).
- **Entrega `entrega/full-v3/` en revisión final** («MONTAJE OK entrega» del técnico, 22:17; `tabla.md` por programa y `regenerar.sh` IDÉNTICA, banco 22:46). Faltan la firma del matemático y «OK REVISOR entrega».

## El veredicto (M3-16; copiado de `elegir.js`, sin argumentarlo de nuevo)
- **Candidato final: `f2r_0_g45`** (g_Na 45, sin KCNQ). **Alternativa: `f2k_g45_k16`** (g_Na 45 · KCNQ 1,6). Archivo: `banco/registros/m3/eleccion_20261203-220617_fase3.json`; informe `informes/m3-eleccion-fase3.md`; OK REVISOR `informes/m3-revision-eleccion.md`.
- Semillas 101–120 `_comprobar_`, emparejadas. **A empata** (las 4 Full responden en 20 de 20 en los dos). **Decide B-fiel:** f2k − f2r = +26,7 [22,9–28,4]. **Es «el que menos falla» la 3C fiel, no uno que la reproduzca.**
- **Reservas del biólogo, aceptadas, sin veto** (M3-17, `informes/m3-biologia-mecanismo.md`): (1) más calibración que biología (membrana y densidades calibradas; el sodio es biología de origen usada fuera de sus condiciones); (2) en la red, ráfaga casi fija por célula, no graduada; (3) R1, R6 y R8 de la 3C fiel, refutados como **fallos de fondo**. Las tres van tal cual en `RESULTADO.md`.
- Nota del matemático (22:47): la τ lenta de C pierde el ajuste en la semilla 102 (511 ms); con la mediana sigue CUMPLE (z −1,6). El código congelado no se cambia; va como nota en `tabla.md`.

## Avisos de la Fase 3
- **El PC se cayó dos veces** (17:25 y 21:27) con 14 trabajos activos y 0 núcleos libres. No se perdió nada (la cola de 0.1 los devolvió sin gastar intento). Desde las 21:33, **como mucho 10 a la vez** (`puente_pc.MAX_PC`).
- **B-fiel y A3-n no se reproducen bit a bit entre el PC y servercasa** (el ruido usa log/cos), y la red sí. Una comparación se hace en una sola máquina; la entrega lo declara (revisor 22:17).
- Trabajador local (servercasa) preparado, con OK REVISOR y 3 condiciones; **sin instalar** (`informes/m3-revision-trabajador.md`; encargo de Alberto del 03/12 17:11).

## Calibraciones declaradas (MISION §4.3)
- F1: Rm cercana (≤ 66 µm) 1,0 kΩ·cm², resto 50 (R y τ lenta de Salman; margen 8–50). La R y la τ de C salen por construcción.
- B-fiel: ruido `ttx45` (DE ≈ 1,4 mV a −45,3 con TTX). A3-n y Salman llevan su propia calibración con TTX.
- KCNQ (solo en la alternativa): parámetro de búsqueda ⚪ «ajustado mirando exigencia», no calibración.

## Presupuesto (corridas × semillas)
Fase 0: 0 corridas×semillas (0 trabajos; montaje aparte: 6) · Fase 1: 72 de 90 corridas×semillas (32 trabajos; 1.1: 48 de 54, 1.2: 12 de 20, 1.3: 12 de 12; montaje aparte: 10) · Fase 2A: 0 de 150 corridas×semillas (0 trabajos) · Fase 2B: 194 de 300 corridas×semillas (129 trabajos; F1: 22 de 40, F2: 98 de 150, F2-ii: 66 de 70, F2-iii: 0 de 30, F2-iv: 32 de 40, F3: 18 de 20, F4: 56 de 90; montaje aparte: 15) · Fase 3: 240 de 240 corridas×semillas (88 trabajos; F3: 240; montaje aparte: 12) — `node banco/presupuesto.js` (2026-12-03 22:47) · **13 alertas de cola**

## Criterio de fin (MISION §6), casilla a casilla
- [x] `elegir.js` ha decidido con 20 semillas nuevas emparejadas → `banco/registros/m3/eleccion_20261203-220617_fase3.json`.
- [x] Pruebas de 3.3 sobre el final, sin trabajos perdidos ni «en curso» → Fase 3 «decide» (74/74) e «informa» (14 trabajos, 30); 240/240, 0 perdidos (banco 22:05 y 22:46). Archivos en `entrega/full-v3/archivos.json` y `resultados.sha256`.
- [x] `entrega/full-v3/regenerar.sh` rehace `tabla.md` idéntica → banco 22:46 (110 huellas, commit 6b646e8). **Falta que lo ejecute el revisor.**
- [ ] El revisor recalcula al menos un número de cada tabla → hecho para la elección (`m3-revision-eleccion.md`); falta el de la entrega.
- [x] El biólogo firma `parametros.json` → `entrega/full-v3/parametros.json` (22:10; ninguno 🟢 en uso; con reservas, M3-17).
- [ ] El matemático firma cada comparación de la entrega → **pendiente**.
- [x] Figuras de §2.3.5 → `entrega/full-v3/figuras/` (`traza_3C_bfiel.svg`, `traza_3C_bdv.svg`, `tasa_S6E_final.svg`, `tasa_S6E_alternativa.svg`; `hacer_figuras.py`).
- [x] `para-mision-4.md` y `portar-al-motor-real.md` → `entrega/full-v3/` (para-mision-4 con §1 y §7 al día con la Fase 3, biólogo 22:10; portar con el × 1,9 medido, técnico 22:17). Falta repasarlos en la revisión.
- [ ] `git status` limpio → quedan sueltos 3 `banco/registros/fase3/puntuacion_directa_*` del 03/12 (del banco).
- [ ] «OK REVISOR entrega» → **pendiente**.

## Próximos pasos
1. Firma del matemático. 2. Revisión de la entrega (ejecutar `regenerar.sh`, recalcular un número de cada tabla, pruebas de `pruebas/`). 3. `git status` limpio. 4. `RESULTADO.md` a Alberto. 5. Después, instalar el trabajador local (servercasa), tras la entrega.
