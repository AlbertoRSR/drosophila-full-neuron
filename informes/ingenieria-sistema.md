# La Full del modelo vista como sistema: diagrama de bloques, constantes de tiempo y cuentas de servilleta

*Ingeniero del Equipo Full, 22/11/2026. Motor: copia del equipo `motor/flybrain-real.js`, sha256 2a173a72…e2e6 (no la he tocado). Montaje: `banco/config_corregido.json` + PLAN §10.23 (sello y R pasiva) + §12.23–26 (A 2–3 nS). Cuentas: `ingenieria/servilleta.py` (solo aritmética). Comprobación ligera en el motor: `ingenieria/ahp_A.js` (una neurona, sin ruido, por `banco/turno.sh`; corrió en el PC de Alberto en 1 s; salida en `ingenieria/ahp_A.log`).*

**Marcas:** 🟢 medido · 🟡 leído de figura · ⚪ supuesto o deducción · 🔧 cuenta mía (aritmética sobre valores del motor; no es dato).

**Siglas:** F = inactivación rápida del sodio · C = inactivación lenta del sodio · A = potasio activado por calcio (tipo SK) · B = potasio KCNQ (se abre al subir el voltaje) · D = bomba de sodio-potasio · E = potasio rápido Shaker · OU = ruido «con memoria» · zona = sitio donde se decide el disparo (en el motor, la parte cercana) · θ = umbral efectivo · τ = constante de tiempo · Rin = resistencia de entrada.

**Regla que he respetado:** no comparo el modelo con D7–D16 para sacar números de «cuánto falta» (PLAN §11.5). Todo lo de abajo sale del motor y de la física; los datos de la real solo aparecen donde ya están en el PLAN como entrada.

---

## 1. Resumen en seis frases

1. **La Full del modelo es un nodo pequeño y rápido (13,5 pF, τ ≈ 5 ms) colgado de un árbol grande y lento (581 pF, τ 66 ms) a través de una resistencia de ≈ 0,45–0,77 GΩ.** Todo entra en el nodo pequeño: el electrodo, el sello, el ruido, A, D, E y el umbral.
2. **El umbral efectivo es un integrador con dos velocidades que solo mira el VOLTAJE:** F (7 ms, hasta +12,6 mV) y C (3,6 s de entrada, hasta +20 mV a −23,6). Los disparos casi no lo mueven: C sube **0,0014 mV por disparo**.
3. **La única realimentación que cuenta disparos con fuerza es A, y tiene memoria corta (150 ms).** Con A 2 nS, un disparo aislado baja el soma ≈ 5 mV durante ≈ 150 ms (comprobado en el motor: −13,4 pA dan −5,1 mV a 20 ms y −5,75 a 150 ms). La bomba D también cuenta disparos, pero con su ganancia actual pesa 0,3–1 mV en todo un escalón: es despreciable.
4. **Entre 150 ms y varios segundos el modelo solo tiene C (solo por voltaje) y una bomba casi muda.** Por eso, sin ruido, el modelo dispara regular a 7–10 Hz al principio (el ritmo lo marca A) y se va apagando a medida que C sube, ≈ 1,3 mV/s, hasta callarse hacia los 2,7–3,5 s.
5. **Cuatro avisos de ingeniería** (§5): (a) la pareja R 605 / C 595 pF / τ 66 ms no cuadra con un árbol pasivo, y solo se sostiene con un aislamiento de ≈ 0,57 GΩ que la anatomía no da (factor ≈ 10); (b) D5 no acota A porque el modelo dispara a intervalos ≈ τCa, no porque D5 sea débil; (c) en la variante «de uso», la curva de C se mueve con el umbral base, de modo que calibrar el umbral con Seki mueve dos cosas a la vez; (d) el ritmo con que llega a la realimentación el sello y el ruido (cada 1 ms) es correcto, y no hay errores de unidades.
6. **No he encontrado errores de unidades, de paso de integración ni de condiciones iniciales que cambien conclusiones.** dt 0,05 ms es 100 veces más corto que la constante más rápida (≈ 4–5 ms).

---

## 2. Diagrama de bloques

