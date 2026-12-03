// FASE 3 del Equipo Full (23/11/2026, técnico; PLAN §14; autorizado por Alberto para ESTOS cambios): (1) A, B y E admiten la conductancia en nS (A.nS, B.nS, E.nS:
//   número o lista por neurona) en lugar de rho «× 1/R»: con rho, si se cambia la R de una neurona (p. ej. la Full con R 630), su B y su E cambian con 1/R (E quedaba
//   × 1,9 de su densidad medida). Sin esas claves, todo como antes. (2) GANCHO `full2` (apagado por defecto): las neuronas de full2.idx usan la neurona dedicada de
//   full2.js (motor2 del equipo; aquí al lado, lab/motor/full2.js) con la misma interfaz. Apagado = mismas cifras bit a bit (igualdad del equipo).
// CEREBRO «REALISTA» DE LA MOSCA (encargo PARA-FABLE-CEREBRO; Fable, noviembre de 2026). Motor NUEVO, en archivo aparte:
// flybrain-e31.js (modelo de Shiu + E3.1) queda intacto como histórico. Aquí solo existe la regla FÍSICA del refractario.
//
// ESTADO (15/11/2026): membrana propia de una o DOS partes (pasos 2-3), SINAPSIS EN CORRIENTE con su forma y retardo (paso 4), CANSANCIO DE LAS
// SINAPSIS (paso 5), SINAPSIS ELÉCTRICAS medidas (paso 6), MECANISMOS DE ADAPTACIÓN A–E (paso 7; opción `adapt`, cantidades de uso en
// adapt-fusion.bin.gz), corriente propia (opción `propia`) y ENTRADA DE LOS SENTIDOS como corriente de receptor calibrada neurona a neurona con la
// actividad espontánea de los receptores del olfato (opciones `entrada` y `espontanea`; 15/11, Opus). Fable hizo los pasos 0–7; Opus continúa.
//
// ---------------------------------------------------------------- LA NEURONA (una o DOS partes; no dibuja el disparo, §4.3)
//     C_i · dv/dt = −(v − V0_i) / R_i + I_sin(t) + I_ext(t)        v en mV · I en pA · R en MΩ · C en pF · t en ms
//   → τm_i = R_i·C_i / 1000 (ms)   ;   disparo cuando v ≥ V0_i + dist_i (umbral como DISTANCIA sobre el reposo, §6.4)
//   tras el disparo: v = V0_i (reinicio = reposo ⚪) y refractario absoluto T_REF. REGLA FÍSICA: la corriente sináptica NO se
//   borra al disparar y durante el refractario sigue su curso y sigue sumando lo que llega.
//   Valores de membrana y su origen: fly/fusion/membrana/membrana.py y ~/mantenimiento-jarvis/TABLA-MEMBRANA.md
//   TABLA DE USO desde el 15/11 (decisión de Alberto): membrana2-fusion.bin.gz (dos partes; fly/fusion/membrana/membrana2.py). La de una parte
//   (membrana-fusion.bin.gz) se conserva.
//   DOS PARTES (aprobado por Alberto el 14/11; estudio en fly/fusion/dos_compartimentos/). Si la membrana trae C2 > 0, la neurona es:
//     parte CERCANA (1): capacidad C; aquí están el electrodo, TODAS las sinapsis ⚪, las uniones eléctricas, el umbral y la adaptación
//     RESTO (2): capacidad C2, unida a la cercana por una conductancia gc. Las dos con la MISMA constante de membrana tau (fuga = C/tau)
//       C·dv1/dt  = −(C/tau)(v1 − V0) + gc(v2 − v1) + I          C2·dv2/dt = −(C2/tau)(v2 − V0) + gc(v1 − v2)
//     gc NO se da: sale de la resistencia de entrada R (la que mide el electrodo):  1/R = C/tau + (C2/tau)·gc / (C2/tau + gc)
//     Disparo cuando v1 ≥ V0 + dist; tras el disparo vuelven al reposo LAS DOS partes ⚪ (decisión de Alberto: es el supuesto de
//     siempre, «tras disparar la neurona queda en reposo», aplicado a la neurona entera). LÍMITE: la frecuencia de disparo depende
//     de este supuesto, que el modelo no calcula.
//     Cálculo exacto: la suma ponderada (C·v1 + C2·v2)/(C + C2) y la diferencia v1 − v2 son dos ecuaciones independientes de primer orden.
//   Con C2 = 0 (o sin C2) la neurona es de una parte y se calcula exactamente como antes.
// ---------------------------------------------------------------- NEURONAS QUE DISPARAN SOLAS Y LUGAR DEL DISPARO (15/11; opción `propia`; sin ella, nada cambia)
//   (§6.10 del encargo: la actividad de base sale de «las neuronas que disparan solas por su membrana».) Solo donde esté MEDIDO:
//   · CORRIENTE PROPIA I (pA): corriente constante de la propia neurona, en la parte cercana ⚪. No se elige: se DESPEJA del disparo espontáneo
//     medido de ese tipo (la corriente con la que la neurona aislada dispara a esa frecuencia). Una neurona con corriente propia no se duerme.
//   · DISPARO EN EL RESTO (enResto = 1; solo neuronas de dos partes): el umbral se mira en el resto de la neurona y no en la parte del electrodo.
//     Para las neuronas en que está medido que el disparo nace lejos del cuerpo celular (MBON-α3, Hafez 2023: allí el disparo mide solo 4,3 mV).
//   Datos y origen: fly/fusion/espontanea/ (propia.js → lab/motor/propia-fusion.bin.gz).
// ---------------------------------------------------------------- LAS SINAPSIS (§6.1, 6.2, 6.5, 6.6)
//   Cada disparo de la neurona j llega a i tras RETARDO ms y añade una CORRIENTE (no un voltaje) de pico
//       signo(j) × nº de sinapsis(j→i) × PA_SINAPSIS
//   con forma  k(t) ∝ e^(−t/τcaída) − e^(−t/τsubida)  (normalizada a pico 1). Cada neurona la convierte en voltaje con SU membrana.
//   🟢 PA_SINAPSIS = 0,99 pA: corriente unitaria ORN→PN de Kazama y Wilson 2008 (Fig. 4) ÷ sinapsis por pareja ORN–PN en FAFB;
//      mediana de DM6 1,30 · VM2 1,04 · DL5 0,94 · DM4 0,70 (fly/fusion/sinapsis/pa_por_sinapsis.py). Aprobado por Alberto 14/11.
//   ⚪ inhibición (GABA, glutamato, histamina, glicina): la MISMA magnitud con signo − (no hay corriente inhibidora unitaria medida).
//   🟢 subida ≈ 1 ms (miniaturas en PN: 1,10 ms, Kazama 2008 S3; EPSC PN→Kenyon 0,9 ms, Turner 2008)
//   🟢 acetilcolina, caída ≈ 3 ms (miniaturas en PN: semicaída 2,38 ms; PN→Kenyon 2,8 ± 1,2 ms)
//   🟢/🟡 ORN→PN tiene además una componente LENTA: 21 % del pico 🟢 (Nagel, Hong y Wilson 2015: 0,06 de 0,28 nS) con caída de 28 ms 🟡
//      (15/11, Opus; aprobado por Alberto): leída de su Fig. 2b (EPSC de PN DM6 con ajuste biexponencial, digitalizado: lenta 28–30 ms,
//      rápida 8 ms, que coincide con los 9,3 ms que dan ellos del mismo EPSC; mosca-lecturas/img/Nagel_2015_fig2b.png). Antes 80 ms: es el τg
//      AJUSTADO de su modelo de tasas (Figs. 7–8, a respuestas a olor sin inhibición), donde la lenta iba con amplitud 1,8 frente a 20 nS (≈ 9 %);
//      combinado con el 21 % del otro modelo daba 3–4 veces la subida de voltaje medida por la entrada espontánea (Gouwens y Wilson 2009;
//      fly/fusion/sentidos/diag_reposo_pn.log). Solo de receptor olfativo a PN.
//   ⚪ inhibición, caída ≈ 25 ms (único dato: inhibición presináptica en las ORN, Nagel 2015); igual para glutamato e histamina.
//   🟢 RETARDO 1,3 ms (PN → neurona del cuerno lateral, Jeanne y Wilson 2015) ⚪ en todas las sinapsis químicas. La conducción
//      por el axón no se modela (ORN→PN real: 4,5 ms en total).
// ---------------------------------------------------------------- EL CANSANCIO DE LAS SINAPSIS (§6.7; depresión de corto plazo)
//   Es PRESINÁPTICO (se gastan las vesículas: Kazama 2008 Fig. 8G; Fulterer 2018; Martelli y Fiala 2019), así que el estado es de la
//   neurona que ENVÍA y vale para todas sus sinapsis (modelo determinista: da lo mismo que llevarlo conexión a conexión).
//   Opción cansancio = 'dos_poblaciones' (por defecto) · 'nagel' (versión «valor fijo», para comparar) · 'no'
//   'dos_poblaciones' (aprobado por Alberto el 14/11; estudio en fly/fusion/cansancio/): los sitios de liberación son de dos clases,
//     una fracción W_LENTOS que tras liberar tarda TAU_REP_LENTA en reponerse y el resto que se repone en TAU_REP_RAPIDA.
//     En cada disparo cada clase libera P_LIB de lo que tiene disponible. La fuerza del disparo = W·x_lentos + (1 − W)·x_rápidos
//     (vale 1 con la sinapsis descansada, que es como se midió la corriente unitaria).
//       🟢 P_LIB = 0,79 (Kazama y Wilson 2008, análisis cuántico en ORN→PN)
//       🟢 TAU_REP_LENTA = 7,5 s (Kazama 2008, supl. Fig. S8D: recuperación tras la actividad de fondo)
//       🟢 W_LENTOS = 0,45: se lee del nivel al que queda la sinapsis a 7 Hz (≈ 0,47–0,60 del inicial; Kazama 2008, texto y S8D)
//         ⚠ 17/11 (Opus): esa lectura de «depress by about 40%» como «queda al 60 %» era errónea; las figuras dan ≈ 0,4 (8D 0,38–0,42 · S8D 0,43–0,46 ·
//         2C/3A DM4 0,27 · Nagel 2015 f 0,77 τ 1 s → 0,40). Para receptor→PN se corrige con cansancioORN.wLentos = 0,6 (nivel 0,41); el resto, igual.
//       🟢(larva) TAU_REP_RAPIDA = 50 ms: fase rápida de reposición en la unión neuromuscular de la larva (Hallermann 2010)
//     ⚪ en las sinapsis que no son ORN→PN se usa lo mismo (decisión (a) de Alberto del 13/11), también en las inhibidoras.
//     LÍMITE CONOCIDO: reproduce 7 Hz, 15 Hz y la recuperación lenta, pero a ≥ 20 Hz cansa MENOS que la sinapsis real
//     (20 Hz: 0,71 frente a 0,45–0,50 medido; 50 Hz: 0,40 frente a ≈ 0,02). Pendiente de buscar el proceso que falta.
//   'nagel': modelo ajustado de Nagel, Hong y Wilson 2015 ⚪: tras cada disparo la componente rápida × 0,77 (se recupera con τ 1006 ms)
//     y la lenta de ORN→PN × 0,91 (τ 629 ms).
// ---------------------------------------------------------------- LAS SINAPSIS ELÉCTRICAS (§6.8; «donde estén medidas, nada más»)
//   El conectoma no las ve: llegan en una lista aparte (opción electricas; fly/fusion/electricas/electricas.py). Cada unión i–j deja pasar
//   una corriente proporcional a la diferencia de voltaje:  I(i) = g·(V_j − V_i)  [g en nS, V en mV → pA]; lo que entra en una sale de la otra.
//   g sale del coeficiente de acoplamiento MEDIDO y de la resistencia de entrada: g = CC / ((1 − CC)·R).
//   Cada unión lleva DOS conductancias: g_alta (cuando V_i > V_j) y g_baja (cuando V_i < V_j). Son iguales salvo donde la unión
//   RECTIFICA de verdad (interneurona excitadora → PN: pasa mejor cuando la interneurona está por encima).
//   Hoy: PN hermanas de todos los glomérulos (🟢 DM6 y DA1; ⚪ resto) e interneuronas locales excitadoras ↔ PN y entre sí
//   (🟢 coeficientes de Yaksi y Wilson 2010 y Huang 2010; ⚪ cuáles son esas interneuronas en el conectoma).
//   LÍMITE: como el modelo no dibuja el disparo, la unión solo transmite el voltaje por debajo del umbral; el pequeño «eco» que deja
//   cada disparo en la vecina (Huang 2010: 0,1–0,7 mV) no se reproduce.
//   Cálculo: la corriente de cada unión se toma constante durante el paso (voltajes del inicio del paso).
// ---------------------------------------------------------------- LA ADAPTACIÓN (§6.9; paso 7). Opción adapt = { A, B, C, D, E } (lo que falte, apagado)
//   Son los mismos cinco mecanismos del motor antiguo (flybrain-e31.js), con las mismas curvas y velocidades (su origen está descrito
//   allí), pasados a la membrana PROPIA de cada neurona. Cada cantidad es un número o una lista con un valor por neurona (0 = sin él).
//   La membrana pasa a ser:  C·dv/dt = −(v − V0)/R − x·(v − EK)/R − Ibomba + I     con x = conductancia de adaptación ÷ fuga propia.
//   A (potasio activado por calcio, tipo SK): cada disparo suma 1 de calcio, que se va con tauCa; abre canales según Hill(Ca/K).
//       conductancia = rho × fuga propia (1/R) × apertura ⚪ (no hay cantidad medida en neuronas centrales). EK = −90 mV.
//   B (KCNQ; Cavaliere y Hodge 2011): apertura con media −15 mV y pendiente 17 mV; dos velocidades (79 ms y 1,7 s a 0 mV, mitad y
//       mitad ⚪). conductancia = rho × fuga propia × (apertura − apertura en SU reposo) ⚪.
//   C (inactivación lenta del sodio, para): sube el umbral  −ka·ln(disponibilidad). La curva de disponibilidad se centra en el
//       UMBRAL PROPIO de la neurona − 5·(c − 1) mV (antes: −40 − 5·c con el umbral único de −45), pendiente 5 mV; se recupera en
//       0,23 s (80 %) y 5,1 s (20 %). c = 0 → sin este mecanismo.
//       C.tauEntrada (ms; 15/11): velocidad con la que el sodio ENTRA en la inactivación lenta, distinta de la de recuperación. 🟢 Wang et al. 2013,
//       Tabla S1 (leída el 15/11): la entrada es de una sola exponencial, 3,58 ± 0,81 s a −10 mV (DmNav9-1; con TipE 5,34 s) [la tabla rotula «msec», pero
//       el protocolo son prepulsos de 0 a 25 s: son segundos]; la recuperación (Tabla 2) es la de dos velocidades de arriba. Sin tauEntrada se usa el
//       supuesto antiguo (entrada = recuperación), que hacía entrar el 80 % en 0,23 s. ⚪ la misma velocidad de entrada a cualquier voltaje.
//   D (bomba de sodio-potasio; Pulver y Griffith 2010): cada disparo suma sodio; la bomba produce una corriente que baja el voltaje.
//       Se da en mV (decisión de Alberto): gamma = mV por disparo al principio, techo Imax mV; se convierte en corriente con la R propia.
//   E (Shaker, potasio rápido tipo A; solo lo que pasa ENTRE disparos): conductancia = rho × fuga propia × (m(V)·h − su valor en reposo).
//       rho se puede dar como densidad:  E.nSporPF × C propia (nS)  ÷  fuga propia.
//   En cada disparo los canales ven ≈ 1 ms a +20 mV (el modelo no dibuja el disparo). Las conductancias se cuentan respecto al REPOSO
//   porque la resistencia medida ya incluye lo que está abierto en reposo. 🔧 x no baja de −0,5 (protección numérica, como antes).
//   Mientras a una neurona le dure algo de adaptación sigue «despierta».
//   AHORRO DE CÁLCULO (15/11; opción pasoDormida, ms; 0 = sin ahorro): una neurona con adaptación a la que YA no le llega nada (sin corriente
//   sináptica, de electrodo, propia ni eléctrica, y fuera del refractario) solo está volviendo sola al reposo; en vez de calcularla en cada paso
//   se calcula una vez cada pasoDormida ms con ese tramo entero (mismas ecuaciones). En cuanto le llega algo se pone al día y vuelve al paso normal.
//   D medido (15/11, Pulver y Griffith 2010, motoneuronas de larva, Fig. 1e y 5 🟡): techo ≈ 23 mV y vuelta en ≈ 7 s (antes 15 mV y 10 s ⚪);
//   los mV por disparo dependen de la clase (fly/fusion/adaptacion/adapt.py).
// ---------------------------------------------------------------- LA SINAPSIS INHIBIDORA COMO CONDUCTANCIA (16/11/2026, Fable; opción `inhibicion`)
//   APAGADA POR DEFECTO: sin la opción, la inhibición sigue siendo la corriente fija de siempre (−0,99 pA × forma de 25 ms) y el motor da
//   exactamente las mismas cifras (comprobado: fly/fusion/inhibicion/igual-*.log). Con ella, cada sinapsis de signo − abre una CONDUCTANCIA:
//       I = −g(t) · (V − E)       g en nS · V y E en mV → pA.  La corriente depende del voltaje y NUNCA puede llevar a la neurona más allá de E.
//   Dos componentes (datos, citas y figuras: ~/proyectos/mosca-lecturas/lecturas-fable-16nov-inh/RESUMEN.md):
//   · CLORO (GABA_A, GluCl del glutamato, Ort de la histamina, glicina ⚪): en TODAS las sinapsis de signo −.
//       E = E_CLORO = −70 mV 🟡 (Wilson y Laurent 2005: un pulso de GABA de 1 s deja el soma de la LN en −56 ± 2 mV sin corregir ≈ −69; Liu y Wilson
//         2013: con el canal de cloro Ort abierto a tope, LN GABA −71 ± 2 mV 🟢, PN −65 ± 3 mV 🟢; modelo de Nagel 2015: −70).
//         −70 es el valor POR DEFECTO, para las neuronas sin medida ⚪. Donde está medido se pasa por clase en ECl (lista por neurona):
//         PN −65 y LN −71 🟢 (así lo hacen sentidos/lobulo.js con INHIB=1 y fly/fusion/inhibicion/).
//       Conductancia de pico por sinapsis ⚪: LA MISMA que la de la sinapsis excitadora = 0,99 pA ÷ (E nicotínico − potencial al que se midió)
//         = 0,99 ÷ (8,9 − (−78)) = 11,4 pS. [0,99 pA 🟢 Kazama y Wilson 2008, medido fijando a −65 mV sin corregir = −78; E nicotínico +8,9 ± 1,7 mV
//         🟢 Su y O'Dowd 2003, Kenyon en cultivo.] Antes se copiaba la CORRIENTE; ahora se copia la conductancia. No hay conductancia unitaria medida.
//       Forma: subida 1 ms ⚪ (como la excitadora), caída 10 ms 🟡 (IPSC espontáneos de LN excitadoras, Huang 2010 Fig. 5A, digitalizados:
//         fly/fusion/inhibicion/huang_ipsc.log). Antes 25 ms, que es la inhibición PRESINÁPTICA de Nagel 2015.
//   · POTASIO (GABA_B; lenta): SOLO donde se pida con gabaB = { pre, post } (pre[j] = 1 si la neurona j suelta GABA; post[i] = 1 si la neurona i
//       tiene receptor GABA_B). Medido 🟢 solo en el lóbulo antenal: las PN lo tienen y las LN no (Wilson y Laurent 2005: la picrotoxina quita
//       el 46 ± 5 % de la respuesta a GABA en PN y el CGP54626 el resto; en LN la picrotoxina la quita entera).
//       E = −97 mV 🟢 (E_K con las soluciones de esos registros, Gouwens y Wilson 2009). Forma 🟡: subida 15 ms, caída 585 ms (Wilson y Laurent
//       2005 Fig. 2C3, digitalizada: fly/fusion/inhibicion/gabab_cinetica.log). Conductancia de pico por sinapsis 🟡: GABAB_PS, DESPEJADA de la
//       única pareja LN→PN medida (Yaksi y Wilson 2010 Fig. 2C: ≈ 0,50 mV tras 500 ms a ≈ 75 Hz; fly/fusion/inhibicion/calibrar_gabab.log).
//   Uso:  inhibicion: {}                                  → solo cloro, valores de arriba
//         inhibicion: { gabaB: { pre, post } }            → cloro + GABA_B donde digan pre y post (Uint8Array por neurona)
//         cada número se puede cambiar: { ECl (número o lista por neurona), gCl (pS), tauSubida, tauCaida, gabaB: { g (pS), E, tauSubida, tauCaida } }
//   La opción SUSTITUYE al parche parcheLNPN (usar los dos a la vez da error). El cansancio de la sinapsis se aplica igual que antes.
//   Cálculo: la conductancia se toma constante durante el paso (su valor a mitad de paso) y con ella la ecuación se resuelve exacta, igual que ya se
//   hacía con la conductancia de la adaptación; en las neuronas de dos partes, regla del trapecio. Una neurona con conductancia inhibidora abierta
//   sigue «despierta» y no pasa a «relajación» hasta que la conductancia baja de EPS_G.
// ---------------------------------------------------------------- EL DISPARO: ZONA DE DISPARO Y SOMA (17/11/2026, Fable; opción `disparo`; APAGADA POR DEFECTO)
//   Sin la opción el motor da exactamente las mismas cifras (fly/fusion/al_noche/igualdad_M3.log). Hoy solo se enciende para PN y LN del lóbulo antenal.
//   El modelo no dibuja el disparo: «integra hasta el umbral, apunta un disparo y vuelve al reposo». Eso se queda tal cual, pero ahora se entiende como lo que
//   pasa en la ZONA DE DISPARO de la neurona (decisión de Alberto del 14/11 intacta: la variable de siempre, V, sigue integrando y volviendo al reposo).
//   La opción añade dos cosas, por neurona:
//   · disparo.tRef[i] (ms; 0 = el de siempre, T_REF): REFRACTARIO PROPIO = intervalo mínimo entre disparos que esa neurona puede sostener, medido como
//     1 / (frecuencia máxima sostenida con corriente). Representa lo que tardan el sodio y el potasio en recuperarse tras cada disparo (el mecanismo no se
//     dibuja; se pone su duración medida). PN: 1000/163 = 6,1 ms 🟡 (Kazama y Wilson 2008 Fig. 9A, línea de puntos, n = 8). Con él la curva corriente →
//     disparo deja de ser una recta y se dobla hacia ese techo: f = 1 / (tRef + tiempo de carga).
//   · disparo.huella[i] (mV; < 0 = sin soma aparte): EL SOMA COMO VARIABLE APARTE. El soma (donde está el electrodo; y las uniones eléctricas, que en la
//     mosca ven el voltaje real de la neurona) recibe las MISMAS corrientes que la zona de disparo, pero NO vuelve al reposo en cada disparo: solo recibe una
//     HUELLA (baja `huella` mV, lo que le llega del reinicio de la zona de disparo). 🟢 En la PN el disparo mide en el soma solo 5–15 mV (Gouwens y Wilson
//     2009): el soma está lejos de donde nace el disparo. Así el voltaje medio del soma SUBE con la frecuencia (medido: Gouwens 2009 Fig. 7C; Kazama 2011
//     Fig. 3E) en vez de quedarse clavado entre el reposo y el umbral. Qué ve cada cosa:
//       v(i) (electrodo) y uniones eléctricas → el soma · umbral, reinicio, adaptación y fuerza de la inhibición → la zona de disparo (como siempre; vZona(i)).
//     En el soma la corriente excitadora se reduce al acercarse al potencial de inversión nicotínico (× (E_nic − V)/(E_nic − reposo) ⚪/🟢 +8,9 mV): sin eso un
//     soma que no se reinicia subiría sin límite con una entrada fuerte. Cálculo del soma: Euler implícito con el paso del motor.
// Integración EXACTA de la ecuación lineal en cada paso (corriente = suma de exponenciales). Solo se calculan las neuronas
// «despiertas» (con voltaje o corriente fuera del reposo); el resto no cuesta nada.
'use strict'
const T_REF = 2.0        // ms ⚪ SUPUESTO (§6.6): no hay medida de refractario; duración de la espiga (Seki 2010: 1,86–2,12 ms)
const PA_SINAPSIS = 0.99 // pA por sinapsis (pico) 🟢
const RETARDO = 1.3      // ms 🟢/⚪
const TAU_SUBIDA = 1.0, TAU_ACH = 3.0, TAU_ACH_LENTA = 28.0, TAU_INH = 25.0 // ms · TAU_ACH_LENTA: 🟡 Nagel 2015 Fig. 2b (15/11, Opus; antes 80, ver abajo)
const FRAC_LENTA = 0.06 / 0.28 // 21 % del pico en ORN→PN (Nagel 2015)
const P_LIB = 0.79, W_LENTOS = 0.45, TAU_REP_LENTA = 7500, TAU_REP_RAPIDA = 50 // cansancio 'dos_poblaciones'
const NAGEL = { fRapida: 0.77, tauRapida: 1006, fLenta: 0.91, tauLenta: 629 }  // cansancio 'nagel'
const EPS_V = 1e-3, EPS_I = 1e-4 // mV y pA por debajo de los cuales una neurona vuelve exactamente al reposo y se duerme 🔧
// opción `inhibicion` (16/11, Fable; origen de cada valor en la cabecera y en lecturas-fable-16nov-inh/RESUMEN.md)
const E_CLORO = -70            // mV 🟡
const E_NICOTINICO = 8.9, V_FIJACION_EPSC = -78   // mV 🟢 Su y O'Dowd 2003 · 🟢 Kazama y Wilson 2008 (−65 sin corregir − 13 de potencial de unión)
const INH_TAU_SUBIDA = 1.0, INH_TAU_CAIDA = 10.0  // ms ⚪ · 🟡 Huang 2010 Fig. 5A
const E_POTASIO_GABAB = -97    // mV 🟢 Gouwens y Wilson 2009
const GABAB_TAU_SUBIDA = 15, GABAB_TAU_CAIDA = 585   // ms 🟡 Wilson y Laurent 2005 Fig. 2C3
const GABAB_PS = 0.34  // pS de pico por sinapsis 🟡 despejado de Yaksi y Wilson 2010 Fig. 2C (fly/fusion/inhibicion/calibrar_gabab.log)
const EPS_G = 1e-6             // nS por debajo de los cuales una conductancia inhibidora se da por cerrada 🔧 (× 100 mV = EPS_I)

