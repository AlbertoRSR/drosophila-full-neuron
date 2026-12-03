# Banco, ronda 4: diagnósticos D-1 y D-2, Seki con −13,8 y D3 de B 0,125 (22/11/2026)

*No puntúan. Motor sha256 b3836a72… en todo lo de este informe (las corridas anteriores con d4cad0f5 y con la partida −63 están en `banco/registros/obsoletos/`, con los «cuánto falta» borrados). Reglas: `banco/examen/reglas/20261122-004810-…` y su corrección `20261122-005046-…` (PLAN §11.5). Caso principal: B fuera, E 0,5535, EK −97,9 (3C) / −84,9 (Seki), A 3,97 (1 y 8 al lado), C de uso y absoluta, 50 pA, ruido 5,54 pA / 40 ms.*

## 1. D3 de B 0,125 (PLAN §10.23)
Con el motor b3836a72: D1 −45,30 y ΔV 21,75 exactos a 40, 50 y 60 pA (sello 1924 / 1541 / 1285 MΩ; R pasiva 796 / 630 / 521). `banco/registros/d3_B0125_b3836a72.log`.

## 2. Margen del umbral base con Seki y corrección −13,8 (PLAN §11.6)
Partida −63,8 (corriente fija ≈ −1,3 pA); diana del umbral efectivo −40,0 … −32,1 (ΔI 8 pA, principal):
| C · escalón (R pasiva) | margen principal | secundario (−43,9 … −28,1) |
|---|---|---|
| uso · 40 | −43 … −41 | −46 … −38 |
| uso · 50 | −44 … −41 | −46 … −39 |
| uso · 60 | −44 … −41 | −46 … −39 |
| absoluta · 50 | −44 … −42 | −45 … −39 |
| absoluta · 60 | −44 … −41 | −45 … −39 |
| absoluta · 40 | (corriendo en el servidor: el PC se cayó a mitad) | |
Respecto a −13: el margen baja ≈ 1 mV, como predijo el investigador. `banco/registros/cal_seki138_*.log`.

## 3. D-1: umbral efectivo θ = base + F + C frente al voltaje (protocolo 3C, contrafactual sin disparos; SOLO descriptivo)
Igual en todo el margen salvo el desplazamiento de la base (ejemplo, C de uso, base −42, sin ruido; la C de uso recalculada coincide con la del motor con error < 1e−7 mV):
| instante | θ | F | C | zona (= soma) |
|---|---|---|---|---|
| antes (−1…0 s, sostenida en −45,3 por el sello) | −38,0 | 1,7 | 2,2 | −45,3 |
| 0,05 s | −28,8 | 10,9 | 2,4 | −25,9 |
| 0,17 s | −28,0 | 11,5 | 2,5 | −23,9 |
| 0,30 s | −27,8 | 11,5 | 2,7 | −23,6 |
| 1,43 s | −26,3 | 11,6 | 4,2 | −23,6 |
| meseta 0,3–5,5 s (media) | −24,3 | | | −23,6 |
- El sostenimiento en −45,3 sube θ solo ≈ 4 mV sobre la base (F 1,7 + C 2,2; C absoluta: 2,7).
- Al empezar el escalón la zona sube a ≈ −26 en pocos ms (la parte cercana, 13,5 pF, carga rápido) y F tarda en subir (entrada 7 ms): el voltaje cruza θ en los primeros milisegundos (el primer disparo de la corrida real sale en 0,00 s en todo el margen, con θ ≈ −37 y la zona ≈ −37 justo antes).
- En la meseta θ queda por debajo o a la altura de la zona (−24,3 frente a −23,6 con base −42; −22,5 con base −41 y C absoluta): sin ruido ya dispara de forma regular.
- A no cambia θ antes del primer disparo (1 / 3,97 / 8 nS dan la misma trayectoria contrafactual). Registros `banco/registros/diag_umbral_*.log`.

## 4. D-2: el modelo calibrado en el protocolo de Seki frente a sus trazos (partida −63,8; pulsos de 3 s)
Disparos por pulso: sin ruido [primeros instantes] · con ruido media de 5 semillas (en 0–0,4 s / en 1,5–3 s). Cada pulso desde la célula asentada (la serie 30→50→70 da lo mismo).
| caso | +30 pA (Seki: 2, a 0,064 y 0,154 s) | +50 pA (Seki: ráfaga de ≈ 10 en 0,03–0,32 s, silencio, 1 a 1,20 s) | +70 pA (Seki: ≈ 92, todo el escalón) |
|---|---|---|---|
| base −41 | 0 · 0 | 0 · 5,2 (1,6 / 1,2) | 19 · 22 (5 / 9) |
| base −42 | 0 · 0 | 1 [0,10] · 8,2 (2,2 / 2,2) | 24 · 27 (6 / 10) |
| base −43 | 0 · 0,6 | 4 [0,01 0,21 0,48] · 13 (3 / 4,6) | 30 · 34 (7 / 13) |
| base −44 | 0 · 1,4 | 10 [0,01 0,12 0,29] · 18 (4 / 7) | 37 · 41 (9 / 17) |
| base −42, A 1 | 0 · 0 | 1 · 17–18 (6 / 3–4) | 69–71 · 88–91 (25 / 25–27) |
| base −42, A 8 | 0 · 0 | 1 · 8 (2 / 2,6) | 16 · 18 (4 / 7) |
(Los números son los de C absoluta; C de uso da casi lo mismo.)
- Meseta 0,45–2,9 s sin corregir: +30 pA −32,3 (Seki −26,2); +50 pA −20,4 sin ruido (Seki −16,9): el modelo se despolariza 3,5–6 mV menos que la célula de Seki con la misma corriente (su R de entrada, 0,74 GΩ, es mayor que la R pasiva del modelo, 600 MΩ ⚪).
- **Patrón, con la regla escrita (§11.5):** a +30 pA el modelo no hace los 2 disparos tempranos de Seki. A +50 pA no hace la ráfaga inicial de ≈ 10: con ruido reparte 5–18 disparos por todo el pulso, con 1–7 en 1,5–3 s en la mayoría de semillas → según la regla, **«sostenido» → el fallo está en el generador de disparos (F/C)**, no solo en el estado de partida. Sin ruido, con base −41/−42, el modelo da 0–1 disparo (se parece más a «ráfaga y silencio», pero sin ráfaga). A +70 pA los dos disparan todo el escalón, el modelo 3–5 veces menos (salvo A 1 nS: ≈ 90).
- SIN corrección (partida −50): el modelo dispara sostenido ya a +30 pA (con ruido 3–17) y a +50 pA 20–39.
Registros `banco/registros/diag_seki_*.log`.

