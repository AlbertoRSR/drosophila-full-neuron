# Seki 2010, Fig. 2D1 (NP2426_class1, neurona #1): ruido en la meseta

*Lector de figuras, 22/11/2026. 🟡 leído de figura. Código `seki2D_leer.py`; números en `seki2D_ruido.json`. NO es sellado. Medido sin mirar la regla del PLAN §10.15.*

## 1. Fuente y método

- **Fuente:** PDF del artículo (`pdf/Seki_2010.pdf`, pág. 5). La Fig. 2D1 es **VECTORIAL**: cada trazo es una polilínea (líneas de 0,421 pt), no una imagen. No hace falta el PNG.
- **Cómo está dibujada:** el programa de los autores la diezmó por columnas. Hay ≈ 1040 columnas de **2,87 ms** y en cada una de 2 a 4 vértices (primero, mínimo, máximo, último). La altura viene redondeada a 0,06 pt = **0,158 mV**. Por eso se lee por columnas: borde superior (máximo), borde inferior (mínimo) y mitad. Se leen las coordenadas, no la tinta: **no hay pluma que quitar**.
- **Escala de voltaje:** 5 marcas por subeje (40 … −40 mV), 2,548 mV/pt; residuo < 0,025 pt (0,06 mV).
- **Escala de tiempo:** línea «3s» de 58,51 pt (19,50 pt/s). El trazo dura 3,017 s (escalón de 3 s, según el protocolo).
- **Error de lectura:** la cuantización (0,158 mV) añade ≈ 0,05 mV de sd, despreciable. Dentro de cada columna de 2,87 ms la señal ya se mueve 0,46–0,53 mV (espesor medio de columna). Ese ruido rapidísimo NO entra en la sd de la mitad.
- **Voltajes SIN corregir** (como en la figura).

## 2. Resultados

| | +30 pA | +50 pA |
|---|---|---|
| Disparos (borde superior ≥ 0 mV) | 2, a 0,064 y 0,154 s | ráfaga de 0,03 a 0,32 s + uno aislado a 1,20 s |
| **Meseta larga** (desde 0,3 s tras el último disparo temprano hasta 2,9 s; sin ± 150 ms de disparos) | 0,45–2,9 s: media **−26,2 mV**, **sd 0,90 mV** (0,71 sin la tendencia; baja −0,77 mV/s) | 0,62–2,9 s (sin 1,05–1,35): media **−16,9 mV**, **sd 1,61 mV** (1,40 sin la tendencia; baja −1,21 mV/s) |
| **Segunda mitad** (1,5–2,9 s, continua, sin disparos) | media −26,6; **sd 0,61 mV**; autocorrelación 0,51 · 0,02 · −0,09 · −0,14 a 19 · 38 · 57 · 95 ms | media −17,4; **sd 1,10 mV**; autocorrelación 0,58 · 0,12 · −0,20 · −0,39 |
| Autocorrelación en la meseta larga | 0,73 · 0,46 · 0,38 · 0,27 (la tendencia lenta la sube) | tramo con hueco: no se calcula |
| **Con la pluma de la Fig. 3C** (elipse 28,7 ms × 0,36 mV; para comparar con D6/D13 de Barth-Maron) | larga: sd 0,78, autocorr. 0,91 · 0,74 · 0,56 · 0,37; 2.ª mitad: sd 0,45, autocorr. 0,76 · 0,36 · 0,01 · −0,08 | 2.ª mitad: sd 0,84, autocorr. 0,76 · 0,30 · −0,18 · −0,57 |

**(a) Línea base antes del escalón: NO se puede medir en la Fig. 2D1.** Los tres trazos empiezan en el inicio del escalón y el dibujo se corta en −40 mV (el borde del eje), así que el reposo (≈ −50 mV sin corregir) no aparece. D2 es una gráfica de frecuencia (sin meseta). D3 es la ráfaga de +50 pA ampliada (0–0,7 s), con disparos casi todo el tramo.

**+70 pA:** dispara durante todo el escalón; no hay meseta sin disparos.

## 3. Lectura (lo que dice la figura, sin interpretar el modelo)

- En la misma neurona, la sd de la meseta crece al subir la corriente: +30 → +50 pA da 0,90 → 1,61 mV (meseta larga) o 0,61 → 1,10 mV (2.ª mitad). Es ×1,8 en las dos ventanas, y la meseta está 9–10 mV más arriba.
- El ruido de Seki es más rápido que el de la Fig. 3C de Barth-Maron: en la 2.ª mitad, la autocorrelación cae a ≈ 0 a los 38–57 ms.
- Parte de la sd de la meseta larga es deriva lenta (la meseta baja 0,8–1,2 mV/s). Por eso conviene usar la sd sin tendencia o la de la 2.ª mitad.
- Es UNA neurona y UN trazo por corriente: no hay barras de error entre células.

## 4. Meseta LARGA con la pluma de la 3C y sin deriva (PLAN §10.17; `deriva_extra.py` → `deriva_extra.json`)

Se «dibuja» la mitad de la columna con la pluma de la 3C (elipse 28,7 ms × 0,36 mV) y luego se quita el ajuste recto. Se excluyen 30 ms en cada borde y ± 180 ms alrededor de cada disparo.

| | +30 pA (0,45–2,9 s) | +50 pA (0,62–2,9 s, sin 1,02–1,38) |
|---|---|---|
| Deriva | −0,78 mV/s | −1,17 mV/s |
| sd sin pluma, sin deriva | 0,72 | 1,37 |
| sd con pluma 3C (con deriva) | 0,78 | 1,35 |
| **sd con pluma 3C, sin deriva** | **0,56 mV** | **1,09 mV** |

Cociente +50/+30 con pluma y sin deriva: 1,9. Para comparar: la meseta de la Fig. 3C no deriva (−0,05 ± 0,15 mV/s; `bm3C.md` §5).