```
                      ENTRADAS                                   PLANTA (membrana, 2 partes)                     SALIDAS
 ┌──────────────────────────────────────┐
 │ escalón I (40/50/60 pA ⚪)           │──┐
 │ sello: (0 − V_soma)/Rs, Rs 1,3–1,9 GΩ│──┤   cada 1 ms (banco)
 │ ruido OU 4,4–6,7 pA, memoria 40 ms   │──┤
 └──────────────────────────────────────┘  │
                                           ▼
            ┌───────────────────── nodo CERCANO = ZONA (C 13,5 pF, fuga 0,20 nS) ─────────────────────┐
  − A  ────►│  Σ corrientes: I + sello + ruido − A − D − E                                             │──► V_zona ──┐
  − D  ────►│                                                                                          │             │
  − E  ────►│            gc 1,30 / 1,75 / 2,25 nS  (0,77 / 0,57 / 0,45 GΩ)   a 40 / 50 / 60 pA          │             │
            └──────────────────────────────┬───────────────────────────────────────────────────────────┘             │
                                           │                                                                          │
                              ┌────────────▼────────────┐                                                             │
                              │ RESTO (árbol) C2 581 pF, │  τ 66 ms (fuga 8,8 nS)                                     │
                              │ ⚪ hoy sin entradas      │                                                             │
                              └─────────────────────────┘                                                             │
                                                                                                                       ▼
                         θ(t) = θ0 + F(V,t) + C(V,t)         ┌────────────── COMPARADOR ──────────────┐
  θ0 = V0 + dist (−44…−38, calibrado con Seki) ─────────────►│  ¿V_zona ≥ θ ?  →  DISPARO (evento)     │──► disparos
  F: h → h∞(V), 7 ms / 3,8 ms ───────────────────────────────►│                                        │
  C: s → s∞(V), entra 3,58 s, sale 0,23 s (80 %) y 5,1 s ────►└───────────────┬────────────────────────┘
                                                                              │ cada disparo
       ┌──────────────────────────────────────────────────────────────────────┼───────────────────────────────┐
       │ zona ← V_soma − 4,6 mV (BAJÓN 🟢) y 2 ms refractaria; vuelve en ≈ 5 ms │                               │
       │ soma ← soma − 1,5 mV (HUELLA ⚪); vuelve en ≈ 5 ms                     │                               │
       │ A: Ca += 1 (se va con 150 ms) → g_A = gA·Ca/(10 + Ca), contra EK        │  realimentación NEGATIVA       │
       │ D: Na += 1 (se va con 7 s)   → corriente de bomba ≈ 0,07 mV por disparo │  rápida (A) y lenta (D)        │
       │ F: 1 ms a +20 mV → h baja un 13 % del camino (se recupera en 3,8 ms)    │                               │
       │ C: 1 ms a +20 mV → s × 0,99972 (casi nada)                             │                               │
       │ E: 1 ms a +20 mV → inactiva un 2 % del camino                          │                               │
       └─────────────────────────────────────────────────────────────────────────────────────────────────────┘

  Soma aparte (lo que ve el electrodo): copia COMPLETA de las dos partes con las MISMAS corrientes y conductancias;
  no tiene umbral ni reinicio; solo recibe la huella. Entre disparos, zona = soma.
```

**Cómo leerlo como un circuito.** El nodo cercano es un condensador de 13,5 pF que ve, hacia tierra, su fuga (0,20 nS), el sello (0,67 nS a 50 pA) y la unión con el árbol (1,75 nS). Total ≈ 2,6 nS → **τ rápida ≈ 5 ms**. El árbol es otro condensador, 43 veces más grande, que se carga con **τ ≈ 63 ms**. El umbral no es un número fijo: es la salida de dos filtros de primer orden (F y C) cuya entrada es el voltaje de la zona.

---

## 3. Constantes de tiempo y ganancias (tabla de taller)

