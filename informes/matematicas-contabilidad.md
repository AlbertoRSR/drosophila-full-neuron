# Contabilidad de grados de libertad (qué se ha calibrado, con qué, y qué queda para comprobar)

*Matemático del Equipo Full, 22/11/2026 (≈ 03:20). Fuentes: `MISION.md`, `informes/PLAN.md` §1 y §10–§12.26, `informes/tabla-dianas.md` v3, `banco/config_corregido.json`, `banco/examen/reglas/*`, informes del banco de las rondas 4–6, `DIARIO.md`. Cuentas de apoyo: `matematicas/criterio_semillas.py`. No he simulado nada.*

**Siglas:** CAL = diana de calibración · COMP = diana de comprobación · gdl = grados de libertad (cantidades que se han fijado mirando datos) · OU = ruido «con memoria» (Ornstein-Uhlenbeck) · DE = desviación típica · SE = error de la media · θ0 = umbral base · Rs = resistencia del sello · Rp = resistencia pasiva.

**Aviso de independencia:** he leído la tabla de dianas entera (formaba parte de la lectura obligatoria), así que conozco los valores reales de D8–D16 y en qué sentido falla hoy el modelo. Nada de este informe ni del de dinámica elige un valor mirando esos números.

---

## 1. Lo que se ha calibrado, con qué dato, y cuántos gdl cuesta

| # | Cantidad | Dato que la fija | gdl | Estado del dato después |
|---|---|---|---|---|
| 1 | Rs (sello) | D1 = −45,3 mV 🟡 | 1 | D1 exacta por construcción |
| 2 | Rp (R pasiva) | ΔV = 21,75 mV (D3) 🟡 | 1 | D3 exacta por construcción |
| 3 | Estructura: dos partes y τ 66 ms (frente a 373) | D4 🟡 (+ decisión ⚪ de Alberto, τ prestada de MBON-α3) | 1 (elección discreta) | D4 gastada |
| 4 | Memoria del ruido OU (40 ms) | autocorrelación de D6 (4 números) | 1 | gastada |
| 5 | Amplitud del ruido OU (4,43 / 5,54 / 6,69 pA) | sd de D6 | 1 (repetido para cada escalón, que es un estorbo, no un gdl nuevo) | gastada |
| 6 | Variante de disponibilidad del sodio a −45 (H8: curva × k) | D7 | 1 (declarado así en la regla H8 v2 §0) | D7 gastada para todo |
| 7 | **Posición de θ0 dentro del margen de Seki** | Seki Tabla 1 da el margen; **D7 elige el punto** (todas las admisibles caen en el borde alto) | **1 más, no declarado** | ver §2.1 |
| 8 | θ0 (margen) | Seki Tabla 1: media −22,2 (n = 4), corrección −13,8 | 1 | Tabla 1 (media) gastada |
| 9 | A (potasio activado por calcio) | Seki Fig. 2 D4, curva inicial (−35…−15), con una población de umbrales | 1 | curva inicial gastada |
| 10 | Dispersión de umbrales de la población usada para A | Seki Tabla 1: DE 7,9 (n = 4) | 1 (decide A 2 frente a 3) | Tabla 1 (DE) gastada |
| — | A × 0,5 (decisión antigua) | D5 (prueba 29b) | — | sustituida por #9; D5 resultó sin poder (§10.25: no acota A entre 1 y 8 nS) |
| — | Escala de H10 | D6 | (modelo alternativo, caído) | sin efecto |

**Entradas sin calibrar** (vienen de medidas o son decisiones declaradas, no gastan dianas): E 0,5535 nS (Peng y Wu), EK por soluciones (Nernst), bajón 4,6 mV (Seki 🟢), F ka 5,5 y p 0,1, C c 1,35 y entrada 3,58 s (Wang), corrección de unión líquida −13 (medida) + 0,8 (calculada), huella 1,5 mV ⚪, refractario 2 ms ⚪, pluma y lectura de la figura (geometría de la figura, no de las dianas), escalón 40/50/60 pA (estorbo; se informan los tres), escala de tiempo 6 s (decisión; aviso 3/6 s abierto).

**Total:** ≈ 10 gdl gastados (8 declarados + 2 sin declarar, §2.1–§2.2), con ≈ 14 números de datos (D1, ΔV, D4, D6 ×5, D7, Seki T1 ×2, Seki F2 inicial ×5 efectivos ≈ 3, ver §2.3).

