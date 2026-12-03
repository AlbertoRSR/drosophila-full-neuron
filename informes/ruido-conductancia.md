# Estudio: ruido «de conductancia» (H7b) — sin programar

*Técnico, 21/11/2026. Encargo: PLAN §6.3. Solo es un estudio: no se ha tocado el motor. Las cuentas de §3 son a mano (aproximadas) y no sustituyen a una simulación.*

**Siglas:**
- **OU** = ruido con memoria (Ornstein-Uhlenbeck).
- **E** = potencial de inversión: el voltaje al que la corriente de un canal cambia de signo.
- **D6 / D13** = ruido medido en la meseta y antes del escalón (Fig. 3C de Barth-Maron 2023):
  - D6: sd 1,87 mV, de calibración, ya usada;
  - D13: sd 1,21 mV, de comprobación.

## 1. Qué hay hoy

El ruido es una **corriente** OU de 4,9 pA con memoria de 80 ms. La suma el banco en `setCurrent`. Su tamaño en pA no depende del voltaje.

Hoy el motor permite elegir **dónde** entra con `setCurrentEn`:
- `'soma'` (con soma aparte);
- `'cercana'`, `'resto'` y `'segmento'` (estos tres con la opción `segmento`).

## 2. Cómo sería un ruido de conductancia

En vez de una corriente fija, el ruido sería **canales que se abren y cierran al azar**. Hay una conductancia que fluctúa, g(t), y la corriente depende de lo lejos que esté el voltaje de su E:

```
I_ruido(t) = − g(t) · (V − E)          g(t) = OU de media 0, desviación σg (nS) y memoria τ (ms)
```

- La media de g ya está dentro de la R medida. Por eso la parte que fluctúa tiene media 0, igual que hoy A, B y E se cuentan «respecto al reposo».
- **En el motor** sería una conductancia más en el sitio elegido (cercana, resto o segmento), tratada como la inhibición: constante durante el paso y resuelta exacta, o con el trapecio. La programación es corta.

## 3. Valores necesarios y si tienen dato

| Valor | Para qué | ¿Dato? |
|---|---|---|
| τ (memoria) | autocorrelación | Se puede quedar en 80 ms: sale de D6 (CAL ya usada) y es la memoria de la fluctuación, no depende de la forma. 🟡 |
| σg (tamaño, nS) | sd de la meseta | Se puede despejar de D6 (sd 1,87 a −24,4): es la MISMA calibración de hoy, cambiando pA por nS. No gasta una diana nueva. 🟡 (CAL ya usada) |
| **E** (qué canales son) | cómo crece el ruido con el voltaje | **Sin dato directo.** Nadie ha medido en la Full qué canales producen ese ruido. ⚪ |
| Sitio | dónde entra | Lo decide H1. Hoy es ⚪. |

**El único valor sin dato es E**, que depende de qué canal sea. Los candidatos sí tienen E medido:
- potasio: EK −90 (motor) o −97 mV (Gouwens y Wilson 2009 🟢);
- cloro: ECl −71 en las LN 🟢 (Liu y Wilson 2013);
- nicotínico (acetilcolina, sinapsis espontáneas): +8,9 🟢 (Su y O'Dowd 2003);
- sodio: sin E medido en LN de mosca; ≈ +50 ⚪.

## 4. Cuenta a mano: qué E encaja con D13 (orientativa)

Si solo cambia la fuerza que empuja la corriente, |V − E|, el cociente de los ruidos sería:

```
sd(meseta) / sd(antes) ≈ |−24,4 − E| / |−46 − E|        medido: 1,87 / 1,21 = 1,55
```

| Canal | E (mV) | Cociente que predice | ¿Encaja con 1,55? |
|---|---|---|---|
| potasio | −90 | 65,6 / 44 = **1,49** | casi |
| potasio | −97 | 72,6 / 51 = **1,42** | casi |
| cloro | −71 | 46,6 / 25 = **1,86** | se pasa |
| nicotínico | +8,9 | 33,3 / 54,9 = **0,61** | no (al revés) |
| sodio | +50 ⚪ | 74,4 / 96 = **0,78** | no (al revés) |
| corriente fija (hoy) | — | **1,0** en pA. En mV cambia algo con la R, pero se mide en el modelo | — |

El E que daría justo 1,55 es ≈ −86 mV, que es un potasio.

**Ojo, la cuenta no es exacta:**
- entre −46 y −24 cambian también la R de la célula (B y E se abren) y su filtro;
- la sd medida «como la figura» (columnas de 19 ms) no es la sd pura.

Hay que comprobarlo en simulación.

## 5. Propuesta (para que decida el director)

- **No se programa todavía.** El único valor sin dato es **qué canal**.
- **Si el investigador encuentra que el ruido de membrana de las LN es de potasio** (o de canales con E conocido):
  - E pasa a ser 🟢;
  - σg y τ se recalibran con D6 (no es diana nueva);
  - **D13 queda como comprobación limpia:** el modelo tendría que dar 1,21 mV antes del escalón sin tocar nada.
- **Si se usa D13 para elegir E, deja de ser comprobación.** Habría que declararlo antes como CAL.
- **Riesgo de circularidad:** la tabla de §4 ya «mira» D13. La he hecho solo para decir qué candidatos quedan fuera. Sodio y nicotínico dan la tendencia al revés: con el ruido entero de ese canal, D13 quedaría refutada. **No es una elección de E.** El revisor debe decir si esta cuenta ya «gasta» D13.
