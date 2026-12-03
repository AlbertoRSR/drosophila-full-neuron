# Lista de parches mínimos de la fase 3 — BORRADOR del biólogo, PENDIENTE DE LA FIRMA DEL DIRECTOR

*23/11/2026. FIRMADA Y CONGELADA por el director (ver al final). Corrección 3 de la revisión 40. Regla de la fase 3: v3 §4 y adendas. **No está congelada:** la firma el director, se calcula su sha y se congela ANTES de ver la etapa 1. El matemático queda fuera. No he visto ningún resultado de la fase 3.*

**Reglas de uso (las de la v3 §4):**
- un parche solo entra si el ganador tiene alguna diana con la real fuera del 1–99 % de sus semillas y ningún módulo con base biológica la mejora;
- cada parche tiene 1 gdl y cuesta 2 en la puntuación; solo entra si, aun así, sube la del ganador;
- como mucho DOS parches, de uno en uno (12 corridas cada uno: 2 valores × mezcla de 6); el segundo solo si tras el primero sigue habiendo una diana fuera del 1–99 % y, con su coste de 2, sube la puntuación (decisión del director, PLAN §14.6: Alberto pide la mejor neurona posible con los parches mínimos);
- **se usa el primero de esta lista cuya diana sea la que falla.** Si fallan varias, el de la diana con peor percentil. Si hay empate, el orden de la lista.

Fuera de la lista, nada.

| # | Parche (1 gdl) | Qué hace | Diana que toca | Valores (2, fijados ahora) | Sentido biológico |
|---|---|---|---|---|---|
| **P1** | **Resistencia del tallo por encima del margen anatómico** | Retrasa la subida en la zona de disparo: la zona recibe más filtrada la subida rápida del cuerpo, así que no hay disparo a < 30 ms | **D7** | R_tallo = **150 y 300 MΩ** (anatomía: 51 [32–82]) | La resistencia interna de las LN no está medida (en las PN es de 103–266 Ω·cm; Gouwens y Wilson 2009 🟢). Un tallo con estrechamientos o varicosidades, o con la zona más lejos, sube la resistencia en serie. Contradice el margen anatómico ⚪ (diámetro medido en el conectoma, que es microscopía electrónica con su encogimiento) |
| **P2** | **Escalón real distinto de 50 pA** (fuera de la mezcla 40/50/60) | Cambia la corriente; la R de cuerda se recalcula con ΔV 21,75 (que es dato) y, con ella, el peso relativo de las conductancias | **D8** (disparos en 0,5–1 s) | I = **30 y 75 pA** | El escalón de la 3C NO está escrito en el artículo (50 pA ⚪; el texto dice 3 s y la figura 6 s). Es el dato de protocolo más incierto |
| **P3** | **Inversión de la fuga de la pipeta distinta de 0 mV** | Cambia cómo empuja el sello durante el escalón y después de él | **D15** (los tres valores tras el escalón) | E_sello = **−20 y +10 mV** | Un sello con fuga no selectiva invierte en ≈ 0 mV, que es lo que se ha supuesto. Si la fuga es en parte daño de la membrana (paso de K⁺ y Na⁺ en otra proporción), invierte en otro sitio ⚪. Deducción de la fase 1, sin medida |
| **P4** | **Memoria del ruido (τ del OU) distinta de la de D6** | Cambia la frecuencia de los cruces por el ruido y, con ella, los tardíos | **D9** (disparos después de 2 s) | τ_OU = **×0,5 y ×2** del valor de D6 | El ruido in vivo viene de las sinapsis de las ramas (receptores de acetilcolina y GABA de cinética distinta). D6 se leyó en el soma, filtrado por la membrana: la memoria en la zona de disparo puede ser más corta ⚪. Amplitud y sitio NO se tocan (prohibido meter ruido en la zona) |
| **P5** | **Activación del sodio desplazada** (V½ de m) | Sube o baja el umbral de la zona sin tocar las inactivaciones | **D11** (loma de −17,6 sin disparo) | V½ = **−20 y −30 mV** (hoy −25) | La V½ de activación viene de una lectura gruesa de la figura de O'Dowd (una célula, ± 5 mV 🟡). Los ±5 mV son el error de esa lectura, no un invento |

**Prohibidos como parche** (aunque mejoren):
- sodio en el cuerpo;
- reglas de umbral o refractarias;
- ruido en la zona o en el cuerpo, o subir su amplitud por encima de D6;
- mover las curvas de inactivación del sodio por separado;
- tocar la R total, τ o la capacidad;
- cambiar g_r o g_l después de calibrarlos;
- cualquier pieza que no esté en esta lista.

**Firma del director:** director, 2026-11-23 00:27, antes de ver ningún resultado de la etapa 1. Cambio respecto al borrador: hasta dos parches, de uno en uno. El sha256 de este archivo está en el DIARIO y en PLAN §14.6.
