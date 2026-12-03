# Tercera revisión externa 06 · Juez generalista (visión de conjunto, estrategia y gestión)

*04/12/2026. Para Alberto. Solo he leído: no he simulado nada, no he tocado ningún archivo del equipo y no he hecho commits. Rutas relativas a `equipo/`. He leído `MISION.md` (misión 3), `DIRECTOR-SESION.md`, `roles/`, `informes/ESTADO-3.md`, `informes/DECISIONES-3.md`, las 11 revisiones internas `informes/m3-revision-*.md`, la entrega `entrega/full-v3/` (RESULTADO, tabla, texto del PDF, para-mision-4, portar-al-motor-real), el diario desde el 28/11, el registro de cambios (git), los dos esbozos de `archivo/` y mis dos informes anteriores. Lo que es opinión mía va marcado como «mi juicio».*

**Nombres que uso**
- **Full**: la neurona lLN2F_b (hay 4 en la red: 7178, 58146, 110077 y 115447).
- **3C**: la Fig. 3C de Barth-Maron 2023, el único registro real de una Full a la que se le inyecta un escalón de corriente (da 8 disparos repartidos). **3C fiel**: repetirla partiendo de −45,3 mV, que es como estaba la célula.
- **Salman**: registros en bruto de 7 Full de otro laboratorio (Salman 2026).
- **Copia**: la copia de la red en la que trabaja el equipo; la red real no se ha tocado.
- **v2 / v3**: la Full entregada en la misión 2 y en la misión 3.
- **R**: resistencia de entrada de la célula (cuánto sube el voltaje por cada unidad de corriente). **F–I**: cuántos disparos da la célula según la corriente que se le inyecta.
- **Semilla**: una repetición de la misma simulación con otro azar. **Corrida×semilla**: la unidad en que se cuenta el presupuesto.
- **z**: cuántos «errores del dato» separan el modelo de la realidad (hasta 2 cumple; más de 3 falla).
- **⚪**: número supuesto o ajustado por el equipo, no medido.
- **LN / PN / ORN**: neuronas locales / de proyección / receptoras de olor.

---

## 1. Resumen en 10 líneas

1. **La misión 3 ha sido, con diferencia, la mejor ejecutada de las tres.** Casi todo lo que critiqué en la revisión 2 (prisa, 89 decisiones, revisor que no abría los datos, avisos tardíos, entrega ilegible) está arreglado.
2. **El avance real frente a la v2 son dos cosas:** las 4 Full responden al olor en la red (antes una callaba en 18 de 20 repeticiones) y se ha tirado, con una prueba limpia, la pieza central de la v2 (el sodio «TEH1»), que no daba ni un disparo en la 3C fiel.
3. **Lo que no ha mejorado es lo importante:** la Full sigue siendo «ráfaga y silencio». No reproduce la 3C, dispara 77 veces donde las de Salman disparan 4,5, y su respuesta al olor es una ráfaga casi fija, no graduada. El equipo lo dice así, sin maquillarlo.
4. **Tres misiones sin la 3C no es un fallo de trabajo; es de planteamiento y de datos.** Se pide una sola neurona que cumpla a la vez la 3C (R de 174–434 MΩ) y Salman (R de 46 MΩ), y eso no cabe en una misma membrana. El revisor lo avisó antes de empezar la Fase 2B y salió tal cual.
5. **También es de modelo:** la familia «canales de ovocito de rana repartidos por un árbol real» lleva ya unas quince variantes y todas dan ráfaga y silencio. Eso ya no parece un número mal puesto: parece que falta una pieza de estructura.
6. **Y de método, en un punto:** la misión 3 era un menú cerrado de opciones (i–iv). El equipo lo recorrió con rigor, pero nadie tenía encargo de pararse a pensar otra arquitectura. La «Full física» se construyó en 2 horas y 40 minutos.
7. **Portar la v3 a la red real: sí, pero como opción con interruptor, no con prisa.** El «gancho» y las pruebas P0–P2 sirven para cualquier Full futura. Activarla por defecto es razonable (una Full callada es más real que una a 42 disparos/s), sabiendo que sube la actividad de fondo de las LN de 6,0 a 7,8 disparos/s.
8. **Sobre la analogía del gas:** tu sospecha es buena, pero al revés de como está en el esbozo. El modelo actual no es el «gas ideal»: ya es el modelo más complicado posible, con demasiados números sin medir. El «gas ideal» de una neurona es el integra-y-dispara que usa el resto de tu red.
9. **Mi recomendación: ni 3 bis sola ni «desde cero» sin red de seguridad, sino un torneo corto** entre tres familias (la v3 con correcciones, un modelo reducido de dos zonas, y una propuesta libre), con el examen escrito antes, datos de ajuste y de comprobación separados, tope de unas 400 corridas×semilla y regla de parada. Con cabezas nuevas para los modelos nuevos y el mismo andamiaje del equipo.
10. **No esperes a los laboratorios, pero escribe un correo hoy** con una sola pregunta que lo desatasca casi todo: qué corriente se inyectó en la 3C. Después del torneo, la red (misión 4) con la ganadora enchufada.

