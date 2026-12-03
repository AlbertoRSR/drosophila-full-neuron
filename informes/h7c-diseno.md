# H7c: ruido sináptico de la red como conductancias por el árbol (diseño, SIN programar)

*Técnico, 22/11/2026. Encargo: PLAN §10.20–10.21. Es solo el diseño. Se programa DESPUÉS de la línea base y de H1, y por orden del director. Mientras tanto se sigue con el OU provisional (§10.21). Sustituye al diseño H7b (`h7b-fuga-k.md`), que quedó DESCARTADO en §10.16.*

**Siglas.**
- **OU** = ruido con memoria (Ornstein-Uhlenbeck).
- **ACh** = acetilcolina (sinapsis excitadoras de ORN y PN).
- **GABA** = sinapsis inhibidoras de las LN.
- **E** = potencial de inversión.
- **Resto** = la parte lejana del modelo, que representa el árbol.
- **R1** = examen sellado (ruido en reposo de la Fig. 3B).
- 🟢 medido · 🟡 leído · ⚪ hipótesis.

## 1. Qué es

Las sinapsis de la red llegan al azar a la Full in vivo. Cada población (ACh de ORN y PN; GABA de LN) abre una conductancia que fluctúa, g_k(t). La corriente que mete depende del voltaje del ÁRBOL:

```
I_k(t) = − g_k(t)·(V_resto − E_k)        E_ACh = +8,9 mV 🟢 (E_NICOTINICO del motor) · E_GABA = ECl (lo decide el director, §10.21)
```

- Entra SOLO en el resto (§10.9: 0 sinapsis en soma y neurito; anatomía, no elección).
- Funciona con o sin segmento.
- El ruido crece o decrece con el voltaje según |V − E| de cada población. Por eso la MEZCLA decide el cociente R1/D13. El revisor (§10.21) ya ha avisado de que hoy el signo va en contra.

## 2. La media dentro de la fuga; solo se añade la fluctuación

- La R 605 y el reposo V0 se midieron IN VIVO, con la red funcionando. La conductancia sináptica MEDIA ya está dentro de la R pasiva y del reposo.
- Por eso el motor añade solo la fluctuación δg_k = g_k − ⟨g_k⟩ (media 0). Es lo mismo que se hace con B y E, que se cuentan respecto al reposo.
- Así `rTotal` no cambia y no hay doble cuenta.
- Límite: la conductancia total no puede ser negativa, así que δg_k se recorta en −⟨g_k⟩. Hay que contar cuántas veces se recorta: si es a menudo, la aproximación gaussiana no sirve y se pasa a disparos sueltos (§3, variante b).
- ⚪ Si un protocolo cambia la actividad de la red (por ejemplo, un olor), la media cambia y esto deja de valer. Para la Full aislada de la 3C (en reposo de olor) vale.

## 3. Cuánto ruido: sin mandos, con números que ya tiene el motor o que tienen dato

Para cada población k, por el teorema de Campbell (sucesos de Poisson con un núcleo exponencial):

```
n_k       = sinapsis de entrada de esa población sobre la 7178 (FlyWire 🟡, investigador)
λ_k       = frecuencia de disparo espontáneo de las neuronas presinápticas (Hz; con dato por clase: ORN, PN, LN)
g_u,k     = conductancia unitaria por sinapsis (nS) = PA_SINAPSIS / |V_fijación − E_k|   (0,99 pA 🟢; V_FIJACION_EPSC −78 🟢 para ACh)
τ_k       = TAU_ACH 3 ms (ACh) · TAU_INH 25 ms (GABA)   (constantes del motor)
⟨g_k⟩     = n_k·λ_k·g_u,k·τ_k
var(g_k)  = n_k·λ_k·g_u,k²·τ_k / 2         memoria = τ_k
```

- **(a) Variante principal (gaussiana):** un OU de conductancia por población, con la varianza y la memoria de arriba. El paso es exacto: δg ← δg·e^(−dt/τ) + σ·√(1 − e^(−2dt/τ))·ξ.
- **(b) Variante de control:** sucesos de Poisson reales. En cada paso, Poisson(n·λ·dt) sucesos, cada uno suma g_u a un decaimiento exponencial. Es más fiel con pocas sinapsis o tasas bajas. Las dos deben dar la misma varianza (es una prueba).
- **Ojo con la memoria:** con τ de 3 y 25 ms, la autocorrelación del voltaje la alarga sobre todo la membrana (τ 66 ms) y la unión cercana–resto. Hay que comprobar en simulación si llega a la de la figura (0,92 a 19 ms; 0,23 a 95 ms). La diana es de comprobación: no se toca para ajustar.
- **Lo que falta por dato** (lo pide el director al investigador; no lo elijo yo):
  - λ por clase in vivo en reposo de olor;
  - ECl en las ramas;
  - la unitaria de GABA (si no hay, ⚪ la misma corriente pico que ACh, y se declara).

## 4. Cómo entra en el motor

**Opción nueva**, apagada por defecto, con igualdad bit a bit sin ella:

```
ruidoSinaptico: { poblaciones: [{ nombre, E, n, tasa_Hz, gUnit_nS, tau_ms }], forma: 'ou' | 'poisson', semilla }
```

- Ninguna cifra tiene valor por defecto: las pone el banco con su origen.
- Solo en neuronas de dos partes. Siempre en el resto.

**Cálculo**
- La conductancia del paso (constante en el paso) entra en la ecuación del resto:
  - a22 −= Σδg/C2;
  - fuente del resto += Σδg·(E_k − V0)/C2.
- Se resuelve con el trapecio, como `pasoAd`, o con el sistema 3 × 3 en `pasoSeg`.
- La rama exacta `avanzaDos` no admite conductancias. Con la opción encendida, la neurona va siempre por el trapecio y no se duerme (como con `fugaK`).
- Con soma aparte, la copia del soma recibe el MISMO δg en su resto: son la misma célula.

**Registro:** `grabar` añade δg de cada población y la corriente que mete.

## 5. Pruebas «encendido = texto» previstas

1. Sin la opción: igualdad bit a bit con la copia d4cad0f5.
2. σ → 0: igual que sin la opción.
3. Media y varianza de g por población frente a Campbell, en OU y en Poisson, dentro del error estadístico.
4. Autocorrelación de δg: e^(−t/τ).
5. Con el voltaje del resto fijado a mano (lazo), var(I) = var(g)·(V − E)² a −45 y a −23 mV, para cada población por separado.
6. Balance del resto en promedio, como la prueba 13.
7. Paso de tiempo de 0,05 frente a 0,01 ms (estadístico).
8. Recortes de δg por debajo de −⟨g⟩: contador expuesto. Si supera el 1 % de los pasos, aviso.

## 6. Lo que NO hace el técnico

- No calcula la previsión de R1 ni elige ECl ni la mezcla. Eso es del investigador y del banco, en `banco/examen/reglas/`, ANTES de abrir R1 (§10.21).
- Si para llegar a D13 hace falta fijar ECl o el peso del GABA, es una calibración declarada de UN número, y R1 queda como única comprobación (§10.21).
