# M3 · 0.5 · Las reglas de cálculo, como código

*Matemático, 28/11/2026. Sin simular: todo con archivos ya guardados, con `nice` y `timeout`. Origen de cada σ: `informes/m3-tolerancias.md`.*

**Siglas.** z: cuántos errores separan al modelo del dato. σ: desviación típica (DE). IC 95 %: intervalo de confianza del 95 %. Bootstrap: remuestrear las semillas para estimar el IC. **Emparejado:** remuestrear LAS MISMAS semillas en los dos candidatos y dar el IC de la diferencia. Wilson: intervalo para una proporción (cuántas semillas de n cumplen un sí/no).

## 1. Qué hay (todo en `banco/m3/`, salvo las dos puntuaciones)

| Archivo | Qué hace |
|---|---|
| `tolerancias.json` | σ_dato y umbrales de cada exigencia. **Nada cableado en el código.** Lo lee `juicio.js`. Su huella sha256 va en cada salida |
| `juicio.js` | La regla z de MISION §2.1: `zValor` (σ_modelo = DE/√n), `zRecuento` (σ_dato = max(1, √real)), `zProporcion` (sí/no, z de Wilson), `zBanda` (A2-g), estados CUMPLE / SIN DECIDIR / FALLA, exceso = max(0, \|z\| − 2) **sin recorte** (solo lo infinito o no medible vale \|z\| = 10; MISION §9, M3-03) |
| `bootstrap.js` | **El único guion de intervalos.** `emparejado()` y `simple()`, 2 000 remuestreos, IC oficial «básico» (corrige el sesgo hacia arriba de la D remuestreada); da también percentiles y BC. Orden suelta para la D. Sustituye a `banco/m2/d_bootstrap.js` y `matematicas/bootstrap_D.js` (marcados como HISTORIA en su primera línea) |
| `elegir.js` | MISION §2.2: bloques A → B-fiel → C → D, diferencia emparejada con su IC, empate final por menos parámetros ⚪. Lee un expediente por candidato y escribe `banco/registros/m3/eleccion_<fecha>[_etiqueta].json` (orden, commit, huellas de código, de las tolerancias y de cada archivo leído) |
| `juguetes_m3.js` | La prueba de los juguetes (33 comprobaciones). Ver §3 |
| `expedientes/v2_*.json` | Expedientes de prueba con los JSON de la v2 (B es B-ΔV: **no valen para la Fase 3**) |
| `banco/f3/puntuacion_directa.js` | + `rasgosM3()` (R1–R8 con la regla z, B-fiel y B-ΔV) y `ramaFase1()` (decisión de rama de la Fase 1). Opciones nuevas `--m3 fiel\|dV` y `--patron`. **`puntuar()` (la D) no cambia** |
| `banco/f3/puntuacion_red.js` | + `prepararA_m3()` y `bloqueA_m3()` (A1, A2-r, A2-m, A2-g). La salida lleva **siempre**: el desglose célula a célula, las medidas A4 2–5, la orden exacta y la lista de archivos (y su sha256 en el JSON). Lo de la misión 2 sigue igual debajo (historia) |

## 2. Cómo calcula cada cosa (decisiones mías, con su porqué)

