# Revisión 17 — Cierre de H8 (PLAN §11.12–§11.14) y ronda 5 (§12: H10 y patrón de Seki)

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Leídos: PLAN §11.12–§12, `banco/registros/h8/tabla_admisibles.md` y horas de los 324 registros D7, `banco/examen/reglas/` (v3b 01:17:44; D2-admisibles 01:40:48), `figuras/seki2D_ruido.json`.*

**Siglas:** D7 = primer disparo · D9 = disparos tardíos · D11 = máximo sin disparar · CAL / COMP = calibración / comprobación · DUM = neuronas de cucaracha (Lapied 2001) · H10 = disparos tardíos por la entrada sináptica espontánea · ⚪ = supuesto.

---

## 1. Veredicto de H8 — **bien dicho**, con dos precisiones

Comprobado en la tabla:
- V1–V10 y V12 dan D7 0,002–0,04 s en todo su margen.
- Las 12 admisibles son V11 (k_a 4,3 en −38, 5,5 en −40 y 8,9 en −44) y V13 (−41), cada una en un solo umbral y con las tres A.
- D7 con A 3,97: mediana 0,066–0,089, p95 0,165–0,284. La real, 0,169, entra por la anchura de la distribución y el margen de ±0,02, no porque la distribución la centre.

El texto del §11.13–§11.14 dice todo lo que tiene que decir: apoyo DÉBIL; solo con la lenta de una cucaracha; solo en el borde del margen; ninguna pasa con la entrada lenta a 10 o 30 s, así que depende entera de un supuesto sin medir; evaluada tras el fracaso de las curvas de ovocito; no explica D9 ni D11. **«Opción ⚪ posible, no pieza adoptada» es el veredicto correcto.** ✔

Precisiones:
1. **Orden temporal de la v3b:** los primeros D7 de V10 (k_a 5,5) son de las 01:16:51, 53 s ANTES de la v3b (01:17:44). Esto no sesga nada, porque el añadido (k_a 4,3) lo pedí yo sin ver resultados y va EN CONTRA de H8. Pero debe constar en el PLAN, como pide la lección del §11.12.
2. **D7 está gastada para todo lo que venga** (se usó como CAL en H8). Las hipótesis siguientes (H10 y las que vengan) no pueden presentar D7 como acierto, tampoco sobre el modelo base.

## 2. ¿Es el patrón de Seki una comprobación limpia? — **Sí en cuanto a lo usado. Pero la regla, tal como está, NO compara lo mismo: hay que arreglarla ANTES de correr**

**Lo que está bien:**
- En las calibraciones solo se usó el voltaje medio del primer trazo con disparo (Tabla de Seki, media de n = 4). El patrón temporal de la Fig. 2D1 (una neurona) no se usó para fijar ningún número. ✔
- El diagnóstico D-2 (§11.10) lo miró y sacó una conclusión cualitativa («fallo del generador»), pero no eligió nada con él. Mirar no es gastar. ✔
- La regla está escrita antes de correr y en un archivo con hora (01:40:48). ✔

**Lo que hay que arreglar (antes de correr):**
1. **No es el mismo estímulo.** El propio §11.10 dice que, con la misma corriente, el modelo sube 3,5–6 mV MENOS que la célula de Seki (R 0,74 GΩ frente a la Full). A +50 pA la célula de Seki está en ≈ −30,7 mV corregidos (meseta −16,9 sin corregir); el modelo, varios mV más abajo, más cerca de lo que Seki ve a +30/+40. Comparar a la misma corriente mezcla «el generador» con «la R distinta».
   - **Condición:** la regla se aplica también a la corriente que lleva al modelo a la MISMA meseta que Seki a +50 (≈ −30,7 corregido), calculada antes, sin disparos. Se dan las dos, y se escribe ahora cuál decide. Propongo que decida la de igual voltaje, porque es la que mide el generador.
2. **Cuál cuenta: sin ruido o con ruido, y qué A.** La regla dice «sin ruido y con ruido» y «A 3,97 (y 1 y 8 al lado)» sin decir qué decide. Coherente con la calibración de Seki: **decide sin ruido y con A 3,97**. Lo demás informa. Si el veredicto cambia con A 1 u 8, o con ruido, se dice.
3. **La ventana 0–0,35 s sale de ver la ráfaga de Seki** (acaba a 0,316). Para una comprobación de forma es aceptable, porque describe el dato, pero queda fija y no se mueve.
4. **Interpretación (§12.3) demasiado fuerte.** «Si lo reproducen, el generador intrínseco vale» solo vale para ESAS 4 combinaciones: con la lenta de cucaracha, la entrada rápida supuesta y el borde del margen. Debe decir: «el generador con H8-admisible reproduce el patrón aislado de Seki». Y también: **«si NO lo reproducen, cae lo poco que queda de H8 o falta algo intrínseco»**, no solo «falta algo».
5. **Falta el modelo base (V1, sin H8) en la misma prueba.** Si V1 también reproduce el patrón de Seki a igual voltaje, la prueba no distingue nada a favor de H8. Hay que añadir V1 con su margen de Seki, como referencia, en la regla y antes de correr.

## 3. H10 (§12.2) — **aceptable como hipótesis, con condiciones**

- Bien: escrita antes, refutable, y pide datos (frecuencias espontáneas, conductancia unitaria, número de sinapsis por clase) en lugar de números libres. Predice algo comprobable sin la Full: que sin red el modelo hace como Seki.
- **Condiciones:**
  1. **Sobre qué modelo.** H10 se prueba sobre el modelo base (V1) Y sobre las admisibles de H8, y se informan los dos. Si no, H8 entra por la puerta de atrás como adoptada.
  2. **Cuentas de los números libres.** Si alguna cantidad sin dato (por ejemplo, la conductancia unitaria de GABA o el ECl de las ramas) se fija con D6, D6 sigue siendo CAL, y entonces «su ruido no da la sd de la meseta» no puede ser criterio de refutación. Si todo tiene dato, D6 pasa a ser comprobación. Hay que escribir antes cuál de los dos casos es.
  3. **El signo del ruido de la red sigue en contra (revisión 13 §2).** Con la ACh dominante, el ruido encoge al subir el voltaje, y en la real crece ×1,38. H10 hereda ese problema de H7c y debe decir cómo lo resuelve (con datos) antes de programarse.
  4. **Comprobaciones que quedan limpias para H10:** D9 (disparos tardíos sueltos), D11, la pausa de 1–2 s, D16 y R1 (sellada; antes, la previsión numérica de la mezcla, §10.21). D7 NO (gastada).
  5. **Sucesos «grandes y rápidos»:** su tamaño debe salir de la conductancia unitaria medida × el número de sinapsis por suceso (FlyWire), no elegirse para que crucen el umbral.

## 4. Veredicto

| Punto | Veredicto |
|---|---|
| H8 (§11.13–§11.14) | Bien dicho: apoyo débil, no adoptada. Añadir que la v3b llegó 53 s después de los primeros D7 de V10 (sin sesgo) |
| Patrón de Seki como comprobación | Limpia en lo usado, pero **arreglar la regla antes de correr**: igual voltaje, no solo igual corriente; decide sin ruido y A 3,97; añadir V1 como referencia; interpretación en los dos sentidos |
| H10 | Aceptable como hipótesis; sobre V1 y sobre las admisibles; decir antes qué fija D6; resolver el signo del ruido; D7 gastada |