---

## 2. Qué ha conseguido de verdad la misión 3 frente a la 2

| | Misión 2 (v2) | Misión 3 (v3) | ¿Avance real? |
|---|---|---|---|
| Callada en reposo en la red | sí (20/20) | sí (20/20) | se mantiene |
| Las 4 Full responden al olor | no: la 115447 callaba en 18 de 20 | sí: 4 de 4 en 20 de 20 semillas nuevas | **sí, sólido** (`entrega/full-v3/RESULTADO.md`; recalculado por el revisor con programa propio, `informes/m3-revision-eleccion.md`) |
| Pico medio con olor (real 83,5) | «cumplía» por una media que mezclaba una muda y tres pasadas | 74,3, y las cuatro dan 72–76 | sí en la forma; pero ver abajo |
| Respuesta graduada (la que recibe menos responde menos) | no: interruptor entre células | «cumple por la regla» (0,96), pero es una **ráfaga fija de 7 disparos** en cada célula | **no** (`informes/m3-f2-sodio.md` l. 336; `informes/m3-revision-F2.md` §7.1 y §9.2) |
| 3C como se registró (desde −45,3 mV) | no se había probado | probada: la v2 da **0 disparos en 14 condiciones**; la v3 da 13–15 (real 8), bajos (12–16 mV frente a 29) y dispara antes del escalón en 20 de 20 | conocimiento sí; acierto no |
| Salman, disparos frente a corriente | sin probar bien | 77 frente a 4,5 (z ≈ 16) | **falla grande, ahora medida** |
| Respuesta mantenida al olor | no | no (0 Hz a 0,3 s) | igual |
| Piezas con base biológica | sodio «TEH1» (una quimera) | sodio de un solo origen, pero membrana y cantidades calibradas | a medias: «más calibración que biología» (`informes/m3-biologia-mecanismo.md`) |

**Mi juicio, en claro:**

- **Lo ganado es firme pero estrecho.** Dos cosas: (1) la v3 hace en la red lo mínimo que se le pide a una Full (callar, y responder las cuatro); (2) se sabe mucho mejor qué no funciona, con frases acotadas y reproducibles.
- **El hallazgo más valioso es una corrección a los jueces, yo incluido.** En la revisión 2 atribuí la Full muda a la red («es la que menos entrada recibe»). El equipo cambió solo la neurona, con la misma entrada, y la célula respondió (`entrega/full-v3/para-mision-4.md` §1). Así que no era solo de la red. Me corrijo.
- **El «cumple» del pico con olor hay que leerlo con cuidado.** 74 Hz sale de contar 7 disparos en 75 ms con una ventana de 150 ms. No es que la célula module su ritmo como la real. El equipo lo escribe («no se presenta como "responde como la real"»), y hace bien.
- **La v3 es mejor que la v2 dentro de la red, y no es mejor que la v2 como modelo de la célula aislada.** La v2 fallaba la 3C fiel por dar 0 disparos; la v3, por dar de más, bajos y antes de tiempo. Son dos fallos distintos del mismo tamaño.
- **La elección final decide poco.** Los dos finalistas son el mismo modelo con o sin un potasio (KCNQ). Los dos fallan la 3C y Salman, y los bloques tiran en sentidos opuestos: la 3C prefiere al final, Salman a la alternativa (`RESULTADO.md`, «Cómo se eligió»). Se gastaron 240 corridas×semilla (casi la mitad de la misión) en decidir con mucho rigor entre dos hermanos. Era lo que mandaba la misión; no es culpa del equipo.

