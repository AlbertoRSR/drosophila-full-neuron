# Fase 3 · Pieza A nueva de la Full, en el motor2 (biólogo) — v2

*23/11/2026. v2 por el cambio de base (PLAN §14.3): ahora es **motor2 v2b, con P 0**. Copia de la v1 (que se hizo sobre el motor de umbral): `biologia-fase3-A.md.bak-*`. Marcas: 🟢 medido (texto completo) · 🟡 figura, modelo o resumen · ⚪ mío o conocimiento general. No ajusto nada; la regla es la del matemático (`banco/examen/reglas/20261123-0030-matematico-A-fase3-v2.md`).*

**Siglas.**
- SK y BK = potasios activados por calcio (de conductancia pequeña y grande).
- Kv4/Shal = potasio rápido de tipo A del cuerpo y las dendritas.
- I_CS = corriente de potasio lenta y dependiente de calcio, medida en MN5 (una motoneurona adulta de la mosca).
- Zona = zona de disparo.
- gdl = número libre que se fija con datos.

## 0. Decisión

1. **Forma de A (la misma que ya adoptó el matemático):** un potasio activado por calcio, en el cuerpo y la zona (en nS/pF, como `kca_A`, sin nada en las ramas), con **dos depósitos de calcio** que llenan los disparos:
   - el **rápido** es el depósito `calcioA` de hoy (τ 150 ms; K 10; Hill 1);
   - el **lento** tiene τ_l en el margen {2; 5} s y K_l = 1 disparo (se satura enseguida, así que da un desplazamiento casi constante).

   `g = g_r·c_r/(10 + c_r) + g_l·c_l/(1 + c_l)`.
2. **Números libres: 2.**
   - g_r se recalibra con la curva inicial de Seki;
   - g_l se calibra con la tardía de Seki.

   τ_l va como margen, sin calibrar. **Acepto la corrección del matemático:** si no mejora, la salida es **g_l = 0** (no 0,03 nS, que saldría de una comprobación de la 3C).
3. **¿Hay un mecanismo con datos que actúe ANTES del primer disparo y lo retrase hasta 0,17 s? En la 3C, no. Shal no puede**, y lo dice un dato:
   - en neuronas de mosca, **«with a prepulse of −45 mV, Kv4 is completely inactivated»** (500 ms) 🟢 (Ping 2011, pies de las Fig. 1A y 6A);
   - la Full de la 3C llevaba mucho tiempo sostenida en ≈ −45 mV por la fuga del sello, así que su Shal estaba entero inactivado al empezar el escalón;
   - por eso el motor2 dispara a los ≈ 7 ms: no le queda ningún freno rápido disponible.
   - Desde el reposo (≈ −60) Shal sí retrasa (156 frente a 16 ms, Ping 🟢), pero eso vale para Seki y Salman, no para la 3C.
4. **Lo que sí actúa antes del primer disparo, con dato:**
   - **(a) la inactivación lenta de Shab** (hK, ya en la v2b): cierra potasio despacio (τ 0,6–1,6 s), así que el umbral BAJA con el tiempo. Va en la buena dirección, pero a −45 hK ya está en ≈ 0,12, y el efecto es pequeño ⚪;
   - **(b) la carga de las ramas:** la traza real sube aún ≈ 3 mV entre los 50 ms (≈ −28) y los ≈ 0,15 s (≈ −25) 🟡.

   Ninguna de las dos es una pieza nueva. Propongo NO inventar una (sería un parche) y leer el primer disparo como lo que probablemente es: **un primer cruce por el ruido** (ver el punto 6).
