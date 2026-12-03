# V7 · Full sencilla de respaldo: el comportamiento que hay que imitar, en lenguaje de célula

*Biólogo, 26/11/2026, tanda 2 (MISION §2 T2, V7; `roles/biologo.md` §3). Lo implementa el técnico como candidato de `entrega/full-v2/integrar.js`. Es un modelo FENOMENOLÓGICO declarado: imita el comportamiento con piezas que tienen correspondencia biológica, sin modelar cada canal. Solo se entrega si ninguna vía mecanística llega más lejos en A. Marcas: 🟢 medido · 🟡 figura · ⚪ supuesto/calibrado.*

**Siglas:** LIF = integrador con fuga («leaky integrate-and-fire»); θ = umbral de disparo; LJP = potencial de unión (todos los voltajes de aquí, CORREGIDOS); R, τ = resistencia y constante de tiempo de la membrana.

## 0. El comportamiento, en 6 frases

1. **En reposo está callada** (≤ 1 Hz; S6E 🟡, Salman sin comando 0,01 Hz 🟢), cerca de −62 mV.
2. **Cuando la entrada SUBE DEPRISA** (el arranque del olor), su umbral está bajo y suelta una **ráfaga de ≈ 10–20 disparos a ≈ 100 Hz en 0,1–0,3 s** (S6E: pico 84–100 Hz; 3B ≈ 20 disparos; S2A: ráfaga de 0,3–0,5 s desde una base de −36/−41 mV con disparos pequeños, de 10–20 mV) 🟡.
3. **Cada disparo le sube el umbral** un poco y ese aumento tarda en irse (Salman N5: el umbral sube ≈ 7–12 mV a lo largo de un tren de ≈ 9 disparos 🟢). La ráfaga se apaga sola aunque la entrada siga: ≈ 10 Hz a 0,3 s, ≈ 4 a 0,55 s, 0–1 desde 1,3 s (S6E 🟡, desde el arranque).
4. **Si la despolarización se SOSTIENE, el umbral la persigue** (el sodio se va inactivando): una subida lenta no la hace disparar, y una meseta muy alta la deja muda (**bloqueo por despolarización**; 3B, meseta alta sin disparos 🟡; Salman N4 sostenida en −31 mV 38 s sin un disparo 🟢).
5. **Con una despolarización mantenida en el filo** (meseta de −24 mV, 3C) da **pocos disparos sueltos e irregulares**, empujados por el ruido (8 en 3–6 s 🟡).
6. **No tiene corriente propia** ni dispara por sí sola.

## 1. Forma mínima propuesta (un compartimento + umbral con dos memorias)

```
C·dV/dt = −(V − E_L)/R + I_red(t)                         (integrador con fuga; τ = R·C)
θ(t)    = θ_acom(t) + θ_disp(t)                            (umbral = acomodación + memoria de disparos)
dθ_acom/dt = (θ∞(V) − θ_acom) / τ_acom                     (el sodio se inactiva al despolarizar)
θ∞(V)  = θ0 + k_a · ln(1 + exp((V − V½) / k_h))            (regla de Platkiewicz y Brette 2011 🟢)
dθ_disp/dt = −θ_disp / τ_rec ;  en cada disparo θ_disp += Δθ   (inactivación que se acumula por disparo)
si V ≥ θ  →  disparo; V vuelve a V_reset; refractario t_ref
```

**Por qué es biología y no un truco:** θ∞(V) es exactamente cómo sube el umbral cuando una fracción h∞(V) del sodio está inactivada (θ = V_T − k_a·ln h; Platkiewicz y Brette 2011 🟢, ya usada en `lecturas/sodio-disponibilidad.md`); τ_acom es la velocidad de esa inactivación; Δθ/τ_rec es la inactivación que se acumula con cada disparo. El motor ya tiene piezas equivalentes (frenos F y C). Es el mismo mecanismo de V3, en versión resumida: **V7 y V3 comparten números** (`biologia-v3-sodio.md`).

**Detector de cambio, en una línea:** una subida rápida de V adelanta a θ_acom (que va con retraso τ_acom) ⇒ ráfaga; una subida lenta o sostenida no, porque θ la persigue; la ráfaga se apaga por Δθ acumulado.

