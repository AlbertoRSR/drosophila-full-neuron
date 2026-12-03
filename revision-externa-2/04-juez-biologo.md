# Segunda revisión externa · 04 · Juez biólogo (fisiología del olfato de *Drosophila*)

*28/11/2026. Solo lectura del trabajo del Equipo Full (misión 2) y de los artículos de `~/proyectos/mosca-lecturas/texto/`. Sin simular. Las cuentas son ligeras y las digo. Marcas como las del equipo: 🟢 medido o escrito en el artículo · 🟡 leído de una figura · ⚪ juicio o cuenta mía. Rutas relativas a `equipo/` salvo que diga otra cosa.*

**Siglas que uso**
- **Full** = lLN2F_b, neurona local (LN) de GABA (inhibidora) que cubre todo el lóbulo antenal. La 7178 es una de las 4 de la red (2 por lado).
- **LN** = neurona local. **PN** = neurona de proyección (la salida del lóbulo). **ORN** = neurona receptora del olor (en la antena).
- **il3LN6** = LN de GABA gigante, 1 por lado. **lLN2F_a** = tipo hermano de la Full, sin registro propio.
- **3C** = Fig. 3C de Barth-Maron 2023: una Full con un escalón de corriente, 8 disparos. **S6E** = su Fig. S6E: tasa de disparo de 6 Full con olor. **2D** = su Fig. 2D: subida del voltaje de las Full con olor.
- **Salman** = Salman 2026: registros en bruto de 7 Full y 8 il3LN6, de otro laboratorio.
- **R** = resistencia de entrada (cuánto sube el voltaje por cada pA). **τ** = constante de tiempo de la membrana.
- **Para** = el canal de sodio de la mosca. **s∞** = fracción de sodio que queda disponible tras la inactivación lenta (el sodio «cansado» tarda segundos en recuperarse).
- **TEH1** = una proteína acompañante de Para que, en ovocitos de rana, desplaza sus curvas hacia voltajes más negativos (Wang 2013).
- **X4** = la prueba en red: 2 s de reposo y olor con todos los glomérulos a su tasa espontánea + 62 Hz.
- **A1–A4, R1–R6, C, D** = exigencias de `MISION.md` (red, 3C, Salman, desempate).
- **I_ΔV** = la corriente que hace subir al modelo lo mismo que la 3C (≈ 110–117 pA).

---

## 1. Resumen en 10 líneas, sin tecnicismos

1. El equipo ha hecho mucho mejor la biología que en la misión 1: ha abierto los datos de Salman, ha tirado los cimientos que no tenían base y ha leído las figuras con mucho cuidado.
2. Lo que de verdad ha conseguido es que la Full se calle en reposo dentro de la red, como la real. Eso es correcto y es un avance.
3. El modelo de la 3C se ha probado desde un punto de partida que no es el del registro: la célula real estaba a −45 mV y el modelo arranca de −65. Con la pieza central del modelo, eso cambia el sodio disponible de un 72 % a un 5 %.
4. Esa pieza central (la inactivación lenta «TEH1») es una mezcla: toma un solo efecto de una proteína que en el artículo hace tres cosas a la vez, y en `parametros.json` figura como «medido» cuando es una elección.
5. La comparación con las 7 Full de Salman se hizo sin la corrección que el propio equipo había decidido usar (P2-38). Por eso sale «fuera» casi por construcción. Esa prueba es barata y puede cambiar el veredicto de C.
6. En la red, el «pico con olor que cumple» sale de mezclar una Full que casi nunca responde con tres que se pasan. En la mosca real, todas las Full responden a ese olor.
7. Que la Full se apague a los 0,1 s con olor no es biológico. Pero el equipo lo ha diagnosticado bien: a la Full del modelo le llega poca excitación sostenida (+4 mV frente a +14,5 en 13 células reales). Es un problema de la red, no de la neurona.
8. El estímulo de prueba (todos los glomérulos a la vez, con una subida plana) no se parece al olor real, que empieza con un pico fuerte en los receptores y solo activa una parte de ellos. Los números de A2 y A3 no son del todo comparables.
9. La entrega se puede aceptar como **provisional**. No la pondría en la red real todavía.
10. Merece la pena una tanda corta (unas 40–60 simulaciones) con objetivos concretos: repetir la 3C como se registró, repetir Salman con la corrección decidida, buscar por qué una Full no responde y probar un olor realista.

