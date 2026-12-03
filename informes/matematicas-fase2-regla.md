# Fase 2 (motor dedicado de la Full): regla de decisión, regla de parches y dinámica — v2 del matemático para el director

**v2 (22/11/2026 12:55).** Aplica las correcciones 1, 2, 3, 4 y 6 de la revisión 33 (`informes/revision-33-fase2-regla.md`), las decisiones del director del PLAN §13.6 (A, B, E y Q10) y la recomendación R1 (referencia «casi buena»), además de R2 y de los menores del §2.2.9 de la revisión. La corrección 6 queda en BORRADOR: el texto final del §5.5 lo firman el banco y el director tras el certificado del banco. Borrador anterior en `matematicas-fase2-regla.md.bak-20261122-1253`.

**Independencia (PLAN §13.5).** El matemático queda FUERA de todo lo del examen sellado, de la lista de parches y de cualquier margen nuevo. En esta v2 solo hay márgenes que vienen de la revisión 33 o del director, y lo marco en cada caso. La P4 queda marcada «escrita con el examen visto».

*v1: matemático del Equipo Full, 22/11/2026 12:45.*

*Texto de la v1:* Escrito ANTES de que se mida nada con el motor dedicado (no existe aún). Base: `PLAN.md` §12.30–§13, `FINAL.md`, mis informes `matematicas-contabilidad.md`, `-criterios.md` y `-dinamica.md`, la regla `banco/examen/reglas/20261122-032237-director-criterio-global.md`, `lecturas/sodio-neuronas.md`, `sodio-inactivacion-lenta.md`, `sodio-disponibilidad.md`, Seki 2010 (Tabla 1) y `figuras/bm3C.json`. Cuentas: `matematicas/fase2_dinamica.py` (curvas de Boltzmann, regla del umbral de Platkiewicz y Brette, y un Poisson de tasa decreciente; NO simula el motor).*

**Siglas:** HH = Hodgkin-Huxley (corrientes con compuertas que dependen del voltaje y del tiempo) · m, h, s = activación, inactivación rápida e inactivación lenta del sodio · Kdr = potasio rectificador retardado (Shab) · KCa = potasio activado por calcio (pieza A) · NaP = sodio persistente · gdl = grados de libertad (números fijados mirando datos) · CAL / COMP = diana de calibración / de comprobación · OU = ruido «con memoria» (Ornstein-Uhlenbeck) · θ = umbral · k_a = pendiente de la activación del sodio · k_h, k_s = pendientes de h∞ y s∞ · log-prob = logaritmo de la probabilidad del dato real bajo el modelo.

**AVISO DE INDEPENDENCIA (importante).** Al preparar esto abrí `banco/examen/X2.md`, `X5.md` y `R1.md`, que eran «solo banco y director» (no abrí los `.json` ni los guiones). Conozco, por tanto, las cifras del examen sellado. Consecuencias que asumo: (1) la parte del examen (§5.5) es solo de PROCEDIMIENTO: usa las medidas que el lector definió, sin umbrales numéricos elegidos por mí; (2) el revisor debe comprobar que nada de esta regla está hecho a medida de esas cifras; (3) yo no propongo ni elijo valores de parches (§5). Lo declaro también en el DIARIO.

---

## 0. En ocho líneas (v2)

1. **Números del motor dedicado en cuatro clases:**
   - medidos: entran fijos;
   - recalibrados con el MISMO dato que ya se gastó: no gastan nada nuevo;
   - nuevos: ahora 1 (g_Kdr), porque el acoplamiento lo fija la anatomía;
   - sin dato: se recorre su margen y NUNCA se calibran.
2. **Calibración conjunta con 3 datos:**
   - densidad de sodio ← umbral de Seki;
   - serie medida de la s, elegida en un conjunto CERRADO de 3 ← D7 (corrección 2);
   - A (cac + BK, §13.6) ← curva inicial de Seki, dentro de 1–8 nS.
   - Admisión por log-prob (mejor − 2).
3. **Comprobación con la 3C:**
   - deciden D8, D9, D10, D11, D12, D15, DD, D17 y el recuento de 1,025–2,07 s (R2);
   - criterio global («una semilla hace de real» sobre la mezcla), y además **«cumple» exige cumplir en ≥ 1/3 de la sub-malla central** (corrección 3).
4. **Potencia antes de decidir, con dos referencias que deben SUSPENDER:** el motor de la fase 1 (falla gordo) y el motor dedicado con UNA sola s (referencia «casi buena», R1).
5. **El motor dedicado NO basta** si no se puede calibrar, si falla las exigidas o si la mezcla suspende tras una única repetición. Como mucho una revisión estructural, y solo por una razón independiente de la 3C.
6. **Parches:**
   - se cuentan en gdl (§5.2, contabilidad: sigue siendo mía);
   - la lista, su orden y qué diana se come cada uno los escriben el director y el biólogo (corrección 5);
   - los juzga el examen sellado, cuyo procedimiento firman el banco y el director (§5.5 en borrador).
7. **Dinámica (sin cambios):**
   - la disponibilidad del sodio (h·s) baja a dos velocidades;
   - el bloqueo se cruza por una Hopf SUBcrítica;
   - el ruido saca disparos sueltos cerca de esa frontera.
8. **Dos avisos escritos antes de probar:**
   - D11 exige que la conductancia total crezca ≥ 1,3–2,8 veces entre −23,6 y −17,6 mV;
   - una sola s no da a la vez el desplazamiento de Seki a los 2 s y los tardíos de la 3C.

---

