# Revisión externa 04 · Juez biólogo (neurofisiología de insectos)

*26/11/2026. Solo lectura del trabajo del Equipo Full. Sin simular. Marcas como las del equipo: 🟢 escrito o medido en el artículo · 🟡 leído de una figura · ⚪ juicio mío.*

**Siglas que salen aquí:**
- **Full** = lLN2F_b (neurona local que cubre casi todo el lóbulo antenal; interneurona de GABA, un neurotransmisor inhibidor).
- **LN** = neurona local. **PN** = neurona de proyección. **ORN** = neurona receptora del olor.
- **Rin** = resistencia de entrada de la célula. **Rm** = resistencia de la membrana por unidad de superficie.
- **SIZ** = zona donde nace el disparo (*spike initiation zone*). **Para** = el canal de sodio de la mosca.
- **3C** = Fig. 3C de Barth-Maron 2023, la traza que el equipo intentó copiar.

---

## 1. Resumen en 10 líneas, sin tecnicismos

1. El equipo ha trabajado con mucho rigor y mucha honestidad: ha leído bien las figuras y los métodos, ha marcado lo que es dato y lo que es suposición, y no ha escondido los fallos.
2. El problema no está en la lectura de los datos. Está en el encargo y en los cimientos.
3. Les pidieron copiar «idéntica» una sola traza de ejemplo: una sola célula y una sola prueba, con la corriente sin rotular y una duración que se contradice (el pie dice 3 s y la barra 6 s).
4. Que los 8 disparos de esa traza caigan en momentos concretos es en parte azar. Si se repitiera el experimento en la misma célula, saldrían en otros momentos.
5. Varios cimientos se heredaron como fijos y no cuadran con la anatomía: la resistencia de 630 MΩ, el «sello que deja la célula en −46 mV» y una constante de tiempo copiada de otra neurona.
6. El conjunto de datos más rico de la Full, 7 células de Salman 2026 con sus registros en bruto, se guardó como «examen sellado» y nunca se usó para construir. Los archivos de registro ni se abrieron.
7. El modelo que entregan como «mejor», la fase 1, dispara 39 veces nada más empezar donde la real dispara 8. Biológicamente es peor que el motor 3, aunque gane por la puntuación.
8. El motor 3 pone la zona de disparo a 200 µm sin dato anatómico, y eso hace que el disparo llegue al soma con 1 mV. La real lo muestra con unos 29 mV. Esa hipótesis queda refutada por un dato que ya tenían.
9. No merece la pena repetir lo mismo con más reglas. Lo que conviene es cambiar el objetivo («reproducir lo que es estable entre células, dentro de su variabilidad»), usar los datos de varias células y pedir los registros en bruto al laboratorio.
10. Al equipo le sobra burocracia estadística y le falta alguien que diga pronto «este cimiento no es biológico».

---

## 2. Qué veo bien

1. **La lectura de la 3C es ejemplar.** Usaron dos métodos independientes, el vector del PDF y el JPEG (`figuras/bm3C.md:5-17`), midieron el grosor de la pluma (57 ms) y declararon lo que no se puede medir, como la anchura del disparo. Descubrieron que el 8.º evento es un disparo y no un artefacto (`figuras/bm3C.md` §3, con el control de los trazos de la Patchy del mismo panel). Es trabajo de buen electrofisiólogo.
2. **Los métodos de Barth-Maron están bien leídos** (`lecturas/registros-full.md:9`): in vivo, sin bloqueantes, pipeta de 6–10 MΩ, potencial de unión de −13 mV. Coincide con el texto original (`~/proyectos/mosca-lecturas/texto/Barth-Maron_2023.txt:1655-1665`).
3. **Vieron el conflicto de la duración del escalón** (pie «3-s pulses» 🟢 frente a barra ≈ 6 s 🟡; `Barth-Maron_2023.txt:459`; `informes/revision-01-partida.md:25`) y lo arrastraron como aviso en todos los informes. Bien.
4. **El biólogo del equipo hizo una crítica de supuestos de primera** (`informes/biologia-supuestos.md`):
   - «NP2426_class1 ≈ Full» es frágil: la clase de Seki se define por el propio patrón de disparo, así que el razonamiento es circular; además, el disparo de Seki mide el doble.
   - La causa del −46 mV es frágil: puede ser el sello, membrana dañada o el estado de la red.
   - Para tiene que estar repartido por el árbol, porque una sola SIZ no puede inhibir 28 mm de ramas.

   Todo esto es correcto desde la fisiología.
