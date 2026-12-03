# Plan de ataque del Equipo Full (ronda 1, 21/11/2026)

*Autor: director. Base: `MISION.md`, `~/mantenimiento-jarvis/PRUEBAS-19-NOV.md` (pruebas 21–33), `REVISION-FABLE-20-NOV.md` y la copia del motor (`equipo/motor/flybrain-real.js`, piezas C y F, líneas 85–100 y 283–317).*

**Marcas:** 🟢 medido y escrito en un artículo · 🟡 leído de una figura · ⚪ supuesto o deducción nuestra.

**Siglas:** Full = lLN2F_b, neurona 7178 (interneurona local de GABA que llega a casi todo el lóbulo antenal) · LN = interneurona local · ORN = neurona receptora del olfato · R = resistencia de entrada · τ = constante de tiempo de la membrana · F = inactivación rápida del sodio · C = inactivación lenta del sodio · A = potasio activado por calcio (tipo SK) · B = potasio tipo KCNQ (se abre al subir el voltaje) · D = bomba de sodio-potasio · E = potasio rápido tipo Shaker · OU = ruido «con memoria» (Ornstein-Uhlenbeck).

---

## 0. Idea en una frase

El modelo ya da «pocos disparos y voltaje alto» por el mecanismo correcto (el sodio se apaga, prueba 26), pero falla en **cuándo** dispara: el primero sale al instante (real 0,18 s) y los tardíos se apagan antes de tiempo (real hasta 4,03 s). Las pruebas 30–32 dicen que es un problema de **dónde y con qué voltaje se decide el disparo**: en el modelo la zona de disparo «ve» el voltaje del soma casi tal cual; en la real parece estar más lejos (lectura 33: el sodio de las neuronas adultas está en un segmento tipo axón). Ese es el ataque principal. A la vez se revisa, sin ajustar nada, que F, C, el soma aparte y el bajón estén bien aplicados.

---

## 1. Dianas medidas de la Full aislada

Reglas de esta tabla (no se cambian sin informe a Alberto):
- **CAL (calibración):** se puede usar para fijar UN valor de una pieza, y solo esa vez. Las marcadas «CAL usada» ya se gastaron: no vuelven a contar como prueba de nada.
- **COMP (comprobación):** nunca se usa para ajustar. Si falla, se busca el mecanismo, no se toca un número.
- **EXAMEN:** comprobación sellada. Simula el experimento desconocido de Alberto. El banco la tiene preparada pero **solo se corre cuando el director declara un candidato cerrado** (congelado, con todos sus valores y su origen escritos). El resultado no se usa nunca para ajustar: si falla, el candidato cae y se vuelve a los mecanismos.
- **EXIGIDA:** tiene que cumplirse, pero no prueba nada porque está construida dentro del modelo.

### 1.1 Barth-Maron 2023, Fig. 3C (escalón de ≈ 50 pA ⚪ desde −46 mV; voltajes corregidos −13 mV; una sola célula; traza `fly/fusion/ln/fig3C_traza_full.npy`, 19 ms y 0,25 mV por píxel)

| ID | Diana | Valor real | Origen | Tipo | Por qué ese tipo |
|---|---|---|---|---|---|
| D1 | Voltaje antes del escalón | −46 mV | 🟡 | EXIGIDA | Lo fija la fuga del sello que imitan los bancos (decisión de Alberto). |
| D2 | 0 disparos antes del escalón | 0 | 🟡 | COMP | Nadie la ha usado para ajustar. |
| D3 | Meseta 0,3–5,6 s | −24,4 mV (sd 1,5–1,9) | 🟡 | EXIGIDA | R 630 MΩ se sacó de aquí (Fable, hallazgo 3): cuadra por construcción. |
| D4 | Subida «de golpe» y soma a 50 ms | −47 → ≈ −28 en < 19 ms; ≈ −28 a 50 ms; ≈ −24 a ≈ 0,1 s | 🟡 | CAL usada (estructura) | Se usó para elegir dos partes y τ 66 frente a τ 373. Sigue siendo exigida. |
| D5 | Cambio del soma tras cada disparo (media 100–300 ms después − media 150–30 ms antes) | −0,3 mV (vale de −1,0 a +0,4) | 🟡 | CAL usada (A × 0,5) | Prueba 29b. |
| D6 | Ruido en la meseta: sd y autocorrelación | sd 1,87 mV; 0,92 · 0,75 · 0,55 · 0,23 a 19 · 38 · 57 · 95 ms | 🟡 | CAL usada (OU 4,9 pA, 80 ms) | Prueba 30, sin disparos. |
| D7 | Primer disparo | 0,18 s (± 0,02) | 🟡 | **COMP** | La diana que más discrimina hipótesis. |
| D8 | Grupo de tres | 0,58 · 0,85 · 0,98 s | 🟡 | **COMP** | |
| D9 | Disparos tardíos | 2,01 · 2,77 · 4,03 s (3 después de 2 s) | 🟡 | **COMP** | |
| D10 | Número total en el escalón | 7 (el de 5,70 s es artefacto del final) | 🟡 | **COMP** | |
| D11 | Excursión máxima del soma sin disparar | ≈ −17,5 mV sin disparo | 🟡 | **COMP** | Lectura 33. Mide que el umbral efectivo arriba no lo marca el soma. |
| D12 | Disparos tardíos sin subida previa grande del soma | voltaje −150 a −30 ms antes ≈ −24,0 (igual que la meseta) | 🟡 | **COMP** | Medida 29. |
| D13 | Ruido ANTES del escalón | sd 1,21 mV, misma autocorrelación | 🟡 | **COMP** | No se usó para calibrar. Si el ruido nace en la neurona y depende del voltaje, el modelo debe dar 1,21 a −46 y 1,87 a −24 SIN tocar nada. Es una prueba directa del origen del ruido. |
| D14 | Altura y anchura del disparo vistas en el soma | por medir en la traza | 🟡 (pendiente) | **COMP**, con reserva | Dice a qué distancia eléctrica está la zona de disparo. Reserva declarada ya: si la geometría no da el acoplamiento zona–resto, D14 pasará a CAL del acoplamiento (y se avisa ANTES de usarla). |
| D15 | Caída del voltaje al quitar la corriente (final del escalón) | por medir | 🟡 (pendiente) | COMP | Comprueba las dos partes sin haberse usado. |
| D16 | Intervalos entre disparos (forma: ráfaga temprana + sueltos) | derivada de D7–D9 | 🟡 | COMP | No es independiente de D7–D10: se informa, no suma puntos. |

### 1.2 Otros datos de la Full o de LN muy parecidas

| ID | Diana | Valor | Origen | Tipo |
|---|---|---|---|---|
| D17 | Reposo sin fuga del sello, sin disparos | ≈ −60/−62 mV, 0 Hz | 🟡 Barth-Maron Fig. 3B y S2A | COMP (la Full aislada a su reposo no debe disparar) |
| X1 | **Protocolo de Seki:** escalones de 3 s crecientes; «umbral» = voltaje medio del primer trazo con disparo; la célula «terminated spiking after a few action potentials» | −22,2 ± 7,9 mV sin corregir (≈ −35 corregido ⚪, −43 a −27); n = 4–6 | 🟢 Seki 2010, clase NP2426_class1 (parecida a la Full, NO emparejada 🟡) | **EXAMEN** |
| X2 | **Salman 2026 Fig. 3A:** escalones de ≈ 0,5–0,6 s; disparan los 3–4 más altos; la parte sin disparos crece recta | 🟡 (forma cualitativa; su R es otra, no se compara en mV) | 🟡 | **EXAMEN cualitativo** (¿dispara solo en los escalones altos y pocas veces?) |
| X3 | Respuesta al olor muy transitoria: ráfaga de ≈ 20 disparos y luego silencio con el voltaje ALTO; «highly transient… (Fig. S6E,F)» | 🟡 Fig. 3B; 🟢 texto | | **EXAMEN de red** (más adelante; necesita los ORN). Aquí solo se vigila que nada lo haga imposible. |
| X4 | En la red: reposo ≈ 0 Hz; pico con olor 84–100 Hz | 🟡 | | Condición para no romper la red. No se juzga ahora. |
| — | Bajón tras cada disparo −4,6 ± 2,3 mV; Rin 0,74 GΩ | 🟢 Seki (NP2426_class1) | | NO son dianas: el bajón es dato de ENTRADA del modelo; Rin la sustituye la decisión de R 630. |

**Recuento:** EXIGIDAS 2 (D1, D3) · CAL usadas 3 (D4, D5, D6) · CAL de reserva 1 (D14, solo si hace falta y avisando) · COMP 10 (D2, D7–D13, D15, D17; D16 informativa) · EXAMEN 3 (X1, X2; X3 para la red).

**Puntuación:** cada COMP se da con su margen de error medido (una sola célula real: para tiempos de disparo, ± 1 píxel = ± 0,02 s como mínimo; y como el modelo tiene ruido, se compara la DISTRIBUCIÓN de 30 semillas con el valor real: el real debe caer dentro del 5–95 % del modelo). El banco define el criterio exacto de cada una en su tabla y el revisor lo aprueba ANTES de la primera prueba nueva.

---

## 2. Hipótesis de mecanismo, por prioridad

Cada hipótesis se escribe antes de probarse, con lo que predice y lo que la tumbaría.

### H1 (prioridad 1) ⚪ — La zona de disparo está lejos del soma, con su propio voltaje y su propio ruido
- **Base:** lectura 33 (en neuronas adultas de mosca el sodio está en un segmento tipo axón; J Neurosci 2020, 40:7999); D11 y D12 (el soma sube a −17,5 sin disparar y los tardíos no vienen precedidos de subida del soma); en la PN el disparo llega al soma con solo 5–15 mV (Gouwens y Wilson 2009 🟢). La prueba 27 descartó «nace en el resto (581 pF)» porque ese resto es todo el árbol; esto es otra cosa: un **compartimento pequeño** (segmento inicial) unido a la parte cercana por un cable.
- **Qué predice, sin ajustar nada:** (a) el primer disparo se retrasa porque la zona se carga a través del cable y F tiene tiempo de subir el umbral (D7); (b) el soma y la zona se separan: el soma puede llegar a −17,5 sin disparo (D11) y la zona puede disparar sin que el soma suba antes (D12); (c) D14: el disparo se ve pequeño en el soma.
- **Valores necesarios y de dónde salen:** tamaño y distancia del segmento (esqueleto de la 7178 en FlyWire / MaleCNS 🟢 o 🟡), resistencia interna y capacidad por superficie (Gouwens y Wilson 2009 🟢). **Nada se ajusta con D7–D12.** Si falta algún valor, se declara ⚪ con un margen biológico y se prueba el margen entero (no un punto elegido).
- **El ruido de la zona — dos variantes, en este orden:**
  - **H1a (preferida, sin valores nuevos):** el ruido medido (OU 4,9 pA, 80 ms) nace donde nace en la neurona (canales y sinapsis espontáneas repartidos por el árbol), y la zona ve SU versión filtrada por el cable. No añade ningún mando: solo dice DÓNDE entra el ruido ya calibrado. Variantes del dónde (soma, parte cercana, resto) se prueban todas y se informan todas.
  - **H1b (solo si H1a no basta y hay dato):** ruido propio de la zona por los pocos canales de sodio que tiene (ruido de canales). Necesita número de canales o densidad 🟢; sin dato, es parche.
- **Lo que la tumbaría:** que con la geometría medida el acoplamiento salga tan fuerte que zona y soma vayan juntos (entonces no cambia nada respecto a hoy), o que el primer disparo siga al instante en todo el margen de valores.

### H2 (prioridad 2) ⚪ — F y C están mal APLICADAS (no mal medidas)
Revisión sin ajustar nada. Lo que he visto en la copia del motor (para que lo compruebe el revisor):
1. **Pendiente distinta para el mismo canal:** F usa ka 5,5 (la de activación de DmNav9-1 🟢) y C usa ka 5 (valor por defecto, sin origen escrito). Si las dos describen el mismo sodio, la subida del umbral es −ka·ln(h·s) con UNA ka. ⚪
2. **Curva de C relativa al umbral propio** (umbral − 5·(c − 1); con c 1,35 → 1,75 mV bajo el umbral) en vez de la curva absoluta medida (V½ −44,5 mV, k 5,6; Wang 2013 🟢). Pendiente 5 frente a 5,6.
3. **Entrada de C de 3,58 s a cualquier voltaje**, medida solo a −10 mV (Wang 2013, ovocitos). Se mantiene (es el único dato), pero se marca ⚪ y se busca dato en neuronas.
4. **Recuperación de F 3,8 ms** es media de dos voltajes ⚪.
5. **Ambas se normalizan a su valor en el reposo −63**: la célula del experimento parte de −46, así que ya arranca con el umbral subido. Es coherente si es física real; comprobar que no se cuenta dos veces con la fuga del sello.
6. **¿Dónde actúan?** Hoy F y C se calculan con el voltaje de la zona de disparo, que ahora es casi el soma. Con H1 pasarían al voltaje del segmento. Tiene que quedar escrito.
- **Qué no se hace:** cambiar ka, c o tiempos para que cuadre. Si una aplicación está mal, se corrige a lo que diga el dato y se mide el efecto.

### H3 (prioridad 3) ⚪ — El soma «aparte» (huella 1,5 mV) y el bajón: ¿están en el sitio correcto?
- El soma aparte se hizo (17/11) para que el soma no se reinicie con cada disparo. La huella 1,5 mV ¿de dónde sale? El revisor busca el origen. Si se adopta H1, el soma deja de necesitar ser «aparte»: el propio cable produce la separación. Habría que decidir si sobra (y el técnico debe comprobar que no se cuentan dos separaciones a la vez).
- El bajón de 4,6 mV (Seki 🟢) se midió **en el soma** respecto al voltaje medio del trazo; el motor lo aplica a la **zona de disparo** («soma − 4,6»). Con la zona lejos, el bajón del soma es la versión filtrada del de la zona. ⚪ Hay que escribir qué se representa.

### H4 (prioridad 4) ⚪ — El primer disparo a 0,18 s lo retrasa un potasio rápido de tipo A (Shal/Shaker)
- Propuesta de Fable (hallazgo 1). La pieza E (Shaker; 0,041 nS/pF 🟢 Peng y Wu 2007) ya existe, pero la medida 29 encontró que su cantidad está multiplicada × 1,9 por el escalado con 1/R (debería ser 0,55 nS y es 1,05). Primero se corrige la aplicación (E con su densidad medida), después se mide si E retrasa el primer disparo. Si hace falta un Shal (Kv4) en las LN, se busca el dato antes.
- Se prueba DESPUÉS de H1 o a la vez, nunca como ajuste: E no tiene mando libre.

### H5 (prioridad 5) ⚪ — Los disparos tardíos se apagan porque C sube demasiado deprisa a −25 mV
- Prueba 32: C abre el hueco a 5–9 mV y la real se queda en ≈ 3–4 mV hasta los 4 s. Lo no medido: la velocidad de entrada a −25 mV y la subunidad que lleva la Full (TipE 5,34 s; TEH1 2,37 s; solo 3,58 s). Dato posible: qué subunidad expresan las LN según los atlas de transcriptoma del lóbulo antenal (investigador). Sin dato no se toca C.
- Ojo: con H1 el voltaje de la zona no será el del soma, y C (que depende del voltaje) cambiará sola. H5 se juzga solo después de H1.

### H6 (prioridad 6, comprobaciones del montaje) ⚪
- **Escalado con 1/R** de A, B y E: los rho son «× fuga propia», así que cambian al cambiar R sin que nadie lo decida (medida 29). A ya está decidido (× 0,5, que equivale a la fuerza original calibrada). B ≤ 10 % y E deben quedar en **nS absolutos** escritos en el banco, con su origen.
- **Umbral base −40 mV**: origen ⚪ (Seki es un umbral efectivo y no vale como base, prueba 28). Con H1 cambia su sentido (umbral del segmento). Revisor: buscar su origen escrito.
- **Corriente del escalón 50 pA** ⚪ (la figura no tiene escala de corriente). Se mantiene, pero cualquier conclusión debe ser estable si la corriente varía dentro de lo compatible con D3 y R.
- **El ruido de la figura** podría tener parte de aparato: D13 (sd 1,21 antes frente a 1,87 en la meseta) dice que al menos una parte depende del voltaje, o sea, de la neurona. Si el modelo con ruido fijo en pA da 1,21 y 1,87 sin tocar nada, el ruido es de membrana; si no, hay que repensar.

**Orden de ataque:** H2 y H3 (lectura del revisor) en paralelo con H1 (investigador + técnico). H4 entra en cuanto E esté en nS medidos. H5 solo tras H1. H6 se resuelve en el camino.

---

## 3. Qué pide el director a cada rol

### Ronda 1 (ya en marcha)
- **Investigador:** dónde nace el disparo (J Neurosci 2020, 40:7999 y otros), inactivación lenta del sodio en neuronas, otros registros de la Full.
- **Banco:** banco común y tabla de puntuación.
- **Revisor:** auditoría del montaje actual buscando parches.
- **Técnico:** copia del motor y comprobación de igualdad.

### Ronda 2 (órdenes concretas en el mensaje del director; resumen)
- **Investigador:** geometría del segmento de disparo de la 7178 (FlyWire/MaleCNS) + constantes de cable (Gouwens y Wilson 2009); subunidades TipE/TEH1 y canales Shal/Shaker en LN (atlas de transcriptoma); detalles del protocolo de Seki (X1) y números de Salman Fig. 3A (X2).
- **Técnico:** pieza «segmento de disparo» (tercer compartimento pequeño, apagada por defecto) con el umbral, F, C y el bajón aplicados en él; opción de DÓNDE entra el ruido; registro de voltajes de zona, parte cercana y soma; igualdad sin la pieza.
- **Banco:** tabla con las dianas de §1 (IDs, tipo, criterio); medir D13–D15 en la traza; línea base del modelo actual (configuración de la prueba 31, umbrales −40 y −38) puntuada; preparar X1 y X2 sellados.
- **Revisor:** H2 y H3 punto por punto en el código y en los artículos; aprobar o tumbar la clasificación CAL/COMP/EXAMEN de §1 ANTES de la primera prueba nueva.

### Rondas siguientes (orden previsto)
3. Prueba H1a con la geometría medida (margen entero, sin ajustar) → tabla de puntuación completa.
4. Corrección de aplicaciones que el revisor confirme (H2, H6) → igualdad → repetir la línea base.
5. H4 (E en nS medidos) y H5 (si hay dato de subunidad).
6. Candidato cerrado → EXAMEN (X1, X2) → informe a Alberto.
7. Si no hay datos para seguir: informe de atasco con lo que habría que medir.

---

## 4. Decisiones del director tras la revisión (21/11/2026, ronda 2)

*Base: `informes/revision-01-partida.md` y `informes/revision-02-dianas-h2-h3-h6.md` (revisor); `lecturas/zona-disparo.md` (investigador). Las decisiones de Alberto (§3 de MISION) que cambian se marcan **[INFORME A ALBERTO]**: se preparan como opción, se miden, y no se adoptan sin su visto bueno.*

**4.1 Fallos de aplicación (se corrigen ya; no son ajustes):**
- **A, B y E en nS fijos**, no «× 1/R». A = la fuerza con la que se calibró D5 en la prueba 29b (A × 0,5 a R 630 = 3,97 nS; coincide con los 4,17 nS originales). E = 0,041 nS/pF × capacidad (0,55 nS con la parte cercana de 13,5 pF). **Duda abierta para el investigador y el revisor:** ¿sobre qué capacidad se aplica una densidad medida en la célula entera (Peng y Wu 2007): la parte cercana o toda la membrana? Mientras no se resuelva, se informa con 0,55 nS y se declara ⚪.
- **B:** el caso principal pasa a ser **B = 0** (no hay dato de su cantidad en la Full). «B ≤ 10 %» queda como caso secundario, siempre informado al lado, con su valor en nS (0,12 nS = 10 % de la tabla a R 1 200). Se queda bajo sospecha de parche hasta que alguien dé una cota calculada sin mirar los disparos. **[INFORME A ALBERTO]**
- **C (H2):** ka 5,5 (la misma que F: es el mismo canal) y curva absoluta medida (V½ −44,5, k 5,6; Wang 2013, canal solo), en lugar de la curva centrada en el umbral propio. La recuperación (medida a −120 mV) se declara ⚪ al usarla en el reposo. Esto sustituye el «c 1,35». Se programa como opción y se mide junto a la actual. **[INFORME A ALBERTO]**
- **R total sin doble cuenta:** si 630 MΩ es la resistencia TOTAL con los canales abiertos (decisión de Alberto), la fuga pasiva del motor debe ser la que, sumada a A, B, E (y C/F, que no conducen), dé esa R total medida igual que Barth-Maron (escalón sin disparos, con la fuga del sello). Se calcula, no se ajusta. Así se cumple la decisión de Alberto en lugar de contradecirla.
- **Reinicio parcial de 6 mV:** retirado por escrito (parche antiguo, inactivo).

**4.2 Fig. 3C casi gastada — qué queda como comprobación:**
- **Umbral base:** su −40 sale de la propia Fig. 3B/3C. Decisión: el umbral base pasa a ser **CAL con la diana de Seki** (umbral efectivo de NP2426_class1, −22,2 ± 7,9 sin corregir ≈ −35 ⚪ corregido, con su protocolo de escalones de 3 s). Se calibra con el **margen entero** (los umbrales base que den −43 a −27 efectivo) y los resultados de D7–D10 se informan para todo ese intervalo, no para un punto. Consecuencia: **X1 deja de ser examen** (el revisor ya dijo que no era independiente).
- D7–D10 (tiempos y número de disparos) siguen siendo COMP con una condición: ni el umbral, ni A, ni B se tocan mirando disparos de la Fig. 3C.
- **Examen nuevo:** X2 (Salman 3A, cualitativo) + **X5: altura del disparo en el soma en ráfaga con olor ≈ 10–20 mV (Fig. S2A 🟡)**, solo cuando haya red o entrada de olor. Se busca un tercer examen (investigador).
- **D14 (altura del disparo aislado en el soma, ≈ 25–30 mV 🟡, investigador):** sigue sin aprobar. Si se usa como calibración será SOLO para la unión segmento–parte cercana (en nS), y se escribirá antes. El técnico debe decir antes si el motor puede dibujar un disparo con forma suficiente para medirla. Si no puede, D14 se usa solo de forma cualitativa (disparo «pequeño» en el soma frente a «completo»).

**4.3 Una sola clase de Seki:** la referencia es **NP2426_class1** (comportamiento y Rin más parecidos). La huella de 1,5 mV (Krasavietz_class1) se retira cuando entre H1 (el cable separa soma y zona). Mientras tanto se marca ⚪ de otra clase. A ya no depende de Krasavietz (está recalibrada con D5). El bajón de 4,6 mV (medido en el SOMA) pasa a ser una **comprobación en el soma** dentro de H1. En el segmento, el reinicio será ⚪ estructural (escrito y sin ajustar). **[INFORME A ALBERTO]**: es una decisión suya (`disparo.bajon`).

**4.4 Escalón no medido (50 pA; 3 s según el pie frente a 6 s según la barra):**
- Toda conclusión se da para **40, 50 y 60 pA**. Como la meseta (D3) fija el producto R × I, al cambiar la corriente cambia la R total (R = ΔV/I). Se mueven JUNTAS, nunca una sola.
- La meseta medida −24,4 da R ≈ 592 MΩ con 50 pA (revisor) frente a 630 (leída a −22). Va a Alberto como duda.
- Se pregunta a Alberto si se pide el dato al laboratorio.

**4.5 Ruido:** D13 (1,21 antes frente a 1,87 en la meseta) se mantiene COMP, sin retocar la amplitud. Que el ruido crezca con el voltaje apunta a ruido de conductancia (canales) y no a una corriente fija: es una pista para H1b. Sigue haciendo falta un dato para cuantificarlo.

**4.6 Orden nuevo:**
1. Montaje corregido (4.1) con igualdad.
2. Línea base corregida y puntuada (B = 0 y B 10 %; 40/50/60 pA).
3. Calibración del umbral con Seki (margen entero).
4. H1 con la geometría medida.
5. H4/H5.
6. Examen.

---

## 5. Decisiones tras la revisión 3 (21/11/2026; `informes/revision-03-decisiones-tabla-motor.md`)

**5.1 Bloqueos: no se corre ninguna prueba nueva hasta que se cumplan estos tres puntos:**
- (a) Repetir la igualdad con la copia ACTUAL del motor y guardarla en `motor/igualdad.log`.
- (b) Pruebas de que «encendido = lo que dice el texto». Por ejemplo, A.nS 3,97 debe dar lo mismo que rho 2,5 a R 630. Igual con E en nS, con C absoluta igual a la relativa cuando coinciden los parámetros, y con la fuga calculada (que el banco mida que R total = la pedida).
- (c) Que la opción C absoluta y la fuga calculada existan en el código.

