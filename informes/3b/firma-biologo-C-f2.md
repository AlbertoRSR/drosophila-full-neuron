# Firma del biólogo · `modelos/full-C/parametros.json` y dos piezas nuevas (Fase 2) — 04/12/2026

*He revisado el origen y el uso de cada número de `modelos/full-C/parametros.json` y las dos piezas nuevas respecto al plan. Cifras re-comprobadas en Wang 2013 (Tablas 1, 2 y S1; Fig. 2A), O'Dowd y Aldrich 1988 (Fig. 3, Tabla 1), Gouwens y Wilson 2009 (Tabla 1) y Seki 2010 (Tabla 1). Marcas: 🟢 medido · 🟡 de figura · ⚪ supuesto o «mi juicio».*

**Resumen:** se firma, sin vetos. Hay **un error que corregir** (E_L: el valor no coincide con su origen), una **marca que corregir** (las curvas medias de Para no son 🟢 tal cual), una **cuenta que revisar** (g_c) y un **aviso biológico** sobre la estabilidad del reposo.

## 1. Número a número

| Número | Comprobación | Veredicto |
|---|---|---|
| dtSub 0,025 ms | numérico | Firmado. |
| Cm 1 µF/cm² | margen 0,8–2,6 (Gouwens y Wilson 2009) | Firmado. |
| A_soma 477 µm² | 4π·6,16² = 476,8 µm² ✓ (FlyWire) | Firmado 🟢. |
| A_árbol 58 994 µm² | superficie de la malla menos el soma ✓ | Firmado 🟢. |
| τ_m 20 ms | dentro del Rm·Cm de las PN de la mosca (16,6–30,6 ms, Gouwens y Wilson 2009, Tabla 1) ✓ | Firmado como ⚪ ajustado. Q4 no se activa. |
| g_c 32 nS | **Revisad la cuenta.** Con 66 µm de longitud, 0,74 µm de radio y Ri = 100 Ω·cm, R = Ri·L/(π·r²) = 38 MΩ → **26 nS**, no 31 MΩ / 32 nS (mi cálculo). Además, Ri = 100 está en el borde inferior de las PN (102,5–266,1 Ω·cm, Gouwens y Wilson 2009): con Ri = 200, g_c sería ≈ 13 nS | **Firmado** como libre (ya lo contáis). Corregid el texto del origen y llevad Ri de 100 a 270 a la sensibilidad. |
| **E_L** | **El valor guardado es −50 mV, pero el origen dice «calibrado: −58,8 mV»**. Uno de los dos está mal | **Corregir antes de entrar.** Que el valor y el origen coincidan. |
| ḡ_Na 500 nS (≈ 8,5 mS/cm²) | No hay densidad de sodio medida en LN de la mosca | Firmado como ⚪ ajustado. |
| dV_Na +2,5 mV | dentro del rango de Wang 2013, Tabla 1 | Firmado (forma admitida en Q3). |
| Curvas de Para (−27,13/4,9; −38,73/4,57; −46,43/4,77) | Son **la media** de DmNav9-1, DmNav26 y DmNav22 sin subunidad: (−29,0 −25,7 −26,7)/3 = −27,13, y así las demás ✓ (Wang 2013, Tabla 1) | **Corregir la marca de origen:** «🟢 componentes; la media es una construcción ⚪» (no es ningún canal medido). En el uso ya está bien como «⚪ de origen 🟢». |
| E_Na +65 mV | dentro de +55…+83 para el árbol lejano (nota común de la Fase 0). Que +113 no aplique al árbol es correcto: la pipeta solo diáliza el soma (mi juicio) | Firmado. |
| τ_Na_escala 1 | Q2 (sin corrección de temperatura; ×/÷ 1,4 en la sensibilidad) | Firmado. |
| w_a 0,81, w_b 0,19, τ 230 ms y 5 100 ms | Wang 2013, Tabla 2 (DmNav9-1, recuperación a −120 mV), en segundos ✓ | Firmado; fuera de −120 mV es ⚪ (ya declarado). |
| τ de entrada lenta 3 580 ms | Wang 2013, Tabla S1, a −10 mV ✓; la forma sigmoide de τ_s(V) es ⚪ | Firmado. |
| V_pico −45, V_espiga +20, w_espiga 1 ms, V_r −50 | ⚪ declarados, con sensibilidad (la semianchura en LN es de 1,9–2,1 ms, Seki 2010, Tabla 1, y entra en vuestro margen de 0,5–2 ms) | Firmados. Que conste que «V_pico» no es la altura del disparo, sino un filtro de artefactos. |