5. **La literatura de canales está bien rastreada:**
   - Ravenscroft 2020 (J Neurosci 40:7999; sodio en un segmento distal del axón);
   - Schenk y Gaudry 2022 (Para en las neuritas primarias de LN que disparan);
   - Gouwens y Wilson 2009;
   - Wang 2013, O'Dowd, Ping 2011 (Shal), Olson 2008 y Lin 2009 (variantes de Para);
   - Nagel y Wilson 2016, Chou 2010.

   Además, el equipo reconoció que **no existe** ningún atlas de transcriptoma (qué genes de canales expresa cada tipo de célula) con las LN anotadas (`lecturas/subunidades-sodio-potasio.md:8`).
6. **La conclusión mecanística del ingeniero es biológicamente sensata.** El motor 3 se queda en un solo disparo por **bloqueo por despolarización**: el sodio queda inactivado (h ≈ 0,06 a −23 mV) y falta un potasio que no se inactive (`informes/ingenieria-junta-final.md`, tabla §1). Encaja con lo que se ve en la Full real con olor: una ráfaga y luego silencio con el voltaje alto (Fig. 3B; `lecturas/registros-full.md:30`). Es decir, la Full real vive cerca del filo del bloqueo.
7. **Honestidad.** La entrega dice en primer plano que la fase 1 no es buena (`informes/ENTREGA-FULL.md:7-14`) y que los 200 µm son «lo más parecido a un parche» (`ENTREGA-FULL.md:95`).

---

## 3. Qué veo mal o dudoso (con prueba y gravedad)

### 3.1 · GRAVE · El objetivo pedido no es lo que mide la literatura
- La traza de la Full en la 3C es **un ejemplo de comparación** dentro de una figura sobre las Patchy: «Example Patchy cell response… An example response from a Full cell is shown for comparison» (`Barth-Maron_2023.txt:459`).
  - Es una sola célula y un solo barrido, con la corriente sin rotular: las Patchy recibieron 50, 75, 100 y 125 pA, y la de la Full no se dice.
  - Los autores no la cuantifican ni sacan conclusiones de los tiempos de los disparos.
- La MISION pide que la neurona sea «**idéntica** a una real» (`MISION.md:7`), y las dianas D7–D9 son los tiempos de cada disparo (`informes/PLAN.md:33-36`).
- En una neurona in vivo con ruido de sd 1,7 mV y una meseta pegada al umbral, los disparos después del primero son en buena parte **aleatorios**. Otro barrido de la misma célula daría otros tiempos y probablemente otro número.
- Con un recuento de 8, el intervalo de confianza del 95 % que da la estadística de Poisson (la de los recuentos de sucesos al azar) ya va de ≈ 3,5 a ≈ 16 ⚪.
- Lo que sí es robusto en la literatura de la Full:
  - dispara poco y de forma irregular ante una despolarización mantenida;
  - responde de forma muy transitoria al olor (Fig. S6E–F, 6 células);
  - se calla con el voltaje alto;
  - está callada en reposo (S2A, Salman).
- **Exigir una réplica exacta es pedir que se ajuste al ruido.**

### 3.2 · GRAVE · Los cimientos heredados se contradicen entre sí y con la anatomía, y el equipo no los derribó
1. **R = 630 MΩ, C = 595 pF y τ = 66 ms no caben juntos en un árbol real.**
   - Lo calculó el propio ingeniero: una célula de 595 pF con τ 66 ms tendría 111 MΩ; con el árbol de FlyWire saldrían 177 MΩ. Para llegar a 605 MΩ hace falta **Rm ≈ 376 kΩ·cm²** (`informes/ingenieria-motor3.md:71-74`; aviso ya en `informes/PLAN.md:607`).
   - Las PN de mosca medidas tienen Rm de **8–26 kΩ·cm²** (Gouwens y Wilson 2009, Tabla 1 🟢; `lecturas/zona-disparo.md`, §3).
   - La Full necesitaría una membrana entre 15 y 45 veces más «estanca» que una PN. No es imposible, pero es un dato extraordinario que se ha dado por bueno.
2. **τ 66 ms viene de MBON-α3**, una neurona de salida del cuerpo fungiforme, otra región y otra célula (`informes/PLAN.md:307`). No hay razón biológica para trasplantarla.
3. **La R de 630 MΩ depende de suponer 50 pA** (`informes/PLAN.md:101`). Con otra corriente la R cambia en proporción, y con ella la explicación del −46 mV por la fuga del sello:
   - con Rin de ~100 MΩ, un sello normal de 10 GΩ (Gouwens 🟢) movería la célula menos de 1 mV;
   - el sello y la R son, pues, una misma hipótesis acoplada.
