# Fase 2 · Arquitectura del motor dedicado de la Full (ingeniero)

*22/11/2026. Encargo del director (PLAN §13). Es el DISEÑO: el código lo escribe el técnico. Leído: motor real `~/jarvis-hud/lab/motor/flybrain-real.js` (solo lectura, sha f9c40173…), copia del equipo `motor/flybrain-real.js` (1dbde731…), red `fly/fusion/al_noche/replicas.js` + `opciones_al.js` (solo lectura), `motor/igualdad.js`, `informes/mapa-motor.md`, `h1-geometria.md`, `biologia-fase2.md`, `lecturas/geometria-7178.md`, `cable-constantes.md`, `sodio-neuronas.md`.*

*Cuentas mías: `ingenieria/cable_fase2.py` → `cable_fase2.log` (cable con la geometría medida; aritmética pura) y `ingenieria/coste_full2.js` → `coste_full2.log` / `coste_full2_conv*.log` (numérica y coste de una neurona HH de 3 compartimentos, por `banco/turno.sh`, REMOTO=0, en el servidor). Los canales de `coste_full2.js` son GENÉRICOS ⚪: solo sirven para medir el paso de tiempo y el coste, NO son propuesta de valores.*

**Marcas:** 🟢 medido · 🟡 leído de figura · ⚪ supuesto o decisión de diseño · 🔧 cuenta mía.

**Siglas:**
- HH = Hodgkin-Huxley (canales con compuertas que se abren y cierran según el voltaje).
- SIZ = zona donde nace el disparo, al final del tallo.
- Tallo = neurita principal de ≈ 60 µm, sin sinapsis, entre el cuerpo y las ramas.
- RL = Rush-Larsen o Euler exponencial: cada compuerta se avanza con su solución exacta para el voltaje del subpaso.
- CN = Crank-Nicolson (método implícito de segundo orden); EI = Euler implícito (primer orden).
- OU = ruido «con memoria» de los bancos.

**Norma de Alberto (director, 22/11):** el motor dedicado va en **`equipo/motor2/`** (se sincroniza al PC, donde se corren las simulaciones) y las pruebas se lanzan en **tandas de 16 simulaciones como mucho**.

---

## 0. Resumen en ocho frases

1. **Enchufe:** la Full nueva entra en el motor real como un **«tipo de neurona» aparte dentro del mismo bucle**. El motor le pasa lo mismo que ya calcula para ella (corriente sináptica, conductancia inhibidora, uniones, electrodo) y ella le devuelve sus disparos con la **misma llamada `emitir(i, t)`**. Así todo lo de salida (retardo, cansancio, freno presináptico, contadores, oyentes) no se toca.
2. **Tres compartimentos en serie, como la anatomía:** **cuerpo (13,5 pF) — tallo con la SIZ (2,44 pF) — ramas (581,2 pF)**. El electrodo entra en el cuerpo y todas las sinapsis en las ramas. Los canales van donde dice el biólogo: Para (el sodio de la mosca) solo en la SIZ.
3. **Caída lenta cuerpo→SIZ (lo que pidió el biólogo):** con la meseta de la 3C, la SIZ queda **≈ 3 mV por debajo del cuerpo** (margen 1,6–6,0 mV). Esto no es el «pegada al 0,998» de la ronda 3: allí el árbol no colgaba detrás del tallo.
4. **Atenuación del disparo SIZ→cuerpo:** en el cuerpo llega **≈ 0,57 de la altura** que tiene en la SIZ (margen 0,26–0,97, según el Ri, el cuerpo y la anchura del disparo). Con los 25–30 mV medidos en el cuerpo, eso pide un disparo en la SIZ de ≈ 45–55 mV. Es una predicción, no un ajuste.
5. **Integrador:**
   - compuertas con RL;
   - voltajes con CN, con el sistema de 3 compartimentos resuelto en implícito;
   - **subpaso de 0,025 ms solo para la Full**: 4 subpasos por paso de red (0,1 ms) y 2 por paso de banco (0,05 ms).
