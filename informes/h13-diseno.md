# H13: corriente persistente de sodio (con CORRIENTE, no solo umbral) que se inactiva despacio. Diseño, SIN programar

*Técnico, 22/11/2026. Encargo: PLAN §12.45. Leídos: `informes/biologia-adaptacion.md`, `informes/ingenieria-diagnostico.md` («H-Cp»), `lecturas/sodio-uso.md`, `lecturas/sodio-neuronas.md`, `lecturas/h11-adaptacion-ln.md` y `lecturas/h7-ruido-crece.md` §8.1. Las cuentas de §5 son a mano, con las fórmulas; no he simulado nada.*

**Siglas.**
- **NaP** = corriente persistente de sodio.
- **NaT** = corriente transitoria de sodio (la del disparo).
- **m∞** = activación en equilibrio.
- **s** = disponibilidad lenta (inactivación lenta).
- **h** = disponibilidad rápida (F).
- **E_Na** = potencial de inversión del sodio.
- **SIZ** = zona donde nace el disparo.
- 🟢 medido · 🟡 de un modelo ajustado o leído de figura · ⚪ supuesto mío.

## 1. La pieza

```
I_NaP = g_NaP · m∞(V) · s(t) · (V − E_Na)          (corriente de ENTRADA: V < E_Na)
m∞(V) = 1 / (1 + e^((V½m − V)/km))                  instantánea ⚪ (se abre en ms; lo que importa aquí son segundos)
ds/dt: la MISMA s que ya lleva la pieza C (curva s∞, entrada, recuperación, golpe por disparo), en valor ABSOLUTO (s = dispC·s(reposo))
```

- **Dónde:** en la SIZ.
  - Con H1 en serie (`segmento.enSerie`, la anatomía de §10.9), la corriente entra en la ecuación del SEGMENTO. Es lo coherente: el sodio está en el neurito y el umbral se mira allí.
  - Sin segmento, entraría en la parte cercana de la zona y de la copia del soma, que son la misma célula. Es peor: la cercana es el soma.
  - **Propuesta: H13 solo con el segmento en serie y `huella −1`.**
- **Cálculo:** como B y E, una conductancia g_ef = g_NaP·m∞(V)·s, tomada constante en el paso (V a mitad de paso) dentro del trapecio, con su fuente g_ef·(E_Na − V0).
- **Durante el refractario** (segmento fijo), la NaP no cambia el voltaje del segmento, pero s sigue su curso.

## 2. Qué número tiene dato, cuál es préstamo y cuál queda libre

| Número | Valor | Origen | Marca |
|---|---|---|---|
| E_Na | **+47 mV** (+48 en DUM) | O'Dowd y Aldrich 1988: neuronas de embrión de *Drosophila* en cultivo; Lapied 2001 (cucaracha) | 🟢 (mosca, pero embrión en cultivo) |
| Que existe NaP en LN | sí; «umbral de desactivación» −45 mV a 23 °C | Sun 2012, LN de GABA del lóbulo antenal | 🟢 (sin curvas ni densidad) |
| Activación V½m / km | **−48,8 / 3,7** | modelo de aCC de Lin 2012 (Tabla 2), ajustado a O'Dowd y a ovocitos | 🟡 préstamo de modelo. Comprobación cruzada: con ella, m∞(−45) = 0,74 y m∞(−55) = 0,16, que encaja con «se desactiva por debajo de −45/−55» de Sun ⚪ |
| Inactivación lenta: curva s∞ | Wang −44,5/5,6 (ovocito, DmNav9-1) · DUM −70/10,5 (cucaracha) · Fleidervish −43,8/14,4 (mamífero, la de la propia NaP) | Wang 2013 🟢 · Lapied 2001 🟢 · Fleidervish 1996 🟢 | préstamos (ninguno en LN) |
| Inactivación lenta: τ de entrada | 3,58 s a −10 mV (Wang) · 0,86–2,33 s (Fleidervish) · 2,06 s a +20 mV, la propia NaP (Fleidervish y Gutnick 1996) | ídem | préstamos |
| Inactivación lenta: recuperación | 0,23 s (81 %) / 5,1 s (19 %) (Wang) · 2,31 s a −70 mV, la NaP (Fleidervish y Gutnick) | ídem | préstamos |
| **Densidad** | **14,2 ± 2,1 pA/pF** de persistente (transitoria 29,4) | aCC de larva, *sda* (Lin 2012) | 🟢 préstamo de motoneurona |
| Fracción persistente/transitoria | 20,5 % (aCC de embrión) · ≈ 25 % (larva) · 10 % (DmNav9-1) · 1,5–9,5 % (ovocitos) | Lin 2009, Wang 2013 | 🟢 préstamos |
| **Sobre qué membrana va la densidad (cuánta área tiene sodio)** | segmento 2,44 pF · parte cercana 13,5 pF · … | — | **LIBRE ⚪** |

