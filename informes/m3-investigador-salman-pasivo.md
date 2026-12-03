# M3 · Fase 0 · Salman en bruto, lo pasivo de las 7 Full: objetivo medible de F1 (investigador, 28/11/2026)

*Sin simular. Todo 🟢: medido por mí en los .abf públicos de Salman 2026 (OSF, componentes «Figure 3a» y «Figure 4d», ya descargados en `descargas/salman-abf*/extraido/`). Código: `figuras/m3_salman_pasivo.py` (usa `figuras/salman_abf_leer.py` de la misión 2); tablas: `figuras/m3_salman_pasivo_tabla.py`. Datos: `banco/salman_pasivo.json` (cada escalón, cada ajuste, cada célula y la traza media a 1 kHz para dibujos). Ejecutado con `systemd-run … MemoryMax=600M Nice=19 timeout`.*

**Siglas.** Full = lLN2F_b. ΔI = corriente del escalón sobre la de mantenimiento. R = resistencia de entrada. τ = constante de tiempo. 1 exp / 2 exp = ajuste de una o de dos exponenciales. ΔAIC = cuánto mejora el criterio de Akaike con 2 exp (> 10 = claramente mejor). DE = desviación típica. LJP = potencial de unión (−13 mV ⚪). E_x = voltaje hacia el que empuja la conductancia que cambia la R. C = capacidad total.

## 0. Lo esencial

1. **Dos tiempos, en las 7 células y en la subida y la bajada por igual.** Con la traza media de cada célula, dos exponenciales ajustan muchísimo mejor que una (ΔAIC 730–4 225; en el 75–100 % de los escalones sueltos, ΔAIC > 10). Las dos amplitudes tienen el mismo signo.
2. **Fase rápida: mediana 1,8 ms (1,0–2,9 ms en 5 células; 7,7 y 13,5 en n10 y N9), con el 70 ± 9 % de la respuesta. Fase lenta: mediana 43 ms (20–112).** La lenta coincide con los ≈ 41 ms del juez. **La rápida es más rápida que los «≈ 4 ms»** que se citaban: aquel número era la media de ajustes escalón a escalón con una rejilla gruesa (misión 2). Con la traza media y un ajuste no lineal sale ≈ 1–3 ms. Ojo ⚪: el filtro de 1 kHz deja una huella de ≈ 0,3 ms, así que en N5 y N7 la rápida real puede estar algo por debajo de 1 ms.
3. **La bajada (fin del escalón) repite la subida** en 5 de 7 células (N4, N5, N6, N7, N8: misma τ rápida ± 0,7 ms y τ lenta ± 15 ms). Es lineal: **la R con escalones positivos pequeños (+20…+100 pA) es la misma que con los negativos** (cociente 1,00 ± 0,08). Lo pasivo es pasivo: entre −150 y +100 pA no hay rectificación apreciable.
4. **R de entrada: 67 ± 33 MΩ (mediana 46; 34–116).** Reposo sin corregir −52,0 ± 4,7 mV (−65,0 con la LJP ⚪). Todos los archivos llevan **−60 pA de mantenimiento** en la cabecera (N4 tiene algunos de −50). Que llegaran a la célula sigue sin comprobarse (`lecturas/salman-7full.md` §2). Si llegaban, el reposo sin corriente sería −54,7…−67,8 mV corregido.
5. **Prueba de membrana uniforme (para F1).** En una membrana uniforme, la τ lenta es τm = Rm·Cm, y R ≥ τm / C. Con la C del árbol (383–498 pF ⚪ de origen 🟢, anatomía), **N7 y n10 son incompatibles con una membrana uniforme** (R medida = 0,3–0,5 de la mínima), **N9 probablemente también** (0,1–0,8, según se use la subida o la bajada), N4 y N5 están en el borde (0,7–1,2) y N6 y N8 son compatibles (1,0–2,3). **No es «todas»:** el objetivo de F1 tiene que reproducir la mediana y también este reparto.
6. **¿Hacia dónde invierte la conductancia que baja la R?** Solo una célula lo dice con claridad. En N4, la R y la base cambian juntas a lo largo del registro (r 0,72, n 27): la recta da **E_x = −70,6 ± 3,4 mV sin corregir (≈ −84 corregido)**. Es una conductancia **de membrana hacia el potasio**, no de pipeta (una fuga de pipeta daría E_x ≈ 0 mV; z ≈ 20). En las otras 6 la R cambia sin que cambie la base (r −0,09…0,28), y eso no informa. Entre células tampoco (r −0,26). **Apoya S11 («membrana», no «pipeta») con una célula 🟢.**

