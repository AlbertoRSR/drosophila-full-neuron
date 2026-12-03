# Fase 2 · Qué canales necesita la Full y dónde van (biólogo) — v2

*22/11/2026. v1 a las 12:40; **v2 a las 13:05, con las correcciones 7 y 8 de la revisión 33 (B1–B4) y las decisiones del director del PLAN §13.6** (copia de la v1: `biologia-fase2.md.bak-20261122-125513`). Los números de los canales salen de `lecturas/fase2-canales.md` (investigador, v1 de las 12:52): manda ese archivo.*

*Marcas: 🟢 medido o escrito en un artículo (texto completo leído) · 🟡 leído de una figura, de un modelo publicado o de un resumen · ⚪ razonamiento mío o «conocimiento general de fisiología». No ajusto números ni toco el motor. No he abierto nada de `banco/examen/`. Las dianas de la 3C y de Seki solo sirven aquí para razonar qué mecanismo hace falta, no para fijar valores.*

**Siglas.**
- LN = interneurona local del lóbulo antenal. Full = lLN2F_b (7178).
- SIZ = zona donde nace el disparo. DAS = segmento distal del axón donde se agrupa el sodio (Ravenscroft 2020).
- Para = el único canal de sodio de voltaje de la mosca.
- m, h = activación e inactivación RÁPIDA del sodio (modelo de Hodgkin-Huxley, HH). I_M e I_S = inactivación INTERMEDIA (cientos de ms) y LENTA (segundos) del mismo canal. NaP = sodio persistente.
- Shab (Kv2) = potasio rectificador retardado. Shaker (Kv1) y Shal (Kv4) = potasios rápidos de tipo A. Shaw = potasio lento casi sin inactivación. BK (slo) = potasio activado por calcio de conductancia grande. cac = canal de calcio de alto umbral. KCNQ = potasio lento de voltaje (pieza B).
- V½ = voltaje de la mitad; k = pendiente. gdl = grados de libertad. Margen F = valores sin dato que se recorren y nunca se calibran (regla del matemático).

### Cambios de la v2 respecto de la v1

| Corrección | Qué cambia |
|---|---|
| **B1** | Un único desplazamiento conjunto de las curvas de Para, con valores discretos y fuente: **{0; TEH1}**. Los valores de TEH1 son los de Wang 2013: activación ≈ −12, inactivación rápida ≈ −10 y lenta −16 mV. Fuera el fluoruro y el «criterio del potencial de unión»: no tienen cifra con fuente, y el potencial de unión ya está corregido en los datos. Además, el dato nuevo de Ping 2011 (sin fluoruro, h∞ −48,3) va EN CONTRA de que el fluoruro desplace la curva hacia la izquierda en la mosca (§1.1) |
| **B2** | Origen de cada densidad de potasio por compartimento (§2.2). La densidad de Shal no se calibra con D7 ni con la 3C. Schaefer 2010 no se ha podido leer en texto completo (§1.4); el argumento «Shal hace el retraso» se apoya ahora en **Ping 2011, leído entero** 🟢 |
| **B3** | Cita del NaP corregida (§1.2) |
| **B4** | La altura del disparo en el cuerpo deja de ser un apoyo. Pasa a predicción con el número del ingeniero (§2.1) |
| Menores de la revisión 33 | D11 es el máximo de una loma, no la meseta. «Dos velocidades de recuperación ↔ dos estados» pasa a ⚪ débil. Predicción conjunta con la P4 del matemático (§5.1). A, B y E según la decisión del director (§13.6) |

---

## 0. Respuesta corta

1. **Núcleo mínimo: cinco piezas.**
   - (a) **Para**, con m³h, más dos estados de inactivación lenta (I_M ≈ 0,2 s e I_S ≈ 5 s) y su parte persistente;
   - (b) **Shab**;
   - (c) **Shal**;
   - (d) **Shaker**;
   - (e) **fuga**.

   **Por decisión del director (§13.6),** entran además:
   - **cac + BK** (la pieza A, con su identidad), en la zona de disparo y el cuerpo;
   - **KCNQ** (B), como margen F {0; 0,125 nS}.

   Yo los tenía en un segundo escalón: lo acato, y está razonado en el §1.7. La bomba sigue fuera del caso principal. Siguen descartados Ih, calcio T, SK y KNa.