---

## 3. ¿Trabajó bien el equipo?

**Sí. Es la primera vez que lo digo sin «pero» de fondo.**

### 3.1 Lo que señaló la revisión 2 y cómo está ahora

| Problema de la revisión 2 (mi informe, `revision-externa-2/06-…`) | Ahora | Dónde se ve |
|---|---|---|
| Entrega ilegible y sin recomendación (§3.1) | `RESULTADO.md` empieza por «Te recomendamos…», explica las siglas y trae el pico célula a célula | `entrega/full-v3/RESULTADO.md` |
| Cierre con prisa, sin criterio de fin (§3.2) | Lista de fin de 11 casillas, comprobada una a una por el revisor | `MISION.md` §6; `informes/m3-revision-entrega.md` §2 |
| 18 h esperando al PC y aviso tardío (§3.4) | Avisos en minutos (03/12 15:37, 17:32, 21:32) y, de noche, programado para las 08:00 | `DIARIO.md` l. 1018, 1034, 1051, 1054 |
| «Mejor» = más casillas (§3.5) | Regla z, tamaño del fallo, un programa que elige solo | `banco/m3/juicio.js`, `elegir.js` |
| Cierres de vías sin mínimo (§3.5) | Regla de cierre (3 valores, no en el borde, media del tope gastada) y el revisor la comprueba | `informes/m3-revision-F1.md` §2; `m3-revision-F2.md` §9.2 |
| 89 decisiones, una cada 6 minutos (§3.6) | **17 decisiones**, todas tomadas después de la revisión | `informes/DECISIONES-3.md` |
| Revisor corrector de frases (§3.7) | Recalcula con programas propios desde los archivos en bruto, revisa los planes **antes** de empezar y ha bloqueado tres (Fase 1, 2B y la elección) | `informes/m3-revision-fase0.md` §5.1; `m3-revision-plan-2B.md`; `m3-revision-F3F4.md` §3.2 |
| El acta de 96 000 caracteres (§3.8) | `ESTADO-3.md` de dos páginas que se sobrescribe | `informes/ESTADO-3.md` |
| Trabajos perdidos en la cola | 0 perdidos en 506 corridas×semilla, con dos caídas del PC por medio | `ESTADO-3.md`, «Avisos» y «Presupuesto» |
| No se podía rehacer la tabla | `regenerar.sh` la rehace idéntica, con 110 huellas; lo ejecutó el revisor | `informes/m3-revision-entrega.md` §1 |

### 3.2 Cifras de gestión

- **Presupuesto:** 506 corridas×semilla de 630 permitidas (Fase 1: 72 de 90; 2B: 194 de 300; Fase 3: 240 de 240). Contado por programa (`ESTADO-3.md`).
- **Tiempo:** unas 12–13 horas de trabajo efectivo. El 28/11 de 17:23 a 22:20 se hicieron las Fases 0, 1 y casi toda la 2B; el 03/12, de 15:37 a 23:14, el final de la 2B, la Fase 3, la entrega y el PDF. En medio, cuatro días de pausa ordenada por ti (M3-14).
- **Papel:** 284 cambios registrados (director 55, banco 50, técnico 49, ingeniero 45, revisor 23, matemático 22, biólogo 15, bibliotecario 11, lector 3, investigador 3). El director ya no domina, y el revisor ha pasado de 9 a 23.
- **Autonomía:** ninguna pregunta técnica a ti (`dudas/` sin archivos nuevos desde el 22/11). Los avisos fueron de servicio.
- **Honestidad:** muy alta. La entrega dice «el que menos falla», «ráfaga casi fija, no graduada», «más calibración que biología», lo que sale por construcción y que Salman prefería a la alternativa. El biólogo confiesa en su propio informe que su firma del mecanismo llegó tarde (`informes/m3-biologia-mecanismo.md`, primera línea).

