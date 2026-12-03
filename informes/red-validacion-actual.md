# Lista A4 — lo que la red ya valida y cuánto da hoy (ingeniero, tanda 1, 26/11/2026)

*MISION §1.1 A4: «el resto de la red no empeora». Esta lista dice QUÉ se compara, CON QUÉ dato y CUÁNTO da hoy la red. Fuentes: la batería de la red real `al_noche/replicas.js` (solo leída; registros `al_noche/ret_1_fijo.log` 19/11, `full_base.log` 20/11, `RESULTADO-T1-T3.txt`, `final_RT.log` y `diag_poblacion.log` 17/11) y la copia de la red en el equipo (`banco/registros/m2/referencia-red.md`; `ingenieria/t1_red.js`). Siglas: ORN = receptores olfativos; PN = neuronas de proyección; PN uni = PN de un solo glomérulo con entrada de receptores; LN = interneuronas locales; Full = lLN2F_a/b; X4 = prueba en red (2 s reposo + 1 s olor, todos los glomérulos a su espontánea + 62 Hz).*

## 1. Regla A4 (cómo se decide «igual o mejor»)

- Para cada medida: error de hoy = |modelo − medido|. **Empeora** si el error nuevo supera al de hoy en más que el ruido de semilla (columna «ruido» de `RESULTADO-T1-T3.txt`, o la dispersión de 2 semillas en la copia).
- Si el medido es un rango, «dentro del rango» cuenta como error 0.
- Las medidas 1–6 se miran en CADA corrida de la copia (salen gratis de X4). Las 7–10 (batería completa) se corren solo sobre el cambio final que se proponga (tanda 3 / `propuesta-red.md`).

## 2. Las medidas

| # | Medida | Medido (origen) | Hoy en la red | ¿Dentro? |
|---|---|---|---|---|
| 1 | ORN, reposo (Hz por neurona) | nativa ponderada 10,5–12,6 (investigador, `banco/orn_espontanea_nativa.json`); el «≈ 8» de Wilson 2013 es la media sin ponderar de 22 basicónicas; por tipo 1–61 | 11,80 | sí. (La marca «por construcción» con ESP_FAC se retiró con P2-42.) |
| 2 | PN uni, reposo, media | «typically 1–5» 🟢 Kazama y Wilson 2009; ≈ 3,4 🟡 Gouwens y Wilson 2009 Fig. 7B (n = 27) | batería 3,15 (n = 230); copia 2,5–2,9 (n = 271, otra definición ⚪) | sí |
| 3 | PN uni casi mudas (≤ 0,67 Hz) | «la mitad» 🟡 Gouwens 2009 Fig. 7B | batería 170/230 (74 %); copia 210/271 (77 %) | algo más mudas que lo medido |
| 4 | PN uni por encima de 19 Hz | 0 de 27 (máximo ≈ 19) 🟡 Gouwens 2009 | batería 8 (máx. 86 Hz); copia 7–10 | ya falla un poco (3 %) |
| 5 | LN, reposo, media | 4,6 ± 2,8 🟢 Nagel 2015 | batería 6,63 (con Full); copia LN sin Full 5,7–6,1 | sí |
| 6 | Con olor X4: PN, LN sin Full, ORN (Hz, 0–1 s) | — (no hay dato; se exige no cambiar fuera del ruido) | PN 21,3–21,4 · LN 20,9–21,6 · ORN 73,9; pico 50 ms PN 26–27, LN 50–52 | referencia |
| 7 | Correlación entre PN en reposo (recuentos de 50 ms) | solo dentro del mismo glomérulo; entre glomérulos distintos ≈ 0 🟢 Kazama y Wilson 2009 | mismo 0,51 · distintos 0,24 (`diag_poblacion.log`, 17/11: **hay que remedirla**) | distintos: falla |
| 8 | Freno lateral (Olsen y Wilson 2008 Fig. 3c), EPSC de VM7 en % del inicial | olor 27 · 32 · 33 · 37 %; después ≈ 47 % (0,3 s) · 67 % (0,6 s) · 72–77 % (0,9–1,3 s) 🟡; PN VM7 −6…−8 mV 🟡 | olor 56 · 56 · 60 · 61 %; después 88 · 96 · 91 · 106 %; PN VM7 −3,5…−4,3 mV (`ret_1_fijo.log`) | frena la mitad de lo medido y se recupera demasiado rápido |
| 9 | Olor privado (Olsen, Bhandawat y Wilson 2010 Fig. 1): PN = Rmax·ORN^1,5/(ORN^1,5+σ^1,5) 🟢 | ley medida con el ORN real: VM7d +5/+10/+20/+40/+80/+160 → 32,5 / 64,4 / 109 / 139 / 154 / 160 · DL5 +10/+40/+160 → 74 / 144 / 164 · DM4 +10/+40/+160 → 58 / 136 / 165 · DM1 +10/+40/+160 → 13,5 / 65,5 / 126 | VM7d 32 / 53 / 82 / 106 / 103 / 104 · DL5 48 / 68 / 77 · DM4 37 / 136 / 137 · DM1 93 / 133 / 129 (`ret_1_fijo.log`) | satura bajo (≈ 105–140 frente a 160); DM1 demasiado sensible |
| 10 | Olor privado + público (Olsen 2010 Fig. 2–3) | VM7d priv +20 con púb +10/+30/+70 → 80 / 38 / 14 · priv +40 → 119 / 74 / 34 · DL5 priv +20 púb +30/+70 → 78 / 42 🟢 (ley ajustada) | 72 / 58 / 52 · 101 / 94 / 78 · 37 / 27 (`diag_poblacion.log`, 17/11: **hay que remedirla**) | el público frena poco |

**Ruido de semilla** (`RESULTADO-T1-T3.txt`, dos semillas): PN uni ± 0,3 Hz; LN ± 0,1; freno ± 2–8 puntos; ley privada ± 0,4–6 Hz. En la copia, 2 semillas: PN uni media ± 0,3; PN > 19 Hz ± 2; LN sin Full ± 0,6.

## 3. Lo que ya se sabe que la Full mueve en A4 (tanda 1, `informes/tanda1-red.md`)

- Callar las 8 Full de la copia: PN uni media 2,7 → 5,9 Hz; PN > 19 Hz 8 → 30; LN sin Full 6,1 → 8,9 Hz. **Empeora 2, 4 y 5.** La Full encendida de hoy hace de freno de fondo del lóbulo.

## 4. Lo que falta

- **Hecho (técnico, commit 52cf433):** `banco/m2/a4_bateria.js`, copia de `al_noche/replicas.js` con el motor y los datos de la copia y el gancho de candidato de `integrar.js` (CANDIDATO, FULL_TIPOS, SEMILLA). Con FASES=RAP da las mismas 99 líneas que `ret_1_fijo.log`. Uso: `banco/turno.sh banco/m2/a4_bateria.js FASES=RTAPL SUF=<nombre> [CANDIDATO=…]`; ≈ 6 min en el PC con RAP. Las medidas 7–10 se corren con él sobre el cambio final (tanda 3).
- La definición de «PN uni» de la copia (`t1_red.js`: PN con entrada de ORN y tipo no «M_») no es la de la batería (n = 271 frente a 230); vale para comparar corridas de la copia entre sí, no con la batería.
