# full-A2 — la Full biofísica, con el reposo libre de Salman (familia A, segundo candidato, M3B-23)

**Única diferencia con full-A:** E_fuga = −64,6 mV, fijada con el reposo libre de Salman (−57,25 mV con LJP −13; σ 17 mV), en vez de con «la 3C no llevaba sostén». El reposo propio es −58,9 mV, estable por poco (al borde de un pliegue). En la 3C, el guion del banco calibra un sostén (Ibias) para llegar a −45,3 mV. Motivo: full-A está bloqueada por despolarización desde −45,3 y da J6 = 0 (informes/3b/familia-A.md §11–§12).

---


*Modelador A, Fase 2. Plan: `informes/3b/plan-A.md`. Informe: `informes/3b/familia-A.md`. Números, origen y uso: `parametros.json`. Cuentas que los fijan (todas ligeras, con `nice`, reproducibles): `cuentas/`.*

**Siglas.** Na = sodio; K = potasio; Kdr = potasio retardado; KA = potasio tipo A; LJP = potencial de unión; SIZ = zona donde nace el disparo.

## Hipótesis que encarna
La Full es **una sola membrana sana**, la misma en la 3C, en Salman y en la red, con **canales de mosca medidos en otras preparaciones**, puestos en sitios concretos de **su árbol real**. Lo que cambia entre registros es el registro (sello, sostén, electrodo, LJP: `registro.json`, calibrado por el guion fijo del banco), no la célula.

## Geometría: 4 compartimentos sacados del árbol de FlyWire
| Compartimento | Qué es en la célula | Área (µm²) |
|---|---|---|
| 0 | soma + neurita primaria + tronco hasta la entrada al neuropilo (en el árbol, isopotenciales: atenuación 1,000) | 6 414 |
| 1 | árbol proximal (10–40 % del área) | 17 811 |
| 2 | árbol medio (40–75 %) | 20 560 |
| 3 | árbol distal (75–100 %) | 14 686 |

Los acoplamientos (94,9 · 4,91 · 0,94 nS) se ajustaron a la respuesta del **árbol completo** en el soma (sin datos de la Full). Igualan R (±1 %), la τ de 1 exponencial (±3,5 %) y τ2 (≤ 9 %). **No** igualan la componente rápida de igualación (τ1) ni la atenuación hasta lo más distal (−10…−30 %): lo que entra por las ramas finas llega al soma algo más atenuado que en el árbol.

## Términos (cada uno, qué es en la célula)
| Término | Qué es | Dato |
|---|---|---|
| C·dV/dt | bicapa de la membrana, Cm = 1 µF/cm² | Gouwens y Wilson 2009 (PN; ⚪ de origen 🟢) |
| gL·(E_fuga − V) | canales abiertos en reposo (mezcla de K⁺ y Na⁺ de fuga), Rm = 26 kΩ·cm² | Rm por la forma de la 3C (J2); E_fuga por J2-V0 (supuesto: la 3C sin sostén) |
| gax·(V_j − V_i) | corriente por el citoplasma entre trozos del árbol | árbol de FlyWire, Ri = 200 Ω·cm |
| g_Na·m³·((1−p)h + p)·s·(E_Na − V) | canal de sodio Para (variante DmNav22), en el bloque del soma; p = 10 % que no se inactiva; s = inactivación lenta (segundos) | Wang 2013 (ovocito), O'Dowd 1988 (cultivo); ⚪ de origen 🟢 |
| g_K·n⁴·(E_K − V) | potasio retardado tipo Shab, en el bloque del soma | Peng y Wu 2007 (cultivo); ⚪ de origen 🟢 |
| g_A·a³·b·(E_K − V) | potasio A (Shal) — **probado y no entra** (g_A = 0): no mejora ningún dato de ajuste | Groschner 2018 |
| gSello·(ESello − V), Iel | electrodo: sello y corriente inyectada, en el bloque del soma | registro (banco) |
| entradas sinápticas, ruido, unión eléctrica | sinapsis de la red (excitadoras e inhibidoras), repartidas en los 3 compartimentos de árbol según su área: las sinapsis de la Full están en el neuropilo | Barth-Maron 2023 (F2–F3 de mecanismos.md); unión eléctrica de la Full sin dato (I_gap la da la red) |

**Disparo:** el voltaje del bloque del soma cruza −20 mV hacia arriba. **Arranque:** `crearPoblacion` y `reposo()` ponen la célula en su estado estacionario calculado (todas las compuertas, también la inactivación lenta), sin simular (M3B-11).

## Lo que este modelo dice de la Full (y lo que no cumple)
- Reposo estable a −45,3 mV con la 3C sin sostén (autovalores). Con el sostén de Salman, estable si el LJP es −13 mV e inestable si es 0 (lo elige el guion del banco con J3-S; aquí es una observación).
- **J3-S queda en z ≈ −2,9 (sin decidir):** el umbral visto desde el soma sale unos 14 mV por debajo del dato, con cualquiera de las 9 variantes de Wang, con Na uniforme y con potasio A.
- J4: con los empujes del examen sale ≈ 0 (+0,03 mV/disparo; z −1,88, cumple solo por su σ ancha). Con empujes genéricos, +0,91, pero un ±10 % en g_Na, g_Kdr o Rm lo lleva a ≈ 0: no hay freno por disparo estable.
- La corriente que pide la meseta de la 3C (≈ 1,8 nA) es enorme: el pie del Kdr (k = 9, sin dato) está abierto a −24 mV. Solo informa.

## Números libres (5)
Rm, E_fuga, g_Na, g_Kdr y la variante de Para (elección discreta). Detalle en `parametros.json → numeros_libres`. Sensibles para el bloque R: g_Kdr y g_Na.

## Coste
4 compartimentos, 5 compuertas por compartimento, subpaso de 0,025 ms: 0,10 s de cálculo por célula y segundo simulado, 0,21 MB por célula (prueba de coste del banco, servercasa).