---

## 2. Qué veo bien

1. **Se han tirado los cimientos sin base, y con datos** (`informes/biologia-veto-pasivo.md`, `biologia-veto-seki.md`; P2-26):
   - la R de 630 MΩ: era 21,7 mV divididos entre 50 pA supuestos;
   - la τ de 66 ms: venía de otra neurona (MBON-α3);
   - la fuga del sello a −46 mV como pieza del modelo;
   - el bajón de 4,6 mV tras cada disparo, sacado de Seki: en la 3C es ≈ 0,3 mV.

   Era lo que pedí en la primera revisión (§3.2, §3.9) y está bien razonado.
2. **Los datos de Salman, por fin abiertos y bien usados** (`lecturas/salman-7full.md`, `salman-continuos.md`, `informes/investigador-v9-abf.md`, `investigador-il3ln6.md`):
   - en reposo, las 7 Full callan (0,01 Hz en 583 s) 🟢. Es la base de A1;
   - a lo largo de cada tren de disparos, el umbral sube (+3,7 a +12 mV) y la altura baja (−9 a −20 mV), sin que se hunda el voltaje entre disparos 🟢. Es una prueba directa de que el freno de la Full se parece más a un sodio que se va agotando que a un potasio dependiente del calcio (SK). Es el mejor experimento «sin simular» de la misión.
3. **La R de 200 MΩ es razonable desde la biología** ⚪:
   - con la superficie real de la 7178 da Rm ≈ 26 kΩ·cm² y τ ≈ 26 ms (`banco/resultados/salman_v6_v6t_*.json`, campo `pasivo`). Las PN medidas van de 8 a 26 kΩ·cm² (Gouwens y Wilson 2009 🟢) y la τ de Salman va de 10 a 66 ms;
   - la capacidad del árbol (383–498 pF) cuadra con la de Salman (≈ 370 pF). La célula es igual de grande; lo que difiere es la R;
   - **una coincidencia que el equipo no ha visto:** los bordes del escalón de la Full coinciden con los de la Patchy del mismo panel con un error < 0,3 ms (`figuras/bm3C.md` §7), así que la Full recibió muy probablemente el mismo protocolo: 50, 75, 100 o 125 pA 🟢 (pie de la figura). Con 100 pA, la 3C da R = 217 MΩ; con 125 pA, 174 MΩ. Las dos caen en el margen del equipo (175–250). Es un apoyo independiente para la R de 200.
4. **Las 4 Full, solo LN2F_b: correcto.** Barth-Maron 🟢: «only two Full cells per hemisphere» (l. 746) y 2,29 ± 0,19 marcadas por hemisferio (l. 347). La copia tiene los dos lóbulos (429 LN y 2 il3LN6, una por lado), así que 4 encaja.
5. **El trabajo sobre la meseta es buena fisiología** (`informes/biologia-meseta.md`):
   - se midió el hueco con 13 Full sueltas: +14,5 ± 2,6 mV reales (2D 🟡) frente a +4,1 en la copia;
   - se leyó la Fig. 5E de Nagel y Wilson 2016: en la LN media, la corriente neta sostenida es ≈ 0;
   - se dedujo bien que la Full es la excepción porque recibe sobre todo de ORN y PN;
   - cada hipótesis llevó escrito antes lo que la tumbaría, y H1 se tumbó dos veces (la segunda corrigiendo un error propio al mezclar dos tablas de sinapsis, `investigador-corte.md`).
