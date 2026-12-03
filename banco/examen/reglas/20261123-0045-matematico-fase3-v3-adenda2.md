## 7. Adenda 2 a la v3: M2 definitivo del biólogo (23/11, antes de simular; sustituye a la adenda 1)

El biólogo ha cerrado M2 (`informes/biologia-fase3-A.md` §4). Pasan a ser **dos módulos separados**, que se pueden combinar en la etapa 2:

- **M2 · Kv-D**, la parte lenta del potasio A como canal aparte: g_D·a⁴·b2·(V − E_K).
  - a: la de Gunay 2015 (V½ −17,55, k 7,27), igual que Shal y Shaker en motor2.
  - b2∞: V½ −44,2, k 1,5 (código de Megwa 2023 🟡; dato débil).
  - **τ_b2 ∈ {135 ms (Gunay); 400 ms ⚪}**: ln 2.
  - **Densidad:** central = 5 % del potasio A de cada sitio (cuerpo 0,0049 nS/pF; zona de disparo con factor 0,0555 sobre Para; ramas 0). **Escala ×0,5 / ×1 / ×2**: 1 número continuo.
  - Puntos por base: 3 × 2 = 6 → 6 × (malla + curva + 3C) × 2 bases = **36 corridas**.
- **M5 · Shab con la inactivación lenta en −40 mV** (Hardie 1991 🟡, variante `shab_hK_vh40`), frente a −56,3. «Con o sin», ln 2, sin densidad nueva.
  - Puntos por base: 1 → 1 × 3 × 2 = **6 corridas**.

**Cuentas nuevas:**

| Etapa | Corridas |
|---|---|
| Etapa 1 (M0 4 + M1 32 + M2 36 + M3 12 + M4 12 + M5 6) | **102** |
| Etapa 2 (sigue: como mucho 3 módulos que pasen) | ≤ 38 |
| Etapa 3 | 34 |
| **Total máximo** | **174 + 12 de parche** |

Lo demás de la v3 no cambia.

**Aviso de sensibilidad (biólogo), solo información:** con k 1,5, la disponibilidad de b2 a −45 mV cambia mucho con D1 (0,85 a −46 mV y 0,52 a −44 mV). D1 lo fija el sello en cada modelo, pero el ruido antes del escalón (sd ≈ 1,2 mV) la hace variar entre semillas: eso entra solo en las semillas, no es un número libre. Se informará la disponibilidad media de b2 en t = 0.