## 1. Qué números se permiten y con qué dato se fija cada uno

### 1.1 Clase M — medidos: entran fijos y no gastan nada

- **Sodio, inactivación rápida h∞:** O'Dowd y Aldrich 1988, silvestre, V½ −40, k 6,0 🟢. Variantes declaradas: una célula −48/5,9 🟢 y DUM −41/9,7 (préstamo de cucaracha).
- **Sodio, τ_h:** caída 2,8 · 1,2 · 0,8 · 0,5 ms a −30 · −20 · −10 · 0 mV; recuperación 4,6 ms a −70 🟢.
- **Sodio, activación:** O'Dowd ≈ −25 / 3–5 🟡 (lectura gruesa) y DUM −21,5 / 4,3 🟢. E_Na +47 🟢.
- **Inactivación lenta, s∞:** tres series medidas, que forman el conjunto CERRADO de R5:
  - Wang 2013 DmNav9-1, −44,5/5,6 🟢 (ovocito);
  - Wang + TEH1, −60,2/5,0 🟢 (ovocito);
  - DUM lenta, −70/10,5 🟢 (cucaracha).
- **Recuperación de s:** 0,23 s (81 %) y 5,1 s (19 %) 🟢 (Wang).
- **E (Shaker), decisión del director (§13.6):**
  - 0,041 nS/pF en el CUERPO, donde se midió 🟡;
  - en la zona de disparo, margen F {0; 0,041 nS/pF} ⚪ (del director);
  - k de inactivación 11 (centro de 9–13, Ryglewski y Duch Fig. 3F 🟡), en lugar del 5 sin origen.
- **E_K** por Nernst con las soluciones.
- **Capacidades** 13,5 / 581 pF y τ 66 ms (decisiones en vigor; τ prestada ⚪). **Tallo** 51 MΩ [32–82] por la anatomía (ingeniero, PLAN §13.4).
- **Q10, decisión del director (§13.6), una sola opción fijada ahora:**
  - se corrige solo la fuente cuya temperatura difiera más de 2 °C de 22 °C, con Q10 3 en las compuertas y 1,5 en las conductancias (valores de libro ⚪);
  - cambiarlo después mirando resultados cuesta ln 2 gdl.

**Regla de las variantes medidas.** Si de un canal hay varias series medidas, se declaran TODAS antes de correr y entran como margen (clase F). Si se quiere una sola, se elige por un criterio fijado antes (*Drosophila* > insecto > otro; neurona adulta > cultivo de embrión > ovocito), nunca por el resultado. La única excepción es la s, que se elige con D7 dentro de su conjunto cerrado (R5), como en la v3b.

### 1.2 Clase R — recalibración con el MISMO dato ya gastado (misma cantidad física; no gasta gdl nuevo)

El motor cambia, así que lo calibrado hay que rehacerlo, pero con el mismo dato y para la misma cantidad. Es el precedente de D7 en la v3b.

| # | Cantidad | Dato | Nota |
|---|---|---|---|
| R1 | Sello Rs | D1 (−45,3) | igual que antes |
| R2 | g_fuga y E_fuga | ΔV 21,75 mV (R de cuerda ≈ 613 MΩ a 50 pA; margen −7 % por I·Ra) | g_fuga = 1/R − Σ g_canales(V) en los puntos de trabajo. **Condición física: g_fuga ≥ 0.** Si sale negativa, esa combinación es imposible y se tira; no se toca nada para arreglarla |
| R3 | OU: memoria y amplitud | D6 | se rehace porque las conductancias activas cambian el filtrado en la meseta |
| R4 | g_Na en la zona de disparo | Seki Tabla 1, media del umbral (−22,2 sin corregir → −36,0) | es la «θ0» de antes en forma HH. Sigue con el aviso: n = 4, «Full = célula media» ⚪ |
| R5 | **Serie de la s, elegida en el conjunto CERRADO {Wang DmNav9-1 · Wang + TEH1 · DUM lenta}** (corrección 2) | D7 (0,169 s) | La MISMA calibración que la v3b (D7 = disponibilidad del sodio a −45): una elección discreta entre 3 series medidas, ln 3 ≈ 1,1 gdl, declarados. **No es una V½ continua:** interpolar entre series no es una curva medida. Una V½ continua contaría como 1 gdl nuevo de clase N, y no se propone. Prohibido usar D7 para nada más |
| R6 | g de A (cac + BK/slo, en zona de disparo y cuerpo; decisión del director §13.6) | Seki Fig. 2, curva inicial, regla v6d sin cambios | dentro del margen 1–8 nS de la fase 1. Se mantiene la decisión de Alberto (MISION §3) |

**R4, R5 y R6 se calibran JUNTAS:**
- malla: g_Na continua × las 3 series de la s × A en 1–8 nS, contra sus 3 datos, con la log-prob conjunta;
- admisibles = las que quedan a menos de 2 de la mejor; así D7 no vuelve a fijar dos cosas a la vez (contabilidad §2.1);
- si las admisibles se amontonan en un borde de la malla continua, se amplía UNA vez (ampliación escrita antes) y se informa.

**El sodio persistente P no se calibra** (está en la clase F). Si con P alto D7 no se puede cumplir, eso se ve aquí, en la calibración conjunta: esas combinaciones salen «no admisibles», y es un resultado que se informa, no un motivo para quitar el valor (corrección 1).

### 1.3 Clase N — dato nuevo (corrección 4: ahora 1 gdl nuevo)

