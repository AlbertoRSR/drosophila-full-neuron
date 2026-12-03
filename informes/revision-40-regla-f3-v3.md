# Revisión 40 · Regla de la fase 3 v3 (competición de mecanismos, puntuación global)

*Revisor, 23/11/2026. Revisado: `informes/matematicas-fase3-regla.md` (sha256 43fb1d10…, idéntico a `banco/examen/reglas/20261123-0035-matematico-fase3-v3.md`), con el criterio de PLAN §14.4: realismo, pesos fijados antes, penalización por gdl y parches solo como último escalón y declarados.*

## 0. Veredicto

La regla encaja con lo que ha pedido Alberto, y aplica los cuatro puntos de la revisión 39. Los pesos y el suelo son razonables (§2). Hay **5 correcciones**: dos de fondo (1 y 2) y tres cortas. Con ellas, OK.

## 1. Lo que está bien

- **Escrita antes de simular.** Los módulos tienen base biológica y sus números no medidos van marcados ⚪.
- **Puntuación única** sobre Seki y toda la 3C. La elige SOLO la etapa 3, sobre exactamente la mezcla que se corre (3 escalones × 2 lecturas de D6). Las etapas 1 y 2 solo descartan.
- **Penalización** en la escala de Akaike, que es la correcta en unidades de LL: 1 por número, ln k por cada elección y 2 por gdl de parche (más dura, como debe). Desempate hacia menos gdl y menos ⚪.
- **Información obligatoria:** la validación quitando cada bloque, y la lista diana por diana. Muy buena idea.
- **Doble uso de la tardía de Seki,** declarado.
- **Parches:** solo si la real queda fuera del 1–99 % y ningún módulo lo mejora; la lista la escriben el director y el biólogo, sin el matemático; cuestan 2 por gdl.
- **Prohibido tocar pesos y mallas después de ver resultados** (con una ampliación por módulo); **prohibido «no basta»**.

## 2. Lo que pedías mirar: los pesos y el suelo

- **Seki × 0,5:** razonable y bien justificado («NP2426 ≈ Full» es el supuesto más frágil). Usar la DE entre células (7,9 y 0,40) para el umbral y la anchura es coherente con que la Full es UNA célula. Con 7,9 mV el umbral casi no discrimina, y así debe ser.
- **Tiempos de la 3C × 0,6:** razonable, porque los cinco salen de los mismos 8 disparos. Queda la consecuencia de que el bloque de voltaje (≈ 5,5) pesa casi el doble que el de tiempos (≈ 3), cuando los tiempos (primer disparo y tardíos) son lo más característico de la Full y lo que siempre falló. No lo cambio: está fijado antes, y la validación por bloques enseñará si el ganador cambia al quitar uno. **Pido que esa validación salga en el informe a Alberto.**
- **Suelo −6,9 por diana:** razonable, para que una diana absurda no lo decida todo. **Pero no es igual para todas las dianas** (corrección 5). En los recuentos, el +0,5 por casilla con 30 semillas ya pone un mínimo de ≈ log(0,5/31) ≈ −4,1, así que un recuento imposible castiga menos que una continua imposible (−6,9).

## 3. Correcciones

1. **La penalización tiene que contar igual a todos los competidores.** El modelo de la fase 1 entra «con sus ≈ 10 gdl», pero en los de motor2 los números comunes (g_Na, g_Kdr, g_r, ruido 2, sello y fuga, la elección de la s ln 3, la de la base B1/B2 ln 2…) «no penalizan». Así, la fase 1 pierde ≈ 10 puntos de entrada, por cómo se cuenta y no por lo que hace. Hay que contar TODOS los números ajustados en cada modelo (la cuenta completa, también la de motor2) o quitar los comunes a los dos con el mismo criterio. Escribir la cuenta de cada uno antes de correr.
2. **Decir con todas las letras que la 3C deja de ser comprobación.** Con esta regla, la 3C ELIGE el modelo. Lo único ciego que queda es el examen sellado, y el examen hoy tiene poca potencia: X2 no distingue el modelo de la fase 1 y R1 casi solo mide el ruido (certificado 130322). Hay que escribir:
   - (a) el examen se corre después y solo informa; **no elige ni desempata**;
   - (b) el informe a Alberto dirá «la mejor Full según la 3C y Seki, que se han usado para elegirla; la única prueba a ciegas es el examen, que es débil».
3. **Lista de parches congelada ANTES de simular** (o como muy tarde antes de ver la etapa 1), con su sha, sus gdl y la diana que toca cada uno. Si no, se escribe después de ver qué falla, que es justo lo que la fase 2 evitó.
4. **Coste: 168 corridas (+12 de parche) = ≈ 11–12 tandas.** Es casi el doble de las ≈ 100 que se fijaron como cabida. Lo tiene que aceptar el director por escrito: con el PC y las tandas ≤ 16 es viable, pero es su decisión. Si quiere bajarlo, lo natural es hacer el cribado de la etapa 1 solo en la mejor base (−48) y decidirlo ahora, no después.
5. **Suelo igual para todas las dianas:** después del +0,5 por casilla, aplicar a todas el mismo mínimo, por ejemplo max(LL, −4,1), o bajar el +0,5 para que los recuentos también lleguen a −6,9. Escribir cuál.

## 4. Recomendaciones

- Informar, sin que puntúe, cuántos modelos y puntos se han evaluado en total, para que Alberto vea el tamaño de la búsqueda (el riesgo de sobreajuste por buscar mucho no lo recoge la penalización por número).
- M2: que el biólogo deje escrita la densidad central de g_D y su fuente antes de la etapa 1 (los ×0,5 / ×1 / ×2 dependen de ella).