6. **La lectura de S6E es ejemplar** (`figuras/bmS6E_tolerancias.md`):
   - vieron que «a 0,3 s» depende de desde dónde se cuente (12 Hz desde el arranque frente a 26 desde la barra);
   - vieron que el «100 Hz» es el techo del eje y no un dato, porque al menos 2 de las 6 células se salen por arriba.
7. **Seki queda donde debe**: solo informa, no calibra.
8. **Las conclusiones negativas son prudentes**, y la entrega dice en primer plano lo que no cumple.

---

## 3. Qué veo mal o dudoso, por gravedad

### 3.1 · GRAVE · La 3C se reproduce desde un estado que no es el del registro

- **El dato** 🟡 (`figuras/bm3C.md` §2): antes del escalón, la célula está a **−45,3 mV**, ya corregido el potencial de unión (Barth-Maron, métodos, l. 1665: «corrected for a liquid junction potential of −13 mV» 🟢). Durante el escalón está en una meseta de **−23,6 mV** y da 8 disparos sueltos, repartidos por todo el escalón (la mitad, en la segunda mitad).
- **Lo que hace el modelo**: arranca de −65 mV y sube 21,7 mV, hasta ≈ −43. La comparación es solo «en subidas» (P2-52, cambio en la puntuación, commit 73243aa).
- **Por qué importa** ⚪ (cuenta con la curva de `parametros.json`, s∞ con V½ −60,2 y k 5) — sodio disponible en equilibrio:

  | Voltaje | Sodio disponible |
  |---|---|
  | −65 mV (reposo del modelo) | 72 % |
  | −62 mV (reposo de la Full en 3B/S2A) | 59 % |
  | −45 mV (la célula de la 3C antes del escalón) | 4,6 % |
  | −24 mV (la meseta de la 3C) | 0,1 % |

  Con esa curva, la célula de la 3C, tal como se registró, no tendría sodio para dar 8 disparos durante segundos. **El hecho biológico más claro de la 3C (dispara de forma suelta y mantenida estando a −24 mV) es justo lo que el modelo no puede hacer.** El biólogo del equipo lo vio (`biologia-veto-pasivo.md` §3, «aviso que sigue vivo»; `biologia-v3-sodio.md` §0.1), pero al pasar a «subidas» dejó de comprobarse.
- **La forma tampoco es la de la 3C:** el modelo da 24 disparos apretados en 0,2 s y luego calla. La real da disparos sueltos e irregulares hasta el final. R5 («frena con el tiempo») se cumple porque es una exigencia blanda. Es lo contrario del rasgo que la primera revisión llamó robusto: «disparos escasos e irregulares con una despolarización mantenida».
- **¿Cuál es la causa del −45?** El laboratorio de Wilson sabe que, al abrir la célula, la fuga del sello la despolariza. En Chou 2010 lo compensaban inyectando una corriente negativa: «a small amount of hyperpolarizing current was injected constantly to compensate for the seal conductance» (`Chou_2010.txt` l. 652 🟢). Barth-Maron no dice que lo hicieran en la 3C. El −45 es, pues, probablemente una fuga sin compensar (o una célula dañada). **Sea cual sea la causa, la célula estaba a −45 cuando se le dio el escalón**, y eso fija su sodio. Retirar la fuga como pieza del modelo estaba bien; olvidarse del estado de la célula registrada, no.
- **Prueba fiel** (3–6 simulaciones; no la corro): llevar el modelo a −45 mV durante ≥ 10 s de dos maneras y luego dar el escalón de 100 y de 125 pA:
  - (a) con una fuga en el soma que invierte a ≈ 0 mV, como un sello flojo;
  - (b) con una corriente constante.

  Hacerlo con el finalista y con una variante de inactivación lenta dentro del margen «razonable» del propio biólogo (V½ de −49,5 a −39,5 mV; `biologia-v3-sodio.md` §1).

### 3.2 · GRAVE · «TEH1 solo en s∞» es una quimera, y está mal etiquetada