5. **Mejora con dato para la parte rápida (opcional, margen de 2 valores):** en MN5, la corriente de potasio dependiente de calcio lenta (I_CS) «activates at significantly more positive membrane potentials (about −20 mV)», frente a ≈ −50 mV la de voltaje 🟢 (Ryglewski y Duch 2009, Fig. 2E–F).
   - Si A_r lleva ese factor de voltaje (la forma `bk` del motor2: Boltzmann en V × calcio), su conductancia CRECE entre −24 y −17,6 mV. Es justo lo que pide la condición C5 del matemático para la loma de −17,6 mV sin disparo (D11).
   - Va como **margen F {sin voltaje; con voltaje, inicio ≈ −20 mV}**, nunca calibrado. La pendiente de esa curva no está publicada en número (habría que leerla de la Fig. 2E): hasta entonces es ⚪.
6. **Para la regla (matemático):** con el umbral de la zona casi a la altura de la meseta, el primer disparo de la 3C es un tiempo de **primer cruce por el ruido**, no un número fijo.
   - Cálculo ⚪ con la fórmula de Rice: con un hueco de 1–2 mV, σ 1,7 mV y memoria de ≈ 30 ms, la espera media sale de ≈ 0,2–0,4 s.
   - Con una sola célula (n = 1), 0,17 s es una muestra. Que D7 se juzgue como una distribución sobre semillas (ya lo hace «una semilla hace de real»), no como un punto.
   - **El fallo «7 ms o silencio» indica que el umbral de la zona no queda pegado a la meseta.** La causa a mirar (técnico e ingeniero) es si la zona recibe entera la subida rápida de ≈ 15 mV del principio. Esa subida es un suceso rápido, y la acomodación no lo frena.

## 1. Mecanismos de A (resumen; detalle en la v1)

| Mecanismo | Escala | Dato | Decisión |
|---|---|---|---|
| SK/BK rápido (A_r) | 0,15 s | El calcio de la Full baja en ≤ ≈ 0,4 s 🟡 (S2B, jGCaMP7f, n = 1; techo, porque incluye el indicador). BK en LN de cucaracha 🟢 (Schleicher 2014). I_CS en MN5 empieza ≈ −20 mV 🟢 | Se queda, con τ 150 ms; factor de voltaje como margen |
| sAHP por calcio lento (A_l) | 2–5 s | Sin medida en insectos; en mamífero, sAHP de 1–3 s que se satura (conocimiento general) | Entra, con g_l libre |
| KNa (dSlo2) | s | dSlo2 solo en neuronas colinérgicas y de glutamato 🟡 | Fuera |
| Bomba Na/K | 15–20 s | 🟢 Pulver y Griffith 2010 | Reserva del motor2, no va en A (no se cuenta dos veces) |
| Shal (antes del primer disparo) | ms–100 ms | Inactivado del todo a −45 mV 🟢 (Ping 2011) | No retrasa en la 3C; sí desde el reposo (ya en el motor2, en el cuerpo) |

## 2. Predicciones escritas antes

1. Con la g_l de Seki, la 3C baja la meseta tras la ráfaga y falla DD y D11 (cálculo de la v1: ≈ 13 mV con 0,4 nS). Ya está en la regla del matemático.
2. A no cambia el primer disparo de la 3C. Ni A_r ni A_l existen antes del primer disparo, porque el calcio solo llega con los disparos.
3. Con el factor de voltaje de I_CS, D11 mejora y casi no cambia el número de disparos de la ráfaga.
4. Desde el reposo (Salman, la red), Shal retrasa el primer disparo decenas de ms. En la 3C, no.

---

## 3. PRIORIDAD (PLAN §14.4): qué retrasa el PRIMER disparo de la 3C (v3, 23/11)

Qué hay que explicar: la Full sale de −45 mV (sostenida ahí mucho tiempo por la fuga del sello), se queda ≈ 0,15 s cerca de −25 mV y luego dispara (0,17 s). Para retrasar un disparo con el voltaje quieto hace falta un **potasio que esté DISPONIBLE a −45, se abra al subir y se vaya cerrando despacio** (≈ 0,1–1 s): es el clásico «disparo retrasado» de tipo D. Los canales de entrada (NaP, calcio) adelantan el disparo, no lo retrasan.