### 3.3 Lo que veo mal o dudoso, por gravedad

**(a) El equipo ejecuta muy bien un menú, pero nadie lo discute — MEDIA-ALTA (es más de la misión que del equipo).**
- La Fase 2B venía escrita por el juez ingeniero de la revisión 2: membrana por zonas y cuatro opciones de sodio (i–iv) (`MISION.md` §3, Fase 2B). El equipo las recorrió en orden.
- La «Full física» se construyó entre las 19:35 y las 22:14 del 28/11: 2 h 40 min para membrana, sodio y prueba de meseta (M3-05 a M3-12). Cada opción se cerró en 20–25 minutos.
- Quedaron sin tocar piezas que los propios informes señalan como sospechosas: **dónde está el sodio** (el modelo lo reparte de 20 a 150 µm; el dato apunta más cerca del soma, y por eso los disparos llegan bajos), el potasio atado al sodio (× 2,5), el sodio persistente a cero «con dato en contra» (`informes/m3-biologia-mecanismo.md`, tabla).
- **Mi juicio:** no es desobediencia ni pereza: no estaba en el menú, y la misión dice «lo que no está aquí no está pedido». Pero es el límite del método: sirve para refutar, no para inventar.

**(b) Se arrastran hipótesis que la propia regla del equipo da por refutadas — MEDIA.**
- La membrana «A» (muy permeable cerca del soma) quedó refutada como explicación de la R baja el mismo día que se adoptó (M3-06: el disparo llegaba al soma con 3–4 mV frente a 23–31 en las células reales). Se salvó con una condición (M3-07) y llegó al final, donde la altura sigue fallando (12–16 mV frente a 29,1).
- La regla 4.4 lo permite si se declara «fallo de fondo», y se declara. Pero el resultado es una Full final con tres fallos de fondo reconocidos (R1, R6, R8). **Mi juicio:** honrado, pero conviene llamarlo por su nombre: la v3 es una pieza útil para la red, no un modelo de la célula.

**(c) La exigencia «graduada» estaba mal diseñada — MEDIA (de la misión).**
- A2-g pedía que la célula con menos entrada respondiera entre el 40 % y el 100 % de las otras. Una ráfaga idéntica en las cuatro da 96 % y «cumple». La regla premia justo lo contrario de lo que quería medir.
- El revisor lo cazó y obligó a escribirlo (`m3-revision-F2.md` §7.2.4). Bien por él; mal por la exigencia.

**(d) Flecos del final — BAJA.**
- A las 22:54 el director dio la misión por entregada sin haber releído tu orden del PDF; se dio cuenta dos minutos después (`DIARIO.md` l. 1077–1078). El PDF se redactó y se revisó en 18 minutos. El texto está bien y el revisor comprobó las 32 citas (`informes/m3-revision-informe-pdf.md`), pero es el único tramo con olor a prisa.
- `ESTADO-3.md` debía llevar el apartado «lo más importante que no sabemos» (`DIRECTOR-SESION.md`, «Quién eres»). La versión final no lo tiene. Quien sí se hizo esa pregunta, y bien, fue el revisor.
- Siguen siendo diez papeles. Lector e investigador suman 6 cambios entre los dos.
- Lo que un agente debe tener a mano sigue creciendo: `MISION.md` 40 000 caracteres, `LECCIONES.md` 47 000, `CATALOGO.md` 34 000, `DIARIO.md` 334 000.

---

## 4. Tres misiones sin la 3C: ¿datos, modelo, método o planteamiento?

**Mi juicio: las cuatro cosas, en este orden de peso: planteamiento, datos, modelo y, lo último, método.**

### 4.1 Planteamiento (lo que más pesa)