1. **Sí/no por semilla (A1, A2-r, R1, R7):** z = (p̂ − p0)/√(p0(1 − p0)/n), y solo cuenta quedarse corto. Es la regla de Wilson: |z| ≤ 2 quiere decir que p0 está dentro del intervalo de Wilson al nivel 2. Ejemplos con p0 = 0,95 y 20 semillas: 19/20 CUMPLE, 17/20 SIN DECIDIR, 15/20 FALLA. Ojo: con 3 semillas un sí/no casi nunca falla (0/3 frente a p0 = 0,5 da z = −1,7). Es honrado (3 semillas no bastan) y por eso la elección final va con 20.
2. **«Cada una de las 4 Full» (A1, A2-r):** se juzga cada célula y vale **la peor**. Se dice cuál es.
3. **A2-m:** el valor es el pico de la curva de la media (células × semillas juntas, como S6E). σ_modelo = max(DE del pico por semilla/√n, Poisson). Reproduce el 98,6 y el 84,0 Hz de la v2.
4. **A2-g:** cociente pico(115447)/pico(media de las otras 3). Su error sale por el método delta con la covarianza entre semillas, porque las dos cosas salen de las mismas semillas.
5. **R3 sin disparos:** si una semilla no dispara, su primer disparo cuenta como el final del escalón (censurado). Así un modelo callado falla R3 y no desaparece de la media.
6. **R5:** disparos tras la **mitad** del escalón frente a **2** (σ = √2), la letra de MISION §2.1 con el dato corregido del lector (MISION §9, decisión M3-03). Hasta M3-03 contaba tras el tercio frente a 4.
7. **R6 sin altura medible** en más de la mitad de las semillas: FALLA (|z| = 10). Lo mismo **R3** si más de la mitad de las semillas no dispara (sin eso, el primer disparo «censurado» con DE 0 daba z ≈ 290).
8. **Bloque B con varias condiciones** (manera a/b × 100/125 pA a la duración oficial): vale la **media** de los excesos de las condiciones del expediente (escrito en MISION §9, decisión M3-03). Es la medida justa de «se parece a la 3C con el protocolo», porque no sabemos con qué corriente se registró. La decisión de rama de la Fase 1 es otra cosa («al menos una manera y una corriente»): esa la calcula `ramaFase1()` por condición.
9. **Bloque D:** la distancia D tal cual (raíz de la media de z²), no un exceso (escrito en MISION §9, decisión M3-03). El exceso max(0, D − 2) daría la misma diferencia cuando las dos D pasan de 2 y borraría la información cuando no. D solo desempata.
10. **Intervalo oficial = básico.** Al remuestrear semillas repetidas baja la dispersión del modelo y suben las z: la D remuestreada sale sesgada hacia arriba (02 §3.9). El básico [2θ̂ − q97,5 ; 2θ̂ − q2,5] lo corrige. Se dan también los percentiles (para comparar con los jueces) y el BC.
11. **Menos de 3 semillas comunes en un bloque:** el bloque no decide y el veredicto es INCOMPLETO (MISION §4.7). Un expediente con B que no es B-fiel, o sin los cuatro bloques, deja marcado «NO VALE PARA LA FASE 3».
12. **Decisión de rama de la Fase 1** (`ramaFase1`, con MISION §9 / M3-03): R1 por mayoría; R4 y R6 con la mediana en la z. **R7:** con 3 semillas, sí si lo cumplen 2 o 3; **SIN DECIDIR si lo cumple 1**; no si 0. Con 6 (tras ampliar una vez), sí si lo cumplen ≥ 3. Veredicto: NO PASA si R1 no, R7 no, o R4/R6 FALLAN; PASA si todo cumple; si queda algo SIN DECIDIR (R4, R6 o R7) → con 3 semillas «SIN DECIDIR» (3 semillas más, las mismas en todos, una vez); con 6, «NO PASA (por poco)» (con 6 se decide; SIN DECIDIR cuenta como falla por poco, MISION §2.1).
13. **Sin recorte de |z|** (MISION §9, M3-03; revisión C2): recortar a 10 podía invertir una elección (un fallo de z −50 frente a dos de z −7). Ahora solo vale |z| = 10 lo infinito (σ = 0) o lo no medible.
14. **R7 con menos de 6 semillas en `rasgosM3`** (revisión C3): con 3 semillas, 0/3 da z = −1,73 («cumple» por la regla de Wilson). Por eso ahí R7 se marca **«informativo, no decide»** y no entra en el exceso del bloque B. La rama usa `ramaFase1`, no esto.
15. **A2-r con 20 Hz** (MISION §9, M3-03), misma Hanning de 150 ms. La salida enseña también A2-r con 40 Hz y A2-g con la banda 30 %–100 % (sensibilidad), los dos **solo informan**.

## 3. Juguetes: la orden para el revisor

```
cd ~/jarvis-hud/fly/fusion/ln/equipo
nice -n 10 timeout 900 ~/.local/opt/node/bin/node banco/m3/juguetes_m3.js              # ≈ 25 s; tiene que acabar en «TODO BIEN: 33 bien, 0 mal»
nice -n 15 timeout 900 ~/.local/opt/node/bin/node banco/m3/juguetes_m3.js --cobertura  # + falsos «gana» sin diferencia real (≈ 1–2 min)
```

Qué comprueba (resultado de hoy, con las tolerancias del lector: **33 bien, 0 mal**):
1. **`juicio.js` con cuentas a mano:** z, σ de recuento, Wilson de 18/20 = [0,699; 0,972], proporciones, bandas, excesos.
2. **Los tres juguetes de la 3C** (perfecto, 1 disparo, 40 disparos; familias A, B, C), con 3 s y 6 s, en B-fiel y B-ΔV: exceso perfecto 0 < 1 disparo (3,95–14,4) < 40 disparos (15,7–28). El perfecto CUMPLE los 8. Decisión de rama con 3 semillas: el perfecto PASA, y el de 1 disparo, el de 40 y el callado NO PASAN. `puntuar()` sigue dando D(V6) = 2,444 y D(V9-A) = 2,339.
3. **Cuatro juguetes de la red:** «perfecta» con exceso 0. «Muda» (la 115447 no responde): **A2-m CUMPLE (la media engaña)**, pero A2-r y A2-g FALLAN y el desglose señala la 115447. «Reposo» (+5 Hz): A1 FALLA. «Interruptor» (cada Full 150 Hz o nada): A2-r FALLA.
4. **Dos comparaciones emparejadas** (20 semillas con azar común entre candidatos): (a) con diferencia real (8 frente a 14 disparos): D(X) − D(Y) = −0,313 [−0,461 a −0,184], gana X; (b) sin diferencia: −0,009 [−0,09 a 0,065], empate. `elegir.js` con expedientes de juguete: con diferencia real gana el bueno en el bloque D aunque tenga más ⚪; con el mismo modelo dos veces empata en B y D y decide la sencillez.
5. **Los jueces, con los JSON de la v2** (§4).
6. **Cobertura** (`--cobertura`, 34.ª comprobación): 100 pares sin diferencia real → **8 de 100** falsos «gana» (lo esperado es 5; con 100 repeticiones, 8 es compatible: P(≥ 8 | 5 %) ≈ 0,13). El IC básico con 20 semillas es, como mucho, un poco optimista; por eso la elección final no se hace con menos de 20.