function leerMembrana(membrana) {
  if (membrana.R) return { N: membrana.R.length, R: Float32Array.from(membrana.R), C: Float32Array.from(membrana.C), V0: Float32Array.from(membrana.V0), dist: Float32Array.from(membrana.dist),
    C2: membrana.C2 ? Float32Array.from(membrana.C2) : null, tau: membrana.tau ? Float32Array.from(membrana.tau) : null }
  const dv = new DataView(membrana), magia = dv.getUint32(0, true); if (magia !== 0x314D454D && magia !== 0x324D454D) throw new Error('membrana: formato desconocido') // 'MEM1' (4 vectores) o 'MEM2' (6: + C2 y tau)
  const N = dv.getUint32(4, true), v = k => new Float32Array(membrana.slice(8 + 4 * N * k, 8 + 4 * N * (k + 1))), dos = magia === 0x324D454D
  return { N, R: v(0), C: v(1), V0: v(2), dist: v(3), C2: dos ? v(4) : null, tau: dos ? v(5) : null }
}
// cantidades de adaptación por neurona: ArrayBuffer 'ADA1' (adapt-fusion.bin.gz descomprimido: N y 5 vectores Float32[N]: rho de A, rho de B, c de C,
// gamma de D en mV, rho de E) → objeto para la opción `adapt`. Datos y origen: fly/fusion/adaptacion/adapt.py. Los mecanismos con todo a cero no se activan.
const C_TAU_ENTRADA = 3580  // ms 🟢 Wang et al. 2013, Tabla S1: entrada en la inactivación lenta del sodio (DmNav9-1, a −10 mV)
const D_TECHO = 23, D_TAU = 7000 // mV y ms 🟡 Pulver y Griffith 2010, Fig. 5c (ajuste) y Fig. 1e
function leerAdapt(buf) { const dv = new DataView(buf); if (dv.getUint32(0, true) !== 0x31414441) throw new Error('adapt: formato desconocido'); const N = dv.getUint32(4, true), v = k => new Float32Array(buf.slice(8 + 4 * N * k, 8 + 4 * N * (k + 1)))
  const o = {}, hay = a => a.some(x => x !== 0), [a, b, c, d, e] = [0, 1, 2, 3, 4].map(v); if (hay(a)) o.A = { rho: a }; if (hay(b)) o.B = { rho: b }; if (hay(c)) o.C = { c, tauEntrada: C_TAU_ENTRADA }; if (hay(d)) o.D = { gamma: d, Imax: D_TECHO, tauN: D_TAU }; if (hay(e)) o.E = { rho: e }; return Object.keys(o).length ? o : null }
// tabla de calibración de la entrada de los sentidos: ArrayBuffer 'ENT1' (entrada-fusion.bin.gz descomprimido: n, nf, dt, ruido, f[nf], idx[n], I[n·nf] pA)
// o { dt, ruido, f, idx, I }. La genera fly/fusion/sentidos/calibrar.js.
function leerEntrada(e) { if (e.idx) return { dt: e.dt, ruido: e.ruido, f: Float32Array.from(e.f), idx: Int32Array.from(e.idx), I: Float32Array.from(e.I) }
  const dv = new DataView(e); if (dv.getUint32(0, true) !== 0x31544E45) throw new Error('entrada: formato desconocido'); const n = dv.getUint32(4, true), nf = dv.getUint32(8, true), dt = dv.getFloat32(12, true), ruido = dv.getFloat32(16, true)
  let o = 20; const f = new Float32Array(e.slice(o, o + 4 * nf)); o += 4 * nf; const idx = new Int32Array(e.slice(o, o + 4 * n)); o += 4 * n; return { dt: Math.round(dt * 1e6) / 1e6, ruido: Math.round(ruido * 1e6) / 1e6, f, idx, I: new Float32Array(e.slice(o, o + 4 * n * nf)) } }
