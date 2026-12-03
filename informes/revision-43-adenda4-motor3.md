# Revisión 43 · Adenda 4 a la regla v3: el motor 3 compite (sha 9a7dfde0…)

*Revisor, 23/11/2026 ~01:00. Leído: la adenda 4 (`banco/examen/reglas/20261123-0055-…-adenda4-motor3.md`, sha comprobado), PLAN §14.11–14.13 e `informes/ingenieria-motor3.md` (§ supuestos). No consta nada corrido del motor 3. La etapa 1 del motor 2 tiene registros desde las 00:38, y el matemático declara no haberlos mirado.*

## Veredicto: **OK REVISOR adenda 4**, con las condiciones de abajo

**Bien:**
- Antes de competir, el motor 3 tiene que pasar las pruebas M3-0…M3-4 y tener el MONTAJE OK.
- La cuenta COMPLETA de gdl se hace con el mismo criterio para los tres motores (ln 3 por elegir motor, ln 29 de la malla); el motor 3 no añade gdl.
- Si un sitio se eligiera mirando la puntuación, costaría ln 2.
- El final entra con 3 + 2 modelos.
- P1 no se aplica en el motor 3.
- D4 pasa a puntuar en todos los modelos, que es lo justo: si no, se premiaría al motor 3 por perder una diana. Lo acepto también con la etapa 1 en marcha, porque se fija sin haber visto resultados (declarado) y vale igual para todos.

## Condiciones (cortas)

1. **Recalibración de los módulos en el motor 3 (decisión del director, PLAN §14.13):** los módulos que pasen el cribado se recalibran en el motor 3 con los mismos datos de Seki que en el motor 2 (g_r con la curva inicial y g_l con la tardía), sin gdl nuevos y con ≤ +8 corridas. Así se quita la desventaja declarada del motor 3. Va como **adenda 4b**, congelada con su sha, antes de correr nada del motor 3.
2. **D4 en TODAS las etapas,** también en el cribado de la etapa 1, porque los módulos de potasio (Kv-D, Shab −40) pueden mover V a 30–100 ms y por tanto el orden. Para que se vea que no cambió nada a escondidas, el banco informa del cribado de la etapa 1 con D4 y sin D4. **Decide el de con D4**, que es la regla vigente.
3. **Supuestos ⚪ del motor 3 que van a la lista de la entrega (0 gdl, fijados antes):**
   - Cm 0,785 µF/cm², sacado de la C total de 595 pF;
   - Ri 164 Ω·cm (central de 103–266);
   - los diámetros del esqueleto de microscopía electrónica (con su encogimiento);
   - Rm despejada con R (τ ≈ 270–295 ms en lugar de los 66 prestados).

   Si gana el motor 3, la entrega lo dirá.
4. **Coste:** 220 + 8 + 24 de parches = **252** como máximo. Que el director lo apunte en el PLAN, porque el último número escrito era 168. Y que el ingeniero mida antes el coste de una corrida del motor 3 (60–150 compartimentos), para repartir las tandas de ≤ 16 sin pasarse de memoria en el PC.

Con la adenda 4b escrita, no hace falta otra revisión. Sigue pendiente el **MONTAJE OK del motor 3** cuando el ingeniero lo pida.

## Comprobación de la adenda 4b (00:56)

Adenda 4b (sha256 21b8a0c7…, comprobado): están las condiciones 1–3. Recalibra g_r siempre y g_l con la tardía (×0,5 / ×2) en el motor 3, en ≤ 8 corridas; D4 puntúa en todas las etapas y decide la versión con D4; la lista de ⚪ del motor 3 va a la entrega. La 4 (coste máximo 252) la apunta el director. **OK completo de la adenda 4 + 4b.**
