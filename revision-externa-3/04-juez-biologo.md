# Tercera revisión externa · 04 · Juez biólogo (electrofisiología y neurobiología del olfato de *Drosophila*)

*03/12/2026. Solo lectura del trabajo de la misión 3 del Equipo Full y de los artículos de `~/proyectos/mosca-lecturas/` (`texto/`, `fable_ln/`, `pdf/`). No he simulado nada. Las cuentas que hago son de lápiz y las marco. Rutas relativas a `equipo/` salvo que diga otra cosa.*

*Marcas como las del equipo: 🟢 medido o escrito en el artículo · 🟡 leído de una figura · ⚪ juicio o cuenta mía. Lo que es opinión mía va marcado **«Mi juicio»**.*

**Siglas y nombres que uso** (cada uno explicado una vez):
- **Full** = neurona lLN2F_b: neurona local (LN) inhibidora (de GABA, el neurotransmisor que frena) cuyas ramas cubren todo el lóbulo antenal. En la red hay 4 (7178, 58146, 110077 y 115447).
- **LN** = neurona local del lóbulo antenal. **PN** = neurona de proyección (la salida del lóbulo). **ORN** = neurona receptora del olor (en la antena). **Patchy** = otra LN (LN2P), que no dispara.
- **Lóbulo antenal** = primera estación del olfato en el cerebro de la mosca.
- **3C, 2D, S6E, S2A** = figuras de Barth-Maron 2023 (laboratorio de Wilson, Harvard): 3C, una Full con un escalón de corriente (8 disparos); 2D, cuánto se despolariza la Full con olor a tres concentraciones; S6E, tasa de disparo de 6 Full con olor.
- **Salman** = Salman 2026 (laboratorio de Dacks, West Virginia): registros en bruto de 7 Full.
- **B-fiel** = repetir la 3C con la célula llevada a −45,3 mV, como estaba en el registro.
- **R** = resistencia de entrada (cuánto sube el voltaje por cada pA inyectado). **Rm** = resistencia de la membrana por unidad de superficie (kΩ·cm²). **τ** = constante de tiempo. **C** = capacidad eléctrica de la célula.
- **Para** = el único canal de sodio de la mosca (hace el disparo). **s∞** = fracción de sodio que no está en «inactivación lenta» (el sodio «cansado», que tarda segundos en recuperarse). **V½** = voltaje al que la mitad de los canales está en ese estado.
- **TEH1, TipE** = proteínas acompañantes de Para; TEH1 desplaza sus curvas hacia voltajes más negativos en ovocito (huevo de rana donde se expresan canales).
- **Kdr** = potasio «rectificador retardado» (repolariza el disparo). **Potasio A** = potasio rápido que se inactiva (canales Shaker y Shal). **KCNQ** = potasio lento que abre al despolarizar (corriente M). **KCa** = potasio que se abre con calcio (BK/SK).
- **SIZ** = zona donde nace el disparo (*spike initiation zone*). **LJP** = potencial de unión de la pipeta (−13 mV con estas soluciones).
- **F–I** = disparos frente a corriente inyectada. **TTX** = tetrodotoxina, bloquea el sodio.
- **A, B, C, D** = bloques de exigencias de `MISION.md` (red, 3C, Salman, distancia a la 3C).

---

## 0. Resumen en 10 líneas

1. El equipo ha trabajado bien y con honradez: ha tumbado TEH1 con la prueba que pedí (B-fiel), ha etiquetado cada número por origen y por uso, y él mismo declara «más calibración que biología».
2. El sodio nuevo (Para sola de Wang 2013, inactivación lenta a −44,5 mV) es **mejor biología** que TEH1; es un punto de partida creíble, aunque sea de ovocito.
3. **Lo más grave:** la membrana del final (Rm 1,0 kΩ·cm² cerca del soma y 50 en el resto) está **calibrada con Salman**, una preparación distinta (colagenasa, temperatura ambiente, otra línea genética, células que casi no disparan), mientras que el olor (S6E, 2D) y la 3C son del laboratorio de Wilson. La v2 tenía una R (≈ 200 MΩ) que cuadraba con la 3C; la v3 ha ido **hacia atrás** en lo pasivo.
4. Esa membrana va contra el único dato directo en mosca (soma poco conductor, Gouwens y Wilson 2009) y es la causa de dos fallos de fondo (disparo bajo en el soma, R6; meseta baja, R8). Corrijo lo que dije en la revisión 2: Salman no debe fijar la membrana de la Full de la red.
5. El sodio (g_Na 45) se eligió mirando la red **con esa R baja**: están confundidos. No apoyaría llevar esta Full a la red real hasta correr la red con la membrana de Wilson.
6. El modelo no tiene el **umbral** de la Full real: la real está callada a −45,3 mV y dispara desde −23,6; la del modelo dispara sola a −45. Le faltan probablemente un potasio A con densidad realista (hoy es ≈ 800 veces menor que el Kdr) y un soma no derivado.
7. En la red, las 4 Full del modelo dan casi lo mismo (72–76 Hz); las reales varían mucho (pico de 25–60 a más de 100 Hz; meseta de 8,7 a 18,1 mV) y suben con la concentración (2D: +6,8 / +10,7 / +14,0 mV). Esos datos están en disco y no se usan como exigencia.
8. La lectura «sello flojo» de la 3C me parece la más probable; el choque 3C (≥ 174 MΩ) frente a Salman (46 MΩ) es, en mi juicio, **diferencia de preparación**, y la 3C es un único barrido de ejemplo: no debería decidir entre candidatos.
9. Sobre cómo seguir: ni «Van der Waals» sobre esta base ni un modelo sin canales. Propongo **reconstruir desde la biología con pocos compartimentos** (soma pasivo, neurita, SIZ, árbol), los mecanismos de §6 y tantos números libres como datos.
10. Lo que más vale conseguir de los laboratorios: los registros en bruto de las Full de Barth-Maron (corrientes rotuladas, F–I, reposo), un registro de la Full en *cell-attached* (sin romper la célula) en reposo y pinza de voltaje del sodio y del potasio en la Full (§7).

