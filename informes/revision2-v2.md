# Revisión de una conclusión negativa · V2 (zona de disparo detrás del «cuello»)

*Revisor, 2026-11-27 00:48. Solo lectura (MISION §3.6, §4; mi papel, «cuándo revisas», punto 2). He leído `informes/ingenieria-v2.md` (todo), `informes/ingenieria-choque-R.md` §4.4–4.6 y PLAN-2 P2-29 a P2-48. Siglas: R_c = resistencia del cuello (del soma a la zona de disparo); R_in = resistencia de entrada; R6 = altura del disparo en el soma ≥ 15 mV; D4 = la subida de la 3C a los 30/50/100 ms.*

**Veredicto:**
- **OK REVISOR V2 para las frases (1) y (2)**, con los cambios de texto de §2.
- **BLOQUEO REVISOR V2, solo para la frase de 100 µm** («no ha salido»): esa zona no se ha corrido nunca con el cimiento bueno.

## 1. Las frases

**(1) «No puede salir con R_c > R_in (> 250 MΩ; > 300 en sensibilidad) porque, sin derivación en el soma, R_c < R_in»: DEMOSTRADA.**
- Es una cuenta pasiva general: con la membrana del soma despreciable, R_in ≈ R_c + R del árbol, así que R_in > R_c.
- La condición (sin derivación en el soma) está escrita, y hace falta, porque P2-38 pone una derivación en el soma en el protocolo de C.
- El argumento de que D4 no puede ver el cuello (τ ≈ C_soma·R_c ≈ 1–7 ms, frente a los ≥ 29 ms en que la lectura de D4 empieza a valer) también tumba la calibración de «≈ 300 MΩ por la subida rápida» que pedía MISION V2. Está bien presentado como apoyo y no como prueba.
- **Alcance:** la frase no cubre un cuello entre la anatomía (32–83 MΩ) y R_in (≈ 200). Ese tramo no se ha probado. Tampoco tiene dato: haría falta un cuello más estrecho que el del árbol de FlyWire. Se declara así («sin probar, fuera de la anatomía»), no como «no puede».

**(2) «No puede salir con la zona a ≥ 145 µm si el camino es pasivo ⚪ y el disparo dura ≤ 2 ms con ≤ 100 mV… (demostrado en pasivo)»: DEMOSTRADA, pero CONDICIONAL.**
- Las cifras cuadran (`ingenieria-v2.md` §3): el peor caso con 2 ms es ×0,046, que con 100 mV da 4,6 mV, por debajo de 5 mV (15/3, el criterio del matemático). Ri 266 solo baja el cociente.
- **Los dos supuestos ⚪ están declarados, pero hay que tener claro lo cerca que están del límite:**
  - el criterio de los 2 ms coincide con la anchura medida en el soma de otras LN (Seki: 2,12 ± 0,40 ms). Con 3 ms la frase ya no vale (hasta ×0,060). Que el disparo sea más estrecho en la zona que en el soma es razonable, pero es ⚪;
  - con sodio en la neurita primaria, la frase no vale.
- Ante Alberto **no se dice «a 145 µm está refutada»**, sino «no puede salir si el camino es pasivo y el disparo dura ≤ 2 ms».

**(3) «A 100 µm, no ha salido»: NO VALE (esto es lo bloqueado).**
- «No ha salido con X» exige haber corrido X. A 100 µm no hay ninguna corrida con el cimiento bueno: la única fue con el árbol viejo, R 100 y τ 5 ms, y su resultado ni siquiera está apuntado (`ingenieria-v2.md` §2.4).
- En pasivo, a 100 µm el disparo llega al soma ×0,12–0,29: con 80–100 mV locales son 10–29 mV, así que **R6 cabe en parte del rango**. Es un candidato vivo sin correr: el error de la misión 1 que la misión 2 prohíbe (L-33).
- **Para levantarlo:** escribir «a 100 µm, sin correr con el cimiento bueno» y meter 100 µm en las variantes de zona de V6, junto a las de 40 y 64 µm (P2-40). Cuesta unas pocas corridas.

## 2. Cambios de texto (no bloquean)
1. **`PLAN-2.md` P2-40** cita la frase (2) con «×0,01–0,025» y sin las condiciones ⚪. Hay que poner el texto aceptado: camino pasivo ⚪, disparo ≤ 2 ms con ≤ 100 mV, ×0,016–0,046. La frase (1) debe llevar «sin derivación en el soma» y el límite de R_in del cimiento.
2. Falta la sensibilidad con R 300 (la de P2-38). R casi no cambia el cociente de un disparo (de 200 a 250, de 0,026 a 0,027), pero hay que apuntarlo, o correr esa fila.

## 3. ¿Se corrió V2 «en la 3C y en la red» (MISION §2 T2)?
- **No.** Las 5 corridas son de cimientos superados (motor 2 con sello; motor 3 con el árbol viejo y R 100), y ninguna pasó por la red. Solo informan, como dice el propio informe.
- **Para las frases (1) y (2) no hace falta correr nada.** Son cotas pasivas generales que valen para cualquier conjunto de canales, mientras se cumplan las condiciones escritas. Una simulación no demostraría más.
- **Para cerrar la vía, sí hace falta:** lo que queda vivo (zona a 40, 64 y 100 µm) tiene que correrse en la 3C con el cimiento de V6 y pasar la mejor por la red (X4). Esas corridas cuentan para V2 y V6 a la vez.
  - Hasta entonces, V2 no está «cerrada»: está «trasladada a V6».
  - No hace falta una corrida aparte con el árbol limpio, siempre que la variante de zona de V6 se corra de verdad y se diga en `RESULTADO.md`.
