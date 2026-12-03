# M3 · ¿Biología o calibración? La Full final, pieza a pieza (biólogo, 03/12/2026)

*Lo pide `roles/biologo.md` §1: el veto del biólogo sobre el mecanismo final. Tenía que estar escrito **antes** de la Fase 3 y no lo estaba: lo escribo ahora, después de la elección (M3-16), y lo digo. No cambia la elección, que hizo `elegir.js` y no se reabre. El director responde en `DECISIONES-3.md`.*
*Final: `entrega/full-v3/parametros.json` (= `candidatos/f2r_0_g45`). Alternativa: f2k_g45_k16 (lo mismo + KCNQ 1,6). Marcas: 🟢 medido · 🟡 leído de figura · ⚪ supuesto o calibrado.*

| Pieza | ¿Existe en la Full? | Dato | Uso | **Veredicto** |
|---|---|---|---|---|
| Canal Para con la s∞ lenta de Wang **sin desplazar** (−44,5/5,6), con sus τ (3,58 s; 81/19) | sí (Para está en el 94 % de las neuronas adultas, Ravenscroft 2020 🟢) | 🟢 Wang 2013, ovocito, DmNav9-1 sola | ⚪ de origen 🟢 (ovocito, prepulsos de 60 s, τ a −10 mV) | **Biología** de origen, usada fuera de sus condiciones. Mucho mejor que TEH1-s (la quimera de la v2): curva y tiempos son de la misma preparación |
| h y activación de O'Dowd (−40/6; −25/4,3) | sí | 🟢/🟡 neuronas de embrión | ⚪ de origen 🟢 | Biología, mezclada con el ovocito ⚪ |
| g_Na 45 y Kdr = 2,5·g_Na | densidades sin medir en LN | ninguno | ⚪ | **Calibración** mirando A2 y B |
| Membrana A: Rm 1,0 kΩ·cm² hasta 66 µm y 50 en el resto | posible; no medida en ningún insecto | 🟢 Salman (R, τ); en contra Gouwens y Wilson (PN); a favor N4 (1 célula) | ⚪ | **Calibración** con Salman. C pasiva, por construcción |
| Zona de disparo repartida 20–150 µm | sí, en algún sitio | 🟢 cualitativo (Schenk y Gaudry: «primary neurites») | ⚪ | Supuesto. **El dato apunta más cerca** (en la 7178, el neurito sin entradas es 6–66 µm) |
| P = 0 (sin sodio persistente) | dato en contra (≈ 10 % en ovocito) | 🟢 en contra | ⚪ | Supuesto |
| Sin potasio de reposo (KCNQ 0 en el final) | sin dato | ausencia 🟢 | ⚪ | Supuesto |
| Reposo −65 | | 🟢 Salman | ⚪ calibrado | Calibración (con un dato que no es exigencia) |

**Hipótesis refutadas por la regla 4.4** (|z| > 3 en la Fase 3; `informes/m3-eleccion-fase3.md`). Se declaran como **fallos de fondo** de la entrega, no como «otro fallo»:
1. **R6 (altura del disparo en el soma: 12–16 mV frente a 29,1).** La refuta el conjunto «zona repartida hasta 150 µm + membrana A con el soma muy conductor»: el disparo nace lejos y llega atenuado. Los dos laboratorios ven disparos más altos (Salman, 23–42 mV), así que el fallo es del modelo.
2. **R8 (meseta de −33 a −37 mV frente a −23,6).** La refuta la membrana A (R ≈ 77 MΩ) para la célula de la 3C. La R de la 3C es ≥ 174 MΩ.
3. **R1 (dispara en el segundo antes del escalón en 20 de 20 semillas).** El final es inestable a −45,3 mV sin un potasio de reposo; la alternativa con KCNQ es estable, pero el ruido la hace disparar.

**Veredicto del biólogo: NO VETO, con reservas escritas.**
- No veto porque el canal de sodio es ahora biología de origen, sin la quimera de TEH1-s. Las 4 Full responden en 20 de 20 semillas con la membrana A, y lo calibrado (densidades y Rm) está declarado, con su dato y su margen.
- Reservas:
  - es **más calibración que biología** en la membrana y en las densidades;
  - la respuesta en la red es una ráfaga casi fija en cada célula (72–76 Hz), no graduada;
  - la 3C fiel **falla** (el final es el que menos falla).
- `RESULTADO.md` debe decir las tres cosas.