---

## 1. Lo que está bien (breve)

1. **TEH1 refutado como se debía:** 0 disparos en 14 condiciones y 42 semillas desde −45,3 mV (`informes/m3-prueba-decisiva.md`, anexo A). La frase negativa lleva todas sus condiciones. Es exactamente la prueba de mi §3.1 de la revisión 2.
2. **Etiquetas por origen y por uso:** `entrega/full-v3/parametros.json` las tiene para cada número y ninguno se presenta como 🟢 en el uso. Es lo que pedí (revisión 2, §5, punto 2), y está bien hecho.
3. **El sodio sale ahora de una sola preparación:** curva s∞ y tiempos de DmNav9-1 (una variante de Para) sola, Wang 2013, Tabla 1 y Tabla S1 (`~/proyectos/mosca-lecturas/texto/Wang_2013.txt` l. 112–124). Se acabó la quimera.
4. **Investigación de Salman excelente:** dos tiempos de carga en las 7 células, linealidad, ausencia de salto de resistencia en serie, y la E_x ≈ −84 mV de la conductancia que baja la R en N4 (`informes/m3-investigador-salman-pasivo.md` §0 y §4). Es trabajo de laboratorio de verdad.
5. **El biólogo del equipo dice lo que hay:** `informes/m3-biologia-mecanismo.md` declara la membrana y las densidades como calibración y R1, R6 y R8 como fallos de fondo. `RESULTADO.md` lo recoge.
6. **Las 4 Full responden ahora en 20 de 20 semillas** (`entrega/full-v3/tabla.md`, A2 célula a célula). Que la 115447 muda «no era solo de la red» está bien demostrado (quitar y poner la neurona, `para-mision-4.md` §1).

---

## 2. Hallazgos, por gravedad

### G1 · GRAVE · La membrana de la Full está calibrada con la preparación equivocada

**Qué hay.** Rm 1,0 kΩ·cm² hasta 66 µm del soma y 50 kΩ·cm² en el resto, «calibrada con la R y la τ lenta de Salman» (`parametros.json`, `rm_cerca_kOhmcm2`; `informes/ESTADO-3.md`, Calibraciones). R del final ≈ 77–80 MΩ.

**Por qué es grave (biología):**
1. **Salman y Barth-Maron no son la misma preparación** 🟢:
   - Salman: vaina del cerebro limpiada con **colagenasa IV al 2 %**, temperatura ambiente, línea VT043679, sin compensación de sello declarada (`~/proyectos/mosca-lecturas/fable_ln/Salman_2026.txt` l. 27 de métodos; `informes/biologia-choque-R.md` §1).
   - Barth-Maron: vaina quitada con pinzas, sin enzimas, línea R78F09 (`texto/Barth-Maron_2023.txt` l. 1645–1665).
2. **Las células de Salman son poco excitables en general:** solo 2 de 7 disparan con +350 pA, 3 de 16 en total; R 13–28 MΩ en 5 registros de 2024 (`lecturas/salman-7full.md` §4.2 y §5). La Patchy también sale 3–5 veces más baja en Salman que en Barth-Maron con corrientes rotuladas en los dos (`informes/biologia-choque-R.md` §0.4). Es la firma de una diferencia sistemática de preparación o de estado de las células, no de la neurona.
3. **Los datos del laboratorio de Wilson dan R altas en LN de forma constante** 🟢: LN de 1–4 GΩ (Wilson y Laurent 2005, `texto/Wilson_Laurent_2005.txt` l. 270); PN de 598 ± 69 MΩ con sello de 10 GΩ (Gouwens y Wilson 2009, en `informes/m3-investigador-lecturas.md` §2); Seki 2010, en cerebro aislado, 0,74–1,24 GΩ en cuatro clases de LN (`texto/Seki_2010.txt` Tabla 1). La Full es la LN más grande y su R debe ser menor que la de una LN típica, pero 174–434 MΩ (3C) es coherente con todo lo anterior; 46 MΩ no.
4. **Las tres cosas que la red debe reproducir son de Wilson:** S6E, 2D y 3C. Ajustar la membrana a Salman y luego el sodio a S6E mezcla dos células distintas en una.
5. **Va contra el único dato directo en mosca:** «the conductance of an isolated PN soma is low» (Gouwens y Wilson 2009, Métodos; citado en `informes/m3-investigador-lecturas.md` §2 y en el propio `parametros.json`). Una Rm de 1 kΩ·cm² es 8–20 veces menor que la de cualquier PN medida (8,3–20,8 kΩ·cm²) y da una membrana de τ ≈ 1 ms: es la densidad de un segmento inicial lleno de canales, no la de un soma.
6. **Es la causa de dos fallos de fondo:** el disparo llega al soma con 12–16 mV frente a 29 (R6) porque el soma derivado lo achica, y la meseta queda en −33…−37 mV frente a −23,6 (R8) porque la R es baja (`informes/m3-biologia-mecanismo.md`, hipótesis refutadas 1 y 2; `tabla.md` bloque B).
7. **Fue un paso atrás:** la v2 tenía una membrana uniforme con R ≈ 200 MΩ que cuadraba con la 3C a 100–125 pA (217 / 174 MΩ) y con una Rm dentro del margen de las PN (revisión 2, §2.3; `banco/resultados/salman_v6_v6t_*.json`, campo `pasivo`).

**Mi parte de culpa.** En la revisión 2 escribí «para lo activo manda Barth-Maron; Salman sirve para lo pasivo, con esta reserva» (`revision-externa-2/04-juez-biologo.md` §3.3), y el equipo lo cita como apoyo (`informes/m3-biologia-piezas-2B.md`, F1, condición 4). **Lo corrijo:** la reserva pesa más que la frase. Salman sirve como *condición de preparación* aparte, no para fijar la membrana de la Full que va a la red.

