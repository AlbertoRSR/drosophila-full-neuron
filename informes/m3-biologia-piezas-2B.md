# M3 · 2B · Firmas del biólogo, pieza a pieza

*Cada pieza nueva de la Full física pasa por aquí antes de montarse (roles/biologo.md §1): ¿existe?, ¿qué dato la apoya?, ¿en qué margen? Marcas: 🟢 medido · 🟡 leído de figura · ⚪ supuesto o calibrado.*

## F1 · Rm por clases (soma, cuello y tronco ≤ 66 µm frente al resto), fuga hacia el reposo — 28/11/2026

Propuesta del ingeniero: `informes/m3-f1-membrana.md` (commit 4a369e0). Rm = resistencia de la membrana por superficie.

**Veredicto: FIRMO (A) «F1-S en margen» (cerca 1,0 / resto 50 kΩ·cm²) como pieza ⚪, y (B) «F1-S libre» (0,79 / 383) SOLO como prueba informativa de quitar y poner.**

**¿Existe?**
- Una membrana más conductora cerca del soma que en el árbol existe en neuronas reales, pero no está medida en insectos. En las PN de la mosca, el soma es poco conductor (Gouwens y Wilson 2009 🟢), así que la pieza va **contra** el único dato de insecto. Se declara ⚪.
- A favor: en la célula N4 de Salman, la conductancia que baja la R invierte a ≈ −84 mV corregido (`m3-investigador-salman-pasivo.md` §0.6 🟢, una célula). Es de membrana y de potasio, no de pipeta. Pero el dato no dice **dónde** está. La cercanía al soma es una deducción del árbol ⚪: es la única forma de bajar la R del soma sin hundir la τ.
- Aviso: en los modelos de neuronas de vertebrado, la «derivación en el soma» se ha atribuido muchas veces al daño del electrodo (conocimiento general). Aquí N4 lo hace menos probable, pero no lo descarta para las otras 6 células.

**Margen**
- **Rm del resto, 50 kΩ·cm²:** es lo más alto que probaron Gouwens y Wilson y 2,4 veces la PN medida más alta (8,3–20,8 🟢). ⚪ en el borde. No hay Rm medida en ninguna LN. Admisible.
- **383 kΩ·cm² (B):** de 18 a 46 veces la de las PN. No veo razón biológica de insecto para darla como candidata. Se queda como prueba (¿qué pasa si el árbol casi no tiene fuga?).
- **Rm cercana, 0,8–1,0 kΩ·cm²** (τ de esa membrana ≈ 1 ms, ≈ 1 mS/cm² de potasio de reposo): es alta, de densidad parecida a la de un segmento inicial o un nodo (conocimiento general). ⚪ calibrada.

**Condiciones de la firma (decidido = hecho; las comprueba el revisor)**
1. **Se declara como calibración en `ESTADO-3.md` ANTES de correr:** «Rm cercana y Rm del resto, calibradas con la R y la τ de Salman». Como R y τ de Salman son exigencias del bloque C, **la R y la τ de C salen por construcción y no cuentan como acierto** en `elegir.js` ni en `RESULTADO.md` (MISION §4.3).
2. En `parametros.json` va la etiqueta «conductancia de reposo de la membrana cerca del soma, hacia el potasio y el reposo ⚪; en contra, Gouwens y Wilson 2009 (PN); a favor, N4 de Salman (1 célula)». Su uso es ⚪.
3. **La τ rápida (falla en todas las variantes) solo informa** hasta que se sepa cuánto pone el electrodo. Una fase de 1–3 ms con el 70 % de la amplitud puede llevar parte de la carga de la pipeta o del puente sin compensar (conocimiento general ⚪). No se cambia la geometría (Ri, Cm) para perseguirla.
4. **El choque con la 3C se escribe, no se esconde:** con R ≈ 80 MΩ, R8 de B-fiel falla por construcción (meseta ≈ −37 frente a −23,6 mV). Las Full de Salman (R 46 MΩ de mediana) y la de la 3C (R ≥ 174 MΩ con cualquier corriente del protocolo) no caben en una sola membrana. Es coherente con que las Full de Salman sean menos excitables que las de Barth-Maron (P2-22): **para lo activo manda Barth-Maron; para lo pasivo, Salman** (04-juez-biologo §3.3). Va a `m3-prueba-decisiva.md` como dato de las dos lecturas y a la entrega como supuesto ⚪.
5. La misma membrana va en la red, la 3C y Salman, sin derivación especial (MISION §2.1 C). Así lo propone el ingeniero.

