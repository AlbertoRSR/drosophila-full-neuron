# Fase 3 · Plan B: motor 3 de la Full con la morfología del conectoma (ingeniero)

*23/11/2026. Encargo del director (PLAN §14.4 y §14.10): un plan B por si el ganador de la competición de mecanismos (regla v3, sobre motor2) sigue fallando el primer disparo o la 3C. Es DISEÑO y cuentas: no se ha simulado la neurona. Solo he hecho álgebra de cable PASIVO (sin canales), en el servidor, cada corrida en < 30 s.*

**Cuentas**
- `ingenieria/motor3_cable2.js` (árbol reducido a tramos ≤ 5 µm; Hines + Euler implícito), con estos registros:
  - `motor3_cable2_164.log`: Ri 164, radio mínimo 0,1 µm;
  - `motor3_cable2_266_r005.log`: Ri 266, radio mínimo 0,05;
  - `motor3_cable2_164_rfac0.5.log` y `…rfac0.3.log`: radios más allá de 70 µm × 0,5 y × 0,3.
- `ingenieria/motor3_cable.js` → `motor3_cable.log`: árbol entero (122 851 puntos), solo Rin.
- Copia del esqueleto en `ingenieria/geometria/720575940609282825.swc`, porque `descargas/` no llega al PC.

**Marcas:** 🟢 medido · 🟡 de figura o estimado por FlyWire · ⚪ supuesto o decisión · 🔧 cuenta mía.

**Siglas:**
- SIZ o «zona» = zona donde nace el disparo;
- Rin = resistencia de entrada;
- τ_m = constante de tiempo de la membrana (Rm·Cm);
- Ri = resistencia interna del citoplasma;
- Hines = método exacto y de coste proporcional a N para resolver un árbol de compartimentos;
- gdl = grados de libertad.

---

## 0. Resumen en siete frases

1. **Con la morfología real, el soma de la Full NO puede «saltar» deprisa.** Con el esqueleto de FlyWire (28 mm de cable, 6 921 bifurcaciones), 595 pF y membrana pasiva uniforme, un escalón de 50 pA en el soma llega a los 19 ms al **10–16 %** de su valor final si Rin = 605 MΩ (al 28–36 % si τ_m = 66 ms). La 3C (D4) dice ≈ 80 % en < 19 ms. 🔧
2. **Y por eso mismo el primer disparo saldría TARDE.** Con Rin 605 MΩ, el soma está al 24–32 % a los 50 ms, al 43–50 % a los 100 ms y al 65–71 % a los 180 ms. Una zona a 100–150 µm por el cable va aún más atrás: 2–18 % a 50 ms y 15–54 % a 180 ms. El motor2 (3 compartimentos con la unión «despejada») carga cuerpo y zona en ≈ 10 ms, y de ahí el disparo a los ≈ 7 ms. Un motor con el árbol real mete, sin ningún número nuevo, un retraso del orden de 100–200 ms, que es el de D7 (0,18 s). 🔧
3. **D4 y D7 tiran en sentidos contrarios con un árbol pasivo uniforme.** D4 pide un soma aislado (rápido) y D7 una zona que va lenta. Lo que las concilia es un soma rápido con la ZONA DEL LADO DEL ÁRBOL, detrás de la R axial grande de las neuritas primarias finas (r ≈ 0,2 µm: 255–830 MΩ del soma a 100–150 µm). Esa es justo la magnitud del «cuello» de 1–2 nS (≈ 500–850 MΩ) que el motor2 despeja sin anatomía. Pero ni con neuritas más finas (radios × 0,3) sube el soma más del 10–28 % a 19 ms: **D4 no sale con membrana pasiva uniforme, se ponga la zona donde se ponga.** 🔧
4. **Datos que lo apoyan:**
   - el esqueleto y las 19 622 sinapsis de entrada de la 7178 (FlyWire 🟢/🟡);
   - Para «sobre todo en las neuritas primarias» de las LN que disparan (Schenk y Gaudry 2022 🟢);
   - la zona tras la última dendrita (Ravenscroft 2020 🟢, otras células);
   - la SIZ a 70 µm pasada la última rama en aCC (Gunay 2015 🟢, modelo);
   - Ri 103–266 Ω·cm (Gouwens 2009 🟢 en PN; Gunay 212).

   **No hay medida** de dónde está Para en la Full, ni de Ri o Rm en una LN.