| Bloque | Qué lo mueve | τ | Ganancia (cuánto empuja) | Signo | Origen |
|---|---|---|---|---|---|
| Nodo cercano (modo rápido) | corrientes | **5,1 ms** (4,1–6,6 según el escalón) | se lleva **19,0 de los 21,4 mV** del escalón | — | 🔧 de C, gc y sello |
| Árbol (modo lento) | corrientes | **62,6 ms** | los 2,4 mV restantes | — | 🔧 |
| F (sodio rápido) | voltaje | entra 7 ms, sale 3,8 ms | θ +1,7 mV a −45,3; **+11,5 a −23,6**; tope +12,6 | sube θ | 🟢/⚪ Wang 2013 |
| C de uso (sodio lento) | voltaje | entra **3,58 s**, sale 0,23 s (80 %) y 5,1 s | θ +2,3–3,1 a −45,3; en la meseta **+3,1 (0,3 s) → +5,3 (2 s) → +10,4 (6 s)**, tope +20,1 | sube θ | 🟢 Wang 2013 (ovocito, a −10 mV) |
| C por disparo | disparos | — | **0,0014 mV por disparo** (100 disparos ≈ 0,14 mV) | sube θ | 🔧 msDisparo 1 ms / 3,58 s |
| A (SK), 2 nS | disparos | 150 ms | 1 disparo: 13,5 pA → **−5,2 mV en 5 ms, −5,9 en estado estacionario** (3C) | baja V | ⚪ cinética del motor; A 🔧 calibrada con Seki |
| A en régimen | frecuencia | 150 ms | **≈ 0,9 mV por Hz** (2 nS) · 1,4 mV/Hz (3 nS) hasta ≈ 10 Hz | baja V | 🔧 |
| D (bomba) | disparos | **7 s** | **0,07 mV por disparo** (0,05 en la 3C con el sello) | baja V | 🟡 Pulver y Griffith 2010 (larva); los 7 s ⚪ |
| E (Shaker), 0,55 nS | voltaje | 45 / 115 ms | 0,014 nS abiertos a −45,3; **≈ 0 a −23,6** | baja V | 🟢/⚪ |
| Bajón | disparos | ≈ 5 ms | 4,6 mV × 5 ms = **24 mV·ms** | baja la zona | 🟢 Seki 2010 |
| Huella | disparos | ≈ 5 ms | 1,5 mV en el soma | baja el soma | ⚪ |
| Sello | voltaje del soma | (lazo de 1 ms) | 0,53–0,80 nS hacia 0 mV | tira hacia 0 | ⚪ deducción de Alberto |
| Ruido OU | — | 40 ms | sd ≈ 1,7 mV en la meseta | ± | 🔧 calibrado con D6 |

**Lectura de la tabla.** Hay un hueco de casi un orden de magnitud entre 150 ms (A) y 3,6 s (C), y en ese hueco no hay ninguna realimentación que cuente disparos con fuerza. Las dos piezas lentas son, una, solo de voltaje (C) y, otra, casi muda (D).

---

## 4. Cuentas de servilleta por protocolo (solo el modelo)

### 4.1 Protocolo de la 3C (sello hacia 0 mV, escalón de 50 pA; umbral base −42, C de uso, A 2 nS)

**Antes del escalón (−45,3 mV).**
- θ = −42 + F 1,7 + C 2,3 (tras 8 s de sostenimiento; 2,65 en equilibrio) ≈ **−38,0 mV**.
- Margen: 7,3 mV por encima del voltaje. Con un ruido de sd 1,2–1,6 mV son ≈ 5 sd: no dispara antes del escalón.

**Al empezar el escalón: una carrera entre dos filtros de primer orden.**
- El voltaje sube 19 mV con τ ≈ 5 ms; F sube θ ≈ 10 mV con τ 7 ms.
- Gana el voltaje: a los ≈ 5 ms la zona está en ≈ −33 mV y θ en ≈ −34. El cruce sale en pocos ms (es lo que ya vio el banco en D-1).
- **Conclusión de taller:** mientras F sea más lento que el nodo cercano (7 ms frente a 5 ms), el primer disparo sale «al instante» casi con cualquier umbral base. Es un problema de **orden de constantes de tiempo**, no de unos mV de umbral.

**En la meseta (sin disparos estaría en −23,6).** Umbral efectivo del modelo (base −42, de uso):

