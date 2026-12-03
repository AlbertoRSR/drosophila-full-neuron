# Revisión 32 — Veredicto de H13 e informe final (`informes/FINAL.md`), frase a frase

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Leídos: `banco/registros/h13/veredicto.md` (12 filas y notas), PLAN §12.45–§12.50, `informes/FINAL.md` (entero), y para contrastar mis revisiones 01–31, `matematicas-contabilidad.md` y el estado del motor real (sha f9c40173, sin tocar).*

**Siglas:** R = resistencia · A / B / E = potasio activado por calcio / KCNQ / Shaker · NaP = sodio persistente · ⚪ = supuesto · 🟢 = medido.

---

## 1. Veredicto de H13 — **bien dicho**
Lo he comprobado en la tabla: 1 de 12 (g 0,225 · DUM · 2,33 s, tras la repetición única) y 0 de 4 en la sub-malla central (umbral de «se apoya»: 2 de 4). La deriva mejora (DD +0,17…+0,61 con DUM, frente a +0,9…+1,8 sin NaP), pero D9 se queda en 0–1 (real 4) y D11 en −20 (real −17,6). La biestabilidad con Wang y g ≥ 0,45 está declarada. ✔ Con esto, cerrar la fase con el informe de atasco es lo que manda MISION §9 y lo escrito en §12.45. ✔

## 2. Informe final: lo que hay que corregir

### 2.1 Frases que van más allá de los datos

| Dónde | Dice | Problema | Debe decir |
|---|---|---|---|
| Veredicto | «atasco por falta de datos, no por falta de trabajo» | Hay una segunda explicación que no se nombra: **el generador de disparos del motor es de umbral** (no tiene corriente de sodio transitoria; F y C son abstracciones del umbral). La ráfaga de Seki, el primer disparo y los disparos sueltos podrían necesitar un generador más realista, no solo más datos. El aviso estructural del ingeniero (§12.32) va en la misma línea | «atasco por falta de datos **y, posiblemente, porque el generador de disparos del motor (por umbral) es demasiado simple para esta célula**; no por falta de trabajo» |
| Sólido | «Resistencia de cuerda ≈ 613 MΩ a 50 pA (margen −7 %)» | **No es sólida:** depende del escalón de 50 pA ⚪ (con 40/60 pA sale 768/510; lo sólido es R × I), del reposo −63 (dato de entrada) y de la deducción ⚪ del sello | Pasarlo a «calculado con supuestos»: «el producto R × corriente es sólido; la R (510–768 MΩ) depende de la corriente, que no está en la figura» |
| Sólido | «Pieza A: 2–3 nS» | Sale de la clase de Seki (lo más frágil), con un margen optimista (DE con n = 4), **y la comprobación tardía falló: una sola A no da a la vez la frecuencia inicial y la tardía**. No es «sólido» | Moverla a «calibrado pero frágil», con ese fallo dicho |
| Sólido | «subida rápida… **casi seguro** no es un error del aparato» | Probabilidad sin base cuantitativa; se apoya en la práctica de OTRO artículo del mismo laboratorio | «**probablemente** no es un error del aparato (según la física y la práctica del laboratorio de Wilson); no demostrado» |
| Sólido | «**la neurona real** se frena a dos velocidades; el umbral de Seki sube ≈ 13 mV» | Es la población de Seki (media de 6 células, NP2426_class1), no la Full | «las células de Seki se frenan a dos velocidades…» |
| Sólido | EK −97,9 y −84,9 | Nernst con una temperatura supuesta (22 °C ⚪) | Añadir «con 22 °C supuesto» |
| Tabla | H10 «Imposible físicamente» | Solo con estas tasas y sucesos independientes | Añadirlo |
| Cómo hemos trabajado | «Cada regla de decisión está guardada con su hora **antes de medir**» | No siempre: varias se reescribieron tras ver resultados (H8 v3 con 160 registros fallidos ya escritos; patrón de Seki v2 tras la v1; A v3→v6d; la regla de Ra se apartó), todo declarado (matemático §2.8) | «… y cuando alguna se reescribió después de ver un resultado, quedó escrito y explicado (H8 v3, A v3–v6d, regla de la pipeta)» |