- **Wang 2013, Tabla 1** 🟢 (ovocitos de rana, DmNav9-1). Al añadir TEH1 se mueven las tres curvas a la vez:
  - activación: de −29,0 a −41,1 mV;
  - inactivación rápida: de −41,4 a −51,7 mV;
  - inactivación lenta: de −44,5 a −60,2 mV.
- **El modelo toma solo la tercera** y la combina con la activación (−25) y la inactivación rápida (−40) de O'Dowd, medidas en neuronas de embrión. El TEH1 completo dio «no puede» (P2-53). Quedarse con la única pieza que sirve es elegir mirando el resultado. Está permitido (MISION §3.3), pero entonces es un número calibrado ⚪, no un dato.
- **Otros límites biológicos de esa curva:**
  - −60,2 es el valor más negativo de toda la tabla; el propio biólogo lo puso como «extremo» (`biologia-v3-sodio.md` §1);
  - se midió con prepulsos de 60 s en un ovocito;
  - no se sabe si la Full tiene TEH1 (`biologia-v3-sodio.md` §0.4, ausencia 🟢).
- **Las etiquetas de `parametros.json` dicen otra cosa:**
  - `para_s`: «🟢 Wang 2013: s∞ de Para + TEH1». Debería ser ⚪, «V½ de la lenta calibrada en −60 (valor extremo de Wang con TEH1, sin sus otros efectos)». `RESULTADO.md` sí lo pone como ⚪; los dos archivos se contradicen;
  - `para_tauLenta_ms` 3 580: medida a −10 mV (Wang, métodos, l. 69) y aplicada a −65…−24 ⚪;
  - en V9-A, la «recuperación de 230 ms medida» es la componente rápida de la salida de la inactivación lenta **a −120 mV** (Tabla 2: τ1 0,24 s). Con TEH1 hay además una componente lenta de 7,1 s que pesa el 41 % 🟢 y que el modelo no lleva. A −65 mV la recuperación será más lenta. El 230 es 🟢 como número, pero ⚪ en cómo se usa.
- **Y lo que hace en la red no es lo que sugiere el nombre:** una entrada con τ de 3,6 s no puede apagar la Full a los 0,1 s. Lo que parece hacer es bajar la excitabilidad según el voltaje medio de reposo. Con k 5, 3 mV de reposo pasan el sodio del 72 % al 59 %, así que A1 y A2 dependerán mucho del reposo elegido: −65, sacado de Salman, frente a −61,8 de la Full de Barth-Maron, que es la de S6E. **Falta esa prueba de sensibilidad** (2 simulaciones).

### 3.3 · GRAVE · La prueba C (Salman) se hizo sin la corrección decidida — no lo vio Fable

- **Decisión P2-38** (`PLAN-2.md` l. 203): la R medida por Salman (34–116 MΩ) es incompatible con su propia τ bajo cualquier membrana uniforme. Se explica con una conductancia extra en el soma (`derivacion_soma_nS`), que «se usa SOLO para el protocolo de C (Salman)». Así figura también en §C (l. 435) y en `parametros.json`.
- **Lo que se corrió:** los cuatro archivos de C de la entrega llevan `"derivacion_soma_nS": null` y R medida 199,9 MΩ (`banco/resultados/salman_v6_v6t_R200_na60_k150_h-60_*.json` y los de V9-A; comprobado leyendo el JSON). Ningún archivo `salman_*` usa la corrección.
- **Consecuencia:** se compara un modelo de 200 MΩ con células de 46 MΩ de mediana. Recibe unas 4 veces más voltaje por cada pA y, claro, dispara de más (22–33 disparos frente a 0–4). El «C fuera» es en buena parte **por construcción**.
- El biólogo había predicho (`biologia-v6.md` l. 57): «con la derivación del soma (R como Salman), reobase ≈ +250–300 pA; 0–5 disparos a +350». Es justo el rango de Salman. **Nunca se comprobó.** Son 2 corridas de 10 semillas.
- **Un matiz biológico de esa corrección:** el técnico la monta con su voltaje de inversión igual al reposo (E = E_fuga). Una herida de pipeta deja pasar de todo e invierte cerca de 0 mV, y una fuga así de grande (≈ 16 nS) despolarizaría mucho a las células de Salman, que no lo están (−54 mV sin corregir). Lo que se ha montado es, en realidad, «una conductancia de potasio o cloruro en reposo cerca del soma» (por ejemplo, inhibición tónica o un efecto de la colagenasa). Es posible, pero hay que llamarla así y marcarla ⚪.
- **Encaja con otro dato de Salman:** en sus registros continuos, las Full suben 3–12 mV en sucesos que parecen olor y casi no disparan (0 Hz en 10 de 11; P2-22). En S6E, las Full de Barth-Maron dan 84 Hz de pico. Las Full de Salman, en el soma, son mucho menos excitables que las de Barth-Maron. **Para lo activo (disparos), manda Barth-Maron. Salman sirve para lo pasivo, con esta reserva.** El orden de la misión (A antes que C) ya va en esa línea.

