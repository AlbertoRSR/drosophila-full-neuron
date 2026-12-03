# V9 · Prueba sin simular en los .abf de Salman: ¿A (sodio que se inactiva con el uso) o B (SK / bomba)?

*Investigador, 27/11/2026, PLAN-2 P2-70; pregunta del biólogo en `informes/biologia-v9.md` §3. Todo 🟢 medido por nosotros en los .abf de OSF; lo que es interpretación va ⚪.*

**Código y datos:**
- `figuras/v9_abf.py` → `banco/v9_abf.json`, con cada disparo de cada barrido;
- comprobación del valle frente a la trayectoria pasiva: `banco/v9_abf_valle_pasivo.json`.

**Siglas:**
- umbral = voltaje donde la subida pasa de 5 V/s (y de 10 V/s), retrocediendo desde la dV/dt máxima;
- altura = pico − umbral;
- valle = mínimo del voltaje entre un disparo y el siguiente;
- poso = voltaje medio de 800–1000 ms del barrido (235–435 ms después de quitar el escalón) − base;
- SK = potasio activado por calcio.

## 0. Veredicto

| Predicción del biólogo | A (Na por el uso) | B (SK / bomba) | Lo medido | ¿Quién gana? |
|---|---|---|---|---|
| Umbral a lo largo del tren | sube | casi igual | **sube**: +3,7 (N5), +11,1 (N8), +12,0 mV (2024-N2) del 1.º al último; en el 89–100 % de los trenes | **A** |
| Altura | baja | igual o sube | **baja**: −14,1, −9,4 y −19,7 mV del 1.º al último; en el 100 % de los trenes | **A** |
| Valle | constante | cada vez más hondo | **sube** (menos hondo): +4,1, +1,3 y +5,9 mV del 1.º al último | **contra B**; A predecía constante |
| Poso tras el escalón | ninguno | negativo, ∝ disparos | **ninguno**: −0,004 ± 0,09 mV/disparo (N5); +0,26 ± 0,17 (N8); +0,09 ± 0,24 (2024-N2). Con igual corriente, los barridos con disparos acaban MÁS altos, no más bajos | **contra B** |

- **Veredicto:** «no ha salido con B». En estas Full no se ve el valle cada vez más hondo ni el poso que tendrían que dejar SK o la bomba en 0,5 s.
- **A encaja** con el umbral que sube y los disparos que encogen, que son sus dos señales.
- **Un matiz importante para montar V9-A** (§3):
  - el umbral sube a la vez que el valle, con una distancia umbral − valle casi constante (≈ 29 mV en N5);
  - el pico se queda casi fijo (+22…+28 mV).
- O sea, lo que se ve es que todo el tren se va desplazando hacia arriba y los disparos se encogen desde abajo.
- Con A eso se explica (menos sodio → disparos más pequeños → menos potasio de repolarización → valle menos hondo ⚪), pero no la prueba sola.

## 1. Material

- **Células:**
  - N5 y N8 (de la hoja de Salman);
  - 2024-N2 (de fuera de la hoja), como tercera, porque llega a 13 disparos.
- **Archivos:** todos sus archivos «STEPS Stims» de 10 barridos: escalón de 500 ms, 5 kHz, filtro de 1 kHz.
- **Detector:** el de P2-11, con la salvaguarda de 5 ms al inicio del escalón.
- **Trenes con ≥ 3 disparos:** N5 37 (de +150 a +700 pA); N8 4 (+600/+700); 2024-N2 9 (+400…+1050).
- **Límites:**
  - con el filtro de 1 kHz, el pico y la altura son cotas inferiores, y el umbral sale algo alto;
  - N8 solo tiene 4 trenes;
  - en N5, los disparos 9–14 vienen de pocos trenes (n = 3–12).

## 2. Tablas por célula: media por posición del disparo en el tren (trenes con ≥ 3 disparos)

**N5** (37 trenes; tiempo medio del 1.º al 6.º disparo: 69, 137, 221, 268, 271 y 307 ms desde el inicio del escalón):

| Disparo | n | Umbral 5 V/s (mV) | Umbral 10 V/s (mV) | Altura (mV) | Pico (mV) | Valle tras él (mV) | Umbral − valle anterior (mV) |
|---|---|---|---|---|---|---|---|
| 1 | 37 | −14,6 | −13,6 | 42,3 | +27,7 | −41,7 | — |
| 2 | 37 | −11,8 | −10,0 | 35,0 | +23,2 | −39,0 | 29,9 |
| 3 | 37 | −9,4 | −7,4 | 32,1 | +22,6 | −38,1 | 29,6 |
| 4 | 32 | −8,6 | −5,3 | 29,3 | +20,8 | −36,5 | 28,7 |
| 5 | 23 | −5,9 | −3,3 | 28,9 | +22,9 | −34,9 | 29,1 |
| 6 | 20 | −4,5 | −2,4 | 27,8 | +23,3 | −33,7 | 29,4 |
| 8 | 14 | −3,6 | −1,1 | 28,0 | +24,4 | −32,6 | 28,5 |
| 10 | 9 | −7,5 | +2,3 | 23,7 | +16,2 | −27,7 | 23,2 |
| 12 | 4 | +2,6 | +5,6 | 26,3 | +28,9 | −23,4 | 26,2 |
| 14 | 3 | +4,5 | +8,0 | 26,0 | +30,5 | −21,6 | 26,7 |

