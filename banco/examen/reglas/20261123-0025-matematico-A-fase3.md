# Fase 3 (cierre de la Full): regla de calibración y comprobación de la A nueva

*Matemático, 23/11/2026 00:25. Escrita ANTES de simular nada con la A nueva. Base: PLAN §14; la fase 1 (`banco/config_corregido.json`, motor de umbral de `motor/flybrain-real.js`); reglas v6d (población de Seki) y 032237 (criterio global); mis informes `matematicas-contabilidad.md` y `-dinamica.md`. Copia congelada: `banco/examen/reglas/20261123-0025-matematico-A-fase3.md`; su sha256 está en el DIARIO y en la pizarra. La propuesta del biólogo (`informes/biologia-fase3-A.md`) aún no existía al escribir esto: la regla vale para cualquier A de dos escalas.*

**Siglas:** A = potasio activado por calcio (u otro potasio dependiente de la actividad) · A_r / A_l = componente rápida / lenta · gdl = grados de libertad · χ² = suma de errores al cuadrado divididos por su error · CAL / COMP = calibración / comprobación · θ0 = umbral base.

## 1. La pieza y sus números

- **A = A_r + A_l.** A_r es la de la fase 1: calcio +1 por disparo, se va en 150 ms, Hill con K 10. A_l es una segunda reserva lenta con su τ_l. La FORMA de A_l la propone el biólogo con datos (calcio lento, KNa/Slack o sAHP); el técnico la congela con sha ANTES de la etapa 1.
- **Lo que la forma debe permitir** (`matematicas-dinamica.md` §2, para que A_l pueda funcionar): que el efecto suba despacio (τ ≥ 1 s) y que se sature tras pocos disparos. Si la forma no lo permite, se escribe antes como riesgo; no se cambia después.
- **Números libres (los únicos):**
  - g_r, en la malla {1, 2, 3} nS;
  - g_l, en la malla {0, 2, 5, 10, 20} nS;
  - τ_l: si el biólogo da un valor medido, entra FIJO; si no, margen {1, 3} s.
- Cualquier otro número de la forma sin dato entra fijo en un valor declarado antes. Si después se cambia mirando resultados, cuenta 1 gdl y se publica.
- **Todo lo demás no se toca:** pasivo, sello, ruido OU, F, C, bajón y E (la de la fase 1, con los arreglos de aplicación del §14.2).

## 2. Qué calibra y qué comprueba

| Dato | Papel | gdl |
|---|---|---|
| Seki Fig. 2, curva INICIAL (−35…−15) | CAL de g_r (la misma cantidad que la A de la fase 1: no gasta nada nuevo) | 0 nuevos |
| Seki Fig. 2, curva TARDÍA (−25/−20/−15; 0 Hz en −30/−35) | CAL de g_l (y de τ_l si va en margen). **Uso nuevo de un dato gastado como comprobación:** falló en la fase 1 y ahora pasa a calibración. Lo permite §12.6, porque la regla está escrita antes y las cantidades tienen dato | 1 (o 2 con τ_l) |
| Seki Tabla 1 (θ0) | la población de la v6d, como en la fase 1 | 0 nuevos |
| D7 (primer disparo) | sigue siendo CAL (v3b): se informa, no decide | — |
| D5 (cambio del soma tras cada disparo) | solo información (no tiene potencia: §10.25) | — |
| **Fig. 3C: D8, D9, D10, recuento 1,025–2,07 s (la pausa), D11, D12, D15 (3 valores), DD** | **COMP: deciden. Ninguna se toca** | — |

**Total:** 1–2 gdl nuevos sobre los ≈ 10 de la fase 1. Ninguno se gasta en la 3C.

## 3. Etapas y malla (tandas de ≤ 16 por `banco/turno.sh`; total ≤ ≈ 100 corridas)

**Variantes base:**
- **V1/−43** (la de la red);
- **V11 k_a 5,5/−40**, la admisible de la fase 1 por D7.

**Etapa 1 — calibración con Seki (población v6d sin cambios, sin ruido; una corrida por combinación).**
- Malla por variante: 3 valores de g_r × (1 sin A_l + 4 valores de g_l × 2 de τ_l) = 27 combinaciones; 54 en total (30 si τ_l va fijo).
- Coste:

| Parte | Cuenta | Corridas |
|---|---|---|
| Etapa 1 | 54 | ≈ 54 |

- **Puntuación conjunta:** χ² = χ²_inicial (5 puntos) + χ²_tardía (3 puntos), con s = SE de la figura + 0,05 Hz, como en la v6d.
- **Admisibles:** χ² ≤ χ²_mín + 6,2 (dos parámetros; + 8,0 si τ_l va en margen).
- **Exigidas:**
  - la población no dispara en −50/−45/−40;
  - en el mejor punto, χ²_inicial/5 ≤ 4 y χ²_tardía/3 ≤ 4, es decir, la A nueva arregla de verdad el fallo de la fase 1.
- **Si no se cumplen las exigidas, la A de dos escalas no resuelve Seki:** se dice así y se pasa al §4 «no mejora».
- Información: la forma Δ(V) (`matematicas/desplazamiento_seki.py`) debe salir casi plana, ≈ 13 mV.

**Etapa 2 — umbral.** Como en la fase 1: tabla base → efectivo con la A admisible y el θ0 de la población. D7 se informa con 30 semillas para las ≤ 3 admisibles de menor χ² de cada variante (≤ 6 corridas). D7 no tumba nada.

**Etapa 3 — la 3C (con ruido, 30 semillas comunes por corrida).**
- Corridas:

| Corrida | Cuenta | Corridas |
|---|---|---|
| Admisibles | ≤ 3 por variante × 40/50/60 pA | ≤ 18 |
| Referencia | la A de la fase 1 (2 nS, V1/−43, 40/50/60 pA); si ya existe en `banco/resultados/` con el mismo motor, se reutiliza | 3 |
| Repetición única | 30 semillas más, solo de los fallos marginales | ≤ 18 |
| **Total del proyecto (etapas 1 a 3)** | | **≤ ≈ 99** |

- **Potencia, antes de mirar la 3C:**
  - la referencia ya suspende con este criterio (en la fase 1 falló siempre D9);
  - con 10 de sus semillas se comprueba que el criterio la suspende;
  - si no la suspende, el veredicto «cumple» no se puede usar; sí «mejora» (§4).

## 4. Criterio de cierre «suficientemente bueno» (no perfecto)

Se juzga la **mezcla** de las admisibles × 40/50/60 pA, con pesos iguales (criterio global 032237), sobre las dianas COMP del §2:

1. **CUMPLE:** fallos de la real ≤ p95 de «una semilla hace de real». **Se adopta.**
2. **MEJORA:** no cumple, pero frente a la referencia de la fase 1:
   - la log-prob media de las dianas COMP sube ≥ 2;
   - ≥ 2 dianas COMP más con la real dentro del 5–95 %;
   - ninguna diana que la referencia cumplía pasa a fallar;
   - D17 (reposo sin disparos) se mantiene.
   **Se adopta**, y se declara qué dianas siguen fallando.
3. **NO MEJORA:** se queda la A de la fase 1, o la mejor A con datos si alguna mejora solo en Seki. Se declara qué no reproduce. Alberto quiere cerrar: **no se abre otra ronda**.

**Por qué este criterio:** la 3C es una sola célula y 8 disparos. La «pausa» no tiene potencia por sí sola (P = 0,17 con una tasa que baja suave; `matematicas-fase2-regla.md` §2.3). Exigir la perfección suspendería también al modelo verdadero (con 9 dianas, ≈ 1–2 fallos por azar).

**Prohibido:**
- tocar g_r, g_l o τ_l después de ver la 3C;
- quedarse con la combinación suelta que mejor sale (el veredicto es sobre la mezcla);
- ampliar la malla más de UNA vez, y solo si el mínimo de la etapa 1 cae en un borde, con la ampliación fijada ya: g_l {40}, g_r {0,5; 4}.

**Después:** si se adopta, el técnico la mete como opción apagada en el motor real (igualdad bit a bit) y comprueba la red (reposo ≈ 0 Hz, olor 84–100 Hz). Si la red se rompe, no se aplica al motor real.

## 5. Independencia

Esta regla no toca el examen sellado (X2/X5/R1), del que quedo fuera (PLAN §13.5). No elijo la forma de A_l ni añado márgenes fuera de los declarados aquí.
