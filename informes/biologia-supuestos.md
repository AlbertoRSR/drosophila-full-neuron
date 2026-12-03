# Los supuestos más cargados del modelo, vistos por un experimentador (biólogo)

*22/11/2026. Encargo 2 del director. Marcas: 🟢 medido/escrito · 🟡 figura · ⚪ juicio mío o conocimiento general de fisiología. No toco números. Veredicto por supuesto: **SÓLIDO** (apostaría por él), **RAZONABLE** (probable, con un punto débil concreto) o **FRÁGIL** (puede estar mal y mueve resultados).*

## 0. Resumen

| Supuesto | Veredicto | Lo frágil, en una frase |
|---|---|---|
| Disparo nace fuera del soma | **SÓLIDO** | Nada: en insectos el soma no dispara. |
| …y nace en el neurito de 6–66 µm, como un solo sitio | **RAZONABLE / FRÁGIL** | Una LN no tiene axón; para inhibir todo el lóbulo el sodio tiene que estar también por el árbol (varios sitios de inicio). |
| Corrección −13 mV en Barth-Maron | **SÓLIDO** | Medida con el método de Neher para esa pipeta. |
| Corrección −13,8 mV en Seki | **RAZONABLE** | Supone que Seki no corrigió nada (ni el programa del amplificador); lo que pesa de verdad no es el 0,8 sino la DEFINICIÓN del umbral de Seki. |
| Fuga del sello hacia 0 mV que deja la célula en −45 | **Física SÓLIDA; tamaño RAZONABLE; causa FRÁGIL** | Que el electrodo despolarice es real y el laboratorio lo compensa a diario (10–30 pA); que TODO el −45 sea sello y no daño de membrana o estado de la célula no se sabe, y no es lo mismo para la biología (daño = entra sodio). |
| NP2426_class1 ≈ Full | **FRÁGIL para números; RAZONABLE para la forma** | A la misma tensión corregida, la clase de Seki dispara de forma tónica y la Full casi no; los disparos miden el doble; la morfología de Seki no casa. |
| (añadido) Voltajes de la 3C sin error del amplificador | **FRÁGIL, sin evaluar** | Axopatch 200B en fijación de corriente, sin dato de acceso ni de «bridge»: parte del salto y de la meseta pueden ser I·R de la pipeta; las alturas de disparo pueden estar recortadas. |

---

## 1. «NP2426_class1 ≈ Full» — FRÁGIL para transferir números (umbral, A), RAZONABLE para la forma

**A favor (🟢 salvo marca):** grupo lateral de NP2426 (GAL4-LN2, LN de GABA); ≈ 97 % de glomérulos; umbral alto, pocos disparos, transitoria; Rin 0,74 GΩ, del orden de la Full (≈ 0,6 GΩ). Seki clasificó por patrón de disparo y la Full tiene ese patrón.

**En contra, con ojo de experimentador:**
1. **La clase la define el patrón, y el patrón es justo lo que queremos predecir.** Si Seki agrupó «las que se callan pronto», la clase es una caja de células distintas con un comportamiento parecido (n = 6; 4 en la Tabla). Usarla para fijar el umbral y A es circular a medias: se mete el patrón por la puerta de la clase. ⚪
2. **La prueba que más pesa: a la misma tensión, se comportan distinto.** La meseta de la Full (−23,6 corregido) es ≈ −9,8 en la escala sin corregir de Seki: más arriba que el −15 de su Fig. 2D4, donde NP2426_class1 da ≈ 32 Hz al principio y ≈ 7,5 a los 2 s 🟡, y por encima de «could be forced to fire throughout the current pulse at 10 mV above threshold» 🟢. La Full da 8 disparos en 6 s (≈ 1,3 Hz). Explicaciones posibles, ninguna probada: (a) no es la misma clase; (b) la Full de la 3C llevaba tiempo sostenida en −45 (sodio lento inactivado, PLAN H8); (c) in vivo con red frente a cerebro aislado; (d) temperatura distinta (ninguno la declara); (e) error de voltaje del amplificador en uno de los dos (§5). Con (b)–(e) abiertos, el umbral de Seki no es trasladable con ±1 mV de precisión.
3. **Altura del disparo en el soma: 54,3 ± 4,1 mV (Seki 🟢) frente a 27,5–30,7 (3C 🟡).** Un factor 2 es mucho para la misma célula; o la geometría del registro es distinta (otra célula, otra SIZ), o el amplificador/pluma recorta (§5). Salman ve 50–65 mV en la Full 🟡. El dato que discrepa es el de la 3C, lo que apunta más al registro que a la célula.
4. **Morfología:** Seki describe ramas escasas en su grupo 1 y lo extiende a NP2426_class1; su «grupo 2» (ramas densas en casi todos los glomérulos, n = 3: 1 tónica, 2 sin disparo) se parece más en forma a Full/Patchy 🟢. Ojo: los rellenos con Lucifer amarillo en cerebro aislado infra-rellenan las ramas finas de células grandes (conocimiento general), así que «escasas» puede ser artefacto. No decide, pero impide decir «es la misma».
5. **Estado de la preparación:** Seki ajustó la célula a −50 sin corregir (≈ −64) con corriente; Barth-Maron no puso corriente y la célula estaba en −45. Mismo canal de sodio en dos estados de disponibilidad muy distintos.