// factor que normaliza e^(−t/τd) − e^(−t/τr) a pico 1
function norma(td, tr) { const tp = Math.log(td / tr) * td * tr / (td - tr); return 1 / (Math.exp(-tp / td) - Math.exp(-tp / tr)) }

// membrana: ArrayBuffer 'MEM1' o 'MEM2' (descomprimido) o { R, C, V0, dist [, C2, tau] }  (R = resistencia de entrada MΩ · C = capacidad de la
//           parte cercana pF · C2 = capacidad del resto pF, 0 = neurona de una parte · tau = constante de membrana ms, solo si C2 > 0)
// conectoma: ArrayBuffer FLY1 (conectoma-fusion.bin.gz descomprimido) o { rowptr, post, w } (w = signo × nº de sinapsis) o null (neuronas sueltas)
// clases: Uint8Array por neurona (bit 0 = ORN, bit 1 = PN) o null → sin componente lenta
// cansancio: 'dos_poblaciones' | 'nagel' | 'no'. sinCansancio: Uint8Array por neurona (1 = las sinapsis de esa neurona no se cansan) para
//            apagarlo por tipo de sinapsis y comparar.
// electricas: ArrayBuffer 'GAP1' (electricas-fusion.bin.gz descomprimido) o { i, j, g } (g en nS) o null → sin sinapsis eléctricas
// propia: ArrayBuffer 'PRO1' (propia-fusion.bin.gz descomprimido: N, Float32 I[N] en pA, Uint8 enResto[N]) o { I, enResto } o null
function createBrainReal(membrana, conectoma = null, { dt = 0.1, clases = null, paSinapsis = PA_SINAPSIS, cansancio = 'dos_poblaciones', sinCansancio = null, electricas = null, adapt = null, propia = null, pasoDormida = 5, cansancioLN = null, cansancioORN = null, disparo = null, presinaptica = null, parcheLNPN = 1, inhibicion = null, entrada = null, espontanea = null, ruidoEntrada = 1.5, seed = 12345, retardos = null, full2 = null } = {}) {
  if (!['dos_poblaciones', 'nagel', 'no'].includes(cansancio)) throw new Error('cansancio desconocido: ' + cansancio)
  const { N, R, C, V0, dist, C2, tau: TAUM } = leerMembrana(membrana)
  let rowptr = new Uint32Array(N + 1), post = new Uint32Array(0), wraw = new Int16Array(0)
  if (conectoma && conectoma.rowptr) ({ rowptr, post, w: wraw } = conectoma)
  else if (conectoma) { const u = new Uint32Array(conectoma, 0, 3); if (u[0] !== 0x464C5931) throw new Error('conectoma: formato desconocido'); if (u[1] !== N) throw new Error(`conectoma (${u[1]}) y membrana (${N}) no tienen las mismas neuronas`)
    rowptr = new Uint32Array(conectoma, 12, N + 1); post = new Uint32Array(conectoma, 12 + (N + 1) * 4, u[2]); wraw = new Int16Array(conectoma, 12 + (N + 1) * 4 + u[2] * 4, u[2]) }
  const esORN = i => !!(clases && (clases[i] & 1)), esPN = i => !!(clases && (clases[i] & 2)), esLN = i => !!(clases && (clases[i] & 4))
  // ---- estado
  const V = Float64Array.from(V0), Iext = new Float32Array(N), Ref = new Float64Array(N).fill(-1)
  // corriente sináptica como suma de 4 exponenciales: A1 (subida, τ 1), A3 (ACh rápida), A80 (ACh lenta ORN→PN), A25 (inhibición); pA
  const A1 = new Float32Array(N), A3 = new Float32Array(N), A80 = new Float32Array(N), A25 = new Float32Array(N)
  const nF = norma(TAU_ACH, TAU_SUBIDA), nS = norma(TAU_ACH_LENTA, TAU_SUBIDA), nI = norma(TAU_INH, TAU_SUBIDA)
  const e1 = Math.exp(-dt / TAU_SUBIDA), e3 = Math.exp(-dt / TAU_ACH), e80 = Math.exp(-dt / TAU_ACH_LENTA), e25 = Math.exp(-dt / TAU_INH)
  // por neurona: e^(−dt/τm) y cuánto voltaje deja en un paso cada exponencial de corriente de 1 pA (solución exacta)
  const Em = new Float64Array(N), K1 = new Float32Array(N), K3 = new Float32Array(N), K80 = new Float32Array(N), K25 = new Float32Array(N)
  const kde = (tk, ek, tm, em, r) => (Math.abs(tk - tm) < 1e-6 ? r / 1000 * (dt / tm) * em : r / 1000 * tk / (tk - tm) * (ek - em))
  for (let i = 0; i < N; i++) { if (!(R[i] > 0 && C[i] > 0)) throw new Error('membrana: R o C no válidos en la neurona ' + i)
    const tm = R[i] * C[i] / 1000, em = Math.exp(-dt / tm); Em[i] = em
    K1[i] = kde(TAU_SUBIDA, e1, tm, em, R[i]); K3[i] = kde(TAU_ACH, e3, tm, em, R[i]); K80[i] = kde(TAU_ACH_LENTA, e80, tm, em, R[i]); K25[i] = kde(TAU_INH, e25, tm, em, R[i]) }
  // ---- NEURONAS DE DOS PARTES. Modo «media» m = (C·u1 + C2·u2)/(C + C2): decae con tau y lo empuja I/(C + C2). Modo «diferencia» d = u1 − u2:
  //      decae con 1/b y lo empuja I/C. u1 = m + wD·d ; u2 = m − (1 − wD)·d  con wD = C2/(C + C2). Para el modo m se reutilizan Em y K*; RM es su «resistencia».
  const RM = Float32Array.from(R); let hayDos = false
  if (C2) for (let i = 0; i < N; i++) if (C2[i] > 0) { hayDos = true; break }
  const dos = hayDos ? new Uint8Array(N) : null, V2 = hayDos ? Float64Array.from(V0) : null, wD = hayDos ? new Float32Array(N) : null, GC = hayDos ? new Float32Array(N) : null, RD = hayDos ? new Float32Array(N) : null
  const Ed = hayDos ? new Float64Array(N) : null, D1 = hayDos ? new Float32Array(N) : null, D3 = hayDos ? new Float32Array(N) : null, D80 = hayDos ? new Float32Array(N) : null, D25 = hayDos ? new Float32Array(N) : null
  if (hayDos) for (let i = 0; i < N; i++) { if (!(C2[i] > 0)) continue
    const tm = TAUM ? TAUM[i] : NaN, g1 = C[i] / tm, g2 = C2[i] / tm, x = 1000 / R[i] - g1
    if (!(tm > 0) || !(x > 0) || !(x < g2)) throw new Error(`membrana: la neurona ${i} no puede ser de dos partes con R ${R[i]} MΩ, C ${C[i]} pF, C2 ${C2[i]} pF y tau ${tm} ms`)
    const gc = x * g2 / (g2 - x), Ct = C[i] + C2[i], b = 1 / tm + gc * (1 / C[i] + 1 / C2[i]), td = 1 / b, em = Math.exp(-dt / tm), ed = Math.exp(-dt / td), rm = 1000 * tm / Ct, rd = 1000 * td / C[i]
    dos[i] = 1; GC[i] = gc; wD[i] = C2[i] / Ct; RM[i] = rm; RD[i] = rd; Em[i] = em; Ed[i] = ed
    K1[i] = kde(TAU_SUBIDA, e1, tm, em, rm); K3[i] = kde(TAU_ACH, e3, tm, em, rm); K80[i] = kde(TAU_ACH_LENTA, e80, tm, em, rm); K25[i] = kde(TAU_INH, e25, tm, em, rm)
    D1[i] = kde(TAU_SUBIDA, e1, td, ed, rd); D3[i] = kde(TAU_ACH, e3, td, ed, rd); D80[i] = kde(TAU_ACH_LENTA, e80, td, ed, rd); D25[i] = kde(TAU_INH, e25, td, ed, rd) }
  // ---- corriente propia y lugar del disparo
  let Iprop = new Float32Array(N), enResto = null, hayPropia = false
  if (propia) { let pi, pr
    if (propia.I || propia.enResto) { pi = propia.I; pr = propia.enResto }
    else { const dv = new DataView(propia); if (dv.getUint32(0, true) !== 0x314F5250) throw new Error('propia: formato desconocido'); if (dv.getUint32(4, true) !== N) throw new Error('propia: no tiene las mismas neuronas que la membrana') // 'PRO1'
      pi = new Float32Array(propia.slice(8, 8 + 4 * N)); pr = new Uint8Array(propia, 8 + 4 * N, N) }
    if (pi) { Iprop = Float32Array.from(pi); hayPropia = Iprop.some(x => x !== 0) }
    if (pr) for (let i = 0; i < N; i++) if (pr[i]) { if (!hayDos || !dos[i]) throw new Error(`propia: la neurona ${i} tiene «disparo en el resto» pero no es de dos partes`); if (!enResto) enResto = new Uint8Array(N); enResto[i] = 1 } }
  // ---- opción `disparo` (17/11): refractario propio y soma aparte (ver la cabecera). Sin la opción: dTRef = SOMA = null y nada de esto interviene.
  const dTRef = disparo && disparo.tRef ? Float32Array.from(disparo.tRef) : null, dHue = disparo && disparo.huella ? Float32Array.from(disparo.huella) : null
  const SOMA = dHue && dHue.some(x => x >= 0) ? Float64Array.from(V0) : null, SOMA2 = SOMA && hayDos ? Float64Array.from(V0) : null, conSoma = SOMA ? Uint8Array.from(dHue, x => (x >= 0 ? 1 : 0)) : null
  const tRefDe = i => (dTRef !== null && dTRef[i] > 0 ? dTRef[i] : T_REF)
  // disparo.reinicio[i] (mV; 20/11/2026, aprobado por Alberto SOLO para las Full; ≤ 0 o sin la opción = el de siempre, reinicio al reposo): tras el disparo la
  //   zona de disparo vuelve a «umbral − reinicio» y no al reposo (corrige P5 en esa neurona). ⚪ sin dato directo; se saca del n.º de disparos de la ráfaga inicial.
  // disparo.bajon[i] (mV; 21/11/2026, aprobado por Alberto SOLO para las Full, prueba 29; ≤ 0 o sin la opción = lo de arriba): BAJÓN RÁPIDO MEDIDO. Tras el disparo
  //   la zona de disparo vuelve a «voltaje del soma − bajon» (sin soma aparte: voltaje de la zona antes del paso − bajon). Representa la poshiperpolarización
  //   rápida (potasio rápido, p. ej. BK): Seki 2010 Tabla 1 la mide como «mínimo tras el disparo − voltaje medio del trazo» (NP2426_class1 −4,6 ± 2,3 mV 🟢).
  //   Con esta opción el RESTO (parte lejana, el árbol de ramas) NO se reinicia: el bajón es de la zona de disparo. Tiene prioridad sobre `reinicio`.
  const dBaj = disparo && disparo.bajon ? Float32Array.from(disparo.bajon) : null, VBaj = dBaj ? new Float64Array(N) : null
  const conBajon = i => dBaj !== null && dBaj[i] > 0, fijaBajon = (i, va) => { if (conBajon(i)) VBaj[i] = (SOMA !== null && conSoma[i] ? SOMA[i] : va) - dBaj[i] }
  const dRei = disparo && disparo.reinicio ? Float32Array.from(disparo.reinicio) : null, vRe = i => (conBajon(i) ? VBaj[i] : dRei !== null && dRei[i] > 0 ? V0[i] + dist[i] - dRei[i] : V0[i])
  const somaQuieta = i => Math.abs(SOMA[i] - V0[i]) < EPS_V && (SOMA2 === null || !dos[i] || Math.abs(SOMA2[i] - V0[i]) < EPS_V)
  let v2n = 0   // voltaje del resto que deja el último cálculo de avanzaDos
  // un paso EXACTO de una neurona de dos partes sin adaptación activa: devuelve el voltaje nuevo de la parte cercana y deja en v2n el del resto
  function avanzaDos(i, a1, a3, a80, a25) { const u1 = V[i] - V0[i], d0 = u1 - (V2[i] - V0[i]), m0 = u1 - wD[i] * d0, I = (Iext[i] + Iprop[i] + Igap[i]) / 1000
    const m = m0 * Em[i] + a1 * K1[i] + a3 * K3[i] + a80 * K80[i] + a25 * K25[i] + RM[i] * I * (1 - Em[i]), d = d0 * Ed[i] + a1 * D1[i] + a3 * D3[i] + a80 * D80[i] + a25 * D25[i] + RD[i] * I * (1 - Ed[i])
    v2n = V0[i] + m - (1 - wD[i]) * d; return V0[i] + m + wD[i] * d }
  // carga que mete cada exponencial de corriente de 1 pA en un paso (para el cálculo con adaptación en dos partes)
  const q1 = TAU_SUBIDA * (1 - e1), q3 = TAU_ACH * (1 - e3), q80 = TAU_ACH_LENTA * (1 - e80), q25 = TAU_INH * (1 - e25)
  // ---- ADAPTACIÓN (paso 7): mecanismos A–E. Sin `adapt`, nada de esto interviene y el cálculo es el de siempre.
  const AA = (adapt && adapt.A) || null, BB = (adapt && adapt.B) || null, CC = (adapt && adapt.C) || null, DD = (adapt && adapt.D) || null, EE = (adapt && adapt.E) || null
  const FF = (adapt && adapt.F) || null   // F (20/11): inactivación RÁPIDA del sodio como umbral dinámico (Platkiewicz y Brette 2011); ver abajo
  const arrDe = x => (typeof x === 'number' ? new Float32Array(N).fill(x) : Float32Array.from(x))
  const EK = (adapt && adapt.EK) ?? -90, msDisparo = (adapt && adapt.msDisparo) ?? 1, vDisparo = (adapt && adapt.vDisparo) ?? 20
  // A
  const rhoA = AA ? (AA.nS != null ? Float32Array.from(arrDe(AA.nS), (g, i) => g * R[i] / 1000) : arrDe(AA.rho)) : null, Ca = AA ? new Float64Array(N) : null
  const tauCa = AA ? (AA.tauCa ?? 150) : 1, KCa = AA ? (AA.K ?? 10) : 1, nH = AA ? (AA.hill ?? 1) : 1, caEps = 1e-3 * KCa, eCaDt = Math.exp(-dt / tauCa)
  const actA = nH === 1 ? c => c / (KCa + c) : c => { const x = Math.pow(c / KCa, nH); return x / (1 + x) }
  // B
  const rhoB = BB ? (BB.nS != null ? Float32Array.from(arrDe(BB.nS), (g, i) => g * R[i] / 1000) : arrDe(BB.rho)) : null
  const vHalfB = BB ? (BB.vHalf ?? -15) : 0, kB = BB ? (BB.k ?? 17) : 1, tF0 = BB ? (BB.tauRapida ?? 79) : 1, tS0 = BB ? (BB.tauLenta ?? 1665) : 1, fracB = BB ? (BB.fraccionRapida ?? 0.5) : 0.5
  const ginfB = v => 1 / (1 + Math.exp((vHalfB - v) / kB)), chB0 = Math.cosh((0 - vHalfB) / (2 * kB)), tauB = (t0, v) => t0 * chB0 / Math.cosh((v - vHalfB) / (2 * kB))
  const wrB = BB ? Float32Array.from(V0, ginfB) : null, Wf = BB ? Float64Array.from(wrB) : null, Ws = BB ? Float64Array.from(wrB) : null
  const spBf = BB ? 1 - Math.exp(-msDisparo / tauB(tF0, vDisparo)) : 0, spBs = BB ? 1 - Math.exp(-msDisparo / tauB(tS0, vDisparo)) : 0, gSpB = BB ? ginfB(vDisparo) : 0
  const xB = i => rhoB[i] * (fracB * (Wf[i] - wrB[i]) + (1 - fracB) * (Ws[i] - wrB[i]))
  function relaxB(i, v, h = dt) { const wi = ginfB(v), ch = chB0 / Math.cosh((v - vHalfB) / (2 * kB)); Wf[i] = wi + (Wf[i] - wi) * Math.exp(-h / (tF0 * ch)); Ws[i] = wi + (Ws[i] - wi) * Math.exp(-h / (tS0 * ch)) }
  // C
  const cC = CC ? arrDe(CC.c) : null
  const kC = CC ? (CC.k ?? 5) : 1, tCf = CC ? (CC.tauRapida ?? 230) : 1, tCs = CC ? (CC.tauLenta ?? 5100) : 1, fracC = CC ? (CC.fraccionRapida ?? 0.8) : 0.8, kaC = CC ? (CC.ka ?? 5) : 0
  const vHalfC = i => V0[i] + dist[i] - 5 * (cC[i] - 1)            // centrada en el umbral PROPIO
  const sAbsC = (i, v) => 1 / (1 + Math.exp((v - vHalfC(i)) / kC))
  const sRestC = CC ? Float32Array.from(cC, (c, i) => (c > 0 ? sAbsC(i, V0[i]) : 1)) : null
  const Sf = CC ? new Float64Array(N).fill(1) : null, Ss = CC ? new Float64Array(N).fill(1) : null
  const tEntC = CC && CC.tauEntrada ? CC.tauEntrada : 0, eEntC = tEntC ? Math.exp(-dt / tEntC) : 0
  const eCf = Math.exp(-dt / tCf), eCs = Math.exp(-dt / tCs), spCf = Math.exp(-msDisparo / (tEntC || tCf)), spCs = Math.exp(-msDisparo / (tEntC || tCs))
  const dispC = i => fracC * Sf[i] + (1 - fracC) * Ss[i]
  function relaxC(i, v, h = 0) { if (!(cC[i] > 0)) return; const r = Math.min(1 / sRestC[i], sAbsC(i, v) / sRestC[i]), en = h ? (tEntC ? Math.exp(-h / tEntC) : 0) : eEntC, ef = h ? Math.exp(-h / tCf) : eCf, es = h ? Math.exp(-h / tCs) : eCs
    Sf[i] = r + (Sf[i] - r) * (tEntC && r < Sf[i] ? en : ef); Ss[i] = r + (Ss[i] - r) * (tEntC && r < Ss[i] ? en : es) }
  const subeUmbral = i => (CC && cC[i] > 0 ? -kaC * Math.log(Math.max(1e-6, dispC(i))) : 0)
  // D
  const gD = DD ? arrDe(DD.gamma) : null, Nn = DD ? new Float64Array(N) : null
  const ImaxD = DD ? (DD.Imax ?? 15) : 0, tauN = DD ? (DD.tauN ?? 10000) : 1, nMaxD = DD ? (DD.nMax ?? 3000) : 1, nEps = 0.2
  const KnD = i => ImaxD / Math.max(1e-9, gD[i]), ipD = i => (Nn[i] > 0 ? ImaxD * Nn[i] / (Nn[i] + KnD(i)) : 0)    // mV
  const bombear = (i, h = dt) => { const n = Nn[i], Kn = KnD(i), Rb = Kn / tauN, k1 = -Rb * n / (n + Kn), nm = Math.max(0, n + k1 * h / 2), r = n - Rb * nm / (nm + Kn) * h; return r > 0 ? r : 0 }
  // E
  const rhoE = EE ? (EE.nS != null ? Float32Array.from(arrDe(EE.nS), (g, i) => g * R[i] / 1000) : EE.nSporPF != null ? Float32Array.from(C, (c, i) => EE.nSporPF * c * R[i] / 1000) : arrDe(EE.rho)) : null
  const vAE = EE ? (EE.vHalfAct ?? -12.1) : 0, kAE = EE ? (EE.kAct ?? 11) : 1, vIE = EE ? (EE.vHalfInact ?? -40) : 0, kIE = EE ? (EE.kInact ?? 5) : 1, tInE = EE ? (EE.tauInact ?? 45) : 1, tReE = EE ? (EE.tauRec ?? 115) : 1
  const mInfE = v => 1 / (1 + Math.exp((vAE - v) / kAE)), hInfE = v => 1 / (1 + Math.exp((v - vIE) / kIE))
  const hrE = EE ? Float32Array.from(V0, hInfE) : null, x0E = EE ? Float32Array.from(V0, (v, i) => mInfE(v) * hrE[i]) : null, Hs = EE ? Float64Array.from(hrE) : null
  const eInE = Math.exp(-dt / tInE), eReE = Math.exp(-dt / tReE), spE = Math.exp(-msDisparo / tInE), hSpE = hInfE(vDisparo)
  const xE = (i, v) => rhoE[i] * (mInfE(v) * Hs[i] - x0E[i])
  function relaxE(i, v, h = 0) { const hi = hInfE(v); Hs[i] = hi + (Hs[i] - hi) * (hi < Hs[i] ? (h ? Math.exp(-h / tInE) : eInE) : (h ? Math.exp(-h / tReE) : eReE)) }
  // F (20/11/2026, aprobado por Alberto «por probar no perdemos nada»): INACTIVACIÓN RÁPIDA DEL SODIO como umbral dinámico (Platkiewicz y Brette 2011 🟢:
  //   umbral = V_T − ka·ln h; h tiende a h∞(V) con su velocidad). h∞(V) = p + (1 − p)/(1 + e^((V − Vi)/ki)), normalizada a su valor en el reposo propio.
  //   Valores por defecto 🟢 DmNav9-1 en ovocitos (Wang 2013 Tabla 1; Fig. 2 y 5 🟡): Vi −41,4 mV, ki 4,8, ka 5,5 (pendiente de activación), entrada 7 ms,
  //   recuperación 3,8 ms (media de 2,1 a −70 y 5,5 a −50) ⚪, p 0,10 (parte que no se inactiva) 🟢/⚪. Durante el disparo (msDisparo a vDisparo) se inactiva.
  //   F.ka por neurona (0 = sin la pieza). Sin F, nada cambia.
  const kaF = FF ? arrDe(FF.ka ?? 5.5) : null, ViF = FF ? (FF.Vi ?? -41.4) : 0, kiF = FF ? (FF.ki ?? 4.8) : 1, pF = FF ? (FF.p ?? 0.1) : 0, tInF = FF ? (FF.tauIn ?? 7) : 1, tReF = FF ? (FF.tauRec ?? 3.8) : 1
  const hInfF = v => pF + (1 - pF) / (1 + Math.exp((v - ViF) / kiF)), hrF = FF ? Float32Array.from(V0, hInfF) : null, Hf = FF ? new Float64Array(N).fill(1) : null
  const eInF = Math.exp(-dt / tInF), eReF = Math.exp(-dt / tReF), spF = Math.exp(-msDisparo / tInF)
  function relaxF(i, v, h = 0) { if (!(kaF[i] > 0)) return; const r = Math.min(1, hInfF(v) / hrF[i]); Hf[i] = r + (Hf[i] - r) * (r < Hf[i] ? (h ? Math.exp(-h / tInF) : eInF) : (h ? Math.exp(-h / tReF) : eReF)) }
  const subeF = i => (FF && kaF[i] > 0 ? -kaF[i] * Math.log(Math.max(1e-6, Hf[i])) : 0)
  // qué neuronas llevan algún mecanismo
  const conAd = new Uint8Array(N); let hayAd = false
  for (let i = 0; i < N; i++) if ((AA && rhoA[i] > 0) || (BB && rhoB[i] > 0) || (CC && cC[i] > 0) || (DD && gD[i] > 0) || (EE && rhoE[i] > 0) || (FF && kaF[i] > 0)) { conAd[i] = 1; hayAd = true }
  const xDe = i => { let x = (AA && Ca[i] > 0 ? rhoA[i] * actA(Ca[i]) : 0) + (BB ? xB(i) : 0) + (EE ? xE(i, V[i]) : 0); return x < -0.5 ? -0.5 : x }
  const adQuieta = i => (!AA || Ca[i] < caEps) && (!BB || (Math.abs(Wf[i] - wrB[i]) < 1e-4 && Math.abs(Ws[i] - wrB[i]) < 1e-4)) && (!CC || (Math.abs(Sf[i] - 1) < 1e-4 && Math.abs(Ss[i] - 1) < 1e-4)) && (!DD || Nn[i] < nEps) && (!EE || Math.abs(Hs[i] - hrE[i]) < 1e-4) && (!FF || Math.abs(Hf[i] - 1) < 1e-4)
  function adReposo(i) { if (AA) Ca[i] = 0; if (BB) { Wf[i] = Ws[i] = wrB[i] } if (CC) { Sf[i] = Ss[i] = 1 } if (DD) Nn[i] = 0; if (EE) Hs[i] = hrE[i]; if (FF) Hf[i] = 1 }
  // tramo largo (h ms) de una neurona con adaptación a la que no le llega nada: mismas ecuaciones que pasoAd sin corrientes de entrada.
  // Una parte: solución exacta con x y bomba constantes en el tramo. Dos partes: Euler implícito (estable con tramos largos).
  const KD = hayAd && pasoDormida > 0 ? Math.max(1, Math.round(pasoDormida / dt)) : 0, pend = KD ? new Int32Array(N) : null
  let nCompletos = 0, nTramos = 0, nSaltados = 0   // contadores de diagnóstico: pasos completos, tramos largos y pasos ahorrados de neuronas con adaptación
  function dormita(i, h) {
    if (AA && Ca[i] > 0) Ca[i] *= Math.exp(-h / tauCa)
    if (DD && Nn[i] > 0) Nn[i] = bombear(i, h)
    const x = xDe(i), ip = DD ? ipD(i) : 0, va = V[i]; let v
    if (hayDos && dos[i]) { const g1 = C[i] / TAUM[i], g2 = C2[i] / TAUM[i], gc = GC[i], gx = x * 1000 / R[i], u1 = va - V0[i], u2 = V2[i] - V0[i]
      const m11 = 1 + h * (g1 + gx + gc) / C[i], m12 = -h * gc / C[i], m21 = -h * gc / C2[i], m22 = 1 + h * (g2 + gc) / C2[i], b1 = u1 + h * (-gx * (V0[i] - EK) - ip * 1000 / R[i]) / C[i], det = m11 * m22 - m12 * m21
      v = V0[i] + (b1 * m22 - m12 * u2) / det; V2[i] = V0[i] + (m11 * u2 - m21 * b1) / det }
    else if (x === 0 && ip === 0) v = V0[i] + (va - V0[i]) * Math.exp(-h * 1000 / (R[i] * C[i]))
    else { const q = 1 + x, vinf = V0[i] + (x * (EK - V0[i]) - ip) / q; v = vinf + (va - vinf) * Math.exp(-h * 1000 * q / (R[i] * C[i])) }
    const um = (va + v) / 2; if (BB) relaxB(i, um, h); if (CC) relaxC(i, um, h); if (EE) relaxE(i, um, h); if (FF) relaxF(i, um, h); V[i] = v
  }
  // un paso de una neurona CON adaptación (mismo orden que en el motor antiguo)
  function pasoAd(i, tn, a1, a3, a80, a25) {
    if (AA && Ca[i] > 0) Ca[i] *= eCaDt
    if (DD && Nn[i] > 0) Nn[i] = bombear(i)
    if (t < Ref[i] - 1e-9) { const v0 = vRe(i); if (BB) relaxB(i, v0); if (CC) relaxC(i, v0); if (EE) relaxE(i, v0); if (FF) relaxF(i, v0); return }   // refractaria: el voltaje está en el de reinicio (el reposo, salvo con disparo.reinicio; arreglo 20/11, hallazgo 18 de Fable)
    const x = xDe(i), ip = DD ? ipD(i) : 0, va = V[i]; let v
    const gI = INH && inhActiva(i) ? gInh(i) : 0, sI = gI !== 0 ? sInh : 0   // opción `inhibicion`: conductancia inhibidora (nS) y su Σ g·(V0 − E) (pA); 0 sin la opción
    const esDos = hayDos && dos[i]; let v2 = 0
    if (esDos && x === 0 && ip === 0 && gI === 0) { v = avanzaDos(i, a1, a3, a80, a25); v2 = v2n }
    else if (esDos) {   // dos partes con adaptación: la conductancia de adaptación y la bomba están en la parte cercana. Regla del trapecio (2.º orden) con la carga sináptica exacta del paso
      const g1 = C[i] / TAUM[i], g2 = C2[i] / TAUM[i], gc = GC[i], gxa = x * 1000 / R[i], gx = gxa + gI, u1 = va - V0[i], u2 = V2[i] - V0[i], h = dt / 2
      const a11 = -(g1 + gx + gc) / C[i], a12 = gc / C[i], a21 = gc / C2[i], a22 = -(g2 + gc) / C2[i]
      const s1 = ((a1 * q1 + a3 * q3 + a80 * q80 + a25 * q25) / dt + Iext[i] + Iprop[i] + Igap[i] - gxa * (V0[i] - EK) - sI - ip * 1000 / R[i]) / C[i]
      const b1 = u1 + h * (a11 * u1 + a12 * u2) + dt * s1, b2 = u2 + h * (a21 * u1 + a22 * u2), m11 = 1 - h * a11, m12 = -h * a12, m21 = -h * a21, m22 = 1 - h * a22, det = m11 * m22 - m12 * m21
      v = V0[i] + (b1 * m22 - m12 * b2) / det; v2 = V0[i] + (m11 * b2 - m21 * b1) / det }
    else if (x === 0 && ip === 0 && gI === 0) v = V0[i] + (va - V0[i]) * Em[i] + a1 * K1[i] + a3 * K3[i] + a80 * K80[i] + a25 * K25[i] + R[i] * (Iext[i] + Iprop[i] + Igap[i]) / 1000 * (1 - Em[i])
    else { const q = 1 + x + gI * R[i] / 1000, Rp = R[i] / q, tmp = R[i] * C[i] / 1000 / q, emp = Math.exp(-dt / tmp), vinf = V0[i] + (x * (EK - V0[i]) - sI * R[i] / 1000 - ip) / q    // exacto con x, ip y la conductancia inhibidora constantes en el paso
      v = vinf + (va - vinf) * emp + a1 * kde(TAU_SUBIDA, e1, tmp, emp, Rp) + a3 * kde(TAU_ACH, e3, tmp, emp, Rp) + a80 * kde(TAU_ACH_LENTA, e80, tmp, emp, Rp) + a25 * kde(TAU_INH, e25, tmp, emp, Rp) + Rp * (Iext[i] + Iprop[i] + Igap[i]) / 1000 * (1 - emp) }
    const um = (va + v) / 2; if (BB) relaxB(i, um); if (CC) relaxC(i, um); if (EE) relaxE(i, um); if (FF) relaxF(i, um)
    if ((esDos && enResto && enResto[i] ? v2 : v) >= V0[i] + dist[i] + subeUmbral(i) + subeF(i)) {
      fijaBajon(i, va); V[i] = vRe(i); Ref[i] = tn + tRefDe(i); if (esDos && !conBajon(i)) V2[i] = vRe(i)
      if (AA) Ca[i] += 1
      if (BB) { Wf[i] += (gSpB - Wf[i]) * spBf; Ws[i] += (gSpB - Ws[i]) * spBs }
      if (DD && gD[i] > 0) Nn[i] += 1 - Nn[i] / nMaxD
      if (EE) Hs[i] = hSpE + (Hs[i] - hSpE) * spE
      if (CC && cC[i] > 0) { Sf[i] *= spCf; Ss[i] *= spCs }
      if (FF && kaF[i] > 0) { const hs = Math.min(1, hInfF(vDisparo) / hrF[i]); Hf[i] = hs + (Hf[i] - hs) * spF }
      emitir(i, tn)
    } else { V[i] = v; if (esDos) V2[i] = v2 }
  }
  // ---- neuronas despiertas
  const slot = new Int32Array(N).fill(-1); let desp = new Int32Array(4096), nD = 0
  // ---- neuronas EN RELAJACIÓN (15/11, Opus; solo ahorro de cálculo, mismas cuentas). Una neurona con adaptación a la que ya no le llega nada (rama de
  //      tramos de pasoDormida) y SIN uniones eléctricas sale de la lista de despiertas: ya no se recorre en cada paso, solo cuando le toca su tramo
  //      (cubo del paso correspondiente) o cuando le llega algo. Al volver se le apuntan los pasos que se saltó (pend) y su corriente sináptica residual
  //      decae esos mismos pasos, exactamente como si hubiera seguido en la lista. Comprobación: adaptacion/prueba_dormida.js y comprobar_uso.js.
  const enRel = KD ? new Uint8Array(N) : null, relPaso = KD ? new Float64Array(N) : null, relVer = KD ? new Uint32Array(N) : null
  const cubos = KD ? Array.from({ length: KD + 1 }, () => []) : null; let nRel = 0
  const sinUniones = i => !gPtr || gPtr[i + 1] === gPtr[i]
  function decaeA(i, m) { for (let k = 0; k < m; k++) { A1[i] = A1[i] * e1; A3[i] = A3[i] * e3; A80[i] = A80[i] * e80; A25[i] = A25[i] * e25 }
    if (INH) for (let k = 0; k < m; k++) { GCd[i] *= eCd; GCr[i] *= eCr; if (GBd !== null) { GBd[i] *= eBd; GBr[i] *= eBr } if (GLd !== null) { GLd[i] *= eLd; GLr[i] *= eLr } } }
  function traer(i) { const m = paso - 1 - relPaso[i]; pend[i] += m; nSaltados += m; decaeA(i, m); enRel[i] = 0; relVer[i]++; nRel-- }   // vuelve a la lista de despiertas
  function despertar(i) { if (slot[i] >= 0) return; if (KD && enRel[i]) traer(i); if (nD === desp.length) { const h = new Int32Array(nD * 2); h.set(desp); desp = h } slot[i] = nD; desp[nD++] = i }
  // ---- sinapsis eléctricas: lista por neurona (cada unión aparece en las dos)
  let gPtr = null, gVec = null, gHi = null, gLo = null, nGap = 0; const Igap = new Float32Array(N)   // gHi: yo por encima de la vecina · gLo: yo por debajo
  if (electricas) { let gi, gj, ga, gb
    if (electricas.i) { ({ i: gi, j: gj } = electricas); ga = electricas.gAlta || electricas.g; gb = electricas.gBaja || electricas.g }
    else { const dv = new DataView(electricas); if (dv.getUint32(0, true) !== 0x32504147) throw new Error('electricas: formato desconocido'); const n = dv.getUint32(4, true) // 'GAP2'
      const v = (T, k) => new T(electricas.slice(8 + 4 * n * k, 8 + 4 * n * (k + 1))); gi = v(Uint32Array, 0); gj = v(Uint32Array, 1); ga = v(Float32Array, 2); gb = v(Float32Array, 3) }
    nGap = gi.length; const cnt = new Uint32Array(N + 1); for (let k = 0; k < nGap; k++) { cnt[gi[k] + 1]++; cnt[gj[k] + 1]++ }
    gPtr = new Uint32Array(N + 1); for (let i = 0; i < N; i++) gPtr[i + 1] = gPtr[i] + cnt[i + 1]
    gVec = new Uint32Array(2 * nGap); gHi = new Float32Array(2 * nGap); gLo = new Float32Array(2 * nGap); const pos = Uint32Array.from(gPtr.subarray(0, N))
    for (let k = 0; k < nGap; k++) { let q = pos[gi[k]]++; gVec[q] = gj[k]; gHi[q] = ga[k]; gLo[q] = gb[k]; q = pos[gj[k]]++; gVec[q] = gi[k]; gHi[q] = gb[k]; gLo[q] = ga[k] } }
  // ---- retardo sináptico: anillo de disparos pendientes de llegar
  // opción `retardos` (19/11/2026, DIAGNÓSTICO pedido por Alberto; apagada por defecto): retardo PROPIO de cada neurona emisora (ms, vector de N), el mismo
  // para todas sus sinapsis. Sin la opción: RETARDO fijo para todas, exactamente como antes.
  const pasosRetardo = Math.max(1, Math.round(RETARDO / dt)), PR = retardos ? Uint32Array.from(retardos, r => Math.max(1, Math.round(r / dt))) : null
  let maxPR = pasosRetardo; if (PR) for (let k = 0; k < PR.length; k++) if (PR[k] > maxPR) maxPR = PR[k]
  const anillo = Array.from({ length: maxPR + 1 }, () => [])
  const spikeCount = new Uint32Array(N), listeners = []
  const despertarPropias = () => { if (hayPropia) for (let i = 0; i < N; i++) if (Iprop[i] !== 0) despertar(i) }; despertarPropias()
  let t = 0, paso = 0
  // ---- cansancio: estado por neurona que envía (se pone al día solo cuando dispara)
  const Xa = new Float32Array(N).fill(1), Xb = new Float32Array(N).fill(1), Tult = new Float64Array(N).fill(-1e12)   // dos_poblaciones: a = lentos, b = rápidos · nagel: a = rápida, b = lenta
  let fRap = 1, fLen = 1, fLN = 1                    // fuerza (0–1) del último disparo emitido: componente rápida, lenta y (receptor→LN) la de las LN
  // CANSANCIO RECEPTOR→LN medido (15/11, Opus; aprobado por Alberto). Opción cansancioLN = { f, tau } (sin ella, todo como antes). 🟢 Nagel y Wilson 2016,
  // Fig. 6B (EPSC de LN con trenes a 10 Hz del nervio antenal, n = 9): tras cada disparo la amplitud × f = 0,75 y se recupera hacia 1 con τ = 1566 ms.
  // Las LN se cansan el doble que las PN (fly/fusion/cansancio/comparar_nagel2016.log). Como el estado es del receptor que envía, cada receptor lleva un
  // segundo estado solo para sus destinos LN (bit 2 de clases); hacia PN y el resto sigue el modelo general.
  const XLN = cansancioLN ? new Float64Array(N).fill(1) : null
  // CANSANCIO RECEPTOR→PN «DOS PASOS» (17/11, Fable; opción cansancioORN = { tauD, N, tauR }; APAGADA por defecto; solo con 'dos_poblaciones' y solo para los
  // receptores del olfato). Los sitios lentos (45 %, 7,5 s) quedan igual. Los sitios rápidos ya no se reponen solos en 50 ms (dato de larva): se recargan en
  // tauD ms desde una RESERVA de N «descargas completas de los sitios rápidos», que se rellena con tauR ms. Calibrado SOLO con Kazama y Wilson 2008
  // (carga frente a frecuencia, Fig. 9C–D 🟡; fly/fusion/al_noche/cansancio_fit.js): tauD 4 ms · N 6 · tauR 300 ms.
  //   cansancioORN.wLentos (17/11, Opus; opcional): fracción de sitios lentos SOLO de receptor→PN (sin ella, W_LENTOS = 0,45). 0,6 → nivel 0,41 a 7 Hz 🟡
  //   (Kazama 2008 Fig. 8D y S8D; Nagel 2015). Con 0,6 tauD, N y tauR siguen siendo los mejores para 9C–D (scratchpad cans/refit.js, CAMBIOS 17/11).
  const ORNres = cansancioORN && cansancio === 'dos_poblaciones' ? cansancioORN : null, Xr = ORNres ? new Float64Array(N).fill(ORNres.N) : null
  // PIEZA (c) (20/11/2026, aprobada por Alberto; al_noche/cansancio_banco2.js): cansancioORN.fd y .taud (opcionales; sin ellos, nada cambia): la componente
  //   RÁPIDA del EPSC receptor→PN se cansa además por su cuenta (cada disparo deja pasar 1 − fd de lo que quedaba; se recupera con taud ms). La lenta no.
  //   Motivo: Kazama 2008 Fig. 8F mide la ALTURA del pico (20 Hz → 0,35 · 50 Hz → ≈ 0 al final de 500 ms 🟡) mientras la CARGA (Fig. 9C–D) se mantiene; Nagel 2015
  //   Fig. 2: la rápida se cansa más que la lenta 🟢. ⚪ Se pone por neurona receptora (todas sus sinapsis a la vez), sin decidir si es pre o postsináptico.
  const Dd = ORNres && ORNres.fd > 0 ? new Float64Array(N).fill(1) : null
  // ⚠️ PARCHE (16/11, aprobado por Alberto como «arreglo de multiplicar»): opción parcheLNPN (uso: 0,15) multiplica la corriente de las sinapsis
  //   INHIBIDORAS LN → PN. NO es un mecanismo: corrige que la inhibición directa LN→PN salía ≈ 7× fuerte (Yaksi y Wilson 2010 Fig. 2C 🟡: una LN a
  //   ≈ 75 Hz, 500 ms, baja su PN ≈ 0,50 mV; el modelo 3,36 mV; margen 0,05–0,23; Huang 2010 🟢: «too small to be detected»). Investigación:
  //   ~/proyectos/mosca-lecturas/lecturas-fable-16nov-pn/RESUMEN.md. SI ALGO FALLA EN PN/LN, SOSPECHAR DE ESTE PARCHE. Quitarlo cuando la causa real
  //   (forma/carga de la sinapsis inhibidora, potencial de inversión, ganancia de las LN) esté resuelta.
  // ---- SINAPSIS INHIBIDORA COMO CONDUCTANCIA (16/11, Fable; opción `inhibicion`; ver la cabecera). Sin la opción (INH = null) nada de esto interviene.
  //      Estado por neurona: cada componente es una suma de dos exponenciales (caída y subida), en nS: cloro GCd + GCr · GABA_B GBd + GBr.
  const INH = inhibicion || null
  if (INH && parcheLNPN !== 1) throw new Error('flybrain-real: la opción `inhibicion` sustituye al parche LN→PN; no se pueden usar a la vez (quitar parcheLNPN)')
  const iTS = INH ? (INH.tauSubida ?? INH_TAU_SUBIDA) : 1, iTC = INH ? (INH.tauCaida ?? INH_TAU_CAIDA) : 2
  const gClSin = INH ? (INH.gCl != null ? INH.gCl / 1000 : paSinapsis / (E_NICOTINICO - V_FIJACION_EPSC)) : 0   // nS de pico por sinapsis
  const EClN = INH ? (typeof (INH.ECl ?? E_CLORO) === 'number' ? new Float32Array(N).fill(INH.ECl ?? E_CLORO) : Float32Array.from(INH.ECl)) : null
  const GBo = INH && INH.gabaB ? INH.gabaB : null
  if (GBo && !(GBo.pre && GBo.post && GBo.pre.length === N && GBo.post.length === N)) throw new Error('flybrain-real: inhibicion.gabaB necesita pre y post, una marca por neurona')
  const gbPre = GBo ? GBo.pre : null, gbPost = GBo ? GBo.post : null
  const bTS = GBo ? (GBo.tauSubida ?? GABAB_TAU_SUBIDA) : 1, bTC = GBo ? (GBo.tauCaida ?? GABAB_TAU_CAIDA) : 2, gBSin = GBo ? (GBo.g ?? GABAB_PS) / 1000 : 0, EKB = GBo ? (GBo.E ?? E_POTASIO_GABAB) : 0
  const nCl = INH ? norma(iTC, iTS) : 0, nGB = GBo ? norma(bTC, bTS) : 0
  const GCd = INH ? new Float64Array(N) : null, GCr = INH ? new Float64Array(N) : null, GBd = GBo ? new Float64Array(N) : null, GBr = GBo ? new Float64Array(N) : null
  const eCd = Math.exp(-dt / iTC), eCr = Math.exp(-dt / iTS), eBd = Math.exp(-dt / bTC), eBr = Math.exp(-dt / bTS), hCd = Math.sqrt(eCd), hCr = Math.sqrt(eCr), hBd = Math.sqrt(eBd), hBr = Math.sqrt(eBr)
  // ---- opción inhibicion.lnln (17/11, Opus; aprobada por Alberto; APAGADA si no se da): sinapsis inhibidora LN → LN medida (Nagel y Wilson 2016 Fig. 6D–F 🟡,
  //   luz sobre ≈ 50 LN GABA y corriente en las demás): NO se cansa y CRECE con el uso (facilitación: cada disparo suma fa al factor del emisor, que vuelve a 1
  //   con tauF), con cinética propia (subida tr, caída td). Solo cuando emisor y receptor son LN; el resto de sinapsis inhibidoras, igual que antes.
  //   Ajuste SOLO con esa figura (scratchpad lnln/fit.js): tr 10 · td 30 · fa 0,5 · tauF 400 ms. Conductancia de pico por sinapsis: LL.g (pS) si se da; si no, la misma que las demás (gCl ⚪).
  const LL = INH && INH.lnln ? INH.lnln : null
  const GLd = LL ? new Float64Array(N) : null, GLr = LL ? new Float64Array(N) : null, FLL = LL ? new Float64Array(N).fill(1) : null, TLL = LL ? new Float64Array(N).fill(-1e12) : null
  const gLLsin = LL && LL.g != null ? LL.g / 1000 : gClSin   // nS de pico por sinapsis LN → LN (LL.g en pS; sin él, el de las demás)
  const eLd = LL ? Math.exp(-dt / LL.td) : 1, eLr = LL ? Math.exp(-dt / LL.tr) : 1, hLd = Math.sqrt(eLd), hLr = Math.sqrt(eLr), nLL = LL ? norma(LL.td, LL.tr) : 0
  const inhActiva = i => Math.abs(GCd[i]) >= EPS_G || Math.abs(GCr[i]) >= EPS_G || (GBd !== null && (Math.abs(GBd[i]) >= EPS_G || Math.abs(GBr[i]) >= EPS_G)) || (GLd !== null && (Math.abs(GLd[i]) >= EPS_G || Math.abs(GLr[i]) >= EPS_G))
  function ceroInh(i) { GCd[i] = GCr[i] = 0; if (GBd !== null) GBd[i] = GBr[i] = 0; if (GLd !== null) GLd[i] = GLr[i] = 0 }
  let sInh = 0   // deja gInh: Σ g·(V0 − E) en pA (la parte de la corriente inhibidora que no depende del voltaje sobre el reposo)
  function gInh(i) {   // conductancia inhibidora total (nS) a MITAD del paso
    const gc = GCd[i] * hCd + GCr[i] * hCr + (GLd !== null ? GLd[i] * hLd + GLr[i] * hLr : 0); let g = gc; sInh = gc * (V0[i] - EClN[i])
    if (GBd !== null) { const gb = GBd[i] * hBd + GBr[i] * hBr; g += gb; sInh += gb * (V0[i] - EKB) }
    return g }
  // un paso de una neurona SIN adaptación con conductancia inhibidora abierta (las que llevan adaptación van por pasoAd, que la incluye).
  // Una parte: solución exacta con la conductancia constante en el paso. Dos partes: regla del trapecio con la carga sináptica exacta (como en pasoAd).
  function pasoInh(i, tn, a1, a3, a80, a25) {
    if (t < Ref[i] - 1e-9) return
    const gI = gInh(i), sI = sInh, va = V[i], Ie = Iext[i] + Iprop[i] + Igap[i], esDos = hayDos && dos[i]; let v, v2 = 0
    if (esDos) { const g1 = C[i] / TAUM[i], g2 = C2[i] / TAUM[i], gc = GC[i], u1 = va - V0[i], u2 = V2[i] - V0[i], h = dt / 2
      const a11 = -(g1 + gI + gc) / C[i], a12 = gc / C[i], a21 = gc / C2[i], a22 = -(g2 + gc) / C2[i]
      const s1 = ((a1 * q1 + a3 * q3 + a80 * q80 + a25 * q25) / dt + Ie - sI) / C[i]
      const b1 = u1 + h * (a11 * u1 + a12 * u2) + dt * s1, b2 = u2 + h * (a21 * u1 + a22 * u2), m11 = 1 - h * a11, m12 = -h * a12, m21 = -h * a21, m22 = 1 - h * a22, det = m11 * m22 - m12 * m21
      v = V0[i] + (b1 * m22 - m12 * b2) / det; v2 = V0[i] + (m11 * b2 - m21 * b1) / det }
    else { const q = 1 + gI * R[i] / 1000, Rp = R[i] / q, tmp = R[i] * C[i] / 1000 / q, emp = Math.exp(-dt / tmp), vinf = V0[i] - sI * R[i] / 1000 / q
      v = vinf + (va - vinf) * emp + a1 * kde(TAU_SUBIDA, e1, tmp, emp, Rp) + a3 * kde(TAU_ACH, e3, tmp, emp, Rp) + (a80 !== 0 ? a80 * kde(TAU_ACH_LENTA, e80, tmp, emp, Rp) : 0) + (a25 !== 0 ? a25 * kde(TAU_INH, e25, tmp, emp, Rp) : 0) + Rp * Ie / 1000 * (1 - emp) }
    if ((esDos && enResto && enResto[i] ? v2 : v) >= V0[i] + dist[i]) { fijaBajon(i, va); V[i] = vRe(i); if (esDos && !conBajon(i)) V2[i] = vRe(i); Ref[i] = tn + tRefDe(i); emitir(i, tn) } else { V[i] = v; if (esDos) V2[i] = v2 }
  }
  // ---- INHIBICIÓN PRESINÁPTICA de las LN sobre los terminales de los receptores del olfato (16/11, Opus; aprobado por Alberto: opción «b»).
  //   Opción presinaptica = { tau, ref, suelo, minLN, excluir } (sin ella, todo como antes). Regla de Nagel, Hong y Wilson 2015 (métodos, p. 17):
  //   la tasa de disparo de las LN, filtrada con una función alfa de τ = 25 ms 🟢 (Fig. 6, ChR2), DIVIDE la liberación del receptor: «equivalent to
  //   inhibition decreasing the probability of synaptic release, which governs both the rate of depression r and the amplitude».
  //   · Qué LN (opción b de Alberto): para cada receptor, la media de la tasa filtrada de las LN INHIBIDORAS que le hacen sinapsis en el conectoma,
  //     ponderada por su nº de sinapsis ⚪ (Nagel usa la media de todas las LN registradas).
  //   · Escala: factor p = ref / max(I, minLN), con ref = 4,6 Hz 🟢 (tasa espontánea de las LN, Nagel 2015) → p = 1 con las LN en su reposo (nuestra
  //     sinapsis de 0,99 pA y el cansancio se midieron in vivo CON esa inhibición de reposo). Nagel no reescaló I(t), y su Fig. 7c da en reposo
  //     ≈ 4,3–4,9 veces menos liberación con inhibición que sin ella 🟡 (lecturas-opus-16nov/Nagel_2015_inhibicion_presinaptica.md) → con
  //     minLN = 1 Hz (su desplazamiento de 1 en la Fig. 8) el techo al quitar la inhibición es 4,6. Suelo 0,07 🟡 (Olsen y Wilson 2008: GABA directo).
  //   · excluir: receptores sin inhibición presináptica (glomérulo V: sin GABA_B en el terminal, Root 2008) 🟡.
  //   · Las sinapsis LN → receptor dejan de actuar sobre el VOLTAJE del receptor (el disparo nace en la antena, lejos del terminal; el modelo no
  //     tiene antena): solo cuentan como pesos de esta regla. LÍMITE: las LN excitadoras → terminal se ignoran.
  //   · La liberación × p cambia la amplitud Y el gasto del cansancio (fracción liberada P_LIB·p, tope 1; en 'nagel' y cansancioLN, (1 − f)·p).
  const PRE = presinaptica && clases ? presinaptica : null
  let preP = null, preJ = null, preW = null, preY1 = null, preY2 = null, preT = null, preExc = null, fPre = 1
  //   17/11 (Fable; aprobado por Alberto): dos opciones más, apagadas si no se dan (sin ellas, las mismas cifras: al_noche/igualdad_M2.log):
  //   · presinaptica.pesos = { ptr, j, w } (ptr: Uint32[N+1]; j: LN; w: nº de sinapsis): lista de LN inhibidoras de cada receptor dada DESDE FUERA, para calcular
  //     los pesos con el conectoma COMPLETO aunque se simule con el de uso (≥ 5 sinapsis por pareja): con el de uso, 752 receptores se quedaban sin ninguna
  //     LN y por tanto sin freno (artefacto del umbral; p. ej. VM4). Tabla de uso: lab/motor/presinaptica-fusion.bin.gz (fly/fusion/al_noche/pesos_pre.js).
  //   · presinaptica.receptorAislado = true: NINGUNA sinapsis cambia el voltaje (ni el disparo) de un receptor del olfato, no solo las de LN inhibidoras:
  //     el disparo del receptor nace en la antena, lejos del terminal, y el modelo no tiene antena (misma razón ya aceptada para las LN). ⚪ qué hacen en
  //     la mosca las sinapsis excitadoras sobre el terminal no está medido.
  //   · presinaptica.lenta = { tau, frac } (17/11, paso 7; apagada si no se da): PARTE LENTA del freno (receptor GABA_B del terminal). La tasa de las LN que
  //     ve el terminal pasa a ser (1 − frac)·(tasa filtrada con 25 ms, la de siempre: GABA_A) + frac·(tasa filtrada con una exponencial de tau ms: GABA_B).
  //     Con las LN a ritmo constante da lo mismo que antes; cambia el curso en el tiempo: el freno tarda en irse cuando callan las LN. 🟢 Olsen y Wilson 2008:
  //     «A GABAB receptor antagonist blocked the late phase». tau 585 ms 🟡 (caída de la corriente GABA_B, Wilson y Laurent 2005 Fig. 2C3: dato independiente)
  //     · frac 0,7 🟡 (Olsen y Wilson 2008 Fig. 4: el antagonista de GABA_B quita ≈ 70 % de la supresión al final del olor).
  const preL = PRE && PRE.lenta ? PRE.lenta : null, preTauL = preL ? preL.tau : 1, preFracL = preL ? preL.frac : 0, preS = preL ? new Float64Array(N) : null
  const preAisla = !!(PRE && PRE.receptorAislado)
  if (PRE && PRE.pesos) { const q = PRE.pesos; if (q.ptr.length !== N + 1) throw new Error('presinaptica.pesos: ptr debe tener N + 1 elementos'); preP = Uint32Array.from(q.ptr); preJ = Uint32Array.from(q.j); preW = Float32Array.from(q.w)
    preY1 = new Float64Array(N); preY2 = new Float64Array(N); preT = new Float64Array(N); preExc = PRE.excluir || null }
  else if (PRE) { const cnt = new Uint32Array(N + 1)
    for (let j = 0; j < N; j++) if (esLN(j)) for (let e = rowptr[j]; e < rowptr[j + 1]; e++) if (wraw[e] < 0 && esORN(post[e])) cnt[post[e] + 1]++
    preP = new Uint32Array(N + 1); for (let i = 0; i < N; i++) preP[i + 1] = preP[i] + cnt[i + 1]
    preJ = new Uint32Array(preP[N]); preW = new Float32Array(preP[N]); const pos = Uint32Array.from(preP.subarray(0, N))
    for (let j = 0; j < N; j++) if (esLN(j)) for (let e = rowptr[j]; e < rowptr[j + 1]; e++) if (wraw[e] < 0 && esORN(post[e])) { const q = pos[post[e]]++; preJ[q] = j; preW[q] = -wraw[e] }
    preY1 = new Float64Array(N); preY2 = new Float64Array(N); preT = new Float64Array(N); preExc = PRE.excluir || null }
  const preTau = PRE ? (PRE.tau || 25) : 25, preRef = PRE ? (PRE.ref || 4.6) : 4.6, preSuelo = PRE ? (PRE.suelo ?? 0.07) : 0.07, preMin = PRE ? (PRE.minLN || 1) : 1
  const preInicio = () => { if (!PRE) return; const r = preRef / 1000; preY1.fill(r); preY2.fill(r); preT.fill(0); if (preS !== null) preS.fill(r) }   // LN en su reposo (disparos/ms)
  preInicio()
  function preAvanzar(j, cuando) { const d = cuando - preT[j]; if (d > 0) { const e = Math.exp(-d / preTau); preY2[j] = (preY2[j] + preY1[j] * d / preTau) * e; preY1[j] *= e; if (preS !== null) preS[j] *= Math.exp(-d / preTauL); preT[j] = cuando } }
  const preTasa = j => (preS !== null ? (1 - preFracL) * preY2[j] + preFracL * preS[j] : preY2[j])
  function preFactor(i, cuando) {   // factor de liberación del receptor i ahora
    if (preExc && preExc[i]) return 1; let sw = 0, sr = 0
    for (let q = preP[i]; q < preP[i + 1]; q++) { const j = preJ[q]; preAvanzar(j, cuando); sw += preW[q]; sr += preW[q] * preTasa(j) }
    if (!(sw > 0)) return 1; const hz = 1000 * sr / sw; return Math.max(preSuelo, preRef / Math.max(hz, preMin)) }
  function gastar(i, cuando) {
    fPre = 1
    if (PRE && esLN(i)) { preAvanzar(i, cuando); preY1[i] += 1 / preTau; if (preS !== null) preS[i] += 1 / preTauL }   // la LN suma su disparo a su tasa filtrada (alfa normalizada)
    if (PRE && esORN(i)) fPre = preFactor(i, cuando)
    if (cansancio === 'no' || (sinCansancio && sinCansancio[i])) { fRap = fLen = fLN = fPre; return }
    const d = cuando - Tult[i]; Tult[i] = cuando
    if (XLN && esORN(i)) { const A = 1 - (1 - XLN[i]) * Math.exp(-d / cansancioLN.tau); fLN = A * fPre; XLN[i] = A * Math.max(0, 1 - (1 - cansancioLN.f) * fPre) } else fLN = 0
    if (cansancio === 'dos_poblaciones') {
      const a = 1 - (1 - Xa[i]) * Math.exp(-d / TAU_REP_LENTA), pl = Math.min(1, P_LIB * fPre); let b
      if (ORNres !== null && esORN(i)) { let r = ORNres.N - (ORNres.N - Xr[i]) * Math.exp(-d / ORNres.tauR), m = (1 - Xb[i]) * (1 - Math.exp(-d / ORNres.tauD)); if (m > r) m = r; Xr[i] = r - m; b = Xb[i] + m }
      else b = 1 - (1 - Xb[i]) * Math.exp(-d / TAU_REP_RAPIDA)
      const wl = (ORNres !== null && ORNres.wLentos !== undefined && esORN(i)) ? ORNres.wLentos : W_LENTOS; fRap = fLen = (wl * a + (1 - wl) * b) * (fPre === 1 ? 1 : pl / P_LIB); Xa[i] = a * (1 - pl); Xb[i] = b * (1 - pl)
      // cansancioORN.separar (20/11, aprobado; opcional): la componente RÁPIDA del EPSC usa solo los sitios rápidos (con su reserva) y la LENTA solo los lentos
      //   (cansancio_relectura/INFORME.md §7c: «que solo la rápida sufra la reserva y la lenta solo el gasto lento» ⚪). Sin la opción, la mezcla de siempre.
      if (ORNres !== null && ORNres.separar && esORN(i)) { const k = fPre === 1 ? 1 : pl / P_LIB; fRap = b * k; fLen = a * k }
      if (Dd !== null && esORN(i)) { const D = 1 - (1 - Dd[i]) * Math.exp(-d / ORNres.taud); fRap *= D; Dd[i] = D * (1 - ORNres.fd) }
    } else {
      const a = 1 - (1 - Xa[i]) * Math.exp(-d / NAGEL.tauRapida), b = 1 - (1 - Xb[i]) * Math.exp(-d / NAGEL.tauLenta)
      fRap = a * fPre; fLen = b * fPre; Xa[i] = a * Math.max(0, 1 - (1 - NAGEL.fRapida) * fPre); Xb[i] = b * Math.max(0, 1 - (1 - NAGEL.fLenta) * fPre)
    }
  }
  // ---- ENTRADA DE LOS SENTIDOS como corriente de receptor (§6.11; 15/11, Opus; aprobado por Alberto). Igual que la opción 'corriente' del motor
  //      antiguo, pero en pA y con la membrana PROPIA de cada neurona: la corriente para una frecuencia pedida no sale de una fórmula sino de una
  //      tabla calibrada neurona a neurona (fly/fusion/sentidos/calibrar.js → entrada-fusion.bin.gz; criterio antiguo: neurona DESCANSADA, sin
  //      adaptación, con el mismo ruido, frecuencia media en varios segundos). Ruido: en cada paso I·(1 + ruido·2·(u1 + u2 + u3 − 1,5)) ⚪, el
  //      mismo que antes (ruido 1,5 → intervalos entre disparos con CV 0,33–0,57, como un receptor real). Refractario y adaptación propios.
  //      ESPONTÁNEA (opción `espontanea`, { idx, hz }): esas neuronas reciben siempre la corriente de su frecuencia espontánea; cuando se pide un
  //      estímulo a su grupo, la frecuencia pedida SUSTITUYE a la espontánea, y al quitarlo (0 Hz) vuelve la espontánea.
  //      LÍMITE (decisión de Alberto, 15/11): el estímulo se pide en Hz; la adaptación propia de la transducción de los receptores del olfato
  //      (Nagel y Wilson 2011: desplaza la curva concentración → respuesta) va con la E3.3, cuando el estímulo sea una concentración.
  let rnd = seed >>> 0
  const rand = () => ((rnd = (Math.imul(rnd, 1664525) + 1013904223) >>> 0) / 4294967296)
  const ENT = entrada ? leerEntrada(entrada) : null, filaEnt = ENT ? new Int32Array(N).fill(-1) : null
  if (ENT) { if (Math.abs(ENT.dt - dt) > 1e-9) throw new Error(`entrada: la tabla está calibrada con dt ${ENT.dt} ms y el motor usa ${dt}`); if (Math.abs(ENT.ruido - ruidoEntrada) > 1e-9) throw new Error(`entrada: la tabla está calibrada con ruido ${ENT.ruido} y el motor usa ${ruidoEntrada}`)
    for (let k = 0; k < ENT.idx.length; k++) filaEnt[ENT.idx[k]] = k }
  const F_MAX = 300   // Hz, como en el motor antiguo (cerca del límite físico con el refractario)
  function corrientePara(i, f) {   // pA para que la neurona i, descansada, dispare a f Hz (interpolación lineal en la tabla)
    if (!(f > 0)) return 0; const r = filaEnt ? filaEnt[i] : -1; if (r < 0) throw new Error(`entrada: la neurona ${i} no está en la tabla de calibración (fly/fusion/sentidos/calibrar.js)`)
    const Fs = ENT.f, nf = Fs.length, I = ENT.I, b = r * nf; f = Math.min(f, F_MAX)
    if (f <= Fs[0]) return Math.max(0, I[b] - (I[b + 1] - I[b]) * (Fs[0] - f) / (Fs[1] - Fs[0]))   // 🔧 por debajo de la tabla: misma pendiente
    for (let k = 1; k < nf; k++) if (f <= Fs[k]) return I[b + k - 1] + (I[b + k] - I[b + k - 1]) * (f - Fs[k - 1]) / (Fs[k] - Fs[k - 1])
    return I[b + nf - 1] }
  const fEsp = new Float32Array(N), fPed = new Float32Array(N), Ient = new Float32Array(N); let entAct = new Int32Array(0)
  if (espontanea) { const ix = espontanea.idx, hz = espontanea.hz; for (let k = 0; k < ix.length; k++) fEsp[ix[k]] = hz[k] }
  const entradas = new Map()
  function rehacerEntradas() {   // lista de neuronas con corriente de receptor y su corriente base
    const vistos = new Set(); for (let i = 0; i < N; i++) if (fEsp[i] > 0) vistos.add(i); for (const s of entradas.values()) for (const i of s.idx) vistos.add(i)
    const act = []; for (const i of vistos) { const f = fPed[i] > 0 ? fPed[i] : fEsp[i]; const I0 = corrientePara(i, f); if (I0 > 0) { Ient[i] = I0; act.push(i) } else { Ient[i] = 0; Iext[i] = 0 } }
    entAct = Int32Array.from(act) }
  if (espontanea) rehacerEntradas()
  function corrientesDeEntrada() { for (let k = 0; k < entAct.length; k++) { const i = entAct[k]; Iext[i] = Ient[i] * (1 + ruidoEntrada * (rand() + rand() + rand() - 1.5) * 2); despertar(i) } }
  function emitir(i, cuando) { spikeCount[i]++; if (SOMA !== null && conSoma[i] && !(F2 !== null && F2.es[i])) SOMA[i] -= dHue[i]; gastar(i, cuando); anillo[(paso + (PR !== null ? PR[i] : pasosRetardo)) % anillo.length].push(i, fRap, fLen, fLN); for (let L = 0; L < listeners.length; L++) listeners[L](i, cuando, fRap, fLen) }
  // un paso del SOMA de la neurona i (opción `disparo`): mismas corrientes y conductancias que la zona de disparo, sin umbral ni reinicio. Euler implícito.
  function pasoSoma(i, a1, a3, a80, a25) {
    const vs = SOMA[i], x = hayAd && conAd[i] ? xDe(i) : 0, ip = DD && conAd[i] ? ipD(i) : 0, gx = x * 1000 / R[i]
    let gcl = 0, gb = 0; if (INH) { gcl = GCd[i] * hCd + GCr[i] * hCr + (GLd !== null ? GLd[i] * hLd + GLr[i] * hLr : 0); if (GBd !== null) gb = GBd[i] * hBd + GBr[i] * hBr }
    let ie = (a1 * q1 + a3 * q3 + a80 * q80) / dt; if (ie > 0) { const f = (E_NICOTINICO - vs) / (E_NICOTINICO - V0[i]); ie *= f > 0 ? f : 0 }   // 17/11 04:31: también sin la opción `inhibicion` (antes solo con ella; hallazgo del revisor)
    const fuente = ie + a25 * q25 / dt + Iext[i] + Iprop[i] + Igap[i] - ip * 1000 / R[i] + gx * EK + gcl * EClN_(i) + gb * EKB, gv = gx + gcl + gb   // pA y nS: C·dv/dt = −g1·(v − V0) − gv·v + fuente (+ unión con el resto)
    if (SOMA2 !== null && dos[i]) { const g1 = C[i] / TAUM[i], g2 = C2[i] / TAUM[i], gc = GC[i], h1 = dt / C[i], h2 = dt / C2[i], v2 = SOMA2[i]
      const m11 = 1 + h1 * (g1 + gv + gc), m12 = -h1 * gc, m21 = -h2 * gc, m22 = 1 + h2 * (g2 + gc), b1 = vs + h1 * (g1 * V0[i] + fuente), b2 = v2 + h2 * g2 * V0[i], det = m11 * m22 - m12 * m21
      SOMA[i] = (b1 * m22 - m12 * b2) / det; SOMA2[i] = (m11 * b2 - m21 * b1) / det }
    else { const g1 = 1000 / R[i], h1 = dt / C[i]; SOMA[i] = (vs + h1 * (g1 * V0[i] + fuente)) / (1 + h1 * (g1 + gv)) }
  }
  const vU = i => (conSoma[i] ? SOMA[i] : V[i])   // voltaje que ven las uniones eléctricas
  // ---- GANCHO DE LA FULL DEDICADA (fase 2; técnico del Equipo Full, 22/11/2026; plano informes/ingenieria-fase2.md §1.3). APAGADO POR DEFECTO: sin la opción
  //   `full2` (o con full2.idx vacío) F2 = null y NADA de esto interviene (igualdad bit a bit con el motor de partida, prueba I0).
  //   full2 = { idx: [neuronas], param: tabla de motor2/parametros-full2.json (ya pasada por full2.rPasivaPara) o lista por idx, dtSub (0,025), theta (0,5), modulo (opcional) }.
  //   Esas neuronas dejan de usar la neurona de umbral (membrana, adaptación A–F, disparo, segmento, rTotal…: se IGNORAN para ellas) y usan motor2/full2.js:
  //   reciben lo mismo que ya calcula el motor (A1/A3/A80 con su forma, A25, las conductancias inhibidoras GCd/GCr, GLd/GLr, GBd/GBr con su E, Igap, Iext + Iprop)
  //   y devuelven sus disparos con emitir(i, tn) (rejilla del motor). Nunca se duermen. V[i] (y V2/SOMA si existen) guarda el voltaje de las RAMAS (lo ven las
  //   uniones eléctricas y corriente(i)); v(i) da el cuerpo, vZona(i) la SIZ, v2(i) las ramas.
  let F2 = null
  if (full2 && full2.idx && full2.idx.length) {
    const mod = full2.modulo || require('./full2.js'), idx = Array.from(full2.idx)
    const pob = mod.crearPoblacion(idx, full2.param, { dt, dtSub: full2.dtSub ?? 0.025, theta: full2.theta ?? 0.5, tausExc: [TAU_SUBIDA, TAU_ACH, TAU_ACH_LENTA], tauInhI: TAU_INH, V0ref: idx.map(i => V0[i]), Enic: E_NICOTINICO })
    const es = new Uint8Array(N), sl = new Int32Array(N).fill(-1); idx.forEach((i, q) => { if (!(i >= 0 && i < N)) throw new Error('full2: índice fuera de rango ' + i); if (es[i]) throw new Error('full2: índice repetido ' + i); es[i] = 1; sl[i] = q; })
    F2 = { pob, es, sl, idx, ent: { Iel: 0, Igap: 0, exc: new Float64Array(3), inhI: 0, nCond: 0, cond: new Float64Array(18) }, version: pob.version }
    const pon = i => { const n = pob.neus[sl[i]], vr = n.V[n.M.kSin]; V[i] = vr; if (hayDos && dos[i]) V2[i] = vr; if (SOMA !== null && conSoma[i]) { SOMA[i] = vr; if (SOMA2 !== null) SOMA2[i] = vr } }
    F2.pon = pon; F2.despertar = () => { for (const i of idx) { pon(i); despertar(i) } }; F2.despertar() }
  function pasoF2(i, tn, a1, a3, a80, a25) {   // un paso del motor de una neurona full2
    const n = F2.pob.neus[F2.sl[i]], e = F2.ent; e.Iel = Iext[i] + Iprop[i]; e.Igap = Igap[i]; e.exc[0] = a1; e.exc[1] = a3; e.exc[2] = a80; e.inhI = a25; e.nCond = 0
    if (INH) { const c = e.cond, E = EClN[i]; let q = 0
      c[q++] = GCd[i]; c[q++] = iTC; c[q++] = E; c[q++] = GCr[i]; c[q++] = iTS; c[q++] = E
      if (GLd !== null) { c[q++] = GLd[i]; c[q++] = LL.td; c[q++] = E; c[q++] = GLr[i]; c[q++] = LL.tr; c[q++] = E }
      if (GBd !== null) { c[q++] = GBd[i]; c[q++] = bTC; c[q++] = EKB; c[q++] = GBr[i]; c[q++] = bTS; c[q++] = EKB }
      e.nCond = q / 3 }
    const k = n.paso(e); F2.pon(i)
    for (let r = 0; r < k; r++) emitir(i, tn) }
  const EClN_ = i => (EClN !== null ? EClN[i] : 0)
  function stepOnce() {
    // 0) entrada de los sentidos: corriente de receptor con ruido (cambia en cada paso)
    if (entAct.length) corrientesDeEntrada()
    // 1) llegan los disparos emitidos hace RETARDO: cada sinapsis añade su corriente
    const llegan = anillo[paso % anillo.length]
    for (let k = 0; k < llegan.length; k += 4) { const j = llegan[k], fr = llegan[k + 1], fl = llegan[k + 2], fn = llegan[k + 3], orn = esORN(j)   // fr, fl: fuerza con la que salió ese disparo (cansancio); fn: hacia LN
      const lnPre = PRE && esLN(j)
      let fLL = 1; if (LL && esLN(j)) { FLL[j] = 1 + (FLL[j] - 1) * Math.exp(-(t - TLL[j]) / LL.tauF); fLL = FLL[j]; FLL[j] += LL.fa; TLL[j] = t }   // opción lnln: factor de facilitación de este disparo
      for (let e = rowptr[j], fin = rowptr[j + 1]; e < fin; e++) { const i = post[e], a = wraw[e] * paSinapsis
        if ((lnPre || preAisla) && esORN(i)) continue   // LN → terminal del receptor: actúa por la inhibición presináptica, no sobre el voltaje
        if (KD && enRel[i]) traer(i)   // antes de sumar: ponerle al día la corriente residual
        if (a > 0) { if (orn && XLN && esLN(i) && fn > 0) { const af = a * nF * fn; A3[i] += af; A1[i] -= af } else if (orn && esPN(i)) { const af = a * (1 - FRAC_LENTA) * nF * fr, as = a * FRAC_LENTA * nS * fl; A3[i] += af; A80[i] += as; A1[i] -= af + as } else { const af = a * nF * fr; A3[i] += af; A1[i] -= af } }
        else if (a < 0) {
          if (INH && LL && esLN(j) && esLN(i)) { const gl = -wraw[e] * fLL * gLLsin * nLL; GLd[i] += gl; GLr[i] -= gl }   // opción lnln: LN → LN sin cansancio y con facilitación
          else if (INH) { const ns = -wraw[e] * fr, gc = ns * gClSin * nCl; GCd[i] += gc; GCr[i] -= gc   // opción `inhibicion`: conductancia de cloro en todas; GABA_B solo donde esté marcado
            if (GBd !== null && gbPre[j] && gbPost[i]) { const gb = ns * gBSin * nGB; GBd[i] += gb; GBr[i] -= gb } }
          else { const ai = a * nI * fr * (parcheLNPN !== 1 && esLN(j) && esPN(i) ? parcheLNPN : 1); A25[i] += ai; A1[i] -= ai } }
        despertar(i) } }
    llegan.length = 0
    // 1b) sinapsis eléctricas: corriente de cada neurona despierta con los voltajes del inicio del paso; sus vecinas se despiertan
    if (nGap) { const n0 = nD
      for (let k = 0; k < n0; k++) { const i = desp[k]; for (let e = gPtr[i], fin = gPtr[i + 1]; e < fin; e++) { const d = SOMA !== null ? vU(i) - vU(gVec[e]) : V[i] - V[gVec[e]]; if (slot[gVec[e]] < 0 && Math.abs((d > 0 ? gHi[e] : gLo[e]) * d) > EPS_I) despertar(gVec[e]) } }
      for (let k = 0; k < nD; k++) { const i = desp[k]; let s = 0; for (let e = gPtr[i], fin = gPtr[i + 1]; e < fin; e++) { const d = SOMA !== null ? vU(gVec[e]) - vU(i) : V[gVec[e]] - V[i]; s += (d < 0 ? gHi[e] : gLo[e]) * d } Igap[i] = s } }
    // 2) avanzar un paso las neuronas despiertas
    const tn = t + dt
    // 2a) neuronas en relajación a las que les toca su tramo en este paso (lo mismo que haría la rama de tramos de abajo)
    if (KD) { const cubo = cubos[paso % cubos.length]
      for (let k = 0; k < cubo.length; k += 2) { const i = cubo[k]; if (!enRel[i] || relVer[i] !== cubo[k + 1]) continue
        const m = paso - relPaso[i]; nSaltados += m - 1; nTramos++; dormita(i, (pend[i] + m) * dt); pend[i] = 0; decaeA(i, m)
        if (Math.abs(V[i] - V0[i]) < EPS_V && (!hayDos || !dos[i] || Math.abs(V2[i] - V0[i]) < EPS_V) && Math.abs(A1[i]) < EPS_I && Math.abs(A3[i]) < EPS_I && Math.abs(A80[i]) < EPS_I && Math.abs(A25[i]) < EPS_I && adQuieta(i) && (!INH || !inhActiva(i))) {
          adReposo(i); V[i] = V0[i]; if (hayDos) V2[i] = V0[i]; A1[i] = A3[i] = A80[i] = A25[i] = 0; if (INH) ceroInh(i); Igap[i] = 0; enRel[i] = 0; nRel-- }   // se duerme
        else { relPaso[i] = paso; cubos[(paso + KD) % cubos.length].push(i, ++relVer[i]) } }
      cubo.length = 0 }
    for (let k = 0; k < nD; k++) { const i = desp[k]
      const a1 = A1[i], a3 = A3[i], a80 = A80[i], a25 = A25[i]; let dz = false
      if (F2 !== null && F2.es[i]) pasoF2(i, tn, a1, a3, a80, a25)   // opción `full2` (gancho de la Full dedicada; sin ella F2 = null)
      else if (hayAd && conAd[i]) {
        if (KD && Iext[i] === 0 && Iprop[i] === 0 && Math.abs(Igap[i]) < EPS_I && !(tn < Ref[i]) && Math.abs(a1) < EPS_I && Math.abs(a3) < EPS_I && Math.abs(a80) < EPS_I && Math.abs(a25) < EPS_I && !(INH && inhActiva(i)) && (SOMA === null || !conSoma[i] || somaQuieta(i))) {
          dz = true
          if (++pend[i] >= KD) { dormita(i, pend[i] * dt); pend[i] = 0; nTramos++ } else nSaltados++                    // no le llega nada: se calcula a tramos
        } else { if (KD && pend[i]) { dormita(i, pend[i] * dt); pend[i] = 0 } pasoAd(i, tn, a1, a3, a80, a25); nCompletos++ }   // le llega algo: se pone al día y paso normal
      }
      else if (INH && inhActiva(i)) pasoInh(i, tn, a1, a3, a80, a25)   // opción `inhibicion`: neurona sin adaptación con conductancia inhibidora abierta
      else if (hayDos && dos[i]) { if (!(t < Ref[i] - 1e-9)) { const v = avanzaDos(i, a1, a3, a80, a25); if ((enResto && enResto[i] ? v2n : v) >= V0[i] + dist[i]) { V[i] = V2[i] = V0[i]; Ref[i] = tn + tRefDe(i); emitir(i, tn) } else { V[i] = v; V2[i] = v2n } } }
      else if (!(t < Ref[i] - 1e-9)) {                     // fuera del refractario: el voltaje integra la corriente (exacto)
        const v = V0[i] + (V[i] - V0[i]) * Em[i] + a1 * K1[i] + a3 * K3[i] + a80 * K80[i] + a25 * K25[i] + R[i] * (Iext[i] + Iprop[i] + Igap[i]) / 1000 * (1 - Em[i])
        if (v >= V0[i] + dist[i]) { V[i] = vRe(i); Ref[i] = tn + tRefDe(i); emitir(i, tn) } else V[i] = v
      }
      if (SOMA !== null && conSoma[i] && !dz && !(F2 !== null && F2.es[i])) pasoSoma(i, a1, a3, a80, a25)
      A1[i] = a1 * e1; A3[i] = a3 * e3; A80[i] = a80 * e80; A25[i] = a25 * e25   // la corriente sigue su curso también en el refractario
      if (INH) { GCd[i] *= eCd; GCr[i] *= eCr; if (GBd !== null) { GBd[i] *= eBd; GBr[i] *= eBr } if (GLd !== null) { GLd[i] *= eLd; GLr[i] *= eLr } }   // y la conductancia inhibidora también
      if ((F2 === null || !F2.es[i]) && (!KD || pend[i] === 0) && Iext[i] === 0 && Iprop[i] === 0 && Math.abs(Igap[i]) < EPS_I && !(tn < Ref[i]) && Math.abs(V[i] - V0[i]) < EPS_V && (!hayDos || !dos[i] || Math.abs(V2[i] - V0[i]) < EPS_V) && Math.abs(A1[i]) < EPS_I && Math.abs(A3[i]) < EPS_I && Math.abs(A80[i]) < EPS_I && Math.abs(A25[i]) < EPS_I && (!hayAd || !conAd[i] || adQuieta(i)) && (!INH || !inhActiva(i)) && (SOMA === null || !conSoma[i] || somaQuieta(i))) {
        if (hayAd && conAd[i]) adReposo(i)
        if (SOMA !== null && conSoma[i]) { SOMA[i] = V0[i]; if (SOMA2 !== null) SOMA2[i] = V0[i] }
        V[i] = V0[i]; if (hayDos) V2[i] = V0[i]; A1[i] = A3[i] = A80[i] = A25[i] = 0; if (INH) ceroInh(i); Igap[i] = 0; slot[i] = -1; const ult = desp[--nD]; if (k < nD) { desp[k] = ult; slot[ult] = k; k-- } }   // se duerme
      else if (dz && sinUniones(i)) {   // solo relaja: sale de la lista y se apunta en el cubo del paso en que le toca su tramo
        enRel[i] = 1; nRel++; relPaso[i] = paso; cubos[(paso + KD - pend[i]) % cubos.length].push(i, ++relVer[i])
        slot[i] = -1; const ult = desp[--nD]; if (k < nD) { desp[k] = ult; slot[ult] = k; k-- } }
    }
    t = tn; paso++
  }
  return {
    N, E: post.length, dt, T_REF, PA_SINAPSIS: paSinapsis, RETARDO_REAL: pasosRetardo * dt, cansancio, unionesElectricas: nGap,
    get t() { return t }, get despiertas() { return nD + nRel }, get enRelajacion() { return nRel }, get contadores() { return { completos: nCompletos, tramos: nTramos, ahorrados: nSaltados } },
    run(ms) { const n = Math.round(ms / dt); for (let k = 0; k < n; k++) stepOnce() },
    setCurrent(i, pA) { Iext[i] = pA; if (pA !== 0) despertar(i) },       // electrodo: corriente constante hasta que se cambie
    disparar(i) { emitir(i, t) },                                          // provoca AHORA un disparo de la neurona i (llega a sus destinos tras el retardo)
    v: i => (F2 !== null && F2.es[i] ? F2.pob.neus[F2.sl[i]].V[F2.pob.neus[F2.sl[i]].M.kEl] : SOMA !== null && conSoma[i] ? SOMA[i] : V[i]),                // voltaje que ve el electrodo (parte cercana; con la opción `disparo`, el soma)
    vZona: i => (F2 !== null && F2.es[i] ? F2.pob.neus[F2.sl[i]].V[F2.pob.neus[F2.sl[i]].M.kDis] : V[i]),                                                      // voltaje de la zona de disparo (la variable que integra y se reinicia)
    refractario: i => tRefDe(i),
    v2: i => (F2 !== null && F2.es[i] ? F2.pob.neus[F2.sl[i]].V[F2.pob.neus[F2.sl[i]].M.kSin] : hayDos && dos[i] ? V2[i] : V[i]),
    // opción full2 (solo lectura): voltaje de cada compartimento, corrientes y compuertas (con el P usado), instantes exactos de los cruces, versión de full2.js
    full2: i => { if (F2 === null || !F2.es[i]) return null; const n = F2.pob.neus[F2.sl[i]]; return { version: F2.version, V: Object.fromEntries(n.M.nom.map((nm, k) => [nm, n.V[k]])), corrientes: n.corrientes(), cruces: n.tCruces.slice(), reposo: Array.from(n.Vreposo) } },
    // corriente en un compartimento de una neurona full2 ('cuerpo' | 'siz' | 'ramas'); 'electrodo' = setCurrent
    setCurrentEn(i, donde, pA) { if (donde === 'electrodo') return this.setCurrent(i, pA); if (!(F2 !== null && F2.es[i])) throw new Error('setCurrentEn: en este motor solo para neuronas full2 (o «electrodo»)'); const n = F2.pob.neus[F2.sl[i]]; n.Isitio[n.M.ix(donde)] = pA },                            // voltaje del resto de la neurona
    dosPartes: hayDos ? dos.reduce((s, x) => s + x, 0) : 0,
    propia: i => ({ corriente_pA: Iprop[i], disparoEnResto: !!(enResto && enResto[i]) }),
    corriente: i => A1[i] + A3[i] + A80[i] + A25[i] + (INH ? -((GCd[i] + GCr[i] + (GLd !== null ? GLd[i] + GLr[i] : 0)) * (V[i] - EClN[i]) + (GBd !== null ? (GBd[i] + GBr[i]) * (V[i] - EKB) : 0)) : 0),   // corriente sináptica total ahora mismo (pA)
    // opción `inhibicion` (solo lectura): corriente inhibidora (pA; con la opción apagada, la de la forma de 25 ms), conductancias abiertas (nS) y valores en uso
    corrienteInh: i => (INH ? -((GCd[i] + GCr[i] + (GLd !== null ? GLd[i] + GLr[i] : 0)) * (V[i] - EClN[i]) + (GBd !== null ? (GBd[i] + GBr[i]) * (V[i] - EKB) : 0)) : A25[i]),
    conductanciaInh: i => ({ cloro_nS: INH ? GCd[i] + GCr[i] : 0, gabaB_nS: GBd !== null ? GBd[i] + GBr[i] : 0, lnln_nS: GLd !== null ? GLd[i] + GLr[i] : 0 }),
    inhibicion: INH ? { gCl_pS: gClSin * 1000, ECl_mV: i => EClN[i], tauSubida_ms: iTS, tauCaida_ms: iTC, gabaB: GBo ? { g_pS: gBSin * 1000, E_mV: EKB, tauSubida_ms: bTS, tauCaida_ms: bTC } : null } : null,
    spikes: spikeCount, onSpike(fn) { listeners.push(fn) }, resetCounts() { spikeCount.fill(0) },
    reset() { V.set(V0); if (hayDos) V2.set(V0); if (SOMA !== null) { SOMA.set(V0); if (SOMA2 !== null) SOMA2.set(V0) } Iext.fill(0); Ref.fill(-1); A1.fill(0); A3.fill(0); A80.fill(0); A25.fill(0); if (INH) { GCd.fill(0); GCr.fill(0); if (GLd !== null) { GLd.fill(0); GLr.fill(0); FLL.fill(1); TLL.fill(-1e12) } if (GBd !== null) { GBd.fill(0); GBr.fill(0) } } slot.fill(-1); nD = 0; anillo.forEach(a => { a.length = 0 }); spikeCount.fill(0); Xa.fill(1); Xb.fill(1); if (Xr) Xr.fill(ORNres.N); if (Dd) Dd.fill(1); Tult.fill(-1e12); if (XLN) XLN.fill(1); preInicio(); Igap.fill(0); if (hayAd) for (let i = 0; i < N; i++) adReposo(i); if (pend) pend.fill(0); if (KD) { enRel.fill(0); cubos.forEach(c => { c.length = 0 }); nRel = 0 } t = 0; paso = 0; despertarPropias(); if (F2 !== null) { for (const n of F2.pob.neus) n.reposo(); F2.despertar() } },
    // diagnóstico de la adaptación de la neurona i (ahora mismo)
    adaptacion: i => ({ calcio: AA ? Ca[i] : 0, x: hayAd ? xDe(i) : 0, subeUmbral_mV: subeUmbral(i), subeF_mV: subeF(i), sodio: DD ? Nn[i] : 0, bomba_mV: DD ? ipD(i) : 0, rhoE: EE ? rhoE[i] : 0 }),
    graph: { rowptr, post, w: wraw },
    membrana: i => (F2 !== null && F2.es[i] ? (n => ({ partes: n.M.nc, full2: F2.version, nombres: n.M.nom, C_pF: Array.from(n.M.C), uniones_nS: Array.from(n.M.gu), fuga_nS: Array.from(n.M.gL), reposo_mV: Array.from(n.Vreposo), ignorado: 'membrana de la tabla de uso, adaptación A–F, umbral y disparo de esta neurona' }))(F2.pob.neus[F2.sl[i]]) : hayDos && dos[i]
      ? { partes: 2, R_MOhm: R[i], C_pF: C[i], C2_pF: C2[i], tau_ms: TAUM[i], tauRapida_ms: -dt / Math.log(Ed[i]), union_nS: GC[i], V0_mV: V0[i], dist_mV: dist[i], umbral_mV: V0[i] + dist[i], reobase_pA: dist[i] / R[i] * 1000 }
      : { partes: 1, R_MOhm: R[i], C_pF: C[i], tau_ms: R[i] * C[i] / 1000, V0_mV: V0[i], dist_mV: dist[i], umbral_mV: V0[i] + dist[i], reobase_pA: dist[i] / R[i] * 1000 }),
    // entrada de los sentidos (mismo uso que el motor antiguo): grupo con nombre, neuronas y frecuencia pedida en Hz (0 = sin estímulo → su espontánea)
    setInput(nombre, indices, hz = 0) { if (!ENT) throw new Error('flybrain-real: setInput necesita la opción `entrada` (tabla entrada-fusion.bin.gz)'); const idx = Int32Array.from(indices); for (const i of idx) corrientePara(i, 1)
      const viejo = entradas.get(nombre); if (viejo) for (const i of viejo.idx) fPed[i] = 0; entradas.set(nombre, { idx, hz: 0 }); this.setRate(nombre, hz) },
    setRate(nombre, hz) { const s = entradas.get(nombre); if (!s) return; s.hz = hz; for (const i of s.idx) fPed[i] = hz > 0 ? hz : 0; if (!(hz > 0)) for (const o of entradas.values()) if (o !== s && o.hz > 0) for (const i of o.idx) fPed[i] = o.hz; rehacerEntradas() },
    // lecturas de diagnóstico (17/11, Fable; SOLO LEEN, no cambian ninguna cuenta): Hz ponderados de las LN que ve el terminal del receptor i (−1 si no hay) y
    // fuerza de la sinapsis de la neurona i ahora mismo por el cansancio 'dos_poblaciones' (1 = descansada)
    tasaLNpre: i => { if (!(PRE && esORN(i))) return -1; let sw = 0, sr = 0; for (let q = preP[i]; q < preP[i + 1]; q++) { const j = preJ[q]; preAvanzar(j, t); sw += preW[q]; sr += preW[q] * preTasa(j) } return sw > 0 ? 1000 * sr / sw : -1 },
    fuerzaSinapsis: i => { const wl = (ORNres !== null && ORNres.wLentos !== undefined && esORN(i)) ? ORNres.wLentos : W_LENTOS; return wl * (1 - (1 - Xa[i]) * Math.exp(-(t - Tult[i]) / TAU_REP_LENTA)) + (1 - wl) * (1 - (1 - Xb[i]) * Math.exp(-(t - Tult[i]) / TAU_REP_RAPIDA)) },
    factorPresinaptico: i => (PRE && esORN(i) ? preFactor(i, t) : 1),   // solo lectura: factor de liberación del receptor i ahora (opción presinaptica)
    corrienteEntrada: i => Ient[i],                                       // pA base (sin ruido) que recibe ahora la neurona i
    frecuenciaEspontanea: i => fEsp[i],
  }
}
if (typeof module !== 'undefined') module.exports = { createBrainReal, leerMembrana, leerAdapt, T_REF, PA_SINAPSIS, RETARDO, P_LIB, W_LENTOS, TAU_REP_LENTA, TAU_REP_RAPIDA, E_CLORO, GABAB_PS }
else self.createBrainReal = createBrainReal
