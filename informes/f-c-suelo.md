# Disponibilidad TOTAL del sodio con F (rápida) y C con suelo (lenta): ¿se cuenta dos veces el sodio persistente? (propuesta ANTES de correr)

*Técnico, 22/11/2026. Encargo: regla `banco/examen/reglas/*-H12-v3-FINAL.md`, punto 6 (revisión 25). Solo cuentas con las fórmulas del motor (sin simular).*

**Siglas.**
- **F** = inactivación rápida del sodio.
- **C** = inactivación lenta del sodio.
- **h** = puerta rápida; **s** = puerta lenta.
- **P** = fracción de sodio PERSISTENTE (la que no se inactiva).
- **ka** = pendiente de activación con la que el motor convierte la disponibilidad en subida del umbral (5,5 mV).
- ⚪ = hipótesis o cálculo mío.

## 1. Cómo está hoy en el motor (y en la copia `motor/ronda6/` con `C.suelo`)

La subida del umbral es la SUMA de dos logaritmos. Es lo mismo que multiplicar dos disponibilidades, como dos puertas independientes al estilo Hodgkin-Huxley (g ∝ m³·h·s):

```
subida = −ka·ln( Hf ) − ka·ln( Dc )
Hf → h∞(V)/h∞(−63),  h∞(V) = pF + (1 − pF)/(1 + e^((V + 41,4)/4,8)),   pF = 0,10  (DmNav9-1, Wang 2013: la parte que no se inactiva)
Dc = pC + (1 − pC)·s/s(−63)                                            (C.suelo, programado en ronda6 tal como lo pediste)
⇒ disponibilidad total A = [pF + (1 − pF)·h]·[pC + (1 − pC)·s]   (normalizada a −63)
```

## 2. El problema: con pF y pC del MISMO origen, el sodio persistente se cuenta dos veces

- **Qué dice la regla:** los p de H12 son fracciones de sodio PERSISTENTE, medidas como corriente sostenida dividida por corriente de pico (ovocito 1,5–9,5 %, DmNav9-1 10 %, aCC 20,5 %, larva ≈ 25 %). Y pF 0,10 de F viene del mismo tipo de medida; con p 0,10, de la misma DmNav9-1.
- **Qué pasa con el producto:** con las dos puertas cerradas del todo (h, s → 0), la disponibilidad que queda es **pF·pC**, y no la fracción persistente medida.
  - Con pC 0,205: 0,10 × 0,205 = 0,02, frente a 0,205 medido.
  - La «persistente» acaba multiplicada por sí misma: se cuenta dos veces y en sentido contrario al dato, porque aprieta de más.
- **Consecuencia:** el techo de la subida del umbral sale mucho más alto de lo que permite el dato:

| p (regla) | Techo con el producto (h, s → 0) | Techo con la mezcla de §3 |
|---|---|---|
| 0,015 | 35,7 mV | 22,8 mV |
| 0,10 | 25,3 mV | 12,4 mV |
| 0,205 | 21,3 mV | 8,5 mV |
| 0,25 | 20,2 mV | 7,4 mV |

## 3. Forma propuesta (correcta si P es «sodio persistente»): UNA población que no se inactiva + el resto con las dos puertas, sin suelos propios

```
A(V, t) = P + (1 − P)·h·s          h y s SIN suelo (F con pF = 0; C sin suelo); P = la fracción persistente medida, UNA vez
subida del umbral = −ka·ln( A / A(−63) )   con UNA ka (5,5: el mismo canal; la «uso» de C tenía ka 5 del motor, sin dato)
```

