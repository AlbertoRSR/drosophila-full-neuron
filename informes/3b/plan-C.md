# Plan de la familia C (Fase 0.7) — modelador C · v2, 04/12/2026

*Escrito a ciegas: no he leído nada de A ni de B, ni nada de misiones anteriores, ni `datos/3b/comprobacion/` ni su historial de git (M3B-03). 0 corridas×semilla. Las cuentas ligeras que cito están en `modelos/full-C/analisis/cuentas_plan.py` (salida en `cuentas_plan.txt`; una orden, con `nice`, solo datos de ajuste y J5).*

*v2: corrige el bloqueo del revisor (`informes/3b/revision-plan-C.md` §3.1–3.3) y añade las condiciones del biólogo (`informes/3b/firma-biologo-C.md`, M3B-06). Se adapta al examen (`examen/EXAMEN.md`, `banco/m3b/examen/REPARTO.md` v2) y al registro común (M3B-05). Cambios: §1.1.3 (el sitio del sodio, razonado solo con datos de ajuste), §1.2, §1.5, §2, §3, §4, §5 (P1), §6 (K1, K2) y §7.*

**Siglas.**
- Full = LN2F_b, la neurona local que estudiamos. LN = neurona local del lóbulo antenal. ORN = neurona receptora olfativa.
- R = resistencia de entrada. τ = constante de tiempo. SIZ = zona donde nace el disparo.
- LJP = potencial de unión líquida. R_e = resistencia del electrodo sin compensar.
- Para = el canal de sodio de disparo de la mosca. h = fracción del sodio libre de inactivación rápida; s = libre de inactivación lenta.
- BIC = criterio de información bayesiano.
- Marcas: 🟢 medido · 🟡 de figura · ⚪ supuesto o calibrado.

**Lo que he visto y debe saber el revisor** (para juzgar contaminación):
- (a) los rasgos del bloque B tal como los publica MISION §2.3 (callada antes, 8 disparos, frena, repartidos);
- (b) en el antiguo `datos/3b/ajuste/salman_ajuste.json`, qué células disparan, la R de cada una y `J3_detalle`;
- (c) los veredictos cualitativos de `pruebas-baratas.md` de antes del arreglo.

**Ninguna de esas cosas fija una pieza ni un número de mi modelo.** La pieza central ya no se apoya en (a) (§1.1.3).

**Cifras S que he visto por accidente (M3B-04):**
- 4/16 células disparan;
- totales de disparos por célula: ABAF-N5 271, 5HT-N2 75, ABAF-N8 18, ABAF-N7 12 y el resto 0; recuentos del matemático en DATOS.md: 272/271, 79/75, 33 frente a 18;
- ΔI y latencia del primer disparo (`J3_detalle`; p. ej. ABAF-N5, 80–250 pA y 101–490 ms; 5HT-N2, 200–350 pA);
- **sí abrí `J4_subida_umbral_por_disparo.detalle`** (impreso en parte, ≈ 13 barridos de ABAF-N5: ΔI y umbrales de cada disparo). Es la F–I de ABAF-N5 que el examen ya ha sacado de S-pend (REPARTO §3.3);
- veredictos cualitativos: ρ(F–I, R) > 0, ningún rebote en 16 células, pendiente del umbral frente al voltaje previo > 0 en la mayoría.

**No he leído el historial de git** de `datos/3b/ajuste/`, de `DATOS.md` ni de `banco/m3b/fase0/salida/`. Nada de esto elige piezas ni números. La forma de la subida del umbral por barrido que vi en J4 tampoco se usa (§1.5, K2).

---

## 1. Cómo creo que funciona la Full, rasgo a rasgo

### 1.1 El soma es un observador lejano: el disparo se hace en el árbol

1. **Anatomía.** La Full no tiene axón (Barth-Maron 2023, l. 140–141). Su árbol llena casi todo el lóbulo (F1), allí recibe casi todas sus entradas (ORN y PN, F3) y allí libera GABA. Su señal de calcio es **global**: una entrada en un solo glomérulo enciende todo el árbol (Fig. 3D–G, F7).
   - En LN de la mosca que disparan, «los sitios de inicio del disparo suelen estar lejos del soma» (Schenk y Gaudry 2022, citado por el biólogo, Q1: grado B).
   - Leo esto así: **el árbol es una unidad eléctrica casi isopotencial que integra y dispara, y el soma es un satélite pasivo** donde se pone el electrodo.
