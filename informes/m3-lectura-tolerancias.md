# Tolerancias nuevas leídas de las figuras (misión 3, tarea 0.8)

*Lector, 28/11/2026. Sin simular. Lo pasa el matemático a `informes/m3-tolerancias.md`.*
*Guiones y números en `figuras/`: `m3_S6E_pico.py` → `m3-S6E-pico.json`; `m3_3C_errores.py` → `m3-3C-errores.json`; `m3_3C_pluma_ruido.py` → `m3-3C-pluma-ruido.json`; `m3_3C_esquema_corriente.py` → `m3-3C-esquema-corriente.json`.*

**Siglas.** σ = error de una desviación típica. SEM = error de la media. N_ef = número de muestras independientes. LJP = potencial de unión de la pipeta (−13 mV, ya restado por los autores). S6E y 3C: figuras de Barth-Maron 2023.
**Marcas.** 🟢 medido · 🟡 leído de figura · ⚪ supuesto o juicio, con su porqué.

## 1. La tabla (σ_dato para la regla z)

| Exigencia | Valor real | **σ_dato** | Origen | De qué está hecho |
|---|---|---|---|---|
| **A2-m** pico de la media | 83,5 Hz | **9 Hz** (cotas 5–15) | 🟡 + ⚪ | error de la media de 6 células ≈ 8,5 Hz ⊕ lectura 1,5 Hz (§2). **El ± 5 provisional es la cota mínima, no el valor.** |
| A2-r umbral de «responde» | célula más baja en el pico: 25–47 Hz | umbral recomendado **20 Hz** | 🟡 + ⚪ | 40 Hz podría suspender a una célula real (§2.3) |
| **R2** voltaje de partida | −45,3 mV (−45,27) | **0,5 mV** | 🟡 | media de 1,76 s de figura: SEM 0,41 (N_ef 9; con bloques 0,40) ⊕ lectura 0,05 ⊕ sesgo de la línea media de la tinta 0,3 ⚪. Igual con 3 s y con 6 s |
| **R3** primer disparo, escala 6 s | 0,169 s | **0,006 s** | 🟡 | escala ± 1,2 % (0,002) ⊕ dos métodos 0,002 ⊕ origen t = 0 (un paso de puntos) 0,003 ⊕ pico frente a centro 0,004 |
| **R3** primer disparo, escala 3 s | 0,085 s | **0,003 s** | 🟡 | todo × 0,5 |
| **R6** altura del disparo | **29,1 mV** (media de 8; mediana 29,0; no 28) | **2 mV** | ⚪ (lectura 0,5 🟡) | SEM de las 8 alturas 0,36 ⊕ base y borde de la pluma 0,4 → 0,5; más ≈ 1 mV de posible recorte por filtro y dibujo ⚪, que solo baja la altura |
| **R8** meseta | −23,6 mV (−23,56) | **0,4 mV** | 🟡 | SEM 0,29 (N_ef 34; bloques 0,24) ⊕ lectura 0,05 ⊕ sesgo de línea media 0,3 ⚪. Ventana 0,3–5,5 s sin ± 60 ms por disparo (con 3 s: 0,15–2,75 s y ± 30 ms) |
| Salto ΔV (si se usa) | 21,7 mV | 0,5 mV | 🟡 | R8 − R2 |
| LJP (común a R2 y R8) | — | ± 2 mV | ⚪ | No entra en σ si el protocolo **impone** −45,3: el error es el mismo en la partida y en la meseta. Se puede ver como sensibilidad (partir de −43,3 y −47,3) |
| D13 ruido antes, sd | 1,24 visto → **≈ 1,4 mV real** (1,35–1,5) | — | ⚪ de origen 🟡 | la pluma quita ≈ 12 % (§3.2) |
| D6 ruido en la meseta, sd | 1,71 visto → **≈ 2,0 mV real** (1,9–2,1) | — | ⚪ de origen 🟡 | ídem |

**Aviso para la regla z (al matemático):** la 3C es **un solo barrido** de una célula. Para R3 (y R8), la variabilidad de un barrido a otro de la célula real no se ve en la figura. La comparación justa de un barrido con el modelo usa la **dispersión entre semillas del modelo (DE)**, no el error de su media (DE/√n). Lo dejo como recomendación ⚪.

## 2. A2-m: S6E célula a célula

### 2.1 Qué se puede leer y qué no
- La S6E es un JPEG: **1 columna = 32,6 ms y 1 fila = 0,69 Hz**. El pico de las 6 células cabe en **4 columnas** (0,10–0,23 s desde la barra) y queda debajo de la línea negra (la media).
- **Las líneas grises son opacas:** en la zona más densa (23 LN al azar) el gris es el mismo que el de una línea suelta (mediana 203). Los solapes **no se pueden contar**.
- **Conclusión honrada:** los picos de las 6 células **no se pueden leer uno a uno**. Lo que sí se lee (`m3-S6E-pico.json`, columna a columna):

