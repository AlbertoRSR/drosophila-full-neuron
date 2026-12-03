# Revisión del plan de la Fase 2B (revisor, 2026-11-28 19:29)

*Sobre `informes/m3-plan-2B-borrador.md` (ingeniero), con `m3-investigador-salman-pasivo.md`, `m3-investigador-lecturas.md` y `m3-estado-estacionario.md` §11. Sin simular.*

*Siglas: Rm = resistencia de la membrana; R = resistencia de entrada en el soma; τ = constante de tiempo; DE = desviación típica; SEM = error de la media; B-fiel = la Fig. 3C repetida desde −45,3 mV; ⚪ = supuesto o calibrado.*

## Veredicto: **BLOQUEO REVISOR plan 2B**, en 3 puntos de texto (no hace falta correr nada)

El plan está bien construido:
- respeta las cuatro opciones y el orden de MISION F2;
- tiene la tabla de la regla 4.9 antes de cribar;
- la columna por tramos ya está en §0.1 y §5;
- declara antes que R8 fallará por construcción;
- y F1-S figura como lo que es: va en contra del único dato de mosca (Gouwens y Wilson 2009).

Tres cosas impiden saber si la 2B puede acabar en algo entregable y que no esté ya refutado. Cuando estén escritas, plan y commit, **el plan queda en OK** sin otra revisión.

### B1 · ¿Qué papel tiene la 3C en F2? La misión se contradice, y la Fase 1 ya ha refutado una opción
- **MISION F2-(ii)** identifica la V½ con dos ecuaciones, **una de ellas con B-fiel**.
- **MISION F4** dice: «la 3C es comprobación, no molde… mientras la célula sea dudosa».
- **El biólogo** (`m3-prueba-decisiva.md`, mi juicio) da como **más probable** que la célula de la 3C era representativa: estaba despolarizada por un sello en el soma.
- **El control Wang de la 1.1 es la opción (i) tal cual** (s∞ −44,5/5,6, g_Na 60): no se tiene a −45,3 (se queda en −55,4 mV) y da 51–92 disparos, con R1 ✗ y R4 z ≈ +6. Con la regla «se para en la primera que cumpla A2-r y A2-g», F2 podría **acabar en (i) con 3 corridas**, entregando una pieza que ya tiene un |z| > 3 de la Fase 1. Por la regla 4.4, esa hipótesis ya está refutada.
- El ingeniero también lo escribe: (i) y (ii) −39,5 son inestables a −45,3, y «R1/R2 fallan allí».

**Qué hay que escribir** (director con biólogo y matemático, una línea en MISION §9 y una decisión):
- (a) si la 3C cuenta ya como «no dudosa» para F2;
- y en todo caso, (b) la **regla de parada de F2**: una opción no «cumple» si una exigencia que ya se ha medido sobre esa misma pieza tiene |z| > 3. Hoy es el caso de (i) en B-fiel R1/R4.

Si la decisión es «la 3C sigue dudosa», el plan dice expresamente que entregará una Full que falla B-fiel, y por qué.

### B2 · F1: el objetivo medible casi no puede fallar
- F1 pide z ≤ 2 frente a **67 ± 33 MΩ** y **43 ± 32 ms**. Los ± son **la DE entre las 7 células**. Con eso, R cumple entre 1 y 133 MΩ, y la τ lenta, entre 0 y 107 ms. Solo la R de la v2 (200 MΩ) queda fuera.
- MISION §2.1 pide σ_dato = el error del dato. Si el modelo es «una Full típica», el error de la media de 7 células es la SEM: **12,5 MΩ y 12 ms**.
- **Qué hay que escribir antes de F1** (firma del matemático):
  - qué σ se usa: la SEM para la media; y como objetivo aparte, **el reparto célula a célula** (N6/N8 compatibles con Rm uniforme; N7/n10 no), que es lo único que distingue F1-U de F1-T y F1-S;
  - **la «subida en dos tiempos» de la 3C, con números**: qué medidas (p. ej. D4_v30, D4_v50, D4_v100 de `puntuacion_directa.js`), su valor real y su σ. Hoy pone «forma normalizada» sin cifra.