6. **Error de tiempo medido:** con CN a 0,025 ms el instante del disparo se aparta ≤ 0,02 ms de la referencia (0,0025 ms); con EI, 0,04–0,17 ms. Las dos cifras quedan muy por debajo de la rejilla de la red (0,1 ms).
7. **Coste medido en el servidor:** ≈ 1,2–1,3 µs por neurona y subpaso. Las **8 Full** de la red (lLN2F_a y lLN2F_b) gastan **≈ 0,39 s de CPU por segundo simulado**, frente a decenas de segundos que gasta la red de 3 393 neuronas: **≈ 1 % más**. La memoria es despreciable (kB).
8. **Igualdad:** con la opción apagada, la copia `motor2/` debe dar **bit a bit** lo mismo que el motor real (la prueba `igualdad.js` de siempre). Con la opción encendida no puede haber igualdad, así que se pasa a dos controles:
   - un **modo pasivo equivalente**, que comprueba la fontanería contra la Full actual con < 0,05 mV de diferencia;
   - la **comprobación funcional en red** (reposo ≈ 0 Hz; olor 84–100 Hz), con su regla escrita antes.

---

## 1. Interfaz: cómo vive hoy la Full en el motor real y qué debe respetar el motor dedicado

### 1.1 Lo que la Full RECIBE hoy (motor real, `stepOnce`)

| Entrada | Dónde la calcula el motor | Forma | Dónde entra hoy | Dónde entrará en la Full nueva |
|---|---|---|---|---|
| Sinapsis excitadoras (ACh) | paso 1: `A1, A3, A80` por neurona (pA) | **corriente**: suma de exponenciales (subida 1 ms, caída 3 ms; la lenta de 28 ms solo es de receptor→PN) | parte cercana (13,5 pF) | **ramas** (anatomía, PLAN §10.9) |
| Sinapsis inhibidoras | con `inhibicion` (la red la usa): `GCd/GCr` (cloro, nS), `GBd/GBr` (GABA_B; las LN no lo tienen) | **conductancia**, E = `EClN[i]` (LN −71 mV 🟢) | parte cercana | **ramas**, como conductancia dentro del sistema implícito |
| Inhibición sin `inhibicion` | `A25` (pA, 25 ms) | corriente | parte cercana | ramas (solo bancos antiguos) |
| Uniones eléctricas | paso 1b: `Igap[i]` con el voltaje `vU(i)` (el del soma si hay soma aparte) | corriente constante en el paso | cercana | **ramas**: las uniones están en los glomérulos ⚪, y la Full nueva da como `vU` el voltaje de las ramas. **La 7178 tiene 0 uniones** 🔧 (`electricas-fusion.bin.gz`); hay que comprobar las otras 7 Full al montar |
| Electrodo (bancos: escalón + fuga del sello + ruido OU) | `setCurrent(i, pA)` → `Iext[i]` | corriente constante hasta que se cambie | cercana (y la copia del soma) | **cuerpo** (más `setCurrentEn(i, 'cuerpo'|'siz'|'ramas', pA)` de la copia del equipo) |
| Corriente propia | `Iprop[i]` | constante | cercana | cuerpo (en la Full vale 0) |
| Adaptación A–F, umbral, bajón, huella, reinicio, refractario | `adapt`, `disparo` (huella 1,5 para la clase de la Full, `opciones_al.js`) | abstracciones | zona | **NO se usan**: la Full nueva las sustituye. Si llegan valores para esas neuronas, se ignoran y se dice en `membrana(i)` |

**Ojo con una cifra:** la red de la comprobación (`al_noche/replicas.js`) tiene **3 393 neuronas** (receptores, PN y LN del lóbulo). Las **1 914** son las neuronas que conectan con la Full (H10). Hay **8 Full** en la red (lLN2F_a y lLN2F_b). La lLN2F_a no tiene datos propios y lleva los mismos valores ⚪, como ya hacía `AL_FULL`.

**Paso de red:** `dt` = **0,1 ms** en la red y 0,05 ms en los bancos de la Full aislada. El retardo sináptico es de 1,3 ms y ya está en el anillo del motor.

### 1.2 Lo que la Full ENTREGA hoy

- **Disparos:** `emitir(i, tn)`. Esa llamada hace todo lo de salida:
  - cuenta el disparo;
  - hace el cansancio presináptico (`gastar`);
  - suma a la tasa que usa el freno presináptico de las LN sobre los receptores (`preY1`, porque la Full es una LN de GABA);
  - lo mete en el anillo con su retardo;
  - avisa a los oyentes.

  **El motor dedicado NO duplica nada de esto:** solo llama a `emitir(i, tn)`.