2. **Umbral visto desde el soma, muy alto** (datos de ajuste):
   - J3-S: el primer disparo grande de Salman sale con el soma registrado a **−12,2 mV** (DE 4,9 entre 4 células, escala del archivo). Con LJP −13 mV, a −25,2 mV (`banco/m3b/examen/reales_ajuste.json`).
   - J3-3C: en la 3C el soma llega a **−17,0 mV** sin disparo.
   - Son umbrales de soma 20–35 mV por encima del reposo, muy lejos de una neurona de libro (−50 a −40 mV).
3. **El sodio que dispara no puede estar a ese voltaje** (solo J3 y J5; v2):
   - Con las curvas de Para medidas (Wang 2013, Tabla 1, ovocito, ⚪ de origen 🟢), la fracción de sodio inactivable disponible (h∞·s∞) es ≤ 0,1 % a −24 mV y ≈ 0 a −17 / −12 mV, en las cuatro combinaciones de `cuentas_plan.txt`. A −25 mV (J3-S con LJP −13) sigue ≤ 0,2 %.
   - La inactivación rápida entra en 5–12 ms entre −50 y −40 mV (Wang Fig. 5B, `J5_canales.json`) y es más rápida cuanto más despolarizada está la membrana. Los escalones de Salman cargan el soma con τ ≈ 7 ms (J1-tau). Así que un soma que llega a su «umbral» ya ha perdido casi todo su sodio rápido.
   - La fracción persistente (≈ 10 %, Wang Fig. 2A; biólogo) no inactiva, pero tampoco da el arranque de un disparo.
   - **Lectura:** la membrana que dispara está bastante menos despolarizada que el soma cuando aparece el disparo. Es el árbol, al que solo llega una fracción f del voltaje del soma.
   - **Esta elección (sodio de disparo solo en el árbol) es discreta y está tomada mirando J3, que es de ajuste.** Va en §3 y el matemático decide si cuenta 0 o 1.
4. **Dos clases de «disparo» en el soma de Salman** (2–10 mV frente a ≥ 10 mV; cada célula, una sola clase; REPARTO §2). Un acontecimiento hecho lejos y visto a través de un acoplamiento que cambia de un registro a otro da exactamente eso. Indicio, no prueba.

### 1.2 La carga pasiva

- **Salman (J1 🟢):** dos tiempos: τ1 mediana 1,7 ms, que se lleva la mayor parte (peso mediano 0,81), y τ2 mediana 66 ms. En 8 de 16 células la amplitud rápida (w1·R) mide 18–27 MΩ, casi constante: puede ser el **electrodo**.
  - El examen lo ha recogido: R_e de 0 a 30 MΩ en el registro de Salman (REPARTO §4) y J1 = τ de una sola exponencial (6,75 ms, media geométrica).
  - Ya no leo la carga rápida como soma.
- **3C (J2 🟡):** +17,9 mV en los primeros ≈ 40 ms y luego unos 4 mV más hasta la meseta (−24,2 mV) en ≈ 100–250 ms. En mi modelo, el salto rápido es el soma y la subida lenta, el árbol que se carga a través de la neurita.
- **Consecuencia (v2):** el límite «f ≥ 0,64» de la v1 salía de atribuir al soma la carga rápida de Salman. Con R_e en el registro, ese límite **ya no vale**. f se fija con J1-tau (con R_e, como en el examen), con J2-salto y J2-meseta, y con J3 (§4, M0–M1).

### 1.3 Reposo

En la 3C la célula está a −45,3 mV (J2-V0). En mi lectura, el árbol en reposo está por debajo de su umbral efectivo, con una parte del sodio ya en inactivación lenta (s∞ a −45 mV ≈ 0,3–0,5 según la variante). **El estado importa más que el estímulo** (METODO §5).

### 1.4 Corriente en el soma

La corriente que entra por el soma se va sobre todo por el propio soma y su fuga (sello). Al árbol le llega solo una fracción f de la despolarización. Por eso el soma tiene que subir mucho antes de que el árbol dispare (§1.1.2).

### 1.5 Umbral que sube con cada disparo (J4, tal como lo define el examen)