| # | Cantidad | Dato | Condición |
|---|---|---|---|
| N1 | g_Kdr (Shab) en la zona de disparo | Seki Tabla 1: anchura a media altura 2,12 ± 0,40 ms, primer disparo sobre el umbral, medida en el soma del modelo con el protocolo X1 | Vale porque el acoplamiento lo fija la anatomía (tallo 51 MΩ). Se informa además cómo se mueve con el tallo en 32 y 82 MΩ. Si el margen de g_Kdr cambia de forma apreciable dentro de [32–82], se escribe «g_Kdr depende del tallo» |

**N2 retirado (corrección 4):**
- el acoplamiento cuerpo–zona de disparo lo fija la anatomía (tallo 51 MΩ [32–82], PLAN §13.4), así que D14 NO calibra nada;
- D14 queda como **comprobación débil y como COTA INFERIOR** (puede estar recortada por la pluma; está «SIN APROBAR» en `tabla-dianas.md` §4): cumple si la altura del modelo en el soma es ≥ la de D14 menos su error;
- sigue como comprobación el COCIENTE «altura de los tardíos / altura de los primeros» (§6.6, P1).

**Total de la fase 2:**
- 5 recalibrados continuos con datos ya gastados (R1, R2, R3, R4, R6, contando sello y fuga como antes);
- R5 discreto (ln 3);
- 1 nuevo (N1);
- en total, **≈ 7–8 gdl**, frente a los ≈ 10 de la fase 1.

**Elecciones estructurales (menor de la revisión 33).** No están en esa cuenta: una o dos componentes de s, el sitio de la zona de disparo, el Q10, Shal sí o no, y E en la zona de disparo. Todas se fijan antes de correr, por el director, o van como margen. **Si alguna se decide después de ver la 3C, suma ln k** (k = número de alternativas).

### 1.4 Clase F — sin dato: se recorre el margen y NUNCA se calibra

Márgenes de la v1 que no tocan el examen:
- **τ de entrada de s entre −45 y −20 mV**, medida solo a −10 mV en ovocito (3,58 s): {0,5; 1,5; 3,58; 10} s;
- **k_a** {3,5; 4,3; 5};
- **s con una o dos componentes** (§6.5): fracciones 81/19 % de Wang; las velocidades de entrada no están medidas.

Márgenes que vienen de la revisión 33 o del director (no son márgenes nuevos míos):
- **Fracción persistente P {0; 0,10; 0,205} (corrección 1):** los valores MEDIDOS. 0,10 es DmNav9-1, el mismo canal de la s de Wang 🟢; 0,205 ± 0,024 es la motoneurona aCC/RP2 de embrión in situ 🟢 (Lin 2009); 0 es la referencia sin persistente. Retiro el recorte {0; 0,015; 0,05} de la v1: estaba elegido mirando D7 (resultado de H12), y eso es un parche disfrazado.
- **B (KCNQ) {0; 0,125 nS}:** del director (§13.6), nunca calibrada.
- **E en la zona de disparo {0; 0,041 nS/pF}:** del director (§13.6).
- **Otros sin dato:** cinética de Kdr si no hay una serie de *Drosophila*; bomba (apagada en el caso principal); τ del calcio (150 ms ⚪).

**Cómo se evita contar dos veces el sodio persistente (corrección 1):**
- **P es una fracción del MISMO canal Para,** con la misma g_Na y la misma activación m: I_Na = g_Na·m³·[P + (1 − P)·h·s]·(V − E_Na). Es la forma única ya aprobada en el §12.37.
- La **corriente de ventana** de la parte transitoria, g_Na·m³·(1 − P)·h·s, sale sola de las curvas medidas. No es un número aparte y no se suma a P.
- **Está prohibido** poner a la vez P > 0 y una pieza NaP separada con su propia g (al estilo H13). Si se quiere esa pieza, P = 0 en la ecuación de Para.
- **Comprobación de montaje:** a −23,6 mV, en estado estacionario, la corriente de sodio debe ser la suma de esas dos partes y nada más.

**Qué márgenes van a la mezcla principal y cuál es su valor central.**
- Ahora hay 6 márgenes F (τ_s, k_a, una o dos s, P, B y E en la zona de disparo).
- El tope de la v1 (3 márgenes de 3 valores) ya no lo cumplen todos juntos: 4 × 3 × 2 × 3 × 2 × 2 = 288 combinaciones × admisibles × 3 corrientes.
- **Esa elección (qué márgenes van a la mezcla y cuál es la sub-malla central de cada uno) es una elección de márgenes, y quedo fuera:** la escribe el director antes de correr y no se cambia después.
- Lo que sí aporto, por potencia y coste:
  - cada margen que entra en la mezcla la ensancha y le quita potencia (§3.5);
  - con 288 combinaciones, la prueba de potencia del §3.5 tiene que hacerse con la mezcla REAL que se use, no con una más pequeña;
  - si el coste obliga, lo que no entre va en un valor central declarado ANTES, con su sensibilidad como información.

### 1.5 Prohibido

- Calibrar nada con D8–D16, DD, D15, D17 ni el recuento de 1,025–2,07 s.
- Calibrar con lo gastado de Seki: la tardía, el patrón de ráfaga y la deriva.
- Recortar un margen medido porque una diana falla (corrección 1).
- Lo de Seki que nadie ha usado (adaptación 88,3 ± 8,4 %, acomodación de altura 81,4 ± 13,9 %, Rin 0,74 GΩ, altura 54,3 mV) solo vale como **comprobación débil**: no decide sola, porque «NP2426_class1 ≈ Full» es el supuesto más frágil.