**De la densidad a la conductancia ⚪.** 14,2 pA/pF es la corriente persistente máxima. Si se midió donde m∞ ≈ 1 (≈ −30 mV; el voltaje exacto de la medida hay que confirmarlo con el investigador), entonces g/C ≈ 14,2 / |−30 − 47| ≈ **0,18 nS/pF**.

**Lo que queda libre de verdad: UN número, g_NaP total** (densidad × área con sodio).
- Por la anatomía (sodio en el neurito, §10.9): 0,18 × 2,44 pF = **0,45 nS**.
- Si el sodio llegara a la membrana del soma: 0,18 × 13,5 = 2,5 nS.
- Por la fracción: no se puede, porque no conocemos la NaT de la Full (el motor no tiene NaT: el disparo es por umbral).
- **Propuesta ⚪:** declarar 0,45 nS (anatomía + densidad de aCC) con un margen ×0,5 / ×2, SIN elegir mirando dianas. Si se quiere calibrar, que sea UNA diana declarada antes.

## 3. Cómo encaja con F, C y P sin contar dos veces el sodio

- **Una sola población de canales (Para) y una sola s.** La inactivación lenta de la NaP es la del mismo canal, así que la s de la NaP debe ser LA MISMA que la de la pieza C, no una segunda. Si no, la entrada en la lenta se contaría dos veces.
  - Fleidervish y Gutnick midieron que la NaP tiene inactivación lenta con τ ≈ 2 s, del orden de la de la transitoria.
  - En la versión principal, la curva y las τ de s son las de C (Wang, DUM o Fleidervish, como variantes).
- **Una NaP que se inactiva despacio implica que la fracción persistente NO resiste la inactivación lenta.** Entonces, en el umbral:

  ```
  disponibilidad del disparo  A = s · (P + (1 − P)·h)
  ```

  - P es el suelo de la puerta RÁPIDA: la NaP no se inactiva deprisa, pero sí despacio. Esto es EXACTAMENTE F con pF = P y C sin suelo, como estaba el motor antes de H12.
  - **NO se usa `adapt.sodioPersistente`.** Esa opción supone que P resiste también la lenta (A = P + (1 − P)·h·s), que es lo contrario de H13.
  - Lo correcto para H13 es F con p = P y C normal.
- **Coherencia entre P (en el umbral) y g_NaP (en la corriente):** los dos describen los mismos canales. Si P y la densidad salen del mismo trabajo (aCC: P 0,205 y 14,2 pA/pF, Lin 2009/2012), son coherentes. Mezclar orígenes (por ejemplo, P 0,10 de ovocito con la densidad de aCC) se declara ⚪.
- **No hay doble cuenta entre umbral y corriente.** El umbral (F, C, P) describe la transitoria que hace el disparo, y la NaP es la corriente por debajo del umbral. Son dos efectos distintos del mismo canal. Lo que no se puede es usar el MISMO dato para dos cosas distintas, y aquí P y g_NaP son datos distintos.

## 4. Cómo cambia la I(V): el sello y la R hay que rehacerlos

- **La NaP mete una corriente de entrada que depende mucho del voltaje cerca de −45 mV,** justo donde el sello sostiene la célula. La I(V) estacionaria de la célula pasa a ser:

  ```
  I_célula(V) = (V − V0)/Rp + (B, E) + g_NaP·m∞(V)·s∞(V)·(V − E_Na) − [lo mismo en V0]
  ```

  La NaP se cuenta respecto al reposo, como B y E: en el reposo −63, m∞ es 0,02 y aporta poco.