### 3.4 · ALTA · El pico en red (A2) cumple solo como media, y una Full muda no es biológica

- Coincido con Fable (§5.1): la célula 115447 calla en 18 de 20 semillas y las otras tres pasan de 100 Hz.
- **Por qué es un error biológico, y no solo estadístico:**
  - en la 2D, las 13 Full sueltas responden a 2-heptanona 10⁻²; la más baja sube 8,7 mV 🟡;
  - en S6E responden las 6 🟡;
  - una Full recibe de casi todos los glomérulos y, entre las 4, hacen ≈ 30 % de todas las sinapsis LN→ORN (Barth-Maron, l. 749 🟢).

  Una Full que no responde a un olor amplio indica que **a esa célula le falta entrada en la copia**. Ajustar el sodio para que la media caiga en la banda es compensar un fallo de la red con la neurona.
- **El criterio «por célula, 82–100 Hz» tampoco es biológico:** el 100 es el techo del eje y al menos 2 de 6 células reales lo pasan. Propongo esta regla ⚪:
  - las 4 Full responden en ≥ 90 % de las semillas;
  - la media de las 4 está en 84 ± 10 Hz;
  - ninguna célula queda por debajo de ≈ 40 Hz. Se puede pasar de 100.

### 3.5 · ALTA · A3: «se apaga a 0,1 s» — buen diagnóstico, conclusión que hay que proteger

- La Full real, contando desde el arranque, sigue a ≈ 12 Hz a los 0,3 s y a ≈ 4 a los 0,55 s. Su membrana se queda +14,5 mV sobre el reposo, en ≈ −47 mV, por debajo de su umbral (−35 a −21 mV corregido). Es decir, **en la mosca la caída de la tasa la marca la entrada, que baja del pico a la meseta, no un mecanismo propio de la neurona** ⚪. En el modelo pasa igual: con +4 mV de meseta se calla.
- **Conclusión:** A3 no se arregla tocando el sodio de la Full, y no hay que intentarlo. El equipo lo dice («el límite en la entrada de la red es una hipótesis ⚪»), y está bien que no lo dé por hecho.
- **Lo que faltaría para cerrarlo**, por orden de dato:
  1. la inhibición hacia las LN en la copia es rápida; en la mosca es lenta y va a más (Nagel y Wilson 2016 🟢);
  2. la corriente ORN→Full sin cansancio de un solo depósito a tasas altas;
  3. **un olor realista** (§3.6).

### 3.6 · MEDIA · El estímulo X4 no es comparable con el olor de S6E

| | X4 (la copia) | 2-heptanona 10⁻², la de S6E y 2D |
|---|---|---|
| Qué glomérulos | todos | «a broad population of ORNs» 🟢 (pie de la Fig. 3), no todos |
| Forma en los ORN | escalón plano, 73,7 Hz constantes de 0 a 2 s (comprobado por el biólogo en una corrida) | pico al empezar y adaptación después; más cuanto más fuerte (Nagel y Wilson 2011 🟢) |
| Repetición | un pulso desde el reposo | pulsos de 2 s cada 3,58 s (métodos 🟢; para la 2D, probable ⚪) |

