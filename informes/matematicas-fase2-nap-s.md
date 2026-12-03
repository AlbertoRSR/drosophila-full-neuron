# ¿Cambia algo si el sodio persistente (NaP) también está bajo la s lenta? (cuenta rápida)

*Matemático, 22/11/2026. Encargo del director (PLAN §13.23; lecturas/fase2-nap-lenta.md).*

**Cómo está hecho:** solo cuentas con las curvas de la tabla, sin simular. No se ha mirado la 3C ni el examen. No elijo valores ni parches.

**Siglas y símbolos:**
- NaP = sodio persistente;
- s = inactivación lenta de Para (dos componentes, 81/19 %);
- τ_L = τ de entrada de la componente lenta; τ1 = 230·τ_L/5100;
- P = fracción persistente del modelo (`tabla.P_modelo`).

## 1. La cuenta que manda

Las dos formas de la corriente de Para son:
- **forma actual:** I = g·m³·[P + (1−P)·h·s];
- **forma H13 (préstamo ⚪):** I = g·m³·s·[P + (1−P)·h].

La parte transitoria es idéntica en las dos. Como g_Na se recalibra con el umbral de Seki, lo que importa es el cociente **persistente / transitorio disponible**:
- forma actual: P / [(1−P)·h·**s**];
- forma H13: P / [(1−P)·h], que no depende de s.

**Pasar a H13 multiplica el peso efectivo del NaP por el valor de s en ese momento.** Con la forma actual, cuando s es pequeña, el NaP pesa 1/s veces más que en la medida.

**Segunda corrección, de signo contrario.** El P del modelo se sacó simulando el protocolo de la medida: final de un escalón de 16 ms (Wang) o 50 ms (Lin) desde −120 o −90 mV. Con H13, la s también cae durante ese escalón, así que el mismo dato pide un P del modelo mayor, ≈ P_actual / s(t_medida):

| τ_L (s) | s a los 16 ms | s a los 50 ms |
|---|---|---|
| 1,5 | 0,83 | 0,57 |
| 3,58 | 0,92 | 0,78 |
| 10 | 0,97 | 0,91 |

Lo tendría que recalcular el técnico con `nap_ventana`; es una aproximación mía 🟡.

**Factor neto ≈ s(momento) / s(t_medida).**

## 2. s en el primer disparo de Seki (protocolo X1, desde −63,8 mV)

s del reposo, s0 = s∞(−63,7) 🟢:

| Serie | s0 |
|---|---|
| Wang | 0,97 |
| TEH1 | 0,67 |
| DUM | 0,35 |

Entre pulsos (11 s) la s se recupera casi entera: queda ≤ 6 % del bajón de la componente lenta.

Durante el pulso del umbral, la s cae hacia s∞ del voltaje previo al disparo (−50…−45 mV) según la latencia L del primer disparo. Con τ_L 3,58 s 🟢:

| Serie | L = 10 ms | 50 ms | 200 ms | 1 s |
|---|---|---|---|---|
| Wang | 0,95–0,96 | 0,87–0,92 | 0,71–0,83 | 0,59–0,76 |
| TEH1 | 0,64 | 0,53–0,55 | 0,30–0,34 | 0,14–0,20 |
| DUM | 0,34 | 0,30–0,31 | 0,20–0,22 | 0,12–0,16 |

Con τ_L 1,5 s la s cae algo más deprisa, y con 10 s algo más despacio.

**P efectivo en el umbral de Seki, factor neto sobre el actual (con 'lin', medida a 50 ms, τ_L 3,58 s):**

| Serie | Factor neto | Efecto |
|---|---|---|
| Wang | ≈ 0,9–1,2 | **no cambia nada apreciable** |
| TEH1 | ≈ 0,2–0,8 | baja |
| DUM | ≈ 0,15–0,45 | baja |

**La anchura de 2,12 ms** se mide en ese mismo primer disparo, así que vale el mismo factor. En un disparo de ~2 ms la s no se mueve, porque τ1 ≥ 68 ms.

## 3. 3C: reposo sostenido a −45,3 mV y escalón a −23,6 mV

| Serie | s∞(−45,3) | Factor neto en D1 (÷ 0,78) | s∞(−23,6) |
|---|---|---|---|
| Wang | 0,54 | **0,69** | 0,023 |
| TEH1 | 0,048 | **0,06** | 0,001 |
| DUM | 0,087 | **0,11** | 0,012 |

- **A −45,3 mV** (D1 y pasivo estacionario), el NaP efectivo baja a 0,69 con Wang y a 0,06–0,11 con TEH1 y DUM. El motivo del «imposible» del §13.16 (el NaP sostiene solo −45,3 y la fuga sale negativa) **se debilita mucho con TEH1 y DUM, y poco con Wang**.
- **En el escalón a −23,6 mV**, el NaP se apaga con τ1 y τ_L (0,07–0,45 s y 1,5–10 s) hasta el 0,1–2 % de su valor medido. La meseta de la 3C quedaría sostenida por la parte transitoria y no por P. Esto cambia la dinámica de la COMPROBACIÓN (D7, tardíos), no la calibración.

## 4. Respuesta corta

1. **Con la serie Wang, poner el NaP bajo la s no cambia la calibración con Seki:** factor ≈ 1 en el umbral y en la anchura, y 0,69 en el pasivo de la 3C. Es de esperar que 'lin' siga sin ser calibrable con Wang (predicción 🟡, sin simular).
2. **Con TEH1 y DUM sí cambia mucho:**
   - en el umbral de Seki, el NaP efectivo baja a 0,15–0,8 del actual, según la latencia;
   - a −45,3 mV baja a 0,06–0,11.
   - Es donde las centrales podrían pasar a ser calibrables. Solo lo dice la calibración del banco, y antes habría que recalcular el P del modelo con la forma H13.
3. **Contabilidad (regla, no elección):**
   - la forma H13 es una elección estructural ⚪, prestada de mamífero, porque en mosca no está medido;
   - la v2 era la única revisión estructural permitida (§13.19), y elegirla ahora, viendo §13.23, suma ln 2 y se declara;
   - no está entre los 5 parches permitidos.
   - Si se adopta, su apoyo independiente es lecturas/fase2-nap-lenta.md (mamífero; las LN GEFS+ con mesetas de segundos van en contra de que se apague del todo).