| Columna (s desde la barra) | Media (tinta negra) | Tinta gris: mín – máx |
|---|---|---|
| 0,088 | 0–7 Hz | 2–58 Hz (una célula sale antes que las demás) |
| 0,121 | 6–53 | 2 – **≥ 99,8 (techo)** |
| 0,153 | 46–81 | 11–41 por debajo de la media (una célula tarda) – **techo** |
| **0,186 (pico de la media)** | 62–**83,2** | **25–47** – 98 |
| 0,218 | 53–77 | 24–41 – **techo** |
| 0,251 | 40–57 | 15 – 86 |

### 2.2 Cuántas pasan del techo
- **Al menos 1 célula pasa de 99,8 Hz.** Hay gris en el techo en 4 columnas seguidas (0,10–0,23 s).
- **«Al menos 2 de 6» (S21, `bmS6E_tolerancias.md` §4) no se puede demostrar:** es una sola mancha continua de 130 ms, que cuadra con una célula por encima de 100 Hz durante 130 ms o con varias. Corrijo mi lectura anterior: «≥ 1 seguro; ≥ 2 posible».
- Cuánto pasan, no se sabe: el panel corta en el techo. Cota ⚪: ≈ 150 Hz (11 disparos en ≈ 75 ms con la Hanning de 150 ms).

### 2.3 La célula más baja
- En la columna del pico, la tinta gris más baja está a **≈ 45 Hz** (gris claro, seguro) y hay una marca tenue aislada a **≈ 25 Hz** (puede ser una célula que responde poco o un resto del JPEG; parte de la tinta de 46–62 Hz puede ser el borde de la línea negra gruesa).
- Media 83,5 Hz → la más baja está entre el 30 % y el 56 % de la media. Para A2-g (la 115447 entre el 40 % y el 100 % de las otras): la real más baja cae en esa banda o justo por debajo.
- **A2-r:** «6/6 ≥ 40 Hz» **no está demostrado** con S6E. Recomiendo ⚪ que «responde» sea **pico ≥ 20 Hz**: sigue separando una Full muda (0 Hz) y no suspende a la célula real más baja.

### 2.4 El error de la media (lo que pide la regla z)
Con la media fija (83,5), al menos una célula ≥ 99,8 y la más baja entre 25 y 62 Hz (debajo de la negra no se ve), la desviación entre células en el pico sale así ⚪:

| Reparto de las 6 (Hz) | DE entre células | **SEM = DE/√6** |
|---|---|---|
| lo más apretado posible: {62, 85, 85, 85, 85, 99,8} | 12 | **4,9** (cota mínima) |
| más probable: la más baja ≈ 45, una ≈ 100–115 | 19–22 | **7,9–9,1** |
| la más baja 25, el resto pegado al techo | 29 | 11,7 |
| una célula a 150 Hz | 37 | 15 |

**Decido σ_dato(A2-m) = √(8,5² + 1,5²) ≈ 9 Hz** (± 18 Hz al 95 %). Es ⚪ de origen 🟡: el reparto de las células tapadas es un supuesto. El ± 5 provisional solo se daría si las 4 células tapadas estuvieran todas juntas bajo la línea negra.

**Sesgo que no entra en σ (aviso al matemático):** las 6 células son de 6 moscas distintas (🟢, «Each cell was recorded in a different fly»). Su arranque se desfasa ≈ 60–100 ms (una sube a 58 Hz a 0,09 s; otra sigue por debajo de 41 a 0,15 s) 🟡. Ese desfase **rebaja el pico de la media real**. Las 4 Full del modelo arrancan con el mismo olor a la vez, así que su media no se rebaja. El modelo tenderá a salir alto en A2-m sin estar mal. Propongo dar también A2-m con un desfase al azar por célula de ± 40 ms ⚪ (solo informa).

## 3. La Fig. 3C

### 3.1 Protocolo: ¿el de la Patchy? — **Sí en el tiempo; la corriente más probable es 50 pA**
1. **Mismo barrido** 🟡 (vector del PDF, `m3-3C-esquema-corriente.json`):
   - los bordes del escalón coinciden: Full 486,1318 / 529,2540 pt y Patchy 486,1309 / 529,2531 pt (0,0009 pt = 0,13 ms);
   - **y también el principio y el final del barrido**: 471,665–544,471 pt (Full) frente a 471,656–544,465 (Patchy), 1 ms.

   Es el mismo archivo de protocolo: confirmo S20 en lo que toca al **tiempo**. Lo que diga el pie de la Patchy («3-s pulses») vale para la Full.
2. **La amplitud: el esquema de corriente de la Full es una copia de la línea de 50 pA** 🟡:
   - las 4 líneas grises de la Patchy están **dibujadas a escala**: altura = 0,0618 pt/pA × I, con restos < 0,006 pt (0,1 pA);
   - la línea de la Full es la de 50 pA **vértice a vértice** (76 vértices, diferencia vertical ≤ 0,001 pt), bajada 50,821 pt y con la cola final 0,57 pt más corta;
   - leída a la escala del panel: **50,0 ± 0,03 pA**.