---

## 2. Dianas vivas de la 3C y su papel

### 2.1 Deciden (criterio global, §3)

| Diana | Real | Por qué decide |
|---|---|---|
| D8 disparos en 0,5–1 s | 3 | tren temprano |
| D9 disparos después de 2 s | 4 | disparos tardíos (el fallo de siempre) |
| D10 total | 8 | cuenta débil (§2.3 de criterios), pero entra |
| D11 máximo sin disparo | −17,6 (t 1,43 s) | bloqueo: el umbral sube con el voltaje (§6.4 C5) |
| D12 voltaje antes de los tardíos − meseta | 0,67 | disparo por el ruido frente a disparo por subida lenta |
| D15 tras quitar la corriente (3 valores) | −44,9 · −46,1 · −45,9 | corriente lenta sí o no. Ya decidió en H12 v3 y en H13 v3: está VISTA (no ciega), aunque nunca calibró nada |
| DD deriva con disparos | −0,046 mV/s (±0,15) | comprobación declarada en el §12.49 |
| D17 reposo sin sello | −60/−62 mV, 0 Hz | una célula HH puede disparar sola en reposo: aquí se vigila |
| Recuento en 1,025–2,07 s (R2 del revisor, aceptada) | 0 | era COMP en la tabla. No penaliza a un modelo de tasa suave (su intervalo incluye el 0, §2.3), pero sí a uno que dispara seguido (la fase 1 daba 3–14) |
| D14 altura del disparo en el soma (corrección 4) | 27,5–30,7 mV | comprobación DÉBIL y solo como COTA INFERIOR (posible recorte de la pluma; sin aprobar) |

### 2.2 Solo información

- D16 (no es independiente de D7–D10).
- D13: ruido antes del escalón; ya se miró en H7d y no está ciega.
- D5: gastada y sin potencia.
- D2: trivial.
- Las comprobaciones débiles de Seki del §1.5.

### 2.3 La «pausa» de 1–2 s NO tiene potencia (cuenta nueva)

Ajusto a los 8 disparos reales un Poisson con una tasa que baja de forma suave, a·e^(−t/τ) (máxima verosimilitud: a 2,7 /s, τ 3,7 s). Sale lo siguiente:
- P(0 disparos en 1,01–2,0 s) = **0,17**;
- P(algún hueco ≥ 1,08 s) = **0,85**;
- frente a una tasa CONSTANTE, la log-verosimilitud solo mejora 0,8: con 8 disparos ni siquiera se distingue con seguridad una tasa que baja de una constante.

**Conclusión: con 8 disparos, «ráfaga + pausa + sueltos» es estadísticamente compatible con UNA tasa que baja de forma suave.** No hace falta un mecanismo propio para la pausa, y la pausa sola no hunde a un candidato frente a un modelo de tasa suave. En la v2 se conserva como recuento dentro del criterio global (R2, §2.1): ahí no castiga la tasa suave y sí el disparo seguido. (Es una cuenta sobre la potencia de la diana; no ajusta nada del modelo.)

### 2.4 Lo que no es ciego (para el informe a Alberto)

D8–D16 se han mirado ≥ 4 veces y guiaron la elección de hipótesis: valen ≈ 6 comprobaciones efectivas. El informe dirá cuántos diseños se probaron contra ellas: en la fase 1, ≈ 8 hipótesis (H1, H7, H8, H10, H11, H12a, H12b, H13); el motor dedicado es el diseño número ≈ 9.

---

## 3. Criterio de «cumple» (el de la regla 032237, concretado para la fase 2)

1. **Exigidas previas.** Si falla una, no se puntúa nada:
   - D1 y D3 exactas por construcción;
   - D4 (V a 30, 50 y 100 ms) dentro de ±1,5 mV (el margen de I·Ra);
   - D17;
   - g_fuga ≥ 0;
   - numérica: con dt/2, los tiempos de disparo cambian ≤ 0,5 ms y el recuento es igual en ≥ 95 % de las semillas;
   - 10 s a −62 mV sin corriente sin ningún disparo.
2. **Admisión (calibración, §1.2).** Log-prob conjunta (Seki T1, D7, Seki F2 inicial) ≥ la mejor − 2. Si no queda ninguna admisible, el motor no se puede calibrar (§4a).
3. **Veredicto.**
   - Se juzga la **MEZCLA** de admisibles × márgenes F × 40/50/60 pA, con pesos iguales fijados antes.
   - Semillas: 30 comunes en exploración y 100 en el candidato final.
   - **«Una semilla hace de real»:** CUMPLE si los fallos de la real ≤ p95 de la distribución de fallos del modelo contra sí mismo.
   - Por diana se da el rango de la real (p-valor), no solo ✔/✘.
   - **Condición de la sub-malla CENTRAL (corrección 3; la tenían H12 v3 y H13 v3):**
     - «CUMPLE» exige, además del aprobado de la mezcla, que se cumpla por separado en **≥ 1/3 de las combinaciones de la sub-malla central** de los márgenes F;
     - si solo cumple en los extremos de los márgenes, el veredicto es «compatible solo en el borde», nunca «cumple»;
     - la sub-malla central la declara el director ANTES de correr (§1.4; yo quedo fuera de los márgenes);
     - con esto se cierra el aprobado por ANCHURA: una mezcla ancha puede pasar «una semilla hace de real» solo porque cubre mucho.
   - Por combinación se dan también la log-prob conjunta de las dianas y «X de N». Es solo información; prohibido quedarse con la zona que pasa.
