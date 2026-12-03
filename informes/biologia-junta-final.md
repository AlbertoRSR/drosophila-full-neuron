# Junta de evaluación · ¿Queda alguna vía con datos? (biólogo)

*23/11/2026. Sin simular. Base: PLAN §14.40–14.48 y `banco/registros/fase3/final.md`. Marcas: 🟢 medido (texto completo) · 🟡 resumen, figura o modelo · ⚪ mío.*

## Respuesta corta

**No queda ninguna vía respaldada por datos de mosca (🟢/🟡) que dé los 8 disparos con pausa y tardíos sin romper lo que ya se acierta.** Queda UNA vía sin dato propio, dentro de un margen que ya estaba declarado, y la digo abajo para que el director decida si se prueba o se entrega.

## Por qué el mejor motor 3 da un solo disparo ⚪

En la zona distal la meseta local es ≈ −36,5 mV. Con la inactivación lenta de Wang (s∞ V½ −44,5) la disponibilidad de equilibrio allí es s∞ ≈ 0,19, frente a ≈ 0,5 a −45 mV.
- El primer disparo sale a ≈ 0,2 s, mientras s aún baja desde su valor de −45 mV.
- Después, s sigue cayendo con τ ≈ 3,6 s y la zona ya no llega.

La real necesita que, a la altura de la meseta, la disponibilidad baje MÁS DESPACIO o se quede más alta durante 4–6 s. Ninguna curva lenta MEDIDA lo permite:
- Wang: −44,5;
- con TEH1: −60,2;
- DUM de cucaracha: −70.

Todas son más negativas que la meseta local.

## Lo revisado y por qué no basta

| Vía | Dato | Por qué no |
|---|---|---|
| Shal/Kv4 mantiene el disparo repetido (sin Kv4, «quickly adapted to a non-firing state») | 🟢 Ping 2011 | A −45 mV, Kv4 está inactivado del todo (🟢, mismo artículo). En la 3C la célula parte de −45 por el sello, así que Shal no puede actuar |
| BK (cac + BK) para un AHP rápido que recupere el sodio entre disparos | 🟢 BK en LN de cucaracha (Schleicher 2014) | Un AHP de ms recupera h, no s (s se recupera en 0,23 s y 5,1 s). Y en la cucaracha, BK no hace la adaptación |
| Variante de Para (DmNav15, Olson 2008 🟢 en ovocito) | Ya probada (§14.45) | Sin candidatos |
| Ruido de conductancias (rebote por IPSP) | 🟢 rebote en LN (Nagel y Wilson 2016) | Probado (§14.48): dispara antes del escalón (D2) |
| Bomba Na/K, KNa, SK | 🟢/🟡 (`biologia-adaptacion.md`) | Son corrientes de salida: hunden la meseta, y la meseta real es plana |

## La única vía que queda (sin dato propio, pero ya declarada)

**Que la inactivación lenta entre más despacio a −36/−24 mV:** τ_s ≈ 10 s, el extremo alto del margen F {0,5; 1,5; 3,58; 10} s declarado en la fase 2.
- La cuenta del matemático (fase 2, §6.3) ya mostró que con τ_s 10 s el hueco se queda cerca de 0 hasta los 6 s, y eso da disparos sueltos por el ruido.
- **Base:** ninguna en insectos. La entrada solo está medida a −10 mV (3,58 s; Wang 🟢). En mamífero la τ es de ≈ 4 s de −50 a −20 mV (Mercer 2007 🟡). 10 s es plausible ⚪, pero no está medido.
- **Si el director la prueba:** sobre el mejor motor 3 (r4 60/30), como el valor del margen que ya existía. Solo debe probarse si la ronda 4 no usó τ_s 10; hay que comprobarlo en su regla. Con su ln 4 de elección, y declarada en primer plano en la entrega como ⚪.

## Qué dato experimental lo desbloquearía (para pedir al laboratorio de Wilson / Barth-Maron)

1. **Registros de la Full (R78F09) con escalones largos (≥ 3 s) a varias corrientes, desde su reposo (−60) y desde −45.** Dirían si la pausa y los tardíos dependen del voltaje de partida (inactivación lenta) o no.
2. **Dos escalones separados 0,5–20 s, y uno con un prepulso hiperpolarizante.** La recuperación diría qué es la escala lenta: el sodio (0,23 y 5 s) o la bomba (15–20 s).
3. **Corriente de sodio de las LN en fijación de voltaje** (en cerebro aislado, como Sun 2012 o Schutte 2014 en el laboratorio de O'Dowd): h∞, s∞ y, sobre todo, **la velocidad de entrada de la inactivación lenta a −40…−20 mV**. Es el número que más decide y no existe en ningún insecto.
4. **Dónde está el sodio en la Full:** Para etiquetado (FlpTag, como Schenk y Gaudry 2022) en la línea R78F09, con su distancia al cuerpo. Confirmaría o tumbaría la zona distal de 200 µm, que hoy es una hipótesis ⚪.
5. **Los detalles de la 3C:** la corriente real del escalón, el puente y la resistencia de acceso, y si hay más células registradas.

## Recomendación

Preparar la **entrega honesta** con el criterio del §14.33, que tiene dos piezas: el mejor motor 3 (lo lento y lo pasivo bien, y el primer disparo) y la fase 1 (gana por puntos, pero dispara 39 veces). La prueba única de τ_s 10 s, solo si el director la quiere y si cabe en el tope. Y la lista de datos de arriba, para el correo al laboratorio.
