# Fig. 3C: ¿salto instantáneo al poner y quitar el escalón? (artefacto I·Ra)

*Lector de figuras, 22/11/2026 (03:24). 🟡 leído de figura. Regla leída antes de medir: `banco/examen/reglas/20261122-031818-director-saltos-Ra.md`. Código `bm3C_saltos.py`; números en `bm3C_saltos.json`. No he mirado resultados del banco.*

## Método
1. **Vértices del contorno, no la tinta.** En los tramos casi verticales, los dos bordes del contorno van paralelos, a 0,413 pt uno de otro (la pluma). La línea central, que son los puntos del registro dibujado, es el punto medio de los dos bordes. Así se leen coordenadas exactas (0,002 mV) y la pluma no estorba.
2. **Extrapolación.** Se ajusta la exponencial lejos del salto, fuera de la media pluma (≥ 35 ms), y se lleva a t = 0. Se usa τ = 66 ms fija y también τ libre.

**Límite de tiempo:** el registro está dibujado con un punto cada **2–6 ms** (mediana 5,7 ms) en los bordes del escalón. «≤ 3 ms» no se puede resolver: lo mínimo es UN paso entre puntos.

## Resultados (t = 0 en el centro del salto, como en `bm3C.json`)

| | Subida | Bajada |
|---|---|---|
| Línea central en UN paso | −48,95 → −32,78 mV (t −5,3 → +1,0 ms): **+16,2 mV** | −17,11 → −32,30 mV (t −9,2 → −3,1 ms): **−15,2 mV** |
| Paso siguiente | −32,45 → −29,47 (+3,0 mV en 4,6 ms) | −32,69 → −37,23 (−4,5 mV en 6,4 ms) |
| Respecto a la media de antes | −46,45 (100 ms antes) → −32,6: **+13,9 mV** | −23,45 (130–60 ms antes, antes del 8.º disparo) → ≈ −32,5: **≈ −9 mV** |
| Extrapolación con τ 66 ms | **+15,6 mV** (rms 0,19) | **−18,1 mV** (rms 1,66, ajuste pobre) |
| Extrapolación con τ libre | +13,4 mV (τ 41 ms) | no fiable (τ 18 ms; mandan la loma de +0,43 s y el ruido) |
| Lo que daría una sola exponencial de 66 ms en un paso de ≈ 6 ms | ≈ 2 mV | ≈ 2 mV |

**Error:**
- La lectura de cada vértice es de ± 0,3 mV.
- El tamaño del salto lo limitan el ruido del trazo (sd 1,2–1,7 mV) y la referencia elegida: **± 2–3 mV**.
- En la bajada se suma que el 8.º disparo (24 ms antes) deja el nivel previo alto (−17 mV).
- **Límite de detección:** la pluma NO limita. Limitan el paso entre puntos y el ruido: se vería un salto de ≥ ≈ 3 mV.

## Conclusión según la regla
- En la subida hay un cambio rápido de **+14 a +16 mV**, y en la bajada de **−9 a −18 mV**, los dos dentro de un paso de ≈ 6 ms.
- Son ≥ 1 mV, de signo opuesto y de tamaño parecido (dentro de ± 50 %). Con la regla escrita, esto **cumple el criterio de «artefacto I·Ra»** con un tamaño de ≈ 14–16 mV (≈ 15 mV).

## Aviso para el director: la figura no distingue el origen
- La lectura NO distingue un artefacto I·Ra de un **componente real rápido** de la membrana (τ ≲ 5 ms; por ejemplo, la parte cercana pequeña, de 13,5 pF, del modelo de dos compartimentos). A esta resolución los dos son un salto de un paso.
- **Métodos de Barth-Maron:**
  - pipetas de **6–10 MΩ**, Axopatch 200B en current clamp, filtro de 5–10 kHz;
  - con una resistencia de acceso típica (≈ 10–30 MΩ), I·Ra a 50 pA sería **≈ 0,5–1,5 mV**;
  - un salto de ≈ 14 mV pediría Ra ≈ 280 MΩ, muy raro con esas pipetas.
- Comprobación posible que no he hecho: los 4 trazos de Patchy de la misma figura (50–125 pA, mismo montaje). Si su salto inicial crece en proporción a la corriente con la misma R, eso apoyaría la idea del artefacto.