4. **Repetición:** una sola, con 30 semillas más; se decide con las 60 juntas.
5. **Potencia, antes de correr (obligatoria), con DOS referencias que tienen que SUSPENDER.**
   - **Referencia gruesa:** el motor de la fase 1 (V1 en el motor 1dbde731, con D9 siempre en 0–1). Con 10 semillas, ESTA tabla y ESTE criterio. Si aprueba, la prueba no detecta ni los fallos gordos.
   - **Referencia «casi buena» (R1 del revisor, aceptada en el §13.6):** el propio motor dedicado con UNA sola s, con la misma calibración conjunta y la misma mezcla. La P9 (§6.5), escrita antes, predice que falla: o no da el desplazamiento de Seki o mata los tardíos de la 3C.
   - **Si aprueba cualquiera de las dos, la prueba no tiene potencia para lo que importa:** se escribe «no decide» y no se puede declarar «cumple» con ella.
   - **Nota de honradez:** si la variante de una sola s aprueba, cae también mi P9. Se informan las dos cosas, sin elegir qué lectura conviene.
   - Se dan también la media y el p95 de fallos del modelo contra sí mismo (con 8 dianas, unos 1–1,5 fallos de media).
6. **D9 y el ruido.** El recuento de tardíos depende de forma exponencial de la amplitud del ruido (§6.6, P7). Por eso la mezcla lleva la incertidumbre de D6 como margen: sd 1,71 (lectura vectorial) frente a 1,87 (antigua). No es un número libre: son las dos lecturas del mismo dato.

---

## 4. Cuándo se declara que el motor dedicado NO basta (escrito antes)

**Basta con UNA de estas cuatro condiciones:**
- **(a) No se puede calibrar:** ninguna combinación del margen es admisible en la calibración conjunta del §1.2 (también tras la ampliación única de la malla).
- **(b) Imposible físicamente:** en todas las admisibles falla una exigida (g_fuga < 0, dispara solo en reposo o D4 fuera).
- **(c) Suspende:** la mezcla suspende el criterio global tras la repetición única (60 semillas), con la potencia comprobada (§3.5); o la mezcla aprueba pero no se cumple la condición de la sub-malla central (§3.3): «compatible solo en el borde» cuenta como NO basta.
- **(d) Sin potencia:** la prueba no decide (§3.5) y no hay forma de dársela sin dianas nuevas. Entonces no se puede afirmar que baste. Se informa «indeterminado» y se pasa a parches solo si el director lo decide por escrito.

**Versiones del motor:**
- **v1** = el diseño escrito del técnico y del ingeniero, congelado (sha) antes de correr.
- **Como mucho UNA revisión estructural (v2),** y solo por una razón independiente del resultado de la 3C: error de montaje, dato nuevo o numérica, con el OK del revisor.
- Toda revisión motivada por ver la 3C cuenta como un «camino» más y se publica.
- **Si falla la v2, el motor dedicado NO basta** y se pasa a parches (§5).

**Diagnóstico (no decide, pero orienta los parches).** Para cada combinación, la «firma» del §6.4 (hueco θ − V a lo largo del escalón, tipo de bifurcación y cociente de alturas) dice qué condición falla.

**Si CUMPLE:** el candidato se CIERRA (todos sus valores y su origen, congelados), se abre el examen (§5.5) y después se hace la comprobación en red (reposo ≈ 0 Hz, olor 84–100 Hz).

---

## 5. Regla para PARCHES

### 5.1 Qué es un parche en la fase 2

Cualquier valor o pieza sin dato propio elegido para que cuadre una diana. Incluye:
- mover un valor medido fuera de su margen;
- fijar en un punto un número de la clase F mirando la 3C;
- meter una pieza sin datos;
- añadir una regla en el código (condición o umbral) que no salga de la física.

### 5.2 Cómo se cuentan sus grados de libertad

| Tipo | gdl |
|---|---|
| Número continuo ajustado | 1 |
| Número de la clase F fijado en un punto (deja de ser margen) | 1 |
| Valor medido movido FUERA de su margen | 1, y además se marca «contradice dato» (exige una razón biológica escrita antes) |
| Elección discreta entre k alternativas mirando el resultado | ln k (2 → 0,7; 3 → 1,1; 10 → 2,3) |
| Pieza nueva con la forma medida y la densidad libre | 1 |
| Pieza nueva sin forma medida | 1 por cada número sin dato (V½, k y τ cuentan por separado) |
| Regla en el código | 1 por cada constante + 1 por la forma |
| Búsqueda: se prueban m parches y se queda uno | + ln m al total |

### 5.3 Orden y tope (propuesta de la v1; la LISTA, su orden y qué diana se come cada parche los escriben el director y el biólogo, corrección 5. Quedo fuera)

La revisión 33 (corrección 5) añade lo siguiente:
- la lista se congela con sha y la firma el revisor antes de ajustar el primer parche;
- lo que no esté en la lista queda prohibido;
- añadir un parche después suma ln m, con m = total de candidatos considerados;
- para cada parche se declara ANTES qué diana(s) de la 3C pasan a CAL, por la física que toca, no por la que mejor salga.

Texto de la v1:

1. **Antes de ajustar ninguno,** se escribe la LISTA completa de parches candidatos con su recuento de gdl.
2. **Orden:**
   - (i) menos gdl primero;
   - (ii) a igual recuento: primero los que fijan un número de la clase F dentro de su margen; luego los que llevan un valor medido a su borde; luego los que contradicen un dato; al final las piezas nuevas;
   - (iii) a igualdad, la prioridad biológica del biólogo.