5. **Diseño propuesto (§3):**
   - árbol REDUCIDO a ≈ 60–150 compartimentos: soma, cuello, tronco de 60 µm y neuritas primarias con detalle; subárboles colapsados en equivalentes que conservan su admitancia de entrada;
   - Para y los K de la zona REPARTIDOS a lo largo del tronco y las neuritas primarias (forma fijada antes, sin nuevos números libres);
   - sinapsis repartidas según sus posiciones reales;
   - misma interfaz que `full2.js`.
6. **Coste estimado:** 5–10 µs por neurona y subpaso (frente a 1,25 en motor2). Una 3C aislada de 8 s tarda ≈ 2–3 s en una CPU del PC. Las 8 Full en la red cuestan ≈ 1,6–3,2 s de CPU por segundo simulado, frente a ≈ 40–50 s/s de la red (+4–8 %). El árbol sin reducir (15 700 compartimentos) costaría ≈ 100–200 µs por subpaso: vale para el banco aislado como referencia, no para la red.
7. **Riesgos principales:**
   - D4 (con membrana pasiva uniforme no sale);
   - Rin 605 MΩ y τ 66 ms son incompatibles con el árbol: con τ_m 66 ms el árbol da Rin 156–196 MΩ, y para Rin 605 hace falta τ_m ≈ 270–295 ms. Hay que elegir, y yo elijo R (D3, exigida);
   - la altura del disparo en el soma (25–30 mV) exige propagación ACTIVA por el tronco: una zona pasiva a 100 µm llegaría al soma × 0,001–0,02.

---

## 1. La morfología (FlyWire v783, 7178; `geometria-7178.md`)

| Medida | Valor | Marca |
|---|---|---|
| Puntos del esqueleto (sin los 175 pinchos del soma) | 122 851 | 🟢 |
| Cable | 28 161 µm | 🟡 |
| Bifurcaciones / puntas | 6 921 / 7 554 | 🔧 |
| Superficie (radio mínimo 0,1 µm) | 75 772 µm² (tabla de la fusión: 59 471) | 🟡 |
| Cm para C total 595 pF (decisión vigente) | 0,785 µF/cm² (Gunay aCC 0,77 🟢) | ⚪ |
| Radios por el camino principal a 20 / 66 / 100 / 150 / 200 / 250 µm | 0,88 / 1,72 (nudo de la bifurcación) / 0,20 / 0,21 / 0,21 / 0,14 µm | 🟡 |
| R axial soma → 66 µm (fin del tronco) | 32 / 51 / 83 MΩ (Ri 103 / 164 / 266) | 🔧 |
| R axial soma → 100 / 150 / 200 µm | 255 / 833 / 1 274 MΩ (Ri 164) | 🔧 |
| Entradas sinápticas | ninguna antes de 68,6 µm; mediana 204 µm; 90 % por encima de 141 µm | 🟡 |

**Reducción:** cortando en cada bifurcación y fundiendo tramos sin ramas hasta 5 µm quedan **15 702 compartimentos**. La complejidad la ponen las 6 921 bifurcaciones, no la longitud.

## 2. Cuentas rápidas (pasivo, escalón de 50 pA en el soma, sin sello; Ri 164)

### 2.1 Rin y τ: incompatibilidad que el motor 3 tiene que resolver

| Supuesto | τ_m | Rm (kΩ·cm²) | Rin soma |
|---|---|---|---|
| τ 66 ms (decisión «prestada» ⚪) | 66 | 84 | **177 MΩ** (Ri 103: 161; Ri 266: 196) |
| Rin 605 MΩ (D3, exigida) | **295 ms** (Ri 266, radio mín. 0,05: 270) | 376 | 605 MΩ |

Una célula isopotencial de 595 pF con τ 66 tendría 111 MΩ. El árbol sube algo la Rin del soma (177), pero **ni de lejos a 605**. Es el mismo aviso abierto de `ingenieria-fase2.md` §2.1: la pareja 613 MΩ / 595 pF / τ 66 «no cuadra con un árbol pasivo». Ahora está medido con el árbol real.