- **Se exige una sola neurona que cumpla dos datos que se contradicen.**
  - La célula de la 3C sube 21,7 mV con el escalón. Según la corriente que se usara, eso es una R de 434 MΩ (si fueron 50 pA, lo más probable), 217 (100 pA) o 174 (125 pA) (`informes/m3-prueba-decisiva.md`, anexo B).
  - Las 7 Full de Salman tienen una R de 46 MΩ de mediana.
  - El equipo calibró la membrana con Salman (R ≈ 80 MΩ). Con esa membrana, 100 pA suben el voltaje unos 8 mV, no 21,7. **La meseta de la 3C (R8) no podía salir, por aritmética, antes de simular nada.**
- El revisor lo escribió antes de empezar la Fase 2B: «la 2B entregará una Full que falla una de las dos» (`informes/m3-revision-plan-2B.md`, «Lo más importante que no sabemos»). Es lo que ha pasado.
- **La 3C es una sola célula, leída de una figura, con la corriente sin saber** y probablemente con el sello de la pipeta flojo (por eso estaba a −45,3 mV). Llevamos tres misiones usando ese único trazo como examen final.
- **Mi juicio:** mientras no se decida qué es la 3C (¿la Full de referencia, o una célula en otro estado?), ningún modelo «aprobará». Hay que cambiar el examen: la 3C debe aportar su **forma** (disparos sueltos y repartidos, que frenan) y no sus milivoltios exactos.

### 4.2 Datos

- De la Full real hay: un trazo con corriente (3C), 7 células en bruto de las que solo 2 disparan (Salman), la tasa con olor de 6 células (S6E) y el voltaje con olor de 13–17 (2D). Nada más.
- De sus canales no hay nada medido en ella. El sodio viene de un ovocito de rana; la inactivación rápida, de neuronas de embrión; el potasio KCNQ, de células de riñón (`entrega/full-v3/informe/informe.md` §6). **Ningún número se usa en las condiciones en que se midió.**
- **Pero hay un dato infrautilizado:** los registros en bruto de Salman. Hasta ahora se han usado como «cifras resumen» (R, tiempos, disparos). Son trazos completos, y un modelo sencillo se puede ajustar directamente a ellos.

### 4.3 Modelo

- Desde la misión 1 se han probado unas quince variantes de la misma familia: canales tipo Hodgkin-Huxley (la descripción clásica de los canales con sus compuertas) repartidos por el árbol real de la 7178. **Todas dan ráfaga y silencio o nada.** Cambia el número de disparos; la forma no.
- La célula real hace algo que esa familia no hace: dar disparos sueltos de 29 mV durante segundos, subida en una meseta de −23,6 mV. A ese voltaje, cualquier sodio normal del soma está agotado. **Mi juicio (hipótesis, para que la valoren los jueces especialistas):** los disparos nacen en una zona eléctricamente alejada del soma, que no se despolariza tanto como él. Encaja con otros dos indicios: las Full de Salman casi no disparan con corriente en el soma (4,5 disparos), pero con olor llegan a 83 Hz; y el propio equipo encontró que «la despolarización y el sodio están en sitios distintos» (`informes/m3-prueba-decisiva.md`).
- Si es así, lo que falta no es otra corrección de un canal: es **estructura** (dónde nace el disparo y cómo de aislado está del soma). Eso no estaba en el menú de la misión 3.

### 4.4 Método

- El método (predicción antes, quitar y poner, regla z, semillas emparejadas, frases negativas acotadas) es bueno y ya no es el problema.
- Su límite es el de 3.3 (a): refuta muy bien y no inventa. Y es caro en rigor donde no hace falta (240 corridas para un potasio).

---

## 5. ¿Se debe portar ya la v3 a la red real?

**Mi juicio: sí al mecanismo; con calma a encenderlo por defecto.**