**Qué haría:** usar Seki para la FORMA (umbral alto, ráfaga y silencio, dos escalas de adaptación) y para órdenes de magnitud; cualquier conclusión que dependa del umbral base de Seki en ±3 mV debe darse con la frase «suponiendo NP2426_class1 = Full». Datos que lo resolverían: registro de la Full (R78F09 o VT043679) en cerebro aislado con el protocolo de Seki, o NP2426 cruzada con un marcador de lLN2F. Los datos de Salman (OSF) son de la Full: el banco/director deciden si algo de ellos puede usarse sin romper el examen X2.

## 2. Corrección del potencial de unión: −13 (Barth-Maron) y −13,8 (Seki)

- **Barth-Maron −13: SÓLIDO 🟢.** Medido por Gouwens y Wilson 2009 con el método de Neher, misma pipeta de aspartato, mismo laboratorio. Henderson da 17–18 (investigador), pero las movilidades del aspartato están mal conocidas y manda la medida (conocimiento general: las internas de aspartato/gluconato potásico dan 10–16 mV).
- **Seki −13,8: RAZONABLE.** El +0,8 de la diferencia de baños es robusto. Los puntos débiles de experimentador:
  1. «No lo mencionan» no garantiza «no lo corrigieron». El EPC 10 con PatchMaster tiene un campo de corrección automática del potencial de unión; si alguien lo dejó puesto, la corrección estaría ya hecha y restaríamos dos veces ⚪. Es poco probable (lo normal es decirlo), pero es un riesgo de 13 mV, no de 0,8. No se puede comprobar sin preguntar a los autores.
  2. El potencial de unión es de los voltajes ABSOLUTOS; no afecta a ΔV ni a R. Sí afecta al umbral, que es donde el banco lo usa: el umbral base se mueve 1:1 (PLAN §10.25: la corrección pesa 5–8 mV en el margen).
  3. Mucho más que el 0,8 pesa la **definición** del umbral de Seki (media de todo el trazo de 3 s, n = 4, DE 7,9) y la identidad de la clase (§1). Recomiendo que los informes digan «el umbral depende sobre todo de la definición y de la clase», no del potencial de unión.

## 3. Fuga del sello hacia 0 mV que deja la célula de la 3C en −45,3

**La física es SÓLIDA.** En célula entera la resistencia del sello une el interior de la célula (a través de la pipeta) con el baño, que está a tierra: es una fuga lineal que invierte en 0 mV en la escala corregida. Gouwens y Wilson 2009 la modelan así 🟢 y el laboratorio de Wilson inyecta 10–30 pA negativos para compensarla de forma rutinaria (Nagel, Hong y Wilson 2015 ≈ 10 pA; Chou 2010; Schenk y Gaudry 2022) 🟢. Usar Esello = 0 con voltajes corregidos es correcto.

**El tamaño es RAZONABLE.** El sello antes de abrir la célula es 10,1 ± 1,6 GΩ (Gouwens 🟢); con eso solo se despolarizaría ≈ 3–4 mV. El modelo necesita ≈ 1,5 GΩ (Rs 1499 MΩ a 50 pA, PLAN §10.23), unas 6–7 veces peor. Pero tras romper la membrana el sello empeora a menudo, y ≈ 23–38 pA equivalentes están en el orden de lo que el laboratorio compensa (10–30 pA). Está en el borde alto de lo normal.

**La causa es FRÁGIL, y eso sí importa a la biología.** Tres cosas dan casi la misma curva corriente-voltaje y no son iguales para la célula:
1. **Sello de vidrio** (lo que supone el modelo): fuga lineal, no mete iones en la célula de forma especial.
2. **Membrana dañada alrededor de la pipeta**: también invierte cerca de 0 mV, pero es una vía catiónica inespecífica **por donde entra sodio (y calcio) sin parar**. Consecuencias: sodio interno más alto → bomba activa desde antes del escalón, ENa algo menor, y a la larga más inactivación. Es frecuente en células pequeñas in vivo y con el tiempo (conocimiento general).
3. **La célula está de verdad despolarizada** en ese momento (estado de la red, antenas secas…): entonces −45 no es artefacto y su R no debería partirse en sello + célula.
- Lo que tienen en común, y es la consecuencia biológica principal: la célula de la 3C pasó MINUTOS en −45. Con cualquier curva de inactivación lenta medida (Wang V½ −44,5; DUM −70) el sodio lento está en buena parte inactivado antes del escalón. Eso no es un detalle de montaje: cambia qué célula se está modelando.
- Qué lo distinguiría (sin datos hoy): el reposo de la misma Full al abrirla y su deriva con el tiempo; la Fig. 3B/S2A (−60/−62) son otra situación. Salman excluye células a > −40 sin corregir: también ellos veían despolarizaciones por el registro 🟢.

## 4. El disparo nace en el neurito y no en el soma