## F2 · Prueba informativa: el sodio solo cerca (20–66,5 µm) frente a toda la zona — 28/11/2026

Propuesta del ingeniero: `informes/m3-f2-sodio.md` §3 (commit 0ab70a4). Membrana A; s∞ −49,5; mismo sodio total (597 nS); Kdr atado; 5 corridas.

**Veredicto: FIRMO la prueba de quitar y poner (informativa ⚪).** Si sale bien y pasa a ser pieza, vuelve a pasar por aquí.

**Dato a favor:**
- En las LN que disparan, Para está «mostly in the primary neurites» (Schenk y Gaudry 2022 🟢).
- En la 7178, el único tramo de neurita principal sin entradas es el de 6–66 µm (`lecturas/geometria-7178.md` l. 70 ⚪).
- Por eso el reparto 20–66,5 µm es, en lo anatómico, **más** fiel que el «repartido» de hoy, no menos.

**Dato en contra:**
- «spike initiation sites are often located far from the soma» en las LN (Schenk y Gaudry, Discusión 🟢; es una frase general, sin dato propio).
- En las PN, el disparo en el soma mide 5–15 mV, y eso indica que no nace cerca del soma (Gouwens y Wilson 2009 🟢).
- Ravenscroft 2020: el sodio está tras la última entrada de dendritas, en otras neuronas.

**Densidad:**
- Na 249 mS/cm² (nS/pF): está en lo alto de lo que se estima para un segmento inicial de mamífero (conocimiento general) ⚪.
- Kdr 623 mS/cm²: atado a 2,5 × g_Na, sin dato ⚪.
- Las dos van como condiciones en la frase de resultado.

**Condiciones:**
1. R6 se juzga **en los dos sentidos**. La real es 29,1 ± 2 mV. Un disparo en el soma demasiado alto (> 35 mV) también va contra un nacimiento cerca del soma: es el argumento de Gouwens y Wilson con las PN. Si sale así, se apunta y no se toma como victoria.
2. En `m3-f2-sodio.md` queda escrito que, con una semilla, A2 y A2-g solo informan.

## F2-(iv) · Firma KCNQ: potasio de reposo en la zona y el cuerpo, 1,6–4,8 nS/pF — 28/11/2026

Propuesta del ingeniero: `informes/m3-f2-sodio.md` §11. Datos: `informes/m3-investigador-lecturas.md` §3. Curvas en el motor: `motor2/parametros-full2.json` l. 360–361.

**Veredicto: FIRMO el KCNQ como pieza ⚪ para la rejilla de F2-(iv), con las condiciones de abajo.**

**¿Existe?**
- dKCNQ es el único potasio de reposo de la mosca con curva medida (Cavaliere y Hodge 2011, Tabla 1, HEK293 🟢). Además, al quitarlo con ARN de interferencia en neuronas de mosca, la excitabilidad sube (in vivo, cualitativo 🟢). Es la corriente M de los vertebrados.
- Hace lo que pide F2-(iv): con V½ −5 y k 15 abre ≈ 2 % a −65 mV y ≈ 7 % a −45, así que da más corriente de salida donde la ventana del sodio de Wang se hace inestable.
- En las LN no hay ni expresión ni densidad medidas (ausencia 🟢, `lecturas/expresion-ln.md` l. 30).

**¿Hay algo mejor con dato en LN o PN de la mosca?** No.
- KvD: no abre en reposo (a⁴ ≈ 2·10⁻⁷ a −45; ingeniero §11).
- Shal y Shaker: están casi inactivados en reposo (Pulver y Griffith 2010 🟢); frenan disparos, no el reposo.
- Lo único medido en el reposo de una neurona central de mosca es una **corriente de sodio de reposo** en las PN: quitar el Na⁺ de fuera hiperpolariza ≈ 10 mV (Gouwens y Wilson 2009, Fig. 8 🟢). Empuja hacia arriba, no hacia abajo: no sustituye al KCNQ. Se apunta para la misión 4 o para la entrega como dato del reposo.
- No hay datos de canales de potasio «de dos poros» ni de Kir en LN.

**Origen y uso de cada número**

