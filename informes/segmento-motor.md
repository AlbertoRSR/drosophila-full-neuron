# Piezas nuevas en la copia del motor (ronda 2)

*Técnico, 21/11/2026. Todas son opciones APAGADAS por defecto: sin ellas, la copia da exactamente lo mismo que el motor real. La igualdad está en `informes/igualdad-ronda2.md`.*

**Dónde está todo:**
- motor: `equipo/motor/flybrain-real.js`;
- comprobación de que las piezas están bien hechas: `equipo/motor/prueba_segmento.js`;
- registro de cambios: `equipo/motor/CAMBIOS-MOTOR.md`.

**Siglas:**
- Full = lLN2F_b, neurona 7178.
- Cercana / resto = las dos partes de la membrana (13,5 pF y 581 pF).
- Segmento = segmento de disparo (zona tipo axón donde nace el disparo).
- Las piezas de adaptación:
  - A: potasio activado por calcio;
  - B: potasio KCNQ;
  - C: inactivación lenta del sodio;
  - D: bomba de sodio-potasio;
  - E: potasio rápido Shaker;
  - F: inactivación rápida del sodio.

Ningún valor nuevo tiene número por defecto elegido por mí. Las dos únicas excepciones son los valores medidos que dio el director: C absoluta −44,5 y 5,6 (Wang 2013 🟢), y el sello −46 / 0 mV con escalón de 50 pA. Estos son los de los bancos y se pueden cambiar.

---

## 1. Montaje corregido (prioridad 1)

### 1a. A, B y E en nS absolutos
- **Opciones:** `adapt.A.nS`, `adapt.B.nS` y `adapt.E.nS` (número o lista por neurona). Es la conductancia máxima en nS.
- **Qué cambia:** ya no varía al cambiar R. Internamente, rho = nS × R / 1000. Si se da `nS`, tiene prioridad sobre `rho`.
- **E como densidad:** `adapt.E.nSporPF` sigue igual: densidad × capacidad de la parte CERCANA, 0,041 × 13,5 = 0,55 nS.
- **`E.capacidad: 'total'` está RETIRADA** (revisor, 21/11): E solo actúa en la parte cercana, así que lo único coherente es 0,55 nS. Pedirla da error.
- **Comprobación:** `prueba_segmento.js` §5. Con nS se obtiene lo mismo que con el rho equivalente.

### 1b. R total = X (fuga pasiva calculada)
- **Opción:** `rTotal: { R, mantener, Ipaso, Vsello, Esello }`. También hay una función exportada, `rPasivaPara(...)`, para que el banco vea el cálculo sin crear el cerebro.
- **Qué hace:** la R de la membrana pasa a ser la PASIVA. Esa R pasiva es la que, junto con B y E en estado estacionario, da la R total pedida, medida como Barth-Maron:
  - el sello deja la célula cerca de −45,0 mV (`Vsello`, −45 por defecto desde las 23:18, PLAN §5);
  - se da un escalón de 50 pA sin disparos;
  - R medida = ΔV/ΔI.
  - La R pedida se compara con la de una célula lineal con esa R y el mismo sello.
  - A y D no conducen sin disparos. C y F no conducen.
- **Es un cálculo con bisección, no un ajuste:** no mira disparos ni dianas.
- **Hace falta dar A, B y E en nS.** Con rho «× 1/R», el motor da error, porque la conductancia cambiaría al cambiar R.
- **Decisión que NO he tomado** (`mantener`, obligatorio con dos partes):
  - `'tau'`: se queda τ = 66 ms (decisión de Alberto) y cambia la unión cercana–resto (gc);
  - `'union'`: se queda la unión gc de la membrana dada y cambia τ, es decir, la fuga de las dos partes.
  - El director o Alberto deben elegir. Afecta a D4 (subida de golpe), que se usó para fijar τ 66.
