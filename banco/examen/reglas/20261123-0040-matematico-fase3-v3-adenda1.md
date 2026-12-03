## 6. Adenda 1 a la v3: el módulo M2 concreto (23/11, antes de simular)

El biólogo ha concretado M2 (`informes/biologia-fase3-A.md` §3) con datos y **0 números continuos nuevos**. Sustituye a la fila M2 genérica de los §1 y §3 (g_D × 3 y τ × 2):

- **M2a:** inactivación lenta de Shab centrada en −40 mV (Hardie 1991 🟡; variante `shab_hK_vh40`), frente a −56,3 (canal en Sf9). Elección ln 2.
- **M2b:** componente lenta de la inactivación del potasio A de Gunay 2015 (aCC; números del código de Megwa 2023 🟡): 5 % de la g, b2∞ V½ −44,2, k 1,5, τ 135 ms; en Shal (cuerpo) y Shaker (zona de disparo). Con o sin ella: ln 2.
- **Puntos por base:** M2a, M2b y M2a + M2b = 3, cada uno con malla + curva + 3C → 9 corridas por base, **18 en total** (antes 36).
- **Etapa 1 = 78 corridas** (antes 96); **total máximo 150 + 12 de parche.**
- Lo demás de la v3 no cambia.

**Predicción del biólogo, escrita antes:**
- con M2a, el primer disparo se reparte entre ≈ 0,05 y 0,5 s sobre las semillas, y casi nunca sale a < 20 ms;
- si sigue saliendo a < 20 ms, la causa es la subida rápida de 15 mV que llega a la zona de disparo, y eso lo miran el técnico y el ingeniero.

**Descartados por el biólogo (no compiten):**
- Shal disponible a −45 mV: Ping 2011 🟢 dice que a −45 mV está entero inactivado;
- Kv1 de mamífero: sin datos en la mosca;
- NaP, calcio T y cac como retraso: son corrientes de entrada y adelantan el disparo. M3 (NaP) sigue compitiendo por el resto de las dianas.