**Decisión de diseño (⚪, escrita antes de simular):** el motor 3 conserva R (D3, exigida) y deja que τ salga de la morfología. τ 66 ms deja de ser una entrada.

### 2.2 Tiempo de subida: fracción del valor final del SOMA a 400 ms

**Con Rin 605 MΩ:**

| Sitio | 5 ms | 19 ms | 50 ms | 100 ms | 180 ms | 400 ms |
|---|---|---|---|---|---|---|
| soma | 0,05 | **0,15** | **0,30** | 0,48 | **0,68** | 1,00 |
| 66 µm (fin del tronco) | 0,03 | 0,10 | 0,24 | 0,42 | 0,62 | 0,93 |
| 100 µm (neurita primaria) | 0,01 | 0,06 | 0,18 | 0,34 | 0,54 | 0,85 |
| 150 µm | 0,00 | 0,02 | 0,09 | 0,22 | 0,41 | 0,73 |
| 200 µm | 0,00 | 0,01 | 0,06 | 0,18 | 0,37 | 0,69 |

**Con τ_m 66 ms** (Rin 177): soma 0,37 a 19 ms, 0,64 a 50 ms y 0,96 a 180 ms; a 150 µm, 0,05 / 0,16 / 0,42.

**Sensibilidad:**
- Ri 266 con radio mínimo 0,05: el soma, 0,16 a 19 ms.
- Radios × 0,5 más allá de 70 µm: el soma, 0,12 a 19 ms. Con × 0,3: 0,10.

**Lectura:**
- **D4 (3C: −47 → ≈ −28 en < 19 ms, es decir ≈ 80 % del salto) no sale con ninguna variante pasiva uniforme:** 10–37 % frente a ≈ 80 %.
  - Para subir 18 mV en 19 ms con 50 pA, el soma solo puede «ver» ≈ 50 pF en esos 19 ms. El árbol real le pone delante cientos.
  - Un artefacto del electrodo (puente sin compensar) explicaría como mucho ≈ 1–2 mV: pipeta de 6–10 MΩ, acceso ≈ 2–4 veces más, × 50 pA. Barth-Maron no dice si compensaron el puente (`mosca-lecturas/full_membrana/salman_metodos.md`) ⚪.
- **D7 (primer disparo 0,18 s) sale de forma NATURAL con el árbol:**
  - si el umbral efectivo de la zona está hacia el 55–70 % del salto final (en la 3C, de −46 a −24, eso es −34…−31 mV en el soma), el cruce llega a ≈ 100–200 ms;
  - el motor2, que carga en ≈ 10 ms, no puede: su disparo sale a los 7 ms o nunca.
  - Es una estimación de orden de magnitud: el umbral real lo ponen los canales.

### 2.3 El disparo visto desde el soma (pulso de 100 pA × 1 ms en el sitio)

| Sitio de la zona | Pico local | En el soma | Cociente |
|---|---|---|---|
| 66 µm | 2,7 mV | 0,26–0,27 mV | ≈ 0,10 |
| 100 µm | 10 mV | 0,15–0,18 | 0,015–0,018 |
| 150 µm | 17 mV | 0,06–0,07 | ≈ 0,004 |

Una zona PASIVA lejos del soma no deja casi nada del disparo en él. La Full real muestra 25–30 mV en el soma (D14, sin aprobar) y Seki 46–62 mV en LN parecidas. **Si la zona está en las neuritas primarias, el disparo tiene que volver al soma por un tronco con Para activo.**

Desde el final del tronco hacia el soma, el filtro es solo R_tronco·C_soma = 51 MΩ × 4,8–13,5 pF ≈ 0,25–0,7 ms, porque el soma es un extremo cerrado. Un disparo regenerado hasta los 66 µm llega al soma × 0,6–0,8 (`ingenieria-fase2.md` §2.2 B).

### 2.4 La carga que ve cada sitio (Rin LOCAL, τ 66)

