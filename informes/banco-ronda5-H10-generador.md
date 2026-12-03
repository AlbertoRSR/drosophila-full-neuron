# Banco, ronda 5: H10 (red espontánea por el árbol) y diagnóstico del generador (22/11/2026)

*Motor sha256 2a173a72… (OK REVISOR MONTAJE). Con H10 apagada repite bit a bit lo de b3836a72 (comprobado en el banco: D3 de B 0,125, semillas idénticas en las dos lecturas) → lo calibrado con b3836a72 sigue valiendo. Reglas: `banco/examen/reglas/20261122-015323-director-H10-evaluacion.md`, `…-020629-director-H10-evaluacion-v2.md`, `…-020629-director-diag-generador.md`.*

## 1. H10: calibración de la escala con D6 (solo D6 y ⟨g⟩; `banco/calib_h10.js`)
Sin disparos, SIG 0 (H10 sustituye al OU), lectura vectorial, 4 semillas; media 'dentro'; cinética de la regla v2 (`motor/h10_grupos.js`, copiado tal cual en `banco/h10_grupos.js` con el CSV, para el PC de Alberto). 12 combinaciones (ECl −74/−121 × g_GABA/g_ACh 1/2 × tasa LN 1,8/4,6/7,4) × 40/50/60 pA = 36 calibraciones, todas con sd 1,70–1,72.
| | escala (nS por sinapsis) | ⟨g⟩ red (nS) | conductancia total de la célula (1/R de cuerda) | ⟨g⟩ / total |
|---|---|---|---|---|
| rango en las 36 | 0,0068 – 0,026 | 5,5 – 12,8 | 1,32 (40 pA) · 1,65 (50) · 1,98 (60) | 2,8 – 9,7 |
(ORN aporta la mayor parte de ⟨g⟩: p. ej. ECl −74, peso 1, LN 4,6, 60 pA: ORN 10,0 de 12,3 nS.) Autocorrelación de la meseta con la escala calibrada: 0,92–0,94 · 0,76–0,81 · 0,56–0,66 · 0,26–0,39 (real 0,93 · 0,77 · 0,57 · 0,23). Tabla completa: `banco/resultados/calib_h10_*.json`, `banco/registros/h10/`.

**Regla v2, punto 2: ⟨g⟩ supera la conductancia total de la célula en LAS 36 → todas CAEN (0 de 36).** H10, tal como está (red espontánea con las tasas medidas y la escala que da la sd de D6), necesitaría una conductancia media de la red de 3 a 10 veces la conductancia total medida de la célula. No se ha corrido la tabla de disparos (D9, D11, pausa, D16): ninguna combinación puede pasar ya. R1 sigue cerrada.

## 2. Diagnóstico del generador (no decide; Seki a igual voltaje 55,48 pA → −30,7 mV, sin ruido, A 3,97)
Disparos en 0–0,35 s / 0,35–3 s al apagar UNA pieza (sin cambiar ningún valor):
| Variante | todo | sin bajón | sin F | sin C | sin A | sin refractario (2 ms → 0,05) |
|---|---|---|---|---|---|---|
| V1 (sin H8), −43 | 3 / 8 | 3 / 10 | 5 / 26 | 3 / 18 | 70 / 39 | 3 / 8 |
| V11 k_a 4,3, −38 | 1 / 2 | 1 / 2 | 3 / 13 | 2 / 8 | **25 / 2** | 1 / 2 |
| V11 k_a 5,5, −40 | 2 / 2 | 2 / 3 | 4 / 17 | 2 / 11 | 39 / 7 | 2 / 2 |
| V11 k_a 8,9, −44 | 3 / 2 | 3 / 2 | 6 / 26 | 3 / 15 | 64 / 28 | 3 / 2 |
| V13, −41 | 2 / 0 | 2 / 0 | 4 / 19 | 2 / 8 | **34 / 0** | 2 / 0 |
(Seki a +50: ≈ 10 en 0–0,35 s y 1 después.)
- **La pieza que frena la ráfaga inicial es A** (potasio activado por calcio): sin A aparece ráfaga en todas (25–70 disparos en 0,35 s; Seki ≈ 10), y en V11 k_a 4,3 y V13 la ráfaga va seguida de silencio (patrón de Seki, pero con 2,5–3,5 veces más disparos). Con A presente, la ráfaga no llega a formarse: el primer o segundo disparo ya la corta.
- F y C son las que dan el silencio después: sin F o sin C el modelo pasa a disparar sostenido.
- El bajón y el refractario de 2 ms casi no cambian nada.
- Lectura para orientar (no decide): A actúa demasiado pronto o demasiado fuerte tras cada disparo frente a la célula de Seki; el dato a buscar es la cinética de A (subida del calcio y activación) en LN de mosca.
Registros: `banco/registros/diaggen/`.