- **Ejemplos del cálculo** (son valores de PRUEBA, no una propuesta):
  - Solo E con 0,55 nS y B = 0: R pasiva 620,2 MΩ. Sale MENOR que 630 porque, en estado estacionario, E conduce más a −46 que a −23 (se inactiva al subir). El voltaje antes del escalón sale −46,45 en vez de −46.
  - B 0,12 nS + E 0,55 nS: R pasiva 658,7 MΩ.
    - Con `mantener 'tau'`: τ 66 y unión 1,544 nS.
    - Con `mantener 'union'`: unión 1,640 nS y τ 77,85 ms.
    - En los dos casos, el motor, medido con el protocolo, da 460,01 MΩ frente a los 460,00 pedidos (630 en paralelo con el sello de 1705). Antes del escalón −45,93 y meseta −22,93 mV.
- **⚪ Simplificación:** se usa el estado estacionario, aunque la meseta real se mide entre 0,3 y 5,6 s y B tarda 1,7 s.

### 1c. Pieza C con ka propia y curva absoluta
- **`adapt.C.ka`:** ya existía, con valor por defecto 5. Para la misma pendiente que F: `C.ka = 5.5`.
- **`adapt.C.curva = 'absoluta'`:** la disponibilidad es 1/(1 + e^((V − V½)/k)), con V½ = `C.vHalf` (−44,5 por defecto) y k = `C.k` (5,6 por defecto), Wang 2013 🟢.
  - Sigue normalizada a su valor en el reposo propio, como antes.
  - `C.c > 0` solo enciende la pieza; el valor de c ya no mueve la curva.
- **Sin `curva`, todo sigue como antes:** curva centrada en «umbral − 5·(c − 1)» y k 5.
- **Comprobación:** `prueba_segmento.js` §8 (estado estacionario frente a la fórmula).

### 1d. Reinicio de 6 mV
- Ningún banco del equipo lo usa: `banco/banco_full.js` y `full_prueba30.js` pasan `reinicio: 0`.
- Solo lo usa la red (`al_noche/replicas.js` con AL_FULL), que no se toca.
- Queda apuntado como retirado en el código de la copia (comentario junto a `disparo.reinicio`) y en `CAMBIOS-MOTOR.md`.

---

## 2. Segmento de disparo (prioridad 2)

### Opción

`segmento: { C, g, tau, referencia, dibujar }`, solo en neuronas de dos partes.

| Parámetro | Qué es | Valor por defecto |
|---|---|---|
| `C` | capacidad del segmento (pF; 0 = sin segmento) | ninguno |
| `g` | unión con la parte cercana (nS) | ninguno |
| `tau` | constante de su fuga (ms), o `'neurona'` = la misma τ de la neurona | ninguno |
| `referencia` | `'cercana'`, `'soma'` o `'segmento'`: voltaje, ANTES del paso, al que se resta el bajón | ninguno; obligatorio si hay bajón |
| `dibujar` | si es `true`, el disparo se dibuja como escalón a vDisparo (+20 mV) durante msDisparo (1 ms) | `false` |

Ecuaciones (u = v − reposo):

```
C·du1/dt  = −(C/τ)u1 − adaptación(A, B, D, E) + gc(u2 − u1) + gs(us − u1) + I_sinapsis + I_electrodo + I_cercana
C2·du2/dt = −(C2/τ)u2 + gc(u1 − u2) + I_resto
Cs·dus/dt = −(Cs/τs)us + gs(u1 − us) + I_segmento
```

- **En el segmento** se miran:
  - el umbral: reposo + dist + C + F;
  - F y C, con el voltaje del segmento;
  - el reinicio/bajón y el refractario: el segmento queda fijo 2 ms.
- **En la parte cercana** siguen B y E (con el voltaje de la cercana), A y D.
- **La parte cercana y el resto nunca se reinician ni se congelan:** el segmento las arrastra por gs.
- **Cálculo:** regla del trapecio con el sistema 3 × 3 exacto en cada paso, como `pasoAd`.
- **Soma aparte (huella):** se quita con `disparo.huella = -1`. Entonces el electrodo lee la parte cercana, que es la que está unida al segmento. **Con el segmento hay que quitarlo**, para no contar dos veces la separación soma–zona (H3). Si se deja, el «soma aparte» sigue siendo una copia SIN segmento y no vería el cable.
- **Corrientes por sitio, para el ruido:** `b.setCurrentEn(i, donde, pA)`, con donde = `'cercana'`, `'resto'`, `'segmento'` (las tres necesitan segmento) o `'soma'` (necesita soma aparte).
  - Se suman a `setCurrent`, que sigue siendo el electrodo y entra en la cercana.
  - El tamaño del ruido no lo toca el motor: el banco usa el mismo OU (4,9 pA, 80 ms) y solo cambia el sitio.
