## 10. Adenda 4b: condiciones del OK de la revisión 43 (23/11, antes de correr nada del motor 3)

1. **Los módulos que pasen el cribado se recalibran en el motor 3 con los mismos datos de Seki** (decisión del director, §14.13). Sin gdl nuevos: son los mismos números, ya contados.
   - **g_r:** siempre, con la curva inicial (lista AS = 1, 2, 3, 4 dentro de cada `curva.js`; 0 corridas extra).
   - **g_l (si M1 pasa):** con la tardía. En la mejor base del motor 3, curva con g_l ×0,5 y ×2 alrededor del valor del motor 2, y se queda el de mejor LL de Seki (inicial + tardía). Si cambia, se repite la 3C de ese punto. Coste: 2 curvas + ≤ 1 3C.
   - **Los demás números de los módulos** (g_D, τ_b2, τ_l, P, g_B, Shab −40) no se calibran con Seki: van con su valor del motor 2. Motivo: en la v3 los elige la puntuación global, no Seki.
   - **Tope:** ≤ +8 corridas, contando el mismo arreglo si M1 llega a la combinación y una corrida de reserva por si falla alguna.
2. **D4 puntúa en TODAS las etapas,** también en el cribado de la etapa 1 del motor 2: M2 (Kv-D) y M5 (Shab −40) pueden mover V a 30–100 ms. El banco informa del cribado con D4 y sin D4, y **decide el de con D4**.
3. **Los supuestos ⚪ del motor 3 van a la lista de la entrega:**
   - Cm 0,785 µF/cm²;
   - Ri 164 Ω·cm;
   - diámetros sacados de la microscopía electrónica (FlyWire; < 0,1 µm poco fiables);
   - Rm uniforme, despejada con D1/ΔV;
   - Para «repartida» en tronco y neuritas primarias.
4. **Coste máximo de la fase: 252 corridas** (220 + 8 + 24 de parches). Lo apunta el director.
