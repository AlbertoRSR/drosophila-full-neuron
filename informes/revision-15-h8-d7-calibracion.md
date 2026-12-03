# Revisión 15 — PLAN §11.6 (H9, Seki −13,8) y §11.7 (H8: D7 como CALIBRACIÓN entre curvas medidas)

*Revisor del Equipo Full, 22/11/2026, urgente antes de que corra el banco. Solo lectura. Leídos: PLAN §11.6–§11.7, `banco/examen/reglas/20261122-005344-director-H8-variantes.md` (hora 00:53:44, antes de cualquier corrida de H8), `lecturas/sodio-disponibilidad.md`, `lecturas/ljp-seki.md`.*

**Siglas:** D7 = primer disparo (0,169 s) · CAL / COMP = diana de calibración / de comprobación · F = inactivación rápida del sodio (V½ = Vi, pendiente = ki, subida del umbral = ka) · C = inactivación lenta · LJP = potencial de unión líquida · ⚪ = supuesto.

---

## 1. §11.6 H9 tumbada, Seki −13,8 — **APROBADO**
- El −13 de Barth-Maron está medido 🟢 (Gouwens y Wilson 2009, misma pipeta). Henderson se equivoca en valor absoluto (17–18), pero la DIFERENCIA entre baños (+0,76…+0,80 mV) es robusta frente a todos sus supuestos. Usar «medido + diferencia calculada» es lo correcto. ✔
- H9 cae por su propio criterio, escrito antes (−13 ± 2). ✔ Solo se rehace el margen del umbral base de Seki (≈ 0,8 mV). ✔

## 2. §11.7 H8: D7 como calibración — **OK: es una calibración legítima, no un parche, con 6 condiciones**

Por qué es legítima (MISION §2: «calibrar un valor con UNA diana medida, declarada ANTES»):
- **Una sola diana, D7**, declarada en un archivo con hora (00:53:44) antes de correr. En ese paso el banco solo imprime D7. ✔
- **Conjunto CERRADO y discreto de curvas medidas** (Wang 2013, Olson 2008, Lin 2009, Lin 2012), no un número que se mueve. ✔
- **Cada variante se aplica entera y de forma coherente:** rehace su umbral de Seki y, si gana, toda la cadena. ✔
- **Las COMP que quedan son exigentes y no dependen solo de D7:** pausa de 1–2 s, D10, D11 (−17,6 sin disparar), D16 y D15. ✔
- **Si no pasa ninguna, H8 cae; si pasan varias, se informan todas.** ✔

Lo que hay que reconocer por escrito: el conjunto cubre una subida del umbral a −45 de **3,5 a 26 mV**. Con tantas opciones a lo largo de todo ese intervalo, D7 está calibrando en la práctica **una cantidad continua: la disponibilidad del sodio a −45**, solo que en escalones medidos. Es legítimo, pero cuenta como **una CAL de un grado de libertad**, y D7 queda gastada para siempre. Hay que escribirlo así en el informe a Alberto: «el primer disparo se ha usado para fijar cuánto sodio queda disponible a −45; no prueba nada».

**Condiciones (añadir a la regla ANTES de correr):**
1. **Malla entera, sin elegir dentro.** La admisibilidad se mira en cada combinación (variante × k 4/7,5 en Lin 2009 y Olson × umbral base de TODO su margen de Seki × A 1/3,97/8). Una combinación es admisible si D7 pasa con el criterio de siempre ([p5 − 0,02, p95 + 0,02] de 30 semillas). Se informan TODAS las admisibles, y las COMP se puntúan en todas ellas. No vale quedarse con «la que mejor da D7».
2. **k 4 y 7,5 (Lin 2009, Olson):** k no está publicado; los dos extremos son ⚪ y se informan los dos. Ninguno se elige por las COMP.
3. **Sostenimiento a −45:** se fija YA en 8 s (como la línea base) y se da también el equilibrio completo como información. La admisibilidad se decide con los 8 s y no se cambia mirando D7. La nota del investigador avisa de que, si la entrada de C a −45 fuera más lenta (τ 10–30 s ⚪), C aportaría menos: es un supuesto que hay que escribir.
4. **Escalón:** la admisibilidad se decide a 50 pA. Antes de dar por buena una variante, se comprueba a 40 y 60 pA. Si a 40 o 60 deja de pasar D7, se informa como «admisible solo a 50».
5. **Ovocito ⚪:** ninguna curva es de neurona de mosca. TEH1 mueve la curva −10 mV, y no se sabe si la Full lo tiene. Debe constar junto a cada variante admisible.
6. **Después de D7, nada más se toca.** Si una variante pasa D7 pero falla la pausa, D11 o D16, H8 explica el retraso del primer disparo y NO lo demás. No se busca otra variante ni otro número para arreglarlo con esas COMP.

**Aviso:** la regla dice «D7 … margen ±0,02 s» para la real, pero no qué estadístico del modelo se compara. Debe ser el criterio de siempre de la tabla v3 (distribución de 30 semillas), no la media.

## 3. Veredicto
- §11.6: aprobado.
- §11.7: **OK REVISOR H8-CAL**, condicionado a añadir los puntos 1–6 a la regla antes de correr (sobre todo el 1, malla entera, y el 6, nada más se toca).
