# Revisión 61 · MONTAJE de la ronda 5 (ruido sináptico y primarias conductoras)

*Revisor, 23/11/2026 ~15:30. sha comprobados: full3.js 4a8a1215…, ruido3.js 8c295b9d…, parametros-full3.json a88df9f8…, banco3.js 3f4daeca…, sinapsis-tipo-7178.json 9464f4e2…. Registros `motor3/m5_1/2/3.log`.*

## Comprobado
- **M5-1:** todo apagado, y R encendido con ruido 0 → **bit a bit** igual que el r4. ✔
- **M5-2 (C):** pasivo imposible en 7 de 8, como estaba previsto. Solo es posible g_Na 30 a 50 pA con la variante ×0,5. No se toca nada. ✔
- **M5-3 (R):** la calibración usa la malla congelada con el sha de ruido3.js (τ {20…80} × θ {0…90°}). σ sale de escalar la sd de D6, y el χ² se hace con las autocorrelaciones de D6 y la sd de D13. **Nada de D9/D10 ni de R1.** ✔
- **Declaración de independencia del ingeniero** (no ha abierto el examen): aceptada. ✔

## Decisiones (las tres condiciones)
1. **Conductancias negativas: PERMITIDAS, sin recortar.** Es lo que pedí: la media no se mueve. **Sobre el criterio:**
   - el criterio total (3σ = 2,40 nS < fuga de las ramas 3,49 nS) es necesario, pero **no basta**;
   - la conductancia es LOCAL: en el peor compartimento, 3σ·peso/fuga local = 4,4. Ahí, la conductancia total cae por debajo de cero una parte del tiempo, y eso no es físico;
   - **Decisión:** no se cambia nada, porque recortar o reponderar sería otro diseño, es decir, otra ronda. Pero el banco calcula, con la calibración final, **qué fracción de compartimentos (en capacidad) y qué fracción del tiempo** quedan con conductancia total negativa. La entrega dirá en la lista de ⚪: «ruido sináptico no físico localmente en X % de la membrana».
   - Si X pasa del 10 % de la capacidad de las ramas, se dice en primer plano.
2. **Bordes de la calibración:** el mejor punto es **θ 90° (solo GABA) y τ 20 ms, los dos en el borde** de la malla congelada, con χ² 6,85.
   - Por la adenda 10, se informa y no se amplía: ampliar sería una ronda nueva.
   - Hay que decirlo así: «el ajuste empuja a un ruido solo inhibidor y más rápido que la malla; la forma ACh + GABA no la piden los datos».
   - Es un resultado, no un fallo del montaje.
3. **La 3C de 5 semillas que corrió el ingeniero** (1–2 disparos) es informativa. No elige nada, porque la malla y la calibración ya estaban congeladas. Pero, como en la ronda 4, queda anotado que el ingeniero la ha visto. El banco repite la calibración igual.

## Visado
**MONTAJE OK ronda 5** (con los sha de arriba). Condición para la entrega: la fracción no física local (decisión 1) y los bordes (decisión 2).

**Adenda 10b (sha f4200c0b, 14:52): de acuerdo.** R compite marcado «no físico en local ⚪», con la fracción calculada por el banco; no se excluye, porque eso sería cambiar la regla viendo la prueba. El ×0,5 de C es solo informativo: si la densidad fijada no pasa el pasivo a 40/50/60 pA, C y RC quedan fuera.