- **A favor:**
  - La Full de hoy en la red real es una LN genérica que dispara sola a unos 42 disparos/s. La real calla. La v3 calla y responden las cuatro.
  - Las dos razones por las que dije «no» a la v2 ya no valen: había una célula muda y la batería de la red se había corrido con otro modelo. Ahora todo se corrió sobre el modelo entregado (`informes/m3-revision-entrega.md` §2).
  - El «gancho» (45 líneas que permiten enchufar una Full con árbol) y las pruebas P0–P2 **sirven igual para cualquier Full futura**. Es infraestructura, no una apuesta por la v3.
- **En contra, o a tener presente:**
  - Con la Full callada, las LN en reposo suben a 7,78 disparos/s (tope 7,4; hoy 6,0) (`entrega/full-v3/tabla.md`, A4 medida 5). No es un defecto de la v3: la red de hoy «acierta» esa medida gracias a una Full que hace algo irreal. Pero el número se moverá.
  - El simulador irá unas 1,9 veces más lento (`entrega/full-v3/portar-al-motor-real.md` §4).
  - Si el siguiente paso produce una Full mejor, activarla dos veces es trabajo doble.
- **Lo que haría:**
  1. Aprobar ya el gancho y las pruebas P0–P2 sobre una **copia** del motor real. P0 exige que, con el gancho apagado, todo salga idéntico bit a bit: riesgo nulo.
  2. Dejar la v3 como **opción con interruptor**, apagada por defecto, hasta que acabe el paso siguiente (sección 6).
  3. Si necesitas ya una red con una Full callada, enciéndela: es mejor que la de hoy. No es una decisión irreversible.

---

## 6. Cómo seguir

### 6.1 Sobre la analogía del gas ideal y el gas real

Tu intuición es buena, y creo que hay que darle la vuelta a cómo está aplicada en el esbozo.

- **Por qué funcionó Van der Waals:** (1) el gas ideal ya acertaba casi todo; (2) añadió solo dos números, cada uno con un significado (el tamaño de las moléculas y la atracción entre ellas); (3) había muchísimas medidas para fijarlos.
- **Por qué no se traslada tal cual al modelo actual:**
  1. La v3 no «acierta casi todo»: falla en la forma (ráfaga frente a disparos sueltos) y por mucho (z de 16 en Salman). Las correcciones de Van der Waals son retoques; aquí hace falta cambiar el comportamiento.
  2. **La v3 no es el gas ideal: es ya el modelo más complicado de la familia**, con un árbol real y unos ocho números ⚪ sin medir. Añadirle correcciones es añadir más números libres a un modelo que ya tiene más libertad que datos.
  3. Hay muy pocos datos para fijar cada número nuevo.
- **El «gas ideal» de una neurona es el integra-y-dispara:** la célula suma lo que le llega y dispara al pasar un umbral. Es lo que usan todas las demás neuronas de tu red. Sus «correcciones de Van der Waals» existen, son conocidas y cada una tiene uno o dos números con sentido: cansancio tras cada disparo (adaptación), umbral que sube cuando la célula lleva rato despolarizada (es la inactivación del sodio, vista desde fuera), y una segunda zona separada del soma. Son los modelos que el propio esbozo de la misión 4 propone para las LN que fallan (`archivo/MISION-4-RED-esbozo.md`, punto 7: AdEx, Izhikevich).
- **Mi juicio:** el espíritu de Van der Waals (pocas correcciones, cada una con significado y medible) se cumple mejor **empezando desde el modelo sencillo y subiendo**, que empezando desde el complicado y parcheando. Tus dos caminos se parecen más de lo que parece: el camino 2, hecho con modestia, es el camino 1 bien aplicado.

### 6.2 Los caminos, comparados