**Mi juicio.** La exigencia de la misión «una sola membrana para la red, la 3C y Salman, sin derivación especial» (MISION §2.1 C) obligaba a meter dos laboratorios incompatibles en una célula. El resultado es una membrana que no es ninguna de las dos. Lo biológico es tratar el laboratorio como un factor: **la Full «de Wilson»** (membrana uniforme o casi, R ≈ 150–450 MΩ) para la red y la 3C, y **Salman como la misma Full más una conductancia de preparación** que invierte hacia el potasio (E_x ≈ −84 mV, medido en N4 🟢), declarada y etiquetada así.

### G2 · GRAVE · El sodio está confundido con la R, y se recomienda llevar la Full a la red real

- g_Na 45 y la V½ −44,5 se eligieron mirando A1 y A2 en la red **con R ≈ 77 MΩ** (`parametros.json`, `ajustado_mirando_exigencia`; `informes/DECISIONES-3.md` M3-07 a M3-09).
- La propia entrega lo dice: «g_Na 45 y V½ −44,5 se eligieron mirando A2 con R ≈ 77 MΩ. Si la misión 4 cambia la R de la Full a la de Barth-Maron, hay que volver a elegir el sodio con la nueva R, o la Full se pasará en la red» (`entrega/full-v3/para-mision-4.md` §7).
- Y, aun así, `RESULTADO.md` empieza: «te recomendamos hacerlo [llevarla a la red real]».

**Mi juicio.** Desde la biología no lo recomendaría todavía. En la red, la Full responde por entrada × R (`LECCIONES.md` L-49, citado en `para-mision-4.md` §7). Si la R real es 2–5 veces mayor, el sodio de hoy es una compensación de la R baja. Llevarla a la red real fija ese error en el motor. Antes, **una prueba barata**: la red con la membrana de la v2 (R ≈ 200) y el sodio de Wang sin desplazar, con 3–5 semillas. Si la Full se pasa, el g_Na de hoy es una compensación y hay que decirlo así. Que la Full de hoy (la genérica, ≈ 42 disparos/s en reposo) sea peor no obliga a sustituirla por otra con un error escondido; obliga a decir cuál es el error de cada una.

### G3 · GRAVE · El modelo no tiene el umbral de la Full real

- **Lo real:** la célula de la 3C está a −45,3 mV durante el tramo visible antes del escalón (1,8 s) **sin disparar**, y luego dispara desde una meseta de −23,6 mV (`figuras/bm3C.md` §2, D1 y forma). En Salman, el umbral en el soma es −9,3 mV sin corregir, ≈ −22 mV corregido con la LJP de −13 ⚪ (`lecturas/salman-7full.md` §4.2). En Seki 2010 los umbrales de las LN van de −22 a −39 mV (Tabla 1; LJP no declarada 🟢).
- **Lo del modelo:** a −45,3 mV dispara antes del escalón en 20 de 20 semillas (R1, z −19,5; `tabla.md`). El equipo lo atribuye a que «a −45,3 mV la célula está al borde del disparo» (`RESULTADO.md`, fallos de fondo).

**Mi juicio.** Es un error de unos 20 mV en el umbral visto desde el soma, y no se arregla con el ruido. En la neurona real tiene que pasar alguna de estas cosas (o varias), y todas son biología medible:
1. el soma está aislado de la SIZ por una neurita fina y poco conductora (lo contrario de la membrana A);
2. hay un potasio que frena a −45 mV (potasio A: con la curva de MN5, V½ de inactivación −40 y k ≈ 11 🟡, a −45 mV queda ≈ 60 % disponible; `lecturas/pieza-E-shaker.md` §2.1);
3. la inactivación lenta real deja un resto de sodio disponible a voltajes altos (ver I5).

### I1 · IMPORTANTE · La respuesta graduada: hay datos en disco que no se usan como exigencia

- **En el modelo:** las 4 Full dan 72,1–75,7 Hz de pico (`tabla.md`, A2 célula a célula), aunque la 115447 recibe un 13–17 % menos. A2-g «cumple» con 0,96, pero eso es «las cuatro iguales», no «graduada». El biólogo del equipo lo dice (`para-mision-4.md` §1).
- **En la mosca:**
  - **Concentración** 🟡: la Full sube +6,8 / +10,7 / +14,0 mV con 2-heptanona a 10⁻⁶ / 10⁻⁴ / 10⁻² (Barth-Maron 2023, Fig. 2D; leído en `lecturas/barthmaron2023_2D.md` §3), y **cada una de las 6 células con las tres concentraciones sube de forma monótona** (ídem, tabla, células 8–13).
  - **Diferencias entre células** 🟡: a 10⁻², de 8,7 a 18,1 mV (DE 2,6 mV; ídem); en S6E, el pico de la más baja está entre 25 y 62 Hz y al menos 2 de 6 pasan de 100 Hz (`informes/m3-lectura-tolerancias.md` l. 46–54).
  - **Calcio** 🟢: la Full responde más a la mezcla que a un olor privado de un solo glomérulo (Fig. 3F, p = 5·10⁻⁸): suma entradas de forma graduada.

**Mi juicio.** Una exigencia «curva concentración–respuesta» (las tres concentraciones de la 2D, célula a célula) diría mucho más sobre «no ser un interruptor» que A2-g. Está en disco, no cuesta pedir nada a nadie y debería entrar en cualquier misión siguiente, en la red de la misión 4 o con la Full aislada recibiendo entrada sináptica de distinta intensidad.

### I2 · IMPORTANTE · Falta un potasio A con densidad realista; el Kdr «atado» es arbitrario