| Sitio | Rin local |
|---|---|
| soma | 177 MΩ |
| 66 µm | 173 |
| 100 µm | 280 |
| 150 µm | 552 |
| 200 µm | 779 |
| 250 µm | 1 316 |

- Un sodio igual por µm² arranca antes donde la Rin local es mayor: en las neuritas finas y no en el tronco grueso (r 0,7–1,7 µm).
- **Con Para repartido** por tronco y neuritas primarias, el modelo elige solo dónde nace el disparo; no hay que fijarlo a mano. Es lo que «la carga de las ramas» del biólogo pide, calculado con la anatomía.

## 3. Diseño del motor 3 (para el técnico; nada se calibra con la 3C)

### 3.1 Estructura

- **Archivo** `motor3/full3.js`, misma interfaz que `full2.js`: `crearSola`, `crearPoblacion`, `paso(ent)`, `emitir`, lecturas `v`, `vZona`, `v2`, `corrientes`. Su tabla, `motor3/parametros-full3.json`, apunta a los canales de la tabla v2b de motor2: **mismas cinéticas y mismas fuentes**.
- **Árbol reducido (≈ 60–150 compartimentos), construido una vez por neurona a partir del SWC:**
  - **detalle completo:** soma (esfera de 6,16 µm), cuello (5–20 µm), tronco (20–66 µm, tramos de ≤ 5 µm) y neuritas primarias hasta 150–200 µm por los dos brazos de la primera bifurcación (tramos de ≤ 10 µm);
  - **cada subárbol que sale de ese esqueleto** se sustituye por un equivalente de 2–3 compartimentos (cilindro equivalente o RC en escalera) cuya admitancia de entrada se ajusta a la del subárbol real en 0, 10, 100 y 1 000 Hz.
    - Es un ajuste a la propia morfología: 0 gdl de datos.
    - Criterio: la respuesta al escalón del §2.2 y la atenuación del §2.3 dentro del 5 % frente al árbol de 15 702.
- **Pasivo:**
  - Ri central 164 Ω·cm (margen 103–266, sensibilidad);
  - Cm 0,785 µF/cm² (C total 595 pF; para cada otra Full, su propia superficie × la misma Cm);
  - **Rm uniforme despejada para que el soma dé D1/ΔV con el sello** (la misma regla `rTotal`, una incógnita: Rm). La unión «despejada» del motor2 DESAPARECE: el cuello lo pone la anatomía.
- **Canales:**
  - **Para y los K de la zona (Shab, Shaker) con densidad UNIFORME por µm²** en tronco (20–66 µm) y neuritas primarias (66 µm hasta el borde del detalle). Nada en el soma (Ravenscroft) ni en el resto del árbol. Es la lectura literal de «mostly in the primary neurites» ⚪.
  - Una sola densidad de Para (la calibra el umbral de Seki, como en motor2) y la razón de Gunay para Kf (1,11 × g_Na, v2). **Sin números nuevos.**
  - Cuerpo: Shal, Shaker y Shab de la tabla v2. A, B y lo que gane la competición: en los mismos compartimentos donde los ponga el ganador (cuerpo y zona = tronco + primarias).
- **Variante de comparación** (fijada ahora, para la prueba de sensibilidad): Para solo en el tronco (20–66 µm), como en motor2 pero con el árbol real detrás.
- **Sinapsis:**
  - Primera versión: la corriente sináptica total de la neurona se REPARTE entre compartimentos en proporción al número de sinapsis de entrada de FlyWire de cada uno (pesos fijos por neurona; ⚪ todas las fuentes con la misma distribución espacial). Respeta la interfaz del motor: A1/A3/A80, GC, Igap por neurona.
  - Segunda versión (opcional): pesos por fuente (ORN, LN, PN), si el motor llegara a dar la entrada por tipo. Hoy no la da, así que no se propone.
- **Electrodo:** en el soma. `setCurrentEn(i, '<compartimento>', pA)` para pruebas.
- **Integrador:** Hines con θ (CN 0,5) y compuertas por Rush-Larsen, igual que full2 pero con el sistema tridiagonal de árbol en lugar de la cadena de 3. Subpaso de 0,025 ms; se vuelve a comprobar con el criterio P2 (a) del §13.12.
- **Detección del disparo:** cruce de −10 mV en el compartimento de MÁXIMA despolarización entre los que tienen Para (para la red), y en el soma por máximos locales (para el banco, como hoy).

