## 13. Adenda 7b y adenda 8: lo que cambia con el diagnóstico del ingeniero (23/11, antes de ver ningún resultado de la ronda 3b)

El diagnóstico está en `informes/ingenieria-motor3-excitabilidad.md`, hecho sin simular en el tiempo.
- **Lo que dice:** el límite no es la geometría, sino el sodio disponible. Con h de Ping y s de TEH1 queda un 1,8 % a −45,3 mV y ≈ 0 a −24.
- **Su predicción, escrita antes:** ni «solo tronco» ni más g_Na harán disparar en la 3C mientras s sea TEH1 y P sea 0.
- **Además:** con g_Na > 58, la ventana del sodio lleva el reposo a −61,5/−63 mV o desestabiliza el reposo (como en B2-m3).

### 13.1 Adenda 7b (condición añadida a la ronda 3b; no cambia las corridas)

- **Antes de pasar al final,** el banco calcula el **reposo libre** de cada candidato de la malla (estacionario sin sello ni corriente, el mismo cálculo de D17 y de la adenda 6).
- Queda **fuera**, y pasa el siguiente por LL de Seki, todo candidato que:
  - no tenga reposo estable;
  - o tenga su reposo estable por encima de −55 mV (más de 2 σ de la diana de la adenda 6, −61,8 ± 3).
- **Motivo:** un candidato que se cae por el reposo no puede ganar con la adenda 6, y correr su 3C sería gastar.

### 13.2 Adenda 8: ronda 3c (márgenes ya declarados de las curvas del sodio en el motor 3)

**Qué cambia:** solo las curvas del sodio, con los márgenes que ya existían. Todo lo demás queda como en B1-m3 (Ping, k_a 3,5, τ 3580).
- h ∈ {Ping; O'Dowd};
- s ∈ {TEH1; Wang DmNav9-1};
- P ∈ {0; «wang» (el P de DmNav9-1)}.
- Son 8 variantes; una ya está corrida (Ping, TEH1, P 0) → **7 nuevas**.

**Malla de Seki por variante:** g_Na {30, 34, …, 120} (la de «Para repartida» de la adenda 7, 17 valores) × g_Kdr {0,1; 3; 10; 30}.
- Una corrida por g_Kdr: 7 × 4 = **28 corridas**.
- Elección mecánica con la misma LL. Filtro de reposo de la §13.1, y además pasivo posible en la 3C (con «protocolo»).
- Pasan al final los 2 mejores.

**Final:** como el §12.2: 12 de mezcla + 4 de repetición = **16 corridas**.

**Total de la ronda 3c: 44 corridas** (6 tandas de ≤ 8).

**gdl:** h, s y P ya están contados en la base (combinación ln 30 y P ln 3), pero ahora se eligen mirando el final de la ronda 3b. Por eso los modelos de la ronda 3c pagan **+ ln 8 = 2,08**, como dijo el ingeniero («elegir mirando costaría ln k»).

**Cuándo se corre:** la decide el director:
- si la ronda 3b da algún modelo que dispara en la 3C con el reposo bien, la 3c es opcional;
- si no, la 3c va a continuación, sin otra regla.

**Coste:** 32 (ronda 3b) + 44 (ronda 3c) pueden pasar del tope de 252: lo dice el banco con su cuenta y decide el director (revisión 53).

**Aviso del ingeniero, escrito antes:** con P «wang» el pasivo de la 3C sale imposible en 4 de 6 casos. Los posibles piden τ_fuga 20–30 ms y sello 0,4–0,5 GΩ, valores raros: si gana uno así, la entrega lo dirá.