## 1. Método (lo que cambia frente a la misión 2)

- **Escalones:** ΔI de −150 a −20 pA (y +20…+100 pA como prueba de linealidad). Se excluye el barrido entero si tiene **algún** disparo. Solo los archivos «STEPS Stims» de 10 barridos; escalón de 500 ms; muestreo de 5 kHz y filtro de 1 kHz.
- **Ventanas:** subida de 0,4 a 450 ms tras el inicio (sensibilidad: 0,4–200 ms, la de P2-4); bajada de 0,4 a 400 ms tras el final.
- **Ajuste:** rejilla sobre la señal diezmada a 1 kHz y después mínimos cuadrados no lineales (scipy `least_squares`) sobre la señal completa. Se ajustan 1 y 2 exponenciales; ΔAIC y prueba F.
- **Traza media por célula:** media de ΔV/ΔI (en MΩ) de todos los escalones negativos válidos. El error es por **bootstrap de los escalones** (B = 20, semilla 20261128): mediana [p10–p90]. Cuando el ajuste de 2 exp se degenera en algún remuestreo, la DE del bootstrap se dispara: en esos casos manda el intervalo p10–p90.
- **E_x:** V_base = E_x + R·(g₀(E₀ − E_x) + I_mant). Se ajusta una recta de V_base frente a R escalón a escalón; E_x es la ordenada en R = 0. Supone que lo que cambia la R entre escalones es una sola conductancia con E_x fijo ⚪.
- **Escalón a escalón** (tabla C): cada escalón suelto es muy ruidoso (ruido sináptico y deriva). Se da mediana [p10–p90], no la media.

## 2. Tabla por célula (la que pide el director)

**Tabla 1 · traza media de cada célula.** Valor del ajuste de la traza media; entre corchetes, p10–p90 del bootstrap.

| Célula | n escalones | R (MΩ) | τ 1 exp (ms) | R² 1 / 2 exp | τ rápida (ms) | τ lenta (ms) | % rápida | ΔAIC 1−2 | Bajada: τ rápida / lenta (ms), % rápida |
|---|---|---|---|---|---|---|---|---|---|
| N4 | 27 | 44,5 [42,3–47,6] | 11,4 [9,3–14,1] | 0,916 / 0,987 | 1,43 [1,29–1,72] | 20,3 [19,4–27,1] | 70 [67–76] | 4 225 | 1,29 / 18,6, 67 |
| N5 | 20 | 116,3 [111,8–121,5] | 57,4 [44,0–73,8] | 0,970 / 0,982 | 1,00 [0,82–1,25] | 60,9 [46,6–79,4] | 52 [48–54] | 1 064 | 0,87 / 59,5, 46 |
| N6 | 17 | 106,9 [104,2–110,0] | 10,3 [9,1–11,3] | 0,936 / 0,981 | 2,92 [2,64–3,42] | 23,0 [17,7–29,2] | 69 [63–76] | 2 712 | 3,58 / 28,7, 74 |
| N7 | 16 | 46,3 [41,2–52,4] | 47,6 [32,6–65,0] | 0,914 / 0,969 | 1,34 [1,14–1,47] | 59,1 [41,7–76,3] | 68 [61–77] | 2 293 | 1,49 / 45,2, 66 |
| N8 | 34 | 76,5 [73,1–80,8] | 11,2 [4,3–23,1] | 0,765 / 0,869 | 1,83 [1,43–3,14] | 29,0 [15,4–343] | 78 [68–84] | 1 319 | 1,48 / 23,4, 72 |
| N9 | 12 | 34,2 [31,7–38,1] | 28,7 [18,4–58,8] | 0,942 / 0,982 | 13,5 [0,9–19,2] | 112 [20–4 470] | 75 [39–69] | 2 598 | 1,07 / 22,1, 47 |
| n10 | 4 | 44,9 [43,4–47,3] | 13,0 [10,5–17,4] | 0,933 / 0,952 | 7,74 [5,47–8,91] | 43,4 [28,2–51,0] | 81 [54–90] | 730 | 10,9 / 116, 87 |
| **Media ± DE (7)** | | **67,1 ± 33,2** | **25,7 ± 19,6** | | **4,2 ± 4,7** | **49,7 ± 32,1** | **70 ± 9** | | **3,0 ± 3,6 / 44,8 ± 34,6, 66 ± 15** |
| **Mediana** | | 46,3 | 13,0 | | 1,83 | 43,4 | 70 | | 1,48 / 28,7, 67 |