| Número | Origen | Uso |
|---|---|---|
| V½ −4,9 mV, k 15,2 | 🟢 Cavaliere y Hodge 2011, Tabla 1 (HEK293, n 5) | ⚪ de origen 🟢: célula ajena, sin las subunidades ni la temperatura de la Full |
| τ de activación 78,6 ms y 1 665 ms | 🟢 ídem, medidas a 0 mV | ⚪ de origen 🟢: se usan a −65…−45 mV, y la τ a esos voltajes no está medida |
| pesos rápida/lenta 0,5 / 0,5 | ⚪ (no publicados) | ⚪ |
| densidad 1,6–4,8 nS/pF (= mS/cm²) | ⚪ sin dato (ausencia 🟢) | ⚪ **calibrada mirando exigencias** (margen de R1 y R2 a −45,3 y A2 en la red): va en «ajustado_mirando_exigencia: sí» |
| reparto zona + cuerpo | ⚪ | ⚪ |
| E_K | el del modelo (−90 en la red; −97,9 en la 3C) | ⚪ (igual que el resto de los potasios) |

**Margen biológico que propongo**
- **Densidad 0–5 mS/cm²** en la zona y el soma ⚪. Por conocimiento general, la corriente M en el soma de neuronas de vertebrado se modela con 0,1–1 mS/cm², y bastante más en el segmento inicial del axón. Por eso 1,6–4,8 está en lo alto, pero dentro. No propondría pasar de 5.
- **V½ entre −23 y −5 mV** (es el margen que dan las medidas de dKCNQ según el investigador, §3). Una V½ más negativa daría el mismo efecto con menos densidad. Si la rejilla queda en el borde de 4,8, se prueba antes V½ −23 con menos densidad que subir más la densidad.

**Condiciones de la firma**
1. Se declara como **calibración** en `ESTADO-3.md` antes de correr: «densidad de KCNQ, mirando R1/R2 y A2». Por tanto, R1 y R2 de B-fiel salen en parte por construcción.
2. **No se compensa la red con la neurona.** Si el KCNQ que da margen a −45,3 apaga A2 (el ingeniero predice A2-r ✗ con 45 · 3,2), se escribe como compromiso de la pieza, no se busca otra densidad mirando la 115447.
3. **Efecto lateral que hay que mirar:** con τ de 79 ms y 1,7 s, el KCNQ también frena el disparo a lo largo de los segundos (adaptación). Puede mover R5 y R7 de la 3C. Si mejora la forma de la 3C, cuenta como predicción solo si no se eligió la densidad mirando R5 y R7.
4. Si sale pieza final, en `parametros.json` lleva la etiqueta «dKCNQ con la curva de HEK ⚪ de origen 🟢; sin expresión ni densidad medidas en LN».

## F3 · A3-n con g45 · KCNQ 1,6 (prueba informativa) — 28/11/2026

Propuesta del ingeniero: `informes/m3-f3-a3n.md`. Siglas: A3-n = la Full aislada, sostenida en la meseta del olor con una corriente constante, más ruido sináptico; s1 = la parte de la inactivación lenta que tarda 161 ms.

**Veredicto: FIRMO el diseño (informativo; A3-n no decide)**, con las condiciones de abajo.

**Lo que está bien:**
- Con V½ −44,5 (Para sola en ovocito), los tiempos de la inactivación lenta salen ahora **de la misma preparación** que la curva: entrada 3,58 s y reparto 81/19 de DmNav9-1 sola (Wang 2013). Se acaba la quimera de la v2 (ver §1 de `m3-biologia-fase0.md`).
- s1 = 161 ms sigue siendo ⚪: sale de una regla de escala, no de una medida.
- Quitar y poner s1 (normal, sin s1, τ × 3) es la prueba correcta.

**Condiciones:**
1. **El ruido de 0,82 mV es una cota baja.** Es el de la 7178 en la copia, a −62 mV y sin meseta. La única medida real de ruido en meseta es la D6 de la 3C: **≈ 2,0 mV** quitando el suavizado de la pluma (lector 0.8 🟡). Por eso pido añadir **σ 2,0 con s1 normal (3 semillas)**. Con eso quedan 18 de 20. Se mantiene σ 1,4 (D13, el de antes del escalón).
2. **El objetivo se juzga en los dos sentidos.**
   - La Full real con olor dispara a ≈ 4 Hz a los 0,55 s y a 0–1 Hz desde 1,3 s (S6E 🟡), con la meseta todavía alta (2D 🟡).
   - Además de «≥ 1 Hz sin agotar el sodio», hay que anotar si da **> 5 Hz sostenidos entre 1,3 y 2 s**. Eso iría contra S6E con la meseta real.
   - Como el tiempo, en la red, lo marca sobre todo la entrada (S22), este segundo sentido solo informa.