## 2. Datos usados dos veces (o con más peso del declarado) sin querer

### 2.1 D7 fijó dos cosas, no una
La regla H8 v2 dice «D7 calibra en la práctica UNA cantidad». Pero la malla recorría todo el margen de θ0 de Seki, y las admisibles salen **solo en el umbral más alto del margen** (§11.13, §12.26). Seki da un intervalo; D7 escoge el punto. Es decir, **D7 ha calibrado la variante del sodio Y θ0**. No invalida nada, pero hay que escribirlo así: θ0 no es «el de Seki», es «el de Seki recortado por D7». La consecuencia práctica: cuando se diga «el umbral viene de Seki», es solo medio cierto.

### 2.2 Seki Tabla 1 (n = 4) se usa dos veces, y su incertidumbre está muy infravalorada
- La **media** fija θ0; la **DE** fija la población con la que se calibra A. Son dos estadísticos de la misma muestra de 4 células.
- Con n = 4, el intervalo del 95 % de la DE va de **4,5 a 29,5 mV** (χ² con 3 gdl). El banco probó DE 5 y 12 y ya ahí A pasa de 2 a 3 nS. Con el margen honrado de la DE, **A está menos acotada de lo que dice «2–3»**.
- El margen «principal» de θ0 es ±1 SE (±3,95 mV, ≈ 68 %). El intervalo del 95 % de la MEDIA con n = 4 es **±12,6 mV** (t con 3 gdl), y el de UNA célula concreta (la Full es una célula, no la media) es **±28 mV**. Que la Full sea «la célula media de NP2426_class1» es un supuesto ⚪ que debe constar al lado del de «NP2426_class1 ≈ Full».
- Dicho de otro modo: Seki casi no restringe el umbral de la Full; quien lo fija de verdad es D7 (§2.1).

### 2.3 La curva inicial de Seki Fig. 2 repite información de la Tabla 1
Los puntos −35 y −30 de la curva inicial dependen sobre todo de dónde están los umbrales de la población (es decir, de la Tabla 1 otra vez), no de A. La información propia sobre A está en −25, −20 y −15. Además, los puntos de la curva son de las MISMAS 6 células (están correlacionados) y el SE con n = 6 es a su vez incierto: el margen «χ²_mín + 4» trata los 5 puntos como independientes y con error conocido → **el margen de A es más estrecho de lo que debería**. No pido rehacerlo ahora; pido escribir «A 2–3 nS, margen probablemente optimista».

### 2.4 NP2426_class1 es un único punto de fallo
De la misma clase de células de Seki salen: θ0, la DE de umbrales, A, el bajón, el examen de ruido de H7b, el patrón de ráfaga (gastado) y la tardía (gastada). Si NP2426_class1 no se parece a la Full, θ0 y A fallan JUNTOS y en direcciones correlacionadas. No es un doble uso, pero los errores no son independientes: no se puede decir «θ0 y A tienen cada uno su dato».

### 2.5 D8–D16 ya no son ciegas
Las dianas de comprobación de la 3C se han puntuado al menos 4 veces (línea base, H8, H8 admisibles, A 2/3) y el equipo sabe en qué sentido falla el modelo (pocos disparos tardíos, D11 demasiado bajo, pausa 1–2 s con disparos). Las hipótesis H1, H8, H10, H11 y H12 se han elegido para arreglar justo esos fallos. Nadie ha AJUSTADO un número con ellas (bien), pero sí se ha **elegido qué mecanismo probar** mirándolas. Es el problema del «jardín de caminos que se bifurcan»: si tras probar k hipótesis una pasa, el aprobado vale menos que si fuera la primera.
- Cuenta honrada hasta hoy: ≈ 6 hipótesis estructurales (H1, H7a–d, H8, H10, H11, H12 en camino) y, dentro de ellas, 21 curvas × umbrales × A en H8 (≈ 450 corridas de admisibilidad con A 3,97, 2 y 3) y 36 combinaciones en H10.
- **Propuesta:** el FINAL debe decir cuántas hipótesis se probaron contra D8–D16 antes de la que pase, y la confirmación de verdad tiene que venir de dianas ciegas (§3).

