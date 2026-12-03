# Ruido de CONDUCTANCIA en el banco (técnico; adenda 5c, PLAN §14.25–14.27)

*23/11/2026. Método: `informes/ingenieria-ruido-d17.md` (ingeniero), con las condiciones de la revisión 49. Este informe solo describe la implementación y sus pruebas; no mira D17.*

**Siglas:**
- OU = ruido «con memoria» (Ornstein-Uhlenbeck), η;
- E_n = potencial de inversión del ruido;
- VREF = −23,55 mV (la meseta de la 3C, donde se calibra σ);
- D6 / D13 = ruido en la meseta / antes del escalón.

## 1. Qué cambia

**`banco/f2/f2lib.js`** (sha 6e33fd4c…; copia `f2lib.js.bak-20261123-0325`):
- **Corriente de ruido en el electrodo:** η·(E_n − V_soma)/(E_n − VREF).
  - Variable de entorno `EN` (mV), u opción `en` en `corre3C`, `reposo` y `ruidoD6`. `VREF` también es variable (−23,55 por defecto).
  - **Sin EN, o con EN = ±Infinity, es η como siempre: el mismo resultado bit a bit** (adenda 5c, punto 5).
- **`calibrarEN(c3, rz, { NS })`:** busca E_n con D13 (sd antes del escalón, lectura vectorial), con σ y τ de D6 (`rz = ruidoD6(...)`) y las semillas 1001… .
  - **Tramos.** La sd en D13 depende de |E_n − V_antes|/|E_n − VREF|: vale 0 en E_n = V_antes y crece a los dos lados. Por eso se busca por tramos, en un orden fijado antes de medir:
    1. [−300, −46,3]: el lado del cloro que prevé el ingeniero;
    2. [−44,3, VREF − 2];
    3. [VREF + 2, +300]: el lado excitador.
  - **Sin recortar.** El intervalo llega a ±300 mV para informar E_n aunque salga de −90…0 (adenda 5c, punto 2); se marca con `fueraDe90a0`.
  - **Evaluación no válida (cuenta como ruido «infinito»):**
    - si la célula dispara ANTES del escalón;
    - si V antes se aleja más de 1,5 mV de −45,3, por ejemplo cuando se queda pegada en E_n con sd ≈ 0 falso;
    - si la ventana sale vacía.
  - **Si ninguna E_n cruza:** `{ imposible, EN: el mejor borde }`; el modelo compite con ese borde (método del ingeniero, §3.3).
  - **Coste:** D13 se mide con corridas cortas (600 ms de escalón, sin «post»). D13 solo usa la ventana de antes del escalón, que es idéntica con la misma semilla.

**Motor 3:** funciona sin tocar nada a través de `motor3/banco3.js`, que usa `f2lib` y `S.v(0)`.

**Referencia de la fase 1:** puede llevar el MISMO ruido con un cambio mínimo, ya hecho en `banco/banco_full.js` (sha 727dde76…; copia `banco_full.js.bak-20261123-0325`).
- Son 2 líneas (`corre` y `reposo`) más la definición de `ruidoI`.
- Lee la misma variable de entorno `EN`. Sin EN, o con EN = Infinity, da bit a bit lo mismo.
- No tiene `calibrarEN` propio: E_n se calibra en el motor 1 con su propio D13, corriendo `banco_full` con varios EN (bisección del banco).
- Si el revisor prefiere no tocar su código, corre con el ruido de siempre y la entrega lo dice (adenda 5c, punto 3).

## 2. Pruebas (en el PC por `banco/turno.sh`; `motor2/pruebas/ruido_en.js` y `ruido_en_f1.js`)

| Prueba | Motor 2 (B3: Ping 5/1500, g_Na 181, g_Kdr 0,1) | Motor 3 (Ping 3,5/3580, g_Na 40, g_Kdr 3) | Fase 1 (`banco_full`, configuración por defecto) |
|---|---|---|---|
| Sin EN = f2lib/banco_full de antes | ✓ bit a bit (2 semillas × 3300 voltajes; 22 y 19 disparos; reposo) | ✓ bit a bit | ✓ bit a bit (corre y reposo) |
| E_n = ±∞ = sin EN | ✓ bit a bit | ✓ bit a bit | ✓ bit a bit (EN=Infinity) |
| E_n = −1e9 | diferencia máx. 2,4e-4 mV, mismos disparos | 4,6e-7 mV | — |
| factor = 1 en VREF | ✓ | ✓ | — |
| calibrarEN (2 semillas, solo información) | **imposible**: la célula dispara antes del escalón con cualquier E_n (borde −300). Lo previó el ingeniero: la ganancia del motor 2 en reposo es enorme | **E_n −56,2 mV**, D13 1,233 (real 1,236), 9 evaluaciones; el ingeniero preveía −57,5 | con E_n −55 cambia la huella; reposo −63,06 mV |

**Registros:** `motor2/ruido_en_m2.log`, `motor2/ruido_en_m3.log`, `motor2/ruido_en_f1_*.log`.
