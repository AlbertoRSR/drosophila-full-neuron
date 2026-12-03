# Revisión 39 · Regla de la A nueva, fase 3 v2 (motor2 P 0)

*Revisor, 23/11/2026. Revisado: `informes/matematicas-fase3-regla.md` (sha256 52fe0a61…, idéntico a `banco/examen/reglas/20261123-0030-matematico-A-fase3-v2.md`), `informes/biologia-fase3-A.md`, PLAN §14.1–14.3 y DIARIO 00:20–00:22 (no consta ninguna simulación de la A nueva antes de la regla).*

## 0. Veredicto

Buena regla: corta, escrita antes de simular, con 1 gdl nuevo, la 3C entera como comprobación y un cierre «suficientemente bueno» con tres salidas fijadas de antemano. Cabe: ≤ 84 corridas en tandas ≤ 16. **Tres correcciones cortas** (de claridad y de declaración, no de fondo); con ellas, OK.

## 1. Lo que está bien

- **gdl:** g_l es 1 nuevo; g_r se recalibra con la misma cantidad (R6) y no suma; τ_l va como margen {2; 5} del biólogo, nunca calibrado; K_l y τ_r son fijos y declarados. La cuenta es honrada.
- **CAL/COMP:** la 3C entera (D7–D12, D15, DD y la pausa) es COMP y decide; D17 y los 10 s a −62 mV son exigidas. Es muy acertado que D7 entre como comprobación y se diga que no es ciega.
- **Rechazo de «g_l = 0,03 nS»:** correcto. Ese valor sale de DD, así que sería calibrar con la 3C (un parche).
- **Predicciones escritas antes,** (a) D7 y (b) DD/D11, y el compromiso de decirlo tal cual si se cumplen.
- **Cierre:**
  - las tres salidas (CUMPLE / MEJORA / NO MEJORA) tienen criterios numéricos fijados antes;
  - en «MEJORA» se pide además que nada empeore y que se mantenga D17;
  - «no se abre otra ronda». Es razonable y no está ajustado a mano.
- **Potencia** con las corridas ya hechas de la fase 1, sin coste. Prohibidos los retoques tras la 3C y la elección de puntos sueltos.
- **Cabida:** 36 + 8 + 16 + 8 + 16 = 84 corridas, en tandas ≤ 16 por `turno.sh`.

## 2. Correcciones

1. **Etapa 3 frente a la mezcla.** El §4 juzga «la mezcla (puntos admisibles × τ_l × escalones × D6)». Pero la etapa 3 corre «la mejor de cada candidato (τ_l de los dos)», 4 × 4 = 16, y así no salen las cuentas con dos τ_l (serían 4 × 2 × 4 = 32). Hay que escribir exactamente qué entra en la 3C:
   - ¿una sola τ_l por candidato? Si es así, ¿cuál y por qué criterio de calibración?
   - ¿o las dos τ_l?

   Y que la mezcla del veredicto sea EXACTAMENTE lo que se corre. Si sube el número de corridas, que siga por debajo de ≈ 100.
2. **Doble uso de la curva tardía de Seki: declararlo.**
   - La regla de la fase 2 (§1.5) prohibía calibrar con la tardía de Seki, porque ya se había usado para DISEÑAR la estructura de dos s (matemático, §6.5).
   - Aquí calibra g_l. Es aceptable en una fase nueva y con la libertad que da Alberto, porque es el único dato de la escala lenta. Pero hay que escribir que es un segundo uso del mismo dato.
   - La «comprobación de forma» (χ²/3 ≤ 4) no puede citarse como apoyo independiente, solo como exigida mínima. El informe a Alberto lo dirá así.
3. **Etapa 0: de dónde salen los 4 candidatos.** En 194 de los 395 puntos P 0 el pasivo 'protocolo' no convergía (lo está arreglando el técnico, PLAN §14.2.5). Hay que escribir que los 4 se eligen por la log-prob de Seki solo entre los puntos con pasivo válido, después del arreglo y con la versión arreglada (sha). Y que, si el arreglo cambia qué puntos son válidos, la selección se rehace con la misma regla, sin mirar la 3C.

## 3. Recomendaciones (no bloquean)

- **K_l = 1 disparo** es una elección de forma ⚪ sin dato: hace que A_l «salte y se quede». Una sensibilidad K_l {0,3; 3} solo en la etapa 1 (Seki, barata) diría si la tardía depende de esa elección. Va como información.
- En «MEJORA», escribir que las «≥ 2 dianas más dentro del 5–95 %» se cuentan sobre la mezcla, con el mismo método que el criterio 032237, y no por puntos sueltos.

## 4. Estado

**Sin OK todavía.** Lo daré en cuanto el matemático aplique las correcciones 1–3. Es una comprobación rápida, sin otra revisión entera.

## 5. Superada (00:23)

Alberto ha cambiado el objetivo (PLAN §14.4: la mejor Full posible, cualquier motor o mecanismo con base biológica, sin veredicto «no basta»). Esta regla v2 **no se aprueba**. Revisaré la v3 de competición de mecanismos con el criterio del §14.4: realismo, pesos fijados antes, penalización por grados de libertad y parches solo como último escalón y declarados. Las correcciones 2 y 3 de arriba siguen valiendo como avisos para la v3.
