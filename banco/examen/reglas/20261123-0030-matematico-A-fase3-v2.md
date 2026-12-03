# Fase 3 (cierre de la Full): regla de calibración y comprobación de la A nueva — v2 (base motor2 P 0)

*Matemático, 23/11/2026 00:25. Escrita ANTES de simular nada con la A nueva.*
- **Sustituye a la v1** (base fase 1), por el cambio de base del PLAN §14.3. La v1 queda en `.bak-20261123-0021` y en `banco/examen/reglas/20261123-0025-matematico-A-fase3.md`; está RETIRADA y no se usa.
- **Copia congelada:** `banco/examen/reglas/20261123-0030-matematico-A-fase3-v2.md`; su sha256 está en el DIARIO y en la pizarra.
- **Base:**
  - motor2 v2 (`motor2/full2.js`, parámetros v2b), variante P 0 (⚪: el sodio persistente existe en las LN y no está medido);
  - los 395 puntos P 0 con umbral y anchura de Seki;
  - la infraestructura `banco/f2/` (f2lib, curva.js, d7.js con equilibrio, cadena.js, plan.js);
  - la forma de A del biólogo (`informes/biologia-fase3-A.md`);
  - el criterio global 032237.

**Siglas:** A = potasio activado por calcio · A_r / A_l = depósito de calcio rápido / lento · gdl = grados de libertad · χ² = suma de (error / su error)² · CAL / COMP = calibración / comprobación · DD = deriva de la meseta.

## 1. La pieza (la forma es del biólogo; la llevo a motor2)

- **Ecuaciones:** g_A = g_r·Ca_r/(Ca_r + 10) + g_l·Ca_l/(Ca_l + 1). Cada disparo suma 1 a Ca_r y 1 a Ca_l; Ca_r se va en 150 ms y Ca_l en τ_l.
- **Dónde:** A_r es la A de motor2 (cac + BK, en el cuerpo y en la zona de disparo, en nS totales). A_l va en los mismos sitios y en la misma proporción.
- **Igualdad:** con g_l = 0, motor2 v2 bit a bit (el técnico lo comprueba).
- **Números:**
  - g_r: recalibrado con la curva inicial de Seki; es la misma cantidad que R6 de la fase 2 (0 gdl nuevos);
  - g_l: **1 gdl nuevo**;
  - τ_l: margen {2; 5} s, nunca calibrado;
  - K_l = 1 disparo y τ_r = 150 ms: fijos, declarados antes.

## 2. Qué calibra y qué comprueba (decisión mía)

| Dato | Papel |
|---|---|
| Seki Tabla 1, umbral y anchura | ya gastados: definen los 395 puntos P 0 |
| Seki Fig. 2, curva INICIAL | CAL de g_r |
| Seki Fig. 2, curva TARDÍA | **CAL de g_l** y además **COMPROBACIÓN DE FORMA**: con un solo número para 3 puntos (−25/−20/−15) y los ceros (−30/−35), el ajuste tiene que quedar χ²_tardía/3 ≤ 4. Es exigida: si no, «la forma de A_l no da la tardía de Seki» |
| Fig. 3C: **D7 (primer disparo), D8, D9, D10, pausa (recuento 1,025–2,07 s), D11, D12, D15 (3), DD** | **COMP: deciden**; ninguna se toca. D7 entra como comprobación porque aquí no calibra nada (en la fase 2 era CAL y ya falló: no es ciega) |
| D17 (reposo, sin disparos) y la exigida de 10 s a −62 mV | exigidas |
| D14 | cota inferior, débil |
| D5 | solo información |

**Por qué g_l se calibra con la tardía, y no queda como comprobación pura:**
- es el único dato medido de la escala lenta;
- si no calibra g_l, g_l solo podría ir como margen ancho (y la mezcla ganaría por anchura) o elegirse mirando la 3C (eso es un parche);
- la «comprobación de Seki tardío» que pide el director la hace la exigida de forma (χ²_tardía/3 ≤ 4 con un solo número). Esto es más débil que una comprobación ciega, y así se dice.

**Total:** 1 gdl nuevo (g_l). La 3C entera queda para comprobar.

**Predicciones escritas antes:**
- **(a) D7 fallará** (PLAN §14.3): una A que cuenta disparos no puede retrasar el primero, y en P 0 el primero sale a ≈ 7 ms o no sale.
- **(b) DD y D11 fallarán con la g_l de Seki** (biólogo): la meseta tolera g_l ≲ 0,03 nS, mientras que Seki pide ≈ 0,4–0,6.

Si (a) y (b) se cumplen, el veredicto lo dirá tal cual.