4. **La célula de la 3C habría sido descartada por otro laboratorio.** Con el criterio de Salman («> ~−40 mV sin corregir»), la Full de la 3C, a −33 mV sin corregir, se habría excluido por despolarizada (`~/proyectos/mosca-lecturas/full_membrana/METODOS_FIG3C.md:134`).
   - El biólogo del equipo avisó de que el estado de esa célula cambia la biología: si pasó minutos a −46 mV, el sodio lento estaba inactivado (`biologia-supuestos.md` §3).
   - Aun así, toda la neurona se construyó para copiar esa célula, quizá atípica.

Matiz justo: el equipo dio buenas razones para preferir la R de Barth-Maron a la de Salman. En Salman, la Patchy también sale de 3 a 10 veces más baja, y tres laboratorios dan 0,45–4 GΩ en LN (`METODOS_FIG3C.md:154-156`). No digo que 630 MΩ esté mal. Digo que es una **disyuntiva abierta**, y que se debió llevar como **dos familias de modelos**:
- **familia A:** 50 pA + 630 MΩ + sello;
- **familia B:** R más baja, más corriente y un −46 mV propio de la célula o de la red.

En vez de eso se tomó como «decisión en vigor» (`MISION.md:28-31`), aunque la propia MISION permitía al director cambiarla con datos (`MISION.md:27`).

### 3.3 · GRAVE · Los datos de 7 Full de Salman quedaron sellados y sin abrir
- Es el **único conjunto de varias Full, con corrientes conocidas** (de −100 a +350 pA) y datos en bruto públicos en OSF (Open Science Framework, el repositorio donde los autores colgaron sus datos), con 17 células declaradas en el artículo. El equipo lo convirtió en el examen X2, «cualitativo» y «sin potencia» (`informes/PLAN.md:52`; `DIARIO.md` 26/11 20:10: «X2 no tiene potencia»).
- Los archivos `.abf` del registro (`ILN2F.rar`, 122 MB) **no se abrieron «por no tener descompresor de .rar»** (`METODOS_FIG3C.md:188`). Es un obstáculo técnico menor, frente a días de simulación.
- Con ellos se habrían medido, en la Full de verdad:
  - la τ de la membrana (y no la prestada de MBON);
  - el umbral y la altura del disparo (Salman ve 50–65 mV 🟡; `lecturas/zona-disparo.md:14`);
  - la relación entre corriente y frecuencia, y la adaptación.
- La resistencia puede estar sesgada por el método; el resto de la forma, no tanto.
- Hacer de ese conjunto un examen ciego tiene sentido estadístico, pero biológicamente se sacrificó la mejor fuente de calibración.

### 3.4 · GRAVE · La zona de disparo a 200 µm queda refutada por un dato que tenían
- El motor 3 coloca la SIZ a 200 µm, elegida por cálculo para que la meseta pudiera disparar (`informes/PLAN.md:867`, 871).
- Con ella, el disparo llega al soma con **≈ 1 mV** (`ENTREGA-FULL.md:52`).
- La 3C muestra en el soma **27,5–30,7 mV** en los 8 disparos (`figuras/bm3C.md:30`). Seki da 54 mV y Salman, 50–65 mV.
- A 200 µm el radio del camino principal es de 0,2 µm (`ingenieria-motor3.md:60`), es decir, ramas finas. No corresponde a las «neuritas primarias», que es donde Schenk y Gaudry 2022 ven Para en LN que disparan.
- La D14 (altura del disparo en el soma) estaba declarada como diana de comprobación (`PLAN.md:42`). Un fallo de 30 a 1 en una comprobación es una **refutación**, no «otro fallo que hay que contar».

### 3.5 · MEDIA · El candidato recomendado es biológicamente el peor
- La fase 1 dispara a los 2 ms, 39 veces, sin pausa, y con 18–47 Hz en reposo dentro de la red (`ENTREGA-FULL.md:37`, 61). La Full real está callada en reposo (S2A 🟢; Salman, «relatively little spontaneous activity» 🟢).
- Gana por una puntuación con un suelo de −4,1 por prueba, que hace que **39 disparos cuesten lo mismo que 1** (`ENTREGA-FULL.md:14`), y por la penalización de complejidad.
- Un fisiólogo no aceptaría esa regla para decidir. Cuando la regla y la biología chocan tanto, la regla está mal diseñada.