| Rango | Mecanismo | Forma y constantes para el motor2 | Fuente | ¿Disponible a −45? | Números nuevos |
|---|---|---|---|---|---|
| **1 (el más probable)** | **Shab con su inactivación lenta centrada en −40** (variante `shab_hK_vh40` que ya existe) | n⁴ de Gunay (Ks) × hK; hK∞ con V½ **−40** (Hardie 1991) en lugar de −56,3, k 5,5, suelo 0,05; τ_hK de la tabla v2 (0,61 s a −40, 1,6 s a ≥ −20; ≈ 1 s a −25 interpolado). Densidades de la v2b (cuerpo 0,07 nS/pF; zona N1) | Shab de mosca: inactivación lenta medida en el canal (Carrillo 2013, Arias-Olguín 2013 🟡); V½ −40 de Hardie 1991 🟡 (fotorreceptor) | **Sí**: hK∞(−45) ≈ 0,71, frente a ≈ 0,12 con −56,3. A −25 cae hacia 0,06 con τ ≈ 1 s | **0** (es elegir entre dos series medidas: margen F {−56,3; −40}, o ln 2 si se elige mirando) |
| 2 | **Componente lenta de la inactivación del potasio A** (la «tipo D» de la Kf de mosca) en Shal (cuerpo) y Shaker (zona) | g = g_Kf·a⁴·(0,95·b1 + **0,05·b2**); b2∞ V½ **−44,2**, k **1,5**; τ_b2 **135 ms** | Gunay 2015 🟡 (aCC, ajuste a fijación de voltaje: «a second, slow inactivation with a time constant of 135 ms»); números exactos del código de Megwa 2023 (`descargas/fase2_canales/modelos/Megwa2023.py`, l. 193–196) | **Sí, a medias**: b2∞(−45) ≈ 0,63 (muy empinada: 0,85 a −46, 0,52 a −44) | **0** (todo publicado). Ojo: hoy el motor2 usa una sola b; esto es la forma completa de Gunay |
| 3 | Shal con una inactivación que lo deje disponible a −45 | — | **En contra, 🟢**: «with a prepulse of −45 mV, Kv4 is completely inactivated» (Ping 2011) | No | Sería un parche |
| 4 | Kv1 tipo D de mamífero (inactivación de segundos; Storm 1988) | — | Sin datos en la mosca ⚪ | Depende | ≥ 3 sin dato: no |
| — | NaP con inactivación lenta, calcio T o cac | Corrientes de ENTRADA: adelantan el primer disparo | — | — | Descartados para el retraso |

**Cuánto pueden hacer (cuenta gruesa ⚪; la decide el banco):**
- A −25 mV, la activación de los dos potasios es pequeña: n⁴ de Ks ≈ 0,015 y a⁴ de Kf ≈ 0,005.
- **Rango 2:** la parte lenta es 0,05 × 0,005 × 0,63 ≈ 1,6·10⁻⁴ de su g máxima. Solo pesa si la densidad de Shaker en la zona es grande. Lo es: la zona lleva Shaker = 1,11 × la de Para (V2-K), y la de Para está calibrada alta, así que puede llegar a algunos pA.
- **Rango 1:** con la densidad de Shab de la zona (N1, la que repolariza el disparo; previsiblemente decenas de nS), 0,015 × 0,7 × decenas de nS × 70 mV de empuje ≈ **decenas de pA**, que bajan con τ ≈ 1 s. **Es el único de los dos con tamaño para mover el umbral varios mV.**

**Lo que creo más probable (escrito antes de correr):** el primer disparo nace de un **cruce por el ruido sobre un umbral que BAJA despacio**, porque Shab (rango 1) se va inactivando, ayudado por la carga de las ramas (≈ 3 mV entre 50 y 150 ms).
- Predice que el primer disparo, sobre las semillas, se reparte entre ≈ 0,05 y 0,5 s y casi nunca a < 20 ms.
- Predice también que **ayuda a la pausa y a los tardíos**: Shab sigue cerrándose durante segundos, así que los tardíos se hacen MÁS probables con el tiempo y frenan la caída de la frecuencia que da la inactivación lenta del sodio.
- **Lo que lo tumbaría:** que con hK V½ −40 la célula siga disparando a < 20 ms en la mayoría de las semillas. Entonces el freno inicial no basta, y el problema es la subida rápida de ≈ 15 mV que llega a la zona (técnico e ingeniero).

