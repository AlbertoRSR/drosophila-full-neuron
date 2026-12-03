# Revisión · `entrega/full-v2/propuesta-red.md` (LN exc → Full × 0,4)

*Revisor, 2026-11-27 22:58. Me la pide el ingeniero (P2-50, P2-69). Solo lectura; no he lanzado nada (el PC está apagado). Siglas: LN = interneuronas locales; A4-5 = medida 5 de A4, LN en reposo (4,6 ± 2,8 Hz, Nagel 2015, tope 7,4).*

**Veredicto:** la calibración (× 0,4 con D13, declarada antes en §C) y la recomendación de **NO aplicarlo todavía a la red real** son correctas. **Pero «A4-5 deja de cumplir» NO está demostrado**, y el mecanismo propuesto no explica el tamaño del efecto. La frase tiene que ser «sin decidir (1 semilla)» hasta repetirlo con más semillas.

## 1. ¿Basta 1 semilla para «deja de cumplir»? No.
- **El ruido de ± 0,1 Hz sale de UNA pareja de semillas** de la batería original (`al_noche/RESULTADO-T1-T3.txt:14`: 6,63 frente a 6,57, con la Full vieja). Con n = 2, eso no estima la dispersión: el intervalo del 95 % de una DE con 1 grado de libertad va de ≈ 0,45 a ≈ 32 veces el valor observado.
- **En la copia, la misma clase de medida baila mucho más entre semillas:** LN sin Full, 7,79 frente a 7,08 (calladaB), 7,54 frente a 7,01 (usoR46b) y 6,59 frente a 5,96 (sinPropia) (`informes/ingenieria-tanda1.md`, tabla §4; `red-validacion-actual.md:26`, «LN sin Full ± 0,6»). La ventana de la batería puede ser más larga, pero no está comprobado.
- **La red actual ya está en el borde:** 7,29 frente a un tope de 7,4. Con un ruido real de 0,3–0,6 Hz, «cumple» y «no cumple» no se distinguen con 1 semilla en ninguna de las dos.
- **Qué hacer, cuando vuelva el PC:** fase R de `a4_bateria.js` con ≥ 3 semillas por brazo (k1 y k04), con las mismas semillas en los dos (diseño pareado). «Deja de cumplir» solo si la diferencia pareada supera 2 veces su error y k04 queda fuera de 7,4 con su error. Hasta entonces, en la propuesta: «A4-5: 7,29 → 8,04 con 1 semilla, sin decidir».

## 2. ¿Está respaldado el mecanismo («la Full de V6 frena el lóbulo; al callarla se desinhibe»)? En el signo sí; en el tamaño, no.
- **El signo está respaldado:** callar las 4 LN2F_b que disparaban ≈ 45 Hz subió las LN de 6,1 a 7,0–7,8 Hz (`informes/tanda1-red.md` §2.6; `ingenieria-tanda1.md`, filas calladaB).
- **El tamaño no cuadra.** Allí, quitar ≈ 45 Hz de 4 Full movió las LN ≈ 1–1,7 Hz. Aquí la Full de V6 pasa de 1,3–5,3 Hz (media ≈ 3,3) a 0, unas 14 veces menos actividad que callar. Si el efecto fuera proporcional, se esperaría ≈ 0,1 Hz, no 0,75. O el 0,75 es sobre todo ruido de semilla (lo más probable, §1), o hay otra vía que el informe no da.
- **Qué hacer:** (a) las semillas de §1; (b) en las mismas corridas, sacar la tasa de reposo de las LN que reciben sinapsis de las LN2F_b frente a las que no. Si el efecto es de la Full, se concentra en las primeras.

## 3. Lo demás
- La tabla lado a lado y la lista de archivos están bien. La medida 10 («algo peor a +30»: 46 → 58, dato 38) también es de 1 semilla: trátese igual.
- `propuesta-red.md` §4 «Límites» (`:57`) da como probado que 0,75 Hz es ≈ 7 veces el ruido. Hay que cambiarlo por lo de §1.
- Usar × 0,4 en la COPIA como configuración de trabajo declarada, juzgando A también en la red actual (P2-69): de acuerdo.
