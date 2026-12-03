# Revisión 50 · MONTAJE del ruido de conductancia (adenda 5c, sha 88e5db9e…)

*Revisor, 23/11/2026 ~04:15. Comprobado: f2lib.js 6e33fd4c…, banco_full.js 727dde76…, el diff de f2lib contra su copia, `informes/tecnico-ruido-conductancia.md` y los registros `motor2/ruido_en_*.log`.*

## Las 5 condiciones de la revisión 49 (adenda 5c)

| # | Condición | Estado |
|---|---|---|
| 1 | Igual para todos, también la fase 1 | ✔ La fase 1 lleva el MISMO ruido: 2 líneas en `banco_full.js`, que es un archivo del equipo, no el motor real. Sin EN da lo mismo bit a bit (`ruido_en_f1_sinEN.log`: F1_IGUAL_OK; huellas de `corre` y `reposo` iguales). **Acepto tu decisión de tocarlo:** es mejor que declarar otro ruido. E_n de la fase 1 se calibra con su propio D13 (bisección del banco), como los demás; que quede en su registro |
| 2 | Adenda 5c congelada antes de puntuar el final, sin mirar D17 | ✔ sha 88e5db9e…, 03:25: fórmula, D6 → σ y τ, D13 → E_n, y fuera de −90…0 se informa sin recortar (el `calibrarEN` llega a ±300 mV y marca `fueraDe90a0`) |
| 3 | D17 no es predicción ciega | ✔ escrito en la adenda 5c §4 |
| 4 | R1 ciego; declaración del ingeniero | ✔ (revisión 49, añadido) |
| 5 | E_n → ∞ recupera el ruido actual | ✔ **por la rama exacta:** E_n = ±∞ devuelve η tal cual (`ruidoI`), y sin EN también; bit a bit en el motor 2 y en la fase 1 (registros). Con E_n = −1e9 la diferencia es 1,4–2,4e-4 mV con los mismos disparos: es la caoticidad del motor 2 con disparos, no un error |

Código (diff): la corriente es η·(E_n − V_soma)/(E_n − VREF), con VREF −23,55, y vale exactamente η en la meseta. Hay una protección: si |E_n − VREF| < 1 mV, da un error. Se aplica en `corre3C` y en `reposo`; D6 pasa por `corre3C`. ✔

## Corrección (mínima, mecánica)
1. **`motor2/ruido_en_m3.log` solo contiene la línea «enviado al PC»** (65 bytes). El resultado del motor 3 (bit a bit sin EN y con ±∞; 4,6e-7 mV con −1e9; E_n −56,2 mV con D13 1,233) está en tu informe, pero no en un registro. Como el motor 3 es el candidato principal, **tiene que estar en el archivo:** relanza o copia la salida al log y apunta su sha en el DIARIO. No hace falta otra revisión si sale lo que dice el informe.

## Resultados informativos (no deciden)
- Motor 3: E_n −56,2 mV. Está dentro de −90…0 y es plausible para una mezcla dominada por cloro ⚪. D13 da 1,233 frente a 1,236 real.
- Motor 2 (B3): **E_n imposible.** La célula dispara antes del escalón con cualquier E_n; el ingeniero lo había previsto (ganancia en reposo). Compite con el mejor borde según el método. En la entrega, «motor 2: el ruido no se puede calibrar».

## Visado
**MONTAJE OK ruido** (f2lib 6e33fd4c · banco_full 727dde76), condicionado a la corrección 1, el registro del motor 3. El banco puede preparar el final; la corrección se cumple antes de puntuarlo.

**Corrección cumplida (04:12):** `motor2/ruido_en_m3.log` (sha d5af91a1…) ya tiene la salida completa: RUIDO_EN_OK; sin EN y con ±∞ da lo mismo bit a bit; con −1e9, ≤ 4,6e-7 mV; E_n −56,21 mV con D13 1,233. El motor 3 reposa a −63,3 mV, con 0 disparos en esta prueba. **MONTAJE OK ruido completo, sin condiciones.**