- **En el modelo:** Shaker 0,041 y Shal 0,0975 nS/pF (≈ 0,14 mS/cm² en total) frente a Kdr 112,5 nS/pF (`parametros.json`). El potasio A es ≈ 800 veces menor que el Kdr.
- **El 0,041 no es «la densidad de Shaker»:** es la diferencia entre poblaciones silvestres y mutantes *Sh* en cultivo embrionario (27,4 − 21,7 pA/pF) dividida por 140 mV (`lecturas/pieza-E-shaker.md` §0, aviso a). La corriente A total en esas mismas células es ≈ 27 pA/pF a +60 mV (≈ 0,2 nS/pF ⚪), y en la motoneurona MN5 adulta ≈ 18 pA/pF a +20 mV, sin saturar (≈ 0,16 nS/pF; ídem §2.1). En las neuronas de mosca registradas en el soma, el potasio A es una parte grande de la corriente de salida (Peng y Wu 2007; Ryglewski y Duch 2009 🟢).
- **Por qué importa:** en fisiología es clásico (Connor y Stevens 1971; conocimiento general ⚪) que un potasio A que se activa por debajo del umbral convierte una neurona de «todo o nada» (empieza a disparar de golpe a frecuencia alta, como el modelo) en una de **respuesta graduada** (puede disparar a frecuencias tan bajas como se quiera, con un primer disparo retrasado). Es justo lo que la misión buscaba («que deje de ser un interruptor») y **no se probó en la misión 3** (no aparece en `informes/m3-f2-sodio.md` ni en las firmas del biólogo; F2 probó sodio y KCNQ).
- **Kdr = 2,5·g_Na:** sin dato en LN (`parametros.json`, «atado»). En el calamar de Hodgkin y Huxley la proporción es 0,3 (36/120 mS/cm²; conocimiento general ⚪). Atarlo es razonable para reducir números libres, pero la frase «no ha salido» debe llevarlo siempre como condición (ya lo hace en M3-09 y M3-11).

### I3 · IMPORTANTE · Adaptación lenta, calcio y potasio de calcio: ausentes

- **Lo real:** en la 3C, los intervalos entre disparos pasan de 0,13–0,43 s a 1,3–1,8 s (`informes/m3-biologia-fase0.md` §2.2); en Salman, ISI último/primero 1,5–2,6 y el umbral sube con cada disparo (`lecturas/salman-7full.md` §4.2); en S6E la Full es «highly transient» (S6F, `lecturas/s6ef-protocolo.md`).
- **Lo que sostiene la idea del sodio que se agota:** que el umbral suba y la altura baje sin que se hunda el voltaje entre disparos (revisión 2, §2.2). Es un buen argumento.
- **Lo que falta:** en el modelo no hay calcio (kca_A, kca_Al = 0, «vetado» o «sin dato»). En LN de *Drosophila* no hay corriente de calcio medida (ausencia 🟢, `lecturas/fase2-canales.md` l. 225); en PN de mosca sí hay calcio T y sostenido, de ≈ 7 pA/pF cada uno, que «actúa como freno del disparo» (Iniguez 2013, ídem l. 222); en LN de cucaracha, 30 pA/pF (Husch 2009, ídem l. 223). Que no haya dato en LN de mosca no quiere decir que la Full no tenga calcio: libera GABA, así que tiene canales de calcio presinápticos en todo el árbol (conocimiento general ⚪).
- **Además, la transitoriedad es en parte sináptica:** la corriente de entrada que provoca el olor en las LN es transitoria incluso con la inhibición bloqueada (Nagel 2015, Fig. 5g; `texto/Nagel_2015.txt` l. 225–228). Parte de la «ráfaga y silencio» real es de la sinapsis ORN→LN, no de la neurona.

**Mi juicio.** No pediría meter un BK con números inventados. Sí pediría que la próxima misión **pruebe a quitar y poner** un freno lento dependiente de la actividad (calcio + KCa o un KCNQ con su curva) frente al sodio que se agota, y que lo decida con los dos datos que los distinguen: el umbral que sube (sodio) frente al voltaje entre disparos que se hunde (KCa).

### I4 · IMPORTANTE · La 3C pesa demasiado para lo que es

- Es **un barrido de una célula**, puesto en el artículo como ejemplo («An example response from a Full cell is shown for comparison», pie de la Fig. 3C, `texto/Barth-Maron_2023.txt` l. 459–461), con la corriente sin rotular (50, 100 o 125 pA; `informes/m3-prueba-decisiva.md` anexo B) y con la célula 16 mV por encima de su reposo.
- La elección final la decidió el bloque B «entre dos que fallan» (M3-15, M3-16): «es el que menos falla la 3C fiel, no uno que la reproduzca». En C (Salman) iba por delante la alternativa (`tabla.md`).

**Mi juicio.** Elegir un candidato porque falla menos un barrido de ejemplo es una decisión de estadística, no de biología. Lo honrado, y así lo dice `RESULTADO.md`, es que **los dos candidatos son equivalentes desde la biología**: los dos fallan en lo mismo y por la misma causa (G1, G3). La 3C sirve como comprobación de rasgos cualitativos (disparos repartidos, meseta alta, disparo de ≈ 29 mV en el soma), no como árbitro numérico.

### I5 · IMPORTANTE · El sodio de Wang: creíble como partida, con cuatro límites

| Límite | Dato | Consecuencia |
|---|---|---|
| Una sola variante de corte y empalme (DmNav9-1), en ovocito, sin el entorno de una neurona | Wang 2013, métodos (`texto/Wang_2013.txt` l. 55–70) 🟢 | ⚪ de origen 🟢; ya está bien etiquetado |
| La curva se ajustó con una Boltzmann de dos estados, **sin suelo** | «Data were fitted with a two-state Boltzmann equation» (l. 66) 🟢 | Con −44,5/5,6, a −23,6 mV queda un 2,3 % de sodio (cuenta mía ⚪). Muchas curvas de inactivación lenta de canales de sodio no llegan a 0 y dejan un 10–20 % disponible (conocimiento general ⚪). **Hay que mirar la Fig. 6A de Wang**: si los puntos a −20…0 mV no bajan a 0, la Boltzmann sin suelo come sodio que la célula real tiene, y eso pesa justo en la meseta de −23,6 donde la 3C sigue disparando |
| La τ de entrada (3,58 s) se midió a −10 mV y se usa a −65…−24 | Tabla S1, l. 69 🟢 | En la mayoría de canales de sodio la entrada en la inactivación lenta es más lenta cerca de la V½ que a −10 mV (conocimiento general ⚪): el modelo cansa el sodio más deprisa que la célula real en la meseta |
| Sodio persistente = 0 frente a ≈ 10 % en el ovocito | Fig. 1A de Wang (l. 96) 🟢 | Supuesto declarado. Un 10 % persistente empujaría aún más hacia la inestabilidad a −45: no lo añadiría sin un freno (I2) |