- **«No en el soma»: SÓLIDO.** En insectos los somas son monopolares y casi no tienen sodio de disparo; Para está lejos del soma (Ravenscroft 2020 🟢, adultos); en LN que disparan está «mostly in the primary neurites» (Schenk y Gaudry 2022 🟢). Es fisiología de insecto de manual.
- **«En el tramo de 6–66 µm, como un único sitio»: RAZONABLE pero FRÁGIL**, por tres razones de biólogo:
  1. La regla de Ravenscroft es «distal al punto donde entran las dendritas en el axón». Una LN no tiene axón: entradas y salidas están mezcladas en el mismo árbol (`geometria-7178.md` §3, distribuciones idénticas). El neurito de 6–66 µm está del lado del SOMA, no «distal a las dendritas». Puede ser el sitio, pero la regla no lo señala.
  2. **Función:** una LN de GABA que inhibe todo el lóbulo tiene que hacer llegar su disparo a ≈ 28 mm de ramas finas (radio 0,2–0,3 µm). Sin sodio en el árbol, el disparo se apagaría pasivamente mucho antes del extremo (λ de una rama de 0,5 µm de diámetro es del orden de 0,2–0,3 mm, conocimiento general de cable). Lo más probable es **sodio repartido por las ramas principales**, con sitios de inicio múltiples y puntos donde el disparo puede fallar. Eso encaja con las espiguillas de Seki (disparos que no invaden del todo) y con que in vivo los sucesos sinápticos del árbol puedan disparar sin subir el soma (D12).
  3. Que el disparo en el soma mida ≈ 28 mV en la 3C no prueba distancia: puede ser recorte del amplificador o del dibujo (§5), y Seki/Salman ven ≈ 55 mV.
- **Consecuencia para el modelo (ya vista por el técnico):** con la zona en el neurito, para señales lentas zona y soma van pegados (acoplamiento 0,998). Por eso H1 no cambia nada en lo lento. Si la biología es «sodio también en el árbol», la zona relevante para los disparos tardíos in vivo estaría donde entra la sinapsis (≥ 68 µm), no en el neurito. Es una hipótesis distinta de H1; la apunto, no la propongo para ya.
- Dato que lo resolvería: Para marcado (FlpTag) en R78F09 y medir dónde se concentra; o registro del soma con TTX local (no existe).

## 5. (Añadido) El registro mismo: amplificador, acceso y dibujo — FRÁGIL y sin evaluar

- Barth-Maron usan un **Axopatch 200B en fijación de corriente** 🟢. Los amplificadores de patch-clamp en ese modo distorsionan señales rápidas (Magistretti y otros 1996, Trends Neurosci 19:530 🟢, resumen): los disparos pueden salir más bajos y lentos; lo lento casi no se afecta.
- **Acceso (resistencia en serie) y compensación «bridge»: no constan** (búsqueda en `METODOS_FIG3C.md`). Si no se compensó, la caída I·Ra se suma al voltaje mientras dura la corriente: con Ra 20–100 MΩ (habitual en somas pequeños in vivo, ⚪) y 50 pA son **1–5 mV** que aparecen de golpe al empezar el escalón, desaparecen de golpe al quitarlo y **suben la meseta sin ser voltaje de la membrana**. Afectaría a D3 (meseta), al salto «de golpe» de D4 y a ΔV → R.
  - Prueba posible con lo que ya hay: ¿el salto inicial instantáneo y el salto final instantáneo son del mismo tamaño? Un componente instantáneo simétrico es firma de I·Ra. La pluma (±28,7 ms) limita, pero se puede acotar.
- **Altura de los disparos** (D14): pico del dibujo, posible submuestreo (lo avisa el lector). Con Axopatch en I-clamp, más el dibujo, la altura no sirve para deducir distancias.

## 6. Otros supuestos que noto al pasar (sin juicio completo)

- **τ 66 ms prestada de MBON-α3**: otra célula; frágil pero la R manda en lo lento.
- **Escalón de 50 pA sin escala en la figura** y **3 s (pie) frente a 6 s (barra)**: ya avisados por el equipo.
- **Temperatura no declarada** en Seki ni Barth-Maron: la inactivación lenta del sodio y la bomba son muy sensibles a la temperatura (Q10 2–3, conocimiento general). Dos laboratorios a 20 y 25 °C pueden diferir en velocidades un 30–70 %.
- **n = 1 en la 3C**: todas las dianas COMP de la Full son de una sola célula, que además estaba en un estado particular (§3). Que una sola célula sea atípica es lo normal en el laboratorio; conviene que el informe final lo diga.

## 7. Orden de fragilidad (mi opinión para el director)

1. NP2426_class1 = Full para el UMBRAL (y A): lo más frágil y lo que más mueve.
2. Error de voltaje del registro de la 3C (acceso/bridge): sin evaluar; puede mover la meseta varios mV.
3. Causa de la fuga (sello frente a daño): mueve la biología del sodio, no la R.
4. Zona de disparo única en el neurito: no cambia lo lento; cambia los tardíos in vivo.
5. Potencial de unión: lo más sólido de la lista.
