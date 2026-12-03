# Método científico del Equipo Full

*Creado el 25/11/2026 a petición de Alberto: «me gustaría que aprendieran a hacer buenos experimentos y sacar buenas hipótesis, como la física real». Las tres herramientas de §2 son suyas. Lo leen todos los agentes; el revisor lo usa como lista de comprobación.*

**Misión 3 (28/11/2026):** las reglas de `MISION.md` mandan sobre este método. En particular: se juzga con la regla z (§2.1 de la misión; `banco/m3/juicio.js`); calibrar está permitido si se declara antes en `informes/ESTADO-3.md`; una comprobación con |z| > 3 refuta la hipótesis que la produce; dos candidatos con semillas comunes se comparan emparejados; el revisor revisa el plan antes de cada fase y la fase al cerrarla, con los datos abiertos.

## 1. El ciclo de un buen experimento

1. **Pregunta concreta.** Qué se quiere saber, en una frase. No vale «a ver qué sale».
2. **Predicción escrita ANTES de correr nada**, en la pizarra (nota de tipo `hipotesis`):
   - qué saldrá si la hipótesis es cierta y qué saldrá si es falsa, con números y margen;
   - qué resultado la tumbaría.

   Una hipótesis que ningún resultado puede tumbar no es una hipótesis.
3. **Diseño limpio:**
   - una sola variable cada vez;
   - un control: la misma corrida sin el cambio, que debe dar lo de siempre (igualdad);
   - el mismo protocolo que el experimento real;
   - semillas fijas y repetidas cuando haya ruido.
4. **Cuenta de servilleta antes de simular** (órdenes de magnitud, unidades, análisis dimensional). Si la cuenta rápida dice que el efecto es de 0,1 mV y lo que falta son 10 mV, no se gasta el banco en eso.
5. **Medir con su error.** Ningún número sin su incertidumbre, ni en el modelo (variación entre semillas, sensibilidad a los parámetros ⚪) ni en el dato real (sd, n, error de digitalizar la figura, corrección de la pipeta).
6. **Comparar contra la predicción escrita, no contra lo que «parece».** El resultado se anota tal cual en la pizarra, cumpla o falle. Si falla, la hipótesis se marca como fallida; **no se reescribe a posteriori** para que encaje.

## 2. Las herramientas de Alberto

### 2.1 Cuando teoría y experimento no cuadran

El experimento real manda. Cuando no cuadra, el orden es siempre este, y los pasos no se saltan:

1. **¿Está bien la teoría?** Revisar a fondo el modelo:
   - las ecuaciones y su derivación;
   - las unidades;
   - el origen de cada parámetro (🟢/🟡/⚪);
   - los supuestos: un compartimento o dos, temperatura, equilibrio…;
   - los errores de código: comprobar con un caso que se sepa resolver a mano.
2. **¿Está bien hecho y bien leído el experimento?** Revisar a fondo los datos reales:
   - las condiciones exactas de los métodos: pipeta, solución, temperatura, fuga del sello, corrección de −13 mV;
   - los artefactos del registro;
   - el error al digitalizar la figura;
   - n y la dispersión;
   - si medimos exactamente lo mismo que ellos (misma ventana, mismo criterio de «disparo»).
3. **Si las dos cosas están bien, a la teoría LE FALTA ALGO.** La discrepancia no se tapa: es una pista. Entonces:
   - **se mide** la discrepancia: cuánto, en qué dirección, en qué momento de la traza y si es mayor que el error de §1.5;
   - **se describe su forma.** ¿Crece con el tiempo, aparece tras cada disparo, depende del voltaje? La forma dice qué tipo de pieza falta;
   - **se listan los candidatos.** El biólogo propone los mecanismos reales que producirían ESA forma; el investigador busca si alguien los ha medido;
   - **cada candidato es una hipótesis ⚪ con su predicción propia,** algo que con él salga distinto que sin él, y se prueba con el ciclo de §1;
   - **está prohibido cerrar la discrepancia con un número a mano sin declararlo.** Calibrar sí se puede, declarándolo antes con su dato (MISION §3.3); tocar a ciegas hasta que cuadre, no.

### 2.2 Constantes que unen dos magnitudes

En física, muchas leyes se escriben como «magnitud A = constante × magnitud B». El factor g del electrón, por ejemplo, une el espín con el momento magnético. Esa constante se puede calcular de dos formas independientes: **con la teoría** y **con el experimento**. Si no coinciden, la diferencia es una medida limpia de lo que falta. Así se descubrió la parte anómala del factor g.

En la neurona hay relaciones de este tipo. Algunos ejemplos que hay que comprobar (no son resultados):
- la constante de tiempo de la membrana (τ = R·C, en cada compartimento);
- la ganancia frecuencia-corriente (cuánto sube la frecuencia por cada pA);
- la caída de voltaje entre el soma y la parte lejana (constante de longitud o cociente de acoplamiento);
- el tamaño del bajón tras cada disparo frente a la conductancia que lo produce;
- la relación entre la corriente mínima para disparar y la resistencia de entrada.

Cómo se usa:
1. Escribir la relación y de dónde sale (ecuación o artículo).
2. Calcular la constante **solo con el modelo** (parámetros, sin mirar la diana).
3. Calcularla **solo con los datos reales** (de la traza o de la figura, con su error).
4. Compararlas con sus incertidumbres:
   - si coinciden, esa parte del modelo es coherente;
   - si no, se aplica §2.1 a esa relación concreta. Es más fácil de diagnosticar que la traza entera, porque aísla una pieza.
