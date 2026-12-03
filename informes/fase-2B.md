# Misión 3 · Fase 2B cerrada: la Full «física» (03/12/2026)

**Lo que significa para ti:** hemos construido una Full nueva, con piezas más físicas, que **dentro de la red se calla en reposo y responde al olor en las 4 células**, también en la 115447, que antes casi nunca respondía. Es la primera vez en la misión. Pero tiene tres límites, y te los decimos claros:

- responde con **una ráfaga fija de 7–15 disparos y luego silencio**, no con una respuesta graduada como la real;
- **sigue sin pasar la Fig. 3C** con la célula a −45,3 mV (el único registro real con un escalón de corriente);
- **dispara de más** con las corrientes altas del protocolo de Salman (7 Full reales de otro laboratorio).

Ahora empieza la **Fase 3**: un programa elige entre los dos finalistas con 20 repeticiones nuevas, y después se hace la entrega.

## Qué se ha hecho (194 de 300 simulaciones)
| Paso | Qué se probó | Resultado |
|---|---|---|
| F1 membrana | Membrana distinta cerca del soma y en el árbol | Da la resistencia de Salman (por construcción) y la Full deja de ser «todo o nada» entre células |
| F2 sodio | Mover su inactivación lenta y su cantidad; cambiar la pieza que corta la ráfaga; añadir un potasio de reposo (KCNQ) | La mejor: sodio a −44,5 mV, g_Na 45, con o sin KCNQ. **Cumple la red; falla la 3C y Salman.** Lo demás «no ha salido», con todas sus condiciones escritas |
| F3 | La Full aislada con la subida de voltaje real del olor | Da 6–8 disparos/s sin agotar el sodio, pero en grupos, no sueltos («a medias») |
| F4 | Todas las comprobaciones sobre los dos finalistas | La red: ✓ en los dos. La 3C: no pasa en ninguno. Salman: dispara de más en los dos |

**Por qué la 3C sigue fallando:** a −45,3 mV la célula del modelo está al borde del disparo y, con el ruido real, dispara antes del escalón; además el disparo llega al soma más bajo que en la real (8–17 mV frente a 29). Lo dejamos escrito como fallo de fondo, no como «otro fallo».

**Lo que hemos aprendido:** la pieza del sodio que corta la ráfaga es la que mantiene la cola de la respuesta. Y la resistencia de la célula de la 3C (≥ 174 MΩ) y la de Salman (46 MΩ) no caben en una misma membrana: puede que sean preparaciones distintas. Va a la misión 4.

## Qué viene
Fase 3: los dos finalistas (con y sin KCNQ), con las mismas 20 semillas nuevas. Decide `elegir.js` por bloques (red → 3C → Salman → distancia) y, si empatan, el más sencillo. Después: `entrega/full-v3/` con su página de resultado, que empezará por «Te recomendamos…». No hace falta nada de ti, salvo el PC encendido.

*Detalle: `informes/m3-f1-membrana.md`, `m3-f2-sodio.md`, `m3-f3-a3n.md`, `m3-f4.md`; decisiones M3-06 a M3-15.*
