# H12 en el motor (ronda 6): suelo de C y bomba (pieza D) en corriente

*Técnico, 22/11/2026. Encargo: PLAN §12.31. Copia: `motor/ronda6/flybrain-real.js`, sobre la 2a173a72. SIN SUBIR. La combinación F + C con sodio persistente se propone aparte en `informes/f-c-suelo.md`, y debe decidirse antes de correr H12b.*

## 1. Sodio persistente P (`adapt.sodioPersistente`, PLAN §12.37). `C.suelo` RETIRADO

- **La disponibilidad total del sodio:** A = P + (1 − P)·h·s, con h (F) y s (C) SIN suelos propios. La subida del umbral es −ka·ln(A/A(reposo)), con una sola ka (la de F, 5,5).
- **Reglas de uso:**
  - con P, F debe ir con p 0; si no se da, vale 0; si se da distinto de 0, el motor da error;
  - pedir `C.suelo` da error: contaba dos veces el sodio persistente (`f-c-suelo.md`).
- **Registro:** subeF = la subida con s en reposo; subeC = total − subeF.
- **Lo que no cambia:** h y s (curvas, τ de entrada y recuperación, golpe por disparo).
- **¿F con pF 0,10 = P 0,10 con F sin suelo?** Sí, matemáticamente es lo mismo. Si h se relaja exponencialmente, P + (1 − P)·h también, con la misma τ y en la misma dirección, y el golpe por disparo y el tope en el reposo también coinciden. Solo cambia el redondeo: la prueba 22 lo comprueba con los mismos instantes de disparo.
- **Apagado (sin P):** idéntico a la 2a173a72, bit a bit.
- **Pruebas (apartado 22):**
  - equilibrio frente a la fórmula con las curvas de Wang y DUM y P 0,015 / 0,10 / 0,205 / 0,25;
  - el producto h·s que se recupera con P 0,205 coincide en cada ms con el de P 0, en entrada y en recuperación;
  - errores (`C.suelo`; P con F.p 0,1).

## 2. Bomba (pieza D) en corriente: `adapt.D.pA` y `adapt.D.Imax_pA`

- **Antes:** la pieza D solo se daba en mV (gamma, Imax) y se pasaba a corriente con la R de la neurona. Con `rTotal` la R pasiva cambia, y con ella la corriente.
- **Ahora:**
  - `D.pA` es la corriente de bomba por disparo al principio (pA) y `D.Imax_pA` el techo (pA). La corriente en pA ya no depende de R.
  - `D.pA` tiene prioridad sobre gamma, igual que nS sobre rho.
  - τ (`tauN`) y `nMax` siguen como estaban.
- **Prueba:** con R 300, 630 y 1 200 MΩ, la bomba en pA cumple Imax_pA·n/(n + Imax_pA/pA). Con pA = 0,07·1000/R da lo mismo que gamma 0,07 mV (salvo el redondeo de Float32).

## 3. Cómo pasar el margen de la regla (mV por disparo DE LA FULL) a corriente

**Decisión del director (§12.37):** el margen 0,03–5 mV/disparo está en mV de la FULL. Por eso:

```
D.pA (pA por disparo) = mV por disparo × 1000 / R_Full (MΩ)
```

- **R_Full:** la R pasiva que da `b.rTotal(0).R`, o la de cuerda `b.rTotal(0).Rcuerda`.
- **Recomiendo la pasiva ⚪:** el AHP de la bomba está por debajo de la meseta, donde B y E apenas conducen. La de cuerda está medida entre −45 y −23.
- **Caso principal a 50 pA:** R pasiva 600,3 MΩ y R de cuerda (estacionaria) ≈ 611,6 MΩ.

| mV por disparo (Full) | pA con la R pasiva (600,3) | pA con la R de cuerda (611,6) |
|---|---|---|
| 0,03 | 0,050 | 0,049 |
| 0,07 (Pulver y Griffith, si fuera la misma en la Full) | 0,117 | 0,114 |
| 0,14 | 0,233 | 0,229 |
| 1 | 1,666 | 1,635 |
| 5 | 8,33 | 8,18 |

- **Con 40 / 60 pA** la R pasiva cambia (750 / 501 MΩ). Para que la corriente sea la misma en mV de la Full, el banco recalcula D.pA con la R de cada caso.
- **Techo:** Imax_pA = techo en mV × 1000 / R_Full (por ejemplo, 20 mV → 33,3 pA con 600,3 MΩ).
- **La R de la larva ya no hace falta** con esta decisión. Se deja apuntado que el 0,07 de la larva no está escalado a la Full ⚪.