- **`rTotal` tiene que incluirla:**
  - en `rPasivaPara`, como término de Icel;
  - en la medida por protocolo, en la neurona interna de la simulación, que hoy solo lleva B y E y tendría que llevar también la NaP, C y el segmento en serie.
  - La R pasiva que salga será MENOR, porque la NaP hace a la célula más «resistente» cerca de −45 y la fuga tiene que compensarlo.
  - El sello también cambia.
  - Todo esto es cálculo, no ajuste: se hace con el protocolo de la medida (D1 y D3, ya decididos).
- **Pendiente negativa y estabilidad (comprobación obligatoria antes de correr):**
  - Pendiente de la NaP a −45,3: g·s∞·[m∞ + m∞′·(V − E_Na)], con m∞ = 0,72, m∞′ = m∞(1 − m∞)/k = 0,054 por mV y V − E_Na = −92. Sale ≈ **−4,3·g·s**: una pendiente NEGATIVA.
  - Para que el estado sostenido en −45,3 sea estable, la pendiente total debe ser positiva: 1/Rp + 1/Rs + (B, E) > 4,3·g·s.
  - Con g 0,45 nS y s(−45) ≈ 0,55 (Wang, en equilibrio): 1,1 nS frente a ≈ 2,3 nS de fuga + sello → **estable**.
  - Con g 2,5 nS: 5,9 nS → **inestable**. La célula no podría estar quieta en −45,3 como la real.
  - **Es un límite físico con dato (la célula real está estable en −45,3): g_NaP·s(−45) ≲ 0,5 nS**, que deja fuera el 2,5 nS de «todo el soma». El motor lo comprobará y dará error si no hay solución estable.
- **La R medida sube mientras la NaP se inactiva** («H-Cp» del ingeniero): es la firma que se distingue de la bomba (R igual) y del potasio (R baja), y se mide con pulsos de prueba. El banco puede verlo con `b.grabar`.

## 5. Qué predice antes de correr (cuentas a mano ⚪; ninguna diana usada)

- **En la meseta (−23,5 mV):** m∞ ≈ 1, así que I_NaP ≈ −g·s·70 pA (g en nS).
  - Con g 0,45 y s de partida ≈ 0,55: ≈ **−17 pA** de entrada al empezar.
  - Esa corriente baja a medida que s cae hacia s∞(−23,5) ≈ 0,024 (Wang), con la τ de entrada (0,9–3,6 s).
  - Con unos 435 MΩ efectivos, eso es una **deriva negativa del voltaje de ≈ 7 mV en segundos**. Es la forma de la deriva de Seki y del ≈ 7 mV que pide el matemático. No lo uso para elegir nada: es la previsión.
  - Al mismo tiempo, s sube el umbral (pieza C). Las dos cosas van en el mismo sentido: menos disparos tardíos.
- **Al empezar el escalón:** la NaP ya está abierta y parcialmente inactivada por el sello. Se suma corriente de entrada, y eso adelanta el primer disparo, en contra de D7.
  - Con F pF = P, el suelo rápido sube con P y la subida del umbral durante el sello es menor. Riesgo conocido de H12.
  - El banco lo verá. Hago constar que **H13 puede EMPEORAR D7**.
- **Con olor o con corriente grande:** la NaP se inactiva y la adaptación se acentúa («highly transient», Fig. S6E–F). Es una previsión cualitativa.

## 6. Plan de programación (cuando lo ordenes)

- **Opción** `NaP: { g_nS, Vhalf, k, ENa, sitio: 'segmento' }`, apagada por defecto. Requiere C (usa su s), el segmento en serie y huella −1, y da error si se combina con `sodioPersistente`.
- **`rTotal`:** la NaP entra en `rPasivaPara` (estacionario) y en `medirProtocoloRT` (la neurona interna lleva NaP, C y el segmento). Comprobación de estabilidad en −Vantes: si no la hay, da error.
- **Pruebas previstas:**
  1. apagada = f830af8f, bit a bit;
  2. I_NaP en equilibrio = g·m∞·s·(V − E_Na) a varios voltajes, con la célula fijada por corriente;
  3. s igual a la de C, en cada ms;
  4. con NaP, el sello y la R siguen dando V antes −45,3 ± 0,01 y ΔV 21,75 ± 0,01;
  5. caso inestable (g grande) → error;
  6. dt 0,05 frente a 0,01.
- **Decisiones que necesito de ti antes de programar:**
  - g_NaP (o el área con sodio) y su margen;
  - qué curva y qué τ de s (variantes Wang, DUM, Fleidervish);
  - qué P va en F (el mismo origen que la densidad).