2. **Sitio: tres compartimentos** (arquitectura adoptada, PLAN §13.4).

   | Compartimento | Qué lleva |
   |---|---|
   | Cuerpo (13,5 pF) | Sin Para. Fuga, Shal, Shaker 0,041 nS/pF, algo de Shab, cac + BK |
   | Tallo | 51 MΩ en serie |
   | Zona de disparo (2,44 pF) | Para, Shab, Shaker {0; 0,041}, cac + BK |
   | Ramas (581 pF) | Fuga, Shal y todas las sinapsis |

3. **Qué hace cada pieza en la 3C y en Seki ⚪:**

   | Qué se ve | Qué lo hace |
   |---|---|
   | Retraso del primer disparo | Shal (🟢 en neuronas de mosca: 156 frente a 16 ms sin Kv4, Ping 2011) y la carga de la membrana |
   | Ráfaga | Shal se inactiva |
   | Silencio con el voltaje alto | Acumulación de I_M e I_S |
   | Disparos sueltos tardíos | Fluctuaciones rápidas cuando el sodio se ha recuperado a medias |
   | Máximo de −17,6 mV sin disparo (D11) | Acomodación: h sigue a una subida lenta, y Shab, cac + BK y KCNQ hacen crecer la conductancia (condición C5 del matemático) |
   | Umbral que sube ≈ 13 mV a dos velocidades (Seki) | h (ms) más los dos estados lentos |

4. **Parche** (§4): sodio en el cuerpo; curvas movidas una a una o fuera de lo medido; elegir las τ de entrada de I_M o I_S, el suelo o la densidad de Shal mirando la 3C; reglas de umbral; ruido inyectado en la zona de disparo.

   La **lista de parches candidatos** está en `informes/parches-fase2-lista.md` (borrador para el director).

---

## 1. Qué hace cada canal y por qué

### 1.1 Para (m³h): el disparo y el bloqueo por despolarización

- **Dos series medidas en neuronas de mosca** (entran como variantes declaradas, regla del matemático §1.1):
  - O'Dowd y Aldrich 1988: h∞ −40 / 6,0, con KF/CsF en la pipeta 🟢;
  - Ping 2011, Fig. S1: −48,3 ± 5,1 / 6,1, en parche perforado y SIN fluoruro 🟢.
- **Cinética:** τ y activación de O'Dowd, o sus ecuaciones en Lin 2012 y Gunay 2015 🟡. Densidad ≈ 500 pS/pF en el cuerpo de neuronas en cultivo 🟢. E_Na +45/+47.
- **Por qué cae el argumento del fluoruro.** En la v1 decía que el fluoruro de la pipeta correría la curva hacia la izquierda, y que in situ estaría más a la derecha. La medida sin fluoruro (Ping) está 8 mV MÁS A LA IZQUIERDA. En la mosca no hay base para ese desplazamiento, y se retira.
- **Desplazamiento único (B1):** {0; TEH1}. TEH1 (Wang 2013, ovocito 🟢) corre la activación ≈ −12, la inactivación rápida ≈ −10 y la lenta −16 mV. Es un paquete medido: se aplica entero o no se aplica. No se sabe si la Full lleva TEH1.
  - Si R5 (corrección 2 del matemático) ya elige la curva lenta entre un conjunto cerrado que incluye «Wang + TEH1», el desplazamiento de TEH1 de las otras curvas tiene que ir **ligado** a esa elección, no por separado. Lo contrario sería elegir dos veces lo mismo.
