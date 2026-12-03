# M3 · 2B · F4 · Plan de comprobaciones sobre los dos finalistas (ingeniero, 28/11/2026; corregido según OK REVISOR plan-F4 y M3-12, §6)

*Encargo: decisión M3-11 del director. Plan 2B §4. Tope de F4: 90 corridas×semilla. La 3C es comprobación, no molde (M3-05): con R3–R8 no se elige nada.*

**Siglas.**
- **B-fiel:** la Fig. 3C repetida desde −45,3 mV. Manera a, sello hacia 0 mV en el soma; manera b, corriente constante.
- **B-ΔV:** la 3C desde −65, como en la misión 2.
- **C:** el protocolo de Salman.
- **A4:** la batería 1–10 de la red.
- **⚪:** supuesto o calibrado.

## 1. Finalistas (M3-11) y lo que ya está medido

| | **f2k_g45_k16** (g45 · KCNQ 1,6) | **f2r_0_g45** (g45) |
|---|---|---|
| Membrana | A (Rm 1,0 / 50) | A |
| Sodio | V½ −44,5; g_Na 45; Kdr 112,5; toda la zona | igual |
| KCNQ (zona y cuerpo) | 1,6 nS/pF ⚪ | 0 |
| Red, semillas 1–3 | A completo ✓; ráfaga de 12–15 disparos | A ✓; ráfaga de 7 |
| B-fiel b, 100 pA, ruido con TTX | R1 ✗, R6 ✗ | R2 ✗ (inestable a −45,3), R1 ✗, R6 ✗ |
| Mantenimiento a −45,3 | b: 254,1 pA; a: sello 5,61 nS (estable las dos) | b: 179,4 pA; a: sello 3,96 nS (inestable las dos) |
| C (Salman sin ruido, −60) | hecha en (iv) | hecha en (ii) |

## 2. Corridas, iguales para los dos y con las mismas semillas (1–3; 3 s salvo donde se dice)

| Prueba | Detalle | Por finalista |
|---|---|---|
| **B-fiel** | 2 maneras × 50 / 100 / 125 pA × 3 s × 3 semillas (ruido calibrado con TTX ⚪). La b de 100 pA ya está en f2k_g45_k16 (y la a de 100 pA con 1 semilla): se reutiliza si la huella coincide y se completan las semillas que falten | 18 (− las ya hechas) |
| **B-fiel 6 s** | la mejor combinación (manera, I) de cada uno, por código (`tabla_fase1.js --mejor`), 3 semillas | 3 |
| **B-ΔV** | desde −65, 3 s, con I_ΔV (como en la misión 2), 3 semillas | 3 |
| **C sin derivación** | Salman con HOLD 0 (la de −60 ya está), sin ruido | 1 |
| **A4, batería 1–10** | `banco/m2/a4_bateria.js` FASES=RTAPL CANDIDATO=…, semilla 1; medidas 7–10 con el error de la media de Nagel 2015 | 1–3 (a confirmar con el banco el coste de una batería) |
| **Total por finalista** | | ≈ 26–28 |
| **Total F4** | | **≈ 52–56 de 90** |

- Con el margen (≈ 34) se pueden **añadir semillas** donde una medida quede «sin decidir» (una vez).
- Las 20 semillas nuevas (101–120) son de la Fase 3, no de F4.

## 3. Qué se mide y cómo se juzga (programas de la Fase 0, iguales para los dos)

- **B-fiel:** `rasgosM3` y `ramaFase1` (`puntuacion_directa.js --m3 fiel`), R1–R8 con la regla z. **R6 = media de los disparos del escalón** (M3-09). Solo comprobación: no elige (M3-05).
- **B-ΔV:** la de la misión 2, informativa.
- **C:** `puntuacion_salman.py`: R y τ (por construcción en la membrana A: no cuentan como acierto), F–I, R6 de Salman (mediana, solo por abajo) y adaptación.
- **A4:** las medidas 1–10, con la orden exacta, sin decidir (MISION §2.1 A4; S15).
- **D:** distancia a la 3C, emparejada.
- **La tabla A/B/C/D** sale de `elegir.js` / `tabla_fase1.js` con los dos finalistas emparejados.

## 4. Predicción (antes; a la pizarra cuando se apruebe)

| Rasgo | f2k_g45_k16 | f2r_0_g45 |
|---|---|---|
| B-fiel R1 / R2 | R2 ✓ (estable las dos maneras); R1 ✗ con ruido (margen de 1–3 σ) en las tres corrientes | R2 ✗ (inestable), R1 ✗ |
| B-fiel R4 (8 disparos) | con 50 pA, 10–30; con 100–125, 45–80 → ✗ | ✗ |
| B-fiel R6 (media del escalón) | 9–14 mV ✗ | 10–18 ✗ |
| B-fiel R8 (meseta −23,6) | −33 / −30 mV con 100 / 125 pA (R ≈ 75 MΩ): ✗ por construcción | ✗ |
| B-ΔV | 8–20 disparos en ráfaga, informativo | 5–12 |
| C: F–I | fuera a 300–350 pA (× 2); dentro a ≤ 250 | fuera a ≥ 250 |
| C: R6 de Salman (mediana) | 17 (z −1,9) | 15 (z −2,4) |
| A4 | como la red con la Full callada (S15: A4-5 fuera, 7,1–7,8 Hz); no juzga la Full | igual |

