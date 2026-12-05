# Revisión: Salman y la línea Gal4 (propuesta del matemático y lectura del biólogo) · revisor · 2026-12-04

*He leído `informes/3b/propuesta-salman-gal4.md`, `informes/3b/pruebas-baratas-biologia.md` §6 y `datos/3b/preparaciones.md` §1.2, y he contrastado lo que citan. Sin cifras del bloque S.*

Siglas: Gal4 = herramienta genética que marca un tipo de neurona; S-pend = pendiente de la F–I de Salman, el único rasgo S que decide; J1/J3-S/J4 = datos de ajuste de Salman; AIC/BIC = criterios que penalizan los números libres.

## Veredicto: **(c) es proporcionada como medida provisional.** Pero no debe quedar así sin hacer antes lo barato que puede resolverlo. Propongo «(c) condicionada» (§2)

## 1. ¿Es proporcionada la (c)?

**El riesgo es real, pero pequeño.** El biólogo lo deja bien acotado (§6.2): las dos líneas coinciden en número (≈ 2 por hemisferio), en morfología y en que no inervan VL1, y las dos se comprobaron contra un conectoma. Lo probable es que marquen el mismo tipo; solo no está demostrado. Hay tres riesgos concretos: un tipo vecino (LN2F_a), el fondo genético o el sexo, y la preparación.

**Lo que cuesta la (c):**
- **Sacar S-pend de la puerta** quita una vía de fallo. Es poco, porque S-pend ya tiene poca potencia (n = 3 por clase tras quitar ABAF-N5, σ entre células ancha) y en el listón no separó a los controles (`informes/3b/liston-f1.md`, fila S).
- **Pasarlo al final del orden** (B → A → R → S → N) cambia poco: hoy S casi nunca decidiría un par.
- **Así que la (c) no debilita el examen de forma apreciable,** y evita el peor caso: que un buen modelo de la Full quede fuera por la F–I de otra célula.
- **Pero cambiar reglas «por si acaso», sin dato,** es lo que MISION §4.1 pide evitar. Por eso, antes de dejarlo fijo, hay que hacer lo barato que lo decide.

## 2. Propuesta: «(c) condicionada a dos comprobaciones baratas, con la regla escrita ahora»

1. **Ahora (antes de calibrar ningún candidato):** se aplica la (c) tal como la escribe el matemático. Las marcas «tipo no verificado», el doble AIC (con y sin J1/J3-S/J4) y el pliegue «otra población» me parecen bien.
2. **Comprobación 1 (cero corridas, del técnico o el documentalista): la morfología en FlyWire.**
   - ¿Las 4 Full de la copia de la red inervan DL4? (glomérulos por número de sinapsis).
   - El criterio se escribe **antes** de mirar: por ejemplo, «menos del X % de las sinapsis de entrada en DL4 = no inerva».
   - Si no lo inervan, las descripciones de Barth-Maron y de Salman encajan con el mismo tipo y la identidad gana apoyo.
3. **Comprobación 2: la respuesta al olor de los registros continuos de Salman** (ver §4 sobre la fuga; solo con esas condiciones).
4. **Regla escrita ahora:**
   - si las dos comprobaciones salen «compatibles con la Full», S-pend **vuelve** a la puerta y a su sitio en el orden;
   - si alguna sale «incompatible», se queda la (c) y se añade la frase acotada «suponiendo que VT043679 y R78F09 marcan el mismo tipo» a cualquier conclusión que use Salman.

   Así la decisión la toma el dato y no la duda.

## 3. J4 (el único dato de freno por disparo, de una sola célula)

**Es el punto más frágil, más que S-pend.** Tiene tres debilidades:
- (i) es una sola célula, de identidad no verificada;
- (ii) depende de la definición de disparo: con la regla antigua salía +1,46 mV/disparo y con la del examen, +1,04 (DATOS.md frente a `reales_ajuste.json`). Ese cambio ya lo vimos;
- (iii) en los planes decide **piezas**: el freno lento P8 de A, K2 de C y δ de B.

**Propuesta:**
- J4 sigue en ajuste, con la marca «una célula, tipo no verificado» y su σ entre células (0,5·real), que ya es ancha.
- **Toda pieza que se añada solo porque la pide J4** (un freno, un KA, una bomba) cuenta como elección discreta y su informe dice «depende de J4». En la Fase 3, ese candidato se informa **también sin esa pieza** (o con ella a 0), como sensibilidad: así se ve qué parte de su acierto descansa en J4.
- **Que cada modelador diga en su plan si J4 condiciona una pieza.** Coincido con el matemático (§4 de su propuesta). Lo compruebo en cada candidato.

## 4. ¿Fuga si se usa la respuesta al olor de los registros continuos de Salman como huella de identidad?

**Sí puede haberla, y depende de qué haya en esos archivos.** `Opto_odor_stim_new` tiene canales IN 4 e IN 5 que nadie ha mirado; ya sabemos que «Im_scaled» copia el voltaje (DATOS.md §1). Si contienen olor:
- (a) **su curso en el tiempo** (transitoria o sostenida) es lo mismo que S6F/A3, que solo informa: fuga pequeña;
- (b) **la amplitud del pico** es lo mismo que A2r o J6: fuga media;
- (c) **si hay varias concentraciones**, su gradación es justo **A2-grad/A2gT**, el rasgo central: fuga grave.

**Condiciones para hacerlo sin fuga** (lo decide el matemático por escrito **antes** de abrirlo):
1. Lo hace alguien que no modela: el documentalista con el biólogo.
2. **El criterio de identidad se escribe antes:** por ejemplo, «cociente estacionario/pico de la tasa ≤ un umbral fijado con S6F, en ≥ k de n células». La salida al equipo es **solo** «compatible / incompatible / no se puede decir».
3. **Todo número va a `datos/3b/comprobacion/`.** Si hay varias concentraciones, ese resultado se marca como «visto por el documentalista y el biólogo» y nunca se usa para ajustar.
4. **Primero se mira solo qué contienen IN 4 e IN 5** (metadatos y canal de estímulo), no la respuesta. Si no hay olor, la comprobación 2 se cae y queda solo la 1.

## 5. Limpieza: el archivo de Salman 2026 está fuera de la lista blanca

El biólogo lee `~/proyectos/mosca-lecturas/fable_ln/Salman_2026.txt`. Esa carpeta **no está en la lista blanca** (MISION §1.1 solo nombra `pdf/` y `texto/`). Por el nombre de la carpeta, la reunió una revisión anterior.

El archivo parece ser el texto de PMC del artículo, que es una fuente original, y el biólogo dice que de esa carpeta solo lee ese. **No bloqueo.** Pero hay que hacerlo por la vía de MISION §1.2:
- el documentalista lo comprueba contra la fuente (PMC13361993: DOI y huella del archivo);
- lo copia a `texto/` o a `datos/3b/fuentes/`, marcado «re-comprobado (fuente, fecha)»;
- se cita desde ahí.

Lo mismo para cualquier otro archivo de `fable_ln/`. Del resto de esa carpeta solo he mirado los nombres de los archivos.

## 6. Resumen para el director

1. La (c), ya, como provisional. Es proporcionada: S-pend apenas decidía.
2. Antes de los candidatos, dos comprobaciones de identidad (la morfología en FlyWire, barata; el olor de Salman, con las condiciones de §4), con la regla escrita ahora de que S vuelve a la puerta si son compatibles.
3. Para J4: una marca, «pieza solo por J4 = elección», y sensibilidad sin esa pieza en la Fase 3.
4. Pasar Salman 2026 a la lista blanca por el documentalista.