**5.2 Fuga calculada para la R total: aprobada.** La cuenta va escrita. Se recalcula a 40, 50 y 60 pA, y también con el segmento cuando entre H1. Después se mide D4 (EXIGIDA). La fuga del sello y D1 usan la MISMA lectura: −45,0 mV. La R decidida (630) se mantiene: con esa lectura la meseta da 605–619 MΩ, a ≤ 4 % de 630. Por eso la parte de R de la duda D-20261121-2304 baja a nota menor. Esa duda no se edita; si Alberto responde, se recoge aquí. La pregunta sobre la corriente y la duración del escalón sigue en pie.

**5.3 Orden de las calibraciones (todas con dianas de CALIBRACIÓN, nunca de COMPROBACIÓN):**
1. **Ruido:** antes, se mide el grosor del trazo (pluma) en la real y se aplica la misma lectura al modelo. Luego se recalibra la amplitud del ruido sin disparos (umbral +1000) con la sd que dé esa lectura (la meseta da 1,71, no 1,87). La memoria del ruido se recalibra con la misma lectura.
2. **Umbral base con Seki, replicando su protocolo:**
   - **cerebro aislado → caso principal SIN el ruido in vivo de la Fig. 3C**; el caso con ruido es secundario y solo se informa;
   - célula llevada a −50 mV sin corregir (−63 corregido ⚪) con corriente fija;
   - escalones de 3 s;
   - umbral efectivo = voltaje medio en el SOMA del primer trazo con disparo.
   - Diana: error de la media, **−39 a −31 mV** corregido. El margen ancho (−43 a −27) es secundario.
   - El −40 de ahora se corre siempre al lado, como referencia.
   - **Prohibido por escrito elegir un punto del margen mirando D7–D10.** Se informa el margen entero.
3. **A con D5 = −0,54 mV** (la misma regla de lectura en la real y en el modelo), con el montaje corregido y el ruido recalibrado. Se da como MARGEN (lo previsto: × 0,5 a × 0,7). Hasta entonces, 3,97 nS es PROVISIONAL.
4. **Cierre:** con la A nueva se repite el paso 2. Si el umbral calibrado se mueve, se hace UNA vuelta más y se informa si converge. Si no converge en dos vueltas, se para y se informa.
- **Cada pieza nueva (H1, H4…) obliga a repetir 1–4** antes de puntuar comprobaciones.

**5.4 Tabla de puntuación: firmada por el revisor con 6 condiciones, que se adoptan todas:**
- D17 = solo «0 disparos en reposo» (−63 es dato de entrada);
- grosor del trazo medido y ruido recalibrado (5.3.1);
- D1 y la fuga del sello, con −45,0;
- D5 = −0,54;
- con ≈ 10 comprobaciones, ≈ 1 puede fallar por azar: un fallo marginal único se repite con otras 30 semillas antes de tumbar un candidato, y se informa siempre;
- cada puntuación lleva su escalón (40/50/60 pA) y el aviso de 3 frente a 6 s.

**5.5 Motor:**
- **E** = 0,55 nS en la parte cercana ⚪, mientras E solo actúe allí. Queda prohibido `E.capacidad='total'`: serían 24,4 nS, romperían D4 y supondrían 44 veces la densidad medida.
- **Segmento:** antes de usarlo con `dibujar: true` hay que corregir la doble actualización de F y C en cada disparo (F ≈ 13 % más). Hasta entonces, solo `dibujar: false`.

---

## 6. Decisiones tras el informe del banco (21/11/2026; `informes/tabla-dianas.md` v2, `informes/puntuacion.md`)

**6.1 Lecturas nuevas de la real** (mitad del trazo, pluma de 1 px; ⚪ del banco: pluma, exclusión de ±60 ms, márgenes de ±0,5 mV):
- D1 −45,0;
- meseta (D3) −23,4;
- D6 sd 1,71;
- D13 sd 1,21;
- D5 −0,54;
- D11 −17,5 (una loma, no un disparo);
- D14 ≈ 27–31 mV (sin anchura; no se puntúa, solo cualitativo);
- D15 −42,7 · −45,6 · −45,7 (con la traza corregida en `banco/real_traza.json`; el `.npy` recogía el rótulo «1 sec» desde 5,63 s).

Estas lecturas sustituyen a las anteriores en toda la tabla.

**6.2 Partida:** 8 de 18 comprobaciones ✔ con el montaje viejo; las 10 que fallan lo hacen lejos, no por azar. Esto se guarda como referencia. El ✔ de D10 con umbral −38 no cuenta (se eligió mirando D10).

**6.3 Ruido (hallazgo 5e del banco).** [⚠ AL REVÉS en la amplitud — CORREGIDO en §10.4 y §10.7] En la real el ruido se hace más pequeño (cociente 0,71) y más rápido al subir el voltaje. El modelo, con corriente fija, da 0,86 y es más lento. Ninguna amplitud arregla a la vez D6 y D13.
- **Decisión:** el ruido se sigue calibrando SOLO con D6 (meseta: sd 1,71 y autocorrelación), como estaba previsto. **D13 queda como comprobación y no se toca.**
- La pareja D6/D13 pasa a ser un **diagnóstico de la membrana**. Que el ruido sea más pequeño y más rápido arriba quiere decir que la real tiene más conductancia abierta a −23 que a −45, o que el ruido es de conductancia.
- **Hipótesis nueva H7 ⚪** (se escribe antes de probarla):
  - (a) en la meseta hay más conductancia abierta (canales que se abren con el voltaje: B, E u otros) de lo que da el modelo;
  - (b) el ruido es de conductancia (canales que abren y cierran) y no de corriente fija;
  - (c) el ruido entra en otro compartimento y el cable lo filtra distinto (H1a).
  - Cada variante predice una pareja (cociente, autocorrelación) sin mandos nuevos. Las que necesiten un valor sin dato no se prueban.
  - Ojo: (a) tensiona B = 0. Si los datos lo piden, se informa; no se sube B a ojo.
- La fuga calculada (R total) cambia la conductancia en la meseta: H7 se juzga DESPUÉS del montaje corregido.

**6.4 Lector de figuras (rol nuevo).**
- Comprueba de forma independiente las lecturas de la Fig. 3C que sostienen dianas: tiempos, meseta, D11, D14, D15, pluma, inicio y fin del escalón.
- Digitaliza las figuras del EXAMEN y las de calibración pendientes. Los datos del examen solo van al banco y al director, sellados.

---

## 7. Respuesta de Alberto a la duda D-20261121-2304 (21/11/2026)

Literal: «Opción B de momento (sin escribir al laboratorio hasta que se decida lo contrario). Resistencia total: 592 MΩ.»

**Se aplica tal cual:**
- **R total = 592 MΩ con 50 pA.** Sustituye a 630 en todos los bancos. La fuga pasiva calculada (§5.2) se recalcula para 592.
- **Opción B:** no se escribe al laboratorio. Toda conclusión se da a 40, 50 y 60 pA con R × I fijo (§4.4): 740 · 592 · 493 MΩ, que es 592 × 50/I.
- La calibración de A pasa a nS absolutos. El 3,97 nS provisional era la fuerza a R 630 y se mantiene en nS (A ya no escala con R).

**Nota (no cambia lo decidido):** el 592 se calculó con la meseta en el borde inferior del trazo (−24,4). Con la mitad del trazo (−23,4, la lectura adoptada) y D1 −45,0 sale 605–619 MΩ. Con 592 el modelo quedará ≈ 0,5–1 mV más bajo que D3 (−23,4), dentro del ruido (sd 1,71).
- D3 sigue siendo EXIGIDA; se informa su desviación y no se corrige.
- Se envía a Alberto una duda nueva, corta, por si quiere reconsiderarlo con el dato nuevo (D-…-director, ver `dudas/`). Mientras tanto, 592.

---

## 8. Decisión del director: R total = 605 MΩ (21/11/2026; sustituye a §7)

**Contexto.** Alberto ha pedido que el equipo decida por sí mismo todo lo técnico y científico (MISION §3, `dudas/LEEME.md`). La duda D-20261121-2325 se retira. La anterior (D-20261121-2304) queda respondida tal como está: opción B, sin escribir al laboratorio.

**Decisión: R total = 605 MΩ con 50 pA.**
- **Razonamiento.** Toda la tabla de dianas usa UNA regla de lectura: la mitad del trazo, con pluma de 1 px. Con esa regla, D1 = −45,0 y D3 = −23,4. Con el reposo −63 (dato de entrada) y la fuga del sello hacia 0 mV:
  - la fuga sale 2,5 R;
  - la R efectiva es 0,714 R = 21,6 mV / 50 pA = 432 MΩ;
  - por tanto, **R ≈ 605 MΩ** (cuenta del revisor, `informes/revision-03-decisiones-tabla-motor.md` l. 69).
- **Por qué no las otras cifras:**
  - 592 sale de leer la meseta por el borde inferior (−24,4) y la base por otra regla: mezcla dos lecturas;
  - 619 usa D1 −46, la lectura vieja;
  - 630 es la lectura con la meseta a −22.
  - Las cuatro difieren ≤ 4 % y su efecto es menor que el ruido (sd 1,71), pero la coherencia manda: la R se saca con la misma regla que las dianas con las que luego se comprueba.
- **Margen de lectura** (592–619) **y barrido de escalón**, con R × I fijo para respetar la meseta: 40 pA → 756 MΩ · 50 pA → 605 MΩ · 60 pA → 504 MΩ. Toda conclusión se da en los tres.
- **Consecuencias:**
  - la fuga pasiva calculada (§5.2) se rehace para 605;
  - D3 debe salir −23,4 por construcción (EXIGIDA);
  - A se queda en 3,97 nS provisional (en nS, independiente de R) hasta su calibración con D5.
- **Para el informe a Alberto:** su decisión anterior (630, y después 592) se sustituye por 605 por coherencia de lectura, con el razonamiento de arriba.

---

## 9. Estado del equipo y siguiente paso (para retomar en cualquier sesión)

**Dónde estamos (21/11/2026, ≈ 23:30):**
- Plan y dianas: §1 (tabla), corregidos por §4–§8. Tabla vigente: `informes/tabla-dianas.md` v2, firmada por el revisor con 6 condiciones (§5.4). Lecturas de la real: §6.1. R total 605 MΩ: §8.
- Puntuación de partida (montaje viejo, umbral −40): 8 de 18 comprobaciones (`informes/puntuacion.md`).
- **Bloqueo vigente (§5.1):** no se corre ninguna prueba nueva hasta tener:
  - la igualdad repetida de la copia del motor en `motor/igualdad.log`, con sha256;
  - las pruebas «encendido = texto»;
  - la C absoluta y la fuga calculada en el código, más el arreglo de `dibujar: true`;
  - el OK por escrito del revisor.
- **Después, en orden:**
  1. Calibraciones (§5.3): ruido con D6, umbral con el protocolo de Seki (−39 a −31), A con D5 −0,54 y otra vez el umbral (máx. 2 vueltas).
  2. Línea base corregida puntuada: todos los umbrales del margen; B 0 y 0,12 nS; C actual y absoluta; 40/50/60 pA.
  3. Diagnóstico H7 del ruido (§6.3).
  4. H1, segmento de disparo, con la geometría medida.
  5. H4 y H5.
  6. Candidato cerrado → examen sellado (X2 Salman 3A, X5 altura del disparo en ráfaga, más un tercero por buscar; en `banco/examen/`).
- **Hipótesis abiertas:** H1 (zona lejos), H2 (C mal aplicada: se corrige como opción), H3 (huella y bajón: una sola clase de Seki), H4 (E en nS), H5 (C rápida a −25), H6 (montaje), H7 (ruido que baja y se acelera arriba).
- **Pendiente de informar a Alberto** (en el informe de ronda, no como duda):
  - B = 0 como caso principal;
  - C con la curva medida (si se adopta);
  - bajón como comprobación en el soma con H1;
  - R 605;
  - umbral calibrado con Seki.
- **Regla de trabajo (Alberto, 21/11):** el equipo decide todo lo técnico y científico; el revisor frena los parches. Solo hay duda a Alberto si hace falta una acción en el mundo real, tocar el motor real o la red, o gastar dinero.

---

## 10. Decisiones del director al retomar (sesión permanente, 21/11/2026 noche)

Procesados los traspasos y `pendiente-para-director.md`. Montaje comprobado por mí: `motor/igualdad.log` acaba en IGUALDAD_OK (fin 23:36:51) y `motor/prueba_segmento.log` en PRUEBA_SEGMENTO_OK, ambos con sha256 `469af26b…a1593d` = copia actual. Falta solo la firma escrita del revisor.

**10.1 `rTotal.mantener = 'tau'`.** τ 66 ms es una decisión vigente de Alberto (MISION §3), ⚪ prestada de MBON-α3 (Hafez 2023), no medida en la Full; con 'union' la τ iría de 33 a 146 ms según el escalón, es decir, la R movería una constante que tenemos fijada por decisión (⚪, no medida en la Full). Con 'tau' lo único que cambia es la conductancia de unión (1,19–2,13 nS), que no tiene dato propio. D4 (subida) está GASTADA (sirvió para elegir dos partes y τ 66): se informa, no puntúa (revisión 07).

**10.2 CONFIG corregido del banco (obligatorio para todo lo nuevo).** Archivo `banco/config_corregido.json` (lo escribe el banco, lo firma el revisor):
- A.nS 3,97 (provisional hasta D5); B fuera (caso principal) y B.nS 0,125 al lado; E.nS 0,5535;
- rTotal {R: 605·50/I, Ipaso: I, Vsello: −45,0, mantener: 'tau'}; R se CALCULA en el código desde PASO (abortar si alguien pasa R incoherente);
- C en dos variantes: la de uso (c 1,35, Wang) y la absoluta;
- se borran los 592 que quedan en comentarios.

**10.3 Lectura vectorial de la Fig. 3C (lector) — se adopta como fuente de las dianas, con condición.** Es ≈ 14 veces más fina y tiene escala comprobada con la Fig. 3B. Consecuencias: escalón de **6,0 s** (no 5,7); disparos 0,17 · 0,59 · 0,87 · 1,00 · 2,08 · 2,88 · 4,22 s; voltajes casi iguales (D1 −45,3, D3 −23,6). Condición: segunda lectura independiente desde el JPEG del editor (lector) y visto del revisor. Hasta entonces el banco puntúa con LAS DOS lecturas lado a lado. La R 605 NO se rehace por 0,2 mV (efecto < 1 %, menor que el ruido); se dejará escrito.
- El 8.º evento (5,98 s): queda FUERA de puntuación hasta que el lector diga si es disparo.
- La pluma: el banco adopta la operación exacta de la elipse (±28,7 ms × 0,36 mV) para «dibujar» el modelo; es medida de la figura, igual para real y modelo, no un parche.

**10.4 Corrección del §6.3.** El ruido real CRECE con el voltaje (sd 1,21 → 1,71, +41 %; el modelo +17 %). H7 se reformula: «falta una fuente de ruido que crece al despolarizar» (p. ej., ruido de canales abiertos). D13 (sd) queda de COMPROBACIÓN y NO se usa para elegir variante de H7. Reserva sellada R1: ruido en reposo de la Fig. 3B (lector, a `banco/examen/`).

**10.5 Corrección de −13 mV en Seki.** Se mantiene como deducción ⚪ escrita; el banco da también la tabla sin corregir para que se vea su peso.

**10.6 Orden de trabajo de esta ronda (ronda 3):**
1. Banco: config corregido + D3 con R 605 sin disparos (¿sale −23,4?) → revisor firma.
2. Banco: calibraciones ruido (D6) → Seki (umbral) → A (D5) → umbral, para 2 C × 40/50/60 pA.
3. Banco: línea base corregida puntuada (dos lecturas de la real).
4. Técnico: `rTotal` con la fuga del segmento; ruido en 'cercana'/'resto' sin segmento; preparar H1 con la geometría (neurito ≈ 60 µm, R axial 32–82 MΩ como margen) sin correrlo.
5. Investigador: sinapsis sobre el esqueleto (KD-tree en numpy) → dónde empieza la entrada; fuentes de ruido que crecen con el voltaje en neuronas de insecto; capacidad de Peng y Wu para E.
6. Lector: JPEG del editor (2.º método), 8.º evento, Fig. 3B (reposo, R1 sellada), luego examen sellado.
7. Revisor: OK REVISOR MONTAJE, revisar este §10 y el config.

**10.7 Correcciones tras la revisión 07 (`informes/revision-07-montaje-plan10.md`), aceptadas todas:**
- **Puntúa la lectura vectorial; el `.npy` solo informa.** Fijado ahora, antes de ver resultados, para que nadie elija después la lectura que mejor cuadre. Si el 2.º método del lector la contradice, se para y decide el director con el revisor.
- **Duración del escalón:** el pie dice «3-s pulses» 🟢 y la barra de la figura 6,0 s 🟡. El vector no resuelve el conflicto. Se usa 6,0 s (la figura es lo que se compara punto a punto) y el aviso 3/6 s queda abierto en todo informe.
- **Con la escala nueva (+4,5 %) y la pluma elíptica se recalibran** la memoria (80 ms) y la amplitud del ruido y los márgenes de tiempo; nada de lo calibrado con la escala vieja se arrastra.
- **H7, predicción de signo (escrita antes de probar):** H7a, solo derivación (más conductancia abierta arriba): ruido más RÁPIDO pero MÁS PEQUEÑO → signo de la amplitud equivocado, no basta sola. H7b, ruido de canales (de conductancia) que crece con los canales abiertos y la fuerza de empuje: más rápido y MÁS GRANDE → signo correcto. H7c, ruido en una zona lejana filtrado por el cable: cambia la forma, el signo depende de la geometría (se calcula antes de correr).
  - **Qué elige la variante:** un dato independiente (amplitud del ruido de canales en la literatura, investigador). Si no hay y se elige con la sd de D13, D13 queda GASTADA y la comprobación del ruido pasa a la reserva sellada R1 (Fig. 3B en reposo).
- **El OK MONTAJE vale solo para el sha256 469af26b.** El técnico no sube cambios a la copia del motor mientras el banco calibra; cada registro del banco lleva el sha256 de la copia que usó.

**10.8 Condición de §10.3 cumplida: 2.º método del lector (JPEG del editor, `figuras/bm3C_jpeg.json`) confirma la lectura vectorial** 🟡: escalón 6,002 s (vector 6,005); disparos con diferencia máx. 2 ms; D1 −45,31, D3 −23,57 (mitad). Barra del olor de la 3B 1,977 s frente al pie 2 s → la barra de tiempo es fiable; escalón 6,0 s. Límite declarado: ambos métodos leen el mismo dibujo; el aviso 3/6 s (posible errata del pie) sigue abierto. La lectura vectorial queda ADOPTADA y es la que puntúa (pendiente solo el visto del revisor sobre el 2.º método).
- Visto del revisor: «OK REVISOR LECTURA 3C». Margen de los tiempos de disparo: máx(±0,02 s; ±1,2 % de escala), es decir, ±0,05 s a 4 s (el JPEG va a 20 ms/px; su «sd 0» es redondeo).

**10.9 Anatomía de la entrada (investigador, `lecturas/geometria-7178.md` §3) y decisión.** 44 002 sinapsis de FAFB (base de datos de conexiones del cerebro de mosca) sobre el esqueleto de la 7178: 0 entradas en el neurito de 6–66 µm 🟡; la primera a 68,6 µm; mediana 204 µm. Tres trozos: soma (sin sinapsis) → neurito ≈ 60 µm sin sinapsis → árbol con todas.
- **Decisión:** en H1 la zona de disparo va en el neurito (donde está Para, Ravenscroft 2020) y **toda entrada sináptica y el ruido sináptico entran por el árbol (parte lejana), nunca por el soma ni el neurito**. Ya no es una elección libre: es la anatomía. El sitio del ruido en el soma queda solo como control.

**10.10 D3 con el config corregido (banco, `banco/registros/d3_sin_disparos.log`, sha 469af26b) y decisión sobre el sello.**
- Resultado: ΔV del escalón 21,59 mV (= 432 MΩ × 50 pA, exacto; real vectorial 21,73). Pero TODO el nivel baja ≈ 0,45 mV: D1 −45,46 y D3 −23,87 (real vectorial −45,32 / −23,57). Causa: la fórmula del sello (§fuga-calculada §2) supone una célula LINEAL; E (Shaker 0,55 nS) conduce algo a −45 y la célula no lineal queda más abajo (ya lo predecía `rPasivaPara`: −45,48).
- **Decisión: el sello se calcula con la curva corriente-voltaje real de la célula del modelo (no lineal), para que la célula quede en D1.** Es la MISMA deducción de Alberto (la fuga lleva la célula al voltaje de antes del escalón), aplicada sin la simplificación lineal. No se elige mirando D3: se fija con D1, que es EXIGIDA por construcción desde el §5. D3 sigue siendo la consecuencia.
- **Vsello = −45,3** (D1 de la lectura vectorial, §10.8), en vez de −45,0.
- **R 605 se mantiene:** rehecha con la lectura vectorial (D1 −45,32, D3 −23,57, V0 −63): R_ef = 21,75/50 = 435 MΩ → R = 435 × 63/45,32 = **604,7 MΩ**. Misma cifra.
- **D5 real vectorial = −0,69 mV** (no −0,54): la calibración de A usa −0,69.
- Encargo: técnico (resolver el sello no lineal en `rPasivaPara`/`rTotal`, en copia aparte, con su igualdad) y banco (mismo cálculo en el sello de los bancos). Las calibraciones esperan a esto y al «OK REVISOR CONFIG».

**10.11 Corrección de fondo de la revisión 08 (aceptada): dos incógnitas, dos datos.**
- Las incógnitas ⚪ son la R del sello (Rs) y la R pasiva (Rp). Se resuelven JUNTAS con dos números medidos 🟡 de la lectura vectorial: **D1 = −45,3 mV** (célula antes del escalón) y **ΔV = 21,75 mV** (salto de la meseta, sin disparos). Con R × I fijo (§8): a 40 pA, R efectiva 544 MΩ; a 50 pA, 435; a 60 pA, 363 (siempre ΔV 21,75).
- El objetivo «605» desaparece como entrada: era la fórmula lineal. La **R total** se da DESPUÉS como cifra derivada: **R de cuerda de la célula sin sello** entre el voltaje de antes y la meseta (es lo que mide un escalón).
- D1 y D3 pasan a «exactas por construcción»: se informan, no puntúan.
- **Un solo sitio calcula el sello: el motor** (`rTotal`/`rPasivaPara`). El banco usa el Rs que da `b.rTotal(i)` y lo imprime en cada registro. Prueba (7) repetida a 40/50/60 pA → V antes −45,3 y R efectiva 544/435/363.
- Cada variante (B 0,125, C absoluta…) lleva su propio par Rs/Rp, fijado solo con D1 y ΔV.
- A se calibra con D5 −0,69 (margen entero; −0,54 al lado, sin elegir).
- OK CONFIG: cuando D3 repetido dé D1 −45,3 ± 0,05 y ΔV 21,75 ± 0,05 con el sha nuevo de la copia y su OK MONTAJE.

**10.12 El 8.º evento es un disparo (lector, `figuras/bm3C.md`, `bm3C_octavo_zoom.png`).** Misma altura (30,2 mV; los otros 27,5–30,7) y forma; pico 24 ms ANTES del salto de bajada con la corriente puesta; un artefacto al quitar corriente iría hacia abajo; los 4 trazos de Patchy del mismo montaje no tienen pico final. **Decisión, tomada antes de ver ninguna corrida con el montaje nuevo:** la real tiene **8 disparos durante el escalón** (0,169 · 0,594 · 0,870 · 1,004 · 2,081 · 2,885 · 4,222 · 5,981 s). D10 pasa de 7 a 8 y el último intervalo entra en la tabla. El «artefacto de 5,70 s» del MISION §4 era este disparo con la escala vieja. Pendiente del visto del revisor.
- Cifras de uso de la real: `figuras/bm3C.json` (escalón 6,00 ± 0,07 s; ΔV 21,7; D6 sd 1,71; D13 sd 1,24; D11 −17,6 a 1,43 s; D15 −44,9/−46,1/−45,9).