### 2.2 Avisos vigentes que faltan en «Lo que NO es sólido»
1. **Origen del ruido sin resolver:** el ruido de la meseta sigue siendo una corriente con memoria PROVISIONAL (OU). La red cae por física, la fuga de potasio cae, y el sodio no domina. R1 sigue sellada.
2. **τ 66 ms prestada** de otra neurona (MBON-α3) ⚪ (decisión de Alberto).
3. **La fuga del sello es una deducción ⚪** (la de Alberto), y con la NaP el sello necesario cambia de 1,5 a 2,8 GΩ: depende de la hipótesis.
4. **El error de la pipeta (±1,5 mV)** se apoya en que Barth-Maron compensara como Gouwens y Wilson ⚪.
5. **Cuentas de grados de libertad:** ≈ 10 cantidades fijadas mirando datos (el primer disparo, D7, se usó como calibración). Por eso «8 de 15 comprobaciones» no significa lo que parece.
6. **Decisiones de Alberto que el equipo ha cambiado con datos**, en una lista: A × 0,5 (≈ 4 nS) → 2–3; R 630 → derivada (613 de cuerda a 50 pA); B ≤ 10 % → B fuera (0,125 al lado); C «c 1,35» → C absoluta como variante; E en toda la membrana → solo en la parte cercana. MISION §3 pide contárselo.

### 2.3 Tabla de hipótesis
- H8: añadir «y solo en el borde del margen de Seki».
- H13: «mejora la **deriva** de la meseta (sigue sin llegar a plana), pero no da la ráfaga ni los disparos tardíos; con algunos valores la célula se vuelve biestable».
- Falta una línea: «**ráfaga inicial de Seki**: ningún mecanismo con datos la da (calcio T descartado; diagnóstico: A la frena)».

## 3. Propuesta para el motor real — **«no cambiar el disparo» es prudente; los puntos 1 y 2, tal como están, NO**

- **«Recomiendo NO cambiar todavía el comportamiento de disparo»:** correcto. ✔
- **Punto 1 (R pasiva ≈ 600 MΩ): QUITAR o cambiar.** 600 frente a la 630 actual es un cambio del 5 %, menor que la incertidumbre del propio dato (510–768 según la corriente ⚪, y −7 % por la pipeta). No hay base para decir que 600 es mejor que 630, y la 630 es decisión de Alberto. **Lo que sí tiene base** es corregir los **errores de aplicación** que el equipo encontró y que siguen en el motor real (el real no se ha tocado):
  - B y E escalados con 1/R (E queda ≈ × 1,9 de lo medido; revisión 01);
  - la doble inactivación de F y C con `dibujar` (prueba 11).

  Son arreglos con dato y con prueba de igualdad, no ajustes. Aun así cambian la red, así que van con la comprobación de red (reposo ≈ 0 Hz; olor 84–100 Hz) antes de tocar nada.
- **Punto 2 (A 2–3 nS): QUITAR de la propuesta.** Tres razones:
  1. Sale del supuesto más frágil (NP2426_class1 ≈ Full).
  2. Su propia comprobación tardía falló (una sola A no da las dos frecuencias): el valor compensa una adaptación lenta que falta.
  3. **Se calibró dentro de la configuración del equipo** (umbral calibrado con Seki, C absoluta, A/B/E en nS, rTotal, segmento…), que no es la del motor real. Un valor calibrado dentro de una estructura no se puede trasplantar a otra estructura.

  Se puede contar como resultado, pero no proponer como cambio.
- **Punto 3 (nada de la red):** ✔.

## 4. Veredicto
**El FINAL puede enviarse tras estas correcciones:**
- las 8 frases de 2.1;
- los 6 avisos de 2.2;
- las 3 líneas de la tabla de 2.3;
- la propuesta: quitar los puntos 1 y 2 y, en su lugar, ofrecer los arreglos de errores de aplicación (1/R y `dibujar`), con su prueba de igualdad y la comprobación de red, para que Alberto decida.

Con eso, el informe dice lo que los datos respaldan y nada más.
