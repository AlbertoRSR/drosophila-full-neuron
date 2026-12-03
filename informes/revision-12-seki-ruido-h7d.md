# Revisión 12 — PLAN §10.15–§10.16: prueba de Seki para H7b (¿con o sin pluma?) e hipótesis H7d

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Leídos: PLAN §10.15–§10.16, `figuras/seki2D_ruido.md`, `lecturas/h7-ruido-crece.md` §6–§7 (la previsión y la regla escritas antes de medir).*

**Siglas:** sd = desviación típica · D6 = ruido de la meseta de la Fig. 3C · pluma = grosor del trazo de la Fig. 3C (elipse de 28,7 ms × 0,36 mV, que suaviza el ruido) · H7b = fuga de potasio ruidosa · H7c = ruido de la red (sináptico) · H7d = amplificación cerca del umbral por sodio subumbral · NaP = sodio persistente.

---

## 1. ¿Con pluma o sin pluma? — **Con pluma es lo correcto**, pero la ventana importa

**El método tiene que ser el mismo en la previsión y en la medida.** La previsión de H7b para Seki (1,0–1,6 mV) se hizo **escalando D6 = 1,71 mV** (`h7-ruido-crece.md` §7: sd ∝ |V − EK|·R·…). Y D6 es una sd leída a través de la pluma de la 3C. Así que la previsión está en «unidades de pluma»: es lo que se vería si Seki se dibujara con la pluma de la 3C. Compararla con la sd de Seki SIN pluma mezcla dos lecturas. Además, favorecería a H7b, porque la pluma baja la sd (en Seki, 0,61 → 0,45).

Si se quiere comparar sin pluma, hay que quitar la pluma también de la previsión. El ruido «verdadero» de la 3C es mayor que 1,71, así que la previsión sin pluma SUBE (con el factor de Seki, 0,74, sería ≈ 1,4–2,2 mV). **En las dos comparaciones coherentes, Seki queda 2–3 veces por debajo de lo previsto.** La lectura «sin pluma, 0,61–0,71 → marginal» compara una medida sin pluma con umbrales puestos en unidades de pluma: no vale.

**Pero la ventana sí cambia el veredicto con la regla del §10.15:**

| Ventana de Seki +30 pA, con pluma | sd | Regla (≤ 0,6 descartada; ≥ 1,0 sigue) |
|---|---|---|
| 2.ª mitad, 1,5–2,9 s (la que usa el §10.16) | 0,45 | descartada |
| Meseta larga, 0,45–2,9 s, con su deriva | 0,78 | marginal |
| Meseta larga sin deriva (estimación mía: 0,78 × 0,71/0,90) | ≈ 0,62 | en el borde |

- La regla decía «tramos sin disparos» y no fijaba la ventana. **Quedarse con la 2.ª mitad, que es la más favorable a descartar, después de ver los números, no vale como única base.**
- La ventana comparable a D6 es la **meseta larga** (D6 es la meseta 0,3–5,5 s sin quitar deriva). Para saber si hay que quitar la deriva en Seki, hay que saber si la meseta de la 3C tiene deriva parecida. **Pido al lector dos números: la deriva (mV/s) de la meseta de la 3C y la sd de Seki +30 pA en la meseta larga, con pluma y sin deriva.**

**Veredicto: H7b DESCARTADA, pero por dos patas, no por el 0,45:**
1. **Física de los canales medidos (independiente de Seki y de D13):** ORK1, el único canal de fondo de mosca medido, está abierto el 97–99 % del tiempo y da 0,1–0,3 mV (§10.15). Ninguna fuga de potasio medida llega a 1,5 mV.
2. **Seki:** todas las ventanas con pluma (0,45–0,78) quedan por debajo de la previsión más baja (1,0) y la mayoría por debajo de la central (1,4).

El informe debe decir que, con la regla tal cual, la meseta larga da «marginal», y que el descarte se apoya en las dos patas juntas. Lección para las siguientes reglas: **la ventana se fija ANTES de medir.**

Supuestos que podrían salvar a H7b (escribirlos): que la neurona #1 de Seki no sea de la clase de la Full; que la temperatura sea otra; que la figura esté suavizada. El último lo descarta el lector (polilínea con 2,87 ms por columna).

## 2. H7d (amplificación cerca del umbral por sodio subumbral) — **se acepta escribirla, con cuatro condiciones**

Es una hipótesis razonable (Jacobson 2005 en mamífero), escrita antes de probarla y refutable. Pero:

1. **Seki ya está gastada para H7d.** H7d nace de ver que en Seki el ruido crece ×1,8 de +30 a +50 pA. Y su predicción «se acelera/oscila» coincide con lo que ya se ve en las autocorrelaciones de Seki (negativas a 57–95 ms: −0,20 y −0,39 a +50 pA). Ninguna de las dos cosas puede comprobarla. Las comprobaciones posibles son R1 (sellada) y otra figura que nadie haya mirado.
2. **Es una pieza nueva con mandos.** El motor no tiene corriente de sodio por debajo del disparo: es de umbral. NaP necesita al menos su conductancia, su V½ y su pendiente. Sin datos de mosca (encargo al investigador), son ⚪ sin origen, y no se pueden calibrar con D6 ni con Seki a la vez. Si no aparecen datos, H7d queda escrita y SIN probar.
3. **Cambia la I(V), y con ella todo lo construido.** Un sodio que conduce por debajo del umbral cambia la R en la meseta, el sello no lineal, D1, ΔV y D3, y también los tiempos de disparo (D7–D10). Si entra, se rehace la cadena entera (sello → ruido → umbral → A), con la misma regla de no mirar D7–D10.
4. **Tensión con la Full:** la meseta de la Full (−23,6) está POR ENCIMA del umbral efectivo de Seki (≈ −35 corregido) y allí F y C tienen el sodio muy inactivado. Antes de probar hay que escribir qué predice H7d a −45 y a −23,6 mV con esa inactivación. Si el sodio está inactivado en la meseta, H7d predice que el ruido de la Full CRECE poco o nada de −45 a −23, que es lo contrario de lo que se ve.

## 3. Lo que queda

- **H7c (ruido de la red) + H7d**, no excluyentes. Ninguna se elige con D13 (gastada), con D6 (calibración) ni con Seki (gastada para H7d).
- **R1 sigue sellada** y es la única comprobación limpia que tenemos. Antes de abrirla, cada variante debe dejar escrita su previsión numérica de sd y de autocorrelación a −61 mV.