| Camino | Qué es | A favor | Riesgos | Coste | Cómo saber si funciona |
|---|---|---|---|---|---|
| **1 · Misión 3 bis** (correcciones sobre la v3) | Añadir piezas con sentido físico, una cada vez (`archivo/MISION-3BIS-MODELO-NUEVO-esbozo.md`) | Aprovecha todo lo hecho; reglas buenas (ajuste y comprobación separados, pocos números libres) | Es la cuarta vuelta a la misma familia; cada pieza añade números sin dato; el choque 3C/Salman sigue ahí; puede acabar otra vez en «el que menos falla» | Medio: 300–400 corridas×semilla | La F–I de Salman y la forma de la 3C mejoran **en datos no usados para ajustar** |
| **2 · Modelo desde cero** (libre, quizá otra matemática) | El equipo razona cómo funciona la neurona y propone otro modelo | Ataca la sospecha de fondo (falta estructura); puede salir más simple y más rápido en la red | Sin límites, se convierte en un ejercicio de inventar; con tan pocos datos, un modelo nuevo y flexible «acierta» por ajuste y no por verdad; el equipo actual está anclado en su historia | Incierto: de poco a mucho | Solo si el examen está escrito **antes** y hay datos de comprobación apartados |
| **3 · Ir ya a la red** (misión 4) con la v3 enchufada | Arreglar la entrada que recibe la Full | La respuesta mantenida y parte de lo graduado dependen de la red; es lo que recomendé en la revisión 2 | La v3 es un interruptor: afinar la red contra una Full que no gradúa es afinar contra una pieza equivocada (el mismo error, al revés) | Alto: es una misión entera | Medidas de reposo de la red y entrada sostenida a las Full |
| **4 · Esperar datos de los laboratorios** | Parar hasta que contesten | Un solo dato (la corriente de la 3C) aclararía mucho | Lento e incierto; coincido contigo | Nulo en cómputo, alto en calendario | — |
| **5 · Torneo corto de modelos** (lo que recomiendo) | Tres familias compiten con el mismo examen, escrito antes | Convierte tu duda en un experimento; no apuesta todo a una idea; el resultado sirve aunque gane la v3 | Hay que diseñar bien el examen; tentación de alargarlo | Medio: tope de ≈ 400 corridas×semilla, parecido a la misión 3 | Un programa compara a todos contra la v3 en los datos de comprobación |
| **6 · Otro equipo para el modelo nuevo** | Cabezas distintas | Evita el anclaje en 47 000 caracteres de lecciones de una sola familia | Perder el andamiaje (cola, huellas, regla z), que es el activo real de la misión 3 | Bajo si se reutiliza el andamiaje | — (es un «cómo», no un «qué»: lo incluyo dentro del 5) |

### 6.3 Mi recomendación

**Un torneo corto (camino 5), con cabezas nuevas para los modelos nuevos (camino 6), el gancho de la red real en paralelo (sección 5) y la misión de la red justo después.**

**Paso 0 · El examen, antes de nada (un día, sin simular).** Lo fija el matemático, lo ataca el revisor y lo firmas tú leyendo una página:
1. **Datos de ajuste y datos de comprobación, separados y escritos.** Por ejemplo: se ajusta con parte de los registros en bruto de Salman y con el pico de S6E; se comprueba con el resto de Salman, con la forma de la 3C y con la red. El reparto exacto es cosa del matemático; lo esencial es que se escriba antes.
2. **La 3C se juzga por su forma, no por sus milivoltios:** callada antes del escalón, pocos disparos (8), sueltos y repartidos, que frenan. La meseta y la altura (R8, R6) solo informan mientras no se sepa la corriente.
3. **«Graduada» se mide de verdad:** el mismo olor a tres intensidades, y la respuesta de cada Full debe crecer. Si la Fig. 2D de Barth-Maron trae varias concentraciones (su pie lo sugiere), se usa como dato; si no, basta con exigir que no sea una ráfaga fija. La v3 se mide primero, como listón.
4. **Tope de números libres** por modelo (por ejemplo, 8, los que tiene hoy la v3) y de presupuesto (≈ 400 corridas×semilla en total).
5. **Regla de parada:** si ninguna familia mejora a la v3 en los datos de comprobación con un intervalo que excluya el empate, se para, se dice, y la v3 se queda como pieza de la red.

