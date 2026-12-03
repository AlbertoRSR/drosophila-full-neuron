# VETO del biólogo · Cimientos pasivos: R 630/605 MΩ, τ 66 ms y fuga del sello a −46 mV

*Biólogo, 26/11/2026, tanda 2 (MISION §3.4; `roles/biologo.md` §1). El director responde en PLAN-2 antes de seguir por una vía que use estos cimientos. Marcas: 🟢 medido · 🟡 leído de figura · ⚪ cálculo o juicio mío / conocimiento general de fisiología.*

**Siglas:** R = resistencia de entrada; τ = constante de tiempo de la membrana; Rm = resistencia de la membrana por superficie; Cm = capacidad por superficie; 3C = Fig. 3C de Barth-Maron 2023; LJP = potencial de unión (−13 mV).

## 0. Veredicto en 6 líneas

| Cimiento | Veredicto | Dato que lo contradice |
|---|---|---|
| **R 630/605 MΩ como R pasiva de la Full** | **VETADO** | La subida de la PROPIA 3C es ≈ 3 veces más rápida de lo que permite un árbol real con 605 MΩ (§1). |
| **τ 66 ms (MBON-α3)** | **VETADO como valor central** | Es de otra neurona; Salman mide τ en 7 Full (§2). Solo vale como extremo del rango (N5). |
| **Fuga del sello que deja la célula en −46 mV** | **VETADA como cimiento** | Va atada a la R vetada; con una R de 100–200 MΩ haría falta un sello 20–30 veces peor que el medido en ese laboratorio (§3). |
| Dos compartimentos | **NO vetado** (se recalibra) | Salman ve DOS tiempos de carga en el soma: lo apoya (§4). |
| Densidad de canales / zona de disparo | **NO vetado** (con restricciones) | La zona a 200 µm ya está refutada (MISION §6). Restricciones en §5. |
| Frenos A–F y bajón de Seki | ver `biologia-veto-seki.md` | — |

## 1. R 630/605 MΩ: la 3C se contradice a sí misma con esa R

**El 630 no es una medida:** es ΔV / I con I = 50 pA SUPUESTO (la corriente de la Full no está rotulada; `Barth-Maron_2023.txt:459`), corregido después por una fuga supuesta (`full_membrana/salman_metodos.md` §5). Lo único medido en la 3C es ΔV = 21,7 mV 🟡 y la FORMA de la subida.

**La forma de la subida no depende de la corriente, y da la R:**
- 3C, fracción del salto final alcanzada en el soma (`figuras/bm3C.md` §2, D4, mitad del trazo; de −45,3 a −23,6 mV) 🟡:
  - 30 ms: **0,73**; 50 ms: **0,83**; 100 ms: **0,91**.
- Lo que da el árbol REAL de la 7178 (FlyWire, 15 702 compartimentos) con R 605 MΩ (`informes/ingenieria-motor3.md` §2.2, sin sello) ⚪ cálculo del ingeniero:
  - 19 ms: 0,15; 50 ms: **0,30**; 100 ms: **0,48**; 180 ms: 0,68.
- **Falla por ≈ ×2,8 a 50 ms y ×1,9 a 100 ms**, con un error de lectura de ± 0,02 (± 0,36 mV de pluma) y de ± 29 ms en el tiempo (pluma). Aun tomando el peor tiempo (129 ms en vez de 100), el modelo da ≈ 0,58 frente a 0,91. **Fuera por mucho más de 3 veces su margen → regla 3.4: refutado.**
- Con el sello en paralelo (≈ 1,5 GΩ) la subida se acelera solo ≈ ×1,4 ⚪ (R efectiva / R): no lo arregla.
- **Para tener 605 MΩ, el árbol necesita Rm ≈ 376 kΩ·cm² y τ ≈ 295 ms** (`ingenieria-motor3.md` §2.1). Las PN de la mosca: Rm 8–26 kΩ·cm² (Gouwens y Wilson 2009, Tabla 1 🟢). Y la 3C no sube con 295 ms: sube con decenas de ms.
- **Lo que sí cuadra con la anatomía** ⚪: τ lenta de Salman 20–74 ms (mediana 41; `lecturas/salman-7full.md` Tabla 1 🟢) → Rm ≈ 20–75 kΩ·cm² con Cm 0,8–1 µF/cm² → con la superficie de la 7178 (59 000–76 000 µm²) R isopotencial ≈ 30–120 MΩ; el árbol la sube ≈ ×1,6 (177/111 en `ingenieria-motor3.md` §2.1) → **R ≈ 50–200 MΩ**. Ahí caen las 7 Full de Salman (34–116 MΩ 🟢).

**Consecuencia:** con esa R, los 21,7 mV de la 3C pedirían **≈ 110–430 pA**, no 50. La explicación de la diferencia está en `informes/biologia-choque-R.md`.

**Qué propongo que lo sustituya:** la R de Salman (34–116 MΩ, mediana 46 🟢), que es lo que ya hace V6 (P2-6, P2-14). La 3C se compara en ΔV RELATIVA (forma, disparos), no en R absoluta. **Antes de cerrar V6, la prueba barata de §6** (forma de subida de la 3C contra el árbol a varias R) dice qué R pide la 3C sin conocer su corriente.

