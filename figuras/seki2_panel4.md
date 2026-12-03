# Seki 2010, Fig. 2, paneles 4: frecuencia de disparo frente al potencial de membrana

*Lector de figuras, 22/11/2026 (02:14). 🟡 leído de figura. NO es sellado. Código `seki2_panel4_leer.py`; números en `seki2_panel4.json`. No he mirado ninguna corrida del banco.*

## Qué hay en la figura (importante)
- **El eje x NO es la corriente: es el POTENCIAL DE MEMBRANA** («membrane potential (mV)», de −50 a −15 mV; sin corregir). Los puntos están exactamente en −50, −45 … −15 mV (lectura ± 0,03 mV).
- **La figura no da qué corriente produjo cada punto.** Tampoco da el voltaje real de cada escalón: solo esos potenciales nominales.
- Hay dos series:
  - **■** = frecuencia en los primeros 200 ms tras el 1.er disparo;
  - **□** = frecuencia en 200 ms pasados 2 s de estímulo.
- **Barras = ERROR DE LA MEDIA (SE)**, según el pie: «Data, means ± SE». El SE dado es media barra.
- **n (neuronas), según el pie:**

| Panel | Clase | n |
|---|---|---|
| A4 | Krasavietz_class1 | 5 |
| B4 | Krasavietz_class2 | 5 |
| C4 | NP1227_class1 | 8 |
| D4 | NP2426_class1 | 6 |

## Método, escala y error
- La figura es VECTORIAL (pág. 5 del PDF). Marcas, líneas que unen los puntos y barras de error son coordenadas exactas, cuantizadas a 0,001 pt.
- **Escala de D4:** 12,37 pt por 5 mV y 8,97 pt por 10 Hz. Residuo de las marcas < 0,01 mV y < 0,03 Hz.
- **Error de lectura:** < 0,05 Hz en medias y SE. Una marca (2,4 pt) mide ≈ 3,1 Hz: si la barra es más corta que la marca, el SE sigue dibujado como dos remates juntos y sale bien.
- Cuando ■ y □ coinciden (sobre todo en 0 Hz), la barra no se puede atribuir a una sola serie: se da la misma para las dos.

## D4 — NP2426_class1 (n = 6)

| V (mV) | ■ primeros 200 ms (Hz ± SE) | □ 200 ms pasados 2 s (Hz ± SE) |
|---|---|---|
| −50 | 0,0 ± 0 | 0,0 ± 0 |
| −45 | 0,0 ± 0 | 0,0 ± 0 |
| −40 | 0,0 ± 0 | 0,0 ± 0 |
| −35 | 1,05 ± 0,78 | 0,0 ± 0 |
| −30 | 4,85 ± 1,83 | 0,0 ± 0 |
| −25 | 10,48 ± 3,07 | 0,14 ± 0,06 |
| −20 | 19,98 ± 5,17 | 2,49 ± 1,90 |
| −15 | 31,89 ± 5,89 | 7,49 ± 3,14 |

## Las otras clases (aparte)

**A4 — Krasavietz_class1 (n = 5)**
- ■: 0,96 ± 0,63 · 3,43 ± 1,52 · 6,97 ± 2,40 · 13,54 ± 3,67 · 24,16 ± 3,35 · 34,52 ± 3,10 · 43,82 ± 3,10 · 49,88 ± 2,97
- □: 0,02 ± 0 · 0,69 ± 0,70 · 1,90 ± 0,95 · 4,94 ± 2,21 · 8,94 ± 3,16 · 16,77 ± 3,86 · 23,20 ± 2,97 · 26,66 ± 2,78

**B4 — Krasavietz_class2 (n = 5)**
- ■: 0,11 ± 0,06 · 0,57 ± 0,52 · 1,09 ± 0,98 · 4,08 ± 2,86 · 7,99 ± 3,77 · 13,32 ± 4,04 · 21,33 ± 4,36 · 29,98 ± 4,49
- □: 0,11 · 0,57 · 1,03 ± 0,98 · 1,03 ± 0,98 · 1,87 ± 1,76 · 3,75 ± 2,93 · 7,80 ± 3,19 · 12,28 ± 3,25 (a −50 y −45 se solapa con ■)

**C4 — NP1227_class1 (n = 8)**
- ■: 0,82 · 8,23 ± 3,45 · 23,62 ± 5,94 · 32,38 ± 7,09 · 41,97 ± 5,30 · 53,72 ± 3,58 · 61,39 ± 3,45 · 67,46 ± 3,26
- □: 0 · 0 · 0 · 0,52 ± 0,32 · 4,27 ± 1,34 · 9,29 ± 2,17 · 14,75 ± 3,07 · 18,31 ± 2,88

(Los potenciales van de −50 a −15 mV cada 5 mV, en ese orden.)

## Lectura
- NP2426_class1 no dispara hasta −35 mV (sin corregir).
- La adaptación es fuerte: a −15 mV pasa de 32 Hz en los primeros 200 ms a 7,5 Hz pasados 2 s.
