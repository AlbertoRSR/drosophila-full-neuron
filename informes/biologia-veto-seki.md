# VETO del biólogo · Piezas calibradas con Seki: bajón de 4,6 mV y freno A; revisión de los frenos B–F

*Biólogo, 26/11/2026, tanda 2 (MISION §3.4 y §3.5). Marcas: 🟢 medido · 🟡 figura · ⚪ juicio mío.*

**Siglas:** AHP = bajón del voltaje tras un disparo; NP2426_class1 = la clase de LN de Seki 2010 (cerebro aislado), que NO es la Full (MISION §3.5).

## 0. Veredicto

| Pieza (misión 1, `archivo/MISION-1.md` §3) | Veredicto | Motivo con dato |
|---|---|---|
| **Bajón de 4,6 mV tras cada disparo** (Seki) | **VETADO** | En la 3C el soma baja **≈ 0,3 mV** tras cada disparo 🟡 (`archivo/MISION-1.md` §4, lectura de la 3C): 15 veces menos. Falla por mucho más de 3 veces su margen (Seki ± 2,3 mV). |
| **Freno A (corriente A × 0,5, calibrada con la curva inicial de Seki)** | **VETADO el número**; el mecanismo puede quedarse | Calibrado con otra clase de neurona (MISION §3.5; L-18, L-19). Si se usa, se recalibra con datos de Full NO de comprobación, o se declara ⚪ con su margen. |
| Freno B (≤ 10 %) y E (0,041 nS/pF) | No vetados | No tengo dato de la Full que los contradiga. |
| Freno C (inactivación lenta del sodio, Wang 2013, ovocito) y F (rápida, ka 5,5, p 0,1) | No vetados; **pasan a V3** | Son de ovocito; su margen biológico está en `biologia-v3-sodio.md`. |

## 1. Bajón de 4,6 mV

- Seki 2010 🟢: NP2426_class1, AHP −4,6 ± 2,3 mV, cerebro aislado, otra solución, célula llevada a −50 mV sin corregir con corriente.
- 3C 🟡: el voltaje del soma tras cada disparo cambia ≈ −0,3 mV respecto a la meseta. Con la pluma de 57 ms un AHP de > 20 ms de 4,6 mV se vería (la pluma tiene 0,72 mV de alto).
- Salman: los disparos «salen de una meseta de ≈ −20 mV» y frenan por **subida del umbral** (−15 → −7,6 mV de media en N5; el lector ve de −12 a −0,4) 🟢, no por un bajón grande del voltaje (`lecturas/salman-7full.md` §4.2).
- **Lo que lo sustituye:** el freno de la Full que sí se ve en sus datos es **la subida del umbral con cada disparo** (≈ 1–1,5 mV por disparo en un tren de ≈ 9 en 0,5 s, Salman N5 ⚪ cálculo sobre 🟢), compatible con inactivación del sodio que se acumula. Es la pieza de V7 (`biologia-v7.md`) y entra en V3.

## 2. Freno A

- La A × 0,5 se calibró para dar la frecuencia inicial de Seki (L-18). Seki es otra clase y su célula estaba en otro estado (−50 mV sostenida con corriente, cerebro aislado): la calibración es circular a medias (`biologia-supuestos.md` §1).
- No digo que la Full no tenga corriente A (Shal está en casi todas las neuronas de la mosca, conocimiento general); digo que **su cantidad no sale de ningún dato de la Full**. Margen ⚪: 0 a la cantidad de la misión 1; si un candidato la necesita fuera de eso, se declara en PLAN-2 §C.

## 3. Seki sigue valiendo para

La FORMA (umbral alto, ráfaga y silencio, dos escalas de adaptación), como información (MISION §3.5). Nunca para filtrar ni para elegir.