## 2. El problema que el técnico tiene que conocer ANTES de empezar (R de Salman frente a umbral real)

- Con R 46 MΩ la red sube a la Full **+3,9 mV en reposo y +11,5 mV en el pico** (`tanda1-red.md` §1–§2): de −62 a **−50,5 mV** como mucho.
- El umbral de disparo MEDIDO en la Full, en dos laboratorios, está en **−35 a −21 mV corregido** (Salman −22…−8 sin corregir 🟢; 3C dispara desde −23,6 🟡). Ni el umbral más bajo de una arrancada rápida (S2A: base de la ráfaga −36/−41 🟡) se alcanza con −50,5.
- **Con R 46 MΩ y un umbral biológico, A2 no puede salir (cuenta de servilleta, ⚪).** Hacer que dispare bajando el umbral a −52 mV ya no es una Full: es la LN genérica de antes con otro nombre (y vuelven los 10–25 Hz de reposo, L-48).
- **Mi decisión biológica:** usar la R y la τ de **N5** (116 MΩ, τ 66 ms 🟢), que está DENTRO del rango de Salman y es **la Full de Salman que dispara** (reobase 100 pA, 9 disparos a +350) — la más parecida a las de S6E. Con ella, pico ≈ +29 mV → **≈ −33 mV** (cruza el umbral de arranque), reposo ≈ +10 mV → −52 mV (12 mV por debajo de θ0), sostenido 1 s ≈ −50…−45 mV (callada).
  - Es una CALIBRACIÓN (P2-6: lo pasivo de Salman calibra) y hay que declararla en PLAN-2 §C, una línea: «V7: R 116 MΩ y τ 66 ms de la Full N5 de Salman (🟢, dentro del rango 34–116 / 10–66), elegidas porque N5 es la única de las 7 con F–I de Full que dispara; margen 46–116 MΩ».
  - Variante de control obligatoria: la misma V7 con R 46 / τ 28 (mediana). Predicción: A1 cumple, A2 ≈ 0 Hz.
  - Contraste con otro dato que NO es exigencia: Barth-Maron Fig. 2D 🟡, la Full sube de media +7 / +11 / +14 mV con el olor a 10⁻⁶ / 10⁻⁴ / 10⁻². Con R 46 la red da ≈ +3 mV de media en 0–0,5 s sobre el reposo; con 116, ≈ +7. Sirve de comprobación cruzada (informativa), no de exigencia.

## 3. Cada número con su origen

