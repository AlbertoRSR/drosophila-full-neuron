# Ronda 5: ruido sináptico de conductancia (R) y primarias conductoras (C). Montaje y lo que espero (ingeniero)

*23/11/2026. Encargo del director (PLAN §14.47) y adendas 10 / 10a del matemático (revisión 60). Las expectativas del §2 están ESCRITAS ANTES de correr ninguna prueba de la ronda 5.*

## 1. Qué está montado (sin calibrar)

| Archivo | sha | Qué |
|---|---|---|
| `motor3/full3.js` | 4a8a1215… | (R) entrada `setRuidoSinaptico(i, g_e, g_i)`, pesos por transmisor; (C) `motor3.conductor_desde_um` y `conductor_factor` |
| `motor3/parametros-full3.json` | a88df9f8… | variantes `m3_ruido_sinaptico`, `m3_primarias_conductoras`, `m3_conductoras_x05` |
| `motor3/ruido3.js` | **8c295b9d…** (el sha CONGELA la malla, condición 2 de la revisión 60) | ruido de conductancia para los bancos: corre3C, reposo, ruidoD6 (calibración) y fisico() |
| `motor3/banco3.js` | 3f4daeca… | `RUIDO3=sinaptico` instala ruido3 y añade `m3_ruido_sinaptico` |
| `motor3/sinapsis-tipo-7178.json` | 9464f4e2… | sinapsis de entrada por compartimento y transmisor de la neurona pre (FlyWire; `neuronas_fusion.csv.gz`) |
| `motor3/reducir.js` | — | opción TIPOS: con ella, el árbol sale idéntico (comprobado: comps y Cm iguales) |

### R: ruido sináptico de conductancia en las ramas

- **Forma:** g_ACh(t) = σ_e·x_e(t), con E 0 mV; g_GABA(t) = σ_i·x_i(t), con E −74 mV (E_Cl de las ramas). x_e y x_i son OU independientes de media cero, con la MISMA τ y sorteados cada ms, como el ruido de siempre.
- **Reparto por compartimento:**
  - exc = sinapsis de ACh (13 811 en total; 13 683 en las ramas);
  - inh = GABA + glutamato (3 846; 3 804 en las ramas);
  - quedan fuera 1 571 de otros transmisores ⚪.
- **Conductancias negativas** (condición 1): NO se recortan ni se reflejan. g_e y g_i son la FLUCTUACIÓN alrededor de la conductancia tónica de la red, que ya está dentro del pasivo medido (D1/ΔV), así que la media no se mueve. Recortar en 0 movería la media (σ/√(2π) por componente) y cambiaría el pasivo y el reposo después de calibrarlos.
  - Solo es físico si la conductancia tónica supera la fluctuación. Comprobación (`fisico()`), en cada calibración y con la σ más alta (D6 1,87): **3σ_e y 3σ_i < fuga de las ramas** (en total), más el peor cociente compartimento a compartimento, informado.
  - Si no se cumple: «RUIDO NO FÍSICO», y se dice.
- **Malla congelada** (condición 2):
  - τ ∈ {20, 40, 60, 80} ms;
  - dirección θ ∈ {0; 22,5; 45; 67,5; 90}°, con σ_e = σ·cos θ y σ_i = σ·sin θ (θ 0 = solo ACh; θ 90 = solo GABA).
  - La intensidad σ no va en malla: sale de escalar la sd de D6 (el ruido es lineal en σ, como el ruidoD6 de siempre) y se comprueba con una segunda pasada.
- **χ² de cada punto:** autocorrelación de D6 a 19, 38 y 57 ms (error 0,05 ⚪) más la sd de D13 predicha (error 0,12 mV ⚪). Los errores se cambian con RUIDO3_ER y RUIDO3_ED13 si la adenda dice otros.
- **Borde:** si el mejor cae en un borde (τ 20 u 80; θ 0 o 90) se informa. Ampliar la malla sería otra ronda.
- **Una corrida por modelo:** cadena.js con `RUIDO3=sinaptico` calibra (20 puntos × 3 semillas + segunda pasada) y corre las semillas. d7.js igual.

### C: primarias conductoras

- **Qué:** `m3_primarias_conductoras` lleva Para, Shab, Shaker (= 1,11 × Para) y A, con la MISMA densidad por pF que la zona, a las primarias y al núcleo desde 66 µm hasta la zona distal.
- **Tamaño:** con la zona en 200 µm son 69 compartimentos más, con 19,8 pF.
- **Variante informativa:** `m3_conductoras_x05` pone la mitad de densidad en esas primarias.

**Igualdad** (lo comprueba M5-1): con todo apagado, el motor 3 de la ronda 5 = el de la ronda 4 bit a bit. Con `m3_ruido_sinaptico` encendido y ruido 0, también.

**Declaración** (condición 3): no he abierto el examen sellado (R1 ni ningún otro), ni datos ni resultados. R1 solo informa.

## 2. Lo que espero (escrito ANTES de correr)

**R, sobre la dirección del ruido:**
- **La dirección saldrá dominada por GABA (θ ≈ 67,5–90°).** Al pasar de −24 a −45 mV la fuerza impulsora de la ACh crece (24 → 45 mV) y la del GABA baja (50 → 29 mV). El dato pide que la sd BAJE a −45 (D13/D6 = 0,71) aunque la ganancia de la célula suba ≈ 2×. Solo el GABA puede hacer eso.
- **Si sale θ ≤ 22,5°, es una sorpresa** y lo diré.