3. **El KCNQ tarda 1,7 s en abrirse.** Al pasar de −65 a −50,5 mV, la célula es más excitable al principio y menos al final. Hay que guardar la apertura del KCNQ cada 100 ms, junto al h·s, para no atribuir a la s1 lo que es del KCNQ.
4. **La meseta con corriente en el soma no es la del olor.** En la mosca, la entrada llega por las ramas y despolariza más el tramo lejano. Con corriente en el soma, el tramo de 100–150 µm se queda a −57,5 mV. Se escribe como límite de A3-n ⚪. Si el resultado es ambiguo, la versión con la conductancia sináptica repartida en las ramas es la fiel (y la dejo para cuando haya presupuesto).

## Etiquetas de los dos finalistas (f2k_g45_k16 y f2r_0_g45) — 29/11/2026, base de la firma de la entrega

Solo cambian los textos de «origen», «uso» y «_marcas», y el «_que» de g45 (decía «f2r_0_g30»). **No cambian ni «valores» ni «ajustado_mirando_exigencia»** (orden del director; sha comprobado). El técnico confirma que los archivos son definitivos y que los 7 trabajos de F4 no han empezado: saldrán con el texto nuevo.

- **Ningún número es 🟢 en el uso.**
- Se corrigen las etiquetas heredadas de la v2 que ya no valían:
  - la s∞ es la de Wang **para Para sola** (−44,5/5,6, sin desplazar), elegida en la rejilla de F2-(ii);
  - la τ lenta ya es coherente con la s∞ (las dos son de DmNav9-1 sola), pero sigue siendo ⚪ en el uso, porque se midió a −10 mV;
  - la derivación de P2-38 y R_objetivo ya no se usan;
  - las dos Rm llevan textos distintos (antes la del resto copiaba la del soma);
  - KCNQ lleva curva y τ ⚪ de origen 🟢 (HEK), la densidad ⚪ calibrada y su margen (0–5 mS/cm²).

**Sobre la cuenta de ⚪ calibrados del desempate (no la cambio; lo apunto para el matemático y el director, a decidir ANTES de ver las semillas 101–120).** «ajustado_mirando_exigencia» cuenta dos veces tres cosas que son un solo número biológico:
1. `gKdr_nSpF` va atado a 2,5·g_Na: no es libre.
2. `para_s` y `para_ds_mV` son la misma V½ (−44,5).
3. `kcnq_nSpF` y `kcnq_zona_nSpF` son la misma densidad (1,6).

- Números calibrados mirando exigencias e independientes: **k16 = 5** (g_Na, V½, Rm cerca, Rm resto, KCNQ) y **g45 = 4**.
- La diferencia sigue siendo de 1 (el KCNQ), así que **el desempate no cambia**; solo cambian los totales.
- Además, el reposo (−65) es ⚪ calibrado, pero con un dato que no es exigencia. Pesa igual en los dos.

## Firma de la entrega (parametros.json de entrega/full-v3) — 03/12/2026

- **Archivos:**
  - final, `entrega/full-v3/parametros.json` (f2r_0_g45);
  - alternativa, `entrega/full-v3/alternativas/f2k_g45_k16/parametros.json`.
  El técnico los copió byte a byte de `candidatos/` (commit 4741944; lo comprobé con `cmp`); los textos son los míos del 29/11 (commit 8e31f17).
- **Comprobado:** cada número de «valores» tiene «origen» y «uso». **Ninguno es 🟢 en el uso**, porque ninguno se usa en la célula, la preparación y el voltaje donde se midió. «ajustado_mirando_exigencia» va tal como lo contó el matemático (7 en la alternativa y 6 en el final; commit 77fcefb, revisado).
- **Un solo cambio, de texto y solo en las copias de la entrega** (los valores no cambian; lo comprobé con la huella):
  - el «uso» de `ruido_sd_objetivo_mV` decía que escalaba el ruido. Ahora dice que solo lo hace en B-ΔV (que informa);
  - en B-fiel, que decide, el ruido sale de `banco/m3/ruido_bfiel.json` (1,4 mV, D13, con el sodio bloqueado a −45,3; M3-08);
  - en `_marcas` queda escrita la firma.
- **Biología o calibración, pieza a pieza:** `informes/m3-biologia-mecanismo.md` (escrito hoy; tenía que estar antes de la Fase 3, y no cambia la elección).
- **FIRMO** el `parametros.json` del final y el de la alternativa en cuanto a origen y uso (MISION §2.3.2 y §6), **con las reservas de `m3-biologia-mecanismo.md`**. Que `RESULTADO.md` las recoja:
  - más calibración que biología en la membrana y las densidades;
  - R1, R6 y R8 refutados (fallos de fondo);
  - una ráfaga casi fija en la red, no una respuesta graduada.