**Consecuencias** ⚪:
- **el pico de la Full real** lo empuja el pico de los ORN, que X4 no tiene. En el modelo, el pico sale del cansancio de las sinapsis. Que dé 84 o 98 Hz no se compara 1 a 1 con S6E;
- **la meseta:** X4 da a la Full más entrada sostenida de ORN que la mosca, y aun así se queda en +4. Con un olor realista, el hueco de A3 sería mayor, no menor. Esto refuerza que el fallo es de las sinapsis o de la inhibición de la copia, no del estímulo;
- **hay datos para montar un «X5, olor real»:**
  - Hallem y Carlson 2006, respuestas de 24 receptores a 2-heptanona 10⁻² (`Hallem_y_Carlson_2006_Supplementary.txt`, ya en disco);
  - las tablas de olores de la red (DoOR);
  - la forma pico–adaptación de Nagel y Wilson 2011.

### 3.7 · MEDIA · A4 y las LN de GABA grandes: el dato que se usa y el que falta

- **Medida 5 (LN en reposo, banda 1,8–7,4 Hz):** es la media ± 1 desviación típica **entre células** de Nagel 2015 (4,6 ± 2,8; n = 45 LN, `Nagel_2015.txt` l. 207 y 1109 🟢). Pero en la red se compara **la media de cientos de LN**. Para una media, el margen razonable es su error: 2,8/√45 = 0,42 Hz, es decir, **3,8–5,4 Hz** al 95 % ⚪. Con eso, la red de hoy (6,04) ya está fuera, y la diferencia entre «✓ 6,04» y «✗ 7,8» es de grado, no de categoría.
- **il3LN6:** coincido con Fable (§5.5). Que no se vean disparos en el soma no da su tasa: 7 de 8 no disparan ni llevadas a −5 mV, así que o sus disparos nacen lejos o no llegan. Pero hay un argumento mejor que el equipo no usa: **105 Hz en reposo está a más de 30 desviaciones típicas de la media de las LN** (Nagel 2015) y muy por encima de cualquier LN medida en Chou 2010 (93 LN, todas con disparo espontáneo 🟢). La sobreexcitación de las il3LN6 y de las lLN2F_a (26–43 Hz) tiene la misma causa que tenía la Full: una membrana genérica de 1 200 MΩ en células enormes (`tanda1-red.md` §5). La corrección biológica evidente es una Rm fija y una R que salga de la superficie de cada célula. Es la misma regla que ya se aplicó a la Full.
- **Lo que falta, que es lo más propio de la Full** (Barth-Maron, Fig. 5E–H, 6A–D y S4 🟢):
  - callar las Full (GtACR1) con 2-heptanona 10⁻² desinhibe a las PN al empezar el olor y afina su respuesta a la frecuencia;
  - con un olor débil y privado de un glomérulo, callarlas no cambia nada;
  - activarlas hace que la PN siga más fielmente al estímulo.

  Son **las únicas pruebas publicadas de lo que hace la Full en la red**, y ninguna está en A4. Se montan en la copia apagando las 4 Full o dándoles corriente, sin datos nuevos.

### 3.8 · MEDIA · Lo que queda de la Fig. 3C

- **Duración:** el juicio 60/40 a favor de 3 s está bien razonado y es honrado (`bm3C.md` §7). Pero con 6 s, el primer disparo del modelo (0,031 s) queda fuera de R3 (desde 0,05 s). No hace falta simularlo: la entrega debería decir «con 6 s, 4/6» (coincido con Fable).
- **Corriente:**
  - 40/50/60 pA es una herencia de la misión 1 sin base: 40 ni siquiera está en el protocolo;
  - los valores del pie son 50, 75, 100 y 125 pA, y el escalón de la Full es el de la Patchy (§2.3).

  Propongo sustituir I_ΔV, calibrada con la propia figura, por **100 y 125 pA, cada uno por separado**. Así B deja de ser en parte «por construcción».
