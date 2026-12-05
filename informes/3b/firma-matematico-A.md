# Firma del recuento de números libres de full-A — matemático, 04/12/2026

*MISION §2.6 y mi papel, punto 4. Revisado: `modelos/full-A/parametros.json` (valores, origen y numeros_libres) e `informes/3b/familia-A.md` §2–§5. Solo datos de ajuste.*

## Veredicto: **FIRMO 6, con una condición** (abajo). El modelador proponía 5.

| # | Número o elección | ¿Cuenta? | Razón |
|---|---|---|---|
| 1 | Rm (26 kΩ·cm²) | sí | Ajustado a J2 (forma pasiva de la 3C) |
| 2 | E_fuga | sí | Ajustado a J2-V0 (supuesto escrito: la 3C sin sostén) |
| 3 | g_Na | sí | Ajustado a J3-S |
| 4 | g_Kdr | sí | Es una regla física (el mínimo que repolariza), pero el modelador la cuenta, y lo acepto: es conservador |
| 5 | Variante de Para (DmNav22) | sí | Elección discreta (M3B-06 c) |
| 6 | **Sitio del Na (bloque del soma frente a uniforme)** | **sí** | **Elección discreta tomada mirando datos de ajuste:** la variante uniforme se descartó porque J3-S no sube y el reposo es inestable en el sostén de Salman. MISION §2.6: «las elecciones discretas también cuentan si se tomaron mirando los datos». Que b ≡ c no cambia nada: la elección es entre (a) y (b/c). |
| — | g_axial (4 compartimentos) | no | Calibrado a la respuesta del árbol, no a datos de la Full; la regla se fijó antes de mirar disparos |
| — | Cinética del Na (compuerta h ajustada a Wang) | no | J5: valores de partida de la literatura, no de la Full |
| — | g_A = 0 | no | La pieza no entró: no añadir no suma números |
| — | Números de registro (sello, corriente de la 3C, LJP, R_e, olor) | aparte | M3B-05: van aparte, iguales para todos, dentro del AIC/BIC |

**Admisión con 6 (MISION §2.6: de 6 a 8, solo si cada número de más baja Σz² de ajuste en más de 2,5):** el número 6 sí la cumple. La alternativa uniforme no puede reposar en −45,3 mV ni mantener el sostén de Salman, y eso supone una diferencia de Σz² de ajuste muy por encima de 2,5 (`informes/3b/familia-A.md` §2: «a refutada»). **Queda admitido.**

## Condición (hace falta antes de la Fase 3)

MISION §2.6 exige que todo número fijado con margen de la literatura lleve **un análisis de sensibilidad que demuestre que el resultado no depende de él; si depende, cuenta como libre**. La tabla de sensibilidad de `familia-A.md` §2 solo cubre Rm, E_fuga, g_Na y g_Kdr. **Faltan los números fijados con margen**, en sus extremos, sobre J1-tau, J2-V0, J2-salto, J2-meseta, J3-3C, J3-S y J4:
- fracción persistente: 0 y 14 %;
- E_Na: +55 y +113 mV;
- escala de τ: ×1,4 y ÷1,4;
- Cm: 0,8 y 2,6 µF/cm²;
- Ri: 100 y 300 Ω·cm;
- Kdr: V½ −14 y −6 mV, y k 5 y 12.

**Regla:** si en el extremo de su margen un número mueve la z de algún rasgo de ajuste en más de 1 (una σ), cuenta como libre, y el total se recalcula con el listón de BIC. El modelador puede hacerlo con sus cuentas ligeras (deterministas, sin cola).

## Notas para el informe (no cambian el recuento)

- **J4 es un interruptor dentro de su σ:** con ±10 % de g_Na, g_Kdr o Rm, pasa de +0,91 a ≈ 0 mV/disparo. El bloque R mide A1, A2r y A2-grad, no J4, así que no lo recoge. Va en el informe final como fragilidad del freno por disparo.
- **J3-S sin decidir (z ≈ −2,9),** con su frase acotada (§3 del informe A). Es de ajuste, con Salman «tipo no verificado».
- **I_escalon de la 3C ≈ 1,8 nA,** por el Kdr abierto a −24 mV. Solo informa (REPARTO §4), pero entra tal cual en el bloque B. Bien que esté escrito antes.

Firmado: matemático. `firma_matematico` de `parametros.json` puede poner «6, condicionada a la sensibilidad de los números con margen (informes/3b/firma-matematico-A.md)».
