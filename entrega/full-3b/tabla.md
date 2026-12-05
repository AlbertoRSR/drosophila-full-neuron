# Tabla del torneo (misión 3 bis, Fase 3)

*Generada por `hacer_tabla.py` desde `banco/registros/m3b/eleccion_anexo_M3B37_202612042205.json` (semillas 121–140, servercasa, examen-3b r13) y los recuentos de M3B-37/38. Σz² = suma de errores al cuadrado en unidades del error del dato; k = números libres usados por `elegir.js` en el AIC (criterio que penaliza los libres).*

**Resultado oficial: ningún candidato cumple MISION §2.6 (≤ 8 números libres). No hay ganador** (M3B-38). Lo de abajo es el anexo informativo de `elegir.js`, con los tres como «calibración, no validación».

| Modelo | Familia | Números libres (oficial) | Puerta B · S · A · R · N | Σz² B | Σz² S | Σz² A | Σz² R | Σz² N | Σz² ajuste | k | AIC |
|---|---|---|---|---|---|---|---|---|---|---|---|
| full-A2 | A (canales; fuera de concurso) | ≈ 10–11 (6 ajustados + 4–5 sin dato; medido en full-A, no en A2) | ✘ · ✔ · ✘ · ✘ · ✔ | 26,9 | 3,5 | 467,7 | 498,9 | 12,9 | 38,3 | 11 | 60,3 |
| full-B-sinJ4 | B (reducido) | 10 (6 si VT sale del rango de Wang) | ✘ · ✔ · ✘ · ✘ · ✔ | 57,9 | 1,0 | 9,1 | 39,6 | 9,1 | 6,7 | 10 | 26,7 |
| full-C | C (C1 v2) | 13 | ✘ · ✔ · ✘ · ✘ · ✔ | 96,0 | 0,2 | 372,8 | 355,8 | 13,5 | 35,8 | 13 | 61,8 |
| full-v3 | control | — (control) | ✘ · ✔ · ✘ · ✘ · ✔ | 163,0 | 4,3 | 50,4 | 81,5 | 14,0 | 16,3 | — | — |
| ln-generica | control | 0 (control) | ✘ · ✔ · ✘ · ✘ · ✔ | 75,5 | 6,3 | 168,8 | 72,0 | 11,0 | 91,0 | 0 | 91,0 |

✔ pasa · ✘ falla. S está fuera de la puerta por M3B-13 (identidad de las células de Salman sin verificar).

**Pares** (primer bloque, en el orden B → A → R → S → N, cuyo IC del 95 % excluye el 0): full-B-sinJ4 gana a todos (a full-A2 en A; a full-C, full-v3 y ln-generica en B). Lectura del revisor: eso no lo hace buen modelo; ninguno reproduce la Full (`informes/3b/revision-f3.md`).
