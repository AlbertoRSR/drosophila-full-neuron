# Equipo Full · Informe de la ronda 4 (22/11/2026, madrugada)

*Para Alberto. Escrito por el director. Detalle en `informes/PLAN.md` §11 y en las revisiones 14 a 16.*

## En tres frases

1. Hemos probado si la Full tarda 0,17 s en disparar porque, al estar sostenida en −45 mV por la fuga de la pipeta, tiene el sodio medio «gastado» (hipótesis H8). Solo funciona con una curva prestada de cucaracha, en el borde de lo permitido y suponiendo una velocidad que nadie ha medido: **apoyo débil, no se adopta**.
2. Aun en ese caso, el modelo no da los **disparos sueltos tardíos** de la real (a 2,1 · 2,9 · 4,2 · 6,0 s) ni que el cuerpo llegue a −17,6 mV sin disparar.
3. La pista nueva: la célula de Seki, en un cerebro aislado, hace ráfaga y silencio; la Full, viva y con su red, da además esos disparos sueltos. Creemos que **los provoca la propia red**, y eso es la ronda 5.

## Qué se ha hecho

- **Medida de referencia corregida:** con todo bien montado, el modelo acierta 7 de 16 comprobaciones. Falla siempre el primer disparo (sale al instante), el número de disparos (11–58 frente a 8), la pausa entre 1 y 2 s y el máximo sin disparar. Ya no es cuestión de afinar números.
- **Corrección del voltaje de Seki:** se ha calculado con sus soluciones y sale −13,8 mV, casi lo mismo que −13. Los −13 de Barth-Maron están medidos (Gouwens y Wilson 2009). Esto no explica nada.
- **Sodio a −45 mV (H8):**
  - **Curvas probadas:** 21 combinaciones, 13 medidas en huevos de rana y 8 en neuronas. Estas últimas salen de **tus dos artículos**, O'Dowd 1988 y Lapied 2001. Gracias.
  - **Curvas de rana:** ninguna acierta el primer disparo. **Descartadas.**
  - **Curvas de neurona:** solo aciertan las que llevan la inactivación lenta de la cucaracha. Y solo si se supone que actúa deprisa a −45 mV, algo que no está medido: con velocidades más realistas, ninguna acierta.
  - **El resto de dianas:** con esas variantes mejoran el número de disparos y los intervalos, pero siguen faltando los disparos tardíos.
- **Diagnóstico de la forma de disparar:** en el protocolo de Seki el modelo no hace la ráfaga del principio seguida de silencio; dispara repartido todo el rato.

## Decisiones técnicas tomadas sin preguntarte, y por qué

- **El primer disparo pasó a ser el dato para elegir la variante del sodio.** Una sola diana, declarada por escrito antes de probar. Así queda gastado para siempre: ya no sirve como prueba.
- **Lista de variantes congelada.** El revisor me señaló que amplié la lista con tus curvas de neurona cuando el banco ya tenía los resultados (fallidos) de las de rana. Yo no los había visto, pero queda escrito que ese apoyo vale menos.
- **La figura del olor (S6E–F) deja de ser examen ciego:** sus cifras estaban a la vista desde el principio, y además mide la red. El examen ciego de la Full sola queda en dos pruebas, más una tercera por buscar.
- **Toda regla de decisión** se guarda ahora en un archivo con hora antes de medir.

## Ronda 5 (en marcha)

- **Comprobación limpia de la forma de disparar:** con las variantes de sodio que pasaron, ¿hace el modelo la ráfaga y el silencio de Seki? Si los hace, lo propio de la neurona está bien y lo que falta en la figura es la red.
- **H10:** los disparos tardíos los provoca la entrada espontánea de otras neuronas, que llega por las ramas en golpes sueltos. Golpes rápidos pueden hacer disparar a una neurona cansada, y subidas lentas no. El investigador busca cuánto disparan las neuronas que la alimentan y qué tamaño tiene cada conexión.

No necesito nada de ti por ahora. Gracias otra vez por los artículos.