**10.13 H7: se elige la variante por física, sin D13 (investigador, `lecturas/h7-ruido-crece.md`).**
- No hay medidas de ruido frente a voltaje en insectos (búsqueda negativa). El ruido de un canal es proporcional a su fuerza de empuje (V − E). Con las soluciones de Barth-Maron (Nernst a 22 °C ⚪): EK −97,9, ECl −121. Previsión del cociente sd(meseta)/sd(antes): potasio 1,41 (o más si se abren más canales); GABA_A 1,28 (cloruro de pipeta); acetilcolina 0,38–0,52 (se encoge).
- **Decisión:** la variante de H7 es **H7b, ruido de CONDUCTANCIA de los canales de potasio** (varianza ∝ γ·g_abierta(V)·(1−p)·(V − EK)², γ de Solc y Aldrich 1988 🟢: KD 10–16 pS, K1 20–40 pS; tiempo de correlación de la cinética medida, ráfagas 9–17 ms). La elige el signo y la física, no D13.
- **Calibración:** UNA sola cantidad sin dato (la densidad de canales de potasio abiertos en la Full) se calibra con **D6** (sd de la meseta). **D13 (sd antes) y el cociente quedan de COMPROBACIÓN**; R1 (reposo de la Fig. 3B, sellada) como segunda comprobación.
- Aviso para el informe: el investigador vio el valor de D13 (1,41) al hacer la cuenta, pero la cuenta no tiene ningún número libre: (−23,4 + 97,9)/(−45 + 97,9). Con el EK −90 del motor saldría 1,48. El EK del motor no se cambia en esta ronda; se anota como diferencia con las soluciones del artículo.
- Orden: después de la línea base corregida. Lo programa el técnico como opción apagada.

**10.14 Revisiones 09 y 10 (aceptadas) y decisiones.**
- **8 disparos aprobado** (rev. 09). El banco cuenta los disparos del modelo por sus instantes hasta 6,0 s; `figuras/bm3C.json` → `banco/real_vector.json` es la fuente única; D5 y D12 salen solo de la traza. Tabla de dianas v3 del banco, pendiente del visto del revisor, con dos lecturas del banco escritas antes de puntuar: ventana «antes» hasta −0,04 s (la elipse de la pluma contamina desde −28,7 ms) y ventanas de recuento convertidas de la escala vieja con t_nuevo = 1,045·t_viejo − 0,020 (conserva lo declarado; recuentos frágiles, se avisa).
- **D13 queda GASTADA para H7** (rev. 10): el signo solo descarta la acetilcolina; entre potasio y GABA se eligió por el tamaño. La comprobación del ruido pasa a **R1** (Fig. 3B en reposo, sellada) y a **la prueba de Seki** (ver abajo).
- **H7b corregida:** con las curvas de E del motor, el potasio abierto BAJA de −45 a −23 (se inactiva) y su ruido encogería (0,74). Lo que da ×1,41 es una **fuga de potasio nueva ⚪ (tipo canal de fondo, ORK1)**: va DENTRO de la fuga pasiva (no mueve R, D1 ni el sello), SUSTITUYE al ruido de corriente con memoria (OU) (una sola amplitud por diana) y su única cantidad libre se calibra con D6 dentro de límites físicos (γ 6–40 pS; g ≤ fuga total). Su tiempo de correlación sale de las ráfagas medidas (9–17 ms); la autocorrelación de D6 pasa a predicción.
- **Antes de programarla, prueba de Seki (puede tumbar H7b):** en cerebro aislado el ruido de Seki es ≲ 1 mV; un ruido propio de canales estaría también allí. Investigador y lector cuantifican el ruido de Seki y la previsión de H7b en sus condiciones. Si H7b predice claramente más que Seki, queda descartada.
- **EK decidido YA (no se aplaza): cada protocolo con el EK de sus propias soluciones (Nernst a 22 °C ⚪):** Fig. 3C de Barth-Maron (K 3 fuera / 141 dentro) **−97,9 mV**; Seki (5 / 141) **−84,9 mV**; la red sigue con −90 (no se toca). Entra en A/B/E, en la fuga nueva y en `rTotal`/`rPasivaPara` (ya acepta `adapt.EK`). Se fija antes del sello y de cualquier calibración.

**10.15 H7b en peligro (investigador, `lecturas/h7-ruido-crece.md` §6–7).** ORK1 de mosca (Ilan y Goldstein 2001 🟢): abierto el 97–99 % del tiempo → ruido ∝ p(1−p) ≈ 0,1–0,3 mV; no llega a 1,5 mV con ningún canal de fondo medido. Prueba de Seki: H7b calibrada con D6 predice en cerebro aislado sd 1,2–1,7 mV en meseta/umbral; la lectura gruesa de Seki Fig. 2D1 da ≈ 0,3–0,6.
- **Regla fijada ANTES de medir:** el lector mide la sd de la meseta de Seki Fig. 2D1/D2 (+30 y +50 pA, tramos sin disparos) con el método de la 3C. **sd ≥ 1,0 mV → H7b sigue; ≤ 0,6 mV → H7b descartada**; entre medias, marginal (se informa, no decide sola).
- Si cae H7b, la hipótesis que queda en pie es **H7c: ruido de la RED (sináptico, in vivo)**, que falta en el cerebro aislado de Seki. Entraría por el árbol (§10.9). Su comprobación: R1. No se elige variante con D13.

**10.16 Resultado de la prueba de Seki (lector, `figuras/seki2D_ruido.md`; PDF vectorial, sin pluma) y veredicto.**
- Medido 🟡 (una neurona, un trazo por corriente; voltajes sin corregir): +30 pA, meseta −26,2: sd 0,90 (0,71 sin deriva; 0,61 en 1,5–2,9 s); **con la pluma de la 3C emulada: 0,45**. +50 pA, meseta −16,9: sd 1,61 (1,40 sin deriva; 1,10 en 1,5–2,9 s; con la pluma 0,84). La línea base antes del escalón no es medible.
- **Veredicto sobre H7b (regla del §10.15):** se compara con el MISMO método con el que se calibró (D6 se leyó con la pluma de la 3C) → +30 pA: **0,45 ≤ 0,6 → H7b DESCARTADA**. Sin la pluma (0,61–0,71) sigue muy por debajo de su previsión (1,2–1,6). Coherente con ORK1 (§10.15). El revisor lo comprueba.
- **Hallazgo nuevo:** en el cerebro AISLADO de Seki el ruido también crece al despolarizar (×1,8 de +30 a +50 pA, de ≈ −39 a ≈ −30 mV corregidos, cerca del umbral). Un ruido solo de la red (H7c) no explica eso en Seki. Hipótesis **H7d ⚪: amplificación del ruido cerca del umbral por canales de sodio por debajo del disparo** (como en Jacobson 2005 en mamífero: 70 % por la impedancia del sodio persistente). Se escribe ANTES de probar y es refutable: predice que el ruido crece al acercarse al umbral y se acelera/oscila, sin cambiar la fuente.
- Lo que queda: H7c (red, in vivo) y H7d (amplificación intrínseca), no excluyentes. No se elige con D13 (gastada) ni con D6. Encargo: investigador, datos de sodio persistente/subumbral en neuronas de mosca (Para, corriente persistente, resonancia) y la previsión de H7c y H7d para R1 y para Seki +30/+50.

**10.17 Revisión 12 (aceptada entera; `informes/revision-12-seki-ruido-h7d.md`).**
- **H7b DESCARTADA por dos patas:** (a) ORK1 medido da 0,1–0,3 mV, independiente de Seki y de D13; (b) Seki queda 2–3 veces por debajo de la previsión en todas las comparaciones coherentes (con pluma frente a previsión con pluma; sin pluma frente a previsión sin pluma). Consta en el informe que la meseta larga con pluma da 0,78 («marginal» por la regla): mi regla no fijaba la ventana. **Lección, regla de trabajo desde ya: toda regla de decisión fija la ventana y el método de lectura ANTES de medir.**
- **H7d escrita con 4 condiciones:** (1) Seki queda GASTADA para H7d (nació de su ×1,8; las autocorrelaciones negativas ya se vieron); su comprobación es R1. (2) Pieza nueva (sodio persistente: g, V½, k) sin datos de mosca → si el investigador no encuentra datos, queda escrita y SIN probar. (3) Cambia la curva corriente-voltaje → si entra, se rehacen sello, D3 y toda la cadena. (4) Tensión: la meseta de la Full (−23,6) está por encima del umbral de Seki (≈ −35) y con el sodio inactivado por F/C; H7d podría predecir que ahí el ruido NO crece. Su previsión a −45 y a −23,6 se escribe antes de probar (investigador).
- **Mientras tanto, la cadena de calibración sigue con el ruido actual (corriente con memoria, OU) como PROVISIONAL:** su amplitud y memoria se calibran con D6 (lectura vectorial) y se declara que no explica D13 (gastada) ni el crecimiento con el voltaje. Si después entra una pieza de ruido nueva, el ruido se recalibra y se rehace lo que dependa de él.
- Pedido al lector: deriva de la meseta de la 3C, y sd de Seki en la meseta larga con pluma y sin deriva.

**10.18 H7: previsiones escritas antes de abrir R1 (investigador, `lecturas/h7-ruido-crece.md` §8) y decisión de orden.**
- Datos de sodio 🟢/🟡: corriente persistente en LN del lóbulo antenal (Sun 2012, sin curvas); fracción persistente 10–25 % en neuronas de mosca; curvas del modelo de Lin 2012 🟡 (ajuste). Sin γ de canal de sodio de mosca ni resonancia medida.
- H7c (red) no da el ×1,8 del cerebro aislado; H7d-1 (amplificación por sodio persistente) no cuadra; **H7d-2 (ruido de los propios canales de sodio en su ventana)** va en la buena dirección (1,16–1,72). Ojo: Seki está gastada para H7d (§10.17), así que esto es descripción, no comprobación.
- **Previsiones del cociente R1/D13, registradas AHORA:** red con acetilcolina 1,35–1,44 · GABA_A 0,79 (cloruro de pipeta) / 0,20 (natural) · potasio 0,70 · sodio (H7d-2) 0,12.
- **Decisión:** R1 sigue SELLADA. Abrirla ahora la convertiría en la herramienta para ELEGIR la fuente y nos quedaríamos sin comprobación del ruido. Se abre una sola vez, cuando haya un modelo de ruido candidato cerrado, y se compara con las previsiones de arriba.
- **Prioridad:** el ruido no bloquea la misión principal (los disparos). Orden: (1) cadena de calibración con OU provisional y línea base; (2) H1 (zona de disparo en el neurito) con la geometría medida; (3) después, el modelo de ruido (probable combinación red + sodio, ⚪).

**10.19 Prueba de la firma de H7d en la 3C (registrada antes de medir).**
- Previsión del investigador (§8.5): si el ruido de sodio pesa, la sd de la meseta BAJA a lo largo del escalón siguiendo la disponibilidad del sodio (τ ≈ 3,6 s); la red o el potasio no lo hacen. Es un rasgo de la 3C que no se ha usado nunca (D6 es la sd de la meseta entera).
- **Ventanas y método fijados AHORA:** lectura vectorial, pluma incluida (como D6), tramos 0,3–2,0 · 2,0–3,7 · 3,7–5,5 s, sin ±60 ms alrededor de cada disparo, sd de cada tramo alrededor de su propia media (sin quitar deriva), y el cociente último/primero.
- **Regla:** cociente ≤ 0,75 → firma presente (H7d-2 sigue viva); ≥ 0,95 → firma ausente (H7d-2 no domina el ruido de la meseta); entre medias, marginal. Con su error por número de muestras independientes (memoria ≈ 50–80 ms), que el lector da.
- Dato añadido (lector, `figuras/deriva_extra.json`): la meseta de la 3C no tiene deriva medible (−0,05 ± 0,15 mV/s); Seki en la meseta larga, con pluma y sin deriva: +30 pA sd 0,56 (≤ 0,6), +50 pA 1,09. H7b queda por debajo de la regla también en la meseta larga sin deriva.

**10.20 Resultado de la firma de H7d (lector, `figuras/tramos_3C.json`) y veredicto.**
- sd de la meseta por tramos 🟡: 1,82 ± 0,39 · 1,38 ± 0,38 · 1,85 ± 0,37 mV; **cociente último/primero 1,01 ± 0,30**.
- **Regla del §10.19: ≥ 0,95 → firma AUSENTE: el ruido de sodio (H7d-2) no domina el ruido de la meseta de la 3C.** Honestidad: la prueba es débil (error ±0,30; el 0,75 queda a ≈ 1 error), así que esto no demuestra que no haya sodio; dice que no hay prueba de que domine.
- **Lectura conjunta ⚪:** el ruido de la meseta de la Full in vivo es probablemente de la RED (H7c), que falta en el cerebro aislado de Seki; el crecimiento de Seki cerca de su umbral puede ser sodio, pero no es lo que pesa a −23,6 mV.
- **Decisión:** el candidato de ruido es **H7c: ruido sináptico de la red que entra por el árbol (§10.9)**, como conductancias (acetilcolina de ORN/PN y GABA de LN, proporciones de FlyWire, §10.9), no como corriente en el soma. Se programa DESPUÉS de la línea base y de H1; su comprobación es R1 (previsión de la red con acetilcolina: R1/D13 1,35–1,44, §10.18). Hasta entonces, OU provisional.

**10.21 Revisión 13 (aceptada; `informes/revision-13-r1-firma-h7c.md`).**
- **R1 no está gastada.** Pero H7c es una MEZCLA (acetilcolina + GABA) y su previsión de R1 no está registrada. **Antes de abrir R1** se registra la previsión numérica de H7c (pesos de FlyWire × frecuencias con dato, ECl decidido), en `banco/examen/reglas/`.
- **H7c tiene HOY el signo en contra:** con acetilcolina (0,38–0,52, el 52 % de las entradas) y GABA con cloruro de pipeta (1,28), cualquier mezcla queda por debajo de 1,28 y la real (D13, gastada para elegir pero sigue siendo dato) es 1,38. Solo llega con cloruro «natural» en las ramas ⚪ y GABA dominante. Si eso se fija mirando D13, es una CALIBRACIÓN declarada de un solo número y R1 queda como única comprobación.
- **El ×1,8 de Seki en cerebro aislado queda SIN EXPLICAR por H7c.** Consta como cabo suelto.
- **La firma de H7d es válida pero sin potencia (±0,30).** El orden regla → medida lo prueba el DIARIO, no los archivos. **Regla de trabajo nueva:** cada regla de decisión va en un archivo propio con hora en `banco/examen/reglas/` ANTES de pedir la medida.
- OU provisional en la cadena: aprobado. OK CONFIG pendiente de: fin de la igualdad del técnico (red) y D3 del banco con el caso principal (solo E, EK −97,9).

**10.22 Aviso de examen.** Hay datos en bruto de Salman en `~/proyectos/mosca-lecturas/full_membrana/descargas/salman2/osf/` (`all_cc_pre_drugs.pzf`, `cc_analysis.xlsx`). Salman 3A es el examen sellado X2: esos datos quedan SELLADOS igual que X2 (solo banco y director, y solo al correr el examen). Nadie que construya el modelo los abre.

**10.23 D3 con el motor d4cad0f5 (banco, `banco/registros/d3_sin_disparos.log`) y decisión sobre B 0,125.**
- Caso principal (B fuera, E 0,5535, EK −97,9) a 40/50/60 pA y C absoluta a 50: **D1 −45,30 y ΔV 21,75 exactos**; meseta −23,55 (real −23,57). Sello 1859/1499/1256 MΩ; R pasiva 749/600/501; **R de cuerda derivada 768/613/510 MΩ** (la «R total» que se informa).
- Caso secundario B 0,125: ΔV 21,88 (+0,13). Causa: B tarda ≈ 1,7 s y el cálculo usa el estado estacionario, mientras la diana es la media de 0,3–5,5 s.
- **Decisión:** el sello y la R pasiva se resuelven con la MISMA medida que la diana (media de la meseta de 0,3 a 5,5 s, simulando el escalón sin disparos), no con el estado estacionario. Es la regla de coherencia de siempre: se calcula como se mide. En el caso principal no cambia nada (ya es exacto); B 0,125 queda en espera hasta que el técnico lo haga. **La cadena de calibración arranca ya con el caso principal** en cuanto el revisor dé el OK CONFIG.

**10.24 H1 con la geometría medida (técnico, `informes/h1-geometria.md`): predicción escrita antes de correr.**
- Segmento (neurito ≈ 60 µm): C 2,44 pF (superficie × 1 µF/cm², la Cm del modelo) y g 19,6 nS (1/51 MΩ; margen g 12,2–31,3, C 1,76). τ de la unión 0,12 ms.
- **Predicción:** en lo lento la zona va PEGADA al soma (acoplamiento 0,998); solo se separa durante el disparo. Por tanto, **H1 con la geometría medida NO puede explicar disparos tardíos sin subidas del soma ni el máximo sin disparo de −17,6** (MISION §4, lectura 33): para eso haría falta una zona con voltaje propio en lo lento, y la anatomía no la da. Además, con el disparo dibujado el soma vería ≈ 40–45 mV (real 25–30, leída con pluma; posible recorte del dibujo).
- **Decisión:** H1 se mantiene como pieza de ANATOMÍA (dónde nace el disparo, cómo se ve en el soma) pero deja de ser la hipótesis principal para los tiempos de disparo. Las preguntas de los tiempos (1.er disparo a 0,17 s, pausa 1–2 s, máximo sin disparo −17,6) se atacan tras ver la línea base corregida: qué falla y cuánto, antes de proponer mecanismo.
- H7c: diseño en `informes/h7c-diseno.md`, sin programar (faltan frecuencias por clase, ECl de las ramas y la conductancia unitaria de GABA).

**10.25 Cadena de calibración (banco, motor d4cad0f5; `banco/registros/cal_*`).**
- **Ruido (OU provisional) con D6:** memoria 40 ms (antes 80), amplitud 4,43 / 5,54 / 6,69 pA a 40/50/60 pA. D13 (gastada, solo informa): 1,60 frente a 1,24.
- **Umbral con Seki** (misma célula, sin ruido): margen principal del umbral base **−43 … −41 mV** en las 6 cadenas (el −40 de antes queda en el borde o fuera). Sin la corrección de −13 mV, el margen subiría a −38 … −31: **la corrección ⚪ pesa 5–8 mV** y debe constar en todo informe. Granularidad ±1 mV (el umbral efectivo salta según el pulso).
- **A con D5:** D5 NO acota A entre 1 y 8 nS (el margen de ±0,5 mV y la dispersión lo absorben). **Decisión:** A sigue siendo ⚪ sin calibrar; la línea base usa 3,97 nS como referencia, pero **ninguna conclusión vale si no se sostiene con A 1 y A 8** (se añaden a la línea base en el umbral central −42). No se usa ninguna otra diana para fijar A.

---

## 11. Ronda 4: qué dice la línea base corregida y qué se ataca (director, 22/11/2026)

**11.1 Línea base corregida (banco, `informes/puntuacion.md` L1–L4; motor d4cad0f5; 28 corridas × 30 semillas):** 5–9 de 16 comprobaciones ✔ (7 en el centro del margen). Fallan SIEMPRE, en todo el margen de umbral (−43…−40), C (uso/absoluta), escalón (40/50/60) y A (1–8 nS): D7 primer disparo (0,00 s frente a 0,17), D10 (11–58 frente a 8), pausa 1–2 s (3–14 frente a 0), D11 (−21…−26 frente a −17,6), D16 (mayor intervalo 0,5–1,0 s frente a 1,76). Ya no es calibración fina: falta un mecanismo.

**11.2 Lectura del director (⚪, para orientar, no para ajustar).**
- La real pasa por −27 mV a los 50 ms y −25,5 a los 100 ms SIN disparar (D4, D7), y llega a −17,6 a 1,43 s sin disparar (D11). Por tanto, en el protocolo de la 3C su umbral efectivo al empezar está **por encima de ≈ −26 mV**, unos 19 mV por encima del voltaje de partida (−45,3). El modelo, con el umbral de Seki (−43…−41 de base), cruza a los ≈ 10 ms.
- Dos diferencias de protocolo que pueden explicarlo con datos, no con ajustes: (a) **la célula de la 3C lleva mucho tiempo sostenida en −45 por la fuga del sello**, mientras la de Seki partía de ≈ −63: la disponibilidad del sodio (inactivación rápida F y lenta C) a −45 decide el umbral al empezar; (b) **la corrección de −13 mV aplicada a Seki es una deducción ⚪** (sus soluciones de baño no son las de Barth-Maron): se puede CALCULAR con sus soluciones.
- [CORREGIDO en §11.5: error de copia] ~~El propio Seki da un dato de patrón que no se ha usado: a +50 pA su célula queda en ≈ −30 mV corregidos con UN solo disparo (a 1,20 s), no al empezar.~~

