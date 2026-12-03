# Mapa del motor para la Full aislada

*Técnico, 21/11/2026. Fuente: la COPIA `equipo/motor/flybrain-real.js` (hoy idéntica byte a byte al motor real `lab/motor/flybrain-real.js`). Las líneas citadas son de la copia en su estado del 21/11 a las 23 h. Banco de referencia: `fly/fusion/ln/full_prueba30.js`.*

**Siglas:**
- **Full** = lLN2F_b, neurona 7178 (interneurona local de GABA que llega a casi todo el lóbulo antenal).
- **Zona** = zona de disparo, la variable `V` del motor (la que integra, se compara con el umbral y se reinicia).
- **Soma** = la variable aparte `SOMA`, la que ve el electrodo con la opción `disparo.huella`.
- **Cercana / resto**: las dos partes de la membrana (C = 13,5 pF y C2 = 581 pF).
- **A–F** son las piezas de adaptación:
  - A: potasio activado por calcio, tipo SK;
  - B: potasio KCNQ;
  - C: inactivación lenta del sodio;
  - D: bomba de sodio-potasio;
  - E: potasio rápido Shaker;
  - F: inactivación rápida del sodio.
- **OU** = ruido «con memoria» (Ornstein-Uhlenbeck).

---

## 1. Resumen en cinco frases

1. **El motor NO tiene una zona de disparo separada del soma por un cable.** Lo que llama «zona» y lo que llama «soma» son **dos copias completas e independientes de la misma neurona de dos partes** (cercana 13,5 pF + resto 581 pF). Cada copia tiene su propia parte cercana y su propio resto: `V`/`V2` para la zona y `SOMA`/`SOMA2` para el soma.
2. **Las dos copias reciben exactamente las mismas corrientes**: el electrodo (`setCurrent`, que incluye el ruido y la fuga del sello del banco), las sinapsis, la corriente propia y las mismas conductancias de adaptación. **No hay ninguna corriente que vaya de una a otra.**
3. **Solo se tocan en el disparo:**
   - la zona se reinicia a «voltaje del soma − 4,6 mV» (`bajon`);
   - al soma se le restan 1,5 mV (`huella`).
4. **Por eso la zona va pegada al soma.** Entre disparos obedece las mismas ecuaciones con las mismas entradas. Tras cada disparo vuelve al soma en ≈ 7 ms, que es la constante rápida de la parte cercana. **El ruido de la zona es el MISMO que el del soma**, sin retraso ni filtro.
5. **El umbral, A–F y el reinicio se calculan con el voltaje de la zona.** El electrodo y las uniones eléctricas ven el soma.

---

## 2. La membrana: dos partes (líneas 17–26 de la cabecera, 223–235 y 260–263)

**Ecuaciones** (u = v − V0):

```
C·du1/dt  = −(C/τ)·u1  + gc·(u2 − u1) + I          parte cercana (aquí entran el electrodo, las sinapsis, A–F y el umbral)
C2·du2/dt = −(C2/τ)·u2 + gc·(u1 − u2)              resto (árbol)
```

**gc** no se da como dato: sale de R con `1/R = C/τ + (C2/τ)·gc/(C2/τ + gc)` (línea 232).

Valores en la Full del banco de la prueba 30:

| Valor | Cifra | Qué es |
|---|---|---|
| R | 630 MΩ | resistencia total de entrada |
| C | 13,5 pF | capacidad de la parte cercana |
| C2 | 581,2 pF | capacidad del resto |
| τ | 66 ms | constante de membrana, la misma en las dos partes |
| gc | **1,64 nS** | unión cercana–resto |
| τ rápida | **7,2 ms** | constante de la diferencia u1 − u2 (`b.membrana(0)`) |
| fuga de la cercana | 0,20 nS | C/τ |
| fuga del resto | 8,8 nS | C2/τ |

**Cómo se calcula cada paso:**
- Sin adaptación ni inhibición: forma exacta con los modos «media» y «diferencia» (`avanzaDos`, línea 260).
- Con adaptación (el caso de la Full): regla del trapecio con la conductancia de adaptación constante durante el paso (`pasoAd`, líneas 340–366, rama `esDos`, 347–352).
- Tras un disparo sin bajón, las dos partes vuelven al reposo. **Con bajón, el resto NO se reinicia** (línea 359: `if (esDos && !conBajon(i)) V2[i] = vRe(i)`).

**Simplificación:** la parte cercana (13,5 pF) es a la vez el sitio de las sinapsis, del electrodo, de la adaptación y del umbral. No hay un tercer compartimento.

---

## 3. Corriente del electrodo: `setCurrent` (línea 645)

`setCurrent(i, pA)` escribe `Iext[i]`. Es una corriente **constante hasta que se cambie**.