### 3.2 Pruebas del montaje (antes de calibrar; criterios fijados aquí)

| # | Prueba | Criterio |
|---|---|---|
| M3-0 | Árbol reducido frente a árbol completo (pasivo) | Rin ± 2 %; escalón del §2.2 ± 5 % del valor final en cada instante; atenuación del §2.3 ± 10 % |
| M3-1 | Reducido a 3 compartimentos (soma, tronco, «resto» con la unión despejada) | reproduce motor2 v2 (I1 de la fase 2, < 0,05 mV) |
| M3-2 | Fijación de voltaje por canal | P3 de motor2 (idéntico, mismas tablas) |
| M3-3 | Convergencia | P2 (a): las estadísticas de las dianas cambian < 1/4 de su dispersión entre 0,025 y 0,0125 ms |
| M3-4 | Coste | medido en el PC: µs por subpaso, Full aislada y red de prueba de 500 ms (≤ 750 MB) |

### 3.3 Cuenta de grados de libertad (frente al motor2 v2)

| Pieza | Motor2 | Motor3 |
|---|---|---|
| Unión despejada (cuello) | 1 número despejado por D1/ΔV | **desaparece** |
| Rm | fija (τ 66) | **1 número despejado por D1/ΔV** (sustituye al anterior) |
| Ri | — (dentro del tallo de 51 MΩ) | central 164, sensibilidad (0 gdl si no se elige mirando) |
| Dónde va Para | un compartimento | forma fijada ahora (tronco + primarias); la variante «solo tronco» es sensibilidad |
| Densidades | las de v2 (g_Na por Seki, Kf por razón) | las mismas, por µm² |

**Total: 0 gdl nuevos de ajuste.** Una elección estructural nueva, «zona repartida», escrita antes. Si se eligiera entre «repartida» y «solo tronco» mirando la puntuación, costaría ln 2 y se declararía.

## 4. Qué gana y qué arriesga frente a los 3 compartimentos

**Gana:**
- **D7 (primer disparo):** el retraso de 100–200 ms sale de la carga real del árbol, sin pieza nueva.
- **D11/D12 (tardíos sin subida previa del soma):**
  - la zona en las neuritas está más cerca de las sinapsis (mediana 204 µm) que el soma;
  - el ruido sináptico le llega con menos filtrado: a 150 µm, Rin local 552 MΩ frente a 177 en el soma.
- **Coherencia física:**
  - el «cuello» de 1–2 nS deja de ser un número despejado y pasa a ser la R axial de neuritas de r 0,2 µm (255–830 MΩ a 100–150 µm);
  - el disparo nace donde la anatomía y Schenk y Gaudry lo ponen.
- **Robustez frente al experimento nuevo de Alberto:** cualquier entrada por el árbol (olor, ruido) llega con la geometría real, no con un compartimento promedio.

**Arriesga:**
- **D4 (subida «de golpe» del soma):** no sale con membrana pasiva uniforme (10–37 % a 19 ms frente a ≈ 80 %).
  - Opciones con dato: Rm por zonas (soma y tronco más resistivos; Gouwens lo probó en PN y vio que no está determinada); potasio que se abra con el escalón (acorta el asentamiento, pero no acelera los primeros 19 ms).
  - O D4 parcialmente artefacto: falta saber si compensaron el puente.
  - **Si D4 es firme, el motor 3 la perderá y lo dirá.** Es la diana que el motor2 cumple por construcción.
- **D14 y anchura de Seki:** necesitan propagación activa por el tronco, porque una zona pasiva lejana no deja casi nada en el soma. Si el disparo no vuelve al soma, falla.
- **Rin 605 frente a τ 66:** el motor 3 obliga a dejar τ 66, que no está medido en la Full (⚪, prestado). Hay que informar a Alberto.
- **Radios de FlyWire** 🟡 estimados de la malla (las neuritas de < 0,1 µm, poco fiables): la sensibilidad con radios × 0,3–0,5 no cambia la conclusión de D4 ni de D7.

