# M3 · 2B · F3 · A3-n con g45 · KCNQ 1,6 — tabla de la regla 4.9, predicción y diseño (ingeniero, 2026-11-28 21:57; sin correr)

*Plan: `informes/m3-plan-2B.md` §3; decisión M3-11. Tope 20 corridas×semilla. Finalista: `candidatos/f2k_g45_k16` (membrana A, V½ −44,5, g_Na 45, Kdr 112,5, KCNQ 1,6 en zona y cuerpo).*

*Guiones: `ingenieria/m3_f3_a3n.js` (estado estacionario por tramos en la meseta) y `m3_estabilidad.js` (CTX=red, VS=−50,5; resultados en `ingenieria/m3_estabilidad_res/autovalores_a3n.jsonl`).*

**Siglas.**
- **A3-n:** la Full aislada, sostenida en la meseta real del olor (+14,5 mV sobre el reposo, S22) con una corriente constante, más ruido sináptico.
- **h·s:** sodio disponible.
- **s1:** la inactivación lenta de 161 ms.
- **σ:** desviación típica del ruido.

## 1. Objetivo (escrito antes; MISION §2.1 A3-n y plan 2B §3)

- **Disparos sueltos de ≥ 1 Hz** en la meseta, entre 0,3 y 2 s, **sin agotar el sodio**: h·s en la zona al final > 50 % del inicial.
- Se enseña siempre; no decide en la elección.
- **Quitar y poner s1:** normal, sin s1 (solo s2) y τ × 3.

## 2. Tabla de la regla 4.9 en la meseta (soma −50,5 mV; contexto de la red, EK −90)

| | s1 normal | sin s1 |
|---|---|---|
| Corriente sostenida | 186,6 pA | 186,6 pA (mismo estado estacionario: s1 y s2 tienen la misma s∞) |
| h·s en la zona | **0,80** (en reposo, 0,96: queda el 83 %) | 0,80 |
| Tramo 20–40 / 40–66 / 66–100 / 100–150 µm: V (mV) | −51,3 / −52,7 / −54,2 / −57,5 | igual |
| Sodio disponible por tramo (nS; fracción del de reposo) | 30 (0,70) / 39 (0,76) / 101 (0,79) / 188 (0,90) | igual |
| Margen hasta el umbral (s congelada) | **+35,9 pA** (≈ 2,7 mV con R 75 MΩ) | igual |
| Estabilidad lineal | **estable** (autovalor máximo −0,00027 /ms, el de s2) | estable |

**Ruido de la red:** la 7178 de la copia, durante el olor (0,3–1 s), tiene σ = **0,82 mV** en las 3 semillas de g45 · 1,6 (`v7178_olor_1ms`). Pero se sienta a −62,3 mV, sin la meseta. ⚪ El ruido de una célula real en meseta podría ser mayor. Se enseñan dos niveles:
- **σ 0,82 mV**, el de la red (el que se juzga);
- **σ 1,4 mV**, el de la 3C, como sensibilidad.

**Lectura:**
- En la meseta la célula es estable y le queda el 80 % del sodio, así que **no se agota** por estado estacionario.
- Los disparos solo pueden venir del ruido. El margen de 2,7 mV equivale a ≈ 3,3 σ con el ruido de la red y a ≈ 1,9 σ con el de la 3C.

## 3. Predicción (antes)

| Variante, ruido | Disparos entre 0,3 y 2 s | Forma | h·s al final / al inicio |
|---|---|---|---|
| s1 normal, σ 0,82 | **0,3–2 Hz** (P(≥ 1 Hz) ≈ 0,4) | sueltos | > 0,9 |
| sin s1, σ 0,82 | 0,5–3 Hz | sueltos y a veces en parejas | > 0,9 |
| s1 τ × 3, σ 0,82 | 0,3–2 Hz | sueltos | > 0,9 |
| s1 normal, σ 1,4 | 3–10 Hz | sueltos | > 0,8 |
| sin s1, σ 1,4 | 5–15 Hz | más agrupados | > 0,8 |

- **Qué la tumba:** que con σ 0,82 dé ráfagas que se apagan (el agotamiento que se ve en la red), o que con σ 1,4 no dispare nada. La cuenta del margen estaría mal.
- **Quitar y poner s1:** predigo que cambia poco la tasa (< × 2). La s1 no es la que corta en la meseta; es el ruido el que decide.