### 2.6 La tardía de Seki está gastada y ahora además se usa para ELEGIR
Está declarada gastada (no se recalibra A con ella). En el informe de dinámica la uso para deducir qué forma debe tener la adaptación lenta (es legítimo: es diseño, no calibración). Consecuencia: **ningún mecanismo nuevo podrá citar la tardía de Seki como apoyo**, y si un mecanismo tiene una cantidad libre (p. ej., la escala ×0,5–×2 de la bomba), no se puede escoger dentro del margen mirando la tardía.

### 2.7 A ha cambiado respecto a una decisión de Alberto en vigor
MISION §3 dice «A × 0,5: decidido el 21/11; coincide con la calibración original y con la figura» (≈ 3,97 nS). La calibración con Seki da A 2–3 nS. No es un doble uso, pero el director debe contarlo en el informe a Alberto (sin preguntarle).

### 2.8 Rule-hacking: reglas reescritas después de ver resultados
Ha pasado varias veces, siempre declarado (H8 v3 tras 160 registros fallidos; patrón de Seki v2 tras la v1; A v3→v6d tras ver las cifras del lector y el fracaso de la v5). Cada reescritura tras ver un resultado es un gdl escondido del ANÁLISIS (no del modelo). No pide deshacer nada; pide contarlas en el FINAL (hoy: ≈ 3 reescrituras «después de ver»).

## 3. Qué queda limpio para comprobar

| Dato | ¿Ciego? | ¿Usado para elegir algo? | Qué puede comprobar |
|---|---|---|---|
| D2, D17 (solo disparos) | no | no | casi trivial (pasa siempre) |
| D8, D9, D10, D16, pausa 1–2 s | **no** | sí, para escoger hipótesis (§2.5) | tiempos de disparo; **muy correlacionadas entre sí** (salen de los mismos 8 disparos): valen como ≈ 3 comprobaciones independientes, no 6 |
| D11, D12 | no | D11 inspiró H1/H8 (§11.2, lectura 33) | si el umbral sube o no en la meseta (ver informe de dinámica) |
| D15 (3 valores) | casi: nadie la ha usado para nada | no | **la mejor diana para distinguir una corriente lenta (bomba, SK lento) de un cambio de umbral (sodio)**; poca potencia (margen ±0,5 mV) |
| D5 | no | CAL de A, sin poder | no sirve ni para calibrar ni para comprobar A |
| Deriva de la meseta (−0,05 ± 0,15 mV/s, lector) | no | no (solo contexto de H7d) | corrientes lentas hiperpolarizantes; débil |
| **R1** (ruido en reposo, Fig. 3B) | **sí, sellada** | no | solo el ruido, no la adaptación |
| **X2** (Salman 3A, escalones de 0,5–0,6 s) | **sí, sellada** | no | umbral y parte rápida; **no ve la adaptación lenta** (el escalón es más corto que τ lenta) |
| **X5** (altura del disparo con olor) | sí, sellada | no | necesita red y dibujar el disparo: hoy no medible |
| X3 | no (cifras en abierto) | — | red, más adelante |

**Conclusión:** hoy **no hay ninguna diana ciega que compruebe la adaptación lenta**. Si entra H12 (o cualquier adaptación lenta), su apoyo vendrá de D8–D16 (no ciegas) y D15. Recomiendo al director encargar YA al investigador buscar un registro de escalón largo (≥ 2 s) de LN de mosca no leído aún (otra figura de Seki, Nagel y Wilson 2016, Chou 2010, Huang 2010…), que el lector lea y selle sin que nadie del modelo lo vea. Es la única forma de tener una comprobación de la adaptación lenta que valga.

## 4. Balance de información

- Datos de la 3C con información independiente que siguen sin usar para ajustar: el tren de disparos (≈ 3 rasgos independientes: cuántos, cuándo se callan, cuántos tardíos), D11, D12 y D15 → **≈ 6 comprobaciones efectivas**, no 15.
- Cualquier mecanismo nuevo con una cantidad libre calibrada en la 3C se comería una de esas 6. Con 2 cantidades libres ya no quedaría comprobación digna de ese nombre.
- **Regla que propongo (para que el director la escriba antes de H12):** una adaptación lenta entra sin calibrar (con su margen de datos y se informa el margen entero) o se calibra con UN dato de fuera de la 3C. Si nada de eso es posible, se dice que el modelo no está identificado en ese punto y se pide el dato (el informe de atasco del MISION §9).