**11.3 Hipótesis de la ronda 4 (escritas antes de probar):**
- **H8 ⚪ — Disponibilidad del sodio en el voltaje sostenido por el sello.** Predice [previsión numérica RETIRADA en §11.5: salía de las dianas]: con las curvas de inactivación del sodio MEDIDAS (no las de uso), la célula sostenida en −45 arranca con el umbral más alto que desde −63, el primer disparo se retrasa y el soma puede quedarse cerca de −25 sin disparar. La tumbaría: que con cualquier curva medida el umbral a −45 suba < 5 mV. Datos que hacen falta: curvas de inactivación rápida y lenta del sodio en neuronas de Drosophila (O'Dowd y Aldrich 1988, Lin 2012, Sun 2012 en LN, cucaracha DUM como préstamo declarado).
- **H9 ⚪ — Potencial de unión de Seki calculado.** Predice un valor distinto de −13 mV con sus soluciones; el margen de umbral se rehace con él. La tumbaría: que el cálculo dé −13 ± 2.

**11.4 Encargos (ninguno ajusta nada con D7–D16):**
- **Investigador:** H9 (potencial de unión de Seki y de Barth-Maron con sus soluciones exactas, ecuación de Henderson con movilidades publicadas); H8 (curvas de inactivación del sodio medidas en neuronas de mosca e insecto, con condiciones); Barth-Maron Fig. S6E–F («highly transient»): qué mide exactamente.
- **Banco (DIAGNÓSTICOS, no puntúan, reglas en `banco/examen/reglas/` antes):** (1) trayectoria del umbral efectivo del modelo (base + F + C) frente al voltaje en el protocolo de la 3C, y cuánto falta para no disparar hasta 0,17 s; (2) el modelo calibrado en el protocolo de Seki: disparos por pulso y sus instantes frente a los trazos de Seki (+30: 0; +50: 1 a 1,20 s; +70: todo el escalón). Si el modelo dispara al empezar también en Seki, el fallo está en el generador de disparos y no en el sello.
- **Técnico:** subir `motor/ronda3b/` (sha b3836a72) en cuanto el revisor dé su OK MONTAJE; exponer en el motor el umbral efectivo instantáneo (base + F + C) para grabarlo; revisar con el investigador cómo están F y C en el voltaje de partida (¿equilibradas a −45 o normalizadas a −63? PLAN §2 H2.5).
- **Revisor:** OK MONTAJE de la ronda 3b; revisar la línea base (L1–L4) y este §11.

**11.5 Revisión 14 (aceptada; `informes/revision-14-ronda3b-lineabase-plan11.md`).**
- **Motor b3836a72 con OK MONTAJE.** No se rehacen las calibraciones (0,0005 mV en ΔV, 100 veces menos que el error de lectura): se declara en cada registro. B 0,125 sí cambia: se repite su D3. La línea «fin» de la igualdad debe volver a imprimir el sha.
- **Línea base VÁLIDA.** Correcciones de texto en `puntuacion.md`: la sd con disparos es información, no comprobación; 5–9/16 frente a 8/18 no se comparan (montajes y lecturas distintos); B 0,125 no está. Las corridas de calibración imprimen solo su diana.
- **Mi ERROR DE COPIA en §11.2: Seki SÍ dispara al empezar** (`figuras/seki2D_ruido.json`): +30 pA, 2 disparos (0,064 y 0,154 s); +50 pA, ráfaga de 10 en 0,03–0,32 s y uno más a 1,20 s; +70 pA, 92. Su célula parte de ≈ −63. Que la Full sostenida en −45 NO dispare al empezar y la de Seki desde −63 SÍ va a favor de H8, pero solo como observación.
- **Regla del diagnóstico (2) corregida ANTES de correrlo** (archivo en `banco/examen/reglas/`): se compara el PATRÓN del modelo en el protocolo de Seki con el de Seki (ráfaga al empezar y luego silencio a +50; 2 disparos a +30). Si el modelo dispara sostenido en vez de ráfaga y silencio → el fallo está en el generador de disparos (F/C). Si reproduce ráfaga y silencio → la diferencia con la 3C está en el estado de partida (H8).
- **Diagnóstico (1): solo DESCRIBIR la trayectoria del umbral.** No se calcula «cuánto falta para no disparar hasta 0,17 s»: es un número sacado de D7 y la gastaría.
- **H8:** su previsión sale de las curvas medidas, no de las dianas (retirado el «15–20 mV»). El modelo ya sostiene 8 s a −45 (≈ 2,2 τ de C); el tiempo de sostenimiento real es ⚪: se da también el equilibrio completo. Se informan TODAS las curvas medidas; si cambian F o C, se rehace Seki y toda la cadena.
- **H9, escrito antes:** si cambia la corrección de SEKI → se rehace solo el margen del umbral y lo que depende de él. Si cambiara también la de BARTH-MARON (hoy −13 🟢, escrita por los autores) → se mueven todas las dianas de voltaje (D1, D3, D11, D15), el sello, la R pasiva, el umbral y la cadena entera. La corrección de Barth-Maron solo se cambia si el cálculo la contradice por más de 3 mV y con la revisión del revisor.
- **Barth-Maron S6E–F es el examen X3:** sus números van SELLADOS a `banco/examen/`.

**11.6 H9 TUMBADA (investigador, `lecturas/ljp-seki.md`).** El −13 de Barth-Maron está MEDIDO 🟢 (Gouwens y Wilson 2009, método de Neher, misma pipeta). Henderson sobreestima ≈ 4 mV, pero la DIFERENCIA entre preparaciones es robusta: Seki − Barth-Maron = +0,76…+0,80 mV (solo cambian los baños). **Decisión:** la corrección de Seki pasa de −13 ⚪ a **−13,8 mV** (13 medido + 0,8 calculado; ahora 🟢 + cálculo). Umbral de Seki corregido −36,0 (−40,0 a −32,1); partida ≈ −63,8. Por la regla del §11.5 se rehace solo el margen del umbral base (el banco, rápido). Mueve 0,8 mV: no explica D7. La corrección de Barth-Maron no cambia.

**11.7 H8 con curvas medidas (investigador, `lecturas/sodio-disponibilidad.md`) y regla (`banco/examen/reglas/20261122-005344-director-H8-variantes.md`).**
- No hay curvas de inactivación del sodio medidas en neuronas de mosca ni en LN; todas son de ovocito (Wang 2013, Olson 2008, Lin 2009) más el modelo de Lin 2012. Según la variante, la subida del umbral a −45,3 frente a −63,8 va de 3,5 a 26 mV. El modelo actual equivale a DmNav9-1 (≈ 5 mV). **H8 sigue viva, no probada.**
- Como la variante de la Full es desconocida, se declara ANTES: **D7 pasa a CALIBRACIÓN** para elegir, dentro de un conjunto CERRADO de curvas medidas, las variantes admisibles; D8–D17 siguen de comprobación. Cada variante con su propio umbral de Seki. Si pasan varias, se informan todas. Si no pasa ninguna, H8 cae.
- El aviso del investigador sobre H9 (Henderson da 17,2 para Barth-Maron) no cambia nada: la decisión se apoya en el −13 medido y solo usa la diferencia de baños, que es robusta.

**11.8 X3 (Barth-Maron S6E–F) deja de ser examen ciego.** Sus cifras estaban en abierto desde el principio (MISION §4, «pico con olor de 84–100 Hz», y `~/proyectos/mosca-lecturas/hz_ln/INFORME.md`). Además es una respuesta de la RED al olor, no de la Full aislada. **Decisión:** X3 pasa a ser una comprobación NO ciega para la fase de red (cuando se pase la Full a la red), y se dirá así en todo informe. El examen sellado de la Full aislada queda en X2 (Salman 3A) y X5 (S2A); falta un tercero ciego (lo busca el investigador cuando toque). Protocolo de S6E–F en `lecturas/s6ef-protocolo.md`. No se toca MISION.md (es el encargo de Alberto).

**11.9 Revisión 15: OK a la calibración de H8 con D7, con condiciones** (`informes/revision-15-h8-d7-calibracion.md`). Regla final: `banco/examen/reglas/20261122-005456-director-H8-variantes-v2.md` (malla entera; todas las admisibles; k 4 y 7,5 sin elegir; 8 s de sostenimiento; admisibilidad a 50 pA comprobada a 40/60; D7 gastada para siempre; después de D7 no se toca nada). §11.6 aprobado.

**11.10 Diagnósticos de la ronda 4 (banco, `informes/banco-ronda4-diagnosticos.md`; motor b3836a72).**
- B 0,125 con D3 exacto (ya puede usarse como caso secundario). Seki con −13,8: margen del umbral base ≈ −44…−41 según C y escalón.
- **D-1 (descriptivo):** el sostenimiento en −45,3 sube el umbral solo ≈ 4 mV (F 1,7 + C 2,2–2,7); al empezar el escalón, la zona cruza el umbral en pocos ms, antes de que F (7 ms) lo suba; en la meseta el umbral (≈ −24,3) queda a la altura del voltaje (−23,6): disparo sostenido por ruido.
- **D-2 (patrón en Seki), por la regla del §11.5: «sostenido» → FALLO DEL GENERADOR (F/C).** Seki: ráfaga de ≈ 10 al empezar y luego casi silencio a +50 pA; 2 tempranos a +30. Modelo: 0 a +30; a +50 sin ráfaga inicial, 5–18 disparos repartidos (1–7 en 1,5–3 s). Además el modelo sube 3,5–6 mV menos que la célula de Seki con la misma corriente (es otra célula, R 0,74 GΩ, y aquí usamos la de la Full: esperado, se anota).
- Transparencia del banco: un número prohibido («cuánto falta», §11.5) llegó a imprimirse en una prueba de 1 semilla antes de la corrección; borrado, archivado y declarado en `banco/examen/reglas/20261122-005046-*`. No se usa.
- **Lectura del director (⚪, no decide nada todavía):** tanto la Full (8 disparos, pausas) como la célula de Seki (ráfaga y silencio) hacen «disparos al principio y luego se callan»; el modelo, en los dos protocolos, se queda en el filo del umbral y dispara sin parar. Falta algo que se acumule CON los disparos y los apague (adaptación dependiente del uso: inactivación lenta del sodio que entra con cada disparo, o potasio activado por calcio). Se decide tras H8.

**11.11 Curvas del sodio medidas en neuronas (Alberto consiguió O'Dowd y Aldrich 1988 y Lapied 2001; investigador, `lecturas/sodio-neuronas.md`).** O'Dowd (neurona de Drosophila): rápida −40 / 6,0 🟢, dentro del conjunto (≈ V9). Lapied (DUM de cucaracha, otra especie): lenta −70 / 10,5 🟢 y rápida −41 / 9,7, FUERA del conjunto (la lenta duplica la subida del umbral a −45 frente a la de Wang). **Decisión:** se amplía la regla con V10–V13 (`banco/examen/reglas/20261122-011211-director-H8-variantes-v3.md`), escrita antes de ver resultados de la fase 2, porque son datos nuevos y de neurona. Ninguno mide inactivación dependiente del uso.

**11.12 Revisión 16 (aceptada entera): regla H8 v3b CONGELADA** (`banco/examen/reglas/20261122-011744-director-H8-variantes-v3b-CONGELADA.md`). Se añade k_a 4,3 a V10/V11; la entrada lenta de DUM de 3,58 s es el supuesto más favorable y se comprueba con 10 y 30 s. **Consta:** cuando escribí la v3 ya había 160 registros de V1–V8 con D7 0,00–0,02 s; no los había visto, pero la ampliación llegó después del fracaso. Conclusión que se dirá así: **H8 con curvas de ovocito TUMBADA; H8 con curvas de neurona evaluada después, con menos valor como apoyo si pasa.** No habrá más variantes. Lección para mí: antes de ampliar un conjunto declarado, mirar si ya hay resultados escritos, aunque no los haya leído.

**11.13 Resultado de H8, fase de admisibilidad con D7 (banco, `banco/registros/h8/tabla_admisibles.md`; motor b3836a72).** 21 combinaciones de curva (13 de ovocito, 8 de neurona), 92 umbrales × 3 A = 276 corridas.
- **H8-ovocito TUMBADA:** V1–V9 dan D7 0,002–0,04 s en todo su margen. Tampoco pasan V10 (rápida de O'Dowd + lenta de Wang) ni V12 (todo DUM).
- **12 admisibles de 276, todas con la lenta de DUM de cucaracha (préstamo de otra especie ⚪)**, cada una en UN solo umbral (el más alto de su margen de Seki) y con las tres A: V11 (k_a 4,3/5,5/8,9) y V13.
- **Valor del aprobado, dicho tal cual:** pasan por ANCHURA, no por centrar (mediana 0,07–0,09 s, p5 0,003–0,006, la real 0,169 cerca del p95); solo en el borde del margen; con una curva prestada de otra especie; y evaluadas después del fracaso de las de ovocito (§11.12). Es un apoyo DÉBIL.
- Siguen, sin tocar nada: comprobación a 40/60 pA, entrada lenta 10/30 s (información) y puntuación con la tabla entera (D8–D17, comprobación limpia) de las admisibles.
- Comprobaciones (banco): A no cambia D7; 3 de las 4 combinaciones pasan a 40 y 60 pA (V11 k_a 8,9 solo a 40–50). **Con la entrada lenta de DUM a 10 o 30 s NINGUNA pasa** → las 12 son «admisibles solo con la entrada rápida supuesta (3,58 s, medida a −10 mV en ovocito)». H8 depende entera de un supuesto sin medir: la velocidad de inactivación lenta a −45 mV.

**11.14 Cierre de H8 (banco, `banco/registros/h8/tabla_puntuacion_admisibles.md`).** Las admisibles, puntuadas con la tabla entera y sin elegir (33 corridas): 7–11 de 15 comprobaciones. Mejoran el número de disparos (D10 cumple en 14 de 33) y los intervalos (D16 en 21 de 33). Siguen fallando los disparos tardíos (D9: 0–2 tras 2 s frente a 4), el máximo sin disparar (D11: −19/−20 frente a −17,6) y la pausa de 1–2 s (casi siempre «marginal por escala»).
- **Veredicto:** H8 (sodio inactivado por el sostenimiento) puede retrasar el primer disparo y quitar disparos, pero SOLO con la lenta de cucaracha, en el borde del margen y con la entrada rápida supuesta. NO explica los disparos tardíos aislados, ni el soma alto sin disparar. Se deja como opción ⚪ posible, no como pieza adoptada.

---

## 12. Ronda 5: los disparos tardíos y la red (director, 22/11/2026)

**12.1 Qué queda sin explicar.** La real, tras la ráfaga del principio, se calla y luego da disparos SUELTOS a 2,08 · 2,88 · 4,22 · 5,98 s, mientras el soma llega a −17,6 sin disparar. El modelo (cualquier variante) o dispara de forma repartida o se apaga. La célula de Seki (cerebro AISLADO) hace ráfaga y casi silencio; la Full (IN VIVO, con la red y las antenas) da además esos disparos sueltos.

**12.2 Hipótesis H10 ⚪ (escrita antes de probar): los disparos tardíos los provoca la entrada sináptica espontánea de la red, como sucesos discretos que llegan por el árbol (§10.9), no un ruido continuo.** Sucesos rápidos y grandes pueden hacer disparar a una célula con el sodio parcialmente inactivado (cruzan el umbral antes de que F lo suba), mientras subidas lentas del soma (−17,6) no lo hacen. Une H7c (el ruido de la meseta es de la red) con los disparos tardíos.
- Predice: en el cerebro aislado (Seki) no hay disparos sueltos tardíos y sí ráfaga y silencio; in vivo sí. Sin la red, el modelo debería hacer como Seki.
- Datos necesarios (investigador): frecuencia espontánea de las ORN y de las LN/PN que entran en la Full in vivo; conductancia unitaria de cada sinapsis (ORN→LN, PN→LN, LN→LN GABA); número de sinapsis por clase (FlyWire, ya lo tenemos: §10.9).
- La tumbaría: que con las frecuencias y tamaños medidos los sucesos sean demasiado pequeños para disparar, o que su ruido no dé la sd de la meseta (D6, calibración del ruido) sin cuadrar a la vez los disparos.

**12.3 Primero, una comprobación limpia del generador (regla `banco/examen/reglas/20261122-014048-director-D2-admisibles.md`):** el patrón de Seki (ráfaga y silencio a +50 pA) con las 4 admisibles de H8. Si lo reproducen, el generador intrínseco vale y lo que falta in vivo es la red (apoya H10). Si no, falta algo intrínseco además.

**12.4 Encargos:** banco, la comprobación 12.3; investigador, los datos de H10 y la previsión numérica de H7c para R1 (pendiente del §10.21); técnico, cuando lleguen los datos, programar H10 como opción apagada (base: `informes/h7c-diseno.md`); revisor, revisar §11.13–§12.

**12.5 Revisión 17 (aceptada entera).** Veredicto de H8 bien dicho. Consta: los primeros D7 de V10 son de las 01:16:51, 53 s antes de la v3b (01:17:44); sin sesgo (el k_a 4,3 va contra H8 y lo pidió el revisor sin ver nada). **D7 queda gastada para todo**, también para H10. Regla del patrón de Seki pasa a v2 (`banco/examen/reglas/20261122-014301-director-D2-admisibles-v2.md`): decide la corriente de IGUAL VOLTAJE, sin ruido, A 3,97, con V1 como referencia, interpretación escrita en los dos sentidos.
- **H10, condiciones:** se prueba sobre V1 Y sobre las admisibles (si no, H8 entraría adoptada por la puerta de atrás); antes de programarla se dice si D6 fija algún número sin dato (entonces es calibración) o si todo tiene dato (entonces D6 es comprobación); debe resolver con datos el problema de signo de H7c (la acetilcolina haría encoger el ruido al despolarizar; la real crece ×1,38); el tamaño de los sucesos sale de conductancia unitaria × número de sinapsis, nunca de que crucen el umbral. Comprobaciones limpias de H10: D9, D11, la pausa, D16 y R1.
- El banco corrió el patrón de Seki con la regla v1 (corriente nominal) antes de recibir la v2: ninguna admisible hace ráfaga y silencio a +50 pA nominal. **No decide**: decide la v2 (igual voltaje, sin ruido, A 3,97, con V1), que se corre ahora. El resultado de la v1 se informa al lado.

**12.6 Patrón de Seki con la regla v2 (banco, `informes/banco-ronda4-diagnosticos.md` §6; motor b3836a72).** A igual voltaje (55,48 pA → −30,7 mV), sin ruido, A 3,97: NINGUNA variante reproduce la ráfaga y el silencio de Seki (1–3 disparos en 0–0,35 s; Seki ≈ 10). V1 (sin H8) sale «sostenido y sin ráfaga». Con A 1 aparece algo de ráfaga, pero siempre sigue disparando. Con ruido, todas sostenidas.
- **Veredicto (regla escrita antes):** cae lo que quedaba de H8 como explicación, y **al generador de disparos le falta algo PROPIO de la célula**: en un cerebro aislado, a ≈ 5 mV por encima de su umbral efectivo, la célula real dispara una ráfaga rápida (≈ 10 en 0,35 s) y luego se calla. El modelo no hace ni lo uno ni lo otro: le falta excitabilidad al principio y adaptación fuerte y rápida (τ del orden de 0,1–0,3 s) después. Esto vale también para la 3C (ráfaga de 4 en el primer segundo y silencio).
- **El patrón de Seki queda GASTADO** como comprobación (ya se vio y falló). Usarlo ahora para fijar algo sería calibrar tras un fracaso: solo con regla escrita antes y una única cantidad con dato.
- **H10 (la red) sigue en pie para los disparos tardíos**, pero ya no basta: primero hace falta el mecanismo intrínsico de ráfaga y silencio. **Prioridad nueva: H11 ⚪, adaptación intrínseca medida en LN del lóbulo antenal** (potasio activado por calcio, potasio de tipo A, inactivación lenta del sodio dependiente del voltaje con su velocidad a voltajes despolarizados, bomba), con datos de LN de Drosophila o de cucaracha (laboratorio de Kloppenburg y otros). Encargo al investigador.

**12.7 CORRECCIÓN del §12.6 (revisión 18, aceptada; error mío de lectura).** Lo que dicen los números (banco §6): a 55,48 pA, sin ruido, A 3,97, las CUATRO admisibles de H8 SÍ se callan después (0–2 disparos en 0,35–3 s); V1 no (8). Lo que no hace NINGUNA, tampoco V1, es la ráfaga inicial (1–3 frente a ≈ 10).
- **Redacción correcta:** «Ninguna variante reproduce el patrón: falta un mecanismo INTRÍNSECO que dé la ráfaga inicial. Las admisibles de H8 dan el silencio posterior y V1 no: H8 sigue como opción ⚪, no adoptada (cucaracha, entrada rápida supuesta, borde del margen). Con ruido, todas sostenidas (información; en la 3C con ruido el silencio no se mantiene).» Se retira «cae H8» y «le falta adaptación fuerte después».
- **H11 reorientada:** lo que falta es la EXCITABILIDAD inicial (ráfaga de ≈ 10 en 0,35 s). La «τ 0,1–0,3 s» del §12.6 salió de mirar Seki y la 3C: NO puede ser su valor; velocidad y tamaño solo de medidas en LN, escritos antes. Comprobaciones limpias de H11: D8, D9, D10, D11, D16 y la pausa (D7 y Seki gastadas).
- **Escrito antes:** si entra H11, se rehace la cadena entera: Seki (umbral) → A → admisibilidad de H8 con la regla v3b congelada (D7 vuelve a usarse como la MISMA calibración, no como comprobación) → puntuación.
- Lección para mí (segunda vez, tras §11.5): antes de escribir un veredicto, leer la tabla del banco fila a fila, no el resumen.

**12.8 H11 (investigador, `lecturas/h11-adaptacion-ln.md`).** En LN de Drosophila no hay ninguna corriente medida con cinética. Hay: sodio persistente (Sun 2012, sin curvas), rebote en todas las LN (Nagel y Wilson 2016, sin medir la corriente), calcio de tipo T medido en PN del lóbulo (Iniguez 2013, solo resumen). En cucaracha (Kloppenburg): BK sin SK, que no cambia la adaptación; ICa no de tipo T. **Lo que tiene base para la ráfaga inicial es una corriente de entrada que se desinactiva a voltajes bajos (calcio T / persistente), pero sin cinética ni densidad en LN.** Duda a Alberto para dos PDF (Iniguez 2013, Husch 2009). Sin datos, H11 queda escrita y sin programar. Si tampoco H10 da, se escribirá el informe de atasco que pide MISION §9, con lo que habría que medir.

**12.9 H10 con datos (investigador, `lecturas/h10-red-espontanea.md`) y decisión: se programa.** 1 914 neuronas de entrada por clase con sus sinapsis (FlyWire); tasas espontáneas medidas (ORN ≈ 8 Hz, PN 1–5, LN 4,6); cinética de los sucesos. Por ruido dominan las LN (cada disparo mueve todas sus sinapsis a la vez). El signo (ruido que crece ×1,38) solo sale con cloruro natural en las ramas (−74 ⚪, medido en MN5) y g_GABA ≈ 2× g_ACh; con el cloruro de pipeta el máximo es 1,26: se prueban los dos, sin elegir. Una sola cantidad sin dato (escala de la conductancia por sinapsis) se calibra con D6. Previsión de R1 registrada antes (`banco/examen/reglas/20261122-015203-*`). Regla de evaluación: `banco/examen/reglas/20261122-015323-director-H10-evaluacion.md`. Encargo: técnico programa H10 (base `informes/h7c-diseno.md`) sobre la copia f02575ee; banco evalúa.

**12.10 H11 con los PDF de Alberto (investigador, `lecturas/h11-adaptacion-ln.md` §5).** Iniguez 2013 (calcio T en PN de Drosophila): ≈ 6,5–7 pA/pF, empieza entre −50 y −40 mV, sin curva de inactivación ni velocidades; y lo decisivo 🟢: **quitarlo hace que la PN dispare MÁS** (ráfagas más largas). En la mosca el calcio T es un FRENO, no un motor de ráfaga. Husch 2009 (LN de cucaracha sin sodio): otras células. **Decisión: el calcio T NO se propone como origen de la ráfaga inicial**; quedarían 4 cantidades libres y el único dato de mosca va en contra. La ráfaga inicial de Seki queda SIN mecanismo con datos: se dirá así en el informe de la ronda, con lo que haría falta medir (corrientes de entrada de las LN en fijación de voltaje, con su cinética). H10 sigue (la programa el técnico).

**12.11 H10 programada (técnico, `motor/ronda5/`, sha 2a173a72; `informes/h10-motor.md`) y dos decisiones.**
- **media = 'dentro'**: la conductancia media de la red ya está dentro del reposo y de la R medidos IN VIVO (D1 y ΔV con los que se resolvieron el sello y la R pasiva); añadirla otra vez la contaría dos veces. Solo entra la fluctuación.
- **Caída de la acetilcolina τ = 3,43 ms**: Kazama y Wilson 2008 dan la «media caída» (tiempo hasta la mitad) de 2,38 ms 🟢; la constante de una exponencial es 2,38/ln 2. Mi encargo («2,38») estaba mal leído. Subidas con dato: ACh 1,10 ms 🟢, GABA 0,80 ms (préstamo de cultivo ⚪).
- Lista de las 1 914 neuronas de entrada: `descargas/h10/entradas_7178.csv` (totales iguales a los del investigador).
- Pendiente: OK MONTAJE del revisor para 2a173a72 y subida; luego el banco calibra la escala con D6 y evalúa según `banco/examen/reglas/20261122-015323-*`.

**12.12 Revisión 19 (aceptada).** OK MONTAJE para f02575ee y 2a173a72: se sube 2a173a72 sin calibración en marcha; lo calibrado con b3836a72 sigue valiendo (H10 apagada es idéntica bit a bit). Media 'dentro' aprobada con una condición física que puede tumbarla: la conductancia media de la red calibrada debe caber en la de toda la célula (≈ 1,6 nS). Regla de H10 v2: `banco/examen/reglas/20261122-020629-director-H10-evaluacion-v2.md`. Antes de escribir «la ráfaga inicial queda sin mecanismo», diagnóstico que apaga una a una las piezas del generador: `banco/examen/reglas/20261122-020629-director-diag-generador.md`.

**12.13 Resultado de H10 y del diagnóstico del generador (banco, `informes/banco-ronda5-H10-generador.md`; motor 2a173a72).**
- **H10 cae entera por la condición física:** para dar el ruido de la meseta (D6), la red necesita una conductancia media de 5,5–12,8 nS, de 2,8 a 9,7 veces la de toda la célula (1,3–2,0 nS). 0 de 36 combinaciones. El ruido de la meseta NO puede venir de esta red con estas tasas y sinapsis medidas como sucesos pequeños e independientes. El ruido sigue con el OU provisional; R1 sigue cerrada.
- **Diagnóstico (no decide):** apagando piezas una a una en el protocolo de Seki, **A (potasio activado por calcio) es la que frena la ráfaga inicial** (sin A aparecen 25–70 disparos al principio); **F y C dan el silencio posterior**; el bajón y el refractario casi no cuentan.
- **Decisión:** A está sin calibrar (§10.25). Se calibra con un dato propio y distinto de lo gastado: las frecuencias MEDIAS de NP2426_class1 de Seki Fig. 2 (panel 4), regla escrita antes: `banco/examen/reglas/20261122-021236-director-A-con-Seki-fig2.md`. Lector: releer esa figura del PDF vectorial. Revisor: visto antes de correr.

**12.14 Revisión 20: OK REVISOR A-SEKI-CAL con condiciones** (regla v2: `banco/examen/reglas/20261122-021401-director-A-con-Seki-fig2-v2.md`): corriente de igual ΔV con la Rin medida de Seki (decide), sin ruido, malla de A con ampliación escrita, comprobación tardía definida, el lector deja las cifras con hora antes de calibrar. **Supuesto más cargado del modelo: NP2426_class1 ≈ Full** (umbral y A dependen de él).

**12.15 Seki Fig. 2 panel 4 leída (lector, `figuras/seki2_panel4.json`, 02:14):** el eje es el POTENCIAL de membrana, no la corriente. Regla v3 (`banco/examen/reglas/20261122-021542-director-A-con-Seki-fig2-v3.md`): se compara a igual potencial medio del trazo (la definición de Seki, la misma del umbral).

**12.16 Regla v4 de A (`banco/examen/reglas/20261122-021624-director-A-con-Seki-fig2-v4.md`):** el eje de Seki se toma como potencial de BASE sin disparos (rejilla exacta de 5 mV y «step changes of baseline membrane potential»); frecuencia inicial en los 200 ms tras el primer disparo. Escrita antes de calibrar.

**12.17 Revisión 21 (aceptada): regla v5 de A** (`banco/examen/reglas/20261122-021717-director-A-con-Seki-fig2-v5.md`): ventana desde el primer disparo; calibrar con las DOS lecturas del eje (base sin disparos y media del trazo); si los márgenes no se solapan, «A depende de cómo se lea el eje». Declaraciones de independencia anotadas.

**12.18 Calibración de A con Seki Fig. 2 (banco, `informes/banco-ronda6-A-Seki.md`): A NO queda cerrada; cadena parada (regla v5).** En 2 de 5 variantes los márgenes de las dos lecturas del eje no se solapan; en las otras 3 la unión cubre casi toda la malla.
- **Hallazgo que no depende de A:** con la lectura «base sin disparos», el modelo NO dispara en −35, −30 ni −25 mV (sin corregir), con ninguna variante ni A; la real da 1 · 4,9 · 10,5 Hz. **El modelo empieza a disparar ≈ 10–15 mV de base más arriba que la media de NP2426_class1.**
- **Contradicción interna de Seki con nuestras lecturas:** el umbral de la Tabla 1 (−22,2 sin corregir, «mean potential of the trace», n = 4), con el que calibramos el umbral base, está ≈ 13 mV por encima de donde la Fig. 2 (n = 6) empieza a dar disparos (−35). Con una sola lectura de «potencial» no pueden ser ciertas las dos a la vez para el modelo. O el eje de la Fig. 2 es otra cosa, o la Tabla y la Figura usan definiciones o células distintas. **Hasta resolverlo, el umbral calibrado con la Tabla 1 queda en duda.**
- Encargo: investigador relee Seki 2010 (métodos, pie de la Fig. 2, texto de resultados) buscando qué es exactamente el eje x de la Fig. 2 y si hay corrección o filtrado distintos entre Tabla y Figura. Revisor: visto de este §.

**12.19 Seki aclarado (investigador, `lecturas/seki-tabla-vs-fig2.md`):** la curva D4 es la MEDIA INTERPOLADA de 6 células con umbrales dispersos (DE 7,9): empieza a subir donde empieza la más excitable. No hay contradicción probada con la Tabla; la comparación de una sola célula (§12.18) no era la réplica del protocolo. **Decisión:** se replica la operación de Seki con una POBLACIÓN de células del modelo con umbrales sacados de la dispersión medida (`banco/examen/reglas/20261122-022434-director-A-con-Seki-fig2-v6-poblacion.md`). El umbral base calibrado con la Tabla 1 se mantiene.

**12.20 Revisión 22 (aceptada): retiro la «contradicción» del §12.18** (era comparar la media de umbrales con el arranque de una curva media). Regla v6b (`banco/examen/reglas/20261122-022452-director-A-con-Seki-fig2-v6b.md`): población de 6 células en cuantiles fijos; solo la lectura de base; no se corre sin el visto del revisor.

**12.21 Revisión 23 (aceptada): regla final v6c** (`banco/examen/reglas/20261122-022550-director-A-con-Seki-fig2-v6c-FINAL.md`): umbrales en cuantiles fijos con DE 5/12 como información, escalones de 5–10 mV por célula, sin extrapolar, chi² sobre −35…−15 con ≥ 4 de 5 y siempre −20 y −15.

**12.22 Regla DEFINITIVA de A (v6d, `banco/examen/reglas/20261122-022632-director-A-con-Seki-fig2-v6d-DEFINITIVA.md`)**, con OK REVISOR A-POBLACION (revisión 23 §5): χ² sobre −35…−15 con margen χ²_mín + 4; escalones de 7,5 mV con 5/10 y DE 5/12 como información. Sustituye a la v6c.

**12.23 A CALIBRADA: 2 nS (banco, regla v6d; motor 2a173a72).** En las 5 variantes el mínimo de χ² está en A 2 nS (χ² 3,9–4,7; A 1 da 34–58 y A 3 da 13–16): margen {2} (con la malla, entre ≈ 1,5 y 2,5; no se afina porque la regla no lo preveía). Curva inicial con A 2: 0 · 0 · 0 · 0 · 2,8 · 8,2 · 16 · 28 Hz frente a la real 0 · 0 · 0 · 1,05 · 4,85 · 10,5 · 20,0 · 31,9.
- **Comprobación tardía FALLA** en todas (χ²/3 = 64–90): pasados 2 s, a −25 mV el modelo da 1,7–1,9 Hz donde la real da 0,14 ± 0,06; a −20/−15 se acerca (3,3–4,2 y 6,1–8,1 frente a 2,5 y 7,5). Al modelo le falta adaptación lenta justo cerca del umbral. No se toca A.
- **Cadena (escrita antes, §12.7):** el umbral con A 2 sale de las tablas (V11 k_a 4,3 y V13 pierden su umbral admisible). **Decisión:** se rehace la admisibilidad de H8 con A 2 para las 21 combinaciones de la regla v3b congelada (no solo las 5): la regla es la misma y A ha cambiado para todas. Después, la 3C con D8–D16.

**12.24 Revisión 24 (aceptada).** A = 2 nS es **PROVISIONAL** hasta tener la información obligatoria de la v6d (saltos de 5/10 mV y DE 5/12; aún vacía): si algún margen no contiene 2 → «A depende de …». La cadena corre, pero no se concluye nada hasta tenerlo.
- **Hallazgo escrito:** el χ² TARDÍO de Seki es mínimo con A 6–20, mientras el inicial pide A 2. **Una sola A con la cinética del motor no puede dar las dos frecuencias de Seki: la adaptación real tiene al menos dos escalas de tiempo** (una rápida y una lenta). La tardía queda GASTADA; nadie recalibra A con ella. Es la pista para la siguiente hipótesis (adaptación lenta con datos).
- Condiciones de la cadena: se informan las 21 combinaciones (si ahora pasan curvas de ovocito, se dice y se revisa «H8-ovocito tumbada» con la misma regla); la tabla base→efectivo con A 2 debe ser la misma en la población y en H8; la 3C con D8–D16 sobre las admisibles y V1, a 40/50/60 pA, con el aviso 3/6 s; D7 sigue siendo calibración; el banco confirma que el ruido OU no cambia con A.

**12.25 Adaptación lenta: datos (investigador, `lecturas/adaptacion-lenta.md`).** El único mecanismo lento MEDIDO en neuronas de mosca es la **bomba de sodio-potasio** (Pulver y Griffith 2010, motoneuronas de larva 🟢): hiperpolarización proporcional al NÚMERO de disparos (≈ 0,07–0,08 mV por disparo al principio; −15 mV a 300 disparos) que tarda 15–20 s en volver. La pieza D del motor (gamma 0,07, techo 23, 7 s) tiene respaldo en gamma y techo 🟡; los 7 s son ⚪. Falta: medida en LN, la escala a la Full (otra célula y otra R) y cuánto sodio mete un disparo de la Full. dSK, KNa e inactivación lenta del sodio a −30/−20: sin cinética medida.
- **Candidata H12 ⚪ (se decidirá tras ver la cadena con A 2):** pieza D con los datos de larva, sin calibrar, probada en un MARGEN de escala declarado antes (×0,5–×2 de la corriente de bomba por disparo), con D8–D16 de la 3C como comprobación limpia (la tardía de Seki está gastada).

**12.26 Sensibilidad de A (banco):** con escalones de 5/10 mV y DE 5 el margen contiene 2 nS; con DE 12 sale {3} (o {2, 3} en V1). **Resultado declarado: «A depende de la dispersión de umbrales: 2–3 nS».** Se usa A en {2, 3} en todo lo que sigue (no se elige). Tabla base→efectivo con A 2 idéntica en población y en H8 (salvo dos bases fuera de todo margen). El ruido OU no cambia con A. Primeros D7 con A 2: admisibles V11 k_a 5,5 (−40) y V11 k_a 8,9 (−44); V11 k_a 4,3, V13 y V1 sin admisibles. Faltan las otras 16 combinaciones; luego la tabla entera, también con A 3.

**12.27 Cadena completa con A 2–3 nS (banco, `informes/puntuacion.md` R6).**
- Admisibilidad H8 (D7): con A 2, 2 de 85 (V11 k_a 5,5/−40 y V11 k_a 8,9/−44); con A 3, 3 de 94 (+ V11 k_a 4,3/−38). Todas con la lenta de cucaracha y la entrada rápida supuesta.
- 3C con D8–D16 (15 comprobaciones; 40/50/60 pA): admisibles 7–10 de 15; V1 de referencia 6–7 (28–47 disparos, sin pausa). **D9 (disparos tras 2 s) falla SIEMPRE** (0–1,7 frente a 4); la pausa y D11 fallan salvo en V11 k_a 8,9, que casi no dispara (1,6–2,2 frente a 8). A 2 o 3 cambia como mucho una comprobación.
- **Estado:** con lo medido hasta hoy, el modelo da el primer disparo tardío (con un préstamo de cucaracha) pero NO da a la vez el número de disparos, la pausa y los disparos tardíos sueltos. Falta la adaptación lenta (§12.24–§12.25). Esperamos al matemático, al biólogo y al ingeniero para decidir la siguiente hipótesis.

**12.28 Biólogo (`informes/biologia-adaptacion.md`): candidato principal para la adaptación lenta = inactivación lenta/intermedia del sodio DEPENDIENTE DEL USO** (que entra con cada disparo), con suelo de sodio persistente. Explicaría a la vez: el cambio pequeño tras cada disparo (D5), la meseta sin deriva, el soma a −17,6 sin disparar (sube el umbral sin corriente) y el patrón tardío de Seki. Base: mamífero (Fleidervish 1996, Mickus 1999, Colbert 1997); en mosca Wang 2013 da la RECUPERACIÓN con dos tiempos (0,23 s el 81 % y 5,1 s el 19 %) 🟢 — dos escalas de tiempo medidas. Falta: la entrada por disparo y a −30/−20 mV. La C del motor entra a 3,58 s a cualquier voltaje y sin componente por disparo, lo que la biología no predice. La bomba Na/K es complemento (su firma estaría DESPUÉS del escalón, D15). Descarta Ih, KCNQ, calcio T; SK y KNa muy abajo. Riesgo: la identidad de A (potasio-calcio) es débil en LN de insecto. **Se decide tras el matemático y el ingeniero.**

**12.29 Biólogo, supuestos (`informes/biologia-supuestos.md`).**
- **«NP2426_class1 ≈ Full»: FRÁGIL para los números** (umbral y A), razonable para la forma. Dato que lo apoya: a la meseta de la Full (−23,6 corregido), la clase de Seki dispararía de forma tónica (≈ 30 Hz al principio, ≈ 7,5 a 2 s) y la Full da 1,3 Hz; además disparo de 54 frente a 28 mV, y estados distintos (−64 con corriente frente a −45 por el sello). **Consecuencia que asumo:** las dos calibraciones con Seki (umbral y A) quedan marcadas como las más frágiles del modelo; ninguna conclusión final se apoyará solo en ellas.
- −13 de Barth-Maron sólido; −13,8 de Seki razonable. Fuga del sello: física sólida, tamaño razonable; su causa (membrana dañada) podría meter sodio. Disparo fuera del soma: sólido; sitio único en el neurito: frágil (puede haber sodio en las ramas).
- **Posible artefacto NUEVO, sin evaluar:** Axopatch 200B en fijación de corriente sin dato de compensación de la resistencia de acceso: I·Ra (1–5 mV a 50 pA con Ra 20–100 MΩ) subiría la meseta y el salto sin ser membrana, lo que tocaría el sello y la R. **Prueba encargada al lector, con regla antes:** ¿hay saltos INSTANTÁNEOS y simétricos al empezar y al acabar el escalón en el trazo vectorial?

**12.30 Contabilidad del matemático (`informes/matematicas-contabilidad.md`), aceptada.**
- Gastados ≈ 10 grados de libertad. Dobles usos: D7 fijó la variante del sodio Y el punto del umbral dentro del margen (todas las admisibles en el borde alto); la Tabla 1 de Seki (n = 4) da a la vez la media del umbral y la dispersión que usa A, con una incertidumbre enorme (DE con IC 95 % 4,5–29,5 mV): **Seki casi no restringe el umbral de la Full y «A 2–3» es optimista**; NP2426_class1 es un único punto de fallo para umbral y A.
- **D8–D16 ya no son ciegas** (mirados ≥ 4 veces, han guiado la elección de hipótesis): ≈ 6 comprobaciones efectivas, no 15. Limpias de verdad: D15 (nadie la ha usado), D11, D12. Ciegas: R1 (ruido), X2 (no ve adaptación lenta), X5.
- **No hay diana ciega para la adaptación lenta.** Decisión: el investigador buscará un registro publicado de escalón LARGO de una LN (≥ 2 s) que el equipo no haya visto; el lector lo leerá y lo SELLARÁ antes de que nadie lo mire.
- **Regla de trabajo nueva:** la adaptación lenta entra SIN calibrar (margen entero de valores medidos) o calibrada con UN dato de fuera de la 3C, nunca con D8–D16.
- Para el informe a Alberto: la A calibrada (2–3 nS) contradice el «A × 0,5» de su decisión (MISION §3), que equivalía a ≈ 4 nS. Se le explica.

**12.31 Matemático, dinámica (`informes/matematicas-dinamica.md`), y decisión H12.** La curva tardía de Seki es la inicial DESPLAZADA ≈ 13 mV, no encogida: la adaptación lenta actúa como un umbral que sube casi sin depender de cuántos disparos haya. Al modelo le faltan ≈ 7 mV cerca del umbral. Cualquier mecanismo lineal por disparo (bomba, segunda A) queda descartado por la forma. Encaja la inactivación lenta del sodio por VOLTAJE con SUELO (la C del motor no tiene suelo), que es también el candidato del biólogo. **Decisión:** H12a (bomba, sin calibrar, predicción de fallo registrada) y H12b (C con suelo, malla de valores medidos, sin calibrar), regla `banco/examen/reglas/20261122-032205-director-H12-adaptacion-lenta.md`. Técnico: añadir el suelo p a la pieza C (opción apagada). Revisor: visto antes de correr.

**12.32 Ingeniero (`informes/ingenieria-sistema.md`).** Sin errores de unidades, dt ni condiciones iniciales que cambien conclusiones. El hueco del modelo: entre 0,3 y 5 s no hay ninguna realimentación que cuente disparos (C no depende del uso; la bomba D es despreciable); el primer disparo «al instante» es una carrera entre el nodo (5 ms) y F (7 ms). **Aviso estructural:** R 613 MΩ + 595 pF + τ 66 ms no cuadran con un árbol pasivo (isopotencial daría ≈ 111 MΩ; el aislamiento de 0,57 GΩ entre partes no lo da la anatomía, factor ≈ 10): la estructura de dos partes (decisión de Alberto, MISION §3) se apoya en D4 y conviene revisarla con datos; va al informe de Alberto. Margen de la bomba ampliado al físico (0,03–5 mV por disparo): `banco/examen/reglas/20261122-032227-director-H12-v2.md`.

**12.33 Criterios de «cumple» del matemático adoptados (`banco/examen/reglas/20261122-032237-director-criterio-global.md`)**: prueba «una semilla hace de real» para el veredicto global, probabilidad logarítmica para admitir variantes, veredicto sobre la mezcla del margen, potencia antes de decidir. Consta: con 12–15 comprobaciones, un modelo verdadero falla 1,8–2,3 de media; «todas las dianas» (MISION §9) es inalcanzable al pie de la letra y se interpretará con este criterio.

**12.34 Revisión 25 (aceptada): regla H12 v3 FINAL** (`banco/examen/reglas/20261122-032337-director-H12-v3-FINAL.md`): D7 como la misma calibración (v3b); deciden D11, D12 y D15 con el criterio global; «se apoya» solo en ≥ 1/3 de la sub-malla central; nunca se adopta una combinación concreta; sin diana ciega no hay adopción; comprobar que el sodio persistente no se cuenta dos veces (F y C).

**12.35 Revisión 26 (aceptada): orden y decisiones** (`banco/examen/reglas/20261122-032518-director-orden-H12-firma.md`): D7 sigue con la v3b congelada; si Seki y la 3C chocan, manda la 3C; la firma subumbral del ingeniero entra solo como diagnóstico de signo; no se calibra con la deriva de Seki; H12b del motor es «solo umbral» y el candidato con corriente persistente (H-Cp) no está programado.

**12.36 Saltos instantáneos en la 3C (lector, `figuras/bm3C_saltos.md`, 03:24).** Al empezar el escalón el voltaje salta +14–16 mV en un solo paso del dibujo (2–6 ms) y al acabar −15 mV (error ± 2–3 mV): simétricos y de signo opuesto. **La regla de 03:18 los clasificaría como artefacto I·Ra, pero la regla estaba MAL PLANTEADA** (no contemplaba la alternativa): un componente REAL rápido (la parte cercana del modelo, 13,5 pF, τ ≈ 5 ms) da la misma firma. Física: con pipetas de 6–10 MΩ la resistencia de acceso típica es 10–30 MΩ → I·Ra ≈ 0,5–1,5 mV; 14 mV pedirían ≈ 280 MΩ, implausible.
- **Decisión:** NO se aplica la corrección de la regla. Se trata el posible I·Ra como INCERTIDUMBRE de ±1,5 mV sobre ΔV (y D3), no como corrección; el grueso del salto se atribuye a la parte rápida de la célula, coherente con el modelo de dos partes. Se declara el fallo de la regla. Comprobación pedida al lector: los saltos de las 4 Patchy de la misma figura (50–125 pA): un artefacto de acceso escalaría con la corriente igual en todas; un componente propio, con la impedancia de cada célula.
- Nota: esto da también algo de apoyo a la parte rápida de 13,5 pF frente al aviso del ingeniero (§12.32), sin ser prueba.

**12.37 Sodio persistente sin doble cuenta (técnico, `informes/f-c-suelo.md`).** Con la forma actual (producto de dos suelos) la persistente se cuenta dos veces y el techo de la subida del umbral sale ≈ 2–2,5 veces el que da el dato. **Decisión: forma correcta, UNA sola población persistente: disponibilidad = P + (1 − P)·h·s** (h rápida, s lenta, sin suelos propios; una sola ka 5,5). Opción nueva `adapt.sodioPersistente: P`, que sustituye al pF 0,10 de F y al suelo de C (C.suelo queda retirado). En H12b se recorre P ∈ {0,015; 0,10; 0,205; 0,25}; V1 corresponde a P 0,10. Bomba (H12a): el margen ya está en mV de la Full (0,03–5 mV por disparo, §12.32), así que la corriente por disparo sale con la R de la Full; no hace falta la R de la larva.

**12.38 Revisión 27 (aceptada):** apartarse de la regla de 03:18 es legítimo (el defecto era visible sin mirar el resultado: D4 ya decía que la subida rápida es de la célula; razón física independiente; declarado). Falta propagar la incertidumbre: el banco da sello y R también con ΔV 20,25 (si hubiera 1,5 mV de pipeta) como margen. Regla corregida para las Patchy: `banco/examen/reglas/20261122-032731-director-saltos-Patchy.md`. Lección: antes de una regla de clasificación, enumerar las alternativas que dan la misma firma.

**12.39 Diana ciega de adaptación lenta (investigador, `lecturas/ln-escalon-largo.md`):** no hay registros publicados de LN de mosca con escalón despolarizante ≥ 2 s salvo un candidato débil: Schenk 2022 (tesis; = Schenk y Gaudry 2023 eNeuro, Fig. 1), una sola célula, duración no escrita en el pie. El lector comprueba primero la duración y, si vale, la sella como X6 sin que nadie vea las cifras. Aviso: el texto del eNeuro estaba ya en local, así que su ceguera no es total (se dirá).
- Propagación (banco): con ΔV 20,25 (1,5 mV de pipeta), el sello y la R pasiva bajan ≈ 7 % (R pasiva 600 → 560 MΩ a 50 pA). Se da como margen de incertidumbre; no se rehace nada salvo que una conclusión dependa de ello. El modelo ya sube +12,9 mV a 6 ms y +15,8 a 10 ms (parte cercana de 13,5 pF), comparable a los +14–16 mV de la real en un paso de ≈ 6 ms: el salto de la figura lo explica la parte rápida de la célula sin artefacto.
- Schenk 2022 NO vale (escalón de ≈ 0,5 s). **No existe diana ciega publicada para la adaptación lenta.** Consecuencia (regla H12 v3): cualquier pieza de adaptación lenta quedará como mucho «compatible ⚪», nunca adoptada, hasta tener un dato nuevo. Lo que haría falta (para el informe a Alberto): un registro de escalones de ≥ 3 s de la Full (o de LN panglomerulares) con varias corrientes; existe en el laboratorio de Barth-Maron/Wilson o de Salman (los .abf de OSF de Salman son el examen X2 y están sellados).

**12.40 Saltos de las Patchy (lector, `figuras/patchy3C_saltos.md`): por la regla de 03:27, «10–20 mV → vuelve la sospecha y SE PARA».** Escalado a 50 pA, el salto de las Patchy es ≈ 14–22 mV.
- **Aplico la regla: queda PARADO** todo lo que dependa del valor de ΔV (sello, R) hasta que el revisor decida. No corre nada nuevo en el banco que use la 3C.
- Avisos del lector, que NO uso para saltarme la regla (lo decide el revisor): (1) en las Patchy el «salto» es su ΔV ENTERO (llegan a la meseta en un paso), así que la medida no separa pipeta de membrana rápida; (2) su ΔV/I no es constante (0,28 → 0,43 GΩ de 50 a 125 pA): una caída en la pipeta sería óhmica (constante), así que el grueso no puede ser de la pipeta; (3) con las pipetas de los métodos, I·Ra ≈ 0,5–1,5 mV.

**12.41 Deriva de Seki (lector, `figuras/seki2D_deriva.md`, regla 032545):** INDETERMINADO, inclinado a CÉLULA (no es del registro: no es igual en los trazos y a +30 no es recta; se aplana con τ ≈ 1–2 s). Cociente +50/+30 = 1,57. No hay base antes/después del pulso. Para la firma subumbral del ingeniero: la deriva cuenta como dato de la célula con reserva; va contra la bomba como adaptación principal y no la da «C solo umbral». Como la 3C está plana y manda la 3C (§12.35), no se calibra nada con ella.

**12.42 Revisión 28: SE LEVANTA LA PARADA del §12.40**, por un dato NUEVO y porque la prueba no informaba, no porque el resultado moleste (si la Patchy hubiera dado 2 mV, la conclusión sería la misma):
- (i) La prueba con las Patchy no era informativa por construcción (su ΔV entero cabe en un paso del dibujo; la regla suponía una parte lenta separable). Fallo de diseño de la regla, declarado por el revisor.
- (ii) Dato independiente del mismo laboratorio y la misma pipeta: Gouwens y Wilson 2009, métodos 🟢: «bridge balance were used and adjusted optimally», resistencia en serie de su modelo 30 MΩ → I·Ra ≤ 1,5 mV en el peor caso. Supuesto ⚪: que Barth-Maron hizo lo mismo (su texto no lo dice).
- (iii) **I·Ra = incertidumbre de ±1,5 mV**, no corrección. Margen propagado ya: sello y R pasiva −7 % con ΔV 20,25 (§12.38).
- Para el informe a Alberto: confirmar con el laboratorio el puente y la Ra de los registros de Barth-Maron (dato que existe y se podría pedir).

**12.43 OK REVISOR MONTAJE para f830af8f (H12; revisión 29).** Conversión de la bomba con la R PASIVA de cada escalón (declarado; con la de cuerda la diferencia es del 2 %). Consta: con P, el suelo de F pasa a ser P, así que la «V1» de H12 no es exactamente la V1 anterior. Se sube y corre H12 (v3 FINAL, orden 032518).

**12.44 Firma subumbral (diagnóstico; banco, `banco/registros/h12/firma_resumen.txt`): 0 compatibles de 60.** Ninguna variante (bomba, sodio lento con suelo, potasio lento B, V1) da la pendiente NEGATIVA de Seki tras la ráfaga; a +50 salen positivas o sin tramo medible; en la 3C positivas o sin tramo. Como la deriva de Seki es «inclinada a célula» pero no segura (§12.41) y manda la 3C, esto NO tumba nada por sí solo: se anota como dato de Seki sin explicar. Sesión del director reiniciada a las 03:57; relanzado el banco para terminar la malla H12.

**12.45 Resultado de H12 (banco, `banco/registros/h12/veredicto.md`; motor f830af8f).** Cumple 1 de 56; sub-malla central 0 de 16.
- **H12b (sodio lento con persistente P, solo umbral): «NO SE APOYA».** Ninguna combinación pasa D7: con P la célula dispara a 0,002–0,010 s (P también pone suelo a la parte lenta y la subida del umbral durante el sello baja de ≈ 7–8 a ≈ 4–5 mV). Información: con P el modelo dispara MÁS (50–86 disparos), no se adapta.
- **H12a (bomba): «compatible solo en el borde»** (solo la de 0,03 mV/disparo, que es como no tener bomba).
- Aviso de potencia (banco): con D11, D12 y D15 el criterio global tolera 1 fallo y separa poco unas variantes de otras (la referencia sin H12 cumple 3 de 4).
- **Estado honesto:** con las piezas que tienen datos medidos (o préstamos declarados), el modelo NO reproduce a la vez el primer disparo tardío, el número de disparos, la pausa y los disparos sueltos de la Full. Queda UNA hipótesis biológica sin programar: **H13 ⚪, corriente persistente de sodio que se inactiva despacio (con corriente, no solo umbral; «H-Cp» del ingeniero y del biólogo)**, la única que predice la deriva negativa de Seki. Sus números serían casi todos préstamos (densidad de aCC 14 pA/pF, curvas del modelo de Lin 2012, inactivación lenta de mamífero).
- **Decisión:** (1) informe de la noche a Alberto con el atasco escrito como pide MISION §9 (qué haría falta medir); (2) H13 se prepara (técnico + revisor) como siguiente y última prueba con los datos que hay; si no pasa, se cierra la fase de la Full aislada con el informe de atasco.

**12.46 H13 (diseño del técnico, `informes/h13-diseno.md`) y regla (`banco/examen/reglas/20261122-062439-director-H13.md`).** Un solo número libre (g_NaP, margen 0,225–0,9 nS desde la densidad medida en aCC); la inactivación lenta es la misma s de la pieza C (sin doble cuenta). El técnico predice una deriva negativa de ≈ 7 mV en la meseta, y la meseta real de la 3C es plana: **prueba previa que puede tumbarla sin más** (deriva sin disparos > 0,35 mV/s en todo el margen central → cae). Riesgo declarado: puede empeorar el primer disparo.

**12.47 Revisión 30 (aceptada).** H12b: «con sus valores medidos no puede dar el primer disparo» (falla ya en la calibración con D7); el aviso de potencia va en el veredicto. **El informe de la noche ya se había enviado:** corregidas 8 frases en el archivo (no «todas las piezas» sino «las encontradas»; H12 calibrada con Seki; los saltos «casi seguro de la célula», sin demostrar; la comparación Seki/Full bien hecha; calcio T «en PN»; al motor NO pasa la fuga de la pipeta; aviso del escalón 50 pA ⚪ y 3/6 s) y se manda la corrección a Alberto. H13: la prueba previa corregida para comparar igual a igual (`banco/examen/reglas/20261122-062642-director-H13-v2.md`).

**12.48 Prueba previa de H13 (técnico, `motor/ronda7/h13_previa_v2.log`): NO CAE.** (a)+(b) = +0,19 · +0,59 · +0,94 · +0,70 mV/s en las 4 combinaciones centrales (umbral para caer: < −0,35). Con la curva de Wang la NaP da la deriva negativa prevista (≈ −1,2 mV/s); los disparos meten una deriva positiva grande. Con la NaP el sello necesario se duplica (≈ 3 GΩ con Wang 2,33). Siguiente: OK MONTAJE de ronda7 y cadena completa como H12, con la v2 de la regla.

**12.49 OK REVISOR MONTAJE para 1dbde731 (H13; revisión 31).** No se repite la prueba previa. **Hallazgo declarado antes de la cadena:** la referencia sin NaP, con disparos, deriva +0,9…+1,8 mV/s frente a la real −0,05: la deriva con disparos pasa a ser COMPROBACIÓN que decide, junto a D11, D12 y D15 (`banco/examen/reglas/20261122-064501-director-H13-v3-cadena.md`). Con NaP el sello necesario cambia mucho (1,6–2,8 GΩ).

**12.50 Resultado de H13 (banco, `banco/registros/h13/veredicto.md`; motor 1dbde731): NO SE APOYA.** Cumple 1 de 12 (g 0,225 · DUM · 2,33 s, y solo tras la repetición única), sub-malla central 0 de 4. La deriva de la meseta mejora respecto a la referencia (de +0,9…+1,8 a +0,2…+0,6 con DUM; con Wang y g 0,9 pasa a −0,8), pero siguen faltando la ráfaga del principio y los disparos tardíos (D9: 0–1 frente a 4), y D11 se queda en −20 (real −17,6). Hallazgo: con la curva de Wang y g ≥ 0,45 la célula se vuelve biestable entre ≈ −40 y −30 mV sin corregir.
- **Decisión (escrita en §12.45): se cierra la fase de la Full aislada con el informe final de ATASCO** (MISION §9): ninguna pieza con los datos encontrados reproduce la Fig. 3C sin parches. Se escribe `informes/FINAL.md` con lo que es sólido, lo que no, qué haría falta medir y la propuesta (para que la apruebe Alberto) de qué pasar al motor real. El revisor lo revisa antes de enviarlo.

**12.51 Revisión 32 aplicada: FINAL.md corregido y enviado a Alberto.** Fase «Full aislada» CERRADA con atasco. El equipo queda en espera de: (a) que Alberto apruebe o no arreglar en el motor real los errores de aplicación (B y E con 1/R; doble inactivación con dibujar); (b) si quiere que se le prepare el correo al laboratorio. Sin nuevas pruebas hasta entonces.

## 13. Fase 2: MOTOR DEDICADO DE LA FULL (decisión de Alberto, 22/11/2026 12:35)

**13.1 Decisión de Alberto (en esta sesión):** «tenéis permiso para un cambio drástico en el motor que solo se aplique a la Full, un motor dedicado a la Full al completo. Y si eso no basta se pondrá el parche, los mínimos posibles, pero adelante». Cambia MISION en un punto: el parche pasa a estar permitido como ÚLTIMO recurso y mínimo. Sigue prohibido tocar el motor real sin enseñárselo antes.

**13.2 Decisiones técnicas del director (fase 2):**
- **Qué es:** un motor propio de la Full, `motor/full2/` (copia de trabajo del equipo; el real no se toca), basado en conductancias de verdad (tipo Hodgkin-Huxley): el disparo NACE de un sodio transitorio con activación m e inactivación rápida h, más una inactivación lenta s del mismo canal; potasio rectificador retardado (Shab), Shaker/Shal (E), KCa (A), KCNQ (B), fuga, bomba opcional y NaP opcional. Se retira el generador por umbral y F/C como abstracciones. Varios compartimentos si el ingeniero lo justifica (cuerpo, tallo/zona de disparo, ramas), con la anatomía ya medida (§10).
- **Interfaz:** la misma que la Full tiene hoy en el motor real (entradas sinápticas en las ramas, salida de disparos), para que se pueda enchufar luego. Paso de tiempo el que haga falta (≈ 0,02–0,025 ms) solo para esta neurona; el ingeniero mide el coste en la red.
- **Números:** todos de medidas publicadas (Drosophila primero: para/Na, Shaker, Shal, Shab, slo, KCNQ; préstamos declarados ⚪ con su origen). Prohibido ajustar nada con la Fig. 3C salvo lo que la regla diga antes.
- **Orden de calibración:** (1) pasivo con lo ya calibrado (R de cuerda, τ, sello); (2) Seki para los números libres que la regla nombre; (3) 3C como comprobación (≈ 6 dianas vivas, criterio global del matemático); (4) juez final: examen sellado (X2 Salman 3A, X5 S2A, R1 ruido en reposo), que solo se abre con un candidato CERRADO; (5) comprobación en red (reposo ≈ 0 Hz, olor 84–100 Hz) antes de proponer nada a Alberto.
- **Parches (solo si falla el motor dedicado según su regla escrita antes):** los mínimos, uno a uno, cada uno declarado con su número de grados de libertad, ajustado con Seki/3C y JUZGADO por el examen sellado. Un parche que suspende el examen sellado se tira.
- **Reglas** antes de medir en `banco/examen/reglas/` (matemático + director), como siempre.

**13.3 Normas nuevas de Alberto (chat 12:42, tras el apagón de las 03:45 por 191 simulaciones a la vez):** tandas de como mucho 16 simulaciones a la vez; como mucho 4 agentes vivos; el motor de la fase 2 va en `motor2/` (dentro de equipo/, para que llegue al PC). Sustituye a `motor/full2/` del §13.2.

**13.4 Arquitectura adoptada (ingeniero, `informes/ingenieria-fase2.md`; biólogo, `informes/biologia-fase2.md`).** Tres compartimentos en serie (cuerpo 13,5 pF sin Na · tallo 51 MΩ [32–82] · zona de disparo 2,44 pF con Para/Shaker/Shab · ramas 581 pF con Shal y todas las sinapsis); Rush-Larsen + Crank-Nicolson, subpaso 0,025 ms solo para la Full; misma interfaz que hoy (`emitir(i,tn)` en rejilla 0,1 ms). Archivos: `motor2/full2.js` (neurona, también suelta para bancos) y `motor2/flybrain-real.js` (copia con el gancho). Igualdad en 4 niveles I0–I3 y pruebas baratas P0–P7 del ingeniero, con criterio fijado antes. Coste ≈ 1 % de la red.
- **Decisión del director (densidad de Para en la zona, sin medida en LN):** se calibra con el umbral de Seki (dato ya gastado), junto con la V½ de s (D7) y A, como dice el borrador del matemático; no se toca con la 3C. Sello y R pasiva se despejan DESPUÉS de fijar densidades (`rPasivaPara` pasa a `full2.js`).
- Predicciones previas que no se ajustan: reposo propio ≈ −60/−62 mV; altura del disparo en la zona ≈ 45–55 mV (cuerpo ×0,57); zona ≈ 3,2 mV por debajo del cuerpo en la meseta.
- La regla definitiva se firma tras la revisión 33.

**13.5 Revisión 33 (`informes/revision-33-fase2-regla.md`): regla NO congelable aún; 9 correcciones.** Reparto: 1–4 y 6 matemático (6 junto a banco y director); 7–8 biólogo; 5 (lista de parches) director + biólogo, NO el matemático; certificado sin cifras del banco (§3.2) antes de congelar. Independencia: el examen no se resella; el matemático queda fuera de examen, lista de parches y márgenes nuevos; su P4 «escrita con el examen visto»; toda apertura de banco/examen/ se apunta en el DIARIO. Ningún número de canal entra en la v1 hasta cerrar 1, 2, 7, 8 y 9 (el técnico sigue con estructura y P0–P2).

**13.6 Decisiones del director (corrección 9), escritas antes de congelar la v1:**
- **A (KCa): DENTRO, con su identidad (cac + BK/slo)** en zona de disparo y cuerpo; su densidad es el número que calibra R6 con la curva inicial de Seki (dato ya gastado), dentro del margen 1–8 nS de la fase 1. Se mantiene la decisión de Alberto (MISION §3).
- **B (KCNQ): DENTRO como margen F de dos valores {0; 0,125 nS}** (el caso de comparación de la fase 1), nunca calibrada. Se respeta la decisión de Alberto sin usarla como mando; suma 1 margen (ln 2 si se eligiera mirando).
- **E (Shaker):** 0,041 nS/pF en el CUERPO (donde se midió) 🟡; en la zona de disparo, margen F {0; 0,041 nS/pF} ⚪ (no hay densidad medida en axón/SIZ). k de inactivación 11 (centro de 9–13, Ryglewski y Duch Fig. 3F 🟡) en lugar del 5 sin origen.
- **Q10: una sola opción, fijada ahora:** se corrige solo la fuente cuya temperatura difiera > 2 °C de 22 °C, con Q10 3 en compuertas y 1,5 en conductancias (valores de libro ⚪); si casi todas son a temperatura ambiente, el efecto es nulo y así se informa. Cambiarlo después mirando resultados cuesta ln 2.
- **Recomendaciones R1–R6 del revisor: aceptadas todas** (segunda referencia de potencia: motor dedicado con UNA sola s).

**13.7 Mezcla principal y sub-malla central (decisión del director, escrita ANTES de cualquier simulación con canales; regla v2 del matemático, `informes/matematicas-fase2-regla.md`; tabla de canales v2 del investigador, `lecturas/fase2-canales.md`).**
- **Estructura fijada (no margen):** s con DOS componentes (fracciones 81/19 % de la recuperación de Wang 2013), por el aviso 2 del matemático y el biólogo; la variante con UNA s es la referencia de potencia «casi buena» (R1), no candidata. La entrada de la componente rápida se escala con la misma razón que la lenta: τ_entrada,rápida = 0,23 s × (τ_entrada,lenta / 5,1 s) ⚪ (forma prestada, declarada).
- **Fuentes por canal (criterio Drosophila > insecto; neurona > ovocito):** Para con ecuaciones de Gunay 2015 Tabla 5; la h∞ entra como margen medido {O'Dowd −40/6,0; Ping 2011 −48,3/6,1}; s del conjunto cerrado R5; Shab = Ks de Gunay 2015; Shal/Shaker = Kf de Gunay 2015 con el reparto 40/60 % de MN5 (Ryglewski y Duch 2009) 🟡; BK/cac según R6; bomba apagada.
- **Mezcla principal (entra en el veredicto):** τ_entrada,lenta {1,5; 3,58; 10} s × k_a {3,5; 4,3; 5} × P {0; 0,10; 0,205} × h∞ {O'Dowd; Ping} × D6 {1,71; 1,87} = 108 combinaciones × admisibles × {40; 50; 60} pA.
- **Sub-malla CENTRAL (≥ 1/3 para «cumple»):** τ {1,5; 3,58} × k_a {4,3} × P {0; 0,10} × h∞ {O'Dowd; Ping} = 8 combinaciones (con ambas D6).
- **Fuera de la mezcla, valor central fijo + sensibilidad informada:** B = 0 (sensibilidad 0,125 nS; caso principal sin B como en la fase 1); E en la zona = 0,041 nS/pF (Shaker axonal, Ryglewski y Duch; sensibilidad 0); tallo 51 MΩ (sensibilidad 32 y 82); Q10 según §13.6.
- La prueba de potencia (motor fase 1 y motor dedicado con una s) se hace con ESTA mezcla. No se cambia después; cambiarla mirando resultados cuesta ln k y se declara.

**13.8 Lista de parches (borrador del biólogo, `informes/parches-fase2-lista.md`, 14 candidatos): decisiones del director, ANTES de cualquier resultado.**
- **Se podrán probar como máximo 5, fijados AHORA:** n.º 1 (elegir h∞ O'Dowd/Ping, 0,69 gdl, D8), n.º 3 (KCNQ {0; 0,125}, 0,69, DD), n.º 5 (τ de entrada de la lenta en un punto, 1, D9), n.º 8 (k_a en un punto, 1, D11), n.º 14 (inactivación lenta por disparo desde abierto, forma Mickus 1999 ⚪, 1, D8). Coste de selección ln 5 ≈ 1,6 sobre el tope de 3 gdl: cabe UN parche de 1 gdl o dos de 0,69 con dianas distintas. Los otros 9 quedan prohibidos; usarlos después suma ln 14.
- **Orden de prueba:** el de la lista (0,69 antes que 1; dentro del margen antes que pieza nueva).
- **Tabla física → diana y «dos parches con la misma diana no se combinan»: aceptadas.** D10, las exigidas y la pausa nunca se comen.
- **Q10 fuera de la lista** (fijado en §13.6). **La elección de la curva lenta no es parche:** ya va en la calibración R5 (ln 3).
- La lista se congela con su sha256 tras el OK del revisor (revisión 34).

**13.9 Revisión 34 (`informes/revision-34-fase2.md`): sin OK, 7 correcciones. Decisiones del director (1–5), antes de cualquier resultado:**
1. **Sub-malla central corregida:** P {0,10; 0,205} (el 0 tiene menos apoyo: el NaP existe en LN, Sun 2012); τ_entrada,lenta {3,58; 10} s (dato 3,58 s; Mercer ≈ 4 s y la acumulación de Mickus apuntan a igual o más lento). Central = τ {3,58; 10} × k_a {4,3} × P {0,10; 0,205} × h∞ {O'Dowd; Ping} = 8 combinaciones; «cumple» exige ≥ 3 de 8. **El margen τ sigue {1,5; 3,58; 10}:** el borde inferior 1,5 s es ≈ 0,6 × la entrada medida más rápida (2,37 s con TEH1) para cubrir la incertidumbre de forma; 0,5 s sería más rápido que cualquier medida y se quita (decidido sin resultados).
2. **Shal:** solo se usa la CINÉTICA de Kf de Gunay; su g propia no se usa. Cuerpo: 0,0975 nS/pF (centro de {0,065; 0,13}, MN5 / Peng y Wu 🟡), sensibilidad en los dos bordes. Ramas: 0 en el caso principal ⚪ (no hay densidad medida en ramas y 38–76 nS chocaría con g_fuga ≥ 0); sensibilidad «igual que el cuerpo». **El reparto 40/60 NO se usa:** Shaker = E (0,041 nS/pF, medida propia), Shal = su margen; así no se cuenta dos veces.
3. **Una sola receta NaP/ventana:** I_Na = g·m³·[P + (1−P)·h·s]·(V − E_Na) con **P_modelo = P_medida − ventana(V_medida)**: el técnico calcula la corriente de ventana de la parte transitoria en el voltaje y protocolo donde se midió cada P y la resta (si sale < 0, P_modelo = 0 y se informa).
4. **TEH1 solo cambia s∞** cuando R5 elige «Wang + TEH1»; las h∞ de O'Dowd y Ping ya llevan sus subunidades.
5. **A como abstracción declarada ⚪ con 1 gdl:** la MISMA forma de la pieza A de la fase 1 (ya revisada; calibración v6d), con densidad uniforme por capacidad en cuerpo y zona de disparo y ninguna en ramas; su único número es la g total (R6). Calcio y BK no se modelan por separado; τ del calcio la de la fase 1, con sensibilidad ×0,33 y ×3.
6. §5.5 y certificado: los firma el banco conmigo cuando llegue el certificado.
7. Margen de autocorrelación de R1: lo saca el banco del error medido del lector (o lo justifica y certifica sin cifras).
- **La regla congelada con los sha256 la escribe el director; el revisor comprueba los sha y da el OK en el DIARIO** (revisión 35, solo estos 7 puntos y los sha).

**13.10 OK REVISOR regla fase 2 (revisión 35, 13:05).** Regla congelada: `banco/examen/reglas/*-director-fase2-regla.md` (13:04) con sus sha256. Siguiente: OK MONTAJE de motor2 (técnico P0–P3 + revisor) y luego calibración conjunta R1–R6 y la cadena del banco en tandas ≤ 16, empezando por las dos pruebas de potencia (motor de la fase 1 y motor dedicado con una s).

**13.11 Norma de Alberto (chat 12:44):** simulaciones SIEMPRE en el PC de Alberto (turno.sh espera sin límite si se cae); REMOTO=0 solo para scripts ligeros (< 1 min, sin simular la neurona).

**13.12 Montaje motor2 (técnico; full2.js 67f3e4ce, motor2/flybrain-real.js 0b70ce9b, tabla v1c 81b75be2): P0 OK (igualdad bit a bit, red incluida; la comprobación detecta el cambio), P1 OK, P3 OK (35/35, solo implementación), P2 FALLA con el criterio escrito (< 0,05 ms en el instante de disparo) en disparos de subida lenta: el instante está mal condicionado (+0,001 pA lo mueve 1,9 ms); CN converge con orden 2 y ningún paso razonable cumple.** Decisiones del director (antes de calibrar; se declaran como ADENDA de la regla, sin tocar los archivos congelados):
- **(a) P2, criterio nuevo (de MÉTODO, no del modelo; declarado como cambiado tras ver el fallo):** el paso vale si, con los canales ya calibrados y con ruido, al pasar de 0,025 a 0,0125 ms las estadísticas de las dianas (recuentos, intervalos, D11, D15) cambian menos de 1/4 de su dispersión entre semillas, Y el instante en los disparos nítidos (≥ 50 pA) cumple < 0,05 ms. Se repite tras la calibración, antes de la cadena. Firma: ingeniero + director; OK del revisor.
- **(b) τh de Gunay (111,8 ms a −70) frente a la recuperación medida (O'Dowd 4,6 ms; Ping 3,9 ms):** manda lo medido en neurona de mosca (la regla del matemático pone «h de O'Dowd» en la clase «medidos, entran fijos»; mi §13.7 chocaba con eso y se corrige): τh se escala para que la recuperación a −70 mV dé la medida de la MISMA serie que la h∞ (O'Dowd 4,6 con O'Dowd; Ping 3,9 con Ping), manteniendo la forma de Gunay. El investigador confirma el protocolo exacto.
- **(c) k_a:** el margen se aplica a la activación de la CONDUCTANCIA medida en neurona de mosca si existe (el investigador la busca: O'Dowd 1988 / Ping 2011); si no, se queda la m de Gunay sin margen y el margen k_a desaparece de la mezcla (la sub-malla central pasa a τ × P × h∞ = 8 sin cambio de tamaño). Se decide por la existencia del dato, no por resultados.
- **(d) P del modelo por el protocolo simulado de la medida: aceptado** (es la misma medida que el dato; mejor que la resta simple). El investigador busca voltaje/duración de Wang 2013 y Lin 2009.
- **(e) Shaker:** k de inactivación 11 (Ryglewski y Duch, medido, §13.6) manda sobre la Kf de Gunay; Shal se queda con la Kf.

**13.13 Adenda de Para (investigador, `lecturas/fase2-adenda-para.md`). Decisiones del director (antes de calibrar):**
- **(b) τh:** la τh de Gunay es la caída DURANTE el escalón (O'Dowd, −30…+20 mV) y se conserva en ese tramo; a −70 era una extrapolación. τh(V): Gunay para V ≥ −30 mV; a −70 mV = la recuperación medida de la serie (O'Dowd 4,6 ms; Ping 3,9 ms); interpolación de ln τ entre −70 y −30; constante por debajo de −70. Apoyo independiente: Lin 2012 da 2,8 ms a −70.
- **(c) Activación:** existe una medida en neurona de mosca (O'Dowd 1988 Fig. 2C, g de pico, una célula): V½ ≈ −25 mV, k 3–5. Se usa: la m∞ se fija para que g∞ = m∞³ sea una Boltzmann de V½ −25 mV con k del margen {3,5; 4,3; 5} (el margen se queda, centro 4,3); τm de Gunay. V½ ±5 mV solo como sensibilidad (la calibración de g_Na con el umbral de Seki absorbe parte). La m de Gunay (−17,1/7,1 equivalente) queda como sensibilidad.
- **(d) P:** se simula el protocolo de cada medida: Wang, escalón desde −120 mV al voltaje de corriente máxima, nivel al final de 16 ms; Lin 2009, escalón de 50 ms desde −90 mV al voltaje de corriente máxima, nivel al final. Ambos son fracciones a tiempo corto: declarado.
- El técnico aplica (b)–(e) del §13.12–13.13 a la tabla (v1d), repite P3 de las compuertas cambiadas, y el revisor da o no OK MONTAJE (revisión 36), que también revisa la adenda §13.12–13.13.

**13.14 OK REVISOR MONTAJE motor2 v1d (revisión 36) con C1–C3 antes de calibrar.** C1: adenda escrita en banco/examen/reglas/20261122-132627-director-fase2-adenda-C1.md. C2 (P3 con la tabla 5e45258c) y C3 (P del modelo leído de tabla.P_modelo, prohibido otro valor; el banco apunta el P de cada corrida) al técnico. Para Alberto: el 10 % y 20,5 % medidos equivalen a un suelo del 4–12 % en el modelo (medidas a tiempo corto). Después: calibración conjunta por el banco.

**13.15 Shab en el cuerpo (pregunta del banco):** 0,07 nS/pF fijo (Peng y Wu 2007, parte sostenida en cuerpo de neurona de mosca en cultivo 🟡; biología v2 §2.2); zona = g_Kdr de N1; sensibilidades cuerpo 0 y cuerpo = zona. Plan de calibración del banco aprobado (g_Na hace de umbral base; D7 sin A solo si se comprueba que A no lo mueve > 1 ms).

**13.16 Exploración del banco (12 esquinas, sin D7 ni A; no decide):** con P «lin» (0,205 medida) ninguna g_Na da el umbral de Seki (o umbral ≈ −5 mV, o la persistente sostiene sola los −45,3 → g_fuga < 0): resultado, no se arregla. Con P 0 sale −36 mV con g_Na 16–128 nS/pF según la s. Disparos pequeños: ≈ 30 mV en la zona (predicción previa del ingeniero 45–55) y joroba de ≈ 4 ms en el soma (Seki 2,12). **Decisión:** admisión ABSOLUTA además de la relativa: una combinación es calibrable solo si su mejor punto tiene cada dato de calibración a |z| ≤ 2; si no, «no calibrable» (§4a) y se informa. Escrita tras la exploración, declarada. Pendiente para el técnico: rPasivaPara abandona antes de tiempo en su búsqueda (el banco usa la misma cuenta, vía «banco»).

**13.17 Problema en la calibración (banco, avance 4/54):** tras el primer disparo el soma NO se repolariza (meseta −15…−24 mV ≥ 40 ms); anchura en soma ≥ 5,2 ms (Seki 2,12); g_Kdr ≥ 10 nS/pF hace la célula imposible. Con la admisión absoluta, probablemente §4(a) «no se puede calibrar». **Decisión:** el banco termina la malla y para en el paso 1; diagnóstico en paralelo (ingeniero: montaje/estructura; matemático: dinámica/biestabilidad), sin mirar la 3C. Si es error de montaje, se corrige sin coste; si es de estructura, cabe UNA revisión v2 por razón independiente de la 3C con OK del revisor; si no, §4(a) y se pasa a decidir sobre parches.

**13.18 Diagnóstico del bloqueo (matemático `informes/matematicas-fase2-bloqueo.md`; ingeniero `informes/ingenieria-fase2-diagnostico.md`): es de ESTRUCTURA, no de montaje.** La célula es biestable: tras el disparo queda en un equilibrio alto (zona −13…−25 mV) sostenido por la ventana de Para (pie de h∞ de O'Dowd, m∞³h∞ hasta 4,3 %); se opone sobre todo la fuga hacia las ramas; Ks/Kf (τ ≈ 4 ms, potencia 4) no repolarizan en 2 ms y su límite por la 3C es 11,25 nS/pF. Comparación con la SIZ de Gunay 2015 (Tabla 6): ≈ 100 × más K por Na y ventana 12 × menor. Montaje: M1 (rPasivaPara en modo 'protocolo') y M2 (rejilla de pasivoBanco, ya corregida por el banco) — no cuestan nada y no quitan la meseta.

**13.19 Decisión del director: REVISIÓN ESTRUCTURAL v2 (la única permitida), por razones independientes de la 3C (anchura de Seki 2,12 ms; Gunay 2015 como único modelo publicado de SIZ de mosca; Shaker axonal, Ryglewski y Duch):**
- **V2-K:** Shaker (Kf) de la zona de disparo atado a Para con la proporción de la Tabla 6 de Gunay: g_Kf,zona = 1,11 × g_Na. Sustituye al margen {0; 0,041} de E en la zona (que era una densidad de CUERPO). 0 gdl nuevos. Shaker del cuerpo sigue 0,041.
- **Shab con inactivación lenta MEDIDA en mosca**, si existe (el investigador la busca ahora): entra como dato dentro de la v2, sin gdl. Si no existe, la v2 queda solo con V2-K y la meseta, si persiste, se informa (§4) y se va a la lista congelada de parches (n.º 1 primero).
- **Rechazado:** aislar la zona como en Gunay (con la anchura de Seki exige ≤ 75 MΩ; con 770 MΩ la 3C es imposible). Parches 5 y 14 desaconsejados (no quitan la biestabilidad).
- Se aplican M1 y M2. La v2 se monta (técnico), la revisa el revisor (OK MONTAJE v2) y el banco REHACE la calibración entera con la v2. No hay v3.
- Aviso: la meseta alta biestable podría ser parte de lo real (la 3C se queda a −23,6 sin disparar casi), pero en Seki impide la ráfaga; se juzga con la regla, no a ojo.

**13.20 Inactivación lenta de Shab: MEDIDA en el canal de mosca (dShab11 en Sf9; Carrillo 2013 y Arias-Olguín 2013, Channels; `lecturas/fase2-shab-inactivacion.md`) 🟡 (canal expresado; temperatura no dada; F⁻ 90 mM en pipeta). Entra en la v2 como DATO, sin gdl:**
- Ks (Shab) = n⁴·hK, con hK∞ Boltzmann V½ −56,3 mV, k 5,5 mV, suelo 0,05 (5 ± 1 % que no inactiva).
- τ_hK(V): 1,6 s para V ≥ −20 mV (entrada desde abierto, media ponderada 0,6/2,1 s, independiente del voltaje desde −20); 0,61 s a −40 mV (vía desde cerrado ⚪, lectura del modelo de los autores); 76 ms a −80, 40 ms a −100, 16 ms a −120 (recuperación medida); interpolación de ln τ entre esos puntos; constante fuera.
- En la zona y en el cuerpo (es el mismo canal). Sensibilidad: V½ −40 (fotorreceptor, Hardie 1991, sin confirmar).
- Declarado: una sola h no reproduce la U del primer segundo (inactivación desde cerrado con prepulsos de 1 s).
- Consecuencia esperada (no ajustada): a −45 mV Shab está ≈ 89 % inactivada; deja a la zona llevar más K para repolarizar sin pesar en la meseta de la 3C. Se verá en la calibración.
- **v2 completa = V2-K (§13.19) + hK de Shab + M1.** Técnico monta; revisor OK MONTAJE v2; banco rehace la calibración entera con la v2.

**13.21 Veredicto v1 (banco, `banco/registros/fase2/veredicto-v1.md`; 15 de 54 combinaciones terminadas, malla cortada por orden del director al decidir la v2):** ninguna calibrable (umbral de Seki sí en 9/15; umbral + anchura en ninguna). Anchura en soma no medible en 414/586 puntos con umbral bien; en el resto 3,7–10 ms (Seki 2,12). Altura en la zona ≈ 29 mV (Wang) o 60–68 (TEH1), frente a la predicción 45–55. P «lin» imposible. → v1 en §4(a); la v2 se calibra entera con el pasivo corregido.

**13.22 OK REVISOR MONTAJE v2 (revisión 37): full2.js ad3299a7, tabla v2b 78240b19, motor2/flybrain-real.js 0b70ce9b; motor real intacto.** El banco rehace la calibración ENTERA con la v2 y el pasivo corregido, y sigue la cadena (P2, potencia, veredicto) con la misma regla congelada. No hay v3.

**13.23 Calibración v2 (banco, centrales hechas): las 8 combinaciones CENTRALES (P medido 0,10/0,205) NO son calibrables** (con «lin» ni el umbral; con «wang» umbral solo con O'Dowd y siempre anchura fuera); igual con Shab V½ −40 (L1). **Con P 0 (no central) sí hay candidatos** con umbral y anchura de Seki (O'Dowd k_a 3,5: 36 puntos; Ping 3,5: 32; O'Dowd 4,3: 24). → Por la regla, la v2 es como mucho «compatible solo en el borde» = §4(c): **el motor dedicado NO basta**. Decisión: el banco termina la malla, hace D7 y A para P 0 y, si hay admisibles, corre la 3C y la potencia sobre la mezcla P 0 como INFORMACIÓN (¿es el sodio persistente lo único que falla?), para decidir los parches. P (n.º 7) NO está entre los 5 parches permitidos.

**13.24 Sodio persistente (investigador `lecturas/fase2-nap-lenta.md`; matemático `informes/matematicas-fase2-nap-s.md`):** en insectos nadie ha medido si el NaP se inactiva lento; en mamífero sí (τ 2–7 s, igual que el transitorio; Fleidervish y Gutnick 1996) ⚪. Si el NaP estuviera bajo la s (forma H13), con TEH1/DUM su peso en la calibración de Seki bajaría a 0,15–0,8 y las centrales podrían ser calibrables; con Wang casi nada. Es una elección de ESTRUCTURA sin dato de mosca (la v2 ya gastó la única revisión) y no está entre los 5 parches: adoptarla tras ver §13.23 suma ln 2 gdl y queda FUERA de la regla → solo con permiso de Alberto. Espero la información P 0 del banco para presentarle las opciones.

**13.25 Banco en pausa (memoria del servidor):** malla v2 en el PC, 36/62. Al terminar: D7 y curva de A para P 0; si hay admisibles, cadena de la 3C y potencia como INFORMACIÓN «borde, P 0». Aceptado: la potencia usa las corridas REF_V1 ya hechas (motor 2a173a72 ≡ 1dbde731 con NaP apagada, bit a bit); la v2 con una sola s no se calibra ahora (solo haría falta si la información P 0 se fuese a usar como veredicto). Aviso del banco: un trabajo de la v1 pudo pisar una malla v2 del mismo nombre; plan.js lo detecta por sha y la rehace.

**13.26 Información P 0 (banco, parcial, 210/395 candidatos):** con el pasivo «protocolo» umbral y anchura de Seki siguen bien en los 16 mejores, pero **D7 falla de lleno**: cuando hay disparo sale a 0,002–0,02 s del escalón (real 0,169 s), y en la mayoría de semillas no hay disparo en 6 s. Ruido calibrado con D6 ≈ 10–12,6 pA, memoria 60 ms. Si ninguno pasa D7, tampoco P 0 es calibrable: el motor dedicado falla en lo mismo que la fase 1 (primer disparo). D7 es dato de calibración: ningún parche de la lista puede «comérselo». El banco está en pausa por memoria del servidor (≈ 210 MB); el lanzador de D7 sigue en el PC. Lo cierro yo con órdenes ligeras (plan.js veredicto, sin simular).

**13.27 Pregunta de Alberto (chat 22:16): ¿se deja a la célula el tiempo suficiente a −45 mV antes del escalón?** Comprobado en `banco/f2/f2lib.js` (corre3C): la célula arranca en su reposo propio (≈ −63 mV, sin sello) y solo pasa **8 s** a −45 mV con el sello antes del escalón. Las inactivaciones lentas del sodio (componente de ≈ 5 s) y de Shab NO llegan del todo al equilibrio en 8 s: la célula llega al escalón con más sodio disponible del que tendría la real, que llevaba minutos registrada en célula completa. **Decisión (de protocolo, no de modelo; escrita antes de ver resultados):** caso principal = célula en EQUILIBRIO a −45 mV con el sello (estado estacionario + 2 s con ruido), que es lo que corresponde a un registro de minutos; los 8 s actuales quedan como sensibilidad («no del todo en equilibrio», la otra posibilidad que plantea Alberto). Se aplica igual a D7 y a toda la cadena de la 3C. Primero una prueba rápida en los 16 mejores candidatos P 0 y en las centrales con umbral (wang/O'Dowd).

**13.28 VEREDICTO DE LA FASE 2 (banco, `banco/registros/fase2/veredicto-v2.md`): el motor dedicado NO basta (§4c) y de hecho ninguna combinación es calibrable (§4a).** Centrales (P medido): sin umbral + anchura de Seki; sus puntos con umbral bien no disparan en la 3C. P 0: umbral y anchura bien (395 puntos), pero D7 los tumba a todos («todo o nada»: disparo a ≈ 7 ms o silencio en 6 s), también con la célula en equilibrio a −45 (adenda 4). Los 5 parches de la lista no pueden comerse datos de calibración (D7, anchura de Seki) → no aplican. **Decisión:** informe a Alberto (`informes/fase2-informe.md`, revisión 38) con tres opciones: cerrar (recomendado), correo al laboratorio de Wilson, o parche fuera de lista solo con su permiso (desaconsejado: examen sin potencia para juzgarlo). Pendiente menor: rPasivaPara «protocolo» no converge en 194/395 candidatos P 0 (técnico).

**13.29 Informe de la fase 2 (OK REVISOR, revisión 38) enviado a Alberto** por Telegram y chat; laboratorio web actualizado (versión 14). Fase 2 CERRADA: el motor dedicado no basta. El equipo queda en espera de la decisión de Alberto entre: (1) cerrar (recomendado), (2) correo al laboratorio de Wilson, (3) NaP bajo s fuera de la regla, (4) parche a mano (desaconsejado). Sin pruebas nuevas hasta entonces.

## 14. Fase 3: CIERRE DE LA FULL (decisión de Alberto, 23/11/2026)

**14.1 Decisión de Alberto:** «podéis tocar y modificar toda la pieza A, no hace falta que respetéis mi decisión, a lo mejor no es correcta. Podéis mejorar eso y lo dejaríamos ya: la Full la tomaremos como completada y lista para integrar en la red. Así que solo tendríais que hacer eso, arreglar un fallo de cálculo del ajuste pasivo y arreglar los dos errores de aplicación que encontrasteis en el motor real en la fase 1.» Con esto quedan autorizados los cambios en el motor real `~/jarvis-hud/lab/motor/flybrain-real.js` SOLO para esos dos errores y la pieza A (copia de seguridad con fecha antes; prueba de igualdad; comprobación en la red: reposo ≈ 0 Hz, olor 84–100 Hz). La red del lóbulo (`al_noche/`) sigue sin tocarse: se entrega la configuración de la Full lista para integrar.

**14.2 Decisiones del director (base y alcance):**
1. **Base = el modelo de la fase 1** (motor de umbral, el que usa la red), no el motor2: la fase 2 no basta y la Full va a la red.
2. **Pieza A nueva:** libre de forma. Pista de partida (§12, hallazgo): una sola A no da las dos frecuencias de Seki (inicial pide A≈2, tardía A 6–20) → al menos dos escalas de tiempo (rápida, tipo SK, y lenta: calcio lento, sodio-activado (Slack/KNa), o sAHP). El biólogo propone con datos; el matemático escribe la regla (calibración y comprobación, grados de libertad) ANTES de simular; el revisor la aprueba; el banco corre en el PC en tandas ≤ 16.
3. **En el motor real, la A nueva entra como opción nueva**: apagada da exactamente lo mismo que ahora (igualdad bit a bit en las demás neuronas).
4. **Errores de aplicación:** el técnico los arregla en `motor/` (copia), con igualdad donde deba haberla y prueba en la red; luego se aplican al motor real con copia de seguridad.
5. **rPasivaPara 'protocolo'** (motor2/banco f2): el técnico arregla la convergencia; no cambia el veredicto de la fase 2.
6. Criterio de cierre: «suficientemente bueno», no perfecto. Si la A nueva mejora la Full sin parche, se adopta; si no, se entrega la mejor A con datos y se declara lo que no reproduce.

**14.3 Cambio de base por orden de Alberto (23/11):** «si el motor de la fase 2 era más realista, usar ese». Base = **motor2 v2** (`motor2/full2.js`, parámetros v2b), variante **sin sodio persistente (P 0)** — la única que da umbral y anchura de Seki (395 puntos, 18 combinaciones); se declara ⚪ (en las LN el sodio persistente existe; no está medido en ellas). Lo que falla en esa variante: el primer disparo de la Fig. 3C (≈ 7 ms o silencio; real 0,17 s); el resto de la 3C no se llegó a comprobar. La A nueva se diseña dentro del motor2 (cuerpo y zona de disparo). Aviso escrito: una A que solo cuenta disparos no puede retrasar el primero; si el biólogo encuentra un mecanismo con datos que actúe antes del primer disparo, entra en la A. Integración: la Full con motor2 entra en la red con el gancho `full2` del motor real (apagado = igualdad exacta), que se aplicará junto con los dos errores de aplicación.

**14.4 Orden de Alberto (23/11, tajante):** «hacer la neurona lo más realista posible dentro de los límites que hay… me da igual que sea el motor 1, el motor 2 o un tercer motor, pero la neurona de la mejor manera posible me la entregáis y punto». **Cambia el objetivo de la fase:** ya no es un veredicto «basta / no basta», sino ENTREGAR la mejor Full posible.
- Libertad de motor y de mecanismos: todo lo que tenga apoyo biológico entra a competir (A nueva de dos escalas, sodio persistente con inactivación lenta, KCNQ/B, Shal/Shaker con inactivación, calcio, etc.), en el motor2 o en uno nuevo si hace falta.
- Puntuación única sobre TODOS los datos (Seki umbral/anchura/curvas inicial y tardía; Fig. 3C completa: primer disparo, nº de disparos, pausa, tardíos, meseta; D5…). Se elige el modelo con mejor puntuación entre los realistas; lo que use números no medidos va marcado ⚪, sin esconderlo.
- Parches: permitidos si son mínimos y declarados, y solo cuando ningún mecanismo con base biológica lo consiga.
- Se entrega SIEMPRE una neurona: la mejor encontrada, con su lista honesta de lo que acierta y lo que no. Prohibido terminar con «no basta».
- Límites que siguen: secretos, motor real solo con copia + igualdad + prueba en red, simulaciones en el PC en tandas ≤16, 4 agentes.

**14.5 Revisión 40 (regla v3): decisiones del director.** Corrección 4 (coste): **acepto ≈ 168 corridas (+12 de parche), ≈ 11–12 tandas de ≤ 16 en el PC de Alberto**; su orden es la mejor Full posible y la búsqueda completa lo vale. El cribado sigue en las dos bases. Correcciones 1, 2 y 5: las aplica el matemático en una adenda congelada. Corrección 3 (lista de parches congelada ANTES de la etapa 1): la escriben el director y el biólogo, sin el matemático.

**14.6 Lista de parches de la fase 3 firmada y congelada** (`banco/examen/reglas/20261123-0027-director-biologo-parches-f3.md`, sha256 58a51ab0589ed638…): P1 R del tallo 150/300 MΩ (D7), P2 escalón 30/75 pA (D8), P3 inversión de la fuga del sello −20/+10 mV (D15), P4 memoria del ruido ×0,5/×2 (D9), P5 V½ de activación del sodio −20/−30 (D11). Hasta dos, de uno en uno, cada uno a coste 2 y solo si sube la puntuación.

**14.7 Alberto se va a dormir (23/11 00:29):** dudas → decidir lo recomendado y escribir el motivo; PDF → intentar bajarlos; si no, seguir SIN INVENTAR y apuntarlos en `informes/pdf-pendientes-f3.md` para dárselos por la mañana.

**14.8 Etapa 0 (matemático, sin simular; banco/registros/fase3/etapa0_bases.txt) — SUSTITUIDA por la v2 (§14.19, etapa0_bases_v2.txt; en el banco: B2 = Ping 3,5/3580/256/0,1 y B3 = Ping 5/1500/181/0,1; bases del motor 3 nombradas m3-Ping3,5/3580 y m3-Ping5/1500). Texto original:** bases B1 = Ping, k_a 5, τ 1500, s TEH1, g_Na 181, g_Kdr 30 (umbral −36,9, anchura 2,11) y B2 = Ping, k_a 3,5, τ 3580, s TEH1, g_Na 256, g_Kdr 0,1 (−34,6; 2,09). Declarado: las combinaciones P 0 convergidas son 29, no 18 → en la cuenta de gdl ln 18 pasa a ln 29 (+0,48, igual para todos los de motor2; solo pesa frente a la fase 1). La anchura casi no identifica g_Kdr (gdl nominal). Aviso del director: B2 casi sin Kdr en la zona es biológicamente dudoso; se deja competir y, si gana, se dirá en la entrega.

**14.9 Motor real (técnico, adelanto):** candidato `motor/f3/flybrain-real.js` = arreglo (a) (opciones A.nS, B.nS, E.nS: conductancia en nS fijos, sin escalar con 1/R; quien no las use no cambia) + gancho full2. Igualdad bit a bit con todo apagado (Full aislada 27/27; red «uso» y «full30»). **El error (b), doble inactivación, NO está en el motor real:** era de la opción segmento.dibujar de nuestra copia (arreglado el 21/11); se dirá así a Alberto. **Aviso:** en la red actual las Full dan 26–46 Hz en reposo y 105–290 Hz de pico con olor, igual con el motor real que con el candidato: la comprobación «reposo ≈ 0, olor 84–100» no se cumple hoy, por la red, no por estos arreglos. Se mira en la integración. Siguiente: revisión del revisor y, con su OK, aplicación al motor real con copia de seguridad fechada (autorizado por Alberto, §14.1).

**14.10 Alberto (23/11 00:33):** «podéis hacer TODO LO QUE NECESITÉIS. Si el motor nuevo no funciona, HACED OTRO, y otro, hasta que se aproxime lo mejor posible con la información que tenemos. No me pidáis permiso para cosas técnicas: decidid, dejadlo escrito con su motivo y seguid. Sin inventar datos.» **Consecuencia:** la regla v3 no es el final: si su ganador falla dianas importantes (primer disparo, nº de disparos, pausa, tardíos), se abre otra ronda con otro diseño (otro motor si hace falta: p. ej. más compartimentos/árbol con la morfología del conectoma, sodio en las ramas, otra forma del ruido sináptico), cada una con su regla escrita antes y su motivo. Cada ronda compara con la mejor anterior con la misma puntuación. Límite: datos medidos o declarados ⚪; nada inventado.

**14.11 Motor real no aplicado:** el sistema de permisos denegó al técnico la escritura en el motor real. No se busca otra vía. Se aplica UNA sola vez, por la mañana, con Alberto (o con su permiso en esta sesión), junto con el full2.js del modelo ganador; hoy no cambia nada (opción nueva y gancho apagado). Órdenes preparadas en `informes/tecnico-motor-real-f3.md` (copia fechada; cp de motor/f3; sha f22258ea…), y el técnico repetirá la igualdad tras copiarlo.

**14.12 Motor 3 (árbol real del conectoma): SE CONSTRUYE YA, en paralelo con la competición del motor2.** Motivo (informes/ingenieria-motor3.md, cuentas pasivas con el esqueleto de FlyWire): el árbol real (28 mm de cable, 6 921 bifurcaciones) carga despacio: con 50 pA el soma va al 30 % a los 50 ms y al 68 % a los 180 ms, y una zona de disparo a 100–150 µm aún más tarde → retraso del primer disparo de 100–200 ms sin piezas nuevas (D7 real 0,18 s). Es la explicación más física que hemos tenido del primer disparo. Costes declarados: (1) la subida rápida D4 no sale con membrana uniforme (se dirá si se pierde); (2) τ 66 ms (prestada de MBON-α3 ⚪) no cabe con Rin 605 MΩ → se conserva R (dato) y se despeja Rm (τ ≈ 270–295 ms); (3) el disparo tiene que propagarse activo por el tronco. Diseño: ≈ 60–150 compartimentos, Para y K en tronco y neuritas primarias (Schenk y Gaudry), sinapsis según FlyWire, mismos canales e interfaz que full2, 0 gdl nuevos. Lo construye el ingeniero en equipo/motor3/ (para que llegue al PC), pruebas M3-0…M3-4, MONTAJE OK del revisor; el matemático añade una adenda para que compita con la MISMA puntuación (v3).

**14.13 Adenda 4 (motor 3), decisión del director sobre un punto:** los módulos que pasen el cribado del motor 2 SE RECALIBRAN en el motor 3 con los MISMOS datos de Seki que los calibran en el motor 2 (g_r con la curva inicial, g_l con la tardía), no se copian sus valores. Motivo: Alberto quiere la mejor neurona; con el árbol cambia la carga y copiar valores penaliza al motor 3 por cómo se monta, no por lo que hace. No añade gdl (es el mismo número calibrado con el mismo dato en cada motor). Coste ≤ +8 corridas.

**14.14 Revisión 43: OK a la adenda 4 con condiciones, cumplidas:** adenda 4b congelada (`banco/examen/reglas/20261123-0056-director-fase3-v3-adenda4b.md`, sha ac02142588a69fe5…); D4 puntúa también en el cribado (el banco informa con y sin D4, decide con D4); los supuestos ⚪ del motor 3 (Cm 0,785 µF/cm², Ri 164 Ω·cm, diámetros de microscopía electrónica, Rm despejada con τ ≈ 270–295 ms) irán a la lista de la entrega; **coste máximo de la fase: 252 corridas** (sustituye a 168). El ingeniero mide antes el coste de una corrida del motor 3 para repartir tandas sin agotar memoria en el PC.

**14.15 Dos adendas 4b escritas a la vez** (director ac021425…, matemático 21b8a0c7…), ambas antes de correr nada del motor 3. **Manda la del matemático** (más precisa: g_l ×0,5/×2 alrededor del valor del motor 2; los demás números de módulos con su valor). La del director queda como el mandato que la origina; donde difieran (malla de g_l), vale la del matemático.

**14.16 Fallo encontrado por el ingeniero:** Neurona.estacionario() de full2.js puede no converger sin avisar (B1: −73/−73/−65 mV con residuo de 2–14 pA; B2 bien). Órdenes: el técnico comprueba si afecta al inicio en equilibrio con el sello (3C) y a Seki en la etapa 1, porta el arreglo del motor 3 (Newton amortiguado + rearranque) con error explícito si no converge; el banco no cierra el cribado hasta saberlo; las corridas afectadas se repiten, declaradas como repetición por error de montaje.

**14.17 Revisión 44 (OK al arreglo del estacionario):** Seki, el equilibrio con el sello y la etapa 0 no cambian (soma fijado, siempre convergía); solo cambia el reposo libre de B1: −46,0/−45,8/−62,0 mV (real −60/−62). **Decisión del director, antes de ver la D17 repetida:** D17 arranca de la raíz estable más cercana a −62 mV (mismo criterio que equilibrioSello); si B1 no tiene reposo estable cerca de −62, compite igual y la entrega lo dirá en primer plano. Se informa siempre el reposo libre de cada candidato. El banco lista qué corridas son repetición por error de montaje (fuera del tope).

**14.18 Alcance del error del estacionario (técnico):** el reposo libre viejo era falso en 46 de 332 puntos P 0; 6 de ellos están entre los 201 usados en la etapa 0 y son toda la familia de B1 (B1 incluida). El revisor (rev. 44) y el técnico discrepan sobre si Seki arranca de ese reposo; **decisión del director: ante la duda, se rehace** (error de montaje, fuera del tope): (1) el técnico/banco recalculan umbral y anchura de Seki de esos 6 puntos con full2 864035c0; (2) el matemático rehace la etapa 0 MECÁNICAMENTE con la misma regla (los 2 mejores por LL de Seki, combinaciones distintas); (3) si B1 cambia, las corridas de la etapa 1 de B1 se rehacen con la base nueva. El reposo de −46 mV de B1 (real −60/−62) se dirá en la entrega si B1 sigue.

**14.19 Etapa 0 rehecha mecánicamente (error de montaje):** B1 = Ping, k_a 3,5, τ 3580, TEH1, g_Na 256, g_Kdr 0,1 (la antigua B2); B2 = Ping, k_a 5, τ 1500, TEH1, g_Na 181, **g_Kdr 0,1** (antes 30). Las corridas de la etapa 1 con la antigua B1 (g_Kdr 30) se rehacen con la nueva B2, como repetición por error de montaje. **Aviso para la entrega:** las dos bases llevan g_Kdr ≈ 0 en la zona (Seki no identifica g_Kdr; §14.8); es un supuesto débil y se dirá. Si el ganador sale con g_Kdr 0,1, el banco repite su 3C final también con g_Kdr 30 como sensibilidad (informa, no elige).

**14.20 Motor 3 montado (ingeniero; full3.js bff9ad39, árbol 177 compartimentos; M3-0…M3-4 hechos; MONTAJE OK pedido al revisor).** Decisiones del director: (1) **memoria del PC:** 133–158 MB por proceso → las tandas del motor 3 serán de **≤ 8** (≈ 1,2 GB), no de 16; (2) la malla g_Na × g_Kdr del motor 3 se rehace con Seki (ya previsto en la adenda 4: «g_Na y g_Kdr rehechos con Seki»): la zona es 4,9 veces mayor y las densidades de motor2 no valen; el matemático fija ANTES de correr esa mini-malla (solo Seki, barata) dentro del tope; (3) supuestos ⚪ corregidos por el ingeniero: Cm 1,1955 µF/cm² (no 0,785), τ_m 175–266 ms. Aviso escrito antes: con g_Na 45 la anchura de Seki es 4,1 ms (real ≈ 2,1) y no dispara en la 3C a 50 pA; el motor 3 puede tener problema con la anchura.

**14.21 Pasivo de los 194 terminado (técnico):** 19 convergen, 175 sin solución de verdad (114 V antes salta, 50 ningún sello, 11 ΔV salta); veredicto de la fase 2 igual. **Decisión:** los 19 nuevos son candidatos de pleno derecho: el técnico les calcula Seki (≤ 4 a la vez) y el matemático aplica la etapa 0 mecánicamente; si alguno supera por LL a las bases actuales, entra como base adicional en la etapa 2 (combinaciones) con los módulos que pasen el cribado, ≤ +8 corridas, declarado. No se reinicia la etapa 1. Bases del motor 3 elegidas por el banco: B1-m3 g_Na 58/g_Kdr 10 (en el borde tras la única ampliación; no llega al umbral de Seki) y B2-m3 g_Na 50/g_Kdr 0,1 (umbral −27,8, anchura 2,69 ms).

**14.22 Cribado del motor 2 terminado (banco/registros/fase3/etapa1.md):** los 36 modelos fuera por D17 (disparan en reposo con el ruido de D6; B2 tiene reposo estable en −62,1 pero el ruido la saca; B3 solo en −47,1); en la 3C casi no disparan (D10 mediana 0; D7 casi siempre sin disparo); M3 fuera (pasivo imposible); ningún módulo mejora a M0. **Decisión del director (adenda 5, `banco/examen/reglas/20261123-0318-director-fase3-v3-adenda5.md`, sha ed7c4f788aab2abd…, escrita viendo resultados y declarado):** D17 pasa a puntuar en lugar de excluir, igual para todos; etapa 2 vacía; el final se juega con motor 2 M0 (2 bases), 2 del motor 3 y la referencia de la fase 1. Lectura del director: el motor 2 sale mal parado; las esperanzas están en el motor 3 y en la referencia de la fase 1.

**14.23 Corrección a la adenda 5 (el punto 2 partía de una premisa falsa):** con D17 puntuando (peso 1, como una diana de voltaje, decidido ahora y declarado), en B2 M1 (g_l 0,3 nS, τ_l 5 s) mejora a M0 en +0,42 tras la penalización → por la regla v3 §3 PASA a la etapa 2. Manda la regla: etapa 2 = M1 en B2 con un vecino en g_l; M1v fuera (sin dato leído, no monta). Final: B2-M1, B2-M0 y B3-M0 (motor 2), los 2 del motor 3 y la referencia de la fase 1. El punto 2 de la adenda 5 («etapa 2 vacía») queda anulado.

**14.24 Adenda 5b (revisión 48; `banco/examen/reglas/20261123-0319-director-fase3-v3-adenda5b.md`, sha 0d7bbaf82f3838d1…):** D17 sigue excluyendo; solo si todos los finalistas la fallan pasa a puntuar. Motor 2 en el final como información. El ingeniero revisa la escala del ruido en D17.

**14.25 Ruido mal escalado (ingeniero, informes/ingenieria-ruido-d17.md):** la corriente de ruido fija, calibrada en la meseta con sello (Rin 146 MΩ), da en reposo 12,8 mV de sd en el motor 2 (Rin 1 472 MΩ) y 3,9 en el motor 3; el dato real va al revés (D13/D6 = 0,71). D17 falla por el ruido, no por el reposo. **Decisión del director (pendiente del OK del revisor):** se adopta el ruido de CONDUCTANCIA sináptica, I = η·(E_n − V)/(E_n − V_meseta), igual para TODOS los finalistas (motor 3, motor 2 como información y la referencia de la fase 1 si su banco lo permite; si no, se declara), σ y τ con D6, E_n con D13 (ya gastada), +1 gdl declarado («otra forma del ruido», §14.10). Se decide por método y antes de puntuar el final, sin mirar D17; D17 se informa con los dos ruidos. Lo implementa el técnico en f2lib (sin la variable EN, igual que hoy).

**14.26 Estado para retomar (03:25, límite de uso del director alcanzado):** OK REVISOR al ruido de conductancia (método, 5 condiciones; ver su revisión). Pendiente: el técnico implementa el ruido en f2lib (MONTAJE OK del revisor) → el banco termina el motor 3 (cribado con M0/M1 recalibrado) y corre el final (2 del motor 3 + referencia de la fase 1; motor 2 como información) con D17 excluyente (adenda 5b) → informe final a Alberto con la neurona ganadora, la lista de ⚪ y las órdenes para aplicar el motor real (informes/tecnico-motor-real-f3.md §7) junto con el full2/full3 ganador. PDF pendientes: informes/pdf-pendientes-f3.md.

**14.27 Adenda 5c (ruido de conductancia, condiciones de la revisión 49) congelada:** `banco/examen/reglas/20261123-0325-director-fase3-v3-adenda5c-ruido.md`, sha 88e5db9edbf8489e…. Siguiente: el técnico la implementa y pide MONTAJE OK; luego el banco corre el final.

**14.28 Reposo de los finalistas del motor 3 (banco, 06:0x):** con el ruido de conductancia ningún finalista dispara en reposo (D17 no excluye a nadie). Pero los dos finalistas del motor 3 son de la base B2-m3, cuyo ÚNICO reposo libre estable es −46 mV (real −60/−62); B1-m3 reposa bien (−62,7) y la fase 1 también (−62,9). La regla congelada no puntúa el voltaje de reposo (D17 solo cuenta disparos). Para una Full que va a la red, reposar 16 mV más arriba es grave. **Decisión del director (escrita viendo el cribado, declarado):** (1) B1-m3 M0 entra también al final (14 corridas más), para que el reposo correcto tenga candidato; (2) propongo al revisor una adenda 6: el voltaje de reposo libre (−60/−62, dato de la Full) puntúa como diana de voltaje, igual para todos; el revisor decide si es legítima o si solo se informa. El ganador por la regla congelada se dirá siempre, aunque la adenda 6 cambie la elección.

**14.29 Adenda 6 (reposo puntúa; revisión 52) congelada antes de puntuar el final:** `banco/examen/reglas/20261123-0600-director-fase3-v3-adenda6-reposo.md`, sha 05c8a706810cccba…. Se entrega la ganadora con la adenda 6 y se dice quién ganaba sin ella.

**14.30 Valor de la diana del reposo (adenda 6):** la S2A da −61,8 mV en los ejes (2 células, ±0,8), sin constar si está corregida. **Decisión del director: −61,8 mV ±3, tomada como YA corregida** ⚪. Motivo: coincide con el reposo corregido de la propia Full que ya usábamos (−63 = −50 sin corregir − 13, de la 3B en la fase 1) y con la MISION (≈ −60/−62); la otra lectura (−74,8) chocaría con la 3B de la misma célula y del mismo laboratorio. Sensibilidad (informa, no elige): puntuación también con −74,8. Se dice en la entrega.

**14.31 Final de la competición (banco/registros/fase3/final.md):** gana por puntuación la referencia de la fase 1 (−47,4, con y sin adenda 6), pero es MALA: primer disparo a 2 ms (real 0,17 s), 39 disparos (real 8), sin pausa, meseta −28,7 (real −23,6), E_n −101,8 ⚪. El motor 3 B1-m3 M0 (−56,8) acierta reposo (−62,6), meseta (−23,9), antes (−45,3), deriva, pausa y 0 en reposo, pero NO DISPARA nunca en la 3C (máximo sin disparo −19,9, real −17,6): su zona es poco excitable (en Seki umbral −21 frente a −36; g_Na en el borde de la malla). B2-m3 queda fuera (pasivo imposible en dos escalones) y reposa a −46. **Lectura del director:** ninguno es entregable como «la mejor Full posible»; el motor 3 tiene la parte lenta y pasiva bien y le falta excitabilidad en la zona. **Decisión (orden de Alberto §14.10: si no funciona, otro motor):** ronda 3b sobre el motor 3: (1) la sensibilidad ya declarada «Para solo en el tronco» (concentra el sodio; adenda 4) y (2) ampliar la malla de g_Na de la combinación B1-m3 por encima de 58, con regla escrita antes por el matemático y revisada; el ingeniero comprueba sin simular por qué la zona de 60 compartimentos no llega al umbral. Se compara con la misma puntuación (con adenda 6).

**14.32 Adenda 7 (ronda 3b; matemático, sha 9da78d37…):** de acuerdo con su lectura (solo las 2 combinaciones de las bases; no se reabren las otras 14). Tope: acepto pasar de 252 + 14 si hace falta (orden de Alberto §14.10); el banco lleva la cuenta y se declara en la entrega.

**14.33 Qué se entrega (condición 1 del revisor sobre la adenda 7), escrito antes de correr la 3b:** `banco/examen/reglas/20261123-0647-director-fase3-entrega.md`, sha 881a0b7a830b4e8c…: el ganador por la regla, con sus fallos en primer plano; si falla el número de disparos (D10 fuera de 4–16) o el retraso del primer disparo (fuera de 0,05–0,5 s), se entrega como «mejor hasta ahora» y se abre otra ronda.

**14.34 Diagnóstico del ingeniero (informes/ingenieria-motor3-excitabilidad.md), escrito antes de ver la 3b:** no es la geometría; con s TEH1 y h∞ de Ping solo queda 1,8 % de sodio disponible a −45 y ≈ 0 a −24, así que con P 0 la meseta no puede disparar con ningún reparto ni con g_Na ×2 (más g_Na lleva la ventana al reposo y se cae D17; «solo tronco» no ayuda). Predice que la 3b no dará disparos. **Decisión:** la 3b sigue (ya lanzada, barata, y comprueba la predicción). En paralelo, adenda 8 del matemático (escrita antes de correr): malla de Seki del motor 3 en las combinaciones con s de Wang y h∞ de O'Dowd (dentro de la mezcla declarada de la fase 2; 0 gdl nuevos salvo la elección de combinación ya contada en ln 30), P «wang» como sensibilidad; los 2 mejores por Seki a la 3C; misma puntuación y criterio de entrega (§14.33).

**14.35 Adenda 8 vs 8b (penalización + ln 8):** el revisor (rev. 54) aprobó la 8 con + ln 8 por elegir la ronda tras ver el final y la llamó «honrada»; la 8b la retiraba. **Decisión del director: se MANTIENE + ln 8** para los modelos de la ronda 3c (criterio conservador: la ronda se abrió viendo el final). El resto de la 8b (ln 31, criterio de entrega §14.33) vale.

**14.36 Corrige el §14.35:** el revisor (rev. 54, apartado 8b) razona mejor: la única elección hecha mirando la 3C es binaria (abrir o no la familia de la ronda 3c) → **+ ln 2** para los modelos de la 3c, no ln 8 ni 0. Lo adopto; el matemático lo deja en una nota congelada antes de puntuar.

**14.37 Ronda 3c, comprobación de candidatos:** ninguno de los 8 mejores por Seki pasa (pasivo imposible a 40 pA en casi todos; en 4 ya a 50). Los que tienen reposo lo tienen bien (−62,1…−62,9). **Límite del director:** se comprueban solo los 7 siguientes (una tanda); si ninguno pasa, la 3c se cierra «sin candidatos» y se informa. Motivo: coste (más de 1 h por tanda del árbol) y la 3b ya tiene 2 finalistas.

**14.38 Ronda 3c cerrada sin candidatos:** en los 15 comprobados, el ajuste pasivo es imposible a 40 pA (las curvas del sodio con más disponibilidad hacen la célula demasiado conductora o inestable para dar ΔV 21,75 con 40 pA). Queda la 3b (2 finalistas, final 3C en marcha).

**14.39 Ronda 3b puntuada:** gana otra vez la fase 1 (−47,4); los finalistas del motor 3 con «solo tronco» y g_Na 110–120 no disparan nunca en la 3C (0 en 240 semillas; reposo −63,3). Por el criterio de entrega (§14.33): la fase 1 falla D10 (39 frente a 4–16) y D7 (2 ms) → se entrega como «mejor hasta ahora» y se abre otra ronda. **Diagnóstico de conjunto (director):** el motor 3 tiene bien lo lento, pero con las curvas de sodio medidas o (a) la meseta de −24 mV no puede disparar (sodio inactivado) o (b) si se le da más sodio disponible, el pasivo de la 3C con 40 pA se hace imposible. Es la misma tensión de la fase 2. **Siguiente:** junta corta de biólogo, ingeniero y matemático (sin simular) para proponer el diseño de la ronda 4, ordenado por base biológica; el director elige con los datos y se escribe su regla antes de correr.

**14.40 Ronda 4 (decisión del director):** dos propuestas sin simular: (A, ingeniero, informes/ingenieria-ronda4.md) zona de disparo DISTAL (≥ 200 µm por el cable; sensibilidades 150 y 250), donde la meseta local de la 3C es ≈ −36,5 mV y con O'Dowd × Wang hay ~45× más sodio disponible y la mitad de ventana antes del escalón; 0 números nuevos de canal (es geometría del conectoma + curvas ya en la mezcla); (B, biólogo, informes/biologia-ronda4.md) variante de Para propia de la LN con activación −20 e inactivación −35 (⚪ hasta que el investigador traiga Olson 2008 / Lin 2009). **Elijo A como ronda 4 principal** (menos supuestos, mecanismo físico, predicciones escritas: pasivo posible, disparos en la meseta pequeños en el soma, primer disparo > 50 ms). **B entra como variante en la misma ronda solo si el investigador trae datos medidos; si no, queda como ronda 5.** Ruido de conductancia sináptica en ramas (opción 2 del biólogo) como sensibilidad sobre el ganador. Riesgo declarado: altura del disparo en el soma (D14). Tope: autorizo hasta 350 corridas en la fase (declarado). El ingeniero monta la zona distal (MONTAJE OK del revisor); el matemático escribe la adenda 9 antes de correr.

**14.41 Variantes de Para medidas (investigador, lecturas/fase3-variantes-para.md; Olson 2008 Tabla 1 🟢):** 33 variantes en ovocito con TipE; activación V½ −47,7…−6,7, inactivación V½ −66,4…−32,1. Existe la variante que pedía el biólogo: **DmNav15, activación −11,4 (k 7,3), inactivación −34,9 (k 5,5)**, sin persistente señalada. **Decisión:** la opción B entra en la ronda 4 como variante, con DmNav15 elegida ANTES de simular por el criterio escrito del biólogo («activación e inactivación las dos a la derecha»; es la única que lo cumple sin persistente); 🟡 (ovocito, no LN). Combinable con la zona distal y con la zona actual. El matemático lo añade en una adenda 9b antes de correr, con su coste en gdl.

**14.42 Revisión 55 (OK a la adenda 9 con 2 cambios), aceptados:** (1) toda la ronda 4 paga + ln 2 + ln 3 = 1,79 (la distancia de 200 µm también se eligió mirando la 3C); (2) si gana la zona distal, la entrega dirá en primer plano que su posición (~200 µm) es una hipótesis ⚪ elegida por cálculo para que la meseta pueda disparar, sin dato anatómico: lo más parecido a un parche de esta fase.

**14.43 Revisión 56:** 9a OK; 9b OK con **+ ln 33** para la variante DmNav15 (no ln 2) y el aviso TipE/TEH1 en primer plano. Lo acepto: la elección de la variante se hizo con la lista completa a la vista, y el criterio más conservador es el del revisor.

**14.44 Ronda 4, malla distal (banco):** a 200 µm con O'Dowd × Wang el umbral de Seki sale en −36 (como el real), pero el disparo llega PEQUEÑO al soma y la anchura de Seki no se puede medir (término al suelo −4,1); muchos puntos empatan. **Desempate (decidido por el director viendo el empate, declarado ⚪):** umbral más cercano a −36, y si persiste, menor g_Na (menos sodio). 150 µm: O'Dowd × Wang 25/30 (−36,1); Ping × TEH1 80/10 (−31,1). 250 µm: malo (−3,5). Aviso para la entrega: con la zona distal, la anchura del disparo en el soma no reproduce Seki (disparo pequeño en el soma), lo que el ingeniero predijo y el riesgo D14.

**14.45 DmNav15 sin candidatos:** zona actual, pasivo imposible en todos; zona distal 200 µm, 60 puntos y ninguno dispara en Seki. La variante de Para queda descartada en esta ronda. Siguen los filtros de los 14 candidatos de la zona distal con O'Dowd × Wang (el PC corre 1 a la vez ahora).

**14.46 Hito: primer motor 3 que dispara en la Fig. 3C** (ronda 4, zona distal 200 µm, O'Dowd × Wang; 1 disparo a ≈ 0,2 s; real: 8 disparos, el primero a 0,17 s). Final en espera de la M3-3 (paso de tiempo) del ingeniero.

**14.47 Ronda 4 puntuada (banco/registros/fase3/final.md):** gana otra vez la fase 1 (−47,4) → «mejor hasta ahora» (§14.33: D10 39 y D7 2 ms fuera). El mejor del motor 3 sube a −52,2 (antes −56,3): zona distal 200 µm, O'Dowd × Wang, g_Na 60, g_Kdr 30, g_r 3; acierta el primer disparo (0,202 s; real 0,169), el reposo (−62,9), la meseta y 0 en reposo; falla: 1 solo disparo (real 8, sin pausa ni tardíos) y disparo pequeño en el soma (D14 ≈ 1,4 mV). DmNav15 y las sensibilidades 150/250 no entran. ≈ 330 corridas.
**Ronda 5 (decisión del director, orden de Alberto §14.10):** sobre el mejor del motor 3 (r4 60/30): (1) **ruido sináptico de conductancias** (ACh + GABA) en las ramas en lugar de la corriente OU en el soma (opción 2 del biólogo: el IPSP desinactiva el sodio en la meseta y da disparos de rebote; 0 números de canal; recalibrado con D6/D13, que ya están gastados); (2) **sodio que conduce a lo largo de las neuritas primarias** (segunda variante del ingeniero, para D14), como variante. Regla (adenda 10) del matemático antes de correr; montaje del ingeniero (ruido sináptico) y del técnico; revisor. **Tope ampliado a 450 corridas** (declarado).

**14.48 Ronda 5 puntuada:** R (ruido sináptico) fuera por D2 (dispara antes del escalón); C y RC sin candidatos (pasivo imposible). Gana otra vez la fase 1 → «mejor hasta ahora». El mejor del motor 3 sigue siendo el de la ronda 4 (−52,2). **Decisión del director:** antes de abrir más rondas, junta de evaluación (biólogo, ingeniero, matemático; sin simular): ¿queda alguna vía con base en datos que pueda dar los 8 disparos con pausa y tardíos sin romper lo que ya se acierta? Si no la hay, se prepara la entrega honesta (informe final) con el criterio §14.33 y la recomendación de pedir datos al laboratorio de Wilson.

**14.49 Junta de evaluación (biólogo, ingeniero, matemático; informes/*-junta-final.md).** Biólogo: no queda vía con datos de mosca, salvo τ_s 10 s (⚪). Matemático: información casi agotada; recomienda entregar con prueba en red. Ingeniero (con 2 pruebas cortas): el r4 da 1 disparo por **bloqueo por despolarización** de la zona distal (h ≈ 0,06 a −23 mV) por falta de potasio no inactivante; NO es s ni A; con más Shab (g_Kdr 90–150 nS/pF, el r4 quedó en el BORDE de su malla en 30; la SIZ de Gunay lleva ≈ 390) da 2–7 disparos y el pasivo sigue posible. **Decisión del director: ronda 6, la ÚLTIMA,** corta (≈ 25 corridas): g_Kdr {60, 90, 150, 250} en la zona distal, g_Na recalibrado por Seki, mismos filtros, final de los 2 mejores; tiene base (borde de malla + dato de Gunay). **Criterio de cierre escrito ahora:** si en la mayoría de semillas no hay al menos un disparo después de 0,5 s, se cierra con la entrega honesta. τ_s 10 s (biólogo) NO se prueba (sin dato en insectos). Gane quien gane, después: prueba en la red de los dos candidatos (X4, solo informa), examen sellado (solo informa), informe final y correo a Wilson.

**14.50 Revisión 62: OK a la adenda 11 (ronda 6) con corrección:** g_r se recalibra con Seki en los 2 finalistas (adenda 11a, `banco/examen/reglas/20261123-1518-director-fase3-v3-adenda11a.md`, sha e88de184934112dd…; 22 corridas).

**14.51 Dos adendas 11a escritas a la vez** (director e88de184…, matemático 08974268…), con el mismo contenido (g_r recalibrado en los 2 finalistas; 22 corridas). Las dos valen; si difieren en algún detalle, manda la del matemático (como en §14.15).

**14.52 PAUSA por orden de Alberto (23/11 17:30): se retoma el jueves 26/11 a las 7:05.** Estado para retomar:
- Ronda 6 (la última): malla y filtros hechos; finalistas g_Na 60 / g_Kdr 90 y g_Na 60 / g_Kdr 60 (zona distal 200 µm, O'Dowd×Wang). Curva de Seki del 60/60 hecha; la del 60/90 seguía en el PC (correr_r6_curvas.log) y terminará sola; NO se ha lanzado nada más.
- Al retomar: (1) banco: fijar g_r de los 2 finalistas (adenda 11a), lanzar su final (16 corridas), puntuar con final.js (preset motor3_r6, penalización 17,11) y aplicar el criterio de cierre (F con intervalo binomial) y el §14.33; (2) después, sin más rondas: prueba en red de los candidatos (X4, solo informa), examen sellado (solo informa), informe final a Alberto con la lista de ⚪ y la cuenta total de modelos, aplicar el motor real (órdenes en informes/tecnico-motor-real-f3.md §7, lo hace Alberto) y correo a Wilson (datos en informes/biologia-junta-final.md y matematicas-junta-final.md).
- Agentes: ninguno trabajando; ids en .sync/ids-sesion.txt (banco ac81800b458d885e8, ingeniero aafd5e1a80e868366, matemático a34e9620817cdff57, revisor a03e328766e0d5d17, biólogo a088c61e6383f803b, técnico acfe855b906e41fdf, investigador a5fa7a5524520ba69).

### §14.53 · Cierre de la ronda 6 (26/11, director)
- Final r6 terminado (16 corridas, FIN 16:36). Puntuado por el banco: ver `banco/registros/fase3/final.md` §Ronda 6.
- F: 60/90 = 0/180 [0–0,021]; 60/60 = 23/240 = 0,096 [0,065–0,140]. F < 0,5 → se cierra la búsqueda (adenda 11: sin más rondas).
- Gana por la regla la fase 1 (−47,36), que se entrega como «mejor hasta ahora» (§14.33: D10 39 frente a 8; primer disparo 0,002 s frente a 0,169 s).
- Mejor motor 3: r4 200 µm 60/30 g_r 3 (−52,24): acierta lo lento (reposo, meseta, D7) y falla el tren de disparos.
- Siguiente: informe de entrega a Alberto; prueba en red y examen sellado, solo informativos.

### §14.54 · Prueba en red, examen e informe de entrega (26/11, director)
- X4 (banco/registros/fase3/x4.md): 0 de 8 Full cumplen en los dos candidatos. Fase 1: 18–47 / 92–328 Hz (mismo patrón que la Full actual, 26–46 / 105–291). Motor 3: mudo (bloqueo por despolarización con la entrada de la red).
- Examen sellado, fase 1: aprueba X2 y suspende R1 (autocorrelación). Motor 3: 6 corridas en curso.
- Entrega: informes/ENTREGA-FULL.md (corregido con los 17 puntos del revisor) e informes/entrega-5-datos-y-pdf.md. Recomendación: integrar la fase 1 como «mejor hasta ahora».