- Entra en la **parte cercana de la zona**: `avanzaDos` (línea 260), `pasoAd` (líneas 351 y 354) y `pasoInh` (línea 459).
- Entra **también en la parte cercana del soma**: `pasoSoma`, línea 573 (`fuente = … + Iext[i] + …`).

**El banco de la prueba 30 llama a `setCurrent` una vez por ms con:**

```
escalón (50 pA) + ruido OU + 1000·(0 − v_soma)/FUGA
```

La FUGA imita la fuga del sello (deja la célula en −46 mV). Como el ruido y la fuga se recalculan cada ms y se mantienen constantes en ese ms, **ruido y fuga entran idénticos en zona y soma**. La fuga se calcula con el voltaje del SOMA (`b.v(0)`).

**Consecuencia para la hipótesis H1:** hoy no hay forma de que el ruido entre solo en un sitio. `setCurrent` alimenta las dos copias a la vez.

---

## 4. El soma aparte (`disparo.huella`; cabecera 145–155; líneas 245–246, 567–579 y 628)

- **Se crea** si alguna `huella ≥ 0` (línea 246): `SOMA` y, si hay dos partes, `SOMA2` (**un resto propio del soma**).
- **Ecuación** (`pasoSoma`, línea 569): la misma neurona de dos partes, con:
  - las mismas corrientes: electrodo, sinapsis, propia y uniones;
  - la misma conductancia de adaptación `x = xDe(i)`, inhibición y bomba.
  - **Diferencias con la zona:**
    - no tiene umbral, ni reinicio, ni refractario;
    - se integra con Euler implícito (la zona usa el trapecio o la forma exacta);
    - la corriente excitadora se escala con (E_nic − V)/(E_nic − V0) (línea 572). En la Full aislada no hay sinapsis excitadoras, así que esto no interviene.
- **Huella** (`emitir`, línea 567): en cada disparo, `SOMA −= 1,5 mV` de golpe.
  - `SOMA2` no se toca, así que el soma recupera esos 1,5 mV hacia su resto en ≈ 7 ms.
  - **La huella es un escalón instantáneo que se borra en unos ms. No es una corriente que pase de la zona al soma.**
- **Qué ve cada cosa:**
  - `b.v(i)` (electrodo) → `SOMA` (línea 647);
  - `b.vZona(i)` → `V` (línea 648);
  - `b.v2(i)` → `V2`, el resto de la ZONA, no el del soma (línea 649);
  - uniones eléctricas → soma (`vU`, línea 578).
- **Detalles que conviene saber:**
  - La conductancia de E dentro de `pasoSoma` se calcula con el voltaje de la zona, no con el del soma: `xE(i, V[i])` en `xDe`, línea 321. Es pequeña, pero es así.
  - El soma se calcula en el mismo paso, DESPUÉS de la zona (línea 628). El bajón usa el soma del paso anterior.

---

## 5. Umbral, disparo y reinicio (líneas 340–366, 245–256 y 157)

**Condición de disparo** (línea 358):

```
v_zona ≥ V0 + dist + subeUmbral(i) + subeF(i)
```

- V0 + dist = −63 + 23 = **−40 mV** en el banco.
- Con `propia.enResto = 1` se mira el resto de la zona (`V2`). La Full no lo usa.

**Al disparar** (líneas 359–366):
1. `fijaBajon`: `VBaj = SOMA(paso anterior) − 4,6`. Sin soma aparte, sería «voltaje de la zona antes del paso − 4,6».
2. `V = vRe(i)`:
   - con bajón: VBaj;
   - si no, con reinicio: umbral − reinicio;
   - si no: reposo.
3. Refractario `Ref = t + tRef`. En la Full tRef = 0 → **T_REF = 2 ms** ⚪ (anchura del disparo, Seki 2010).
4. Cambios en las piezas:
   - A: calcio + 1;
   - B: un empujón de 1 ms a +20 mV;
   - C y F: un ms de inactivación a +20 mV (`msDisparo` 1 y `vDisparo` 20);
   - D: sodio + 1.
5. `emitir`: se cuenta el disparo y se resta la huella al soma.

**Durante el refractario** (línea 343):
- La zona se queda clavada en el voltaje de reinicio.
- B, C, E y F se relajan hacia ese voltaje.
- **El resto de la zona (`V2`) no se integra en esos 2 ms.** Queda congelado: es una simplificación pequeña.
- El soma sí sigue integrando.

**El disparo no se dibuja:** «integra hasta el umbral, apunta un disparo y vuelve al reinicio».

---

## 6. Piezas de adaptación (cabecera 83–108; líneas 264–326)

Todas se aplican en la **parte cercana de la zona**. La conductancia que producen (x) se copia al soma.

