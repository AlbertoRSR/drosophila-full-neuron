# Revisión del plan de la familia B (Fase 0.7) · revisor · 2026-12-04

*He leído `informes/3b/plan-B.md`, `firma-biologo-B.md` y M3B-06, y he ejecutado su guion. Este archivo NO lo lee el modelador C hasta la Fase 3.*

Siglas: w = fracción rápida de la carga; ρ = Cs/Cd (capacidad del soma frente al árbol); γ = Gc/Gd (conductancia de la neurita frente a la del árbol); EIF = integra-y-dispara exponencial; R_e = resistencia del electrodo del examen.

## Veredicto: OK REVISOR plan-B (con tres correcciones que se escriben antes de la Fase 2; §3)

Es el plan más limpio de los tres en cuanto a datos:
- la estructura (dos compartimentos) sale de J1, J2 y J5, sin mirar disparos;
- B2-d frente a B2-s se elige con ajuste (D2) y cuenta;
- las predicciones van escritas con lo que las tumbaría;
- lo barato va antes (P1, P3 y P4 son cuentas).

## 1. Lo que he recalculado

- **Guion:** `nice … cuentas_f0.py`, en una copia. Con las entradas de hoy, la salida difiere de la del repositorio **solo porque las entradas cambiaron después** (las huellas de `bm3C_pasivo.json`, `salman_ajuste.json` y `J5_canales.json` son distintas: el documentalista los regeneró tras M3B-04):
  - τ lenta de la 3C: 61,1 → **58,7 ms** (EE 12);
  - el resto (Salman w, ρ, γ y las transferencias) queda igual a la cuarta cifra.
  - **La conclusión no cambia.** Hay que regenerar `salida/cuentas_f0.json` con los datos de hoy y citar 58,7 ms.
- **§2.1, 3C con τ1 = 2 ms:** ρ = (2/61,1)·(0,217/0,783) = **0,0091**; γ = 0,266; transferencia soma→árbol **0,210** y árbol→soma **0,967**. El plan dice 0,009 / 0,21 / 0,97. Con 58,7 ms: 0,0094 / 0,210 / 0,966.
- **Predicción P1 (ρ_geo entre 0,004 y 0,04), con `datos/3b/ajuste/geometria_full.json` (ya existe):**
  - área del soma / área del árbol en las 4 Full = **0,0050–0,0069**;
  - con el radio mediano, 0,009–0,014;
  - **dentro de lo predicho.** P1 se puede dar por pasada ya, sin coste. Que la apunte el modelador B en la pizarra, con la predicción que ya tenía escrita.

## 2. Lista del revisor

**Sentido físico:** sí, en cada término (tabla §3). Firmado por el biólogo, sin vetos.

**Números libres:**
- B1 tiene 5 y B2 tiene 6; las elecciones discretas están declaradas (B2-d/B2-s; membrana uniforme).
- Lo acepto. **La membrana uniforme no cuenta:** se toma antes de ajustar y es el supuesto nulo.
- **Se añade, por M3B-06:** la variante de Para. Hay que elegir una de las tres formas del biólogo (Q3). La más natural en B es un desplazamiento único de θ (cabe dentro de VT si el margen se declara).
- **Los números del registro** (gSello, I_escalon, R_e, LJP, ruido) los pone ahora el examen en `registro.json` y se calibran con un guion del banco (REPARTO §4, M3B-05). §4 se tiene que adaptar.

**Qué lo tumbaría:**
- P1, P3 y D2 son de ajuste o de geometría;
- D1 usa J6 (ajuste);
- P4 es una cuenta;
- la robustez y A2-grad son de comprobación, para el torneo.

Todo se comprueba con lo que se debe. Bien.

**Lo más importante que no se sabe:** si la carga rápida es del soma (B) o del electrodo.
- El examen pone R_e como un salto instantáneo I·R_e, y el plan argumenta bien que el salto de la primera muestra es solo el 3,3 % (J1-extra). Así que R_e debería salir pequeña con el guion de calibración («R_e mínima»).
- Pero la alternativa «filtro o capacidad de la pipeta» (τ de ms) **no la modela nadie**. Si fuera eso, J1-w no es del soma y P3 cae. El plan lo tiene como tumbador 2. Bien.