- **Decisión esperada:** los dos fallan B-fiel por la pieza. Esto lo dice la estabilidad a −45,3, no el montaje: el margen hasta el umbral está a 1–3 σ del ruido real en f2k_g45_k16, y f2r_0_g45 no tiene punto estable.
- **elegir.js** decidirá por el bloque A en la Fase 3 (20 semillas). Si empatan en A, por B-fiel (f2k_g45_k16 tiene R2) y luego por sencillez (f2r_0_g45 tiene una pieza ⚪ menos).
- **Qué tumba la predicción:** que f2k_g45_k16 se quede callada en la espera de B-fiel con el ruido real (R1 ✓); o que con 50 pA dé 5–11 disparos repartidos (R4 y R7 ✓).

## 5. Lo que necesita montaje

- El banco ya tiene B-fiel con las dos maneras, `RUIDO_BFIEL=ttx45`, PROTO=3c, Salman y a4_bateria con CANDIDATO.
- Solo hace falta `ordenes_f4.sh` (PARTE=F4) con las I_b y los sellos de §1. Para 50 y 125 pA, el mantenimiento es el mismo (se fija para −45,3 antes del escalón).

## 6. Correcciones del OK REVISOR plan-F4 (`informes/m3-revision-F3F4.md` §2.3; M3-12) — plan definitivo

1. **C (Salman):**
   - **La «sin derivación» es la de −60 pA**, que ya está corrida (la membrana A no lleva derivación). **HOLD 0 es una prueba de sensibilidad.**
   - Se añade **la F–I con el ruido de la base de Salman** (`puntuacion_salman.py`: 0,08–0,56 mV; objetivo ≈ 0,3 mV, calibrado con el sodio bloqueado ⚪), **1 corrida por finalista**.
2. **A4:**
   - **orden exacta:** `banco/turno.sh banco/m2/a4_bateria.js FASES=RTAPL SUF=f4_<cand> CANDIDATO=candidatos/<cand> FULL_TIPOS=b SEMILLA=1 PARTE=F4 TIPO=elegir`;
   - **coste: 1 corrida×semilla por finalista.**
3. **Variante «copia + sinapsis 1–4» (P2-75; MISION §2.1 A):** la red con `SIN_CORTE_FULL=1`, **3 semillas por finalista**. Se enseña y no decide.
4. **A3-n del segundo finalista** (g45 sin KCNQ): 3 semillas con σ 0,82, con la misma corriente que lleve su soma a −50,5 (la calcula el técnico por estado estacionario).
5. **Separación de semillas:** ningún resultado de F4 (`_elegir_`, semillas 1–3) entra en los expedientes de `elegir.js` de la Fase 3, que van solo con `_comprobar_` (101–120). Lo comprueba el banco.

**Presupuesto definitivo por finalista** (PARTE=F4):

| Prueba | f2k_g45_k16 | f2r_0_g45 |
|---|---|---|
| B-fiel: 2 maneras × 50 / 100 / 125 pA × 3 s × 3 semillas (ruido calibrado con TTX ⚪). Ya hechas: k16 b-100 ×3 y a-100 ×1; g45 b-100 ×3 | 18 − 4 = 14 | 18 − 3 = 15 |
| B-fiel 6 s: la mejor (manera, I) por código (`tabla_fase1.js --mejor`), 3 semillas; **segunda tanda**, cuando estén las de 3 s | 3 | 3 |
| B-ΔV (3 s, I_ΔV), 3 semillas | 3 | 3 |
| C: HOLD 0 sin ruido (sensibilidad) + F–I con ruido de Salman (1) | 2 | 2 |
| A4 batería | 1 | 1 |
| Red con sinapsis 1–4 (P2-75), 3 semillas | 3 | 3 |
| A3-n σ 0,82, 3 semillas | — (hecha en F3) | 3 |
| **Total** | **26** | **30** |

**Total F4: 56 de 90.**

- **Mantenimientos** (estado estacionario): k16, b 254,1 pA y a 5,61 nS; g45, b 179,4 pA y a 3,96 nS. Los mismos para 50, 100 y 125 pA.
- **Aviso del revisor para la Fase 3** (§2.2): con 20 semillas, MISION §3.3 no cabe en 240. Es una decisión del director con el matemático antes de la Fase 3. Si se reduce a lo que decide en `elegir.js`, las condiciones de B-fiel del expediente se fijan antes de ver las semillas nuevas.