| Pieza | Ecuación | Líneas | Voltaje que usa | Cómo escala |
|---|---|---|---|---|
| A (SK) | g = rho·(1/R)·Ca/(K + Ca), Ca + 1 por disparo, τCa 150 ms | 270–272, 321 | ninguno (cuenta disparos) | **× 1/R**: rho 5 de la tabla × 0,5 del banco |
| B (KCNQ) | g = rho·(1/R)·(w − w_reposo), w → w∞(V) con 79 ms y 1,7 s | 274–281 | zona | × 1/R: rho 1,5 × 0,1 |
| C (sodio lento) | **subeUmbral** = −ka·ln(0,8·Sf + 0,2·Ss), ka 5. Disponibilidad s∞(V) = 1/(1 + e^((V − V½)/5)) normalizada a su valor en V0, con **V½ = umbral propio − 5·(c − 1)** = −40 − 1,75 = −41,75. Entra con 3,58 s; se recupera con 0,23 s (80 %) y 5,1 s (20 %) | 283–294 (`relaxC` 292, `subeUmbral` 294) | zona | c 1,35 (tabla) |
| D (bomba) | corriente en mV × (1/R); gamma 0,07 mV/disparo, techo 23 mV, 7 s | 296–299 | — | × 1/R |
| E (Shaker) | g = rho·(1/R)·(m∞(V)·h − valor en reposo) | 300–307 | zona (también en el soma) | **× 1/R**: rho 0,664 → 1,05 nS con R 630 (medida 29) |
| F (sodio rápido) | **subeF** = −ka·ln(h), ka 5,5; h → h∞(V)/h∞(V0), h∞ = 0,1 + 0,9/(1 + e^((V + 41,4)/4,8)); entra con 7 ms, se recupera con 3,8 ms | 308–317 | zona | — |

**Notas de cálculo:**
- C y F se relajan con el voltaje medio de la zona en el paso (`um`, línea 357).
- El umbral del paso se compara con la h ya puesta al día.
- **C y F están normalizadas al reposo −63.** Con el sello, la célula parte de −46, así que arranca con el umbral ya subido. Es lo que señala el plan (H2.5).

---

## 7. Lo que es simplificación (importante para H1)

1. **Zona = soma** en todo salvo el reinicio y la huella. No existe cable soma–zona, ni resistencia, ni retraso, ni filtro.
2. **La «huella» no sale de un cálculo.** Es un número (1,5 mV) que se resta al soma en cada disparo y se borra en ≈ 7 ms. Origen según `opciones_al.js`: post-hiperpolarización de Seki 2010, Krasavietz_class1.
3. **El bajón se mide en el soma, pero se aplica a la zona**, tomando el soma como referencia («soma − 4,6»). Es la forma en que el motor hace que la zona «se reenganche» al soma en cada disparo.
4. **El ruido es el mismo en los dos sitios**, porque entra por `setCurrent`. La zona no tiene ruido propio.
5. **Todo entra en la misma parte de 13,5 pF:**
   - el electrodo;
   - las sinapsis;
   - la adaptación;
   - el umbral.
   Si «la zona es pequeña y está lejos», hoy no hay dónde ponerla.
6. **Dos restos (`V2` y `SOMA2`).** Hay dos copias del árbol de 581 pF, una para la zona y otra para el soma. En una neurona de verdad hay un solo árbol.
7. **Conductancias A, B, D y E en «× 1/R»**: cambian al cambiar R sin que nadie lo decida (H6 del plan).
8. **El resto de la zona se congela 2 ms en cada refractario**, y el disparo no se dibuja.

---

## 8. Cómo se comprueba la igualdad

Script: `equipo/motor/igualdad.js`, siempre por turno: `banco/turno.sh motor/igualdad.js`.

Compara la copia con el motor real bit a bit:
- **(a) Full aislada:**
  - el banco de la prueba 30 tal cual, con 8 casos;
  - 7 pruebas directas con cada combinación de opciones, comparando cada ms v, vZona, v2 y la adaptación.
- **(b) Trozo de red:** lóbulo antenal de `replicas.js`, versión por defecto y con las Full como en la prueba 30. Se comparan los disparos y los voltajes finales.

Si todo coincide, escribe **IGUALDAD_OK**.

---

## 9. Añadido el 21/11 a las 23:20: opciones nuevas de la copia

Están detalladas en `segmento-motor.md` y `fuga-calculada.md`. Todas están apagadas por defecto.

| Opción | Qué hace |
|---|---|
| `A.nS`, `B.nS`, `E.nS` | conductancia en nS fijos |
| `rTotal` | R pasiva calculada para una R total medida como Barth-Maron |
| `C.curva 'absoluta'` | V½ y k medidos del canal |
| `segmento` | tercer compartimento donde se miran el umbral, F, C y el bajón |
| `setCurrentEn` | corriente en el soma, la parte cercana, el resto o el segmento |
| `grabar` / `grabacion` | registro de voltajes y subida del umbral |

Con `segmento`, lo dicho en §1 cambia: la zona de disparo pasa a tener **su propio voltaje**, unido por un cable (gs) a la parte cercana. Se recomienda quitar el soma aparte (`huella = -1`).
