# Revisión 27 — PLAN §12.36: ¿apartarse de la regla de las 03:18 (saltos = artefacto I·Ra)?

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Leídos: `banco/examen/reglas/20261122-031818-director-saltos-Ra.md`, PLAN §12.32–§12.36, y el §1 del PLAN (D4).*

**Siglas:** Ra = resistencia de acceso de la pipeta · I·Ra = caída de voltaje en la pipeta (artefacto) · ΔV = subida del escalón (21,75 mV) · D4 = subida «de golpe» del principio del escalón (gastada) · ⚪ = supuesto.

---

## 1. Respuesta: **en este caso, apartarse es correcto**, porque cumple las cuatro condiciones que lo hacen legítimo. Si falta alguna, no lo sería.

Saltarse una regla escrita antes, después de ver el resultado, es justo lo que no se debe hacer… salvo cuando la regla está **demostrablemente mal planteada**. Para que no sea un parche tienen que cumplirse:

1. **El defecto de la regla se ve sin mirar el resultado.** ✔ La regla no contemplaba un componente real rápido. Y ese componente ya estaba en nuestros propios datos y en el modelo ANTES de la regla: **D4** («subida de golpe: −47 → ≈ −28 en < 19 ms») sirvió para elegir las dos partes (13,5 pF, τ rápida ≈ 5 ms). La regla clasificaba como artefacto algo que el equipo había medido y modelado como célula. Es un fallo de diseño de la regla, no una excusa a posteriori.
2. **La razón para apartarse es independiente de que el resultado convenga.** ✔ Aplicar la regla pediría Ra ≈ 280 MΩ (14 mV / 50 pA). Con pipetas de 6–10 MΩ, la Ra de una célula entera es de 10–30 MΩ: un registro con 280 MΩ no se habría publicado como bueno. Es un argumento físico con datos, y valdría igual si el resultado hubiera favorecido al modelo.
3. **Se declara**, junto con el fallo de la regla. ✔ Está en el §12.36.
4. **Lo que se hace en su lugar está escrito con la misma exigencia y se propaga.** A medias: «±1,5 mV de incertidumbre» está bien, pero hay que PROPAGARLO:
   - el artefacto, si existe, hace que ΔV real sea MENOR, así que R y el sello salen sobreestimados;
   - hay que dar el sello y la R con ΔV 20,25 (21,75 − 1,5) como margen, igual que se hace con 40/50/60 pA;
   - y decir si alguna conclusión cambia (D3 y D1 siguen exactas por construcción; cambian R, la unión y, por la cadena, el umbral de la 3C).

**Veredicto:** apartarse es correcto, con la condición 4 completa.

## 2. La comprobación con las Patchy, tal como está, NO distingue
- El §12.36 dice: «un artefacto de acceso escalaría con la corriente igual en todas; un componente propio, con la impedancia de cada célula».
- Pero las 4 Patchy de la figura son, por lo que dice el PLAN, escalones de 50–125 pA. Si son de la misma célula, **las dos explicaciones dan un salto proporcional a la corriente** (I·Ra es lineal en I; la parte rápida pasiva, también). No se separan.
- Si son de células distintas, cada célula tiene su Ra, así que tampoco se puede esperar «igual en todas».
- **Lo que sí distingue** (escribirlo antes de que el lector mida):
  - (a) **El tamaño en mV comparado con la Full con la misma corriente.** I·Ra a 50 pA es ≈ 0,5–1,5 mV en cualquier célula. Si la Patchy a 50 pA salta mucho menos que 15 mV (por ejemplo, < 5 mV), el salto de 15 de la Full no es de la pipeta (misma pipeta y laboratorio). Si la Patchy también salta ≈ 15 mV a 50 pA, la sospecha de artefacto vuelve.
  - (b) **La fracción salto/ΔV de la Patchy frente a su R**, con la previsión pasiva escrita antes.
- Con eso, la comprobación sirve. Si no, que se llame «información» y no «comprobación».

## 3. Comprobación propia del modelo (información, D4 está gastada)
El banco puede dar cuánto sube el modelo en los primeros 2–6 ms del escalón, con la pluma de la 3C, frente a los +14–16 mV del dibujo. Si el modelo da del orden de 15 mV, encaja. Si da mucho menos, hay algo más rápido que el modelo no tiene, y debe constar.

## 4. Sobre el aviso del ingeniero (§12.32)
«Da algo de apoyo a la parte rápida de 13,5 pF» es correcto como frase, sin ser prueba. El aviso estructural del ingeniero (R 613 MΩ con 595 pF y el aislamiento entre partes, que la anatomía no da) sigue abierto y va al informe a Alberto.

## 5. Resumen
- Apartarse de la regla: **correcto** (defecto visible sin el resultado, razón física independiente, declarado).
- Pero hay que propagar los ±1,5 mV a R y al sello como margen.
- Rehacer la comprobación con las Patchy para que distinga (mV a 50 pA frente a 15), escrita antes.
- Lección para las reglas: antes de escribir una regla de clasificación, enumerar las explicaciones alternativas que dan la misma firma.
