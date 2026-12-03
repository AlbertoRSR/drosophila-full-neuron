# La fuga pasiva calculada para una R total dada (opción `rTotal`)

*Técnico, 21/11/2026. Encargo: PLAN §4.1 y §5 («R total sin doble cuenta»). Código: `rPasivaPara` (función exportada) y la opción `rTotal` de `createBrainReal`, en `equipo/motor/flybrain-real.js`. Comprobación: `motor/prueba_segmento.js` §7, con el resultado en `motor/prueba_segmento.log`.*

**Siglas y símbolos:**
- **R** = resistencia de entrada (MΩ).
- **Rp** = R pasiva, la que se da al motor como membrana.
- **Rs** = resistencia del sello de la pipeta.
- **V0** = reposo (−63 mV).
- **EK** = potencial del potasio (−90 mV).
- **B** = potasio KCNQ; **E** = potasio rápido Shaker.
- **gB, gE** = sus conductancias máximas en nS.

## 1. Por qué

Alberto decidió que **R 630 MΩ es la resistencia TOTAL**, con los canales abiertos (Barth-Maron 2023, Fig. 3C). En el motor, la R de la membrana es la de la fuga **pasiva**: A, B y E se suman encima. Si se da 630 como pasiva y se encienden B y E, la R que mediría el experimento ya no es 630. Eso sería contar dos veces.

La opción calcula qué R pasiva hay que poner para que la R **medida como ellos** sea la que se pide.

## 2. Cómo se mide en el experimento (lo que se imita)

Escalón de corriente sin disparos, desde el voltaje que deja la fuga del sello: −45,0 mV por defecto (PLAN §5). Para el banco común de hoy se pasa −46.

R medida = (V meseta − V antes) / I del escalón.

El sello se trata igual que en los bancos:

```
Rs = (Esello − Vsello) · Rtotal / (Vsello − V0)        (Esello = 0 mV)
```

Es la resistencia que deja en Vsello a una célula lineal de Rtotal.

## 3. La cuenta (estado estacionario, sin disparos)

**Corriente de la célula vista desde la parte cercana** (donde están el electrodo y la adaptación; el resto, en estado estacionario, solo suma su fuga a la pasiva):

```
I_célula(V) = 1000 · [ (V − V0) + x(V) · (V − EK) ] / Rp                          (pA)
x(V)        = [ gB · (wB∞(V) − wB∞(V0)) + gE · (m∞(V)·h∞(V) − m∞(V0)·h∞(V0)) ] · Rp / 1000      (x ≥ −0,5, como en el motor)
```

**Curvas, las mismas del motor** (cambian si se cambian en `adapt`):
- wB∞(V) = 1/(1 + e^((−15 − V)/17));
- m∞(V) = 1/(1 + e^((−12,1 − V)/11));
- h∞(V) = 1/(1 + e^((V + 40)/5)).

**Qué no conduce sin disparos:**
- A (potasio activado por calcio) y D (bomba): calcio y sodio están a 0.
- C y F: no son conductancias; suben el umbral.

**Voltaje antes del escalón y en la meseta:**
- antes: I_célula(Vb) = 1000 · (Esello − Vb) / Rs;
- meseta: I_célula(Vp) = 1000 · (Esello − Vp) / Rs + Ipaso.

Las dos ecuaciones se resuelven por bisección en V.

**Lo que se busca:**

R medida(Rp) = (Vp − Vb) / Ipaso = **Rtotal · Rs / (Rtotal + Rs)**

El lado derecho es lo que mediría una célula lineal de Rtotal con el mismo sello. Rp se busca por bisección, porque R medida crece con Rp. Sin B ni E, Rp = Rtotal exactamente.

## 4. Lo que el motor hace con Rp

La R de la membrana pasa a ser Rp. Con dos partes hay que elegir qué se queda fijo (`rTotal.mantener`, obligatorio; **la elección no la he hecho yo**):
- **`'tau'`:** τ se queda en 66 ms (decisión de Alberto) y cambia la unión cercana–resto gc.
- **`'union'`:** gc se queda como sale de la membrana dada y cambia τ, la fuga de las dos partes.

Afecta a D4 (subida de golpe), que se usó para elegir τ 66.

**Hace falta dar A, B y E en nS** (`A.nS`, `B.nS`, `E.nS` o `E.nSporPF`). Si van en rho «× 1/R», el motor da error.

`b.rTotal(i)` devuelve:
- Rp;
- Rs;
- V antes y V meseta del cálculo;
- R medida;
- la R dada;
- qué se mantuvo y la τ usada.