- **Lecturas** (las usan los bancos, la app y las pruebas):
  - `v(i)`: el electrodo, que en la Full nueva es el **cuerpo**;
  - `vZona(i)`: la **SIZ**;
  - `v2(i)`: las **ramas**;
  - `corriente(i)`, `adaptacion(i)` (que pasa a dar el estado de las compuertas), `membrana(i)` (`partes: 3`, con capacidades, uniones y densidades), `spikes`, `reset()`.

### 1.3 Cómo se enchufa (decisión de diseño ⚪, para el técnico)

- **Dos archivos en `equipo/motor2/`:**
  - `flybrain-real.js`: copia del motor real más un gancho;
  - `full2.js`: la neurona dedicada, sin dependencias, que también se puede usar sola en los bancos.
- **Opción nueva** `full2: { idx: [índices], param: {...}, dtSub: 0.025, theta: 0.5 }`. Sin ella, todo como siempre.
- **En `stepOnce`**, antes de las demás ramas:

  `if (F2 && F2.es[i]) { F2.paso(i, t, dt, a1, a3, a80, a25, GCd/GCr…, Iext[i] + Iprop[i], Igap[i]); if (F2.disparo) emitir(i, tn) }`

  Después siguen, igual que ahora, el decaimiento de `A*` y de `GC*` (eso lo hace el motor).
- **Dentro del paso de red,** `full2.paso` da `k = dt/dtSub` subpasos. En cada uno:
  - **Sinapsis:** calcula la corriente y la conductancia **en el punto medio del subpaso con la misma forma exacta del motor**: `a1·e^(−τ/1) + a3·e^(−τ/3) + a80·e^(−τ/28) + a25·e^(−τ/25)` y `GCd·e^(−τ/τd) + GCr·e^(−τ/τr)`, con τ el tiempo desde el principio del paso. No se inventa una forma nueva.
  - **Excitación:** se mantiene como corriente, igual que hoy, con el factor de fuerza de empuje `(E_nic − V)/(E_nic − V0)` que el motor ya aplica en `pasoSoma`, calculado con el voltaje de las ramas. Es una regla existente, no una pieza nueva.
- **Disparo hacia la red:** cruce hacia arriba de la SIZ por **−10 mV**, con histéresis de 10 mV ⚪. Detalles:
  - el instante exacto, interpolado, se guarda para diagnóstico;
  - a la red se le da `tn`, la rejilla de 0,1 ms, igual que a todas las neuronas;
  - si en un paso cupieran dos cruces (con 0,1 ms no puede pasar), se emiten los dos y se avisa.
  - **El banco NO usa este cruce para comparar con la figura:** detecta los disparos en la traza del cuerpo, como el artículo (máximos locales), con el criterio que fije el matemático.
- **Siempre despierta:** las neuronas `full2` no se duermen ni pasan a «relajación». Una neurona HH tiene su propio reposo, que no es exactamente V0, y son 8 neuronas: el ahorro no compensa el riesgo.
- **Reposo e inicio:** al crear el cerebro y en `reset()`, la Full nueva arranca en su **estado estacionario sin entradas**, calculado resolviendo I(V) = 0 con las compuertas en equilibrio. Ese reposo debe salir ≈ −60/−62 mV 🟡 (dato de la 3B): es una comprobación, no se ajusta.
- **Los bancos de la Full aislada** usan `full2.js` directamente, sin red y con `dt` 0,05, o la copia `motor2/` entera. Las dos formas deben dar lo mismo (prueba P0b).

---

## 2. Compartimentos, pasivo e integrador

### 2.1 Tres compartimentos en serie (anatomía medida)

```
 electrodo ─► CUERPO S ──R tallo── SIZ Z ──gZT── RAMAS T ◄─ todas las sinapsis
             13,5 pF    51 MΩ     2,44 pF    (despejada)   581,2 pF
             sin Na     (32–82)   Para,      ⚪            Shal, fuga
             Shal,                Shaker,
             algo de Shab, fuga   Shab, fuga
```

