# Diario de avances

*Lo que va pasando, contado para cualquiera. El detalle técnico está en cada misión, sus informes y sus revisiones. Se actualiza al cerrar cada misión y cada revisión.*

---

## 21/11/2026 · Nace el Equipo Full

Alberto encarga a un equipo de agentes de IA que modele **una** neurona: la Full (lLN2F_b) del lóbulo antenal de la mosca. Es una neurona local inhibidora que llega a todos los glomérulos. En el modelo general de la red, todas las neuronas son iguales, y con esa membrana genérica la Full disparaba sola y desordenaba el olfato.

La regla del proyecto es que todo se compara con datos reales de *Drosophila*. Si no los hay, se usa un animal parecido y se justifica. Nada se ajusta «a ojo» sin decirlo.

## 21–26/11 · Misión 1: el árbol real

- Se monta la Full con su **árbol real de FlyWire**, reducido a 283 compartimentos, y canales de sodio y potasio.
- El examen es la **Fig. 3C de Barth-Maron et al. (2023)**: el único registro publicado de una Full con un escalón de corriente, en el que da 8 disparos repartidos.
- Tras seis rondas, **ningún modelo consigue ese tren de disparos.** Todos dan ráfaga y silencio, o nada.

## 26–28/11 · Misión 2: la Full se calla

- **Primer avance firme:** con una membrana propia (unas 6 veces menos excitable que la genérica), la Full **se calla en reposo dentro de la red**, como la real. Antes disparaba a unos 42 disparos/s.
- La respuesta al olor y la Fig. 3C siguen sin salir bien.

## 28/11 · Revisión externa 2

Un auditor y cinco jueces revisan la misión. Encuentran errores reales:
- un desempate que, comparado por parejas, no era tal;
- una media que escondía una célula muda en 18 de 20 repeticiones;
- una prueba repetida desde un voltaje distinto del real;
- una cola de simulaciones que perdía trabajos.

La misión 3 se escribe para corregirlo.

## 28/11–03/12 · Misión 3: la prueba decisiva

- **Prueba decisiva:** se repite la Fig. 3C partiendo del voltaje real de la célula (−45 mV). El canal de sodio elegido en la misión 2 **queda refutado**: desde ahí no da ni un disparo.
- Se construye una Full «física» con membrana por zonas y otro sodio. Con ella **responden al olor las 4 Full de la red**; antes una se quedaba muda.
- **Pero no reproduce la Fig. 3C, y responde como un interruptor:** casi siempre exactamente 7 disparos.
- El equipo entrega un informe en PDF con anexos. Desde entonces es una regla fija: toda misión acaba con un informe en PDF enviado a Alberto.

## 04/12 · Revisión externa 3: «el problema es de régimen»

Un auditor y seis jueces, entre ellos un **teórico de sistemas dinámicos** nuevo. Rehacen las cuentas, y salen idénticas. Lo que encuentran:
- En la prueba de la Fig. 3C, el modelo **no responde al escalón**: ya disparaba igual antes.
- El acierto en la red **depende de un solo número**: un poco más o menos de sodio cambia la respuesta de 2 a 40 disparos.
- **Dos jueces, por caminos distintos, encuentran la misma causa:** la membrana se calibró con registros de otro laboratorio, hechos en otra preparación. Con ella, la Fig. 3C no podía salir.
- Sobre la idea de Alberto de un «modelo nuevo» (la analogía del gas ideal y el gas real), los jueces coinciden en algo: no tiene sentido seguir poniendo parches sobre el modelo actual.

## 04/12 · Misión 3 bis: torneo de modelos, empezando de cero

- **El equipo se «reprograma»:** agentes nuevos que no leen nada de las misiones anteriores. Solo valen los artículos originales y los registros en bruto, comprobados de nuevo.
- **Tres familias compiten:**
  - **A**, biofísica reconstruida desde la biología;
  - **B**, un modelo reducido razonado desde la dinámica;
  - **C**, un modelo libre razonado **a ciegas** por un agente que no ve a los otros dos.
- **El examen se escribe antes:** unos datos sirven para ajustar y otros, que nadie mira hasta el final, para comprobar. Se exige que la respuesta crezca con la intensidad del olor y que el acierto no dependa de un solo número.
- Alberto escribe a varios laboratorios para pedir los datos que faltan.

## 04/12 · El torneo: ningún modelo gana

- **Antes del torneo**, el candidato biofísico (A) resultó tener unos 10–11 números libres, más del tope de 8. El equipo lo reconoció en un informe, dos jueces externos lo revisaron y Alberto decidió que corriera **fuera de concurso**.
- Al contar a los otros dos con el mismo cuidado, **B y C también pasaban de 8** (10 y 13).
- **El torneo se hizo completo:** 318 simulaciones con semillas nuevas, comparando con datos que nadie había mirado.
- **Resultado: no hay ganador.** Ningún modelo cumple la regla de los números libres, y ninguno reproduce la Full: los cinco fallan la Fig. 3C, la respuesta al olor en la red y la robustez. El más cercano es el reducido (B), pero dispara una ráfaga y se calla.
- **La conclusión es un dato que falta, no un modelo mejor:** con lo publicado no se puede fijar la Full. Hacen falta medidas de la propia célula: cómo funciona su canal de sodio (lo más importante), su potasio, la capacidad de su membrana y la temperatura de los registros. El juez biofísico apunta además que el sodio usado (medido en ovocitos de rana) y su posición en el cuerpo de la célula son el fallo principal de los modelos de canales.
- El equipo entrega su informe final en PDF (31 páginas) y **se para** hasta conseguir esos datos.

## 05/12 · En pausa, buscando datos

- La misión 3 bis queda cerrada. No se cambia la Full de la red.
- Se pedirán al laboratorio de Wilson las medidas del sodio de la Full o de otras neuronas locales, si existen.

*(continúa…)*
