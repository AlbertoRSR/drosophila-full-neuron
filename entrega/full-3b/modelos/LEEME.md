# Modelos de la entrega (misión 3 bis)

**No hay ganador** (M3B-38, `informes/3b/resultado-f3.md`): ninguno cumple MISION §2.6. Se entregan los tres candidatos que corrieron el torneo, copiados tal cual de `modelos/` (commit de esta copia en `git log -- entrega/full-3b/modelos`):

| Carpeta | Familia | Números libres | Nota |
|---|---|---|---|
| `full-A2/` | A (canales) | ≈ 10–11 (6 ajustados + 4–5 que dependen de valores sin dato; medido en full-A, no en A2) | fuera de concurso (M3B-35) |
| `full-B-sinJ4/` | B (reducido de dos compartimentos) | 10 con VT en el rango de Wang; 6 si sale | el más cercano en el anexo informativo; falla la puerta en B, A y R |
| `full-C/` | C (C1 v2) | 13 | no reposa (salta entre −55 y −25 mV) |

Cada carpeta lleva `modelo.js`, `parametros.json`, `registro.json` y `LEEME.md` (sentido físico de cada término). Solo usan `fs` y `crypto` de Node.

**Funcionan solos:** `node probar.js` (copiado fuera del equipo, 04/12/2026 23:2x):
```
full-A2: V en reposo -58.9 mV, disparos 0–2 s 0, con +20 pA 1 s 2, V final -40.4 mV
full-B-sinJ4: V en reposo -45.3 mV, disparos 0–2 s 0, con +20 pA 1 s 32, V final -22.7 mV
full-C: V en reposo -57.2 mV, disparos 0–2 s 0, con +20 pA 1 s 3, V final -25.3 mV
```
(sin ruido ni sostén; es una prueba de que arrancan, no del examen).