Notas:
- **N9:** su subida es ambigua (el bootstrap salta entre una solución de 1 ms y otra de 13 ms). Su bajada es limpia (1,07 / 22 ms) y es la que recomiendo usar.
- **n10:** solo tiene 4 escalones. Los mismos 4 dan en la bajada una τ lenta de 116 ms. Es la célula menos fiable.
- **Con la ventana de 200 ms de P2-4** la traza media da lo mismo en N4, N5, N6, N7 y N8 (τ rápida ± 0,2 ms y τ lenta ± 10 ms); en N9 da 1,54 / 27,7 ms y en n10, 9,4 / 426 ms (`traza_media_subida_200ms`).

**Tabla 2 · reposo, mantenimiento, linealidad e inversión.**

| Célula | V base (mV), media ± DE | V base −13 (LJP ⚪) | I mant. (pA) | Reposo a 0 pA si llegaban los −60 (corregido) | R neg. escalón a escalón (MΩ) | R pos. +20…+100 (MΩ) | E_x (mV) ± ET, r, n |
|---|---|---|---|---|---|---|---|
| N4 | −52,9 ± 5,0 | −65,9 | −60 y −50 | −63,2 | 44,5 ± 9,1 | 41,9 ± 8,6 | **−70,6 ± 3,4, r 0,72, n 27** |
| N5 | −48,7 ± 2,2 | −61,7 | −60 | −54,7 | 116,3 ± 23,1 | 127,0 ± 19,6 | −51,2 ± 2,6, r 0,22, n 20 (no informa) |
| N6 | −61,2 ± 2,4 | −74,2 | −60 | −67,8 | 106,9 ± 11,2 | 116,7 ± 15,1 | (r −0,05: no informa) |
| N7 | −46,6 ± 5,1 | −59,6 | −60 | −56,8 | 46,3 ± 14,8 | 43,5 ± 9,2 | (r 0,05: no informa) |
| N8 | −49,6 ± 2,1 | −62,6 | −60 | −58,0 | 76,5 ± 17,7 | 73,2 ± 14,2 | (r −0,09: no informa) |
| N9 | −52,7 ± 2,4 | −65,7 | −60 | −63,6 | 34,2 ± 8,0 | 31,2 ± 3,0 | (r 0,28: no informa) |
| n10 | −52,5 ± 0,6 | −65,5 | −60 | −62,8 | 44,9 ± 5,0 | 47,7 ± 6,6 | −56,9 ± 1,7, r 0,89, n 4 (R de 40 a 51: débil) |
| **Media ± DE** | **−52,0 ± 4,7** | **−65,0** | | | **67 ± 33** | | |

**Tabla 3 · prueba de membrana uniforme.** Cociente R medida / R mínima, con R mínima = τ lenta / C y C = 383–498 pF ⚪. Para cada célula: con la τ lenta de la subida / con la de la bajada. Con una membrana uniforme debe ser ≥ 1.

| | N4 | N5 | N6 | N7 | N8 | N9 | n10 |
|---|---|---|---|---|---|---|---|
| C 383 pF | 0,84 / 0,92 | 0,73 / 0,75 | 1,78 / 1,43 | **0,30 / 0,39** | 1,01 / 1,25 | **0,12 / 0,59** | **0,40 / 0,15** |
| C 498 pF | 1,09 / 1,19 | 0,95 / 0,97 | 2,31 / 1,86 | **0,39 / 0,51** | 1,31 / 1,63 | 0,15 / 0,77 | **0,52 / 0,19** |