| Número | Valor inicial | Margen | Origen |
|---|---|---|---|
| E_L (reposo propio) | −62 mV | −67…−60 | 3B y S2A −60/−62 🟡; R2 real −61,8; Salman sin comando −54 sin corregir ≈ −67 🟢 |
| R | **116 MΩ** (N5) | 46–116 | Salman 🟢 (§2; calibración declarada) |
| τ | **66 ms** (N5) | 28–66 | Salman 🟢 (una exponencial). Si el técnico usa 2 compartimentos: rápida 8 ms + lenta 74 ms de N5 🟢 |
| Corriente propia | 0 | — | Salman y S6E: callada sin entrada 🟢🟡; P2-12 |
| θ0 (umbral con el sodio disponible) | **−40 mV** | −45…−33 | S2A base de la ráfaga −36/−41 🟡; Salman sin filtro N5 −35 🟢 (−22 sin corregir) |
| k_a (pendiente de activación del sodio) | 5,5 mV | 4,3–8,9 | Wang 2013 (ovocito) 🟢; DUM 4,3 🟢; modelo Lin 2012 8,9 🟡 |
| V½ (inactivación rápida del sodio) | **−41 mV** | −41…−31 (desplazamiento 0 a +10, `biologia-v3-sodio.md`) | Wang 2013 −41,4 🟢; O'Dowd neuronas de mosca −40 🟢; DUM −41 🟢 |
| k_h (pendiente de la inactivación) | 5 mV | 4–9,7 | Olson 2008 4,0–7,5 🟢; DUM 9,7 🟢 |
| τ_acom | **50 ms** ⚪ | 20–150 | Sin dato directo en mosca (la inactivación rápida va en 1–3 ms a −30…−20 mV, O'Dowd 🟢; la intermedia de decenas de ms es conocimiento general de mamífero). Se calibra con la duración de la ráfaga de S2A (0,3–0,5 s 🟡), que NO es exigencia |
| Δθ por disparo | **1,2 mV** | 0,8–1,5 | Salman N5: +7,4 a +11,6 mV en ≈ 9 disparos 🟢 → ≈ 0,8–1,3 mV/disparo ⚪ |
| τ_rec (recuperación de Δθ) | **0,3 s** (+ opcional 19 % con 5 s) | 0,2–1 s | Recuperación de la inactivación lenta de Para: 0,23 s (81 %) y 5,1 s (19 %), Wang 2013 🟢 (ovocito) |
| t_ref (refractario) | 3 ms | 2–5 | Recuperación de la rápida τ 4,6 ms a −70 mV (O'Dowd 🟢); células sueltas de S6E llegan a ≥ 100 Hz 🟡 ⇒ ≤ 5 ms |
| V_reset | −45 mV ⚪ | −50…−40 | Que tras un disparo en la ráfaga quede cerca de la base de S2A (−36/−41) y por debajo de θ; el AHP de la 3C es pequeño (≈ 0,3 mV, `biologia-veto-seki.md`) |
| Forma del disparo para R6 (solo dibujo) | pico 25–30 mV sobre θ, ≈ 2 ms | 23–31 | Salman 23–31 sobre el umbral 🟢; 3C 27,5–30,7 🟡 |

**Comprobación de cabeza** (⚪, sin simular): con estos valores, en reposo θ∞(−52) ≈ −40 → 12 mV de margen; en una meseta sostenida de −24 mV θ∞ ≈ −21 → callada salvo picos de ruido de +3 mV (sd de la 3C 1,7 mV) → disparos sueltos (3C); en una meseta de −31 mV θ∞ ≈ −29 → pocos o ninguno (Salman N4). Lo calibrable libre es τ_acom (con S2A) y, si hace falta, Δθ y τ_rec dentro de su margen (con Salman). **A1–A3, R1–R6 y C no se usan para calibrar** (MISION §3.3).

## 4. Qué tiene que dar (para que el banco lo juzgue)

**En la red (X4, `FULL_TIPOS=b`), predicción escrita antes:**
- A1: ≤ 1 Hz (el reposo queda 12 mV bajo θ0).
- A2: pico 82–100 Hz si el arranque de la entrada llega a −33 mV en ≤ 50 ms; si no llega, A2 ≈ 0 (y entonces el fallo es de entrada × R, no de la forma).
- A3: ≈ 10 / ≈ 4 / ≤ 1,6 Hz a 0,3 / 0,55 / 1,3–2 s desde el arranque, por Δθ y por la caída de la entrada.
- Lo que la tumbaría: reposo > 1 Hz con R 116 (las fluctuaciones de la entrada escalan con R) → probar R 80 MΩ dentro del margen.

**En la 3C (aislada):**
- Antes del escalón: callada a −62 (R1, R2).
- **Con 40/50/60 pA (MISION, V5):** con R 116 eso son +4,6…+7 mV: **no dispara (R4 falla por construcción)**. Es el choque de R (`biologia-choque-R.md`), no un defecto de V7. Se da tal cual.
- **Información obligatoria a su lado:** con la corriente que lleva la meseta a −24 ± 2 mV (≈ 330 pA con 116 MΩ desde −62): primer disparo 0,05–0,5 s (R3), 4–16 disparos (R4), menos en la segunda parte (R5), altura ≥ 15 mV (R6, por el dibujo del disparo).

**Con Salman (C, protocolo de 500 ms y −60 pA):** R y τ por construcción (N5); F–I entre 0 y la de N5 (9 a +350 pA), ISI último/primero > 1, umbral del 1.er disparo −35…−21 mV corregido (filtrando el modelo a 1 kHz).

## 5. Qué NO es V7

- No es la «fase 1» con otro nombre: aquella tenía umbral fijo, corriente propia y disparaba a los 2 ms.
- No baja el umbral por debajo de −45 mV para ganar A2: eso sería otra célula.
- Si V7 cumple A con R 116 y una vía mecanística no, se entrega V7 declarada como «Full fenomenológica» (MISION §2 T2).