## 5. Coste de cálculo (estimado; se mide en M3-4)

- **Hines:** ≈ 15–20 operaciones por compartimento y subpaso. Con N = 100, ≈ 1–2 µs.
- **Compuertas:** ≈ 8 por compartimento con canales. Con ≈ 30 compartimentos con Para/K, ≈ 240 exponenciales, unos 3–6 µs.
- **Total: ≈ 5–10 µs por neurona y subpaso** (motor2: 1,25 µs medido).

| Caso | CPU |
|---|---|
| Full aislada, 3C completa (8 s, 320 000 subpasos) | ≈ 2–3 s en una CPU del PC (motor2: ≈ 0,4 s). Una tanda de 16 en el PC no cambia de orden |
| 8 Full en la red (40 000 subpasos/s de simulación) | ≈ 1,6–3,2 s de CPU por segundo simulado, frente a ≈ 40–50 s/s de la red: **+4–8 %** (motor2: +1 %) |
| Árbol completo de 15 702 compartimentos (referencia, solo banco aislado) | ≈ 100–200 µs por subpaso → ≈ 30–60 s por 3C. Aceptable para M3-0, no para la red |
| Memoria | despreciable (< 1 MB por neurona) |

**Las otras 7 Full:** hay esqueletos de 4 en `descargas/geometria/` (3 lLN2F_b y 1 lLN2F_a). Faltan 3, que están en el zip local de Codex (`fly/codex/fafb-v783/zips/sk_lod1_783_healed.zip`), sin descarga nueva. Cada una con su árbol reducido; la misma tabla de canales.

## 6. Orden de trabajo si el director activa el plan B

1. El técnico escribe `motor3/full3.js` + el reductor del SWC.
2. Pruebas M3-0…M3-4.
3. El matemático añade a la regla la comparación con la misma puntuación de la fase 3. Diferencias: τ 66 sale como entrada y Rm entra como despejado.
4. El banco calibra g_Na con Seki (como en motor2) y corre la mezcla del ganador de la regla v3 en el motor 3: variante «repartida» y, como sensibilidad, «solo tronco».
5. Se compara con la mejor anterior por la misma puntuación (PLAN §14.10).

**Aviso escrito antes de simular** (para que nadie lo lea después como excusa): si el motor 3 gana en D7–D12 y pierde en D4, eso es lo que dice la anatomía con membrana uniforme. No se arregla D4 con un número sin dato.

## 7. PDF que harían falta (apuntados en `informes/pdf-pendientes-f3.md`)

- Gouwens y Wilson 2009, J Neurosci 29:6239: métodos del modelo morfológico de PN (Rm por zonas, cómo encontraron Ri/Cm, la pipeta en el ajuste).
- Manual del Axopatch 200B: si en current clamp tiene compensación de puente. Sirve para saber cuánto de D4 puede ser artefacto.

---

## 8. Adenda (construcción, 23/11 01:20): números corregidos al limpiar el esqueleto

Al construir el motor 3 (`motor3/`, `motor3/CAMBIOS-MOTOR3.md`) salieron dos artefactos de la malla del soma en el esqueleto:
- 204 ramitas cortas pegadas al soma;
- saltos de radio que inflaban la superficie del cuello unas 20 veces.

Quitados, cambian dos números de este informe:
- **Cm:** 1,1955 µF/cm² (no 0,785). La superficie limpia es de 49 768 µm² para los 595 pF.
- **τ_m que da Rin 605 MΩ sin canales:** ≈ 226 ms con Ri 164, 266 con Ri 103 y 175 con Ri 266 (no 270–295).

Con el esqueleto limpio y Rin 605 MΩ, el escalón de 50 pA lleva el soma al 25–39 % a los 19 ms (D4 pide ≈ 80 %), al 39–54 % a los 50 ms y al 73–84 % a los 180 ms (Ri 103–266). La subida es algo más rápida que en el §2.2 (allí 15 % y 30 %), pero las conclusiones no cambian: D4 no sale con membrana uniforme y el primer disparo se retrasa de forma natural, ahora más hacia los 100–150 ms. Los valores con el esqueleto limpio están en `motor3/m3_0_164.log`.