**Propuesta para la regla v3 (matemático):** que compitan el rango 1 (margen {−56,3; −40}), el rango 2 (con o sin b2) y la A de dos escalas (§0), con 0 números nuevos por el retraso. La biología de Shab de mosca prefiere −40 o −56,3 según la preparación (fotorreceptor frente a canal en Sf9). Ninguna de las dos se elige mirando D7.

## 4. Módulo M2 para la regla v3 (lo pide el matemático; 23/11)

**M2a, «Kv-D»: la parte lenta del potasio A de mosca, como canal aparte.**
- **Forma:** g = g_D · a⁴ · b2 · (V − E_K).
  - a: la activación de la Kf de Gunay 2015 🟡 (a∞ V½ −17,55, k 7,27; τ_a = 1,94 + 2,66/(1 + e^((V − 8,12)/7,96)) ms). Es la misma que ya usan Shal y Shaker en el motor2.
  - **b2∞: V½ −44,2, k 1,5.** Sale del código de Megwa 2023, que dice ajustarlo a Gunay 🟡 débil: el artículo de Gunay dice «not shown».
- **τ_b2:** Gunay dice 135 ms 🟡, pero es un ajuste, no una medida directa. Por eso van dos valores: **{135 ms (Gunay); 400 ms ⚪}**. El segundo es el orden de la inactivación lenta de las corrientes A de mosca de τ largo (Ping 2011: las velocidades de inactivación de Kv4 abarcan tres órdenes de magnitud).
- **Densidad central:** el 5 % de la del potasio A de cada compartimento, que es la fracción de Gunay:
  - cuerpo: 0,05 × 0,0975 = **0,0049 nS/pF**;
  - zona de disparo: 0,05 × la de Shaker = **{ de: 'para', factor: 0,0555 }**;
  - ramas: 0.

  La malla ×0,5 / ×1 / ×2 se aplica a las dos. Para no contar dos veces, la parte rápida de Shal y Shaker se queda como está (es el 95 %, con la b de una sola componente ya en el motor2) ⚪.
- **Por qué:** es la única corriente A con datos de mosca que conserva algo de disponibilidad a −45 mV (b2∞ ≈ 0,63). Hay un aviso: con k 1,5, b2∞ pasa de 0,85 a 0,52 entre −46 y −44 mV, así que es muy sensible al voltaje de partida (D1).

**M2b: Shab con hK V½ −40 (Hardie 1991 🟡), la variante `shab_hK_vh40`.**
- Sin densidad nueva (la de Shab de la v2b) y τ de la tabla v2.
- Es mi candidato más probable (§3). Compite como opción, con o sin ella.

### 4.1 Densidad central de g_D (M2, Kv-D), fijada ANTES de la etapa 1 (2026-11-23 00:27; revisión 40)
- **Cuerpo: 0,0049 nS/pF** (= 0,05 × 0,0975 nS/pF). **Zona de disparo: 0,0555 × la densidad de Para** (= 0,05 × 1,11, como { de: 'para', factor: 0,0555 }). **Ramas: 0.**
- **Fuente:**
  - la fracción 0,05 es la de la Kf de Gunay 2015 🟡 (g = g_Kf·m⁴·(0,95·h1 + 0,05·h2); código de Megwa 2023, l. 196);
  - las densidades base son las de Shal (cuerpo) y Shaker (zona) de la tabla v2b del motor2 (Shal 0,0975 nS/pF, centro del margen 0,065–0,13 de Ryglewski y Duch / Peng y Wu; Shaker de la zona = 1,11 × Para, decisión V2-K).
- La malla ×0,5 / ×1 / ×2 se aplica sobre estos valores. No se cambian tras ver resultados.
