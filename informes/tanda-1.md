# Equipo Full · Misión 2 · Informe de la tanda 1 (¿por qué la red sobreexcita a la Full?) — 26/11/2026

**En una frase:** la red no le manda a la Full nada raro. El problema era la propia Full de la red, que llevaba la membrana genérica de las neuronas locales (unas 10–25 veces más «sensible» que la Full real medida por Salman) y una corriente propia que ya la hacía disparar sola. Pero arreglar eso no basta para que responda bien al olor.

## Qué se ha hecho (43 simulaciones de 60, en la COPIA de la red; la red real no se ha tocado)
- **Cuánto le llega a la 7178 en reposo:** ≈ 85 pA netos. El 58 % viene de los receptores olfativos (ORN), el 34 % de otras neuronas locales excitadoras y el resto de las neuronas de proyección (PN). Es 9 veces lo que necesita para disparar.
- **Quitar entradas de una en una no la calla.** Con su corriente propia sola, sin ninguna entrada, ya dispara. Conclusión demostrada: la Full actual no puede estar callada en reposo.
- **Con la membrana medida por Salman** (resistencia 46 MΩ) se calla en reposo, pero con olor no pasa de 13–27 disparos por segundo (la real da 84–100).
- **Se probaron también constantes de tiempo más rápidas y más entrada de olor.** Ninguna neurona «sencilla» (que solo suma la entrada hasta un umbral fijo) consigue a la vez callarse en reposo y disparar fuerte con olor: el ruido de la entrada en reposo la hace disparar. Frase oficial: «no ha salido con un integrador de umbral fijo».
- **No es toda la red:** las que están sobreexcitadas son las neuronas locales inhibidoras grandes (una llega a 105 disparos/s en reposo; la referencia publicada es ≈ 10).
- **Salman, grabaciones continuas en el animal vivo:** las Full callan en reposo (como en Barth-Maron), pero con lo que parecen pulsos de olor apenas disparan. Las Full de los dos laboratorios no se parecen. Y nadie ha publicado el tamaño de una sola sinapsis hacia estas neuronas: el valor que usa la red es un supuesto.

## Qué se ha decidido (detalle en `informes/PLAN-2.md`, P2-12 a P2-23)
- **Solo las 4 LN2F_b llevan la fisiología Full** (lo que dice Barth-Maron); las otras 4 se quedan como neuronas locales normales.
- **La Full nueva necesita algo más que un umbral:** tiene que disparar fuerte cuando la entrada CAMBIA y callarse cuando se mantiene. Es lo que buscará la tanda 2.
- **Cuando los datos de dos laboratorios chocan, manda el orden de la misión:** primero la red (Barth-Maron), luego la Fig. 3C y por último Salman. El choque se dirá con cifras en la entrega; un modelo que falle Salman nunca se llamará «terminado».
- **Posible cambio en la red (tanda 3):** corregir las neuronas locales inhibidoras grandes. Si se propone para la red real, te pediremos permiso.

## Revisión
El revisor bloqueó una conclusión que iba más allá de los datos («la red no hay que cambiarla»). Se aceptó, se hicieron las pruebas que pedía y levantó el bloqueo: **OK REVISOR tanda 1** (`informes/revision2-tanda1.md`).

## Qué viene: tanda 2 (las ocho vías)
Ya ha empezado la vía V1: correr en la Fig. 3C los modelos con más potasio que la misión 1 dejó sin probar. Después: la Full «sencilla» de respaldo, la zona de disparo detrás del cuello, el sodio desplazado, la membrana de Salman, las dos duraciones y corrientes del escalón, y el optimizador automático.

*Detalle: `informes/tanda1-red.md`, `informes/ingenieria-tanda1.md`, `lecturas/salman-continuos.md`.*