- **El dato se usa una sola vez:** con h y s cerradas queda exactamente P, que es lo que se mide como sostenida/pico.
- **F y C no cambian:** h y s siguen con sus curvas, sus τ de entrada y de recuperación y su golpe por disparo. Solo cambia cómo se combinan.
- **Ojo:** al pasar pF de 0,10 a 0, P también hace el papel del suelo de F. Al cambiar P cambia lo que hace F. La regla ya recalibra el umbral y A en cada combinación, así que no es un mando nuevo; pero la variante F de V1 (calibrada con pF 0,10) solo coincide con esta forma cuando P = 0,10.
- **La alternativa (puertas independientes, cada una con su suelo, como en §1)** solo es correcta si pF y pC son DOS medidas distintas:
  - pF, el suelo de la inactivación rápida;
  - pC, la fracción que resiste a la inactivación LENTA, medida con un protocolo de prepulsos largos y una pausa que deje recuperarse la rápida.
  - Los p de la regla no son eso: son sostenida/pico.

## 4. Números: subida del umbral en equilibrio (mV) con las dos formas

Columnas: **curva s∞ (lenta)**; **V (mV)**; **solo F (pF 0,1, sin C)**; y para cada p: **producto (§1) / mezcla (§3)**.

| s∞ | V | Solo F | p 0,015 | p 0,10 | p 0,205 | p 0,25 |
|---|---|---|---|---|---|---|
| Wang (−44,5/5,6) | −45,3 | 1,73 | 4,90 / 5,06 | 4,54 / 4,36 | 4,13 / 3,61 | 3,96 / 3,32 |
| Wang | −35 | 6,80 | 16,44 / 16,58 | 14,54 / 11,03 | 12,85 / 7,86 | 12,26 / 6,92 |
| Wang | −23,55 | 11,55 | 29,44 / 22,65 | 23,13 / 12,40 | 19,77 / 8,50 | 18,79 / 7,42 |
| DUM (−70/10,5) | −45,3 | 1,73 | 8,98 / 8,45 | 7,82 / 5,27 | 6,65 / 3,43 | 6,22 / 2,92 |
| DUM | −35 | 6,80 | 18,69 / 15,13 | 15,89 / 7,31 | 13,69 / 4,43 | 12,96 / 3,71 |
| DUM | −23,55 | 11,55 | 28,09 / 17,15 | 22,71 / 7,64 | 19,56 / 4,58 | 18,62 / 3,83 |

- **Lectura ⚪:**
  - Con la forma correcta, un P mayor da MENOS subida, como debe ser: más sodio que no se inactiva.
  - Con el producto pasa lo contrario de lo esperado: con p 0,205 la C sola añade unos 8 mV en la meseta sobre la F.
  - Cerca del umbral (−35 mV), la mezcla con P 0,10–0,205 da 4–11 mV de subida en equilibrio. El ≈ 7 mV que pide el matemático queda dentro del margen sin elegir nada (no lo uso para elegir).

## 5. Propuesta para programar (espero tu orden)

- **Opción nueva** `adapt.sodioPersistente: P` (número o lista; apagada por defecto). Con ella:
  - A = P + (1 − P)·h·s, normalizada a −63, con una sola ka (la de F);
  - F pasa a pF = 0 y C pasa a no tener suelo, ambos dentro de la mezcla;
  - se da error si además se pide `C.suelo` o una pF distinta de 0.
- **Registro:** se mantiene subeF / subeC.
  - subeF = la subida con s en reposo;
  - subeC = el total menos subeF;
  - el total es exacto.
- **`C.suelo`** (ya programado en `motor/ronda6/`): se queda solo para el caso de dos medidas distintas (§3, alternativa), o lo retiro si prefieres no dejar abierta la forma que cuenta dos veces.
- **Pruebas previstas:**
  - apagado = 2a173a72, bit a bit;
  - P → 0 da exactamente el producto sin suelos;
  - en equilibrio, subida = −ka·ln((P + (1 − P)·h·s)/A(−63)) a varios voltajes;
  - las τ de h y s, intactas;
  - techo = −ka·ln(P/A(−63)).
- **La pieza D en corriente (pA)** está programada aparte en la misma copia y no depende de esto. Conversión de Pulver y Griffith en `informes/h12-motor.md`.