### B3 · Regla de cierre de F2: sin tope por opción no se puede comprobar la «mitad sin gastar»
- El plan da lo que cuesta cada opción (3 / 42 / 18 / 27 = 90 de 150), pero **no da el tope de cada una**. La regla de MISION («ni con más de la mitad del presupuesto **de la opción** sin gastar») no se puede comprobar así.
- Hay que fijar un tope por opción que sume ≤ 150 (por ejemplo, (ii) 70, (iii) 30, (iv) 40 y (i) dentro de (ii)) y escribir:
  - que (i) es el punto (−44,5; 60) de la rejilla de (ii) y se cierra con ella, no sola con 1 valor;
  - y que **el «borde biológico» de la V½ (−49,5…−39,5)** es la demostración escrita que permite no ampliar. Tiene su dato: `biologia-v3-sodio.md` l. 27 (variantes −44,5…−49,2 🟢), y se cita.

## Correcciones (no bloquean)

1. **A2-r a 20 Hz** (M3-03), no 40: el plan dice «pico ≥ 40 Hz» en el objetivo de F2. El de 40 se enseña aparte.
2. **F4: añadir 50 pA** a B-fiel (M3-03: 50/100/125 pA). Hoy pone «100/125».
3. **Mi lección, que falta en el plan:** antes de la rejilla de (ii), una **prueba de quitar y poner del sodio cercano**: el mismo g_Na total, pero repartido en 20–66 µm frente a 20–150 µm. Son 2–5 corridas: red A2 y B-fiel con la manera b a 100 pA. El porqué: §11 enseña que el sodio y la despolarización están en sitios distintos. Si el reparto manda más que la V½, la rejilla de (ii) no identifica lo que pretende. Hay datos en los dos sentidos: Ravenscroft 2020 lo pone lejos; Schenk y Gaudry 2022, «mostly in the primary neurites». Por eso la prueba es ⚪ informativa, con una línea en §9 si se convierte en pieza.
4. **La transferencia de la red tras F1.** Si F1 baja la R a 50–110 MΩ, A2 puede caer en las 4 Full (lo predice el plan). Hay que escribir ya que **no se tocan los pesos de las sinapsis hacia la Full** (son de la red: misión 4). F2 recupera A2 con piezas de la neurona dentro de su margen; g_Na hasta 240 está previsto. Hay que dar la resistencia de transferencia rama → zona para cada variante (el plan ya lo anuncia).
5. **¿La fase rápida de Salman es del electrodo?** Antes del paso 1 de F1, el investigador mira en la cabecera de los .abf si el puente estaba compensado y la neutralización de la capacidad de la pipeta. Una fase de 1–3 ms con el 70 % podría ser en parte de la pipeta (resistencia en serie). Si lo es, F1-T/S se calibrarían contra un artefacto. Si no se puede saber, se escribe como supuesto ⚪.
6. **El choque R 46 frente a ≥ 174 MΩ** está bien declarado (§0.3). Le falta lo que ya ha escrito el biólogo: si la 3C fue a 50 pA, su R propia era ≈ 590 MΩ, unas **13 veces** Salman. Eso apunta a dos preparaciones distintas, más que a una membrana. Va como frase en `para-mision-4.md` / RESULTADO: no es arreglable en F1.
7. **Entregable:** la Fase 3 necesita **dos finalistas**. El plan tiene que decir cuál es el segundo (la segunda mejor de F2, o la Full v2 como referencia) y que los dos tendrán B-fiel, C, A y A3-n con las mismas semillas.
8. **El servidor:** el paso 1 de F1 (autovalores de 283 × 283) es ligero, pero va con `nice` y `timeout`, como manda la regla.

## Lo más importante que no sabemos ahora mismo
**Si la 3C y Salman son la misma clase de célula en el mismo estado.** Sus R se separan ×4 o más. Mientras no se sepa, F1 (que se ajusta a Salman) y B-fiel (la 3C) tiran en sentidos opuestos, y la 2B entregará una Full que falla una de las dos. Hay que escribirlo como fallo de fondo, con las dos lecturas, no como «otro fallo» (MISION §4.4).

## Levantamiento (2026-11-28 19:33)
**OK REVISOR plan 2B.** Lo he comprobado en `informes/m3-plan-2B.md` (commit f9e62e1, M3-05):
- **B1:** la regla de parada está en §0.4 y §2 l. 126; (i) incumple ya (l. 143).
- **B2:** σ = SEM (12,5 MΩ: cumple entre ≈ 42 y 92), el reparto por célula aparte y D4_v30/v50f3/v100 con cifras (§1).
- **B3:** topes 70 / 30 / 40, y «la mitad sin gastar» en 35 / 15 / 20 (l. 154).
- Las 8 correcciones están. Queda pendiente la firma del matemático en el σ de F1, antes de empezar F1.
- El quitar y poner del sodio con 1–2 semillas es informativo y vale; con 1 semilla no se elige nada (MISION §4.7).