TEH1 desplaza la lenta 16 mV; TipE no la mueve (−44,9; Tabla 1, l. 112–124) 🟢. **Mi juicio:** usar el valor de Para sola o con TipE es la elección más prudente mientras no se sepa si la Full expresa TEH1 (ausencia 🟢, `lecturas/expresion-ln.md` §2).

### I6 · IMPORTANTE (de la misión, no del equipo) · «Callada en reposo» (A1) descansa en datos más débiles de lo que parece

- S6E es **cambio** de tasa (la tasa menos la de antes del olor), así que no dice la tasa de reposo (`lecturas/s6ef-protocolo.md` l. 9).
- Salman (0,01 Hz) es célula entera en una preparación poco excitable (G1).
- En contra 🟢: Chou 2010, con corriente que compensa el sello, ve que **todas** sus 93 LN disparan espontáneamente y que las «pan-glomerulares» (todo el lóbulo, como la Full) tienen **más** actividad espontánea que las demás y muchas se callan con olor (`texto/Chou_2010.txt` l. 259, 280–286, 652–654). Nagel 2015: LN en *cell-attached* a 4,6 ± 2,8 Hz (l. 207).
- A favor: la Full de Barth-Maron a −60/−62 mV en la 3B/S2A, aparentemente callada (`lecturas/registros-full.md`).

**Mi juicio.** No sabemos qué líneas de Chou son la Full, así que no tumba A1. Pero A1 es la exigencia que más condiciona todo (fue lo que obligó a bajar la R en la misión 2). Un registro *cell-attached* de la Full en reposo (§7, dato 2) la confirmaría o la cambiaría.

### M1 · MENOR · Ruido

- Es un ruido «de laboratorio» (proceso de Ornstein-Uhlenbeck con τ 20 ms y 45°, de la misión 1, sin recalibrar) escalado a 1,4 mV con el sodio bloqueado a −45,3 mV (`parametros.json`; M3-08). Está declarado ⚪ y bien.
- Biológicamente, el ruido de la Full in vivo son miles de sinapsis de ORN espontáneas; es **de conductancia**: también baja la R efectiva in vivo y cambia con el voltaje (la fuerza impulsora del GABA y de la acetilcolina cambia de −62 a −45 mV). En la red ya sale de las sinapsis; en B-fiel conviene que salga de conductancias y no de una corriente.

### M2 · MENOR · Temperatura

