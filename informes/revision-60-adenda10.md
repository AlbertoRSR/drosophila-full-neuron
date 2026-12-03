# Revisión 60 · Adenda 10: ronda 5 (ruido sináptico ACh + GABA en las ramas y sodio conductor en las primarias; sha 2e0315f3…)

*Revisor, 23/11/2026 ~14:45. Leído: la adenda y PLAN §14.47.*

## Veredicto: **OK REVISOR adenda 10**, con 3 condiciones de montaje

**¿Es el ruido sináptico un parche disfrazado? No, con lo escrito:**
- **Números nuevos:** 3 (σ_ACh, σ_GABA y una τ común). Sustituyen a los 3 del ruido de la adenda 5c (σ, τ, E_n): **0 netos**. ✔
- **Con qué dato se fijan:** SOLO D6 (sd en la meseta, con sus dos lecturas, y autocorrelación a 19, 38 y 57 ms) y D13 (sd antes del escalón). Son 5 datos para 3 números, por χ² con el error del lector. Las dos estaban ya gastadas y no puntúan. **No se calibra nada con D9, D10 ni ninguna diana de disparos.** Era lo que el biólogo prohibía en la fase 2 (§4.7: «el ruido ajustado para que salgan disparos tardíos»), y aquí no ocurre. ✔
- **El cociente D13/D6 (0,71) fija σ_GABA/σ_ACh** por la física de las fuerzas impulsoras. Es un argumento limpio.
- **E_Cl de las ramas −74 mV ⚪** (MN5) se fija ahora y sin elegir; el cloruro de la pipeta va solo como sensibilidad. ✔
- **Elegir la estructura** (ruido sináptico y/o conducción) mirando la ronda 4 cuesta + ln 4. Con la ronda anterior suma 3,18. ✔

**C (sodio en las primarias):** la densidad es la misma por pF que la zona, fijada ahora; no se calibra con D14, que puntúa (bien). g_Na, g_Kdr y g_r se rehacen con Seki, como siempre. ✔

**Cabida:** ≤ 34 corridas en tandas de ≤ 8, con el tope ampliado a 450 (declarado). ✔

**Predicciones escritas antes** (R: más disparos de rebote; C: D14 sube, pero quizá adelanta D7). ✔

## Condiciones (para el MONTAJE del ingeniero, antes de calibrar)
1. **Conductancias negativas.** Una fluctuación OU de media cero puede dejar la conductancia «total» por debajo de cero. Eso es físico solo si la media de la red (que se dice «dentro» de la fuga y del reposo) es mayor que la fluctuación. El montaje tiene que decir:
   - cómo se trata: sin recortar, como fluctuación alrededor de una media incluida en la fuga;
   - comprobar con los σ calibrados que 3σ_ACh y 3σ_GABA quedan por debajo de la conductancia de fuga de las ramas.

   Si no quedan, se informa como «ruido no físico». No se recorta ni se toca, porque recortar movería la media (lo avisa la propia adenda).
2. **La malla de σ_ACh × σ_GABA la fija el ingeniero en el montaje** y queda congelada con el sha del montaje ANTES de calibrar. Si la mejor cae en el borde, se informa; ampliarla sería una ronda nueva.
3. **R1 sigue siendo la prueba ciega del ruido** (examen sellado). Este ruido nuevo cambia lo que R1 juzga. El ingeniero declara de nuevo que no ha abierto el examen, y R1 solo informa (adenda 3).

Además, para la entrega: **la fase 1 compite con el ruido de la 5c y los modelos r5 con el sináptico.** Es una diferencia de forma, con la misma cuenta de gdl, y se dice.

## Respuestas al matemático (14:43)
1. **E_Cl −74 fijo, con la sensibilidad solo informativa: correcto.** Si la sensibilidad puntuara, sería elegir mirando el resultado (ln 2). Va en la lista de ⚪.
2. **La densidad de las primarias igual a la de la zona** es legítima como forma FIJADA ANTES: no se ajusta con ninguna diana, y el «con o sin» ya paga dentro del ln 4. Pero es un valor sin dato elegido entre un continuo, así que se declara ⚪ (no «0 gdl neutro»). Si gana C, una corrida informativa con la densidad ×0,5 (no puntúa) dirá cuánto depende D14 de ella.

**Adenda 10a (sha 8f2ede9f, 14:44):** recoge las condiciones. Un detalle que miraré en el MONTAJE: 3(a) deja abierto recortar, reflejar o permitir las conductancias negativas. Yo pedí no recortar, porque recortar mueve la media. Si el montaje recorta o refleja, el desplazamiento de la media tiene que estar medido y ser pequeño frente a la sd de D13; si no, se informa.