## 4. Diseño (para el técnico; PARTE=F3)

- **Protocolo nuevo (PROTO=a3n):**
  - célula aislada en contexto de red (EK −90), 1 s de reposo;
  - corriente sostenida de **186,6 pA** en el soma durante 2,5 s (el soma queda a −50,5 en estado estacionario);
  - ruido de conductancia OU como el de B-fiel, **calibrado con el sodio bloqueado en la meseta (−50,5)** a σ 0,82 o 1,4 mV ⚪.
- **Medidas:**
  - disparos entre 0,3 y 2 s y sus intervalos (¿sueltos?);
  - h·s medio en la zona cada 100 ms;
  - V del soma y de la zona.
- **Corridas:** s1 normal, sin s1 y s1 τ × 3, con σ 0,82 y 3 semillas cada una = 9; s1 normal y sin s1 con σ 1,4 y 3 semillas = 6. **Total 15 de 20.**
- **Variantes de s1 en `nucleo_v6`:** `para_sin_s1` (pesos 0 / 1) y `para_s1_tau_escala`, apagadas por defecto. Las uso igual en `m3_estabilidad.js` (SINS1 y S1F).

## 5. Firma del biólogo (`informes/m3-biologia-piezas-2B.md`) y condiciones

La firma es como **prueba informativa**. Con V½ −44,5, la curva y los tiempos de la inactivación lenta salen por fin de la misma preparación (DmNav9-1 sola); la s1 de 161 ms sigue siendo ⚪. Condiciones:

1. **σ 0,82 mV es una cota baja.** Se añade **σ 2,0 mV** (D6, el ruido real de la 3C en la meseta, leído por el lector) con s1 normal y 3 semillas, y se mantiene σ 1,4. **Total: 18 de 20.**
2. **Se juzga en los dos sentidos:** se anota si da **> 5 Hz sostenidos entre 1,3 y 2 s**. S6E da 0–1 Hz con la meseta todavía alta. Solo informa.
3. **Se guarda la apertura del KCNQ cada 100 ms** (τ 1,7 s) junto al h·s, para no atribuir a s1 lo que es del KCNQ.
4. **Límite del protocolo:** la corriente en el soma deja el tramo de 100–150 µm a −57,5 mV, mientras que el olor entra por las ramas. A3-n mide la meseta desde el soma, no la entrada real.

**Predicción añadida (antes):** con σ 2,0 y s1 normal, 8–20 Hz entre 0,3 y 2 s, y > 5 Hz sostenidos entre 1,3 y 2 s (va en contra de S6E). El sodio no se agota (> 0,7).

## 6. Resultado (2026-11-28 22:08; 18 de 20 corridas, ningún trabajo perdido)

*Archivos: `banco/resultados/a3n_v6_*_elegir_opc-SEMILLAS3_20261128-220423-{b71e54,c6d50f,158e12,938b8a,31ea86,2fae4a}.json`; lectura en `ingenieria/m3_f3_lectura.txt`. Sin ruido, ninguno dispara: soma a −50,1/−50,3 y h·s en la zona de 0,80 (sin s1, 0,83). El ruido se calibró con el sodio bloqueado (el soma queda a −51,8 por falta de la corriente de ventana): σ conseguido 0,82 / 1,40 / 2,00 mV.*

**Por semilla (s1 / s2 / s3):**

| Variante, ruido | Tasa entre 0,3 y 2 s (Hz) | Tardíos, 1,3–2 s (Hz) | Intervalos < 20 ms (en grupo) | h·s en la zona, mediana 1,5–2,5 s (sin ruido 0,80) |
|---|---|---|---|---|
| **base (s1), σ 0,82** | **5,9 / 8,2 / 7,1** | 2,9 / 0 / **10,0** | 56 / 77 / 36 % | **0,80 / 0,77 / 0,69** |
| base, σ 1,4 | 10,0 / 14,7 / 8,2 | 4,3 / 12,9 / 7,1 | 62 / 83 / 54 % | 0,80 / 0,56 / 0,65 |
| base, σ 2,0 | 7,1 / 22,4 / 8,8 | 0 / 14,3 / 10,0 | 45 / 81 / 57 % | 0,78 / 0,51 / 0,66 |
| s1 τ × 3, σ 0,82 | 18,8 / 17,6 / 32,9 | 0 / 0 / 18,6 | 94 / 97 / 84 % | 0,77 / 0,76 / 0,65 |
| **sin s1, σ 0,82** | 9,4 / 15,3 / 19,4 | **0 / 0 / 0** | 73 / 92 / 88 % | **0,08 / 0,10 / 0,11** |
| sin s1, σ 1,4 | 17,6 / 33,5 / 27,1 | 1,4 / 8,6 / 5,7 | 83 / 86 / 89 % | 0,11 / 0,12 / 0,10 |

