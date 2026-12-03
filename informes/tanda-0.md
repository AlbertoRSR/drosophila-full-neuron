# Equipo Full · Misión 2 · Informe de la tanda 0 (preparación) — 26/11/2026

**En una frase:** el equipo ya tiene todo para trabajar bien: control de versiones, la red como prueba desde el primer día y los registros en bruto de las 7 Full de Salman abiertos y medidos. No ha hecho falta pedirte nada.

## Qué se ha hecho
- **Control de versiones (git):** cada cambio queda guardado con su motivo. Se acabaron las copias «.bak»: 149 están archivadas, sin borrar nada.
- **Cada simulación deja su «ficha»** (manifiesto): versión del código, parámetros, semillas, corriente y duración. Cualquier resultado se puede repetir.
- **La red como prueba:** un guion (`integrar.js`) mete cualquier Full candidata en una COPIA de la red cambiando solo su configuración. La red real (`al_noche/`) no se ha tocado. También está copiada la batería de validación de la red, que da exactamente lo mismo que la original.
- **Punto de partida en la red** (7 simulaciones): ni la Full actual ni la de la fase 1 se parecen a la real. En reposo disparan 18–49 veces por segundo (la real, ≈ 0). La 7178 da con olor 250–330 por segundo (la real, ≈ 84) y no se apaga después.
- **Salman 2026, en bruto:** el archivo .rar se abrió sin permisos especiales. Las 7 Full tienen resistencia de entrada de 34–116 MΩ (millones de ohmios) y constante de tiempo de 10–66 ms. En reposo están calladas y solo 2 de 7 disparan con escalones de hasta +350 pA. Sorpresas: el protocolo lleva una corriente de mantenimiento de −60 pA que el artículo no menciona, y la hoja de resultados de Salman mezcla protocolos.
- **Lecturas de figuras:** la Fig. S6E (la Full en la red con olor) se ha releído con su error. Para la Fig. 3C, lo más probable es que el escalón durase 3 s y no 6, pero no es seguro: se probarán las dos.
- **La puntuación oficial tenía un fallo:** ordenaba mal tres modelos de prueba (uno perfecto, uno de 1 disparo y uno de 40). Ya está arreglada y comprobada. Ahora hay también puntuación de la red (A1–A4) y de Salman (C).

## Qué se ha decidido (detalle en `informes/PLAN-2.md`, P2-1 a P2-17)
- De Salman, lo pasivo (resistencia y constante de tiempo) sirve para ajustar el modelo. Lo activo (umbral, altura, disparos) solo sirve para comprobar, así nunca nos examinamos con lo que ya usamos para ajustar.
- La respuesta al olor se mide desde que la neurona empieza a responder (en la figura real hay 0,09 s de retraso del tubo de olor).
- El resto de la red se juzga contra los datos reales, no contra la red de hoy.

## Revisión
OK REVISOR tanda 0 (`informes/revision2-tanda0.md`), con correcciones menores ya encargadas.

## Qué viene
La tanda 1 (por qué la red sobreexcita a la Full) ya está casi hecha. El revisor pidió comprobar dos cosas más antes de cerrarla, y se están haciendo. Después, la tanda 2: las ocho vías para construir la Full nueva.

*Detalle: `CATALOGO.md`, `banco/registros/m2/referencia-red.md`, `lecturas/salman-7full.md`, `informes/matematicas-puntuacion.md`.*