## 2. τ 66 ms: prestada de otra célula

- Viene de MBON-α3 (cuerpo fungiforme; `archivo/MISION-1.md` §3). No es un dato de la Full ni de ninguna LN.
- Salman, 7 Full 🟢: τ de una exponencial 10–66 ms (mediana 28); con dos exponenciales, rápida 2,7–8,7 ms (≈ 55 % de la respuesta) y lenta 20–74 ms (mediana 41).
- 66 ms coincide con el MÁXIMO (N5): no está «fuera», pero tampoco es representativa. **Vetado como valor por defecto.** Los motores usan la τ de Salman (V6): 28 ms si son de una pieza; rápida ≈ 4 ms + lenta ≈ 41 ms si son de dos.

## 3. Fuga del sello hacia 0 mV que deja la célula en −46 mV

- La cuenta que la sostenía (sello ≈ 1,5–2 GΩ; `salman_metodos.md` §5, punto B) solo cuadra con R ≈ 640 MΩ. Con una R de célula de 100–200 MΩ, para llevarla de −61 a −46 mV haría falta un sello de ≈ 3,1 × R ≈ **300–600 MΩ** ⚪. El mismo laboratorio mide sellos de **10,1 ± 1,6 GΩ** (Gouwens y Wilson 2009 🟢): sería un sello 17–33 veces peor, es decir, una célula rota.
- La célula de la 3C está a −33 mV sin corregir: con el criterio de Salman («> ~−40 mV excluded» 🟢) **se habría descartado** (RE-04 §3.2.4).
- **Lo que queda:** el −46 es el estado de ESE registro (daño de membrana, célula despolarizada o sello flojo; `biologia-supuestos.md` §3), no una pieza del modelo. El modelo reposa a −62 mV (3B y S2A 🟡; R2 −61,8; Salman sin comando −54 sin corregir ≈ −67 corregido 🟢) y la 3C se usa en ΔV.
- **Aviso que sigue vivo:** si la célula de la 3C pasó minutos a −46 mV, su sodio lento estaba en parte inactivado (s∞ ≈ 0,5 con Wang 2013). La 3C puede ser una Full con menos sodio disponible que una Full sana. Eso entra en V3 (`biologia-v3-sodio.md`).

## 4. Dos compartimentos: NO se vetan, se recalibran

- Salman ve en el soma una carga en dos tiempos (rápida 2,7–8,7 ms, 34–67 % del salto; lenta 20–74 ms) 🟢, y la 3C sube el 73 % en ≤ 30 ms y el resto en ≈ 100 ms 🟡. Es la firma de un trozo cercano pequeño + un árbol grande.
- Los números de la misión 1 (C 13,5 + 581 pF, τ 66, R 630) caen con §1–§2. Nuevos: fracción rápida ≈ 0,55, τ rápida ≈ 4–6 ms, τ lenta ≈ 40 ms, R total de Salman (🟢, calibración; P2-6).

## 5. Densidad de canales y zona de disparo: restricciones, no veto

Cualquier motor mecanístico tiene que dar, sin calibrar con ello (son comprobaciones):
- altura del disparo en el soma **23–31 mV sobre el umbral** (Salman, filtrado a 1 kHz, cota inferior 🟢) y **27,5–30,7 mV** sobre la meseta en la 3C 🟡; en ráfaga con olor, **10–20 mV** (S2A 🟡);
- dV/dt máxima ≥ 15–25 V/s (Salman, cota inferior; sin filtro hasta 126 V/s 🟢);
- umbral (corregido el LJP) **≈ −35 a −21 mV** (Salman: −22…−8 mV sin corregir según célula y filtro 🟢; la 3C dispara desde −23,6 🟡). Ojo: el «umbral ≈ −9 mV» de Salman está **sin corregir**: corregido son ≈ −22 mV.
- Para (el canal de sodio de la mosca) en las neuritas primarias (Schenk y Gaudry 2022 🟢); nada a 200 µm (refutado, MISION §6).

## 6. Prueba barata que pido (2–5 cálculos estáticos, sin red; ingeniero o técnico)

**Predicción escrita antes:** con el árbol real de la 7178 y una Rm uniforme, la R que reproduce la fracción de subida de la 3C (0,73 / 0,83 / 0,91 a 30 / 50 / 100 ms, pasada por la pluma de 57 ms) cae entre **80 y 250 MΩ**; con 605 MΩ no la reproduce (ya calculado). Si saliera > 400 MΩ, retiro el veto de §1 y lo digo en el DIARIO.
- Misma cuenta con las t63/t90 de Salman (mediana 5,6 / 28 ms): deben dar una R en su rango (34–116 MΩ). Si las dos células piden la misma Rm, es el mismo tipo de célula medida con corrientes distintas.

## Fuentes
`figuras/bm3C.md` §2 (D4); `informes/ingenieria-motor3.md` §2.1–§2.2; `lecturas/salman-7full.md` §4.1; `~/proyectos/mosca-lecturas/full_membrana/salman_metodos.md` §2.3 y §5; `~/proyectos/mosca-lecturas/texto/Gouwens_Wilson_2009.txt` (Tabla 1, sello); `revision-externa/04-juez-biologo.md` §3.2; `archivo/MISION-1.md` §3.