- **Ruido para la red:** el × 0,4 de la propuesta de red se calibra con el ruido de antes del escalón de la 3C (D13). Es el ruido de una célula probablemente con fuga (que lo amortigua) y visto a través de un trazo de 57 ms. Es un dato muy débil para calibrar la entrada de la red. Bien que no se proponga aplicarlo.

### 3.9 · LEVE · Rangos de C con n = 2

Para el umbral y la altura, `puntuacion_salman.py` usa la banda [mínimo − ancho, máximo + ancho] de las 2 células que disparan. Es tan ancha que casi todo cabe: la altura del modelo (14,6 mV) entra, mientras que las alturas del primer disparo en Salman son de 23–42 mV (`investigador-v9-abf.md` §2). Con n = 2, esas filas de C solo informan. Está declarado a medias.

---

## 4. Coincidencias y discrepancias con la auditoría de Fable

**Coincido en:**
- §5.1, el A2 de la media y la célula muda. Añado por qué es biológicamente imposible (§3.4) y otra regla por célula;
- §5.2, la 3C con los voltajes reales. Mi cuenta de s∞ da lo mismo que la suya. Añado la causa probable del −45 (sello sin compensar, Chou 2010), cómo replicarlo (fuga a 0 mV o corriente, las dos) y las corrientes del protocolo (100/125 pA);
- §5.5, las il3LN6 de Salman son un dato débil. Añado el argumento fuerte (Nagel 2015, Chou 2010);
- que X4 no es el olor real, que la entrega es provisional y que hace falta una tanda corta.

**Añado lo que Fable no vio:**
- **§3.3: la prueba C se corrió sin la corrección decidida en P2-38.** Es, para mí, el fallo de ejecución más claro de la entrega, y el más barato de arreglar;
- **§3.2: TEH1 como quimera, y las etiquetas 🟢 de `parametros.json`** (para_s, τ lenta, los 230 ms de V9-A);
- el apoyo independiente para R 200 (100–125 pA del protocolo → 174–217 MΩ);
- el margen de la medida 5 de A4 (error de la media, no dispersión entre células);
- **las pruebas optogenéticas de Barth-Maron como A4 propio de la Full.**

**Matizo:**
- Fable propone «≥ 3 de 4 células entre 60 y 130 Hz». Biológicamente pediría las 4, sin techo de 100 (§3.4);
- Fable deja A3 como pregunta abierta. Estoy de acuerdo, pero subrayo que no debe tocarse el sodio para A3: es de la red;
- en §6.1, Fable dice «mantener a −45,3 mV»; hay que decir con qué. Una fuga y una corriente no son lo mismo: la fuga baja además la R y cambia la subida. Hay que correr las dos.

---

## 5. Respuestas

### ¿Se puede aceptar la entrega?

**Provisional, sí. Tal cual, como definitiva, no.**
- **Se sostiene biológicamente:**
  - la Full callada en reposo en la red;
  - solo 4 Full, de tipo LN2F_b;
  - una R de unos 200 MΩ con el árbol real;
  - la ausencia de los cimientos vetados;
  - el diagnóstico de que a la red le falta excitación sostenida hacia la Full.
- **No se sostiene como acierto:**
  - A2 (la media esconde una célula muda);
  - el 5/6 de la 3C (estado de partida distinto del registro y forma opuesta);
  - la etiqueta «medido» de la pieza TEH1;
  - el veredicto de C (corrido sin la corrección decidida).
- **Antes de usarla en la red real**, hay que corregir `parametros.json` (para_s ⚪) y repetir C con la corrección.

### ¿Otra misión o tanda? ¿Con qué objetivo concreto?