⚪ Lectura: la membrana uniforme no basta en N7 y n10 (y quizá en N9); en N4 y N5 está al borde; en N6 y N8, basta. La «R baja de Salman» no es una sola cosa: N6 (107 MΩ, τ lenta 23 ms) es una célula uniforme con Rm ≈ 23 kΩ·cm² (con Cm 1 µF/cm²); N7 (46 MΩ, 59 ms) necesita algo que baje la R sin bajar la τ lenta (una conductancia cerca del electrodo).

**Tabla 4 · escalón a escalón** (mediana [p10–p90]; sirve para ver la dispersión, no para el objetivo de F1).

| Célula | τ 1 exp | R² 1 exp | τ rápida | τ lenta | % rápida | Escalones con ΔAIC > 10 | Amplitudes de signo opuesto |
|---|---|---|---|---|---|---|---|
| N4 | 12,9 [3,0–23,4] | 0,73 | 1,81 [0,91–29,7] | 29,4 [12,4–432] | 67 [53–86] | 100 % | 15 % |
| N5 | 66,8 [26,9–617] | 0,78 | 2,11 [0,95–82] | 71,7 [42,7–134] | 50 [41–57] | 100 % | 30 % |
| N6 | 9,0 [6,7–19,5] | 0,82 | 2,94 [1,65–5,32] | 28,8 [12,5–168] | 69 [51–86] | 100 % | 6 % |
| N7 | 18,1 [1,5–79,6] | 0,66 | 1,15 [0,93–14,0] | 67,8 [23,0–144] | 69 [48–94] | 100 % | 19 % |
| N8 | 25,4 [3,2–146] | 0,41 | 3,18 [1,34–61,3] | 49,3 [16,9–202] | 65 [50–81] | 100 % | 38 % |
| N9 | 18,7 [14,9–111] | 0,89 | 1,63 [0,87–10,5] | 29,6 [17,2–129] | 50 [45–64] | 100 % | 17 % |
| n10 | 13,0 [8,8–19,2] | 0,86 | 4,94 [1,93–8,19] | 39,0 [14,7–53,0] | 59 [33–88] | 75 % | 0 % |

**Sensibilidad · las 9 Full de fuera de la hoja** (traza media; 4 escalones casi todas): la τ rápida sale de 0,5 a 7,8 ms (mediana 1,2) y el % rápido de 50 a 98. La 2023-N2 tiene la base en −99 mV, y la 2024-N1 y la 2024-N6 superan el criterio de exclusión de Salman (> −40 mV). Las 2024-N5 y N8 dan la τ lenta en el borde de la rejilla (5 000 ms: sin cola lenta medible). No cambian la conclusión. Detalle en `banco/salman_pasivo.json`.

## 3. Qué es el objetivo medible de F1 (propuesta ⚪ para el ingeniero y el matemático)

Con el **protocolo de Salman** (escalones de −100 y −50 pA, 500 ms, sobre −60 pA, filtro de 1 kHz y muestreo de 5 kHz aplicados al modelo), una sola membrana debe dar **célula a célula** (MISION §0.9), con la regla z:

| Rasgo | Real (7 Full) | σ_dato propuesto |
|---|---|---|
| R | mediana 46, media 67 ± 33 MΩ | DE entre células, 33 MΩ (o por célula: p10–p90 de la Tabla 1) |
| τ rápida (traza media) | mediana 1,8 ms (1,0–2,9 en 5 de 7) | ≈ 1 ms (dispersión de las 5); filtro de 1 kHz: el modelo debe ir filtrado |
| τ lenta | mediana 43 ms (20–112); bajada 29 (19–116) | DE 32 ms |
| % rápida | 70 ± 9 % (bajada 66 ± 15) | 9 % |
| Dos tiempos | ΔAIC > 10 en 7/7 | sí/no |
| Linealidad | R pos. / R neg. = 1,00 ± 0,08 | 0,08 |