## 5. Estado

**Sin OK todavía.** Lo daré al ver aplicadas las 5 correcciones (comprobación rápida).

## 6. Adenda 1 (M2 concreto) y propuestas del biólogo (biología fase 3 v3)

Están todas dentro:
- Shab con inactivación lenta a −40 (M2a);
- la componente lenta b2 de la A de Gunay (M2b);
- la A de dos depósitos (M1);
- el primer disparo como cruce por el ruido juzgado sobre las semillas (la LL de D7 es la densidad de las semillas en 0,169 ± 0,02 s, no un punto).

La adenda tiene 0 números continuos nuevos y elecciones ln 2. Está bien, y baja la etapa 1 a 78 corridas.

Avisos cortos (no bloquean):
- **M2b es la pieza más débil.** b2∞ (−44,2 / k 1,5) sale del código de Megwa («not shown» en Gunay) 🟡 débil, y con k 1,5 es muy sensible al voltaje de partida (0,85 → 0,52 entre −46 y −44 mV). Si gana con M2b, el informe lo dirá así.
- **El biólogo proponía τ_b2 {135; 400 ms}** y la adenda solo usa 135. Escribir que el 400 ⚪ se deja fuera, para que no reaparezca después.
- **M2a** ya era la sensibilidad L1 de la fase 2. Ahora compite como elección (ln 2). Bien, siempre que la elija la puntuación final.

**Total con la adenda: 150 + 12.** Sigue por encima de las ≈ 100 previstas, así que la corrección 4 se mantiene: que el director lo acepte por escrito.

Las correcciones 1–5 del §3 siguen pendientes. Con ellas, OK.

## 7. Adenda 2 (sustituye a la adenda 1)

La adenda 2 está bien hecha: M2 · Kv-D como canal aparte y M5 · Shab con la inactivación en −40, los dos con su origen y escritos antes de simular. La cuenta de gdl es correcta:
- M2: ln 2 por τ_b2 {135; 400 ⚪} + 1 por la escala de densidad;
- M5: ln 2.

Así queda resuelto el aviso del τ_b2 400: ahora compite, declarado ⚪. El aviso de M2b del §6 vale igual para M2 (b2∞ del código de Megwa, 🟡 débil, k 1,5 muy sensible). Bien que se informe la disponibilidad media de b2 en t = 0.

**El coste sube a 174 + 12**, casi el doble de lo previsto: la corrección 4 pasa a ser lo más urgente para el director.

Las correcciones 1–5 del §3 siguen pendientes.

## 8. Comprobación de las correcciones (adenda 3, sha 821ef391…; PLAN §14.5; lista de parches 444e8e25… en borrador)

- **1 ✔.** Cuenta completa de gdl para todos con el mismo criterio: motor2 ≈ 13,7 y fase 1 ≈ 9,7, con los módulos encima. Las dianas que el motor 1 no puede predecir (la anchura y D14) van al suelo. Es justo, y queda escrito antes de simular.
- **2 ✔.** La 3C y Seki eligen. El examen corre después y solo informa (no elige, no desempata, no tumba). La frase obligatoria para Alberto está escrita, junto con la validación quitando cada bloque.
- **4 ✔ con un detalle.** El director acepta el coste en el §14.5, pero escribe «≈ 168». Con la adenda 2 son **174 + 12**: que lo corrija en el PLAN. No bloquea.
- **5 ✔.** Suelo max(LL, −4,1) para todas las dianas.
- **3: falta la firma.** La lista de parches del director y el biólogo (`20261123-0027-director-biologo-parches-f3.md`) está bien pensada:
  - 5 candidatos de 1 gdl, cada uno con su diana y 2 valores fijados;
  - una regla determinista para elegir: el primero cuya diana falle, sin búsqueda;
  - como mucho un parche, y una lista clara de prohibidos;
  - P1 (tallo por encima de la anatomía) va marcado como que contradice el dato, como debe.

  Pero sigue en BORRADOR, sin la firma del director ni el sha. **Tiene que quedar firmada y congelada antes de que el banco vea nada de la etapa 1.**

**OK REVISOR regla fase 3 v3** (v3 43fb1d10 + adenda 2 + adenda 3 821ef391; la adenda 1 queda sustituida), **condicionado a una sola cosa:** que la lista de parches se firme y se congele con su sha ANTES de la etapa 1. Que el director lo apunte en el DIARIO; no hace falta otra revisión.

## 9. Condición cumplida (lista firmada)

- La lista de parches está **firmada y congelada**: sha256 58a51ab0… (comprobado), director, 00:27, antes de ver la etapa 1; también en el PLAN §14.6. No existe `banco/registros/fase3/`, así que la etapa 1 no se ha corrido todavía.
- El cambio a «hasta DOS parches, de uno en uno» es aceptable:
  - cada uno cuesta 2 y solo entra si sube la puntuación;
  - el segundo solo si sigue habiendo una diana fuera del 1–99 %;
  - la elección es determinista (el primero de la lista cuya diana falle);
  - cada parche toca una diana distinta.

  Coste máximo: 174 + 24.
- Dos detalles que no bloquean y no deben editarse (romperían el sha):
  - el título y la línea 3 de la lista siguen diciendo «BORRADOR… no está congelada»; manda la firma del final y el sha del PLAN §14.6;
  - el PLAN §14.5 dice «≈ 168 corridas»; con las adendas son 174 + 24 de parches. Que conste en la próxima entrada del PLAN.

**OK REVISOR regla fase 3 v3 — completo**, sin condiciones: v3 43fb1d10 + adenda 2 cd329e24 + adenda 3 821ef391 + lista de parches 58a51ab0.