| Pieza | Valor | Origen | Marca |
|---|---|---|---|
| C cuerpo | 13,5 pF | parte cercana en vigor (D4, decisión de Alberto). La bola del soma por geometría da 4,8 pF, y ≈ 7 con el cuello: va **en la prueba de sensibilidad**, no como alternativa elegida | decisión / 🟡 |
| R del tallo (cuerpo–SIZ) | **51 MΩ** (32–82) | Ri × ∫dl/(πr²) con el perfil de radios de FlyWire; Ri 164 (103–266) de las PN de Gouwens 2009 | 🟡 / ⚪ en LN |
| C de la SIZ | 2,44 pF (1,76) | superficie del tallo de 15 a 66 µm × 1 µF/cm² | 🟡 |
| C ramas | 581,2 pF | decisión en vigor | decisión |
| Fuga | **C/66 ms en los tres** (Rm uniforme = 66 kΩ·cm² con Cm 1) | τ 66 ms en vigor | ⚪ prestada |
| gZT (SIZ–ramas) | **se despeja** con D1 −45,3 y ΔV 21,75 (la regla `rTotal`, con `mantener: 'tau'`), igual que hoy | PLAN §10.11 | cálculo |

- **Por qué tres compartimentos y no dos:**
  - el disparo debe nacer en un sitio con su propio voltaje rápido (constante cuerpo–tallo ≈ 0,6–1,5 ms);
  - la altura del disparo en el cuerpo (D14) y la caída lenta hacia la SIZ salen de esa separación.
- **Por qué no más:**
  - el tallo es eléctricamente corto: 0,05 λ en continua y 0,4 λ a 300 Hz 🔧;
  - un solo compartimento reproduce el cable de 30 trozos dentro de ≈ 10 % en el disparo y casi exacto en lo lento (prueba P1c).
- **Para el técnico:**
  - poner la capacidad del tallo en la SIZ (no repartirla entre cuerpo y SIZ), porque Para está al final;
  - el tallo **en serie** (las ramas cuelgan DETRÁS de la SIZ) es la topología de `segmento.enSerie` de la ronda 3b, que ya existe.
- **Aviso que sigue abierto:** la pareja 613 MΩ / 595 pF / τ 66 ms no cuadra con un árbol pasivo (`ingenieria-sistema.md` §5). gZT ≈ 1,2–2,1 nS hace de «cuello» entre la SIZ y el árbol sin dato anatómico. El motor nuevo hereda esa decisión. No la cambio: la cambia un dato.

### 2.2 Las dos cuentas que pidió el biólogo (`ingenieria/cable_fase2.log`; cable de verdad, sin ajustar nada)

**(A) Caída de voltaje LENTO cuerpo→SIZ.**
- Cuando la corriente entra por el cuerpo (electrodo), la que sigue hacia el árbol cruza el tallo y lo deja algo más bajo.
- Cociente (V_SIZ − V0)/(V_cuerpo − V0) en continua:

| Ri (Ω·cm) | gZT 1,19 | gZT 1,64 | gZT 2,13 nS |
|---|---|---|---|
| 103 | 0,959 | 0,947 | 0,935 |
| 164 | 0,936 | **0,918** | 0,900 |
| 266 | 0,900 | 0,873 | 0,847 |

- **En la meseta de la 3C** (cuerpo −23,6 mV, 39,4 mV sobre el reposo), **la SIZ está 1,6–6,0 mV por debajo del cuerpo; central 3,2 mV** (≈ 2,6 mV con los 51 MΩ del perfil de radios real; la cuenta usa un tallo uniforme de 1,4 µm, que da 64 MΩ). La C del cuerpo no influye (es continua).
- **Consecuencia para el sodio** ⚪: a −27 mV la SIZ tiene algo más de sodio disponible que a −23,6, con h∞ de O'Dowd ≈ 0,06 → ≈ 0,09. Es la «carga del árbol» que pedía el biólogo. Lo calcula el modelo solo, no se mete a mano.
- **Con la entrada por las ramas (sinapsis), al revés:** la SIZ va ≈ 0,4–2 % POR ENCIMA del cuerpo y las ramas un 6–23 % por encima. Con el olor, la SIZ ve algo más que el electrodo.

**(B) Atenuación del disparo SIZ→cuerpo** (SIZ fijada con un pulso; cuerpo y tallo pasivos):

| Ri | C cuerpo | semianchura del disparo 0,5 ms | 1,0 ms | 2,0 ms |
|---|---|---|---|---|
| 103 | 13,5 | 0,50 | 0,70 | 0,86 |
| 164 | 13,5 | 0,38 | **0,57** | 0,76 |
| 266 | 13,5 | 0,26 | 0,43 | 0,63 |
| 164 | 4,8 (bola) | 0,64 | 0,82 | 0,93 |