- **Registro:** `b.grabar(i, cadaPasos)` y `b.grabacion()` devuelven listas por paso de:
  - t, soma, cercana, resto y segmento;
  - subeF y subeC (mV);
  - umbral total.
  
  `b.vSeg(i)` da el voltaje del segmento y `b.segmento(i)` sus parámetros y la R de entrada con el segmento.
- **Ojo:** el segmento añade una fuga en paralelo. La R de entrada baja un poco; `b.segmento(i).R_entrada_MOhm` dice cuánto. Con rTotal hoy no se tiene en cuenta el segmento; si hace falta, se añade.

### ¿Puede el motor dar una forma de disparo suficiente para medir su altura en el soma (D14)?

**Respuesta corta: NO para usar D14 como calibración. Sí para D14 cualitativo** (disparo «pequeño» en el soma frente a «completo»).

- **Sin `dibujar`, el motor no dibuja el disparo.** En el soma solo llega el bajón filtrado por la unión; la «altura» del disparo en el soma no existe.
- **Con `dibujar`, el disparo es un escalón cuadrado:** el segmento queda fijo a +20 mV durante 1 ms.
  - Arreglo de las 23:18 (hallazgo del revisor): durante ese ms, F y C ya no se relajan, porque su paso por +20 mV ya se cuenta de golpe al disparar. Antes se inactivaban dos veces (F ≈ 13 % más). Esos dos números (`vDisparo` y `msDisparo`) ya existían en el motor para A–F y son ⚪.
  - La parte cercana recibe gs·(20 − V) durante 1 ms. La altura que se ve en el soma depende casi solo del ÁREA del disparo (amplitud × duración), porque la cercana (13,5 pF, τ rápida 7 ms) lo filtra mucho.
  - Si el área real es el doble o la mitad, la altura en el soma cambia en esa proporción. Usar D14 para fijar gs trasladaría ese error a gs.
  - Además, la unión es UNA conductancia (cable «concentrado»). Un axón real filtra más un pulso de 1 ms que una conductancia sola.
- **Qué haría falta para usar D14 en serio:**
  1. **Forma impuesta medida:** dibujar el disparo en el segmento con una forma tomada de un registro (amplitud y anchura; por ejemplo, la anchura de 1,86–2,12 ms de Seki 2010 🟢, pero en el SOMA). Habría que tener la forma en el sitio de inicio, y en la Full no existe. Programarlo es fácil (`dibujar: { forma: [...], dt }`). Lo dejo propuesto, sin hacer.
  2. **Disparo calculado:** sodio y potasio de verdad en el segmento, tipo Hodgkin-Huxley. Hacen falta densidades y cinéticas medidas en ese sitio; sin ellas sería un parche.
  3. **Cable con varios trozos** entre la cercana y el segmento, si la geometría (investigador) da una longitud en la que el filtrado a 1 ms importe.

---

## 3. Comprobación de que las piezas están bien hechas (`prueba_segmento.js`)

Resultados en `informes/igualdad-ronda2.md` §3.

No son dianas: solo comprueban:
- que el estado estacionario de los tres compartimentos coincide con la solución exacta, entre en el sitio que entre la corriente;
- que, con una unión enorme, el segmento sigue a la cercana;
- el refractario, el bajón y el dibujo en el registro;
- que el paso de tiempo de 0,05 ms y el de 0,01 ms dan casi lo mismo;
- que los nS equivalen al rho;
- que da error si falta un dato;
- que rTotal da la R pedida, medida en el propio motor;
- que la curva absoluta de C coincide con su fórmula.