## 4. Resultado: el D emparejado de la v2

`node banco/m3/bootstrap.js D <f2c V6> <f2c V9-A> --dur 3` (semillas 1–20, comunes a los dos):

| | D(V6) − D(V9-A) | IC 95 % | ¿Contiene el 0? |
|---|---|---|---|
| Jueces (02-juez-matematico-d.js) | +0,105 | [0,046 – 0,203] (percentiles) | no |
| **Aquí, percentiles** | **+0,105** | **[0,046 – 0,203]** (idéntico) | no |
| **Aquí, básico (el oficial)** | +0,105 | **[0,007 – 0,164]** | no |
| Aquí, BC | +0,105 | [0,040 – 0,196] | no |
| Sin emparejar (el error de la misión 2) | — | V6 [2,20–3,16] y V9-A [2,11–3,08] se solapan | «empate» falso |

**V9-A está más cerca de la 3C (B-ΔV) que el finalista, y no es por azar** (P = 0,9995). Con el intervalo oficial la ventaja es menor (el borde bajo queda en 0,007), pero sigue sin contener el 0.

**`elegir.js` con la v2** (prueba, `banco/registros/m3/eleccion_20261128-174420_v2-prueba.json`; bloques A, B-ΔV y D; sin C):
- **Bloque A** (19 semillas comunes): V6 10,04 y V9-A 10,87 → −0,83 [−7,7 a 4,8]: **no decide**. En los dos: A1 CUMPLE, A2-m CUMPLE (97,5 Hz z = +1,07; 81,1 Hz z = −0,19, con σ_dato 9), **A2-r FALLA** (la 115447 responde en 2 de 19: z = −11,5) y **A2-g FALLA** (cociente 0,11 y 0,09).
- **Bloque B** (B-ΔV, que no es B-fiel): V6 18,1 y V9-A 15,9 → +2,21 [1,78 a 2,57]: **gana V9-A**. Este bloque no vale para la misión 3: hay que repetirlo con B-fiel en la Fase 1.
- En los dos fallan R3 (primer disparo demasiado pronto), R4 (V6 z = +5,4; V9-A +3,3), R7 y R8; R1, R2, R5 y R6 cumplen.

## 5. Para el director (y para MISION §9)

1. **R4 con σ = √8 no puede refutar por sí solo 0–2 disparos** (1 disparo frente a 8: z = −2,5, SIN DECIDIR). Es la regla de la misión. La decisión de rama sigue funcionando, porque un modelo con 0–2 disparos falla R6 o R7. Pero «la tumba que dé ≥ 4» no se puede leer solo con R4.
2. «Un solo barrido» (lector): en R3 y R8 la salida da también `z_un_barrido_informa` (con la DE del modelo). No decide.
3. A2-r a 20 Hz, R5 tras la mitad, R7 «sin decidir», sin recorte de |z|: **hechos** (M3-03). 50 pA es una condición más del expediente (la corre el banco).
4. Pendiente (informa, no decide): A2-m con un desfase al azar de ± 40 ms por célula (lector §2.4).
5. **Predicción de la prueba decisiva:** nota `n-20261128-1745-matematico-prediccion-bfiel` en la pizarra. Con las cuentas del ingeniero (`informes/m3-estado-estacionario.md`, 23 % del sodio en la zona) espero una ráfaga corta al principio: finalista 6 / 8 / 1 / 3 disparos (b 100, b 125, a 100, a 125 pA). R7 falla en todos los TEH1 → **NO PASA → Fase 2B** (probabilidad ≈ 0,9). Me tumba que un TEH1 dé ≥ 2 disparos en la segunda mitad (mediana), que el finalista dé ≤ 1 en las dos corrientes de la manera b, o una altura mediana ≥ 25 mV.