## 2. Pieza nueva (a): p = 0, sin corriente persistente
- **Lo que dice cada fuente:**
  - O'Dowd y Aldrich 1988 (neuronas de embrión de mosca en cultivo): con prepulsos de 500 ms, «the current is almost fully inactivated by −20 mV» (texto de la Fig. 3) 🟢. Eso dice que la **disponibilidad del pico** llega casi a 0. **No mide** directamente una corriente sostenida al final del pulso, que la corriente de potasio de esas células taparía (su Fig. 1). Apoya «suelo de la curva ≈ 0»; solo de forma **indirecta** apoya «sin corriente persistente».
  - Wang 2013 (ovocito): persistente ≈ 10 % del pico (Fig. 2A, leyenda) 🟢.
  - Las dos fuentes no coinciden, y de la Full no hay dato.
- **Firma:** **se admite p = 0** como ⚪ calibrado con J2-V0, dentro del margen 0–14 % (en su borde), y **contado como libre** (ya lo contáis). Condición: el informe dice que el modelo **cae** si la Full tuviera la persistente del ovocito (p ≥ 0,06: ΔΣz² ≈ 20, según vuestro control). Esto es una predicción comprobable: medir la corriente de sodio persistente de la Full (lo añado a `datos-que-faltan.md`, punto 3).

## 3. Pieza nueva (b): disparo declarado por despegue regenerativo del árbol (dV/dt ≥ 20 mV/ms o V ≥ 0 mV), con plantilla
- Una pendiente de 20 mV/ms (20 V/s) es del orden de los criterios de umbral por pendiente que usan los fisiólogos (mi juicio; no hay fuente en la biblioteca). Que una subida lenta que llega a 0 mV también cuente es razonable.
- **Firmado** como ⚪, con la sensibilidad de 10–40 mV/ms ya hecha. Condición: el **examen** detecta los disparos en el **soma** con su propia regla (la del matemático). La regla interna del árbol es mecánica del modelo y no sustituye a la del examen.

## 4. Aviso biológico (mi juicio): la estabilidad del reposo
- El origen de E_L dice que, entre −52,5 y −41,7 mV, el modelo **no tiene ningún estado estable** (por la corriente de ventana del sodio), y que la célula sin sostén reposa a −55,4 mV.
- La célula real de la 3C, en cambio, está **quieta y estable a −45,3 mV** durante segundos.
- Si en el modelo ese voltaje solo se alcanza gracias a la conductancia o al sostén del registro, hay que decirlo y comprobar que es coherente con lo que se sabe del registro: Barth-Maron no declara sostén (`preparaciones.md`).
- No es un veto: es el punto donde el modelo tiene que explicar el estado de la célula (METODO §5).

## Qué tiene que cambiar antes de entrar
1. **E_L:** que coincidan el valor y el origen (−50 frente a −58,8).
2. **Marca de las curvas medias de Para:** «🟢 componentes, ⚪ la media».
3. **g_c:** revisar la cuenta (≈ 26 nS con Ri = 100) y llevar Ri de 100 a 270 a la sensibilidad.

---

## Adenda (04/12): respuesta del modelador C (commit aafc7dc)
- **(1) y (2):** corregidos. Firmados.
- **(3) g_c:** acepto su cuenta. Sumar segmento a segmento con los radios del esqueleto es mejor que mi radio mediano uniforme. El hallazgo de que el ajuste se rompe con g_c = 26 nS, y no con 12, 20, 32 ni 64, va bien al riesgo de interruptor (bloque R).
- **Estabilidad del reposo:** el modelador lo declara como desacuerdo con J2-V0. Mi lectura biológica: **el registro que lo tumbaría ya es, en principio, la propia 3C**. La célula está callada y estable a −45,3 mV durante ≥ 12 s antes del escalón (MISION §2.3, bloque B). La única salida es que tuviera un sostén o un sello no declarados (Barth-Maron no dice ninguna de las dos cosas; datos-que-faltan, punto 2). Así que el desacuerdo debe escribirse como «**el modelo no reproduce el estado estable de la 3C, salvo que el registro llevara un sostén no declarado**», y no solo como un z dentro de la σ de 4 mV.
- **Matiz del modelador C, aceptado:** una corriente constante no cambia la pendiente de la curva I–V, así que solo una conductancia de sello podría estabilizar −45,3 mV. **Rango biológico de esa conductancia:** Gouwens y Wilson 2009 miden sellos de 10,1 ± 1,6 GΩ (PN de la mosca, in vivo, misma pipeta) → **≈ 0,1 nS** (de 0,06 a 0,2 nS para sellos de 5 a 17 GΩ; mi cálculo). Una gSello ≥ 1 nS equivale a un sello < 1 GΩ, que un laboratorio normalmente no aceptaría (mi juicio). Si para estabilizar hace falta más de ≈ 0,5 nS, mi lectura biológica es que el candidato no es plausible. **Es mi juicio: informa, no decide.** El examen congelado acota gSello a 0–2 nS (`calibrar_registro.js`) y quien decide es `elegir.js`. Que este rango pese en el examen se propone para la misión 4 (`para-mision-4.md`), no ahora.