- Lectura: con 25–30 mV medidos en el cuerpo 🟡, la SIZ tendría ≈ 45–55 mV en el caso central, y entre 26 y 115 mV en todo el margen.
- **Es una PREDICCIÓN para la prueba P4 (D14), no un mando:** la altura y la anchura del disparo en la SIZ salen de los canales.
- Con Shal o Shab abiertos en el cuerpo la atenuación sería algo mayor (la cuenta es pasiva).

### 2.3 Integrador

**En cada subpaso de la Full (dtSub):**
1. **Compuertas** (m, h, las dos inactivaciones lentas de Para, n de Shab, a·b de Shaker y Shal, y lo que entre después): **RL** con el voltaje de su compartimento al principio del subpaso, `x ← x∞ + (x − x∞)·e^(−dt/τx)`. Es incondicionalmente estable, así que una τ de 0,05 ms no exige un paso diminuto.
2. **Voltajes:** con las conductancias congeladas en el subpaso, cada compartimento queda `C·dV/dt = −G·V + J + uniones`. Se resuelve el **sistema tridiagonal 3×3** con el **método θ, θ = 0,5 (CN)**. Cuesta unas 15 multiplicaciones. Las conductancias sinápticas (inhibición) entran en G; las corrientes, en J.
3. **Calcio** (solo si entra en el segundo escalón: cac + BK): exponencial exacta.
4. **Disparo:** detección de cruce en la SIZ (§1.3).

**Paso, medido** (`coste_full2_conv80.log`, un disparo con la neurona genérica; referencia CN a 0,0025 ms):

| dtSub (ms) | Error del instante con EI | Error con CN |
|---|---|---|
| 0,1 | 0,28 ms | 0,13 ms |
| 0,05 | 0,13 | 0,06 |
| **0,025** | 0,04 | **0,000** |
| 0,02 | 0,05 | 0,02 |
| 0,01 | 0,013 | 0,002 |

(Con la otra configuración, `coste_full2.log.25pA`: EI 0,17 ms y CN 0,005 ms a 0,025.)

- **Decisión de diseño:** **CN con dtSub = 0,025 ms** (4 subpasos por paso de red y 2 por paso de banco).
- **Reserva:** EI a 0,01 ms, si CN diera oscilaciones con mucho sodio (la SIZ es rígida: con ≈ 100–400 nS de Para, τ ≈ 0,01 ms). La prueba P2 decide con trenes largos; no se elige a ojo.
- **Aviso honrado:** la neurona genérica, con sus números de juguete, se acomoda y da un solo disparo. **Medí el error en UN disparo, no en un tren de 6 s.** Los errores en trenes largos (acumulados por las inactivaciones lentas) los mide P2 con los canales de verdad.

### 2.4 Coste (servidor: 1 CPU AMD EPYC, node 22; tiempo de CPU, el mejor de 3)

| Caso | CPU por neurona y subpaso | CPU por segundo simulado |
|---|---|---|
| 8 Full, dtSub 0,025 | 1,23 µs | **0,39 s** |
| 8 Full, dtSub 0,02 | 1,28 µs | 0,51 s |
| 8 Full, dtSub 0,01 | 1,29 µs | 1,03 s |
| 1 Full, dtSub 0,025 (banco aislado) | 1,34 µs | 0,054 s (6 s de escalón en ≈ 0,3 s) |

- **La red:** `igualdad.log` da 24–29 s por cada 0,5 s simulados de la red de 3 393 neuronas, con la carga incluida. Es decir, del orden de 40–50 s por segundo simulado. **La Full nueva añade ≈ 1 %.**
- **Memoria:** unas 20 cifras por neurona (kB). El proceso de medida usó 24–53 MB en total. No cambia nada frente a los ≈ 240 MB de la red.
- **Si hiciera falta ahorrar** (no hace falta), se tabulan las curvas de las compuertas por voltaje: es lo que gasta (≈ 14 exponenciales por subpaso).
- **Tandas de 16 en el PC:** 16 bancos aislados de 6 s cuestan ≈ 1 s de CPU cada uno. Las 16 réplicas de red, lo que ya cuesta la red.

---

## 3. Cómo se mantiene la comprobación de igualdad