**Frente al objetivo** («disparos sueltos de ≥ 1 Hz sin agotar el sodio»):
- **Base, con el ruido de la red (σ 0,82):**
  - **≥ 1 Hz ✓** en 3 de 3 (6–8 Hz);
  - **sin agotar el sodio ✓** (h·s en 0,69–0,80, el 86–100 % del valor sin ruido);
  - **pero «sueltos» no del todo:** del 36 al 77 % de los intervalos son < 20 ms. Dispara en grupos de 2–4 que el ruido dispara.
- **Condición 2 del biólogo (informa):** > 5 Hz sostenidos en 1,3–2 s en 1 de 3 semillas con σ 0,82 (10 Hz), y en 2–3 de 3 con σ 1,4–2,0. S6E da 0–1 Hz: **el modelo dispara de más tarde**, cuanto más ruido.
- **Quitar y poner s1:** sin s1, el sodio **se agota** (h·s 0,08–0,12 frente a 0,77 con s1) y la Full calla desde ≈ 0,6 s. Con s1 τ × 3, las ráfagas iniciales se hacen más largas (18–33 Hz, del 84 al 97 % en grupo).
  - **La s1 es la que mantiene la cola**: frena cada grupo antes de que la s2 se acumule. **Quitarla empeora A3**, no la arregla.
  - En la red pasa lo mismo: la ráfaga se acaba por la entrada, no por s1 (M2.2 de la revisión, matizado).
- **KCNQ:** abierto del 2 al 7 % en la base; del 9 al 16 % sin s1, más despolarizada. No explica las diferencias (condición 3 del biólogo).

**Frente a la predicción** (pizarra `n-…-ingeniero-a3n-hipotesis`):

| Predicción | Salió | Veredicto |
|---|---|---|
| base σ 0,82: 0,3–2 Hz sueltos | 6–8 Hz, en grupos | **falla** (el margen de 2,7 mV con σ 0,82 deja pasar más de lo que conté: el ruido es de conductancia y lento, τ 20 ms) |
| sin agotar | ✓ con s1 | acierta |
| quitar s1 cambia poco la tasa | × 2 de tasa y el sodio se agota | **falla** |
| σ 1,4: 3–10 Hz | 8–15 | por encima |
| σ 2,0: 8–20 Hz, > 5 Hz tardíos | 7–22; tardíos en 2 de 3 | acierta |

**Límite** (condición 4 del biólogo): la corriente entra por el soma, y el tramo de 100–150 µm queda a −57,5. El olor real entra por las ramas.

## 7. Cierre de F3

- **A3-n se enseña** (no decide). Con g45 · KCNQ 1,6 y el ruido de la red, la Full puede dar disparos de 6–8 Hz durante la meseta sin agotar el sodio.
- **Es la pieza que faltaba según S22:** con TEH1 no podía salir; con la s∞ de Wang desplazada y s1, sí.
- **Pero sale en grupos y con algo de exceso tardío** frente a S6E. Y en la red sigue sin verse, porque falta la meseta: la entrada sostenida es de la red (misión 4).
- Se usan 18 de las 20 corridas de F3.

## 8. Frase de cierre (OK REVISOR F3, `informes/m3-revision-F3F4.md` §1.3; M3-12)

«**A3-n sale a medias**: la Full da 6–8 Hz durante la meseta sin agotar el sodio (con s1), pero **en grupos de 2–4, no sueltos**, y con exceso tardío frente a S6E en 1 de 3 semillas (σ 0,82) o en 2–3 de 3 (σ 1,4–2,0).» A3-n no decide (MISION §2.1); se enseña así.

**Hallazgo:** **s1 es la pieza que mantiene la cola.** Sin s1, el sodio se agota (h·s 0,08–0,12) y la Full calla desde ≈ 0,6 s.