---

## Variante C2 (M3B-15): potasio sostenido en el árbol, I_K = gK·n·(V − E_K) — 04/12/2026

**Qué mide exactamente la fila citada (comprobado en el original):**
- Peng y Wu 2007, Tabla 3, «Ip Half-activation voltage, mV: −15 ± 4 (113)», columna «Total». Es la activación de la **corriente de PICO del potasio TOTAL** (IP), no de la sostenida. Los autores lo dicen así: «The peak total current (IP), which represents the sum of peak IA and IK» (Discusión). Y en Métodos: «IP represented the peak current and IS the sustained component». 🟢
- Por tanto, **−15 mV mezcla la corriente A (transitoria) con la sostenida**. **No es la cifra adecuada** para un potasio sostenido de tipo Shab.

**La cifra adecuada:**
- **V½ ≈ −10 ± 2 mV (n = 24)**: neuronas silvestres T4, Peng y Wu 2007, Tabla 2.
- Las T4 tienen una corriente mayoritariamente sostenida (IS/IP > 0,5) con una sola caída lenta (τ2 > 400 ms, Fig. 4D), y los autores concluyen que «consists of mostly Shab currents» (Resultados). 🟢
- Sigue siendo el V½ del pico de esas células: no hay ningún V½ medido de la IS sola. → **«⚪ de origen 🟢»**, con margen **−14 a −6 mV**.
- Avisos de la medida: neuronas «gigantes» de embrión en cultivo, a temperatura ambiente, con escalones de 20 mV (resolución gruesa) y un ajuste de Boltzmann que supone una inversión de −80 mV (Métodos).

| Elemento | Veredicto |
|---|---|
| Que exista un potasio sostenido de tipo Shab en la Full | Grado C: existe en neuronas de la mosca (Peng y Wu 2007), sin medida en LN. **Firmado** como pieza. Además tiene una función física clara: un Kdr es lo que repolariza el disparo, y aquí cierra el pliegue del reposo al dar pendiente positiva a la curva I–V. |
| V½ = −15 mV | **No firmado con esa cifra y esa cita.** Usar **−10 mV (margen −14…−6), T4 de la Tabla 2**. Si se quiere conservar −15 como valor de la sensibilidad, que se cite como «pico del K total, incluida la corriente A». |
| «No inactivante» | La corriente T4 sí cae, aunque despacio (τ2 > 400 ms, Peng y Wu 2007, Fig. 4D). Para escalones de 0,5 s, la aproximación vale (⚪). Para los de 3–6 s (la 3C) **no es neutral**. **Firmado** como ⚪, con la condición de que el informe diga si una inactivación lenta (τ ≈ 0,4–1 s) cambia el resultado en la 3C. |
| E_K = −97,6 mV | 3 mM de K⁺ fuera y ≈ 141 mM dentro, kT/e = 25,4 mV ✓; Gouwens y Wilson 2009 dan −97 mV. **Firmado.** |
| k = 12 mV (margen 8–16) ⚪, n¹, τ_n = 5 ms ⚪ | Sin dato. **Firmados como ⚪**, con sensibilidad. Una sola compuerta n (en lugar de n⁴) es una simplificación aceptable para una corriente sostenida. |
| En el árbol | Sin dato de dónde está el Kdr en las LN (grado D). Es una elección declarada. **Firmado.** |
| gK, el 8.º número libre (16–90 nS cierran el pliegue, según la cuenta) | **Firmado** como libre, dentro del tope de 8 (lo firma el matemático). Mi juicio: es la pieza con más base biológica para lo que se le pide. **No pido otro potasio**: el potasio A tiene base parecida (grado C), pero se inactiva a −45 mV y no daría pendiente positiva en reposo; el activado por calcio pediría calcio, una pieza más sin dato en la Full. |

**Cambio antes de entrar:** V½ = −10 mV (margen −14…−6), citado como «Peng y Wu 2007, Tabla 2, neuronas silvestres T4 (mayoritariamente Shab)», no como la fila de la Tabla 3.

---

## Variante C3 (M3B-16): disparo natural (sube el sodio Para, lo devuelve el potasio sostenido de tipo Shab de C2, con densidad alta) — 04/12/2026