## 3. Etapas y malla (tandas de ≤ 16 por `banco/turno.sh`; ≤ 84 corridas)

**Etapa 0 (sin simular, `plan.js`).** De los 395 puntos P 0 se toman los **4 de mejor log-prob conjunta de umbral y anchura de Seki**, con combinaciones distintas. Es una selección por calibración, legítima, y la regla se fija ahora.

**Etapa 1 — Seki, inicial y tardía** (`curva.js` ampliado por el técnico con GL y TAUL, y con salida de la tardía; población v6d; sin ruido).
- Malla por candidato:
  - g_r: AS = 1, 2, 3, 4 nS (una sola corrida);
  - g_l ∈ {0; 0,2; 0,4; 0,6; 1,0} nS;
  - τ_l ∈ {2; 5} s.
- Coste:

| Parte | Cuenta | Corridas |
|---|---|---|
| Etapa 1 | 9 corridas por candidato × 4 | 36 |

- **Admisibles:** χ²_inicial + χ²_tardía ≤ mínimo + 6,2, para cada τ_l por separado (τ_l es margen).
- **Exigidas:**
  - la población no dispara en −50/−45/−40;
  - en el mejor punto, χ²_inicial/5 ≤ 4 y χ²_tardía/3 ≤ 4.
- **Ampliación única,** solo si el mínimo cae en un borde: g_l {2}, g_r {6}.

**Etapa 2 — D7 y ruido** (`d7.js` con equilibrio). Se toma la mejor admisible de cada candidato y cada τ_l.

| Etapa 2 | Corridas |
|---|---|
| ≤ 8 puntos × 1 | ≤ 8 |

**Etapa 3 — la 3C** (`cadena.js`, 30 semillas comunes).

| Parte | Detalle | Corridas |
|---|---|---|
| Candidata | la mejor de cada candidato (τ_l de los dos); 50 pA con D6 1,71 y 1,87, y 40/60 pA con 1,71 | 4 × 4 = 16 |
| Referencia g_l = 0 | mismos 4 candidatos, g_r recalibrada sola; 50 pA × D6 1,71/1,87 | 8 |
| Repetición única | solo los fallos marginales | ≤ 16 |
| **Total del proyecto (etapas 1 a 3)** | | **≤ 84** |

**Potencia, antes de mirar la candidata:**
- con 10 semillas, la referencia de la fase 1 (V1, A 2) tiene que suspender con este criterio;
- si no suspende, no se puede declarar «cumple»: como mucho, «mejora».

## 4. Cierre «suficientemente bueno» (Alberto quiere cerrar)

Se juzga la mezcla (puntos admisibles × τ_l × escalones × D6), con pesos iguales, sobre las dianas COMP del §2:

1. **CUMPLE:** los fallos de la real ≤ p95 de «una semilla hace de real», y la exigida de Seki tardío se cumple. **Se adopta.**
2. **MEJORA:** no cumple, pero frente a la referencia g_l = 0 (el mismo motor2 P 0):
   - la log-prob media de las dianas COMP sube ≥ 2;
   - hay ≥ 2 dianas más con la real dentro del 5–95 %;
   - ninguna diana que la referencia cumplía pasa a fallar;
   - D17 se mantiene.
   **Se adopta A_r + A_l**, declarando lo que falla (D7 casi seguro).
3. **NO MEJORA:** se entrega la referencia (motor2 P 0, g_l = 0, A_r recalibrada). Se declara que «la escala lenta de Seki no se reproduce como un potasio en la Full»: o NP2426_class1 no es la Full, o esa escala es de umbral (sodio). **No se abre otra ronda.**

**Rechazo la salida «g_l = 0,03 nS»** que propone el biólogo: ese valor sale de la deriva de la meseta (DD, una comprobación de la 3C). Fijarlo así sería calibrar con la 3C, es decir, un parche de 1 gdl. En «no mejora» va g_l = 0.

**Prohibido:**
- tocar g_r, g_l o τ_l después de ver la 3C;
- quedarse con el candidato o el punto sueltos que mejor salen (el veredicto es sobre la mezcla);
- más de una ampliación de la malla.

**Después:** la Full con motor2 entra en la red por el gancho `full2` (apagado = igualdad exacta), con la comprobación de la red (reposo ≈ 0 Hz, olor 84–100 Hz) que hace el técnico.

## 5. Independencia

No toca el examen sellado, del que quedo fuera (PLAN §13.5). La forma de A es del biólogo. Los márgenes (τ_l) son suyos. La malla de g_l y de g_r es de calibración.
