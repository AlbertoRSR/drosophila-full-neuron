# M3 · Fase 0 · Lecturas para F1 y F2 (investigador, 28/11/2026)

*Sin simular. Encargo del director (Fase 0, en paralelo): (a) inactivación lenta de Para medida en NEURONAS de Drosophila; (b) Rm no uniforme (soma/tronco más permeables) medida en neuronas de insecto; (c) potasios de reposo en LN o PN de Drosophila. Primero se buscó en disco (`~/proyectos/mosca-lecturas/`, `lecturas/`), después en la web pública (PMC, Europe PMC, búsqueda).*

**Siglas.** Para = canal de sodio de la mosca. V½ = voltaje de la mitad; k = pendiente; τ = constante de tiempo. Rm = resistencia específica de membrana (kΩ·cm²). R = resistencia de entrada. LN = interneurona local; PN = neurona de proyección. TEH1/TipE = proteínas acompañantes de Para. DAS = segmento axónico distal donde se concentra Para. LJP = potencial de unión. Marcas: 🟢 medido/escrito en la fuente · 🟡 leído de figura · ⚪ juicio mío o préstamo. **Uso**: «⚪ de origen 🟢» si se usaría fuera de sus condiciones.

## 0. Lo esencial (para F1 y F2)

1. **(a) No existe ninguna curva de inactivación LENTA de Para medida en neuronas de Drosophila** 🟢 (ausencia, confirmada otra vez hoy: O'Dowd y Aldrich 1988, Baines y Bate 1998, Mee 2004, Lin 2009, Hodges 2002, Günay 2015; las lentas son todas de ovocito: Wang 2013, Parker 2011, Lin 2009). Lo único en neurona de insecto sigue siendo la cucaracha (DUM, V½ −70, k 10,5, prepulso 1 min; Lapied 2001). **Para F2-(ii), el margen −49,5…−39,5 mV sigue siendo ⚪ de origen 🟢 (ovocito).**
2. **Indicio nuevo en LN de Drosophila 🟢 (cualitativo):** Nagel y Wilson 2016 — en 8 de 8 LN, tras hiperpolarizar, hay rebote con disparos que **crece con la duración de la hiperpolarización hasta 10 s** (Fig. 7B, escala logarítmica), y las LN con reposo más negativo son más «a ráfagas» (Fig. 8D, n = 14, r 0,82). Es la firma de algo que se desinactiva en segundos (sodio lento, o calcio T): **compatible con una inactivación lenta con τ de segundos a voltajes de reposo**, sin dar V½.
3. **(b) No hay ninguna medida de Rm no uniforme en neuronas de insecto** 🟢 (ausencia). Y el único dato directo en mosca va **en contra** del supuesto de F1: Gouwens y Wilson 2009 (PN, Drosophila): «**the conductance of an isolated PN soma is low**» (datos no mostrados); probaron Rm del soma y del cuello a 50 kΩ·cm² y el resto bajó, «the overall electrotonic structures were similar»; usaron Rm uniforme (8,3–20,8 kΩ·cm²). ⚪ Consecuencia: si F1 pone el soma más permeable, es ⚪ sin apoyo en mosca; la alternativa física que sí tiene base es la **conductancia del sello** (Gouwens y Wilson 2009: sello 10,1 ± 1,6 GΩ, n = 13; despolariza varios mV en células de 0,6 GΩ).
4. **(c) Potasios de reposo en LN o PN de Drosophila: ninguna densidad medida** 🟢 (ausencia). Lo que hay: dKCNQ solo en células HEK (V½ −5…−23, k 15; Cavaliere y Hodge 2011), Shal/Shaker en motoneuronas (Ryglewski y Duch 2009). Y un dato de mecanismo del reposo en PN 🟢: **bajar el Na⁺ de fuera hiperpolariza el reposo ≈ 10 mV** (Gouwens y Wilson 2009, Fig. 8B): en PN hay una corriente de sodio de reposo; el reposo no es solo potasio + fuga.
5. **Para está lejos del soma** 🟢 (Ravenscroft 2020): en neuronas centrales adultas, Para se concentra en un segmento axónico distal (DAS) «not associated with the cell body», 22–30 µm de largo en las de cuerpo pedunculado; el 94 ± 5 % de las neuronas adultas expresa *para*. No hay dato en LN (que no tienen un axón clásico) ⚪.

## 1. (a) Inactivación lenta de Para en neuronas de Drosophila

| Dato | Valor | Preparación | Dónde | Marca | ¿Sirve en F2? |
|---|---|---|---|---|---|
| Lenta en neurona de mosca | **no medida** | — | búsquedas 28/11 (abajo) + `lecturas/sodio-inactivacion-lenta.md` | 🟢 ausencia | — |
| Rápida h∞ | V½ −40 ± 1, z 4,2 (k ≈ 6,0), prepulso 500 ms | neuronas de embrión en cultivo, 19–24 °C | O'Dowd y Aldrich 1988, Tabla 1 (ya en `lecturas/sodio-neuronas.md`) | 🟢 | ⚪ de origen 🟢 en LN adulta |
| Recuperación tras pares de pulsos | 2.ª corriente ≈ 90 % tras 10 ms a −75; sin merma tras 2 s | neuronas de embrión en cultivo | Hodges 2002, Fig. 6B | 🟢 | cota: no hay merma lenta a −75 tras pulsos de 10 ms |
| Lenta en neurona de insecto | V½ **−70**, k 10,5 (prepulso 1 min, 2 ms a −90 antes de la prueba) | DUM de cucaracha, 20 °C | Lapied 2001, Fig. 3D | 🟢 (otra especie) | ⚪ de origen 🟢; la V½ real algo menos negativa (mezcla de rápida) |
| Lenta en ovocito | DmNav9-1 −44,5 / 5,6; + TEH1 −60,2 / 5,0; entrada a −10 mV τ 3,58 s (sola), 2,37 s (TEH1) | ovocito, prepulso 60 s | Wang 2013, Tabla 1 y S1 | 🟢 | ⚪ de origen 🟢 (lo que usa hoy el modelo) |
| Rebote que crece con la hiperpolarización | crece de 0,1 a 10 s de hiperpolarización (20 pA); 8/8 LN | LN de Drosophila in vivo, célula entera con corriente que compensa el sello | Nagel y Wilson 2016, Fig. 7A–B (`texto/Nagel_Wilson_2016.txt`) | 🟢 cualitativo / 🟡 si se leen los puntos | comprobación cualitativa de F2: una lenta con τ de segundos a −65…−80 da este rebote; **no fija V½** |
| Reposo y ráfagas en LN | reposo −50 a −30 mV (sin corregir LJP ⚪); más negativo → más ráfaga (r 0,82, n 14) y respuesta más larga a 100 ms de 20–30 pA (r 0,68) | ídem | Nagel y Wilson 2016, Fig. 8C–E | 🟢 / 🟡 | apoya que en LN la disponibilidad del sodio dependa del reposo (S13) |
| Persistente | 1,5–6,2 % (exones k/L); sube en *bss* y *slamdance* | motoneuronas aCC/RP2 de larva | Lin 2009 (resumen 🟢), Lin 2012, Marley/Baines (PMC3129721) | 🟢 | ⚪ de origen 🟢 |
| Dónde está Para | DAS distal, lejos del soma; 22–30 µm; 94 ± 5 % de neuronas adultas | neuronas centrales adultas (cuerpos pedunculados, LC10) | Ravenscroft 2020, Fig. 3, 12, 13, 14 (PMC7574647) | 🟢 | apoya «zona de disparo lejos del soma» ⚪ en LN |

**Búsquedas sin resultado (28/11):** «Drosophila neurons sodium slow inactivation prepulse», «central neurons cumulative inactivation recovery seconds», Günay 2015 / Lin 2012 (aCC: ajustes de modelo, sin curva lenta publicada en el texto), Mee 2004 (PMC6729971: solo prepulso de 50 ms a +30 para separar la persistente; R de aCC 7,2 ± 0,9 GΩ), Baines y Bate 1998 (PMC6792699: sin inactivación). El texto completo de Lin 2009 (PMC2746785) no se dejó bajar (PMC pide verificación; Europe PMC da error 500); su resumen 🟢 dice que la V½ de la inactivación rápida la desplaza el exón h, **en ovocito**.

## 2. (b) Rm no uniforme en neuronas de insecto

| Dato | Valor | Preparación | Dónde | Marca |
|---|---|---|---|---|
| Rm del soma de PN | «the conductance of an isolated PN soma is low» (datos no mostrados); con soma + neurita primaria a 50 kΩ·cm², el resto baja y la estructura eléctrica «similar»; el artículo usa Rm uniforme | PN DM1, Drosophila, in vivo | Gouwens y Wilson 2009, Métodos (ajuste del modelo) | 🟢 (texto, sin datos) |
| Rm, Cm, Ri uniformes | 8,3 / 20,4 / 20,8 kΩ·cm²; 2,6 / 1,5 / 0,8 µF/cm²; 164 / 103 / 266 Ω·cm (3 células) | ídem | Gouwens y Wilson 2009, Tabla 1 | 🟢 |
| R de PN y sello | R 598 ± 69 MΩ (n 14, sin antenas); sello 10,1 ± 1,6 GΩ (n 13); el sello despolariza «several mV» | ídem | Gouwens y Wilson 2009, Resultados y Fig. 7E–F | 🟢 |
| Rm uniforme en PN (modelo publicado) | 20,8 kΩ·cm², Ri 266 Ω·cm, E_fuga −60 | Tobin, Wilson y Lee 2017 (parámetros en navis `DrosophilaPN`) | 🟢 (es el de Gouwens, célula 3) |
| R de LN de cucaracha que no disparan | IIa 34 ± 14 MΩ (n 18), IIb 56 ± 23 MΩ (n 11); C 112 y 87 pF; reposo −54 y −58 (LJP corregido) | *Periplaneta*, LN tipo II, cerebro aislado | Husch 2009, Resultados (`pdf/Husch_2009.pdf`) | 🟢 (otra especie) |
| R de LN de mosca | 1–4 GΩ (GH298, n 7) | Drosophila in vivo | Wilson y Laurent 2005 | 🟢 |
| R de NP2426_class1 (¿Full?) | 0,74 ± 0,17 GΩ (n 4), a ≈ −50 sin corregir | cerebro aislado | Seki 2010, Tabla 1 (`lecturas/seki-detalle.md`) | 🟢 |
| Teoría del «shunt» en el soma | una conductancia concentrada en el soma da dos τ (rápida y lenta) y R baja con una sola Rm en el árbol | modelos de cable (motoneurona de gato) | Durand 1984 (Biophys J); Major y Evans 1994 (PMC1275759) | ⚪ teoría, sin dato de insecto |

**Lo que esto dice para F1 ⚪:** no hay dato de insecto para «soma y tronco más permeables». La única medida directa en mosca (soma de PN aislado) dice lo contrario. Para que F1 sea «física» y no calibración, la permeabilidad extra cerca del soma debe declararse ⚪, y conviene probarla junto a la alternativa con dato: **una conductancia de sello** (que invierte hacia 0 mV), que en Salman ya está descartada por el reposo (S11) salvo que el sello fuese muy bueno. La prueba del potencial de inversión en Salman (`m3-investigador-salman-pasivo.md` §4) es lo que puede decidir entre «pipeta» y «membrana».

## 3. (c) Potasios de reposo en LN o PN de Drosophila

| Dato | Valor | Preparación | Dónde | Marca |
|---|---|---|---|---|
| Densidad de KCNQ, KvD, Shal o dos poros en LN/PN | **no medida** | — | búsquedas 28/11; `lecturas/expresion-ln.md`, `subunidades-sodio-potasio.md` | 🟢 ausencia |
| Reposo de PN y sodio | bajar Na⁺ de fuera hiperpolariza ≈ 10 mV; E_K −97 mV y el reposo muy por encima | PN, Drosophila, rampas lentas en pinza de voltaje | Gouwens y Wilson 2009, Fig. 8A–B | 🟢 |
| dKCNQ | activación V½ −4,9 ± 3,4, k 15,2 (n 5); τ 79 ms / 1,7 s; bloqueo por XE991 y linopirdina; la ARNi de KCNQ en neuronas sube la excitabilidad | HEK293; in vivo cualitativo | Cavaliere y Hodge 2011 (PMC3168433), Tabla 1; Wen 2005 | 🟢 canal · ⚪ en célula |
| Shal/Shaker | I(A) en MN5: inactivación V½ −40,0 (prepulso 100 ms); Shaker 60 % / Shal 40 % | MN5 adulta, 24 °C | Ryglewski y Duch 2009 | 🟢 · ⚪ en LN |
| Shal en reposo | «largely inactivated at resting Vm» en motoneuronas Ib | larva | Pulver y Griffith 2010 | 🟢 |
| Rebote en LN | 8/8 LN; crece con hiperpolarizaciones de hasta 10 s | LN in vivo | Nagel y Wilson 2016, Fig. 7 | 🟢 (mecanismo no identificado) |

**Para F2-(iv) ⚪:** un KCNQ «de reposo» con la curva de HEK (V½ ≈ −5, k 15) apenas está abierto a −65 mV (≈ 2 % de su máximo) y bastante más a −45 (≈ 7 %); haría más a −45 que a −65, que es lo que F2-(iv) busca (compensar la ventana del sodio), pero su densidad en LN es ⚪ sin dato.

## 4. Los 5 datos más útiles para F1/F2

1. **Gouwens y Wilson 2009:** soma de PN aislado poco conductor; Rm uniforme 8–21 kΩ·cm²; sello 10 GΩ (🟢; contra el supuesto de F1).
2. **Nagel y Wilson 2016, Fig. 7–8:** rebote en LN que crece con 0,1–10 s de hiperpolarización, y reposo más negativo → más ráfagas (🟢 cualitativo; comprobación de F2 sin simular).
3. **Ausencia de curva lenta en neuronas de mosca** (🟢): el margen de F2-(ii) es de ovocito (Wang 2013) y la cucaracha (−70/10,5) marca el extremo negativo.
4. **Gouwens y Wilson 2009, Fig. 8:** corriente de sodio de reposo en PN (−10 mV al quitar Na⁺) 🟢: el reposo de una neurona central de mosca lleva sodio, no solo potasio.
5. **Ravenscroft 2020:** Para en un segmento axónico distal, no en el soma (🟢; adulto).

## 5. Sin conseguir (no van a dudas)
- Texto completo de Lin 2009 (PMC2746785): PMC pide verificación al servidor; no es de pago ni hace falta para F2 (el resumen ya dice que es ovocito). No se abre duda.
- Durand 1984 y Major y Evans 1994: solo resumen; es teoría de cable, no dato. No se abre duda.