| Nivel | Qué se compara | Criterio | Cuándo |
|---|---|---|---|
| **I0. Apagada = real** | `motor2/flybrain-real.js` con el gancho, sin `full2` y con `full2: {idx: []}`, frente al motor real: `igualdad.js` entero (Full aislada + red «uso» + red «full30») con `MOTOR_COPIA=motor2/flybrain-real.js` | **bit a bit**, IGUALDAD_OK. Más la prueba de que la detecta: un cambio a propósito debe dar IGUALDAD_FALLA | cada vez que se toque el gancho |
| **I1. Fontanería (modo pasivo equivalente)** | `full2` en un modo de prueba: dos compartimentos con las MISMAS C, C2, gc y fuga que la Full actual, sin canales, con todas las entradas en la parte cercana, frente a la Full del motor real sin adaptación ni umbral (dist muy alto). Las mismas entradas: escalón, OU, una neurona que la excita y otra que la inhibe por conductancia, 6 s | voltaje cercano y lejano **< 0,05 mV en cada ms** (solo difieren los integradores: trapecio frente a CN con subpasos) | antes de meter un solo canal |
| **I2. Banco aislado: `full2.js` solo = dentro del motor** | el mismo banco con `full2.js` suelto y con `motor2/` entero (Full sola) | instantes de disparo idénticos (mismas cuentas) | una vez |
| **I3. Red funcional (X4, no ciega)** | `replicas.js` con `MOTOR=motor2/…` y `full2` en las 8 Full, frente a la red de uso | **regla escrita ANTES** en `banco/examen/reglas/` (matemático + director). Propuesta mía: Full en reposo ≤ 1 Hz (≈ 0); pico con olor, con tasa suavizada con ventana de Hanning de 150 ms como S6E, en 84–100 Hz; el resto de la red (PN y LN en reposo y con olor, freno lateral) se **informa** con su diferencia, y se para si alguna población cambia más que la dispersión entre semillas de la red de uso | al final, con un candidato CERRADO; varias semillas en una tanda de ≤ 16 |

- **El motor real no se toca en ningún nivel.**
- Si I3 sale bien, lo que se le enseña a Alberto es el gancho más `full2.js`, con I0 en verde.

---

## 4. Plan de pruebas baratas del montaje (en orden; ninguna mira la 3C ni lo sellado)

Todas son bancos de UNA neurona (salvo P0 e I3). Se lanzan por `banco/turno.sh` en tandas de ≤ 16 en el PC. Cada registro lleva el sha256 de `motor2/full2.js`.