Los datos de canales (O'Dowd 1988: 19–24 °C; Wang 2013: ovocito, sin temperatura declarada), Salman (temperatura ambiente) y Barth-Maron (no declarada; el laboratorio suele trabajar a temperatura ambiente ⚪, `lecturas/registros-full.md` l. 47) están, con suerte, a la misma temperatura. Para la Full aislada, coherente. Para comparar con moscas a 25 °C, las velocidades de los canales cambiarían ≈ ×1,3–2 (Q10 de 2–3; conocimiento general ⚪). No es urgente.

### M3 · MENOR · Uniones eléctricas

En el lóbulo antenal hay uniones eléctricas de LN excitadoras con PN (Yaksi y Wilson 2010; Huang 2010 🟢). Para las LN de GABA, y para la Full en concreto, no hay dato publicado que yo conozca ⚪, y el conectoma de microscopía electrónica no las ve. No las metería sin dato; se puede preguntar (§7).

### M4 · MENOR · Etiquetas

- `zona` cita «mostly in the primary neurites» de Schenk y Gaudry 2022: el dato es de **LN1 (línea R70A09)**, otra LN que dispara, no de la Full (`texto/eNeuro_2022_LN_sin_disparo.txt` l. 945–951; Barth-Maron llama LN1 a R70A09, `texto/Barth-Maron_2023.txt` l. 347). El uso debería decir «⚪ de origen 🟢, en otra LN».
- `reposo_objetivo_mV` −65 (Salman) frente a −61,8 (la Full de Barth-Maron): está declarado; con G1 resuelto, el reposo debería ser el de Barth-Maron.
- R6 de la 3C (29,1 mV) puede estar **recortado** por el dibujo (`figuras/bm3C.md` l. 30: «si el registro se submuestreó al dibujar, puede estar recortado»). Si acaso, la real es más alta, lo que agrava G1.

---

## 3. Respuestas a las preguntas concretas

### 3.1 ¿Son creíbles los parámetros?

| Parámetro | Valor | ¿Creíble? (mi juicio) | Por qué |
|---|---|---|---|
| Rm cerca del soma | 1,0 kΩ·cm² (≤ 66 µm) | **No** | G1: contra Gouwens y Wilson 2009; τ local ≈ 1 ms; causa R6 y R8 |
| Rm del resto | 50 kΩ·cm² | **Sí, en el borde** | Alta para PN (8–21), pero no hay Rm medida en LN; las LN de Wilson tienen R muy alta |
| g_Na | 45 nS/pF en 20–150 µm | **Orden de magnitud sí; valor no identificado** | 45 mS/cm² en neuritas primarias es una densidad de tipo «segmento inicial» extendido ⚪. Está confundido con la R (G2) |
| s∞ lenta | −44,5 / 5,6 mV (Wang, Para sola) | **Sí, como partida** | La mejor medida que hay; límites en I5. Mejor que TEH1 |
| τ lenta | 3,58 s (a −10 mV); s1 161 ms ⚪ | **A medias** | Coherente con la curva; usada fuera de su voltaje; s1 es regla de escala |
| h rápida y activación | O'Dowd 1988 (embrión) | **Sí** | Neurona de mosca, con su etiqueta |
| Kdr | 2,5·g_Na | **Supuesto aceptable** | Sin dato; reduce números libres; debe ir en todas las frases |
| Potasio A | 0,14 mS/cm² en total | **No** | Densidad de un cálculo de diferencia de mutantes; ≈ 800 veces menor que el Kdr (I2) |
| KCNQ | 0 (final) | Supuesto declarado | Sin dato en LN; bien así mientras no se pruebe |
| Calcio y KCa | 0 | Ausencia, no cero | I3 |
| Ruido | OU calibrado con TTX | Aceptable como ⚪ | M1 |
| Reposo | −65 (Salman) | Debería ser −61,8 (Barth-Maron) | G1, M4 |

### 3.2 ¿Están bien etiquetados origen y uso?

**Sí, en lo esencial.** Es la mejor `parametros.json` del proyecto. Solo pondría en «uso»: (1) Rm cerca, «calibrada con **otro laboratorio y otra preparación** (colagenasa)»; (2) zona, «dato de LN1, no de la Full» (M4); (3) Shaker, «diferencia entre poblaciones de mutantes, no densidad de una célula» (I2).

### 3.3 ¿Es razonable la lectura de la 3C (sello flojo, −45,3 mV)?

**Sí, es la más probable**, por las razones del biólogo del equipo (`informes/m3-biologia-fase0.md` §3): el sello necesario (≈ 0,6–1,6 GΩ) es corriente en registros in vivo; el laboratorio de Wilson lo sabe y en otros trabajos lo compensa con corriente negativa (Chou 2010, l. 652–654; Nagel y Wilson 2016, métodos: «substantial depolarizing effect of the seal current in small cells»); y un daño repartido bajaría la R. Gouwens y Wilson 2009 lo cuantifican: el sello despolariza «several mV» en células de 0,6 GΩ (`informes/m3-investigador-lecturas.md` §2).

Añado dos matices ⚪:
- Que la célula esté a −45,3 mV **no dice cuánto tiempo** llevaba así; la misión supuso ≥ 12 s. Para la inactivación lenta (τ de segundos) importa. Con un sello flojo, lo normal es que lleve así desde que se abrió la célula (minutos), así que el supuesto es razonable.
- La alternativa que no se puede descartar es una **corriente de mantenimiento positiva** puesta a propósito (por ejemplo, para comparar con la Patchy en el mismo voltaje). Solo lo sabe el laboratorio (§7, dato 1).

### 3.4 ¿Y el choque de resistencias (3C ≥ 174 MΩ frente a Salman 46 MΩ)?

**Mi juicio: es real y es de preparación, no de la neurona.** Razones: (1) la misma diferencia, ×3–5, aparece en la Patchy con corrientes rotuladas en los dos laboratorios; (2) Salman usa colagenasa y tiene muchas células de R muy baja que no disparan; (3) las R de LN y PN del laboratorio de Wilson son sistemáticamente altas (G1, punto 3); (4) la R de N4 baja por una conductancia hacia el potasio (≈ −84 mV), lo que encaja con un estado de la preparación (por ejemplo, más potasio fuera o inhibición tónica) y no con un sello. Lo que **no** haría es buscar una única membrana que dé las dos (eso fue F1). Se modela la Full de Wilson y, aparte, «Salman = Full + conductancia de preparación con E ≈ −84 mV», declarada.

---

## 4. Qué se sabe de la Full real (o de LN parecidas) que el modelo ignora

| # | Lo que se sabe | Fuente | ¿Lo tiene el modelo? |
|---|---|---|---|
| 1 | La Full integra entradas de todo el lóbulo: un olor privado de un glomérulo da señal de calcio en todo el árbol; responde más a la mezcla | Barth-Maron 2023, Fig. 3D–G y texto l. 851–853 🟢 | No se ha comprobado (no hay ninguna exigencia espacial) |
| 2 | Responde de forma graduada a la concentración, célula a célula | Fig. 2D 🟡 | No (I1) |
| 3 | Las células reales difieren mucho entre sí | 2D, S6E 🟡 | No (las 4 del modelo dan casi lo mismo) |
| 4 | Disparo de ≈ 29 mV en el soma (3C) y 23–31 mV sobre el umbral en Salman; en LN, disparos de ≈ 40 mV en el soma (Wilson y Laurent 2005) y 46–62 mV de pico a pico (Seki 2010). En PN, en cambio, el disparo en el soma es pequeño porque nace lejos (Gouwens y Wilson 2009) | 🟢/🟡 | No (12–16 mV): en las LN la SIZ está eléctricamente más cerca del soma que en el modelo |
| 5 | Umbral alto visto desde el soma (≈ −22 mV corregido en Salman; dispara desde −23,6 en la 3C) | 🟢/🟡 | No (G3) |
| 6 | Rebote tras hiperpolarizar en 8 de 8 LN, que crece con hiperpolarizaciones de hasta 10 s; las LN con reposo más negativo disparan más a ráfagas | Nagel y Wilson 2016, Fig. 7–8 🟢 | No comprobado; es una prueba gratuita de la inactivación lenta y de un posible calcio T |
| 7 | La entrada excitadora a las LN es transitoria por sí misma (sinapsis) | Nagel 2015, Fig. 5g 🟢 | En la red, en parte |
| 8 | La inhibición que reciben las LN es lenta y crece durante el olor | Nagel y Wilson 2016 🟢 | Es de la red (`para-mision-4.md` §5 bis) |
| 9 | Para está en neuritas primarias en LN que disparan, y en neuronas centrales adultas en un segmento lejos del soma | Schenk y Gaudry 2022; Ravenscroft 2020 🟢 | Sí, a grandes rasgos |
| 10 | Corriente de sodio en reposo (quitar Na⁺ fuera hiperpolariza ≈ 10 mV, en PN) | Gouwens y Wilson 2009, Fig. 8 🟢 | No (el reposo es solo fuga) |
| 11 | La serotonina cambia la excitabilidad (pendiente de la F–I) de la Full | Salman 2026 (su resultado principal) 🟢 | No; es para más adelante |
| 12 | Calcio T y sostenido en PN de mosca; calcio en LN de cucaracha | Iniguez 2013; Husch 2009 🟢 | No (I3) |

---

## 5. Datos publicados que no se han usado y deberían

1. **Fig. 2D completa, las tres concentraciones, célula a célula** (ya leída en `lecturas/barthmaron2023_2D.md`): como exigencia de gradación, no solo el +14,5 de 10⁻².
2. **Fig. 3D–G de Barth-Maron** (calcio en DC3 frente al resto del lóbulo, olor privado frente a mezcla): comprueba que el árbol de la Full es eléctricamente compacto o propaga activamente. Un modelo con la Rm repartida mal lo fallaría.
3. **Nagel y Wilson 2016, Fig. 7B y 8C–E** (rebote frente a la duración de la hiperpolarización; reposo frente a ráfagas; respuesta a 100 ms de 20–30 pA): pruebas de neurona aislada, baratas, de otra observable. El equipo las cita como «cualitativas» (`informes/m3-investigador-lecturas.md` §1) pero no las usa.
4. **Seki 2010, Tabla 1** (umbral, altura, anchura de 1,9–2,1 ms y adaptación de cuatro clases de LN, con NP2426_class1 posible Full): como banda de comprobación de la forma del disparo y de la adaptación, en cerebro aislado (sin red), con su etiqueta.
5. **Wilson y Laurent 2005** (R de 1–4 GΩ y disparos de ≈ 40 mV en LN; l. 270): como cota de la R de las LN del laboratorio de Wilson.
6. **Los registros continuos de Salman con olor** (`lecturas/salman-7full.md` §7 y `salman-continuos.md`): ya se usaron para «menos excitables»; podrían dar el ruido real in vivo a partir del voltaje.
7. **Iniguez 2013** (calcio en PN de mosca, PDF en disco) y **Husch 2009** (calcio en LN de cucaracha): si se prueba un freno por calcio, de aquí salen las curvas, con su etiqueta.

---

## 6. Cómo seguir: «misión 3 bis» (correcciones tipo Van der Waals) o modelo desde cero

### 6.1 Cómo funciona de verdad esta neurona (lo que sé, y lo que creo)

Lo que dicen los datos, en orden de solidez:

1. **Es una neurona de insecto «monopolar»** 🟢 (anatomía general de insectos y árbol de la 7178, `lecturas/geometria-7178.md`): el soma cuelga aparte de una neurita fina y no recibe sinapsis; las entradas llegan al árbol, en todos los glomérulos. **El soma es casi un espectador:** en la red, la corriente nace en las ramas y va hacia la SIZ sin pasar por el soma (Gouwens y Wilson 2009 lo dicen para PN: «synaptic potentials traveling to the spike initiation zone bypass the soma»).
2. **El disparo nace en las neuritas primarias**, donde está Para (🟢 en otras LN), y llega al soma con 25–30 mV: la SIZ está cerca del soma en lo eléctrico, más que en una PN.
3. **Recibe muchísima entrada repartida** (≈ 3 400–4 300 sinapsis de ORN por Full, `para-mision-4.md` §1) e integra todo el lóbulo (Fig. 3D–G). Por eso, con olor, la entrada sináptica es mucho más eficaz que una corriente en el soma: con olor llega a ≈ 80 Hz de pico (S6E); con 100 pA en el soma, a 8 disparos en 3–6 s (3C). **Mi juicio:** la 3C prueba el camino «soma → SIZ», que en la vida de la célula casi no se usa; la red prueba el camino «árbol → SIZ», que es el importante.
4. **Tiene un umbral alto visto desde el soma y frena con el tiempo:** dispara desde mesetas de −24 mV, con intervalos que se alargan y un umbral que sube con cada disparo. La explicación más sencilla, coherente con todos los datos, es un sodio que se va cansando (inactivación lenta), quizá con ayuda de un potasio lento.
5. **Su respuesta al olor es transitoria y graduada:** un pico que sube con la concentración, y después una meseta de voltaje alta con pocos disparos. La forma en el tiempo es mitad sinapsis (entrada transitoria, inhibición lenta que crece) y mitad neurona.

### 6.2 Mecanismos que debería tener cualquier modelo de la Full (mi lista mínima)

1. **Separación espacial** con al menos 4 piezas: soma pasivo y poco conductor; neurita fina; SIZ con Para; árbol que recibe las sinapsis. Sin esto, la 3C y la red no pueden salir a la vez.
2. **Sodio con inactivación lenta** (Para de Wang como partida), con la posibilidad de un resto disponible a voltajes altos (I5).
3. **Un potasio A** con densidad del orden de lo medido en neuronas de mosca (I2): primer disparo retrasado y frecuencias bajas posibles.
4. **Un freno lento** (minutos a segundos) que se pueda quitar y poner: sodio que se agota frente a calcio + KCa o KCNQ (I3).
5. **Una membrana del laboratorio de Wilson** para la red, y Salman como condición de preparación aparte (G1).
6. **Entrada sináptica de conductancia** repartida por el árbol, con su ruido, y no solo corriente en el soma.

### 6.3 ¿Qué camino tiene más fundamento?

**«Van der Waals» sobre el modelo actual (misión 3 bis tal como está esbozada).** La analogía es buena en un punto: corregir un modelo con piezas que tengan sentido físico y que se puedan medir por separado (`archivo/MISION-3BIS-MODELO-NUEVO-esbozo.md`, reglas 1–4). Pero falla en otro: la ecuación de Van der Waals corrige un gas ideal que **es el límite correcto** de los gases reales. Aquí la base no es un límite correcto: su membrana es de otra preparación (G1) y su sodio está ajustado para compensarla (G2). Corregir encima arrastraría esos dos errores, y cada corrección compensaría un poco de ellos sin que se note.

**«Desde cero, matemáticamente distinto».** Si eso quiere decir un modelo sin canales (integrar y disparar, o de tasas), tiene sentido **para la red** (la misión 4 necesita sobre todo la tasa de la Full), pero pierde lo que Alberto pide: saber **por qué** la Full hace lo que hace. Y los datos que tenemos (curvas de canales, 3C, Salman) no se podrían usar para comprobarlo.

**Mi juicio: un tercer camino, que es casi «desde cero», pero con biofísica.** Un modelo **reconstruido desde la biología de §6.1–6.2, con pocos compartimentos** (4–6), en el que:
- cada pieza responde a un dato o a una ausencia declarada;
- el número de parámetros libres es menor que el de observables que se usan para ajustarlo, y se separan **antes** las de ajustar de las de comprobar (como dice el esbozo, regla 3). Por ejemplo, ajustar con la 3C cualitativa, la R de Wilson y S6E; comprobar con la 2D a tres concentraciones, el rebote de Nagel y Wilson 2016, la Fig. 3D–G y Salman con su conductancia de preparación;
- el árbol detallado de la 7178 queda como **comprobación** de que el modelo reducido no engaña (por ejemplo, la atenuación de la SIZ al soma), no como base que obligue a ajustar decenas de números sin datos.

Por qué tiene más fundamento: con un solo barrido de la 3C, 7 células de Salman en otra preparación y ninguna medida de canales en la Full, un árbol de miles de segmentos con densidades por zonas está **mal identificado**. Muchas combinaciones dan lo mismo, y la misión 3 lo demuestra: las rejillas han ido moviendo números para compensar. Un modelo pequeño con los mecanismos correctos se puede identificar con los datos que hay, y cada fallo se puede atribuir a una pieza.

Si Alberto prefiere la misión 3 bis tal como está, pondría dos condiciones: (1) **primero cambiar la base** (membrana de Wilson, sin la Rm de 1 kΩ·cm²), y solo después añadir correcciones; (2) la primera corrección que se pruebe, el **potasio A** con densidad de neurona de mosca, porque es la única pieza conocida que convierte un interruptor en una respuesta graduada.

---

## 7. Datos que Alberto podría pedir a los laboratorios (por orden de valor)

| # | Qué pedir | A quién (⚪, según quién publica cada cosa) | Qué decide |
|---|---|---|---|
| 1 | **Los registros en bruto de las Full de Barth-Maron 2023**: la 3C con la corriente inyectada, la corriente de mantenimiento (si la había), la resistencia del sello y de acceso, el reposo al abrir la célula; y **todos los escalones de corriente de las Full** (curva F–I completa, si la grabaron) | Laboratorio de Rachel Wilson (Harvard Medical School), autora Asa Barth-Maron | La R real de la Full de Wilson (G1), la causa del −45,3 (3.3), el umbral (G3) y la F–I que hoy solo tenemos de Salman |
| 2 | **Tasa espontánea de la Full en *cell-attached*** (sin abrir la célula), con la línea R78F09 o VT043679 | Wilson o Gaudry (Universidad de Maryland) | Si A1 («callada en reposo») es real (I6) |
| 3 | **Los trenes de disparos en bruto de la 2D y la S6E** (las tres concentraciones, célula a célula) | Wilson | La exigencia de gradación (I1) y la dispersión real entre células |
| 4 | **Pinza de voltaje en la Full**: corriente de sodio sensible a TTX; potasio A frente a sostenido (con 4-AP y TEA); un protocolo de inactivación lenta (prepulsos de 10–60 s) aunque sea con mala pinza de espacio | Gaudry (ya midió sodio sensible a TTX en LN que disparan, Schenk y Gaudry 2022); O'Dowd (UC Irvine; corrientes en neuronas del lóbulo antenal en cerebro entero, Iniguez 2013) | Las densidades y curvas que hoy son préstamos (I2, I5) |
| 5 | **¿Los disparos de la Full desaparecen con TTX?** (y si queda algo, ¿es calcio?) | Wilson, Gaudry o Dacks | Si el freno o parte del disparo es de calcio (I3) |
| 6 | **Detalles del protocolo de Salman**: si los −60 pA llegaban a la célula, puente y capacidad, tiempo de colagenasa, y si las células que no disparan tenían algo distinto | Laboratorio de Andrew Dacks (West Virginia University) | Cuánto de G1 es preparación |
| 7 | **Dónde está Para en la Full** (FlpTag de Para con la línea de la Full) | Gaudry | La posición de la SIZ |
| 8 | **Qué canales expresa la Full** (transcriptoma de célula única de LN del lóbulo antenal, si alguien lo tiene anotado: variantes de *para*, *tipE*/*teh1*, *Shal*, *Shaker*, *Shab*, *KCNQ*, *slo*, *SK*, *cac*, *Ca-α1T*, inexinas para uniones eléctricas) | Grupos de atlas de célula única del cerebro de la mosca; no conozco uno publicado que separe las LN (`lecturas/expresion-ln.md` §0) | Qué piezas tiene sentido poner (I2, I3, M3) |
| 9 | **Temperatura** de los registros de Barth-Maron | Wilson | M2 (detalle) |

**Consejo práctico** ⚪: el dato 1 es una pregunta de un correo a la autora y vale más que cualquier simulación de la misión 3. Si solo se puede pedir una cosa, es esa.

---

## 8. Veredicto

- **¿Es creíble la biología del final?** En el sodio, sí (partida razonable, bien etiquetada). En la membrana, no (G1). En los potasios, incompleta (I2). En la respuesta en red, no graduada (I1).
- **¿Se acepta la entrega?** Como registro honrado de lo que se probó, sí: lo que no sale está escrito como tal. Como neurona para la red real, **todavía no** (G2): primero la red con la membrana de Wilson.
- **¿Cómo seguir?** Reconstruir con pocos compartimentos y los mecanismos de §6.2, con la Full de Wilson como referencia y Salman como preparación aparte; pedir el dato 1 de §7 ya.

## Límites de esta revisión

- No he simulado ni leído los `.abf` de Salman; tomo las cifras de las tablas del equipo, que cito.
- No he visto la Fig. 6A de Wang 2013 (solo el texto); lo del «suelo» de la inactivación lenta es una pregunta que hay que comprobar, no un hecho.
- Las afirmaciones de «conocimiento general» (Connor y Stevens 1971, cocientes de Hodgkin y Huxley, τ de la inactivación lenta según el voltaje, suelo de las curvas lentas, Q10) van marcadas ⚪; no están en los artículos de la carpeta.
- Los laboratorios de §7 los propongo por quién publicó cada dato; no sé si conservan los registros.