**Una tanda corta, no una misión nueva.** Unas 40–60 simulaciones, en este orden:

1. **«3C como se registró»** (6–10 simulaciones): partir de −45 mV (con fuga a 0 mV y con corriente), con 100 y 125 pA, con 3 y 6 s. Con el finalista y con una inactivación lenta en el margen razonable (V½ −49,5…−39,5).
   - Objetivo medible: disparos sueltos durante todo el escalón desde una meseta de −24 mV, 4–16 disparos, altura ≥ 15 mV.
   - Si el finalista no dispara, TEH1-s queda refutada (regla 3.4).
2. **«C como se decidió»** (2 × 10 semillas): Salman con la corrección del soma.
   - Objetivo: F–I dentro de 0–4 disparos hasta +350 pA.
3. **«Las 4 Full responden»** (0 simulaciones para empezar): comparar en el conectoma de la copia la entrada de la 115447 con la de las otras tres, por clases (ORN, PN, LN exc, LN inh) y por lado. Después, el arreglo de red que salga, con dato.
4. **Sensibilidad al reposo** (2 simulaciones): −62 frente a −65 mV en la red.
5. **«X5, olor real»** (3–6 simulaciones): 2-heptanona según Hallem y Carlson 2006 y DoOR, con pico y adaptación en los ORN.
   - Objetivo: ver si A2 se mantiene y cuánto cambia la meseta.
6. **«A4 de la Full»**: las pruebas de las Fig. 6A y S4 de Barth-Maron en la copia (callar las Full: más PN al empezar un olor fuerte y nada con un olor débil y privado).
7. Si sobra presupuesto: R según la superficie en las il3LN6 y las lLN2F_a, con A4 de árbitro y la medida 5 con el error de la media.

Lo que **no** haría: más rejillas de g_Na o de K mirando A2 mientras haya una Full muda y el estímulo sea X4.

### ¿Cómo mejoraríais al equipo?

1. **«Decidido = hecho».** Cada decisión que cambia un protocolo (como P2-38) lleva una casilla que el banco marca con el archivo de resultados que la cumple. El revisor abre ese JSON y mira el campo. Así se habría visto §3.3.
2. **Etiquetas por uso, no por origen.** 🟢 solo si el número se midió en una preparación parecida y se usa en las mismas condiciones (voltaje, célula). Un número medido en ovocito a −10 mV y usado a −45 en una neurona es ⚪ «de origen 🟢». El biólogo firma `parametros.json`.
3. **Replicar el protocolo, incluido el estado de la célula** (voltaje de partida, corriente del protocolo, duración). Si se compara de otra forma, se corren las dos y se enseñan las dos. Es la regla de Alberto «replicar el protocolo exacto», y aquí se rompió en lo más importante.
4. **Medias con su desglose por célula**, y criterios por célula sacados de la biología (todas responden), no de la tolerancia de la media.
5. **Un dibujo por candidato:** su traza sobre la 3C y su tasa sobre S6E. Con eso, «24 disparos en 0,2 s» frente a «8 repartidos en 3–6 s» se ve sin leer tablas.
6. **El biólogo, con derecho de veto también al final**, no solo sobre los cimientos: que firme el mecanismo elegido (TEH1-s) y diga si es biología o calibración.
7. **Menos tiempo en la recta final y más en las pruebas baratas.** Las pruebas de §5 que más deciden (3C fiel, C con la corrección, la célula muda) cuestan menos de 15 simulaciones entre todas.

---

## Límites de esta revisión

- No he simulado. Las cifras de sodio disponible son cuentas en equilibrio con la curva del propio modelo. Lo que haría la neurona entera desde −45 mV hay que correrlo.
- No he revisado el motor del árbol ni el código de la red; solo los campos de los archivos de resultados que cito.
- Las cifras de la meseta (+4,1; +14,5) y de las il3LN6 en la copia (≈ 105 Hz) las tomo de los informes del equipo.
- No he leído los .abf de Salman. Uso las tablas del investigador.