### 3.6 · MEDIA · La prueba en red no informa, porque la red ya está mal
- El propio equipo anotó que la red actual hace disparar a las Full a 26–46 Hz en reposo con la neurona original (L-24, `LECCIONES.md`).
- Probar un candidato en una red que de partida no cumple lo que se exige (reposo ≈ 0 Hz) no dice nada de la neurona. Que el motor 3 «se bloquee» con la entrada de la red puede ser un **acierto**: es lo que hace la Full real con un olor fuerte. El fallo podría estar en que la red le mete demasiada excitación.

### 3.7 · MEDIA · Ocho «Full» en la red cuando Barth-Maron define cuatro
- Barth-Maron: «there are only two Full cells per hemisphere» (`Barth-Maron_2023.txt:746`), y la Full es solo **LN2F_b** (`:131`).
- La prueba X4 pone el candidato en «las 8 Full (lLN2F_a y lLN2F_b)», todas con el árbol de la 7178 (`banco/examen/reglas/20261126-195433-banco-X4-examen-candidatos.md:9-10`).
- lLN2F_a es otro tipo, sin registro propio. Darle la fisiología de la Full es un supuesto ⚪ que debería declararse.

### 3.8 · MEDIA · Se modela aislada una célula registrada in vivo
- La 3C se registró sin bloqueantes, con las antenas intactas.
- La Full recibe la mayoría de sus entradas de ORN y PN (`Barth-Maron_2023.txt:142-145`), y en FlyWire tiene 19 228 sinapsis de entrada (`lecturas/h10-red-espontanea.md`).
- La meseta ruidosa, los disparos tardíos sin subida previa del soma (D12) e incluso el −46 mV pueden ser, en parte, actividad sináptica espontánea y no propiedades de la membrana.
- El equipo lo exploró (H10, ruido «R») con criterio y lo descartó por la cantidad de conductancia necesaria. Pero ese cálculo depende de la R de 630 MΩ (§3.2). Si la R fuera menor, la cuenta cambia.

### 3.9 · LEVE · Se usó Seki para calibrar a pesar de las diferencias de preparación
- Seki 2010 registró en **cerebro aislado**, con otra solución (5 mM de K⁺, con sacarosa), corrientes de 3–20 pA y la célula sostenida a −50 mV sin corregir (`~/proyectos/mosca-lecturas/texto/Seki_2010.txt:120-160`).
- La línea NP2426 marca 37 LN de varios tipos.
- El equipo lo sabía (L-19) y aun así calibró con ella A, g_r y el umbral. Lo correcto habría sido usarla solo para la forma, que es lo que recomendó su biólogo.

### 3.10 · LEVE · Exceso de maquinaria estadística para un dato de una sola célula
- Hay 16 dianas, una puntuación tipo log-verosimilitud con penalizaciones «+ ln 2, + ln 33», adendas 1–11, exámenes sellados y unas 410 simulaciones (`ENTREGA-FULL.md:118-125`), todo sobre **una traza de una célula**.
- El rigor formal es admirable, pero da una falsa sensación de precisión: el número de datos independientes de verdad es pequeño, y el equipo admite que tiene unos 10 gastados y unas 6 comprobaciones reales (L-06).

---

## 4. ¿Merece la pena volver a mandar al equipo con reglas nuevas?

**Con el mismo objetivo («idéntica a la 3C»), no.** El techo no lo pone el equipo: con una sola traza, la corriente desconocida y canales sin medir en ninguna LN, hay muchas combinaciones de parámetros igual de válidas, y ninguna regla nueva lo arregla. Más rondas solo gastarían más grados de libertad mirando la misma figura.

**Sí merece la pena con otro objetivo y otros datos.** En este orden:

1. **Pedir y abrir datos antes de simular** (de 1 a 2 días, casi sin simulaciones):
   - Abrir los `.abf` de Salman. Basta con un descompresor de `.rar` y la librería `pyabf` en el ordenador de Alberto. Medir en cada célula: τ, umbral, altura del disparo, relación corriente–frecuencia y adaptación.
   - El correo a Wilson y Barth-Maron que el equipo ya redactó (`informes/entrega-5-datos-y-pdf.md`) es lo más rentable de todo el proyecto. Con varios barridos de la Full de la 3C, a varias corrientes, se resuelven de golpe la corriente, la duración y la R.
