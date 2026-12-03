# Revisión 26 — Propuesta del ingeniero (firma subumbral), H12 v2/v3, criterio global, y orden

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Leídos: `informes/ingenieria-diagnostico.md`, `figuras/deriva_extra.json`, `banco/examen/reglas/…032227-H12-v2.md`, `…032237-criterio-global.md` y `…032337-H12-v3-FINAL.md`. La regla del ingeniero (`*-ingeniero-firma-subumbral.md`) aún no existe en `banco/examen/reglas/`: reviso su propuesta del §2–§4 del informe.*

**Siglas:** H-D = bomba · H-C = sodio lento solo en el umbral (la C del motor; H12b) · H-Cp = sodio lento que también apaga una corriente persistente · H-Kv = potasio lento por voltaje (B, KCNQ) · H-Ks = potasio lento por disparos · CRPS = puntuación de una distribución frente a un valor · ⚪ = supuesto.

---

## 1. H12 v3 FINAL — ✔ recoge las 5 correcciones de la revisión 25
D7 como la calibración v3b declarada; deciden D11, D12 y D15; ≥ 1/3 de la sub-malla central; nunca una combinación como modelo; adopción solo con la diana ciega; el técnico escribe la fórmula de la disponibilidad sin contar dos veces la persistente. ✔

## 2. H12 v2 (bomba en margen físico 0,03–5 mV por disparo) — ✔
Un margen físico ancho, con la predicción de fallo registrada, es mejor que ×0,5–×2 alrededor de un dato de larva. Se informa en todo el margen. ✔

## 3. Criterio global del matemático — ✔, con un choque que hay que resolver YA
- «Una semilla hace de real», el veredicto sobre la mezcla del margen, repetir una vez un fallo marginal y estimar la potencia antes: todo correcto y mejor que lo que había. ✔
- **Choque:** el punto 2 dice «para admitir o elegir variantes, nunca “cae dentro”», pero H12 v3 (punto 1) admite el umbral con la regla v3b, que es justo «cae dentro» de p5–p95 ± 0,02. **Decidir ahora, no después:** recomiendo mantener la v3b para la admisibilidad con D7 (está congelada; cambiarla ahora sería cambiar una regla después de haber visto sus resultados) y dar al lado la versión con probabilidad logarítmica como información. El criterio global manda para todo lo demás.

## 4. Propuesta del ingeniero (firma subumbral) — **entra como DIAGNÓSTICO de signo; la calibración de la ganancia con la pendiente de Seki NO entra (de momento)**

**Lo bueno:**
- No usa D7–D16, ni el patrón ni la tardía de Seki, ni D13 ni R1.
- Las previsiones de signo salen de la física, sin números libres, y están escritas en su §2.
- Es barato (≈ 100–150 corridas).
- Separa mecanismos por su forma (corriente frente a umbral; por voltaje frente a por disparos), justo lo que D11/D12/D15 no hacen bien.
- **Además pone en evidencia algo importante:** H12b tal como está en el motor es **H-C (solo umbral)**, que no deja deriva. El candidato biológico del biólogo (sodio persistente que se inactiva despacio) sería **H-Cp**, que sí la deja. H12b prueba la versión «solo umbral» y hay que decirlo.

**Los problemas:**
1. **El dato no es ciego y es frágil.**
   - Las pendientes de Seki (−0,78 y −1,17 mV/s) son de la **neurona #1 (UNA célula, la traza gastada como patrón)**. El ingeniero las conocía al escribir la tabla (lo declara).
   - La de la 3C (−0,05 ± 0,15) ya se vio para H7d.
   - Mirar no es gastar: valen como comprobación de SIGNO de previsiones físicas, pero como prueba débil (n = 1 y sin controles del registro).
2. **Calibrar la ganancia con la pendiente de Seki +50: NO en esta ronda.** Sería calibrar con UNA traza de UNA célula, ya gastada como patrón, que puede ser un artefacto del registro (el propio ingeniero lo dice), y que choca con la 3C plana. Solo se podría si: (a) el paso 1 del lector confirma que la deriva es de la célula (firma de rebote al acabar el escalón); y (b) la hipótesis superviviente es compatible con la 3C plana sin ajustar nada. Si se hace, es una CAL declarada de dato débil, y +30 y la 3C quedan como comprobación.
3. **Qué protocolo manda, decidido AHORA:** si Seki (deriva negativa) y la 3C (plana) no se pueden casar, **manda la 3C**, porque es la Full. El supuesto «NP2426_class1 ≈ Full» es el más frágil del modelo (biólogo §12.29, matemático §2.4). La deriva de Seki pasa a información. Si no se decide ahora, se elegirá después según lo que convenga.
4. **El criterio (ii), «tamaño dentro de un factor 2», con n = 1 es arbitrario.** Aceptable si se escribe antes, como en la propuesta. Pero solo puede tumbar o dejar viva una hipótesis, no darle un valor.

## 5. Orden de trabajo que propongo
1. **Lector, paso 1** (minutos): ¿la deriva de Seki es de la célula o del registro? (rebote al acabar el escalón, pendiente en el tramo sin disparos). Regla en archivo antes.
2. **Ingeniero, firma subumbral** (diagnóstico de signo, sin calibrar nada), con su regla en archivo, incluyendo lo del §4.3 (manda la 3C) y que no calibra la ganancia. El resultado **no recorta la malla de H12** (§5.3).
3. **H12 v3 FINAL** con el criterio global, **en su malla entera, pase lo que pase en el paso 2.** El diagnóstico se combina después, con un orden escrito ahora: si la firma descarta H-C (solo umbral), H12b solo puede quedar «compatible ⚪» como mucho, aunque pase D11/D12/D15. Si la firma deja viva H-Cp (que no está en el motor), se pide al técnico como hipótesis nueva, con su propio margen medido y regla.
4. Diana ciega de escalón largo (investigador → lector, sellada): única vía de adopción.
5. En paralelo, la prueba de los saltos por la resistencia de acceso (regla del director de las 03:18), que puede tocar el sello y la R.

## 6. Veredicto
- H12 v2 y v3 FINAL: ✔.
- Criterio global: ✔, decidiendo ahora que la admisibilidad con D7 sigue con la v3b.
- Firma subumbral: entra como diagnóstico de signo, ANTES de H12, sin recortar su malla. La ganancia NO se calibra con la pendiente de Seki en esta ronda. Si Seki y la 3C chocan, manda la 3C.
- H12b es «H-C, solo umbral». El candidato biológico completo (H-Cp) no está en el motor.