| t | 0,05 s | 0,3 s | 1 s | 2 s | 4 s | 6 s |
|---|---|---|---|---|---|---|
| θ (mV) | −27,7 | −27,4 | −26,5 | −25,2 | −22,6 | −20,1 |

- El margen θ − V pasa de ≈ −4 mV (por debajo: dispara seguido) a ≈ +3,5 mV a los 6 s.
- A cierra el lazo: con una ganancia de ≈ 0,9 mV por Hz, la frecuencia queda en f ≈ (V − θ)/0,9.
- **Comprobado en el motor sin ruido** (`ahp_A.log`): 19 disparos en 3 s, a 3 · 9 · 98 · 192 · 293 · 400 · 512 · 629 · 752 · 882 · 1019 · 1164 … ms, y el último a 2 655 ms. El soma queda en −30…−33 mV, no en −23,6: A lo sujeta ≈ 9 mV más abajo. Sin A, 140 disparos (≈ 47 Hz).
- La bomba, a los 3 s, vale 0,97 mV; C, 5,96 mV; zona − θ, −0,24 mV: el modelo queda en el filo, y con ruido sigue disparando.

### 4.2 Protocolo de Seki (sin sello, pulsos de 3 s cada 11 s, partida −63,8)

Cuánto sube θ por pieza según el potencial de base del pulso (corregido −13,8; C de uso con base −42; C absoluta al lado):

| Base sin corregir (corregida) | F∞ | C a 0,2 s | C a 2 s | C a 3 s | C en equilibrio | C absoluta a 2 s |
|---|---|---|---|---|---|---|
| −35 (−48,8) | 0,9 | 0,05 | 0,56 | 0,76 | 1,4 | 0,72 |
| −30 (−43,8) | 2,2 | 0,12 | 1,16 | 1,61 | 3,3 | 1,35 |
| −25 (−38,8) | 4,6 | 0,19 | 1,84 | 2,63 | 6,4 | 2,02 |
| −20 (−33,8) | 7,5 | 0,23 | 2,34 | 3,43 | 10,5 | 2,52 |
| −15 (−28,8) | 10,0 | 0,25 | 2,60 | 3,86 | 15,1 | 2,81 |

(mV de subida del umbral)

- **C a 2 s aporta solo 0,6–2,8 mV en todo el margen de Seki**: con 3,58 s de entrada no le da tiempo.
- **A en Seki** (−39 mV, fuerza de empuje 46 mV): 0,8 mV por Hz con 2 nS.
- **D en Seki:** 10 disparos al principio dejan ≈ 0,6 mV, que bajan a 0,5 mV a los 2 s.
- **Memoria entre pulsos (11 s):** la bomba conserva el 21 % (τ 7 s) o el 48–58 % (τ 15–20 s); C, el 2 %; A, nada. **Solo la bomba lleva historia de un pulso al siguiente.**

### 4.3 Cuánto sube el umbral cada pieza, en una frase

- **F:** +10 mV en 10–20 ms y luego quieto. Es un seguidor del voltaje.
- **C:** +1,3 mV/s en la meseta de la 3C, y +0,6–1,3 mV/s en Seki. Sigue al voltaje con 3,6 s y no cuenta disparos.
- **A:** baja el voltaje 5 mV por disparo durante 150 ms (no sube θ).
- **D:** 0,05–0,07 mV por disparo, con 7 s de memoria.
- **Bajón y huella:** ≈ 5 ms. No pintan nada por encima de 20 ms (cuadra con el diagnóstico del banco, ronda 5 §2).

---

## 5. Revisión de taller: unidades, pasos, condiciones iniciales y coherencia física

### 5.1 Lo que está BIEN (comprobado)

- **Unidades.**
  - rho = nS × MΩ / 1000 (adimensional) ✔.
  - gxa = x · 1000 / R → nS ✔.
  - Bomba: ip (mV) · 1000 / R (MΩ) → pA ✔.
  - Sello: 1000 · (0 − V) / Rs → pA ✔.
  - La respuesta a −13,4 pA en la meseta da −5,75 mV ≈ 13,4 × 0,435 GΩ = 5,8 mV ✔ (la R efectiva con el sello es 435 MΩ).
