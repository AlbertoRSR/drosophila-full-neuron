# Reglas de los DIAGNÓSTICOS de la ronda 4 del banco (PLAN §11.4) — escritas ANTES de medir

*Banco, hora en el nombre. NO puntúan y no ajustan nada. Motor: el sha que imprima cada registro (d4cad0f5 o el de la ronda 3b si se sube). Config `banco/config_corregido.json`, caso principal (B fuera, E 0,5535, EK −97,9 en la 3C y −84,9 en Seki), A 3,97 (A 1 y 8 al lado en el umbral −42), C uso y absoluta, umbral base −43/−42/−41 (margen de Seki) y −40 de referencia, 50 pA.*

## D-1. Umbral efectivo frente al voltaje en el protocolo de la 3C (`banco/diag_umbral.js`)
- Umbral efectivo θ(t) = base + F + C, el que usa el motor para disparar (`b.grabar`: umbral = V0 + dist + subeF + subeC), y el voltaje de la ZONA (el que se compara con θ) y del soma, cada 1 ms.
- **Corrida real** (umbral de verdad, SIG 0 y con ruido 5,54 pA / 40 ms, 5 semillas): primer disparo, θ y V en ese instante.
- **Corrida contrafactual sin disparos** (para saber cuánto falta): base + 1000 para que no dispare. F no depende de la base (se graba tal cual). C absoluta tampoco. C de uso SÍ (su curva está centrada en base − 5·(c − 1)): se RECALCULA fuera con las mismas ecuaciones del motor y el voltaje de la zona de cada paso; se valida comparándola con la C grabada en la corrida real antes del primer disparo (diferencia < 0,01 mV, o se informa).
- **Cuánto falta (mV):**
  - (a) para no disparar hasta 0,17 s: déficit = máx(0, máx_{0 ≤ t < 0,17 s}[V_zona(t) − θ_cf(t)]) en la contrafactual SIN ruido; con ruido, la media y el rango de 5 semillas.
  - (b) para no disparar con el soma a −17,6 mV (D11 real): déficit = −17,6 + (V_zona − V_soma en ese instante) − θ_cf(t), en el instante en que la contrafactual con ruido tiene el soma más alto en la meseta (0,3–5,5 s), y también con θ_cf medio de la meseta.
- Se informan θ antes del escalón (−1 a 0 s), a 0,05 · 0,17 · 0,3 · 1,43 s y media de la meseta, separando F y C.

## D-2. El modelo calibrado en el protocolo de Seki frente a sus trazos (`banco/diag_seki_patron.js`)
- Misma célula que la 3C (R pasiva de la 3C, sin sello, EK −84,9). Base −63 (con la corrección de −13 mV, caso principal) y, al lado, base −50 con corriente fija (sin corrección).
- Pulsos de 3 s de +30, +50 y +70 pA (los de la Fig. 2D1 de Seki), cada uno desde la célula asentada 8 s (y además la serie 30 → 50 → 70 con 11 s entre pulsos, como el protocolo). SIG 0 y con ruido 5,54 pA / 40 ms (5 semillas).
- Se da: número de disparos por pulso, instantes, voltaje medio de 0,45 a 2,9 s sin ± 150 ms de disparos, en mV corregidos y sin corregir (+13).
- Al lado, Seki 🟡 (`figuras/seki2D_ruido.md`, sin corregir): +30 pA: 2 disparos (0,064 y 0,154 s), meseta −26,2; +50 pA: ráfaga 0,03–0,32 s + uno a 1,20 s, meseta −16,9; +70 pA: dispara todo el escalón. (Ojo: la orden del director resume «+30 pA 0 disparos; +50 pA 1 a 1,20 s»; la lectura del lector da 2 disparos tempranos a +30 y una ráfaga temprana a +50: se informa lo que dice `seki2D_ruido.md`.)
- Regla de lectura (PLAN §11.4): **si el modelo dispara al empezar también en Seki, el fallo está en el generador de disparos y no en el sello**; si en Seki retrasa o no dispara y en la 3C dispara al instante, apunta al voltaje sostenido por el sello (H8).