**Paso 1 · Tres familias, cada una con su responsable.**
- **A · La v3 con correcciones** (tu misión 3 bis, con sus reglas). Como mucho tres correcciones, y la primera que yo probaría es de estructura, no de canal: acercar o aislar la zona donde nace el disparo.
- **B · Un modelo reducido de dos zonas:** un soma pasivo más una zona generadora con umbral que se cansa. Pocos números, ajustados directamente a los trazos en bruto de Salman. Es el «gas ideal más dos correcciones».
- **C · Una propuesta libre, razonada desde cero** (tu camino 2). Se admite si llega con su razonamiento escrito, sus números contados y dentro del tope. Si resulta mejor que A y B en comprobación, gana, sea cual sea su matemática.
- La v3 tal cual y la LN genérica de hoy entran como controles.

**Paso 2 · Un programa decide**, como en la Fase 3 de la misión 3, pero entre familias distintas de verdad y no entre dos hermanos. Entrega con PDF.

**Quién.** El mismo andamiaje (cola, huellas, regla z, `elegir.js`, revisor, banco), que es lo mejor que ha dejado la misión 3. Para B y C, agentes nuevos con un papel de «modelador teórico» que **no** lean la historia de las misiones 1–3, solo los datos y el examen. El biólogo y el ingeniero actuales pasan a ser quienes vetan y revisan, no quienes diseñan. De paso, reducir a seis o siete papeles: el límite semanal ya obligó a parar cuatro días (M3-14).

**En paralelo, y barato:**
- El gancho y las pruebas P0–P2 en una copia del motor real (sección 5).
- **Un correo a los autores de la 3C** (lo envías tú; el equipo no escribe fuera) con una pregunta principal: qué corriente se inyectó en ese registro y cuál era la resistencia de esa célula. Con la respuesta, la mitad del choque 3C/Salman se resuelve. No se espera a la respuesta para trabajar.

**Después: la red (misión 4)**, con la ganadora enchufada. Mantengo que la respuesta mantenida al olor es sobre todo de la red; lo que cambio respecto a la revisión 2 es el orden. Entonces la Full era aceptable y la red no. Hoy la Full sigue siendo un interruptor, y afinar la red contra un interruptor sería repetir el error por el otro lado. Además, un modelo reducido que funcione para la Full es la misma herramienta que la misión 4 quiere para otras LN.

**Por qué no la 3 bis sola:** sería la cuarta vuelta a una familia que ha dado quince veces la misma forma. Puede salir, pero no apostaría todo a eso.

**Por qué no el «desde cero» solo:** sin examen previo y sin datos apartados, un modelo nuevo siempre parecerá mejor el primer día. Con tan pocos datos, eso es ajuste, no descubrimiento.

### 6.4 Cómo sabrás si ha funcionado (sin leer nada técnico)

Tres preguntas, con sí o no, al final del torneo:
1. ¿Hay un modelo que dispare como las Full de Salman cuando se le inyecta corriente (hoy 77 frente a 4,5) en células que no se usaron para ajustarlo?
2. ¿Ese mismo modelo, en la red, calla en reposo, responden las cuatro y responde **más cuanto más olor**?
3. ¿Da disparos sueltos y repartidos en la prueba de la 3C, sin disparar antes del escalón?

Tres síes: hay Full nueva. Uno o dos: se elige por tamaño del fallo, como ahora. Ninguno: la v3 se queda y se pasa a la red sabiendo que el límite está en los datos.

---

## 7. Límites de este informe

- No he simulado ni recalculado las cifras de la entrega; me apoyo en los recálculos del revisor interno y en lo que hagan los demás jueces.
- Las horas de trabajo salen de las horas del diario y de git; son aproximadas.
- La hipótesis de 4.3 (el disparo nace lejos del soma) es de un generalista: la deben confirmar o tumbar el juez biólogo, el ingeniero y el teórico de sistemas dinámicos.
- No he leído los otros informes de esta tercera revisión (al escribir este, la carpeta solo tenía `LEEME.md`).
- No he comprobado que la Fig. 2D tenga varias concentraciones utilizables; lo sugiere el pie citado en `entrega/full-v3/informe/informe.md` (bibliografía, punto 1).
- El coste del torneo (≈ 400 corridas×semilla) es una estimación por comparación con la misión 3 (506).