2. **Cambiar la definición de «funciona».** Que cumpla, **dentro de la variabilidad entre células**, rasgos robustos:
   - (a) callada en reposo;
   - (b) disparos escasos e irregulares con una despolarización mantenida, con el primero tras ≈ 0,1–0,3 s;
   - (c) altura del disparo en el soma de ≈ 25–60 mV;
   - (d) respuesta al olor muy transitoria, con silencio y el voltaje alto;
   - (e) la relación corriente–frecuencia de las células de Salman.

   Los tiempos de cada disparo de la 3C pasan a ser solo informativos.
3. **Construir una población de modelos**, al estilo de Prinz, Bucher y Marder 2004 (muchas combinaciones de canales que dan el mismo comportamiento), y no un único ganador. Se queda con todos los parámetros que cumplen (a)–(e), y al experimento sorpresa de Alberto se le responde con un **intervalo de predicción**, no con un número. Eso es lo honesto con estos datos y lo que haría un laboratorio.
4. **Llevar en paralelo las dos familias de §3.2** (R alta con sello, R baja con −46 mV propio), con la SIZ en las neuritas primarias o repartida por el árbol, no a 200 µm. Que decidan los datos de Salman y el correo.
5. **Arreglar antes la red,** o probar el candidato con una entrada de ORN controlada, no en una red que ya satura a las Full.

**Alternativa más barata, si no llegan datos nuevos:** usar en la red una Full **fenomenológica**, es decir, que imite el comportamiento sin modelar cada canal. Por ejemplo, una neurona de integración y disparo con adaptación y bloqueo por despolarización, ajustada a (a)–(e). Para la función de red que describe Barth-Maron (inhibición global de los terminales de los ORN e igualar la sensibilidad a todas las frecuencias), importa más la forma de su salida que sus canales. Lo que no hay que hacer es meter en la red la fase 1, que dispara en reposo.

---

## 5. Cómo mejoraría al equipo (concreto)

1. **Un «abogado de la biología» con derecho a veto sobre los cimientos.** Cada supuesto heredado (R, τ, sello, corriente, identidad Seki = Full) se revisa en la primera ronda con una prueba de plausibilidad: superficie del árbol × Rm de la literatura, ¿da la R? Si no da, se abre una segunda familia de modelos. Hoy, el aviso del ingeniero (`PLAN.md:607`) se quedó en un aviso.
2. **Regla de refutación dura:** si una comprobación falla por un factor mayor de 3 (altura del disparo de 1 mV frente a 29), la hipótesis que la provoca se retira, no se «declara».
3. **Datos de varias células antes que una traza.** Prohibido sellar como examen el único conjunto con n > 1. El examen ciego debe salir de una parte de esas células (por ejemplo, calibrar con 4 y examinar con 3), no de todo el conjunto.
4. **Una regla de puntuación sin suelo para los fallos gordos.** Si el número de disparos se equivoca por un factor 5, eso debe pesar. Y nada se entrega si falla un rasgo cualitativo básico (callada en reposo, sin disparo instantáneo).
5. **Menos gente y menos papeleo.** Con 4 roles basta: biólogo-investigador, modelador, banco y revisor. Las adendas, el «+ ln k» y los sellos se reservan para la decisión final, no para cada bifurcación.
6. **Los obstáculos técnicos se resuelven, no se rodean.** Un `.rar` sin abrir no puede bloquear el mejor dato durante días. Se instala la herramienta o se le pide a Alberto en una línea.
7. **Pedir datos pronto, no al final.** El correo al laboratorio (la corriente y la duración del escalón, el acceso, más células) debió salir el primer día, en paralelo con el trabajo.
8. **Separar la neurona de la red** en el criterio de éxito: primero la Full con entradas controladas; la prueba en la red, solo cuando la red de base cumpla su propia diana.

---

*Archivos citados del equipo (solo leídos): `MISION.md`, `LECCIONES.md`, `informes/ENTREGA-FULL.md`, `informes/PLAN.md`, `informes/biologia-supuestos.md`, `informes/biologia-junta-final.md`, `informes/ingenieria-motor3.md`, `informes/ingenieria-junta-final.md`, `figuras/bm3C.md`, `lecturas/registros-full.md`, `lecturas/zona-disparo.md`, `lecturas/h7-conductancias-ruido.md`, `lecturas/h10-red-espontanea.md`, `banco/examen/reglas/20261126-195433-banco-X4-examen-candidatos.md`. Fuentes originales: `~/proyectos/mosca-lecturas/texto/Barth-Maron_2023.txt`, `Seki_2010.txt`, `Gouwens_Wilson_2009.txt`; `~/proyectos/mosca-lecturas/full_membrana/METODOS_FIG3C.md`.*