3. **Por qué no es seguro:** el diseñador pudo copiar la línea de abajo solo para indicar «aquí hubo un escalón». Y la biología tira un poco hacia corrientes más altas ⚪: la Full es más grande que la Patchy, así que con la misma membrana su R debería ser menor. La R de la Patchy en este panel es de 280–430 MΩ, y 50 pA daría a la Full R = 434 MΩ.
4. **Probabilidades** ⚪ (juicio con lo anterior):

   | Corriente | R de la 3C (21,7 mV / I) | Probabilidad |
   |---|---|---|
   | **50 pA** | 434 MΩ | **≈ 55 %** |
   | 75 pA | 289 MΩ | ≈ 10 % |
   | 100 pA | 217 MΩ | ≈ 20 % |
   | 125 pA | 174 MΩ | ≈ 15 % |

   Una cuenta pasiva más (ΔV lento × C / τ con C 370–500 pF y τ 41–70 ms) da 30–110 pA. Es compatible con todas menos 125 y no decide.
5. **Para el director (propuesta para MISION §9):**
   - B-fiel debería correr **también 50 pA**, que es la lectura literal y la más probable; hoy solo están 100 y 125.
   - No es volver a «40/50/60»: el 50 sale ahora del dibujo vectorial, dentro del protocolo de 50/75/100/125.
   - **Ojo:** con R ≈ 200 MΩ y 50 pA, el modelo sube ≈ 10 mV, no 21,7. R8 lo marcará como fallo de R, no del sodio. Hay que leerlo así.

### 3.2 Duración: **3 s, con un peso de 60/40 (sin cambio)**
- **Lo nuevo apoya que la Full llevó el protocolo de la Patchy** (mismo barrido al ms), así que el «3-s pulses» del pie y el «duration of 3s» de la tesis valen para la Full.
- **Pero no dice nada nuevo de la barra «1 sec»**, que da 6,00 ± 0,07 s.
- Además, el cuidado del dibujo (escalones a escala con 0,006 pt de error) muestra a un autor de figuras preciso, y eso pesa un poco a favor de la barra.
- Las dos cosas se compensan. Me quedo en **3 s ⚪ (60/40)**, con 3,00 ± 0,04 s o 6,00 ± 0,07 s, y nada intermedio.
- El barrido sería de 1,0 + 3 + 1,06 s o de 2,0 + 6 + 2,1 s: los dos son números redondos y no deciden.

### 3.3 Tiempos de los 8 disparos (para R7) 🟡
σ de cada tiempo = √((0,012·t)² + 0,004²) s.

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| escala 6 s | 0,169 | 0,594 | 0,870 | 1,004 | 2,081 | 2,885 | 4,222 | 5,981 |
| escala 3 s | 0,085 | 0,297 | 0,435 | 0,502 | 1,041 | 1,443 | 2,111 | 2,991 |

- R7 en el dato: el último cae en el último 25 % ✓; en la segunda mitad hay **exactamente 2** ✓ (justo en el límite).
- Intervalos entre disparos (escala 6 s): 0,43 · 0,28 · 0,13 · 1,08 · 0,80 · 1,34 · 1,76 s. Coeficiente de variación (CV) 0,72: muy irregulares.
- No hay ningún disparo escondido en la subida: el máximo de la tinta en 0–0,14 s es −24,1 mV.

**Error en la misión, para MISION §9:**
- R5 dice «4 de 8 tras la mitad» y S8 dice «la mitad en la segunda mitad del escalón». **No es así: tras la mitad hay 2 de 8.**
- Hay 4 de 8 **tras el primer tercio** (tras 2 s con 6 s; tras 1 s con 3 s), que es la definición que usaba la misión 2.
- El matemático tiene que elegir una y escribir el dato que le corresponde.

### 3.4 D13: cuánto suaviza la pluma (`m3-3C-pluma-ruido.json`)
Método ⚪: ruido de Ornstein-Uhlenbeck (ruido con memoria de τ ms) que se pasa por la misma pluma (elipse de 28,7 ms × 0,36 mV) y se compara su autocorrelación con la medida.
- **D13:** el que mejor encaja tiene τ ≈ 80 ms en tiempo de figura (80 ms reales si el escalón es de 6 s; 40 ms si es de 3 s). La autocorrelación sale 0,93 / 0,79 / 0,62 / 0,38, frente a 0,92 / 0,79 / 0,63 / 0,41 medida. La pluma deja el 87–91 % de la sd: **real ≈ 1,4 mV** (1,35–1,5).
- **D6:** τ ≈ 50–60 ms; **real ≈ 2,0 mV** (1,9–2,1).
- **Límite:** un ruido más rápido que ≈ 10 ms quedaría rebajado × 2–3 y **no se ve**. La figura da la sd real como **cota inferior** para ese ruido rápido; para el ruido lento, el valor de arriba.

## 4. Lo que no he hecho en esta tanda
- La tasa de cada célula a 0,3 s y a 0,55 s: en la bajada las líneas tampoco se separan con seguridad. Sigue valiendo la envolvente de `bmS6E.json` (A3 no decide).
- La Fig. 2D (tarea 3 de mi papel). Un dato para entonces: el pie da **n = 17** Full a 10⁻²; el equipo usaba 13.
