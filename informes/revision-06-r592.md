# Revisión 06 — PLAN §7: R total 592 MΩ y barrido del escalón

*Revisor del Equipo Full, 21/11/2026, 23:28 (hora del servidor). Solo lectura. Leídos: PLAN §7, `dudas/D-20261121-2304-director.json` (respondida por Alberto) y `D-20261121-2325-director.json`, `banco/*.js`.*

## 1. Responsabilidad mía en el 592
El 592 MΩ que Alberto ha elegido salió de mi cuenta de la revisión 01 (meseta −24,4, que luego resultó ser el borde inferior del trazo). La duda D-2304 lo cita como «cálculo del revisor». Ya lo corregí en la revisión 03 §1.4. La decisión de Alberto está en vigor y se aplica tal cual; la duda nueva D-2325 le da el dato corregido.

## 2. ¿Refleja bien la duda D-2325 mi corrección? — Sí, con una precisión
- Bien: «borde de abajo (−24,4) frente al centro del trazo (−23,4)», «2–4 %», «≈ 0,5–1 mV de meseta», «menos que el ruido», «mientras no contestes, 592».
- **Precisión:** con la regla de lectura YA adoptada en todo (mitad del trazo en D3 **y** D1 = −45,0, PLAN §5.2) sale **605 MΩ**, no «≈ 610 (605–619)». El 619 era con D1 = −46, que ya no se usa. Si se pregunta por coherencia de una sola regla, el número es 605. Con 592 la meseta del modelo queda ≈ 0,5 mV por debajo de −23,4 (cuenta: 0,714 × 592 = 423 MΩ efectivos → 21,1 mV sobre −45,0 → −23,9).
- No hace falta editar la duda (es del director); basta con anotarlo si Alberto pregunta.

## 3. ¿Está 630 sustituido por 592 en todos los bancos?
| Archivo | Estado |
|---|---|
| `banco/banco_full.js` | ✔ `R: 592`, `vfuga −45,0`. El comentario de la l. 12 aún dice «VFUGA (−46)» (solo el texto). |
| `banco/banco_seki.js` | ✔ toma R de `banco_full.js` (comentario actualizado a 592). |
| `banco/calibrar_ruido.js`, `diag_ruido.js`, `pluma_comparar.js` | ✔ toman la configuración de `banco_full.js`. |
| `banco/comprobar_p30.js` | 630 a propósito: replica la prueba 30 tal como fue. ✔ correcto. |
| `motor/prueba_segmento.js` | 630 en las pruebas unitarias del motor: no importa (prueban fórmulas). ✔ |
| Motor | no tiene R por defecto. ✔ |

## 4. Problemas
1. **R × I no está atado en el código.** `PASO` y `R` son dos variables sueltas: quien ponga `PASO=40` y olvide `R=740` corre una configuración que no respeta la meseta. **Exijo** que el banco calcule R = 592 × 50 / PASO salvo que se pase R a mano, o que aborte si R × PASO ≠ 29 600 (± redondeo). Valores: 40 → 740 · 50 → 592 · 60 → 493,3 MΩ ✔ (cuenta comprobada: con el sello Rs = 2,5 R, la R efectiva es 0,714 R y la subida es proporcional a R × I).
2. **La configuración por defecto del banco sigue siendo la antigua (rho «× 1/R»), y ahora con R 592 eso ya no da lo decidido:** A × 0,5 → 2,5 × 1000/592 = **4,22 nS** (decidido: 3,97 nS fijos); B × 0,1 → 0,25 nS (decidido: 0, o 0,125 al lado); E de uso → 0,6642 × 1000/592 = **1,12 nS** (decidido: 0,5535). Y no usa `rTotal`. Repito la condición de la revisión 04: **no calibrar ni puntuar nada nuevo sin el archivo CONFIG corregido** (A.nS, B fuera / B.nS 0,125, E.nS 0,5535, rTotal {R: 592·50/I, Ipaso: I, Vsello: −45,0, mantener: 'tau'}).
3. Con `rTotal`, el R de la membrana que se da al motor es la TOTAL (592) y el motor la sustituye por la pasiva (≈ 592 con B = 0; ≈ +5 % con B 10 %, según la prueba (7) del técnico). El sello del banco (`FUGA`) se calcula con la R total: correcto, es lo que hizo la deducción.
