# Para la misión 4: lo que es de la red y no se arregla aquí (MISION §8)

*Documentalista, 04/12/2026 (cerrado tras la Fase 3, M3B-38). Cada punto lleva su fuente.*

**Siglas.** LN = neurona local del lóbulo antenal; PN = neurona de proyección; ORN = neurona receptora olfativa; Full = LN2F_b, la LN que estudiamos; pA = picoamperio; nS = nanosiemens.

## 1. Hallazgos de esta misión, con cifras

1. **Entrada tónica de la copia de la red.** La copia de la red da a cada Full una excitación tónica de **≈ 80 pA en reposo** y de **≈ 145 pA con olor**. Con esa entrada:
   - full-A, C1 v2 (full-C) y C2 se quedan en **bloqueo por despolarización**;
   - la v3 y el modelo de juguete sí disparan.

   La entrada llega igual a todos los modelos: el banco no es el problema. Ningún modelador ha ajustado números mirando el reposo en la red.

   *Fuente:* DECISIONES-3B M3B-26; diagnóstico del técnico `diag_red_s9501`.
2. **La entrada de la red se satura.** En la familia B, el olor medido como J6 se queda en ≈ 51 Hz desde ≈ 275 Hz de olor, y sale igual con 414 que con 6441 Hz de olor.
   - El modelo podría pasar de 83 Hz, pero necesitaría ≳ 300 pA en el árbol.
   - El árbol real es grande (≈ 68 000 µm²) y tiene poca resistencia de entrada.

   *Fuente:* `informes/3b/familia-B.md` (punto «J6»); nota de pizarra `n-20261204-1110-modelador-b-J6`; `modelos/full-B-sinJ4/LEEME.md`.
3. **Un sello creíble en el examen.** Propuesta del biólogo: que en el examen pese un sello creíble, de ≈ 0,1 nS. Gouwens y Wilson 2009 miden sellos de ≈ 10 GΩ en PN de la mosca in vivo. Hoy, en la familia C, el reposo de −45,3 mV solo es estable con un sello ≥ 0,71 nS, que no es creíble.

   *Fuente:* `informes/3b/firma-biologo-C-f2.md` (adenda); M3B-15.

4. **Ningún candidato sirve todavía para la red** (M3B-38). Si se prueba una Full nueva en la red, la más cercana es full-B-sinJ4 («calibración, no validación»; 10 números libres, 6 si VT sale del rango de Wang), con full-v3 de referencia. Cuidado: con la entrada tónica de la red (punto 1) full-A (la base de A2) y full-C se bloquean (M3B-26); full-B-sinJ4 satura (punto 2). *Fuente:* `informes/3b/resultado-f3.md`, `informes/3b/fase-4.md` §4.
5. **Diagnóstico biofísico del juez externo** (sobre full-A2; `revision-externa-3b-A2/02-juez-biofisico.md`, 93756c7; hipótesis, no hechos):
   - el sodio de ovocito DmNav22 (Wang 2013), de inactivación lenta, provoca el pliegue del reposo y los fallos de J6 y J3-S;
   - el sodio está en el soma, cuando en la mosca se concentra en un segmento tipo inicio de axón (Ravenscroft et al. 2020);
   - el Kdr hace también de fuga bajo el umbral (≈ 25,7 nS en la meseta, más que toda la membrana pasiva, 22,9 nS);
   - la Cm se puede acotar a 0,9–1,3 µF/cm² (Gentet et al. 2000; Ryglewski y Duch 2009), no 0,8–2,6.

   Un A2′ solo merece la pena si ataca el sodio y el pliegue (desplazamiento único de las curvas del Na, Cm 0,9–1,3, sodio en una zona de disparo), no el recuento.

## 2. Lo que MISION §8 deja para la misión 4 (sin arreglar aquí)
- La entrada que recibe cada Full (ver 1.1 y 1.2).
- Las LN de GABA sobreexcitadas.
- El freno presináptico.
- La excitación sostenida (A3).
- El olor realista.
- Las pruebas de callar o activar las Full (Barth-Maron 2023, Fig. 5–6).
- A4 con su error.
- **Probar otros modelos de neurona** (AdEx, Izhikevich, cuadrático, Hodgkin-Huxley de un compartimento) en las LN de la red que fallen. Si gana un modelo reducido, es el candidato natural para esas LN.

## 3. Datos que harían falta (resumen)
La lista completa, ordenada por lo que decidiría, está en `datos-que-faltan.md` (copia de `informes/3b/datos-que-faltan.md`). Las que afectan a la red:
- la identidad de las células de Salman: si VT043679 y R78F09 marcan el mismo tipo (M3B-13, en «no se puede decir»);
- el glomérulo de cada sinapsis de las Full (n.º 12);
- la escala de corriente de Salman, es decir, el β del Axopatch 200B (n.º 13).

**A Salman y a Dacks no se les vuelve a contactar** (Alberto, 04/12).

## 4. Lecciones de procedimiento para la misión 4
- **`elegir.js` y los archivos sucios ajenos** (sugerencia del revisor, `informes/3b/revision-f3.md` §1): `elegir.js` se negó a comparar por un solo archivo sin guardar que no cargaba ninguna corrida (`modelos/full-C2/registro.json`), y hubo que saltarse todas las huellas con «juguete». Que acepte una **lista explícita de archivos sucios ajenos**, en vez de saltarse la comprobación entera.
- **Regla nueva: no se editan archivos congelados durante una fase.** Ni registros de modelos, ni el examen, ni el banco mientras haya corridas en cola o sin juzgar. El cambio de examen r12 → r13 a mitad de la F3 (M3B-36) fue inocuo, pero obligó a una revisión extra.
- **Recuento de números libres con el mismo procedimiento para todas las familias, antes del torneo** (juez matemático externo, `revision-externa-3b-A2/01-juez-matematico.md`; M3B-37): en esta misión B y C se volvieron a contar al final y pasaron de 6 a 10 y 13.
- **Los márgenes que deciden un recuento se fijan antes de que existan resultados** (el de VT se fijó a las 23:03, con los brutos de las 22:48).