Pendiente por tren (media ± EE): umbral +0,91 ± 0,25 mV/disparo (89 % de los trenes, positiva); altura −2,52 ± 0,24 (100 %, negativa); valle +0,94 ± 0,09 (100 %, positiva).

**N8** (4 trenes, a +600/+700 pA):

| Disparo | Umbral 5 V/s | Umbral 10 V/s | Altura | Pico | Valle | Umbral − valle anterior |
|---|---|---|---|---|---|---|
| 1 | −0,9 | +0,5 | 23,5 | +22,6 | −5,7 | — |
| 2 | +6,5 | +10,0 | 17,5 | +24,0 | −4,6 | 12,2 |
| 3 | +9,5 | +15,1 | 14,8 | +24,3 | −4,6 | 14,1 |
| 4 | +10,0 | — | 15,1 | +25,2 | −3,6 | 13,3 |

**2024-N2** (9 trenes, +400…+1050 pA):

| Disparo | Umbral 5 V/s | Altura | Pico | Valle | Umbral − valle anterior |
|---|---|---|---|---|---|
| 1 | −4,0 | 32,9 | +29,0 | −18,6 | — |
| 2 | +1,9 | 24,3 | +26,3 | −15,4 | 20,5 |
| 3 | +4,9 | 18,9 | +23,7 | −13,8 | 20,3 |
| 4 | +9,1 | 15,3 | +24,4 | −9,7 | 19,6 |
| 5 | +10,8 | 12,9 | +23,7 | −8,1 | 19,5 |
| 6 | +13,3 | 12,7 | +26,0 | −4,3 | 18,1 |
| 9 | +15,4 | 10,3 | +25,7 | −3,1 | 19,1 |

**Poso** (regresión poso = a + b·ΔI + c·n, solo escalones positivos):

| Célula | Barridos | c (mV por disparo) ± EE | Mismo ΔI, sin frente a con disparos |
|---|---|---|---|
| N5 | 68 | −0,004 ± 0,090 | +100 pA: +0,41 frente a −0,26; +200: −1,1 frente a −1,3 (n pequeño, base inestable) |
| N8 | 119 | +0,26 ± 0,17 | +350: +0,37 frente a −0,01 |
| 2024-N2 | 28 | +0,09 ± 0,24 | +300: +0,56 frente a +2,21 |

- Ninguna célula da poso negativo proporcional a los disparos. La cota en N5 es |c| < 0,18 mV/disparo (95 %).
- Con el mismo ΔI, los barridos que disparan acaban el escalón 1–4 mV MÁS ALTOS que los que no: N5 a +200 pA, ΔV final 23,0 frente a 18,8 mV.

## 3. Lo que complica la lectura (⚪, para el biólogo)

1. **El valle sube, pero menos que la trayectoria pasiva extrapolada en línea recta.**
   - Si se escala un escalón sin disparos de la misma célula al ΔI del tren, el valle queda por debajo de esa trayectoria, y cada vez más: N5 −16 mV (1.º) → −32 mV (9.º); 2024-N2 −7 → −22 mV.
   - **No lo tomo como prueba de B**, porque las Full de Salman rectifican hacia fuera: en N5, la R de los escalones sin disparos baja de ≈ 129 MΩ (+20…+60 pA) a 94 MΩ (+200 pA). Con eso, la recta sobrestima el voltaje a +300/+350 pA, y más cuanto más tiempo pasa (componente lenta de 40–75 ms).
   - Es la firma de un potasio que depende del VOLTAJE y del tiempo (tipo M o Shab, la D del biólogo o el Kdr). No es de uno que dependa de los DISPAROS, porque con el mismo ΔI los barridos que disparan acaban más altos y no hay poso.
2. **Umbral − valle constante.** El umbral sube al mismo paso que el valle (≈ 29 mV de diferencia en N5, ≈ 20 en 2024-N2), mientras el pico se queda en +22…+28 mV.
   - Una pérdida de sodio que se acumula «pura» subiría el umbral sobre un valle fijo.
   - Aquí suben los dos. A lo explica si los disparos más pequeños reclutan menos potasio de repolarización, pero no lo demuestra frente a «la célula se va despolarizando y el umbral la sigue».
   - Para V9-A, la exigencia útil es la **altura**, que baja 10–20 mV en el tren con el pico casi fijo. No lo es tanto el umbral absoluto.
3. **Tiempos:** a ≈ 15–20 Hz (N5), el encogimiento se acumula en 4–6 disparos (≈ 0,3 s). Encaja con la recuperación del sodio de ≈ 0,23 s, que con esos intervalos (50–90 ms) apenas se recupera entre disparos.

## 4. Conclusión para V9

- **Montar V9 con A como mecanismo principal:**
  - exigencias de forma medibles en la 3C y en Salman: la altura baja 10–20 mV del 1.º al 5.º–9.º disparo; el pico casi fijo; sin poso;
  - el valle no se hace más hondo en valor absoluto.
- **B (SK) y la bomba:** «no ha salido con B» en la escala de 0,5 s. Pueden seguir explicando el poso de segundos tras el olor (S2A), que estos escalones no miden.
- **Lo que queda por explicar** es una rectificación de salida dependiente del voltaje, que ya se ve en la R de los escalones. Va con la vía de los potasios (D/Kdr/Shab); no es parte de V9.