**R, sobre si el ruido es físico:**
- La intensidad saldrá del orden de σ_i ≈ 0,3–1,5 nS, frente a una fuga de las ramas de ≈ 3,5 nS. Espero «físico», pero cerca del límite (3σ ≈ 1–4,5 nS).
- **Riesgo:** si la τ que gana es corta (20 ms), la σ necesaria sube y puede salir «no físico».

**R, sobre los disparos de rebote** (hipótesis del biólogo): con la zona distal a −36,5 mV de meseta local, una hiperpolarización de ≈ 5 mV durante ≥ 5 ms recupera h de 0,36 a ≈ 0,55. Es × 1,5 de sodio disponible; s no cambia, porque es lenta.
- Espero ALGO más de disparos que el 1 de la ronda 4, no los 8 reales: mi apuesta es 1–3 en el escalón, con dispersión entre semillas.
- La zona recibe más ruido que el soma, porque está más cerca de las sinapsis (mediana a 204 µm).

**C, primarias conductoras:**
- **Pasivo de la 3C a 40 pA, probablemente IMPOSIBLE.** Con g_Na 60, los 19,8 pF de primarias a ≈ −45,5 mV llevan ≈ 1 190 nS × 1,1e-3 × 90 mV ≈ 120 pA de ventana antes del escalón: es el mismo choque que tumbó la ronda 3c. Con × 0,5, ≈ 60 pA, también probable.
- Si el pasivo saliera posible, en la 3C el disparo seguiría PEQUEÑO en el soma: el tronco y las primarias están a −25…−31 mV con < 1,4 % de sodio disponible y no conducen. Y en Seki sería grande.

**Coste:**
- R añade 2 sorteos por ms y una suma por compartimento por subpaso: < 5 % sobre la ronda 4. La calibración son ≈ 60 3C cortas por modelo, ≈ 4–6 min de CPU en el PC.
- C añade 69 compartimentos con canales, ≈ × 1,5–2 en coste por subpaso.

## 3. Pruebas de montaje (M5; en el PC; resultados abajo cuando estén)

- **M5-1, igualdad:** r5 = r4 bit a bit, con todo apagado y con R encendido a ruido 0.
- **M5-2, C:** pasivo (40 y 50 pA) y reposo, con ×1 y ×0,5.
- **M5-3, R:** una calibración completa con el candidato de la ronda 4: coste, θ, τ, σ, física y borde. Es la que haría el banco; la malla ya está congelada por el sha de ruido3.js.

## 4. Resultados de las pruebas de montaje (después de escribir el §2)

**M5-1 (`motor3/m5_1.log`): BIT A BIT.** r5 = r4 (0 mV, 1/1 disparos) con todo apagado y también con R encendido a ruido 0.

**M5-2, C (`motor3/m5_2.log`): pasivo de la 3C IMPOSIBLE en 7 de 8 combinaciones**, como esperaba (×1 y ×0,5; g_Na 60 y 30; 40 y 50 pA).
- La única posible es ×0,5 con g_Na 30 a 50 pA (sello 1,38 GΩ, τ_fuga 131 ms; reposo −62,9; 1 disparo en la 3C sin ruido), y a 40 pA es imposible.
- **Lectura:** el sodio de las primarias pegadas al soma vuelve a meter ventana antes del escalón. C solo cabe con poco sodio, y entonces no conduce en la meseta.

**M5-3, R (`motor3/m5_3.log`): una calibración completa** con el candidato de la ronda 4 (distal 200, O'Dowd × Wang, g_Na 60, g_Kdr 30, A 1; pasivo 'protocolo' igual que el banco: sello 1 283,95 MΩ, τ_fuga 167,16 ms).
- **Gana θ = 90° (solo GABA) y τ = 20 ms:** los DOS en el borde de la malla. Se informa; ampliar sería otra ronda. Encaja con lo esperado (θ ≥ 67,5°; τ corta).
  - σ_i = 0,731 nS (con D6 1,71).
  - χ² 6,9: el siguiente es θ 67,5 / τ 20 con χ² 9,5. Con ACh dominante, χ² 45–107.
  - **D13 predicha 1,28 mV (real 1,24):** el ruido de GABA da por sí solo el cociente D13/D6, sin E_n.
- **Física:**
  - en total sí: 3σ_i = 2,40 nS (con D6 1,87) < fuga de las ramas 3,49 nS;
  - **pero en el peor compartimento 3σ·peso/fuga = 4,4**: en algún equivalente con muchas sinapsis GABA la fluctuación supera a su fuga local.

  Lo informo como «físico en total, no en cada compartimento». Pide la decisión del revisor o del matemático: ¿vale el criterio total, el de la adenda, o hace falta el local?
- **Coste:** la calibración son 163 s de CPU por modelo, en una corrida.
- **3C con ese ruido** (5 semillas, informativa; D10 · D7 · D2): 2 · 0,169 · 0; 1 · 0,180 · 0; 1 · 0,151 · 0; 1 · 0,100 · 0; 1 · 0,109 · 0.
  - D6 sd 1,56–2,21; D13 sd 0,73–1,21.
  - **Lectura:** el rebote aporta poco (1–2 disparos frente a 1), dentro de mi apuesta de 1–3. El primer disparo sigue en 0,10–0,18 s.