3. **De uno en uno.** Se combinan solo si fallan todos los sueltos, en orden de gdl total creciente.
4. **Tope: 3 gdl de parches en total** (la mitad de las ≈ 6 comprobaciones efectivas de la 3C). Si no basta, se escribe «no identificable con estos datos» y va al informe a Alberto, con lo que habría que medir.

### 5.4 Ajuste

- Se ajusta con las dianas de la 3C, que pasan a ser CAL: **cada gdl de parche se come una**.
- Puntuación propia: la log-prob conjunta de las dianas del §2.1 sobre la mezcla.
- La malla del parche se escribe antes. Admisibles = la mejor − 2. **El parche entra como MARGEN, no como punto.**
- **Tras parchear, la 3C ya no juzga:** solo da la bondad del ajuste. El juez es el examen.

### 5.5 El juez: examen sellado — BORRADOR (corrección 6)

**El texto final de este apartado lo firman el banco y el director, tras el certificado a ciegas del banco** (revisión 33 §3.2). Lo escribí con el examen visto: no cuenta como mío, y quedo fuera de cambiarlo, de aplicarlo y de evaluar el examen. Se deja aquí solo como punto de partida.

- **X2 (Salman 2026, Fig. 3A):**
  - se replica su protocolo: escalones de −100 a +350 pA de 50 en 50, con la duración leída por el lector, desde el reposo propio de Salman;
  - como su R es otra, se compara A IGUAL ΔV: una sola escala de corriente que iguala el escalonado sin disparos del modelo con el que leyó el lector. Es una medida del propio examen, un estorbo y no un número del modelo, y nunca se elige mirando los disparos;
  - se juzgan las medidas de la sección «lo que se juzga» del lector: qué escalones disparan (el índice del primero que dispara) y cuántos disparos hay por escalón que dispara. La «forma» es solo información.
- **R1 (ruido en reposo, Fig. 3B):**
  - la Full en su reposo, sin sello, con la misma emulación de la pluma que hizo el lector;
  - se juzgan la sd y la autocorrelación (19 y 38 ms) tal como las definió el lector.
- **X5 (altura de los disparos con olor):** solo se puede evaluar con la red y el olor. Mientras no se corra, queda «pendiente», y lo más que se puede decir es «cumple la 3C, X2 y R1».
- **Criterio en cada bloque:** el mismo «una semilla hace de real», con el error de lectura del lector como margen.
- **Para el parche:**
  - el parche pasa si pasa X2 y R1 (y X5 cuando se pueda);
  - si un bloque suspende, el parche se tira (PLAN §13.2);
  - **excepción declarada:** si R1 suspende IGUAL con el parche y sin él, el fallo es del ruido provisional (OU) y no se le atribuye al parche. El veredicto es entonces «cumple salvo el ruido», nunca «cumple».
  - **Corrección 6:**
    - «cumple salvo el ruido» es una etiqueta, NO un aprobado: no permite proponer nada a Alberto como aprobado;
    - obliga a informar, junto al veredicto, la sensibilidad de D9 al ruido (P7, §6.6). Si el OU que hace los tardíos falla R1, el aprobado de la 3C queda tocado.
- **Aperturas:**
  - el examen se abre a ciegas UNA vez: con el primer candidato cerrado (motor dedicado, o motor más parches);
  - en cada apertura siguiente ya no es ciego: se etiqueta «examen visto, apertura k», y elegir entre k candidatos por el examen cuesta ln k gdl;
  - **máximo 2 aperturas;** después, el informe a Alberto.
- **Nada se ajusta después de abrir.** Después viene la comprobación en red (X4).

---

## 6. Dinámica: ¿qué estructura da ráfaga inicial + silencio + disparos sueltos + bloqueo a −17,6 mV?

### 6.1 El modelo y su reducción

I_Na = g_Na·m³·h·s·(V − E_Na), más Kdr, A (KCa), E, fuga y el ruido OU. Hay tres escalas de tiempo:
- **rápida** (V, m, h, n): de 0,1 a 3 ms;
- **intermedia:** el calcio y A (≈ 0,15 s) y, si existe, la componente de 0,23 s de la recuperación de s (Wang);
- **lenta:** s (segundos).

Llamo **disponibilidad** al producto D = h·s. Para saber cuándo dispara la célula uso la regla de Platkiewicz y Brette (2011) 🟢:

  θ ≈ V_T + k_a·ln(g_total/g_fuga) − k_a·ln D

La subida del umbral es lo que pierde D, en unidades de k_a.

### 6.2 Por qué el umbral sube a dos velocidades (números con datos medidos; k_a 4,3)

De −45,3 (sello) a −23,6 mV (meseta):