**J4 = +1,04 mV por disparo** (IC 0,76–1,30; ABAF-N5, voltaje registrado con R_e; REPARTO §3.1). Lo leo como la **disponibilidad del sodio**:
- cada disparo inactiva casi todo el sodio rápido;
- si el siguiente llega antes de que se recupere del todo (recuperación de 4,6 ms a −70 mV, O'Dowd 1988, y más lenta cuanto más despolarizado), le hace falta más voltaje;
- encima, la **inactivación lenta** (Wang 2013: entrada τ ≈ 3,6 s a −10 mV, Tabla S1; recuperación a −120 mV con 0,23 s y 5,1 s, Tabla 2, en segundos) acumula un freno de segundos.

No hace falta un «umbral móvil» inventado: **el umbral sale de las curvas medidas del canal.** Solo uso la pendiente que da el examen. La forma de saturación que vi barrido a barrido no se usa: si la necesitara, la pediría al matemático como dato de ajuste.

### 1.6 Olor

La entrada llega al árbol, donde está el disparo, sin pasar por el cuello de botella del soma. De ahí las decenas de Hz (J6: 83 Hz).
- Cuanto más fuerte es el olor, más se despolariza el árbol y más tasa hay al principio: respuesta **graduada**.
- Después la inactivación, sobre todo la lenta, la apaga: respuesta **transitoria**.
- La parte de la red (depresión ORN→LN) no es de esta misión.

### 1.7 Qué la diferencia de una neurona de libro

1. Se dispara lejos de donde se mide.
2. Su umbral no es fijo: depende de cuánto sodio le queda, y eso depende de la historia de voltaje de los últimos milisegundos **y** segundos.
3. Vive en una zona de voltaje donde una parte grande de su sodio está inactivada, así que pequeños cambios de estado (sostén, sello, prepulso) cambian mucho su excitabilidad.

---

## 2. El modelo propuesto: «árbol de sodio con soma satélite»

```
Soma:   C_s·dV_s/dt = −(C_s/τ_m)(V_s−E_L) − g_c(V_s−V_d) + I_el + gSello(ESello−V_s)
Árbol:  C_d·dV_d/dt = −(C_d/τ_m)(V_d−E_L) − g_c(V_d−V_s)
                      + ḡ_Na·m∞(V_d)·[(1−p)·h·s + p]·(E_Na−V_d) + I_sin + ruido(ge,gi)      (I_gap·0, §tabla)
        dh/dt = (h∞(V_d)−h)/τ_h(V_d)
        s = w_a·s_a + w_b·s_b ;  ds_x/dt = (s∞(V_d)−s_x)/τ_x(V_d)      (w_a = 0,81, w_b = 0,19; τ_a, τ_b de Wang Tabla 2 en segundos)
Disparo: V_d ≥ V_pico → cuenta 1; plantilla en el árbol (el soma la ve a través de g_c);
         h ← h·ρ_h, s_x ← s_x·ρ_s (calculados con la cinética durante la plantilla); V_d ← V_r
```

| Término | Qué es en la célula | Dato / margen |
|---|---|---|
| C_s, C_d | capacidad del soma con la neurita y del árbol | áreas de FlyWire 🟢 × Cm ⚪ **0,8–2,6 µF/cm²** (Gouwens y Wilson 2009, Tabla 1) |
| τ_m | Rm·Cm, común a los dos | J1-tau, J2 (⚪ calibrado). Condiciones del biólogo (Q4): si sale > 31 ms, se declara «3–9 veces el de las PN»; control con τ_m ≤ 60 ms y alternativa activa para la componente lenta |
| g_c | conductancia de la neurita; fija f = g_c/(g_c + C_d/τ_m) | J1-tau, J2-salto, J2-meseta, J3. Contraste barato con el radio y la longitud de la neurita en FlyWire (no es un número más) |
| E_L | reposo de la fuga | J2-V0 con Ibias_3C = 0 (la 3C no declara sostén); calibración declarada en ESTADO-3B antes de hacerla |
| gSello, ESello = 0 | registro, en el soma | **números de registro** (`registro.json`, guion del banco; §3) |
| m∞ instantánea | activación de Para | Wang Tabla 1 (⚪ de origen 🟢); instantánea ⚪ (biólogo: aceptable) |
| h, h∞, τ_h | inactivación rápida | Wang Tabla 1 y Fig. 5B/5D (`J5_canales.json`); O'Dowd 1988 (V½ −40, k ≈ 6,0; recuperación 4,6 ms a −70 mV). τ ×/÷ 1,4 en la sensibilidad (temperatura, Q2) |
| s_a, s_b, w, τ_x | inactivación lenta | Wang Tablas S1 y 2, **en segundos**. Pesos y τ medidos **solo a −120 mV**: a otros voltajes, ⚪ con sensibilidad (con TEH1: 0,59/0,41 y 7,1 s). τ ×/÷ 1,4 |
| p | fracción persistente (no se inactiva) | Wang Fig. 2A: **10 %**, margen 0–14 % (Fig. 3B, `Fig3B_suelo`). Pieza con su control (p = 0 frente a 10 %); cuenta como libre si mueve J3 o J4 más que su σ |
| ΔV_Na | un solo desplazamiento de **todas** las curvas de Para respecto a la referencia | libre; margen = rango de la Tabla 1 (opción b de Q3 / M3B-06). Que el desplazamiento sea igual para todas las curvas es una aproximación ⚪ |
| referencia de Para | punto de partida de ΔV_Na: media de las tres variantes sin subunidad | elección a priori; **sensibilidad sobre las 9 combinaciones** de la Tabla 1 (fijando ΔV_Na al mejor de cada una). Si cambia J3 o J4 más que su σ, cuenta |
| ḡ_Na | densidad de sodio en el árbol | libre |
| E_Na | inversión del sodio | partida +65 mV ⚪; margen **+55…+113 mV** (biólogo) |
| plantilla, V_pico, V_r | pico del sodio y repolarización (Kdr, grado C) | ⚪; sensibilidad de la anchura de **0,5 a 2 ms** (Seki 2010: 1,9–2,1 ms en soma de LN) |
| ρ_h, ρ_s | lo que inactiva un disparo | **calculados** con τ_h y la entrada lenta durante la plantilla: no libres |
| I_sin, ruido | entradas de la red y ruido del banco, en el **árbol** | anatomía (F2, F3), decidido antes de mirar datos |
| I_gap | unión eléctrica | **peso 0 en la Full** mientras no haya dato (G4; biólogo). El contrato la acepta; el modelo la multiplica por 0 y lo declara en `parametros.json` |

- **Sin azar propio:** las fluctuaciones vienen del ruido del banco.
- **Contrato:** `v()` = V_s; `vRamas()` = `vZona()` = V_d.
- **Coste previsto:** 2 voltajes + 4 compuertas, con subpaso de ≈ 0,025 ms.
- **Un compartimento como caso límite:** g_c → ∞. Así, «uno o dos compartimentos» no es una elección aparte de g_c.
- **El voltaje que se compara en Salman** es el del soma más I·R_e (`medidas.vRegistro`), igual que en el examen.

---

## 3. Números libres (recuento honrado, v2)

**De la neurona** (cuentan para el tope de MISION §2.6):

| # | Número | Con qué dato de ajuste | Notas |
|---|---|---|---|
| 1 | τ_m | J1-tau (con R_e), J2-salto, J2-meseta | |
| 2 | g_c (o f) | J2-salto frente a J2-meseta, J1-tau, J3 | g_c → ∞ incluye un compartimento |
| 3 | E_L | J2-V0 (con Ibias_3C = 0) | calibración declarada antes en ESTADO-3B |
| 4 | ḡ_Na | J3-S (LJP 0/−13), J3-3C, J4 | |
| 5 | ΔV_Na | J3-S, J3-3C, J4; margen previo = rango de Wang Tabla 1 | |
| 6 | **elección discreta: sodio de disparo solo en el árbol** | motivada por J3 (ajuste) y J5, §1.1.3 | **0 o 1, lo decide el matemático.** Cuento 1 mientras no diga otra cosa |

**Total de la neurona: 6 (5 continuos + 1 elección).** Pasa del objetivo de 5 por uno. El 6.º se gana su sitio si baja Σz² de ajuste en más de 2,5 frente a la alternativa (sodio también en el soma). Si no, se queda la alternativa con menos números. Se declara en ESTADO-3B.

**Contingentes** (cuentan si su sensibilidad mueve J3 o J4 más que su σ, MISION §2.6):
- referencia de Para (9 combinaciones);
- E_Na (+55…+113 mV);
- anchura de la plantilla (0,5–2 ms), V_pico y V_r;
- fracción persistente p (0–14 %);
- τ del sodio ×/÷ 1,4;
- pesos y τ de la inactivación lenta fuera de −120 mV;
- C_d/C_s, si FlyWire no da el área del soma;
- Cm (0,8–2,6 µF/cm²).

**Tope duro:** si pasaran de 8, el modelo no se admite como está y se simplifica: primero se fija la referencia de Para y luego la plantilla. Lo digo ahora.

**De registro** (M3B-05; aparte del tope; los calibra `banco/m3b/examen/calibrar_registro.js`, igual para todas las familias, solo con ajuste):
- 3C: gSello, Ibias, I_escalon (libre > 0, fijado por J2-meseta) y ruido;
- Salman: gSello, LJP (0 o −13, por J3-S), Ibias y R_e (0–30 MΩ, la mínima con |z(J1-tau)| ≤ 2);
- red: olor_Hz (J6).

**No calibro nada de esto a mano.** Si lo hiciera, contaría como número de la neurona. La R_e ya no es una elección de C: es del examen.

---

## 4. Orden de trabajo en la Fase 2 (lo barato antes)

1. **M0, sin simular:** el pasivo del modelo (τ_m, g_c, C_d/C_s) frente a J1-tau **con R_e de 0 a 30 MΩ y la regla de R_e mínima del examen**, y frente a J2-salto y J2-meseta, con la corriente de la 3C libre. Mismo J1 que juzga el banco. → f con su intervalo.
2. **M1, sin simular:** estado estacionario del árbol y estabilidad (si dispara solo o no) frente a (f, ΔV_Na, ḡ_Na):
   - con el soma en J3-3C (−17 mV) y en J3-S (−12,2 o −25,2 mV), el árbol tiene que quedar **en** su umbral efectivo en J3-S y **por debajo** en J3-3C;
   - con la 3C en J2-V0, callado;
   - sale la ventana de (ΔV_Na, ḡ_Na). No se usa nada del bloque B.
3. **M2, servercasa con `nice`, solo protocolos de ajuste:** J3-S y J4 (pendiente) con el modelo aislado y el registro de Salman ya calibrado por el guion; ≤ 3 valores por número, sin cerrar ninguno en el borde.
4. **M3:** sensibilidad de los contingentes (§3) y control de quitar y poner de p. Lo que mueva J3 o J4 más que su σ pasa a libre. Salen los dos «sensibles» de `registro.json`.
5. **M4:** J6 (olor_Hz, por el guion) en la red; prueba de coste y numérica. Presupuesto ≤ 60 corridas×semilla de cola, con predicción escrita en la pizarra antes de cada prueba.

**Pedidos (de la v1, ya respondidos o en curso):**
- documentalista: Tabla S1 y Fig. 5 de Wang, ya en `J5_canales.json`; área del soma y del árbol en FlyWire, pendiente;
- biólogo: respondido en `firma-biologo-C.md`.

---

## 5. Qué predice que otros modelos no predecirían

Escrito antes de construir. Las cifras se registrarán en la pizarra antes de la Fase 3.

- **P1 · Rebote que crece con la duración de la hiperpolarización** (bloque N, N1: pendiente frente a log10 de 0,2, 2 y 10 s). Al hiperpolarizar, el sodio sale de la inactivación lenta en dos tiempos, de segundos.
  - Predigo una **pendiente positiva** en mV y en Hz, con más crecimiento entre 0,2 y 2 s que entre 2 y 10 s, sin ajustar nada con Nagel.
  - Los dos tiempos y sus pesos solo están medidos a −120 mV, así que la **forma** a −60/−70 mV es ⚪ y va con su margen de sensibilidad. El signo y la monotonía son lo que defiendo.
  - Un umbral fijo no da rebote.
- **P2 · Freno de segundos durante la 3C sin pieza añadida:** los disparos se espacian a lo largo del escalón por la inactivación lenta. Tras el escalón, la excitabilidad queda baja unos segundos.
- **P3 · Excitabilidad que depende del estado previo:** un prepulso hiperpolarizante de segundos antes de un escalón aumenta los disparos y acorta la latencia. Experimento para los laboratorios.
- **P4 · Respuesta al olor graduada en el pico y transitoria por la propia célula:** con la entrada sostenida, la tasa cae en ≈ 0,2–5 s sin necesidad de depresión sináptica.
- **P5 · La altura del disparo en el soma depende del registro:** baja cuanto más fuga tiene el soma. Dos clases de disparo saldrían de la misma célula con dos sellos distintos.
- **P6 · Medida directa que lo decide:** un registro doble de soma y rama daría la f ajustada en M0, y el disparo nacería en la rama antes que en el soma (datos que faltan n.º 5).
- **Coincidencias que no cuento como predicción** (las he visto, §0): F–I crece con R, no hay rebote con escalones de 0,5 s desde −60 pA, el umbral sube con el voltaje previo. Además, todas son «solo informa» en el examen.

---

## 6. Qué lo tumbaría

| # | Resultado | Frase si ocurre |
|---|---|---|
| K1 | M0+M1: **no hay ventana** de (f, ΔV_Na, ḡ_Na) que, con J1-tau (con R_e del examen), J2-salto, J2-meseta y ΔV_Na dentro del rango de Wang, ponga el árbol en su umbral en J3-S y por debajo en J3-3C, callado en J2-V0 | «no puede salir con Para medido y sodio solo en el árbol (demostrado; condiciones: dos compartimentos pasivos, curvas de Wang dentro del rango de la Tabla 1, R_e 0–30 MΩ, LJP 0/−13)». Entonces se prueba la alternativa con sodio también en el soma. |
| K2 | **J4 = +1,04 mV/disparo (IC 0,76–1,30)**, medido con la regla del examen sobre V + I·R_e, no sale de la cinética de h y s (con márgenes) con ḡ_Na y ΔV_Na ajustados a J3 | El sodio solo no basta: hace falta una pieza (potasio A o activado por calcio), que cuenta +1 con su control. Si ni así sale, el modelo cae. |
| K3 | Bloque R: e > 5 (±10 % en uno de los dos sensibles lleva de 2 a 40 disparos) | Es un interruptor y falla. Es mi riesgo principal: la exponencial del sodio cerca del umbral. |
| K4 | Torneo: dispara en reposo (R1, A1), no responde al escalón (R9) o la respuesta al olor no crece lo bastante con la intensidad (A2g, A2gT) | Falla el bloque. |
| K5 | Bloque N: el rebote no crece con la duración (pendiente ≤ 0) | Cae la idea de que la memoria de segundos es la inactivación lenta del sodio. |
| K6 | Se mide que el disparo nace en el soma, o f ≈ 1 en un registro doble | Cae el soma satélite y queda un compartimento (g_c → ∞). |

---

## 7. Avisos para el equipo (no son de A ni de B)

- El electrodo de Salman (v1) ya está en el examen como R_e (REPARTO §4). Nada más que añadir.
- **El estado del sodio es muy sensible al voltaje entre −60 y −35 mV** (`cuentas_plan.txt`). Refuerza replicar el sostén de −60 pA y llevar el LJP de Salman con sus dos valores.

## Fuentes

Barth-Maron A. et al. 2023, Curr Biol 33:5109 (Fig. 2–3, S6E, métodos) · Wang L. et al. 2013, PLoS ONE 8:e67551 (Tablas 1, 2 y S1; Fig. 2A, 3B, 5; `texto/Wang_2013.txt` l. 105–180; `datos/3b/ajuste/J5_canales.json`) · O'Dowd D.K., Aldrich R.W. 1988, J Neurosci 8:3633 (Tabla 1, Fig. 5) · Gouwens N.W., Wilson R.I. 2009, J Neurosci 29:6239 (Tabla 1) · Schenk J.E., Gaudry Q. 2022, eNeuro (vía `firma-biologo-C.md` Q1) · Seki Y. et al. 2010, J Neurophysiol 104:1007 (Tabla 1, solo la semianchura como margen) · Nagel K.I., Wilson R.I. 2016, J Neurosci 36:4325 (Fig. 7, solo la leyenda) · `banco/m3b/examen/reales_ajuste.json`, `REPARTO.md`, `examen/EXAMEN.md` · `datos/3b/DATOS.md`, `preparaciones.md`, `informes/3b/mecanismos.md`, `pruebas-baratas*.md`, `pliegues.md`, `datos-que-faltan.md`, `revision-plan-C.md`, `firma-biologo-C.md`.