- **Bloqueo y acomodación** (h∞ de O'Dowd ⚪):

  | Voltaje | Sodio disponible (h∞) |
  |---|---|
  | −45 mV | ≈ 0,70 |
  | −23,6 mV (meseta) | ≈ 0,06 |
  | −17,6 mV (D11) | ≈ 0,02 |

  - Con la serie de Ping todo es menor, y con TEH1 todavía más.
  - El ingeniero predice que la zona de disparo va ≈ 3,2 mV por debajo del cuerpo en la meseta (PLAN §13.4). Allí, con O'Dowd, quedaría ≈ 0,10 disponible.
  - Que la zona dispare con tan poco sodio disponible exige mucha densidad de Para allí, que es lo normal en un DAS 🟢 (Ravenscroft 2020). Esa densidad es R4: se calibra con el umbral de Seki, no con la 3C.
  - D11 (una loma a −17,6 a 1,43 s, no la meseta) solo es posible sin disparar si la subida es lenta (h la sigue) y si la conductancia de potasio crece con el voltaje (C5 del matemático).
- **Dato de mosca que apoya el «se apaga con despolarización sostenida» 🟢.** Sin Shal, las neuronas en cultivo «quickly adapted to a non-firing state» con corrientes grandes, con alturas de disparo que van bajando, y vuelven a disparar tras repolarizar; su sodio no cambia (Ping 2011, Fig. 2 y 6). El bloqueo por inactivación del sodio existe en neuronas de mosca. Shal, de hecho, lo RETRASA.

### 1.2 I_M e I_S (inactivación intermedia y lenta del mismo Para) y la parte persistente

- **Base:**
  - Wang 2013 🟢 (ovocito):
    - s∞ −44,5 / 5,6 (con TEH1: −60,2 / 5,0);
    - entrada de 3,58 s, solo a −10 mV (2,37–5,34 s según el acompañante);
    - recuperación 0,23 s (81 %) y 5,1 s (19 %).
  - Mamífero:
    - la τ de entrada casi no depende del voltaje (≈ 4 s de −50 a −20 mV; Mercer 2007 ⚪/🟡 extracto);
    - hay una vía «desde abierto» que deja algo en cada disparo (Mickus 1999 ⚪).
- **Dos estados ⚪ (apoyo DÉBIL).** La razón fuerte es la del matemático (§6.5): una sola s no puede dar a la vez el desplazamiento de Seki y los tardíos de la 3C. Que Wang mida DOS tiempos de recuperación encaja, pero son tiempos de recuperación, no de entrada: es coherencia, no prueba. Las velocidades de entrada de I_M e I_S van como margen F, nunca calibradas con la 3C.
- **Parte persistente (B3, cita corregida):**
  - 20,5 ± 2,4 % in situ en motoneuronas de embrión (aCC/RP2), Lin 2009 🟢;
  - 1,5–9,5 % en ovocito según la variante, Lin 2009 🟢;
  - 10 % en DmNav9-1 (Wang 2013 🟢), el mismo canal de la curva lenta.
  - En LN de mosca existe (Sun 2012 🟢), sin tamaño.
  - El margen F de P tiene que incluir estos valores medidos (corrección 1 del matemático).
  - **Aviso para no contar dos veces ⚪:** la corriente de ventana m³h del Para transitorio ya da una parte de «sodio persistente» (≈ 1 % de la g máxima a −23,6 con O'Dowd). Si las medidas de NaP se hicieron con rampas lentas (Gunay 2015, Lin 2009), la ventana ya está DENTRO de la fracción medida. Así que el NaP explícito del motor debe ser la fracción medida MENOS la ventana que da el propio m³h a ese voltaje, o bien la fracción medida aplicada a un canal sin ventana. Lo decide el técnico con el matemático; aquí solo dejo el aviso.

### 1.3 Shab (Kv2): repolarizar y sostener el bloqueo

- **Qué hace:**
  - cierra cada disparo; sin Shab, el disparo se amortigua y repolariza mal en los trenes 🟢 (Peng y Wu 2007);
  - en la meseta queda parcialmente abierto, y es parte del crecimiento de la conductancia que pide D11 (C5).
- **Cinética:** Ks de la motoneurona aCC (Gunay 2015, Tabla 5 🟡, modelo ajustado a fijación de voltaje in situ en mosca).
- **Shaw** va dentro de la fuga ⚪: no hay medida en neuronas que permita separarlo.

### 1.4 Shal (Kv4): el retraso del primer disparo y la ráfaga

- **Base, leída en texto completo (Ping y otros 2011, PLoS One 6:e16043; `descargas/fase2_canales/Ping_2011.txt`) 🟢:**
  - «Shal/Kv4 channels are localized exclusively to somato-dendritic compartments of neurons» y «carry the predominant IA current in the cell bodies of most Drosophila neurons» (Introducción, citando sus refs. 23–27);
  - Shaker está «restricted to axons and nerve terminals»;
  - con Kv4 dominante negativo, el IA desaparece del todo en el cuerpo, y el retraso del primer disparo (100 pA, 500 ms) pasa de **156,0 ± 20,9 ms (n = 30) a 16,2 ± 2,6 ms (n = 20)** (Fig. 3B);
  - el retraso se correlaciona con la carga del Kv4 de cada célula (Fig. 3E);
  - en motoneuronas aCC/RP2, todo el IA del cuerpo es Shal y, sin él, «virtually no delay to firing» (Fig. 6C).
- **Schaefer, Worrell y Levine 2010** (J Neurophysiol 104:1257–1266; PMID 20573969; PMC2944697). Solo he podido leer el **resumen** (Europe PMC: «The longer delay-to-spike in 1s motoneurons is a result of the shal-encoded A-type K(+) current»). El texto completo no se puede descargar (PMC pide verificación del navegador; Europe PMC y la revista responden 403 o 500). **No lo uso como argumento**; queda como apoyo de resumen 🟡. Si hiciera falta, que Alberto consiga el PDF.
- **Ojo ⚪.** 156 ms en esas neuronas es del mismo orden que el 0,17 s de la 3C. No se usa para nada: D7 está gastada (R5), y la densidad de Shal NO se calibra con D7 ni con la 3C (§2.2).
- **Predicción (mía, ciega: no he abierto el examen):** desde el reposo (≈ −60, sin sello), Shal está más disponible que a −45, así que el primer disparo debería salir MÁS TARDE que desde −45.
  - Se escribe junta con la P4 del matemático (desde el reposo, ráfaga MAYOR): **predicción conjunta: desde el reposo, primer disparo más tardío Y ráfaga mayor.**
  - No se contradicen: Shal retrasa el inicio, y el sodio más disponible da más disparos después.
  - La P4 está «escrita con el examen visto» (revisión 33 §3.4); esta mitad mía no.

### 1.5 Shaker (Kv1)

- **Sitio, según la biología:** axonal (Ping 2011 🟢; Ryglewski y Duch 2009 🟢: en MN5 marca en el axón y ninguna en la neurita primaria; la marca del cuerpo es citoplásmica, es decir, producción y no membrana).
- **Decisión del director (§13.6):** 0,041 nS/pF en el CUERPO, que es donde se midió (en neuronas en cultivo, que no tienen axón separado), y margen {0; 0,041} en la zona de disparo; k de inactivación 11 (Ryglewski y Duch, Fig. 3F 🟡).
- **Mi aviso ⚪ (no bloquea).** En una neurona adulta polarizada, Shaker en la membrana del cuerpo va contra lo publicado. Pero el número sí sale de cuerpos en cultivo, y su peso es pequeño (0,041 × 13,5 pF ≈ 0,55 nS máximos). Lo acepto como préstamo declarado.

### 1.6 Fuga

- Fija la R total ya calibrada (R2 del matemático: g_fuga = 1/R − Σ g_canales, con g_fuga ≥ 0 como filtro físico).
- E_K según las soluciones (−97,9 en Barth-Maron).
- La fuga de la pipeta, solo en los bancos.

### 1.7 cac + BK (A) y KCNQ (B): decisión del director

- **A dentro, con su identidad.** Biológicamente es aceptable: BK existe en las LN de cucaracha (Schleicher 2014 🟢) y es la pieza que mejor da el bajón rápido tras el disparo. Lo que yo llamaba parche era la A «sin identidad» (un depósito de calcio con τ 150 ms sin canal). Con cac + BK y números del investigador (pendientes: slo y calcio), deja de serlo.
  - **Aviso que se mantiene:** en la cucaracha, bloquear BK NO quita la adaptación. Si R6 da una A grande que «hace» la adaptación, eso va contra lo único medido en LN de insecto.
- **KCNQ como margen {0; 0,125 nS}:** correcto. Canal de mosca medido en células HEK (V½ −5 a −23, τ 79 ms y 1,7 s; Cavaliere y Hodge 2011 🟢 canal), sin medida en neuronas. Si estuviera en la meseta, haría derivar el voltaje (DD).

---

## 2. Dónde va cada canal

### 2.1 Principio y anatomía

- **En los insectos el cuerpo casi no dispara; el disparo nace lejos** 🟢:
  - Ravenscroft 2020: Para en el DAS, no en el cuerpo;
  - Schenk y Gaudry 2022: en las LN que disparan, Para está sobre todo en las neuritas principales;
  - Gouwens y Wilson 2009: en las PN, el disparo llega al cuerpo con 5–15 mV;
  - Gunay 2015 🟡 (texto bajado por el investigador): en la motoneurona aCC, la zona de disparo está en el axón, a ≈ 70 µm de la última rama, y un compartimento distal con sodio y potasio basta.
- **La Full:** cuerpo → tallo de ≈ 60 µm sin sinapsis → árbol con todas las sinapsis (`lecturas/geometria-7178.md`). La zona de disparo va al final del tallo, donde convergen las ramas ⚪ (la regla de la mosca: sodio pasado el punto donde se integran las entradas).
- **Altura del disparo en el cuerpo (B4): es una PREDICCIÓN, no un apoyo.**
  - El ingeniero da que el cuerpo ve ≈ **0,57** del disparo de la zona (margen 0,26–0,97).
  - El PLAN §10 dejó escrito que, con la geometría medida, el cuerpo vería ≈ 40–45 mV.
  - La lectura de la 3C (D14: 25–30 mV) está SIN APROBAR y puede estar recortada por la pluma.
  - Con un disparo de zona de ≈ 70–90 mV y 0,57, el cuerpo vería ≈ 40–50 mV. **Se compara y no se usa para nada.**

### 2.2 Densidades por compartimento y su origen (B2)

| Canal | Cuerpo | Zona de disparo | Ramas | Origen y clase |
|---|---|---|---|---|
| **Para** | **0** (Ravenscroft 2020 🟢) | **R4**: calibrada con el umbral de Seki (dato gastado; PLAN §13.4) | 0 ⚪ (no hay dato de Para en ramas de LN; Schenk y Gaudry lo ven «sobre todo» en las neuritas principales) | La de referencia de cultivo (500 pS/pF 🟢) solo como orden de magnitud |
| **Shab** | ≈ 0,07 nS/pF ⚪: Peng y Wu 2007 🟢, 12 pA/pF sostenidos a +60 mV con E_K ≈ −107 → 12/167 | **N1**: calibrada con la anchura del disparo de Seki (2,12 ms), porque el tallo lo fija la anatomía. Si N1 no es posible, margen F con extremos {Peng y Wu ≈ 0,07 nS/pF; Gunay 50 nS / 10 pF = 5 nS/pF 🟡} | 0 ⚪ | Cinética Ks de Gunay 🟡 |
| **Shal** | **Margen F** {≈ 0,065; ≈ 0,13} nS/pF ⚪: el extremo bajo es MN5, IA 18 pA/pF a +20 mV × 40 % Shal / (20 + 90) mV (Ryglewski y Duch 🟡, sin saturar); el alto es *Sh* en cultivo, 21,7 pA/pF / 167 mV (Peng y Wu 🟢; techo, porque incluye algo de Shab transitorio) | 0 (somatodendrítico; Ping 2011 🟢) | **Margen F** {0; igual que el cuerpo} ⚪ | **Sin dato en LN.** Nunca se calibra con D7 ni con la 3C. Cinética Kf de Gunay 🟡; curvas de Ryglewski y Duch como comprobación |
| **Shaker** | 0,041 nS/pF (Peng y Wu, decisión §13.6) | Margen F {0; 0,041} | 0 (axonal) | k de inactivación 11 🟡 |
| **cac + BK** | R6 (con la curva inicial de Seki; margen 1–8 nS de la fase 1) | R6 (mismo número; reparto entre cuerpo y zona del investigador o del técnico, fijado antes) | 0 ⚪ | slo y cac: pendiente del investigador |
| **KCNQ** | margen F {0; 0,125 nS} en total; sitio, el que fije el técnico antes | ídem | — | Cavaliere y Hodge 2011 (canal) |
| **Fuga** | R2 | R2 | R2 | g_fuga ≥ 0 |

**Riesgo principal de esta tabla ⚪ (para el técnico y el banco).** Shal en las ramas, a 0,065–0,13 nS/pF sobre 581 pF, son **38–76 nS máximos**, frente a una conductancia total de la célula de ≈ 1,6 nS (1/613 MΩ).
- A −45 y a −24 mV la mayor parte está inactivada o cerrada, pero en el arranque del escalón el transitorio puede ser grande.
- **Es justo lo que tiene que filtrar el g_fuga ≥ 0** (y el ajuste a D4): si el valor «igual que el cuerpo» en las ramas hace imposible la R total o D4, esa combinación se tira, no se toca.
- Por eso el margen de las ramas incluye el 0: no está medido que el Shal de las ramas de una LN tenga la densidad del cuerpo.

---

## 3. Qué es plausible biológicamente

1. Para solo en la zona de disparo, con densidad alta calibrada con UNA diana de Seki (R4).
2. Las dos series de h∞ de mosca (O'Dowd, Ping) como variantes declaradas, y el paquete TEH1 {0; sí} entero y ligado a R5.
3. Dos estados lentos con la recuperación de Wang; la entrada como margen F; la vía por disparo (Mickus) solo como préstamo declarado si se pone.
4. La parte persistente con los valores medidos (0,10; 0,205), sin contarla dos veces con la ventana.
5. Shal en el cuerpo y las ramas, Shaker en la zona de disparo (y en el cuerpo por decisión del director), Shab en la zona de disparo y algo en el cuerpo.
6. cac + BK con sus números; KCNQ como margen.
7. Sin corrección de temperatura salvo lo que diga la decisión del Q10 (§13.6). Ryglewski y Duch dan un ejemplo de Q10 ≈ 4,8 en el potasio de MN5 🟡: si se corrigiera, 3 sería conservador. No lo propongo como cambio.
8. El ruido, como algo que entra por las ramas.

## 4. Qué sería parche

1. Sodio en el cuerpo, o hacer que el cuerpo dispare.
2. Mover V½ o k de cualquier canal fuera de sus series medidas, o mover cada curva de Para por separado. TEH1 no se aplica a una curva sí y a otra no.
3. Fijar la entrada de I_M o I_S (τ o componente por disparo) mirando la 3C.
4. Un suelo o una P fuera de lo medido, o recortar el margen medido mirando una diana.
5. Reglas en el código: umbral, periodo refractario fijo o «bloqueo» por condición.
6. Un tercer estado de inactivación, o una corriente sin canal identificable.
7. Ruido con más amplitud o memoria que D6, o inyectado en la zona de disparo o en el cuerpo.
8. Calibrar la densidad de Shal o de Shaker con D7 o con la 3C.
9. Mover la zona de disparo, o el tallo fuera de 32–82 MΩ, para cuadrar algo.
10. Retocar R, τ o el sello para compensar los canales nuevos.

Si alguno de estos fuera inevitable, solo puede entrar como parche de la lista congelada (`informes/parches-fase2-lista.md`), con su gdl y su diana de calibración fijada antes.

## 5. Predicciones escritas ANTES de programar

1. **Conjunta con la P4 del matemático:** desde el reposo (−60/−62, sin sello), primer disparo más tardío (Shal) y ráfaga mayor (sodio). Mi mitad es ciega; la suya, «escrita con el examen visto».
2. **Sin Shal, el primer disparo sale en < 0,05 s;** sin Shaker apenas cambia. Es coherente con Ping (156 → 16 ms).
3. **Sin I_M** (solo I_S), la ráfaga se alarga y el silencio llega más tarde o no llega (P9 del matemático, en mi lenguaje).
4. **Los tardíos nacen de fluctuaciones rápidas que llegan de las ramas.** Sin ruido, ninguno.
5. **La loma de −17,6** sin disparo exige una subida lenta (≥ 10–20 ms). La misma amplitud en pocos ms dispara (P2 del matemático).
6. **Altura del disparo en el cuerpo:** ≈ 0,57 × la de la zona (ingeniero), se compara con D14 sin aprobar y no decide.
7. **Lo que tumbaría el núcleo:** que, con la densidad de Para calibrada con Seki y las dos series de h∞, la zona no pueda disparar a la meseta de la 3C en ninguna combinación admisible. Antes de culpar a las curvas, mirar la caída de voltaje cuerpo–zona y el Shal de las ramas (§2.2, riesgo).

## 6. Fuentes

- **Texto completo leído:**
  - Ping y otros 2011, PLoS One 6:e16043 (`descargas/fase2_canales/Ping_2011.txt`);
  - Ryglewski y Duch 2009 (texto local);
  - Seki 2010 (texto local);
  - y los de `lecturas/` (O'Dowd y Aldrich 1988, Lapied 2001, Wang 2013, Peng y Wu 2007, Ravenscroft 2020, Schenk y Gaudry 2022, Gouwens y Wilson 2009).
- **Modelo o tabla (🟡):** Gunay y otros 2015, PLoS Comput Biol 11:e1004189 (texto bajado por el investigador).
- **Solo resumen (🟡):**
  - Schaefer, Worrell y Levine 2010, J Neurophysiol 104:1257 (metadatos y resumen de Europe PMC, consultados hoy; el texto completo está bloqueado);
  - Mercer 2007; Fleidervish 1996; Lin 2009; Sun 2012 (vía `lecturas/`).
- **Préstamos de mamífero ⚪:** Mickus 1999 (texto bajado por el investigador).
