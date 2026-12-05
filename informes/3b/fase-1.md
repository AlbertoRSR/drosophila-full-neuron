# Misión 3 bis · Fase 1 cerrada: el listón (04/12/2026)

**Qué significa para ti.** Hemos pasado el examen nuevo a los dos modelos de control (la Full v3 de la misión anterior y la LN genérica del motor) y **el examen distingue**: la v3 suspende justo lo que debía suspender —no responde al escalón de corriente como la célula real (rasgo R9) y su respuesta al olor no crece lo bastante con la intensidad (A2-grad)—. La LN genérica falla por lo contrario: dispara de más y no calla en reposo. Ninguno de los dos pasa todas las pruebas. Ya se puede construir sin miedo a que el examen premie a un modelo malo.

**Lo que el listón nos enseñó del propio examen (y se arregló antes de seguir).**
- **La red corría sin olor** por un error de programación: se descubrió, se arregló y se repitió (decisión M3B-09).
- **La prueba de reposo medía el arranque de la simulación**, no el reposo: ahora la red espera 2 s sin medir (M3B-11). Con eso la v3 ya calla en reposo, como debe.
- **Queda un arreglo pendiente, antes de construir:** la prueba de «disparos sueltos con ruido» (A3n) no está bien calibrada en ninguno de los dos controles. Se arregla ahora (M3B-12) y no cambia la conclusión.

**Para ti (sin cifras: las del examen están guardadas bajo llave hasta el torneo).** Las tablas completas, con cada prueba, semilla y neurona, están selladas; el resumen está en `informes/3b/liston-f1.md` y la revisión del revisor, con las 20 figuras que miró, en `informes/3b/revision-f1.md`.

**Dato nuevo de Dacks (gracias).** Lo estamos incorporando. Lo más importante: su línea genética es distinta de la del laboratorio de Wilson y nadie ha comprobado que marquen las mismas neuronas. Si las células de Salman no fueran todas Full, el examen tendría que tratarlas con cuidado; el biólogo y el matemático lo están estudiando y decidiremos con su lectura.

**Presupuesto:** 97 simulaciones en la Fase 1 (el tope era 60; lo subimos dos veces por los arreglos del examen, por escrito). Servercasa ha hecho todo el trabajo.

**Siguiente:** el arreglo de A3n y, después, la Fase 2: los tres equipos (A, B y C) construyen sus modelos. No hace falta que respondas.
