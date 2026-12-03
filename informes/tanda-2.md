# Equipo Full · Misión 2 · Informe de la tanda 2 (las vías que faltaban) — 27/11/2026

> **Corrección (27/11, 23:27):** con 20 repeticiones, la figura 3C de V9-A da 5 de 6 rasgos, no 6 de 6: dispara 17–18 veces, y el máximo es 16. Además, con la puntuación corregida, A4 no cumple (las neuronas locales en reposo suben a 7,7 Hz, con un tope de 7,4), igual que con todas las Full que callan. Ver P2-79 y P2-82.

**En una frase:** ya tenemos una Full que cumple por primera vez los 6 rasgos de la figura 3C de Barth-Maron (el registro de referencia de la neurona real). En la red está callada en reposo y su frecuencia de disparo media con olor cae en el rango pedido. Le faltan dos cosas: que cada neurona responda parecido (ahora unas callan y otras se pasan) y que la respuesta al olor se mantenga en el tiempo. Las dos dependen sobre todo de la entrada que la red le da a la Full, no de la neurona.

## El mejor candidato: V9-A (el freno por uso del sodio), con fuerza K 70
| Exigencia | Resultado | ¿Cumple? |
|---|---|---|
| A1 · callada en reposo en la red | 0 Hz en 80 de 80 casos (4 neuronas × 20 repeticiones) | ✓ |
| A2 · frecuencia de disparo con olor, 82–100 Hz | media 84,8 Hz con 20 repeticiones | ✓ por la media |
| | neurona a neurona: 27 de 80 callan y 44 pasan de 100 | ✗ |
| A3 · la respuesta se mantiene (≈ 12 Hz a 0,3 s) | la ráfaga dura menos de 0,1 s | ✗ |
| A4 · el resto de la red sigue sano | dentro de márgenes | ✓ (provisional) |
| B · figura 3C (6 rasgos) | 6 de 6 con 3 repeticiones y 15 disparos (la real, 8); falta confirmarlo con 20 | ✓ al cribar |
| C · dentro del rango de las 7 Full de Salman | dispara de más con corriente fuerte (13–23 disparos frente a 0–4) | ✗ |

## Qué se ha hecho (≈ 300 simulaciones en la copia de la red; la red real no se ha tocado)
- **Vías probadas y cerradas, cada una con su frase de lo que no ha salido:**
  - más potasio (V1);
  - la zona de disparo en bandas (V2);
  - el sodio desplazado (V3);
  - la Full sencilla de respaldo (V7);
  - el ajuste automático (V8, 60 simulaciones).
- **Vía nueva, V9.** Salió del choque que veíamos en todas las demás: la neurona que cumple la 3C no responde en la red, y la que responde en la red dispara de más en la 3C. Le añadimos un «freno» que crece con cada disparo. Medimos los registros reales de Salman y quedó claro que ese freno es el sodio que se gasta con el uso, no un potasio activado por calcio. Con él, las 10 variantes probadas cumplen los 6 rasgos de la 3C.
- **La red.** Probamos tres cambios para que la respuesta al olor se mantenga, y ninguno basta:
  - un cansancio más suave de la entrada;
  - devolver a la Full las conexiones pequeñas que la copia descartaba;
  - más disparos en los receptores de olor (descartado con cuentas, sin simular).

  En la neurona real la respuesta se mantiene unos +14,5 mV sobre el reposo (13 neuronas medidas); en nuestra red, +4.
- **Un problema práctico, arreglado.** Tu PC «se desconectaba» cada vez que recogía trabajo. La causa estaba en el servidor: recalculaba las huellas de 229 MB por cada archivo que le pedía el PC. Ahora no hay cortes.

## Qué se ha decidido (detalle en `informes/PLAN-2.md`, P2-63 a P2-76)
- Orden de prioridad A > B > C: el freno V9-A con K 70 es el mejor candidato provisional.
- **Propuesta de cambio en la red** (`entrega/full-v2/propuesta-red.md`): rebajar a 0,4 la entrada de las neuronas locales excitadoras a la Full. Calla la Full en reposo y no estropea la red, pero quita un tercio de la señal del olor. **Recomendamos NO aplicarla a la red real.** Nada se aplica sin tu permiso.

## Revisión
Primera revisión: **OK REVISOR tanda 2**, que obligó a acotar varias frases. **Revisión de cierre: OK, con un bloqueo.** La otra versión del freno (B, un potasio activado por calcio) se había dado por descartada solo con los registros de Salman, sin simularla nunca. Lo aceptamos: se corre ahora (4 simulaciones). Además, la frecuencia media de A2 pasa a contarse como ajustada y no como acierto, y la figura 3C se confirmará con 20 repeticiones (`informes/revision2-tanda2-cierre.md`).

## Qué viene: tanda 3
1. Encontrar qué le da a la Full real su respuesta mantenida. Ya hemos medido las corrientes: no es que la inhibición se la coma. **Le falta excitación sostenida, unos 45 pA.** Ahora se prueba si la conexión desde los receptores de olor se cansa menos, como pasa en las neuronas de proyección.
2. Combinar eso con V9-A y repetir A/B/C/D con 20 repeticiones.
3. Que dispare menos con corriente fuerte, para acercarse a las 7 Full de Salman.
4. Escribir la entrega en `entrega/full-v2/`.

*Detalle: `informes/ingenieria-a3.md`, `informes/matematicas-v8.md`, `informes/biologia-v9.md`, `informes/biologia-meseta.md`, `banco/registros/m2/TABLA.md`.*
