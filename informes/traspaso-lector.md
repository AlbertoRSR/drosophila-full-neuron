# Traspaso del lector de figuras (22/11/2026, ronda 3)

*Autor: lector. Todo es 🟡 (leído de figura). El traspaso anterior (21/11, 23:35) está en `traspaso-lector.md.bak-*`.*

## Hecho en la ronda 3

1. **Fig. 3C de Barth-Maron cerrada:** `figuras/bm3C.json` y `bm3C.md`, más las imágenes de comprobación `bm3C_comprobacion.png` (marcas encima del vector original) y `bm3C_octavo_zoom.png`.
   - Escalón de **6,00 s**.
   - Disparos a 0,169 · 0,594 · 0,870 · 1,004 · 2,081 · 2,885 · 4,222 · 5,981 s.
   - D1 −45,3; D3 −23,6; D6 sd 1,71; D13 sd 1,24; D11 −17,6; D15 −44,9/−46,1/−45,9.
   - Código: `bm3C_leer.py` → `bm3C_analisis.py` → `bm3C_limpio.py`.
2. **Segundo método** (JPEG del editor; `bm3C_jpeg_leer.py`, `bm3C_jpeg.json`): confirma la lectura.
   - Escalón 6,002 s; disparos a ≤ 2 ms de los del vector; D1 y D3 a ≤ 0,1 mV.
   - Comprobación con la Fig. 3B: olor de 1,977 s.
   - Límite: los dos salen del mismo dibujo del artículo.
3. **8.º evento (5,98 s) = DISPARO:** misma forma y altura que los otros; pico 24 ms antes del salto de bajada; signo contrario al de un artefacto; Patchy, con el mismo montaje, no tiene pico al final. Argumento en `bm3C.md` §3.
4. **Encargos extra del director:**
   - Seki 2D1, ruido de la meseta: `figuras/seki2D_ruido.*`, `seki2D_leer.py`. El PDF es vectorial, con columnas de 2,87 ms. La línea base antes del escalón NO se puede medir.
   - Deriva de la 3C y Seki con pluma y sin deriva: `deriva_extra.*`; en `bm3C.md` §5 y `seki2D_ruido.md` §4.
   - sd de la 3C por tramos: `tramos_3C.*`; en `bm3C.md` §6.
5. **Seki Fig. 2 paneles 4** (frecuencia frente a potencial, ■/□, SE, n): `figuras/seki2_panel4.*`.
6. **Saltos I·Ra de la 3C** (regla del director, `figuras/bm3C_saltos.*`): ≈ +15/−15 mV en un paso de 2–6 ms; la figura no distingue Ra de un componente rápido real. Pendiente posible: los saltos de Patchy en la misma figura.
7. **Patchy** (`figuras/patchy3C_saltos.*`) y **deriva de Seki** (`figuras/seki2D_deriva.*`), con reglas previas en `banco/examen/reglas/`. Schenk 2022 Fig. 1E–F: no vale como diana (escalones cortos).
8. **SELLADO**, solo en `banco/examen/` y sin cifras aquí:
   - R1 (Fig. 3B en reposo): `R1_leer.py`, `R1.json`, `R1.md`;
   - X2 (Salman 3A): `X2_leer.py`, `X2.json`, `X2.md`;
   - X5 (S2A, LN2F_b): `X5_leer.py`, `X5.json`, `X5.md`.

## Notas de método (para quien siga)
- **Barth-Maron (PDF, pág. 5):** los trazos son contornos RELLENOS. La pluma es de 0,413 pt (en la 3C: 57 ms × 0,72 mV; en la 3B: 7,5 ms × 0,35 mV). Para no agotar la memoria, rasterizar con `clip` (rasterizar la 3B entera a 100 px/pt no cabe).
- **Seki (PDF, pág. 5):** los trazos son POLILÍNEAS diezmadas por columnas. Hay que leer los dos extremos de cada segmento, porque la polilínea tiene saltos.
- **Salman Fig. 3A:** solo hay un JPEG de 733 px (PMC y bioRxiv no se dejan bajar). En `full_membrana/descargas/salman2/osf/` hay datos en bruto (`all_cc_pre_drugs.pzf`, `cc_analysis.xlsx`) sin usar: pueden servir al banco o al investigador.
- **ffmpeg dentro de Python:** usar siempre `-nostdin` y `stdin=DEVNULL`, porque si no se queda colgado esperando la entrada.

## Pendiente
- Cotas de la línea real bajo la tinta (erosión con la elipse) para D4, D11 y el ruido sin el filtro de la pluma.
- Fig. S6E–F (respuestas transitorias de la Full).
- Seki: buscar otras figuras con reposo de NP2426_class1.