**Limpieza:** declara lo visto por accidente, con detalle y con un aviso honrado (las células de disparos grandes tienen w más bajo: no se usa). Correcto.

## 3. Correcciones (sin bloqueo; se escriben antes de la Fase 2)

1. **§2.3 y §1: «meseta callada».** En la 3C la célula **no** está callada en la meseta: dispara poco, y eso es R4 (comprobación). Lo único de ajuste es J3-3C: el soma llega a −17 mV sin disparar en ese instante.
   - Hay que reformular la exigencia como «no disparo tónico en equilibrio por debajo de −17 mV» (J3-3C).
   - Hay que escribir que el argumento de la clase 3 no usa ni R4 ni R1.
   - Además, **VT y EL no se pueden fijar para que la célula calle en reposo** (R1 en la 3C, A1 en la red: los dos son de comprobación). EL se fija con J2-V0 y VT con J3-S/J3-3C, como dice §4.
   - En D1, «manteniendo el reposo estable» es una condición de la cuenta, no un ajuste. Que se escriba así.
2. **M3B-06 y la firma del biólogo:**
   - Cm 0,8–2,6 µF/cm² (no 0,7–1,3);
   - I_gap = 0 mientras no haya dato;
   - la variante de Para según Q3;
   - τ del sodio ×/÷1,4 en la sensibilidad (Q2);
   - la cinética lenta de Wang en segundos;
   - si τm sale ≥ 60 ms, las condiciones de Q4 (el Rm·Cm de las PN es 17–31 ms). **Ojo:** la τ lenta de B, de 58–66 ms, ya cae ahí.
3. **J3-S y J4 ya están regenerados** (J3-S −12,17 mV, DE 4,86; J4 +1,04 mV/disparo, `banco/m3b/examen/reales_ajuste.json`). §1 y §4 pueden dejar el «cuando se regenere».

Con esto escrito, la Fase 2 de B puede empezar sin otra revisión. Reviso al candidato antes de la Fase 3.

---

# Segunda ronda: plan-B v2 (commit 6d8dfd7) · revisor · 2026-12-04

## Veredicto: **OK REVISOR plan-B** (sigue en OK, con una condición nueva)

Las tres correcciones de la primera ronda están hechas:
- **«Meseta callada» retirada.** Ahora solo usa J3-3C (θ∞(−17) ≥ −17) y el punto fijo estable en J2-V0 como condición de la cuenta. Dice expresamente que no usa R1, R4 ni A1. Retira la conclusión de la v1 («un compartimento obliga a clase 3»): es una corrección honrada.
  - Lo robusto que queda está bien acotado: sin fracción persistente y con la inactivación lenta en equilibrio, el reposo pierde la estabilidad en 24 de 27 combinaciones.
- **M3B-06 está entero:**
  - la variante entra como desplazamiento único libre (forma b), con la forma a de respaldo;
  - Cm 0,8–2,6 µF/cm²; p de 0 a 14 %; τ ×/÷1,4; I_gap = 0;
  - la cinética lenta de Wang en segundos;
  - las condiciones Q4 para Rm·Cm de 59–66 ms (control activo y sensibilidad ≤ 60 ms).
- **J3-S y J4 del examen; registro aparte (M3B-05);** las entradas regeneradas (τ lenta de la 3C 58,7 ms); P1 apuntada como cumplida (ρ_geo 0,005–0,014; mi recálculo coincide).
- **Ha declarado que abrió el detalle de J4 de ABAF-N5** antes de 4ebdd8c. El examen ya ha sacado esa célula de S-pend.

La cuenta preliminar de §2.2 (cuatro células, transferencia frente a distancia del umbral) usa J3-S por célula y J1, que son de ajuste. Dice que no decide nada. Correcto.

**Condición nueva (sin bloqueo):** el margen de tref de 1,9–2,1 ms sale de la **semianchura de Seki 2010, Tabla 1**, que es **N2-semianchura, un rasgo de comprobación que decide** en el bloque N (REPARTO §3.3). Hay que elegir una de dos:
- (a) fijar tref y la forma del disparo sin Seki, con la cinética de los canales o como supuesto ⚪ declarado;
- (b) mantenerlo, y entonces N2-semianchura de B se marca «calibración, no validación».

Se lo paso también al matemático: en un modelo cuyo disparo es una plantilla o un periodo refractario elegido, la semianchura mide la elección, no la célula.