## 5. Ronda 5: patrón de Seki con las 4 admisibles de H8 (regla `banco/examen/reglas/20261122-014048-director-D2-admisibles.md`; COMPROBACIÓN)
Motor b3836a72; misma célula de la 3C, EK −84,9, partida −63,8; pulsos sueltos de 3 s; sin ruido (determinista) y con ruido 5,54 pA / 40 ms (30 semillas; medianas). Regla a +50 pA: reproduce si mediana ≥ 5 disparos en 0–0,35 s Y ≤ 3 en 0,35–3 s. Seki: +30 → 2 tempranos; +50 → ≈ 10 en 0–0,35 s + 1 tarde; +70 → 92.
| Combinación · A | +50 sin ruido (0–0,35 / 0,35–3) | +50 con ruido (medianas) | veredicto con ruido | +30 con ruido (total) | +70 con ruido (total) |
|---|---|---|---|---|---|
| V11 k_a 4,3 / −38 · A 1 / 3,97 / 8 | 0/0 · 0/0 · 0/0 | 3/8 · 1/5 · 1/4 | sostenido y sin ráfaga (las tres) | 0 | 81 · 26 · 16 |
| V11 k_a 5,5 / −40 · A 1 / 3,97 / 8 | 1/0 · 1/0 · 1/0 | 5/11 · 2/6 · 1/5 | sostenido (A 1); sostenido y sin ráfaga | 0 | 94 · 28 · 17 |
| V11 k_a 8,9 / −44 · A 1 / 3,97 / 8 | 3/0 · 2/0 · 1/0 | 10/19 · 3/9 · 2/7 | sostenido (A 1); sostenido y sin ráfaga | 1 | 118 · 34 · 20 |
| V13 / −41 · A 1 / 3,97 / 8 | 0/0 · 0/0 · 0/0 | 4/8 · 2/5 · 1/4 | sostenido y sin ráfaga (las tres) | 0 | 85 · 26 · 16,5 |
**Ninguna combinación reproduce el patrón de Seki a +50 pA.** Sin ruido no hay ráfaga (0–3 disparos y nada más); con ruido los disparos siguen después de 0,35 s (4–19). A +30 pA ninguna da los 2 disparos tempranos; a +70 pA solo A 1 nS se acerca a los 92 de Seki (81–118). Registros: `banco/registros/h8/D2adm_*.log`.

## 6. Ronda 5, regla v2 del patrón de Seki (`banco/examen/reglas/20261122-014301-director-D2-admisibles-v2.md`; sustituye al §5)
*Aviso: el §5 (regla v1, corriente nominal) se terminó y se comunicó antes de recibir la v2.*
- **Corrientes de igual voltaje** (sin disparos, sin ruido, misma célula, partida −63,8; `banco/seki_igualV.js`): meseta −40,0 → **40,32 pA** (Seki «+30»); meseta −30,7 → **55,48 pA** (Seki «+50»); «+70» = 70,64 pA (extrapolada ⚪, Seki no tiene meseta). Iguales en las 5 variantes (F y C no cambian el voltaje sin disparos).
- **Caso que decide (sin ruido, A 3,97, 55,48 pA)**, disparos en 0–0,35 s / 0,35–3 s:
| Variante | 0–0,35 / 0,35–3 | Veredicto |
|---|---|---|
| V11 k_a 4,3 / −38 | 1 / 2 | sin ráfaga |
| V11 k_a 5,5 / −40 | 2 / 2 | sin ráfaga |
| V11 k_a 8,9 / −44 | 3 / 2 | sin ráfaga |
| V13 / −41 | 2 / 0 | sin ráfaga |
| V1 (sin H8) / −43, referencia | 3 / 8 | sostenido y sin ráfaga |
- **Ninguna reproduce el patrón de Seki** (≥ 5 en 0–0,35 s y ≤ 3 después). Según la interpretación escrita en la regla (punto 5): **cae lo que queda de H8 como explicación, o falta algo intrínseco** en el generador.
- Información: con ruido (30 semillas), todas sostenidas (7–14 disparos tras 0,35 s con A 3,97). Con A 1 aparece algo de ráfaga (V11 k_a 8,9 sin ruido: 8 / 4; V1: 9 / 14), pero siempre sigue disparando después. +30 a igual voltaje: 0 sin ruido (Seki 2 tempranos); +70: 13–30 con A 3,97/8 y 55–121 con A 1 (Seki 92). A la corriente nominal: igual conclusión.
Registros: `banco/registros/d2v2/`.
