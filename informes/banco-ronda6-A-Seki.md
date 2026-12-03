# Banco, ronda 6: calibración de A con Seki 2010 Fig. 2 (D4, NP2426_class1) (22/11/2026)

*Motor sha256 2a173a72… (en cada registro). Reglas: director 20261122-021236 (v1), -021401 (v2), v3, v4, v5; detalles del banco -021452 y -021635. Sin ruido. Figura: `figuras/seki2_panel4.json` (lector, 02:14), copiada tal cual en `banco/seki2_panel4.json` para el PC de Alberto.*

## 1. Corrientes y medidas previas
- Rin del modelo en el protocolo de Seki (±10 pA, sin disparos): 596,8 MΩ (información desde la v3/v4).
- Corrientes de igual voltaje BASE sin disparos (lectura a, decide en la v4): −50…−15 mV sin corregir → 0 · 8,4 · 16,9 · 25,4 · 33,9 · 42,3 · 50,5 · 58,5 pA (`banco/resultados/seki_fig2_corrientes.json`).
- Lectura b (media del trazo de 3 s con disparos): corriente buscada para cada A.

## 2. Frecuencia inicial (200 ms tras el 1.er disparo; 0 si no dispara) — real D4: 0 · 0 · 0 · 1,05 · 4,85 · 10,5 · 20,0 · 31,9 Hz
Error E = media de errores relativos al cuadrado; tolerancia T = 0,122 (SE + 0,05 Hz de lectura); margen = E ≤ E_mejor + T. Malla 0,25–20 nS, ampliada a 0,1 y 50 nS donde el mejor caía en un borde (V11 k_a 4,3 y V13, lectura media).
| Variante | Margen lectura (a) base | Margen lectura (b) media del trazo | Regla v5 |
|---|---|---|---|
| V1 (sin H8), −43 | 1 – 8 (mejor 1) | 12 (mejor 12) | **A depende de cómo se lea el eje** |
| V11 k_a 4,3, −38 | 0,25 – 50 (mejor 0,5) | 12 – 20 (mejor 20) | unión 0,25 – 50 |
| V11 k_a 5,5, −40 | 0,5 – 20 (mejor 1) | 12 – 20 (mejor 12) | unión 0,5 – 20 |
| V11 k_a 8,9, −44 | 1 – 8 (mejor 1) | 12 – 20 (mejor 12) | **A depende de cómo se lea el eje** |
| V13, −41 | 0,5 – 50 (mejor 0,5) | 6 – 20 (mejor 20) | unión 0,5 – 50 |
Detalle por A y punto: `node banco/leer_A_seki.js`; `banco/resultados/calA_seki_*.json`; registros `banco/registros/aseki/`.

## 3. Lo que dice
- **A no queda cerrada.** En 2 de 5 variantes los dos márgenes no se solapan («A depende de cómo se lea el eje»); en las otras 3 la unión cubre casi toda la malla (de 0,25–0,5 a 20–50 nS): formalmente se solapan, pero A no queda acotada en la práctica.
- **Por qué discrimina tan poco (sobre todo la lectura base):** con la base, el modelo NO dispara en −35, −30 ni −25 (sin corregir) en ninguna variante ni con ninguna A, mientras la real ya da 1, 4,9 y 10,5 Hz; solo dispara en −20 y −15. El error lo dominan esos puntos, que no dependen de A. El modelo calibrado tiene el umbral para disparo sostenido en el pulso más alto que la media de NP2426_class1 (por voltaje de base). Además, 200 ms dan saltos de 5 Hz (1 disparo = 5 Hz).
- **Punto 3 de la v5:** la diferencia media del trazo − meseta del modelo pasa mucho de 1 mV en −20 y −15 (de −1,8 a −17,8 mV según A, porque cada disparo deja el bajón y la huella): la «media del trazo» del modelo pesa distinto que en la real, y por eso la lectura b empuja a corrientes mucho mayores y a A altas.
- Por la regla v5, **no sigo con la cadena** (umbral → H8 → 3C) y no he corrido la comprobación tardía.