## 5. Simplificaciones (⚪)

- **Estado estacionario:** la meseta real se mide de 0,3 a 5,6 s y la parte lenta de B tarda 1,7 s. En el cálculo, B y E están en su valor de equilibrio.
- **Con el segmento de disparo encendido,** su fuga no entra hoy en la cuenta. Con los valores de prueba (1 pF, 2 nS) baja la R de 630 a 624 MΩ. Si se usa, se añade.
- **«R total» es la de la célula sin el sello.** Lo que mide el escalón es la célula en paralelo con el sello: 630 ∥ 1575 = 450 MΩ con −45 mV, y 630 ∥ 1705 = 460 MΩ con −46. Así lo hacen hoy los bancos con su FUGA.

## 5b. R total decidida por Alberto (PLAN §7): 592 MΩ con 50 pA; también 740 (40 pA) y 493 (60 pA)

Cuenta de `rPasivaPara` con el sello hacia −45,0 y E 0,55 nS. **B: 0 (caso principal) y 0,12 nS (secundario).** Son las conductancias de PLAN §4.1; las fija el banco.

| R total (MΩ) | Escalón (pA) | Sello Rs (MΩ) | R medida, célula ∥ sello | B (nS) | **R pasiva (MΩ)** | V antes (mV) | Meseta (mV) |
|---|---|---|---|---|---|---|---|
| 592 | 50 | 1480 | 422,9 | 0 | **582,5** | −45,46 | −24,32 |
| 592 | 50 | 1480 | 422,9 | 0,12 | **616,2** | −44,97 | −23,82 |
| 740 | 40 | 1850 | 528,6 | 0 | **725,5** | −45,57 | −24,43 |
| 740 | 40 | 1850 | 528,6 | 0,12 | **778,2** | −44,96 | −23,82 |
| 493 | 60 | 1233 | 352,1 | 0 | **486,3** | −45,39 | −24,26 |
| 493 | 60 | 1233 | 352,1 | 0,12 | **509,7** | −44,97 | −23,84 |

**Lectura:**
- Con B = 0, la R pasiva sale algo MENOR que la total, porque E conduce más a −45 que a −24.
- Con B 0,12 sale MAYOR, porque B se abre al subir.
- El voltaje antes del escalón no es exactamente −45,0: la célula con canales no es lineal. Es el resultado de la cuenta, no se corrige.
- La meseta queda en ≈ −24 mV en todos los casos (medido −24,4).

## 5c. Última orden (PLAN §8): R total = 605 MΩ con 50 pA (también 756 con 40 pA y 504 con 60 pA)

Misma cuenta: sello hacia −45,0, E 0,55 nS y B 0 o 0,12 nS.

| R total (MΩ) | Escalón (pA) | Sello Rs (MΩ) | R medida, célula ∥ sello | B (nS) | **R pasiva (MΩ)** | V antes (mV) | Meseta (mV) |
|---|---|---|---|---|---|---|---|
| 605 | 50 | 1513 | 432,1 | 0 | **595,0** | −45,47 | −23,87 |
| 605 | 50 | 1513 | 432,1 | 0,12 | **630,6** | −44,96 | −23,35 |
| 756 | 40 | 1890 | 540,0 | 0 | **740,7** | −45,58 | −23,98 |
| 756 | 40 | 1890 | 540,0 | 0,12 | **796,5** | −44,95 | −23,35 |
| 504 | 60 | 1260 | 360,0 | 0 | **496,9** | −45,40 | −23,80 |
| 504 | 60 | 1260 | 360,0 | 0,12 | **521,7** | −44,97 | −23,37 |

Uso en el banco: `rTotal: { R: 605, Ipaso: 50, Vsello: -45, mantener: 'tau' | 'union' }`, con A, B y E en nS. `motor/prueba_segmento.js` §7 lo comprueba también en el propio motor.

## 6. Comprobación

`motor/prueba_segmento.js` §7, con valores de PRUEBA (B 0,12 nS y E 0,55 nS):
- se construye la neurona con `rTotal`: 630 a 40, 50 y 60 pA, y además 592 a 50, 740 a 40 y 493 a 60 pA;
- se hace el protocolo dentro del propio motor: sello a −45, 12 s cada tramo;
- se comprueba que la R medida es R total ∥ Rs con un error menor de 0,5 MΩ;
- se prueba con `mantener` 'tau' y 'union'.

Resultados en `motor/prueba_segmento.log`.
