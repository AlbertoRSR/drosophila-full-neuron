# H7b: fuga de potasio con ruido de conductancia (diseño, SIN programar)

**DESCARTADA (PLAN §10.16): este diseño no se programará. Lo sustituye `h7c-diseno.md`.**

*Técnico, 22/11/2026. Encargo: PLAN §10.14. Es solo el diseño: no se programa hasta que el director lo ordene, después de la prueba de Seki. Parte de `informes/ruido-conductancia.md` (estudio de la ronda 2).*

**Siglas.**
- **ORK1** = canal de potasio de «dos poros» de la mosca, abierto casi siempre (fuga). No depende apenas del voltaje.
- **OU** = ruido con memoria (Ornstein-Uhlenbeck); hoy el banco lo suma como corriente (4,9 pA, 80 ms).
- **EK** = potencial de inversión del potasio: −97,9 mV en los bancos de la Fig. 3C y −84,9 en Seki (§10.14).
- **γ** = conductancia de un solo canal. **p** = probabilidad de que un canal esté abierto.
- 🟢 medido · 🟡 leído · ⚪ hipótesis.

## 1. Idea

Una parte de la fuga pasiva no es «una resistencia», sino N canales de potasio que se abren y cierran al azar. Su media ya está dentro de la R pasiva que calcula `rTotal`. Lo que añade es una fluctuación de conductancia δg(t) que mete una corriente −δg·(V − EK). El ruido CRECE al despolarizar, porque V se aleja de EK (lo que pide H7, PLAN §10.4).

Varianza (canales independientes, estadística binomial):

```
g_K = N·γ·p                 (media; parte de la fuga pasiva)
var(g) = N·γ²·p·(1 − p) = γ·g_K·(1 − p)
var(I) = γ·g_K·(1 − p)·(V − EK)²        (la fórmula del director)
```

La memoria es la de abrir y cerrar del canal: τ 9–17 ms (dato del director, ⚪ en la Full).

## 2. Diseño en el motor

**Opción nueva** `fugaK`, apagada por defecto (sin ella, igualdad bit a bit):

```
fugaK: { fraccion, gamma_pS, p, tau, semilla }
```

- `fraccion`: parte de la conductancia pasiva que es potasio (0–1).
- `gamma_pS`, `p`, `tau` (ms).
- Ninguno tiene valor por defecto.

**Cómo entra en la fuga pasiva**
- g_K = fraccion · g_pasiva, con g_pasiva = 1000/Rp (la R pasiva que da `rTotal`, que ya se calcula con el EK del banco).
- La fuga pasiva tiene que seguir dejando la célula en su reposo V0. Por eso el resto de la fuga (1 − fraccion) tendrá un E propio, despejado para que la fuga total invierta en V0:

  ```
  E_resto = (V0 − fraccion·EK) / (1 − fraccion)
  ```

  Esto es una consecuencia, no un mando. Con fraccion alta, E_resto sale muy positivo, y eso sirve de aviso de que fraccion no es razonable.
- Con canales óhmicos (⚪), la fuga media sigue siendo lineal. Por eso `rTotal` no cambia: la media no altera Rp ni el sello.

**El ruido, por compartimento**
- Cada parte (cercana, resto y, si hay, segmento) tiene su propia población de canales, proporcional a su capacidad (es decir, a su superficie).
- Cada población lleva su propio δg independiente, con σ_g² = γ·g_K,parte·(1 − p).
- Paso exacto del OU:

  ```
  δg ← δg·e^(−dt/τ) + σ_g·√(1 − e^(−2dt/τ))·ξ
  ```

  ξ sale del generador con semilla del motor.
- Dentro del paso, δg se trata como la conductancia inhibidora (constante durante el paso):
  - en la cercana, con el trapecio de `pasoAd` / `pasoSeg`;
  - en el resto, hay que añadirla también a la ecuación del resto (a22 y su fuente). Es lo que más código lleva.
- La rama exacta `avanzaDos` no admite conductancias. Con `fugaK` encendida, la neurona va siempre por el trapecio y nunca se duerme.
- Con soma aparte: la copia del soma recibiría su propio δg (son la misma célula: mismo δg). Con segmento se quita el soma aparte, como en H1.

**Lo que sustituye**
- El banco deja de sumar la corriente OU.
- Antes del escalón y en la meseta, el ruido sale del mismo mecanismo con distinto V − EK.

## 3. Qué tiene dato y qué se calibra

| Valor | Origen | Marca |
|---|---|---|
| EK | Nernst de las soluciones de cada protocolo (§10.14) | 🟢 |
| τ | 9–17 ms (director) | ⚪ en la Full |
| γ | 6–40 pS (director) | ⚪ en la Full |
| p | sin dato. Si ORK1 está «casi siempre abierto», p ≈ 0,5–0,9 y (1 − p) pesa poco | ⚪ |
| fraccion | sin dato | ⚪ |

- **Una sola combinación fija el tamaño del ruido:** γ·fraccion·(1 − p).
  - Propuesta: calibrarla con **D6** (sd de la meseta), que ya es diana de calibración del ruido. Así no se gasta una diana nueva.
  - Comprobar después que γ cae dentro de 6–40 pS con una fraccion razonable.
- **D13 (sd antes del escalón) queda de COMPROBACIÓN limpia.** El cociente meseta/antes lo fija (V − EK) con EK medido, sin mando: con EK −97,9 la cuenta a mano da ≈ 1,42 (medido 1,55). Se mira en simulación.
- **Problema abierto: la memoria.**
  - El ruido medido tiene autocorrelación 0,92 a 19 ms y 0,23 a 95 ms, lo que encaja con unos 80 ms.
  - Con τ de canal de 9–17 ms, el ruido del voltaje lo filtra además la membrana (τ 66 ms), y la autocorrelación del voltaje sale más larga que la de g.
  - Hay que medir en simulación si llega a la de la figura. Si no llega, la fuga K sola no explica el ruido, y eso refuta esta forma de H7b.

## 4. Pruebas «encendido = texto» previstas

1. Sin `fugaK`: igualdad bit a bit con la copia anterior.
2. σ_g → 0: igual que la fuga pasiva sola (el reposo sigue en V0 y R no cambia).
3. Varianza: con el voltaje fijado a mano (lazo de corriente), var(I) = γ·g_K·(1 − p)·(V − EK)² dentro del error estadístico, a −45 y a −23 mV.
4. Autocorrelación de δg: e^(−t/τ).
5. Paso de tiempo: 0,05 frente a 0,01 ms, con la misma secuencia de ξ reescalada. Es una comprobación estadística, no punto a punto.
6. Ruido en el resto: el balance de corriente del resto en promedio (como la prueba 13).