| # | Prueba | Qué demuestra | Criterio (fijado aquí, antes) |
|---|---|---|---|
| **P0** | I0 + I1 + I2 (§3) | gancho y fontanería | bit a bit; < 0,05 mV; idénticos |
| **P1a** | **Pasivo.** Canales a 0; escalones de −10 y +10 pA desde el reposo, en el cuerpo | Rin y las dos constantes (rápida ≈ ms y lenta 66 ms) | Rin = la del cálculo pasivo de 3 compartimentos con < 0,5 %; τ lenta 66 ± 1 ms |
| **P1b** | **Pasivo + sello.** El escalón de la 3C sin Para (la SIZ pasiva) | que la regla `rTotal` nueva deja D1 −45,30 y ΔV 21,75 | ± 0,05 mV (como el OK CONFIG de §10.11) |
| **P1c** | **3 compartimentos frente a cable.** Las dos cuentas del §2.2 con `full2` | que agrupar el tallo en un compartimento no cambia nada | cociente lento ±1 %; atenuación del disparo ±10 % frente a `cable_fase2.log` |
| **P2** | **Convergencia.** dtSub 0,1 · 0,05 · 0,025 · 0,0125 · 0,00625 (referencia), CN y EI; escalones de 50 pA de 6 s y un tren con olor de juguete; dt del motor 0,05 frente a 0,1 | que 0,025 basta y que no hay oscilaciones de CN | mismo número de disparos y error máx. < 0,05 ms en todo el tren; ninguna oscilación > 0,1 mV en la SIZ entre disparos. Si falla: EI a 0,01 |
| **P3** | **Fijación de voltaje simulada, canal a canal** (un compartimento ideal con un solo canal): los MISMOS protocolos de cada fuente. Para: activación por escalones; h∞ con prepulsos de 500 ms (O'Dowd); recuperación con dos pulsos; inactivación lenta con prepulsos de 0–25 s a −10 mV y recuperación (Wang). Shab, Shaker, Shal: los de sus artículos | que el código hace lo que dicen las curvas de entrada (no es biología: es fontanería) | V½ ± 0,5 mV, k ± 0,3 mV, τ ± 3 % y fracciones ± 0,02 frente a la tabla del investigador, **ajustando la salida simulada con el mismo método que el artículo** (Boltzmann, una o dos exponenciales) |
| **P3b** | **La misma fijación, pero en el CUERPO de la neurona entera** | cuánto mentiría un experimento real hecho desde el soma (el sodio está a 51 MΩ) | solo se informa: error de V½ y de τ por fijación imperfecta. Sirve para leer bien los datos de neuronas reales |
| **P4** | **Escalón de corriente.** Desde −45,3 con el sello: 50 pA, 6 s; y la forma de UN disparo | que dispara por sodio, se repolariza y vuelve; altura del disparo en el cuerpo frente a la SIZ | comprobaciones físicas, no dianas: cociente cuerpo/SIZ dentro del margen del §2.2; reposo sin entradas en −60/−62 ± 2 mV 🟡 (se informa); balance de corrientes Σ I = C·dV/dt con error < 0,1 pA |
| **P5** | **Curva f–I.** 0 a 100 pA en pasos de 10, 1 s y 6 s, desde el reposo y con el sello; frecuencia inicial (1.er intervalo) y final (último segundo) | reobase, pendiente, bloqueo por despolarización (dónde se cae) | se informa (cada punto es una simulación: 11 × 2 × 2 = 44, en 3 tandas de ≤ 16). **No se compara con la 3C ni con Seki aquí**: eso es el paso (2)–(3) de PLAN §13.2 con la regla del matemático |
| **P6** | **Robustez.** P4 y P5 con Ri 103/266, C cuerpo 4,8, gZT del margen de 40/60 pA y C SIZ 1,76 | que nada cuelga de un valor exacto | se informa la dispersión; lo que cambie de cualitativo (dispara / no dispara / bloqueo) se apunta como aviso |
| **P7** | **Red de prueba corta** (500 ms, `igualdad.js` parte b con `full2`) | que no revienta, ni en memoria ni en tiempo, y medir el coste real en la red | memoria ≤ 750 MB (el tope de `turno.sh`); coste extra ≤ 5 % |

- **Orden de montaje para el técnico:** P0 → P1 → P3 (cada canal según llega del investigador) → P2 → P4 → P5/P6 → P7.
- Las calibraciones y las dianas (Seki, 3C, el examen sellado, I3) van DESPUÉS y con sus reglas.

---

## 5. Dependencias y avisos (para el director)

1. **La regla del pasivo cambia de forma:** con canales HH, la I(V) estacionaria incluye la corriente de ventana del sodio (m∞³h∞s∞) y los potasios. Por tanto:
   - Rs (el sello) y la R pasiva se despejan DESPUÉS de fijar las densidades de los canales;
   - si una densidad se recalibra, se rehace el pasivo, igual que ya pasaba con E;
   - el técnico debe portar `rPasivaPara` a `full2.js` con la I(V) estacionaria nueva.
2. **La densidad de Para en la SIZ no tiene medida en LN.** Cómo se fija (dato prestado o calibración declarada con Seki) es regla del matemático y del director (PLAN §13.2). El diseño la deja como parámetro por compartimento.
3. **Umbral de cruce −10 mV e histéresis de 10 mV ⚪:** son de contabilidad, no de física. Se comprueba en P4 que cambiarlos a 0/−20 mV no cambia el número de disparos.
4. **Excitación como corriente y no como conductancia:** es lo que hace el motor para TODAS las neuronas. Cambiarlo solo en la Full rompería la comparación con la red. Se queda, con el factor de fuerza de empuje que ya existe.
5. **lLN2F_a** comparte los valores de la lLN2F_b ⚪ (sin datos propios).

---

## 6. Archivos

- Este informe: `equipo/informes/ingenieria-fase2.md`.
- Cuentas de cable: `equipo/ingenieria/cable_fase2.py` → `cable_fase2.log`.
- Numérica y coste: `equipo/ingenieria/coste_full2.js` → `coste_full2.log` (25 pA, coste), `coste_full2.log.25pA` (copia), `coste_full2_conv*.log` (convergencia).
