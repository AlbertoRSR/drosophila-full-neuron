# Equipo Full · Informe de la ronda 3 (21–22/11/2026)

*Para Alberto. Escrito por el director. El detalle técnico está en `informes/PLAN.md` §10–§11; las revisiones, en `informes/revision-07` a `revision-13`.*

## En tres frases

1. Hemos puesto el modelo de la Full en condiciones de compararse honradamente con la real: lectura nueva y mucho más fina de la figura, fuga de la pipeta bien calculada y calibraciones hechas con reglas escritas antes de medir.
2. Con todo eso en orden, el modelo **sigue fallando lo importante**: dispara al instante (la real tarda 0,17 s), dispara de 11 a 58 veces (la real 8) y no hace la pausa larga de la real. Ya no es cuestión de afinar números: falta una pieza.
3. La pista principal para la ronda 4 es **el estado del sodio cuando la célula lleva tiempo sostenida en −45 mV por la fuga de la pipeta**, que puede subir mucho el umbral al empezar.

## Qué se ha hecho

- **La figura 3C, leída de nuevo y mejor.** El lector descubrió que en el PDF la figura es un dibujo vectorial, no una foto. Se lee unas 14 veces más fina. Lo confirmó con un segundo método (la imagen de la editorial) y el revisor lo firmó.
  - El escalón dura **6,0 s** (no 5,7). El texto del artículo dice «3 s»: queda como posible errata, avisado en cada informe.
  - **La real dispara 8 veces, no 7.** El pico de los 5,98 s, que dábamos por un fallo del registro, es un disparo de verdad.
- **La fuga de la pipeta, bien calculada.** Ahora el modelo resuelve a la vez la fuga y la resistencia propia de la neurona con dos datos medidos: voltaje de partida −45,3 mV y subida de 21,75 mV. La resistencia total sale **613 MΩ** con 50 pA. La neurona parte y sube exactamente como la real.
- **Equilibrio del potasio según las soluciones de cada experimento:** −97,9 mV para Barth-Maron y −84,9 mV para Seki. La red sigue con −90, sin tocar.
- **Anatomía:** el investigador situó las 44.002 conexiones de la Full sobre su forma real:
  - el cuerpo y el tallo principal, de unos 60 µm, no reciben ninguna;
  - todas llegan a las ramas.
  - El tallo es donde nace el disparo, pero con las medidas reales va eléctricamente pegado al cuerpo. **No explica los disparos tardíos.** Queda como pieza de anatomía.
- **Calibraciones:**
  - **Umbral:** con el protocolo exacto de Seki sale de −43 a −41 mV.
  - **Ruido:** con la meseta, memoria de 40 ms.
  - **Pieza A** (corriente de potasio que depende del calcio): no se ha podido calibrar, porque el dato no la acota entre 1 y 8 nS. Por eso toda conclusión se comprueba con 1 y con 8 nS.

## El ruido (tema aparte)

El ruido de la Full real crece al subir el voltaje. El PLAN antiguo lo tenía al revés. Hemos probado tres explicaciones, cada una con su regla escrita antes de medir:
- **Fuga de potasio siempre abierta: descartada.** El canal medido en la mosca apenas hace ruido, y los registros de Seki tienen 2–3 veces menos de lo que predice.
- **Ruido de los canales de sodio:** la huella que dejaría no aparece en la figura de la Full. La prueba es débil.
- **Ruido de la red de neuronas, entrando por las ramas:** es la candidata. Hoy tiene un problema de signo que dejamos escrito.
- **Reserva sellada:** el ruido en reposo de la figura del olor sigue cerrado para comprobar al final.

## Decisiones técnicas que he tomado sin preguntarte, y por qué

- **Resistencia:** tu 630 MΩ (luego 592) pasó a 605 y ahora es una **cifra calculada, 613 MΩ**. Se saca con la misma regla de lectura que todas las dianas, a partir de dos medidas de la figura. No es un número elegido.
- **Escalón de 6,0 s:** es lo que mide la figura, confirmado con la barra de la figura del olor.
- **Constante de tiempo de 66 ms fija** (tu decisión). Lo que se ajusta es la conexión entre las dos partes, que no tiene ningún dato medido que respetar.
- **8 disparos:** lo decidí antes de ver ninguna simulación con el montaje nuevo.
- **Pieza B fuera** del caso principal, con 0,125 nS como caso de comparación.
- **Corrección de −13 mV en Seki:** se mantiene, pero es una deducción nuestra y pesa 5–8 mV en el umbral. En la ronda 4 se va a **calcular** con las soluciones de Seki.

## Puntuación

**Medida de referencia corregida:** 5–9 de 16 comprobaciones bien (7 en el centro). La de partida era 8 de 18, pero con un montaje que tenía errores y una lectura peor de la figura. Estas fallan siempre, se mueva lo que se mueva:
- primer disparo;
- número de disparos;
- pausa entre 1 y 2 s;
- voltaje máximo sin disparar;
- intervalos entre disparos.

## Ronda 4 (en marcha)

- **H8, el sodio en −45 mV:** la célula del registro lleva tiempo en −45 por la fuga de la pipeta. Si el sodio está muy inactivado ahí, el umbral al empezar sube y el primer disparo se retrasa. Se busca con curvas medidas, no ajustando.
- **H9, la corrección de Seki calculada:** el potencial de la pipeta se calcula con sus soluciones exactas, en vez de copiar −13 mV.
- **Dos diagnósticos del banco:**
  - cuánto umbral le falta al modelo y en qué momento;
  - si el modelo, en el protocolo de Seki, también dispara al empezar cuando el de Seki no lo hace.
- **Examen final:** preparado y sellado (escalones de Salman, altura de los disparos con olor). No se abre hasta tener un candidato cerrado.

No necesito nada de ti por ahora.