5. Si dos relaciones independientes dan el mismo parámetro, se comparan entre sí. Es una prueba de coherencia que no necesita simular.

### 2.3 Método de Montecarlo

Muchos parámetros tienen error o son ⚪. En lugar de una sola corrida con valores «buenos», se hacen muchas corridas sorteando cada parámetro dentro de su incertidumbre real:
- los 🟢 con su sd medida;
- los 🟡 con el error de lectura;
- los ⚪ en su rango biológicamente razonable.

Sirve para cuatro cosas:
- **Banda de predicción:** el modelo no da un número, da una banda. Si el dato real cae dentro, el modelo es compatible; si cae fuera, falta algo (§2.1).
- **Sensibilidad:** qué parámetros mueven de verdad el resultado. Esos son los que hay que medir mejor o buscar en artículos; los demás importan poco.
- **Detectar sobreajuste:** si el modelo solo acierta en un punto muy estrecho del espacio de parámetros, sospecha de parche o de mala identificabilidad. Eso es trabajo del matemático.
- **Error de las conclusiones:** la propia incertidumbre de cuántos disparos, a qué tiempos y qué meseta da el modelo.

Límites de nuestro servidor:
- Las simulaciones van al PC de Alberto, por `banco/turno.sh`, en tandas de ≤ 16 a la vez.
- Un Montecarlo se diseña pequeño (por ejemplo 32–64 corridas) y por tandas.
- Si se puede, se usa primero una versión barata: un modelo reducido o la cuenta de servilleta, y solo después la simulación completa.
- El matemático decide cuántas corridas hacen falta para que la conclusión sea estadísticamente sólida.

## 3. Otras costumbres de la buena física

- **Navaja de Ockham.** Ante dos explicaciones que encajan igual, la que necesita menos piezas sin dato. Una pieza nueva tiene que explicar algo más que la diana para la que se metió.
- **Predicciones nuevas.** Un buen mecanismo predice cosas que no se usaron para construirlo. Antes de dar algo por bueno, buscad una consecuencia suya que se pueda comparar con otro dato real (otra corriente, otra figura, otro artículo). Es exactamente lo que hará Alberto con su experimento sorpresa.
- **Mirar los residuos.** No basta con «cuadra o no cuadra». Hay que mirar DÓNDE y CÓMO falla (gráfica del modelo menos lo real a lo largo del tiempo). Un residuo con forma es una pieza que falta; uno sin forma, solo ruido.
- **Los casos límite.** Corriente cero, corriente enorme, sin una pieza… El modelo debe dar lo que la física obliga (reposo, saturación). Si no, hay un error antes de cualquier ajuste.
- **Reproducibilidad.** Todo resultado se puede repetir con el mismo archivo, la misma versión y las mismas semillas, apuntados en el DIARIO.
- **Las hipótesis descartadas son resultados.** Se anotan con su porqué (la pizarra no borra nada); evitan repetir errores. Las recoge el bibliotecario en `LECCIONES.md`.

## 3 bis. Lo que aprendimos en la misión 2 (revisión externa 2)

- **Replicar el estado, no solo el estímulo.** Un registro es una célula en un estado: voltaje de partida, canales inactivados, fuga del sello. Si el modelo parte de otro estado, la comparación no vale aunque el estímulo sea idéntico. La 3C se registró a −45,3 mV; el modelo partía de −65 y su sodio disponible era 15 veces mayor.
- **Estado estacionario antes de cribar.** Una tabla de disponibilidad (h∞·s∞), umbral y R efectiva cuesta minutos y dice qué saldrá antes de gastar el banco.
- **Emparejar.** Dos modelos con las mismas semillas comparten el azar: la comparación correcta es la diferencia semilla a semilla. Comparar intervalos sueltos inventa empates.
- **Desglose antes que media.** Una media de células con respuesta de todo o nada mide cuántas responden, no cuánto. Siempre, célula a célula.
- **Todo o nada no es Poisson.** El error entre semillas de una respuesta que salta de 0 a 150 Hz es mucho mayor que el de un recuento: hay que medirlo, no suponerlo, antes de decidir cuántas semillas bastan.
- **Origen no es uso.** Un número medido en otra preparación, otra célula u otro voltaje es ⚪ en su uso.
- **Fuera de muestra es otra observable.** Repetir la misma medida con otro azar comprueba que no fue suerte; no valida el modelo.
- **Robustez como prueba de física.** Si un 15 % más de entrada lleva de 0 a 150 Hz, o 3 mV de reposo cambian un 20 % el sodio, el modelo es un interruptor: probablemente falta física, no un ajuste.
- **Quitar y poner antes de culpar a otro.** Antes de decir «es de la red», se quita y se pone la pieza de la neurona que podría causarlo.

## 4. Lista del revisor

Al revisar una tanda o una conclusión (la lista completa de la misión 2 está en `roles/revisor.md`):
- ¿La predicción estaba escrita antes de correr? ¿Qué la habría tumbado?
- ¿Cambia una sola variable, con su control?
- ¿Hay error en los dos lados (modelo y dato real)?
- Si hay discrepancia, ¿se revisaron teoría y experimento antes de añadir una pieza (§2.1)?
- ¿La pieza nueva predice algo más que la diana que arregla?
- ¿Se ha probado alguna relación con constante (§2.2) o la sensibilidad con Montecarlo (§2.3), cuando el caso lo pedía?