**(a) ¿El mismo potasio Shab como repolarizador, con 5–30 mS/cm² en el árbol?**
- Que la corriente sostenida de tipo Shab repolarice el disparo tiene base. En neuronas de la mosca, quitar Shab (mutante o quinidina) produce una «characteristic repolarization decline» y convierte el disparo repetido en un patrón que se apaga (Peng y Wu 2007, Resultados y Fig. 12). 🟢 grado C. **Firmado como pieza.**
- **Densidades medidas en la biblioteca** (todas en neuronas de embrión en cultivo, medidas en el soma, convertidas con Cm = 1 µF/cm²; la conversión es mía):
  - potasio de pico IP ≈ 27 pA/pF a +60 mV (Peng y Wu 2007, Fig. 6A; T3 silvestres), con ≈ 140 mV de fuerza impulsora (inversión de −80 mV supuesta por los autores) → **≈ 0,2 mS/cm²**;
  - sostenido IS ≈ 12 pA/pF (T1) → **≈ 0,1 mS/cm²**;
  - sodio: «maximal conductance of around 500 pS/pF» → **≈ 0,5 mS/cm²**. Los mismos autores lo llaman «low current density compared with other preparations» (O'Dowd y Aldrich 1988).
  - **No hay densidades medidas en LN ni en neuronas adultas de la mosca** en la biblioteca.
- **Lectura:**
  - 5–30 mS/cm² es **25 a 300 veces** lo medido en cultivo, y vuestro sodio (≈ 8,5 mS/cm²) es ≈ 17 veces el de O'Dowd. En valor absoluto, las dos densidades son números calibrados sin apoyo directo: las neuronas de embrión en cultivo no tienen por qué parecerse al árbol de una neurona adulta (mi juicio).
  - Lo que sí tiene una referencia es el **cociente gK/gNa**: en cultivo vale ≈ 0,2–0,4 (de 0,1–0,2 frente a 0,5 mS/cm²); con 5–30 frente a 8,5, el vuestro vale ≈ 0,6–3,5.
- **Firmado como ⚪ calibrado**, con dos condiciones: (i) declarar el factor frente a las densidades de cultivo; (ii) que la sensibilidad incluya el cociente gK/gNa y diga si el disparo natural sobrevive con cocientes cercanos a los de cultivo (≤ 0,5).

**(b) τ_n a voltajes despolarizados (1–5 ms ⚪): ¿hay dato?**
- **Del potasio sostenido de tipo Shab, no hay ninguna τ de activación** en la biblioteca: Peng y Wu 2007 dan el V½, las caídas τ1 y τ2 y las semirrecuperaciones, pero no la activación.
- El dato más cercano es la motoneurona MN5 in situ (Ryglewski y Duch 2009), con tiempo hasta el pico de corrientes de K rápidas: «time to peak for I(A) is 2.42 ± 0.31 ms and 1.36 ± 0.23 ms for ICF» a −50 mV, a 24 °C. 🟢 Son corrientes transitorias (la A y una activada por calcio), no la Shab. Un rectificador retardado suele activarse más despacio (mi juicio). **1–5 ms queda dentro de lo plausible: firmado como ⚪.**
- **Aviso importante sobre la temperatura:** en esa misma motoneurona, el tiempo hasta el pico del potasio se **dobla** al bajar de 25 a 21 °C (1,05 → 2,2 ms) y casi se dobla otra vez de 21 a 17 °C (Ryglewski y Duch 2009, Fig. 1). 🟢 Eso es un Q10 muy alto, de ≈ 5–6. Para las τ del **potasio**, el margen ×/÷ 1,4 de mi respuesta Q2 se queda corto. Con ±2–3 °C de incertidumbre en la temperatura, usad **×/÷ 2** en τ_n.

**(c) ¿Contar un disparo al cruzar 0 mV hacia arriba en el árbol?**
- **Sin objeción biológica.** Un disparo de sodio de verdad pasa de 0 mV en la zona donde nace (en LN, los disparos llegan al soma con 40–60 mV de altura: Wilson y Laurent 2005; Seki 2010, Tabla 1).
- **Condiciones:**
  1. es un contador interno del modelo; el **examen** sigue contando en el **soma** con la regla del matemático;
  2. el informe dice si hay acontecimientos que no coinciden: cruces en el árbol sin disparo detectable en el soma, o al revés, y espigas parciales que no llegan a 0 mV;
  3. el informe comprueba que no aparece un **bloqueo por despolarización** (el árbol por encima de 0 mV de forma sostenida) contado como un solo disparo largo.