- **Paso de integración.**
  - dt 0,05 ms frente a la τ más rápida (≈ 4–5 ms): dt/τ ≈ 0,01.
  - Para la zona, regla del trapecio; para el soma, Euler implícito. La diferencia entre las dos copias es ≈ dt/2τ × amplitud ≈ 0,1 mV en el transitorio, y 0 en estado estacionario: despreciable.
  - Paso del cruce del umbral: la pendiente máxima es ≈ 3,7 mV/ms, así que se pasa como mucho ≈ 0,2 mV del umbral. Despreciable.
- **Lazo del banco cada 1 ms** (sello, ruido y fuga se recalculan cada ms y quedan fijos 20 pasos):
  - sello 0,67 nS sobre 13,5 pF → τ del lazo ≈ 20 ms ≫ 1 ms: estable, error < 5 %;
  - ruido con memoria de 40 ms: muestreo de 1 ms correcto.
- **Condiciones iniciales.**
  - 8 s de sostenimiento en −45,3 llevan a C al 89 % de su equilibrio (subeC 2,3 frente a 2,65): 0,35 mV, por debajo del ruido. Ya estaba declarado (PLAN §11.5).
  - Ojo: con las curvas lentas de cucaracha (10–30 s) los 8 s NO bastan; también estaba declarado.
  - Bomba, calcio y F parten de 0 o del reposo, y antes del escalón no hay disparos (D2): correcto.
  - El ruido OU parte de su distribución estacionaria ✔.
- **Refractario:** el árbol de la zona se congela 2 ms por disparo. A 10 Hz es el 2 % del tiempo y no afecta a lo lento.

### 5.2 Avisos (no son errores de código; son cosas que pesan en las conclusiones)

**(a) Orden de magnitud: el aislamiento del árbol no tiene respaldo físico.** 🔧/⚪
- Con R de cuerda 613 MΩ, C total 595 pF y τ 66 ms, una célula **isopotencial** tendría R = τ/C = **111 MΩ**, no 613. Para que el electrodo vea 613 MΩ, el modelo esconde el árbol detrás de **gc ≈ 1,75 nS = 0,57 GΩ** (0,45–0,77 GΩ según el escalón).
- La anatomía da **32–82 MΩ** para el neurito de 60 µm (PLAN §10.24): un factor ≈ 10 menos.
- Teoría de cable: con Rm = τ/Cm = 66 kΩ·cm², la longitud característica de una rama de 0,2–1 µm es λ ≈ **330–1 300 µm**, frente a un lóbulo de ≈ 100 µm. **Un árbol pasivo así sería casi isopotencial**: no puede quedar «a 0,57 GΩ» del soma.
- El dato que obliga al aislamiento es D4 (subida rápida). Isopotencial, con τ 365 ms (o 259 ms con el sello), a los 50 ms solo habría subido el 18 %; la real sube ≈ 80 %.
- **Lo que esto dice:** R 605, C2 581 y τ 66 no pueden ser ciertos a la vez en un árbol pasivo. Haría falta que se cumpla alguna de estas:
  - la capacidad que ve el soma es mucho menor (≈ 100 pF, isopotencial con τ 66: cuadra con D4 y R);
  - la τ es mucho más larga;
  - hay conductancias activas que acortan la respuesta.
- **No propongo cambiarlo** (es decisión de Alberto, MISION §3). Lo señalo porque decide **dónde actúan** A, D y el ruido: hoy actúan sobre un nodo de 13,5 pF y 2,6 nS, y con un soma isopotencial de ≈ 100 pF el AHP de cada disparo tendría la misma amplitud final pero 5–10 veces más lento. Para el biólogo y el director.

