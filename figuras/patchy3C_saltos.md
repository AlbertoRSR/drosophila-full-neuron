# Saltos de Patchy en la Fig. 3C de Barth-Maron (misma figura que la Full)

*Lector de figuras, 22/11/2026. 🟡 leído de figura. Código `patchy3C_saltos.py`; números en `patchy3C_saltos.json`.*
*Regla que vale: `banco/examen/reglas/*-director-saltos-Patchy.md` (revisión 27). Mi regla `20261122-032658-lector-saltos-patchy.md` queda solo como información.*

## Datos
Según el pie, los 4 trazos son la MISMA célula Patchy, con pulsos de 3 s de 50, 75, 100 y 125 pA. Método igual que `bm3C_saltos.py`: línea central desde los dos bordes del contorno y puntos dibujados cada ≈ 6 ms.

| I (pA) | Base | Meseta | ΔV total | ΔV/I (GΩ) |
|---|---|---|---|---|
| 50 | −55,7 | −41,9 | 13,9 | 0,28 |
| 75 | −56,5 | −27,7 | 28,8 | 0,38 |
| 100 | −55,2 | −14,7 | 40,5 | 0,41 |
| 125 | −55,3 | −1,8 | 53,5 | 0,43 |

## Saltos en UN paso de puntos (≈ 6 ms)
- **50 pA, subida:** −56,6 → −42,7 mV en 6,4 ms: **+13,9 mV = el ΔV entero**.
- **50 pA, bajada:** −42,7 → −56,9 en 6,3 ms: **−14,2 mV = el ΔV entero**.
- **125 pA, bajada:** −0,6 → −55,3 en 6,3 ms: **−54,7 mV = el ΔV entero**; a 50 pA serían −21,9.
- En los demás bordes el emparejamiento automático de los bordes falló (el contorno tiene curvas). A la vista, los 8 bordes son verticales igual.
- La extrapolación con τ 66 ms no sirve en Patchy: su respuesta no tiene fase lenta. Aun así da S/ΔV de 0,4–0,85.

## Decisión según la regla del director
- Salto instantáneo de Patchy escalado a 50 pA: **≈ 14–22 mV** (14 a 50 pA, medido; 22 desde 125 pA). Cae en «≈ 10–20 mV» → **vuelve la sospecha de artefacto y se para**.

## Avisos que pesan (información para el director)
1. **En Patchy el «salto» es TODA la respuesta.** La célula llega a su meseta en un solo paso de ≈ 6 ms: no queda fase lenta con la que comparar. La medida de la regla no puede separar Ra de una membrana rápida en esta célula. O Patchy tiene τ ≲ 3–6 ms, o el dibujo no resuelve su carga.
2. **ΔV/I de Patchy NO es constante:** sube de 0,28 a 0,43 GΩ entre 50 y 125 pA (+55 %). Una caída en la pipeta (I·Ra) es óhmica, así que la mayor parte del ΔV de Patchy no puede ser Ra. Si Ra fuera ≈ 280 MΩ (lo que pediría el salto de la Full), explicaría el 100 % del ΔV de Patchy a 50 pA, y su membrana no aportaría nada: no es razonable.
3. **Fracción rápida:** en la Full, salto/ΔV ≈ 0,72 (15,6/21,7). En Patchy es ≈ 1 en un paso. Las dos son células distintas en el mismo montaje.
4. Por métodos (pipetas de 6–10 MΩ), I·Ra a 50 pA debería ser ≈ 0,5–1,5 mV.