**Aviso de abogado del diablo (para el revisor) ⚪:** dos exponenciales **no prueban** una Rm no uniforme. Una célula de membrana uniforme con soma, cuello y árbol grande ya da una fase rápida (cuando la carga se reparte del soma al árbol) y una lenta (τm). Lo que sí apunta a la no uniformidad es la Tabla 3 (R demasiado baja para su τ lenta en N7 y n10, quizá N9), y no en todas las células. F1 debería enseñar **las dos versiones** (uniforme y por zonas) contra la misma tabla. Ver también `informes/m3-investigador-lecturas.md` §2: en mosca, el único dato directo (el soma de una PN) dice que el soma es **poco** permeable (Gouwens y Wilson 2009).

## 4. Corriente de mantenimiento y «pipeta o membrana» (S11)

- 🟢 La cabecera dice −60 pA en todas (en N4, algunos archivos tienen −50). En la misión 2 se vio que la base no baja como debería si llegaran (`lecturas/salman-7full.md` §2). **Sigue sin determinar.** El modelo debe correrse con 0 y con −60 pA.
- 🟢 **E_x en N4 = −70,6 ± 3,4 mV sin corregir (≈ −84 corregido).** Lo que hace bajar la R de N4 durante su registro (el salto del minuto 6,3, de 52 a 42 MΩ, mientras la base pasa de −45 a −53 mV) es una conductancia que empuja hacia el potasio. **Una fuga de pipeta (E ≈ 0 mV) queda descartada en esa célula.** Las otras 6 no dan información (su R cambia sin que cambie su base), y eso también es una pista ⚪: si la R bajara por el sello, la base se despolarizaría.
- Consecuencia ⚪: la conductancia «extra» que pide F1 tiene que ir **hacia E_K o el reposo** (S11), no hacia 0 mV. Ese es el supuesto que ya monta el técnico (E = E_fuga), ahora con un dato 🟢 de una célula.

## 5. Lo que no se pudo medir
- La compensación del sello o del puente no consta en los métodos de Salman (ausencia 🟢; `fable_ln/Salman_2026.txt` l. 27).
- La corriente real que llegaba (solo se graba el voltaje).
- La C de cada célula independiente de τ/R: no hay escalones de pinza de voltaje.

## 6. ¿Puede ser del electrodo la fase rápida de 1–3 ms? (encargo del director, 28/11)

- 🟢 **Cabeceras** (los 84 archivos «STEPS Stims» de las 7 Full; `pyabf`, sección ADC): amplificador **Axopatch 200B** (telegrafiado), filtro de 1 kHz y ganancia ×100 (×1 en uno). Los campos `fTelegraphAccessResistance` y `fTelegraphMembraneCap` valen **0** en todos. El Axopatch 200B **no telegrafía** el puente ni la neutralización de capacidad: ese 0 significa «no consta», no «apagado». **En los archivos no está escrito si el puente estaba equilibrado ni si había neutralización de capacidad.**
- 🟢 Métodos de Salman (`fable_ln/Salman_2026.txt` l. 27): citan el Digidata 1550B y el Axopatch 200B y **no dicen nada** de puente, resistencia en serie ni capacidad. ⚪ Que el Axopatch 200B no tenga equilibrio de puente en pinza de corriente es lo que recuerdo del manual, **sin comprobar**.
- **Supuesto ⚪, con dos pruebas en contra de que la fase rápida sea del electrodo:**
  - (1) una resistencia en serie sin compensar da un salto **instantáneo**. Con el filtro de 1 kHz se ve entero a los 0,6 ms. **No hay salto**: la resistencia en serie aparente es ≤ 2–8 MΩ en N4, N6, N7, N9 y n10 (`lecturas/salman-7full.md` §8.1, tabla 9);
  - (2) para que la fase rápida fuera del electrodo, haría falta una resistencia en serie del tamaño de su amplitud, de 23 a 60 MΩ (por ejemplo ≈ 31 MΩ en N4: 70 % de 44,5). Y una pipeta de 7–9 MΩ con unos pocos pF de capacidad carga en decenas de µs, no en 1–3 ms.
- **Conclusión ⚪:** la fase rápida es de la célula (soma y neurita cercana), no del electrodo. Como mucho, el filtro y una resistencia en serie de ≤ 8 MΩ podrían añadir unos 0,3 ms y unos pocos MΩ en N5 y N8, que tienen la base inestable y no dan cota.