| Proceso | Velocidad | Subida del umbral |
|---|---|---|
| h (O'Dowd −40/6,0) | ms (τ_h 1–3 ms) | **+10,6 mV** (13,8 con −48/5,9; 6,3 con DUM) |
| s (Wang −44,5/5,6) | segundos (τ_s sin medir a este voltaje) | **+13,5 mV** en equilibrio (18,5 con TEH1; 8,6 con DUM) |
| A (KCa) | +1 por disparo, se va en 0,15 s | dientes de sierra tras cada disparo |

- **La velocidad rápida es h.** Sigue al voltaje en milisegundos. Es lo que la F antigua hacía en 0,2 s (prueba 32: +10–11 mV, el mismo tamaño).
- **La velocidad lenta es s.** Sigue subiendo durante todo el escalón, con τ_s.
- Los dos tamaños, ≈ 10–14 mV cada uno, son del orden de lo que se vio en las células de Seki (≈ 13 mV). **Es coherencia de órdenes de magnitud, no una comprobación:** la tardía de Seki está gastada.

### 6.3 La estructura: bifurcaciones del subsistema rápido con D como parámetro

Con la corriente del escalón fija y D congelada, el subsistema rápido tiene **dos fronteras**:

1. **Frontera de abajo** (de reposo a disparo repetido). Seki dice «the rise of the spike frequency was linear» (Fig. 2D4): disparo que arranca desde 0 Hz, de tipo I (silla-nodo sobre un ciclo). Es la frontera de los escalones pequeños y de X2.
2. **Frontera de arriba** (de disparo repetido a bloqueo por despolarización). El punto fijo alto se vuelve estable cuando D baja de D_H (bifurcación de Hopf).
   - **Si la Hopf es SUBcrítica,** hay una ventana biestable D_LPC < D < D_H. En ella conviven un reposo alto estable (un foco) y un ciclo de disparos de tamaño completo. D_LPC es el pliegue de los ciclos.
   - **Si es SUPERcrítica,** los disparos se van haciendo pequeños hasta desaparecer.

**El camino de la 3C:**
- Al empezar, D(0) = h∞(meseta)·s∞(−45,3): D > D_H → disparo repetido (la «ráfaga»), frenado por A.
- s baja con τ_s y D entra en la ventana biestable: la célula se queda en el foco alto (silencio con el voltaje alto) y el ruido la saca de vez en cuando al ciclo → **disparos sueltos de tamaño completo e irregulares**.
- D baja de D_LPC → bloqueo permanente.

En el lenguaje del umbral: el «hueco» V_meseta − θ(t) empieza positivo, cruza cero y se hace cada vez más negativo. Mientras es pequeño y negativo, el ruido produce cruces del umbral. Según la fórmula de Rice, la tasa de cruces ≈ (1/2πτ_c)·exp(−hueco²/2σ²), con τ_c la memoria del ruido y σ su sd.

**Cuenta gruesa con datos medidos** (O'Dowd h, Wang s, V_T sacado de la media del umbral de Seki desde −63,8; `fase2_dinamica.py` §2). Hueco V − θ en mV:

| k_a | τ_s | 0,2 s | 1 s | 1,43 s | 2 s | 3 s | 4 s | 6 s |
|---|---|---|---|---|---|---|---|---|
| 4,3 | 2,33 | +2,1 | +0,7 | 0,0 | −1,0 | −2,6 | −4,1 | −6,8 |
| 4,3 | 3,58 | +2,3 | +1,3 | +0,9 | +0,2 | −0,9 | −2,0 | −4,0 |
| 4,3 | 10 | +2,4 | +2,1 | +1,9 | +1,7 | +1,3 | +0,9 | +0,1 |
| 5,0 | 3,58 | +0,6 | −0,5 | −1,0 | −1,8 | −3,0 | −4,3 | −6,7 |
| 3,0 | 3,58 | +5,3 | +4,7 | +4,4 | +3,9 | +3,1 | +2,4 | +1,0 |

- Con k_a 4,3–5 y τ_s 2–4 s, la estructura sale SOLA: hueco positivo al principio (disparo repetido), cruce de cero hacia 1–2,5 s, y después un hueco de −1 a −4 mV (disparos por el ruido, con σ ≈ 1,7 mV, cada vez más raros).
- El Poisson del §2.3 da una tasa con τ 3,7 s, del mismo orden que τ_s.
- **Es una cuenta de equilibrio cuasiestático, no una simulación:** no tiene la A ni el reinicio tras cada disparo, y V_T arrastra la fragilidad de Seki.

### 6.4 Condiciones (desigualdades que el motor debe cumplir; se comprueban en el motor sin usar la 3C)

- **C1 (ráfaga):** D(0⁺) > D_H a la corriente de la 3C. Es decir, el hueco a 0,2 s es > 0.
- **C2 (silencio con el voltaje alto):** el cruce de D_H (hueco = 0) cae entre ≈ 1 y 2,5 s.
- **C3 (disparos sueltos):** entre 2 y 6 s, D se queda en la ventana biestable o justo por debajo de D_H, con un hueco de −1 a −4 mV para σ ≈ 1,7 mV. Pide τ_s ≈ 2–10 s a −24 mV.
- **C4 (Hopf subcrítica en la frontera de arriba):** primer coeficiente de Lyapunov l₁ > 0. Se comprueba sin cálculo de bifurcaciones: si al acercarse al bloqueo los disparos del modelo se encogen, es supercrítica y no puede dar disparos sueltos de tamaño completo.
- **C5 (D11: subida lenta a −17,6 sin disparar).** Una subida de decenas de ms es lenta para h (h la sigue) y rápida para s (s congelada).
  - Solo con el sodio, el umbral sube con una pendiente k_a/k_h ≈ **0,48–0,80** por mV de voltaje. Es < 1: el voltaje GANA al umbral 1,2–3,1 mV al ir de −23,6 a −17,6.
  - **Para no disparar,** o el hueco a 1,43 s ya es ≤ −(1,2…3,1) mV, o la conductancia total crece entre −23,6 y −17,6 un factor **≥ 1,27 / 1,54 / 2,81** (k_a 5 / 4,3 / 3). Ese factor lo darían Kdr/Shab, KCNQ, o calcio que entra por voltaje y activa A.
  - En equilibrio (con s también al día), la pendiente sube a ≈ 1,5: el bloqueo de verdad es cosa de s.

### 6.5 Tensión Seki–3C con una sola s (aviso escrito antes de probar)

- Desde el reposo (−63,8) hasta −38,8 mV (el punto −25 sin corregir de Seki), una sola s con la curva de Wang sube el umbral como MUCHO 5,6 mV en equilibrio, y a los 2 s solo **1,6 mV si τ_s = 3,58 s** (5,4 con τ 0,5 s).
- La adaptación lenta de Seki es un desplazamiento de ≈ 13 mV a los 2 s, del que al modelo antiguo le faltaban ≈ 7 mV en ese punto (`matematicas-dinamica.md`). Para darlo, s tendría que ser RÁPIDA (τ ≲ 1 s) o más negativa (con TEH1: 8–14 mV con τ 0,5–1 s).
- **Pero en la 3C, una s rápida mata los disparos tardíos antes de 2 s** (tabla del §6.3).
- **Predicción estructural:** con UNA sola s, el motor no podrá tener a la vez el desplazamiento de Seki a los 2 s y los tardíos de la 3C. Lo que sí tiene base medida son **dos componentes** de s, las de la recuperación de Wang (0,23 s el 81 %, 5,1 s el 19 %):
  - una intermedia, que da el desplazamiento de Seki desde el reposo y que en la 3C ya está casi gastada por el sello;
  - otra lenta, que da la fase de los tardíos.
- Sus velocidades de entrada no están medidas: van como margen (clase F), no como número libre.
- Aviso: esto usa la tardía de Seki para DISEÑAR la estructura (permitido, contabilidad §2.6). Por eso ninguna versión puede citar la tardía de Seki como apoyo.

### 6.6 Predicciones comprobables (escritas antes de que exista el motor)

| # | Predicción | Dónde se comprueba |
|---|---|---|
| P1 | Los tardíos tienen la MISMA altura que los primeros (±3 mV). Si el modelo los encoge antes del bloqueo, la Hopf es supercrítica y la estructura falla. Real: 27,5–30,7 mV, sin tendencia | motor; 3C (el cociente tardíos/primeros; D14 ya no calibra nada) |
| P2 | En la meseta, tras la ráfaga, un pulso corto (≤ 2 ms) que sube +6 mV hace disparar más a menudo que una subida lenta (≥ 20 ms) hasta −17,6. Si la subida lenta hace disparar, falta el potasio de C5 → D11 fallará | motor |
| P3 | **Rebote:** un pulso hiperpolarizante breve (−10/−20 mV, 10–30 ms) durante el silencio da un disparo al soltarlo (h se recupera en ≈ 5 ms). Encaja con el rebote de todas las LN (Nagel y Wilson 2016 🟢, cualitativo) | motor; laboratorio |
| P4 ⚠ **ESCRITA CON EL EXAMEN VISTO** (revisión 33 §3.4): si X2 o R1 la confirman, NO cuenta como acierto ciego | **Depende de la historia:** desde el reposo de verdad (−62, sin sello), el mismo escalón da una ráfaga MAYOR (hueco inicial +3,8…+7,3 mV frente a +0,6…+5,3 con sello) y tardíos durante más tiempo. Un prepulso de 1 s a −70 justo antes recupera la ráfaga (≈ 81 % si vale la recuperación de Wang). **Importa para el experimento desconocido de Alberto, que casi seguro parte del reposo** | motor; laboratorio |
| P4 + biólogo §1.4 (R3, una sola predicción conjunta) | Desde el reposo (−60/−62), sin sello, el biólogo predice el primer disparo MÁS TARDE (predicción ciega) y yo una ráfaga MAYOR (P4, con el examen visto). Juntas: **más retraso del primer disparo Y más disparos en la ráfaga**. No se contradicen: el retraso lo pone la carga hasta el umbral (y Shal, si entra) y el tamaño lo pone la mayor disponibilidad del sodio (s0 0,95 frente a 0,54). Se puntúan como un solo par (retraso, tamaño). Solo la mitad del biólogo cuenta como ciega | motor; laboratorio |
| P5 | Escalones crecientes de 6 s: los disparos tardíos (> 2 s) BAJAN por encima de la corriente de la 3C (meseta más alta → s más baja); el total no es monótono con la corriente | motor; laboratorio |
| P6 | La tasa de tardíos baja con el tiempo (escala ≈ τ_s). Los intervalos son irregulares (CV ≈ 0,7–1, como un Poisson con tiempo muerto), no regulares. Intervalos regulares delatarían una variable lenta por disparo (oscilación de relajación). Real: 0,80 · 1,34 · 1,76 s, poca potencia | motor |
| P7 | **El número de tardíos es muy sensible al ruido:** d ln N_tardíos / d ln σ ≈ hueco²/σ² ≈ 1–5. Un 20 % de error en σ mueve D9 entre ×1,2 y ×2,5. Con menos ruido (cerebro aislado, Seki) hay menos tardíos, como en el patrón de Seki | motor (barrido de σ como información) |
| P8 | D15: s solo mueve el umbral, así que tras quitar la corriente no hay bajón por el sodio (D15 ≈ D1 ± ruido) salvo que haya NaP o bomba. No hay disparo al apagar (hueco ≈ −10 mV a −45 tras 6 s) | motor; 3C (D15 ya viva) |
| P9 | Con una sola s, o falta el desplazamiento de Seki o mueren los tardíos de la 3C (§6.5) | motor (diagnóstico de forma Δ(V) en la población de Seki, como en la fase 1) |