**(b) D5 no acota A por cómo dispara el modelo, no porque D5 sea débil.** 🔧
- D5 = media 100–300 ms después del disparo − media 150–30 ms antes.
- En el modelo los disparos van seguidos a ≈ 100–150 ms (= τCa; `ahp_A.log`). La ventana «antes» ya lleva el AHP del disparo anterior, así que D5 ≈ 0 con cualquier A (banco: +0,3 … −0,3 con A 1–5).
- Con disparos AISLADOS (como en la real: intervalos de 0,13–1,9 s), A 2 nS daría un AHP de ≈ 5 mV de pico y ≈ −1,5 mV de media en la ventana de D5.
- **Consecuencia:** D5 sería una buena medida de la amplitud del AHP de un disparo si el modelo disparase con el patrón de la real. Cuando el patrón se arregle, D5 volverá a discriminar.
- D5 está gastada (CAL usada). No la uso para nada; es solo para que no se descarte como dato «sin poder».

**(c) Dos mandos en uno: con la C de uso, el umbral base mueve también la curva de C.** 🔧
- En la variante de uso, V½ de C = umbral base − 1,75 mV. Calibrar el umbral base con Seki desplaza a la vez el umbral y la curva de inactivación lenta.
- Ejemplo: con el umbral a +100 (para que no dispare), C desaparece del todo (`ahp_A.log`: subeC 0,00 a 1 y 3 s).
- La variante absoluta no tiene este acoplamiento. Es una razón de taller para preferir la absoluta, o para informar siempre las dos (como ya se hace).

**(d) C no depende del uso.** 🔧
- Cada disparo pone 1 ms a +20 mV con entrada de 3,58 s: 0,0014 mV de θ por disparo.
- Físicamente es razonable: la entrada lenta a voltajes altos es de segundos, y un disparo dura 1–2 ms.
- **Consecuencia:** una «inactivación lenta del sodio dependiente del uso» no puede silenciar una célula tras 10–20 disparos. Necesita cientos. La inactivación lenta solo actúa por el tiempo que la célula pasa despolarizada por debajo del umbral.

**(e) La ganancia de la bomba no está acotada físicamente, y el margen ×0,5–×2 de H12 es estrecho.** 🔧/⚪
- Una cuenta física de la ganancia por disparo: γ ≈ R · Q_Na / (3 · τ_bomba), con Q_Na = eficiencia × capacidad que dispara × 100 mV.

| Capacidad que dispara | γ (mV por disparo) |
|---|---|
| 15 pF (solo el segmento y el soma) | 0,03–0,13 |
| 50 pF | 0,09–0,44 |
| 150 pF | 0,27–1,3 |
| 595 pF (todo el árbol) | 1,0–5,2 |

- (τ de la bomba 7–15 s; eficiencia 1,3–3.)
- El 0,07 de la larva cae en el extremo bajo. **La ganancia en la Full depende de cuánta membrana invade el disparo, y eso no está medido.** Abarca dos órdenes de magnitud.
- Con ×0,5–×2 (0,035–0,14 mV), la bomba deja ≤ 1,4 mV en Seki: **el resultado de H12 quedaría decidido por el margen elegido, no por la prueba.**

**(f) Nada más grave.** No he visto errores de signo, de unidades ni de orden de magnitud en el banco (`banco_full.js`, `banco_seki.js`, `pob.js`): la réplica de Seki (pulsos de 3 s cada 11 s, 8 s de asentamiento, sin sello, EK −84,9) es coherente con los métodos.

---

## 6. Qué significa para el equipo (sin decidir nada)

- **El generador del modelo tiene dos escalas de tiempo que cuentan disparos: 5 ms (bajón) y 150 ms (A).** No tiene ninguna fuerte entre 0,3 y 5 s. Lo lento (C) solo mira el voltaje. La revisión 24 ya dedujo de Seki que hacen falta dos escalas de adaptación; la tabla del §3 dice dónde está el hueco: **entre ≈ 0,3 s y ≈ 5 s, y dependiente de los disparos o del voltaje subumbral.**
- **El primer disparo «al instante» es una carrera de constantes de tiempo** (nodo 5 ms frente a F 7 ms). Cualquier arreglo que no cambie ese orden (o la amplitud del salto rápido, que viene de la estructura de dos partes del aviso (a)) seguirá perdiendo la carrera.
- Propuesta de diagnóstico para la adaptación lenta: `informes/ingenieria-diagnostico.md`.
