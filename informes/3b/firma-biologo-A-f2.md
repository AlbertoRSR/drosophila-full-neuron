# Firma del biólogo · piezas de la familia A en la Fase 2 (P5, P6, P7) — 04/12/2026

*Revisión, pieza a pieza, de la propuesta del modelador A, tal como me la pasa el director. Cifras re-comprobadas en el original: Wang 2013 (texto, Tablas 1, 2 y S1; Fig. 2A; `datos/3b/ajuste/J5_canales.json` para las Fig. 5B y 5D), O'Dowd y Aldrich 1988 (Tabla 1, Fig. 5), Peng y Wu 2007 (Tabla 2 y Métodos) y Gouwens y Wilson 2009. Marcas: 🟢 medido · 🟡 de figura · ⚪ supuesto o «mi juicio».*

**Resumen:** se firman P5 y P6, con condiciones. **P7 tiene un número mal tomado y no entra hasta que se corrija** (veto del número, no de la pieza): la «IP» de Peng y Wu 2007 es la corriente de **pico**, no la sostenida.

## P5 · Sodio Para
| Elemento | Fuente y comprobación | Veredicto |
|---|---|---|
| Curvas de DmNav22: activación −26,7 / 5,8; inactivación rápida −40,7 / 4,8; lenta −49,2 / 3,7 mV | Wang 2013, Tabla 1 🟢 (cifras exactas). Ovocito → «⚪ de origen 🟢» | **Firmado.** Elegir la variante «la que mejor casa con O'Dowd» (inactivación rápida de −40,3 / −40 ± 1 mV en neuronas de la mosca, O'Dowd y Aldrich 1988, Tabla 1) es un criterio biológico razonable, porque usa una neurona de mosca y no datos de la Full. **Cuenta como elección** (M3B-06), como bien decís. Ojo: O'Dowd usa prepulsos de 500 ms y Wang de 100 ms; la coincidencia es aproximada. |
| Consecuencia que hay que tener presente | Con DmNav22, a −45,3 mV: h∞ ≈ 0,72 y s∞ ≈ 0,26, así que queda ≈ 19 % de sodio disponible en equilibrio (mi cálculo con la Tabla 1, ⚪). La lenta de DmNav22 (−49,2) es de las más negativas sin TEH1 | Informativo: la estabilidad a −45,3 mV dependerá mucho de s. |
| Cinéticas de DmNav9-1 (Fig. 5B: entrada a −50/−45/−40 mV; Fig. 5D: recuperación) prestadas a DmNav22 | Son las únicas medidas (Wang solo midió cinéticas en DmNav9-1). 🟡 figura; en el uso, ⚪ prestadas | **Firmado**, con una nota: en DmNav9-1, a −50 mV, la τ de **entrada** (11,5 ms, Fig. 5B) y la de **recuperación** (5,46 ms, Fig. 5D) difieren en un factor 2. Una sola compuerta h de tipo Hodgkin-Huxley no puede dar las dos; hay que declarar cuál se prioriza y poner la otra en la sensibilidad. A −70 mV, Wang (Fig. 5D) da 2,18 ms y O'Dowd 4,6 ms: es otro factor 2, que también va al margen. |
| Fracción persistente del 10 % | **La fuente exacta es la leyenda de la Fig. 2A de Wang 2013** («persistent current (10 % of the maximal transient peak current)», medido en DmNav9-1 ± TipE/TEH1). La Fig. 3B (suelo ≈ 0,08–0,14) solo lo apoya, a ojo. En DmNav22 no está medido | **Firmado** con el margen 0–14 % (firmas de la Fase 0) y como «⚪ de origen 🟢» prestado de DmNav9-1. Corregid la cita: Fig. 2A, no Fig. 3B. |
| E_Na = +70 mV (margen +55…+113) | Nota común de mis firmas de la Fase 0 (≈ 130 mM de Na⁺ fuera; 1,5 mM en la pipeta) | **Firmado.** |
| m³ con τ_m de 0,1–0,4 ms | Sin dato de la Full. En neuronas de embrión de la mosca, el tiempo hasta el pico baja con el voltaje, en la escala del milisegundo (O'Dowd y Aldrich 1988, Fig. 4A; ellos avisan de que la pinza tarda 0,5–1 ms en asentarse) | **Firmado como ⚪**, con sensibilidad. |
| Sitio: soma + neurita de partida | Q1 de mis firmas: hay base para el sodio fuera del soma (Schenk y Gaudry 2022) y no hay localización de Para en ninguna LN. Un sodio en el soma es compatible con los disparos grandes que se ven en el soma de las LN (Wilson y Laurent 2005; Seki 2010) | **Firmado como elección discreta** declarada. Debe quedar abierta a las otras variantes de sitio del plan. |

## P6 · Una sola compuerta lenta s
| Elemento | Fuente | Veredicto |
|---|---|---|
| s∞ de DmNav22 (−49,2 / 3,7) | Wang 2013, Tabla 1 🟢 | **Firmado.** |
| τ_s de 0,23 s (hiperpolarizado) a 3,6 s (despolarizado) | 0,23 s: componente rápida (81 %) de la recuperación a **−120 mV** tras 60 s a −10 mV, Tabla 2 (DmNav9-1). 3,6 s: entrada a **−10 mV**, Tabla S1 (3,58 ± 0,81). Unidades en segundos (decisión de la Fase 0) | **Firmado con condiciones:** (i) los dos extremos son de DmNav9-1 y de solo dos voltajes (−120 y −10 mV); entre medias, y en particular a −45…−70 mV, la τ es interpolación ⚪. (ii) Dejar fuera la componente de 5,1 s (19 %) **acelera** la recuperación a voltajes hiperpolarizados; está bien llevarla a la sensibilidad, y el informe debe decir si cambia el freno o el rebote. (iii) Con TEH1, la componente lenta pesa el 41 % y tarda 7,1 s (Tabla 2): no aplica a DmNav22 sin TEH1, pero sirve de cota del margen. |

## P7 · Kdr
| Elemento | Fuente y comprobación | Veredicto |
|---|---|---|
| «Kdr = corriente sostenida IP de Peng y Wu 2007, Tabla 2, V½ de activación −13…−17 → −15 mV» | **Mal tomado.** En Peng y Wu 2007, **IP es la corriente de PICO** y IS la sostenida («IP represented the peak current and IS the sustained component measured at the end of pulses», Métodos). La fila «IP half-activation» de la Tabla 2 es la activación del pico del potasio **total**, con la corriente A incluida. En neuronas silvestres: T1 −13 ± 2, T2 −17 ± 1, T3 −17 ± 1 y **T4 −10 ± 2 mV (n = 24)**. Según los autores, **T4 es la que «consists of mostly Shab currents»** (Resultados) 🟢. Preparación: neuronas «gigantes» de embrión en cultivo, a temperatura ambiente, con TTX y Cd²⁺ | **No entra con −15 mV.** Para un Kdr de tipo Shab, el número con base es **V½ ≈ −10 mV (margen −14…−6), el de las neuronas T4**, como «⚪ de origen 🟢». Si queréis un rango que cubra los cuatro tipos, que sea −17…−6 mV, declarado. |
| k = 9 mV, n⁴, τ_n de 1–5 ms | Sin dato directo (Peng y Wu dan la activación del pico, no la pendiente de la Shab sola) | **Firmados como ⚪**, con sensibilidad. |
| E_K = −98 mV | Fuera, 3 mM de K⁺ (baño de Barth-Maron y de Salman); dentro, ≈ 141 mM (140 KOH + 1 KCl en la pipeta de Barth-Maron); kT/e = 25,4 mV → −97,8 mV. **Coincide con Gouwens y Wilson 2009**, que dan E_K = −97 mV para sus soluciones 🟢 | **Firmado.** En el árbol lejano, el K⁺ interior no está dializado por la pipeta, pero no se espera que difiera mucho (mi juicio). |

## Qué tiene que cambiar antes de entrar
1. **P7:** V½ del Kdr = −10 mV (margen −14…−6; T4 de Peng y Wu 2007, Tabla 2), no −15 mV, y la cita corregida: IP es el pico.
2. **P5:** la fracción persistente se cita en Wang 2013, Fig. 2A (leyenda). Hay que declarar qué τ de h se prioriza (entrada o recuperación) y llevar la otra, y O'Dowd a −70 mV, a la sensibilidad.
3. **P6:** el informe dice qué pasa con la componente de 5,1 s.

---

## P7b · Potasio A (I_A = g_A·a³·b·(E_K − V), en el soma; «solo si gana su sitio») — 04/12/2026

**Lectura de Peng y Wu 2007 comprobada.** La fila «IA, st-st inactivation V1/2, mV» de la Tabla 2 **es** la inactivación en estado estacionario de la corriente A. En neuronas silvestres: T1 −50 ± 4 (n = 6), T2 −53 ± 3 (n = 7), T3 −43 ± 3 (n = 11) mV. El protocolo: prepulso de 500 ms y prueba a +60 mV, desde −80 mV, en neuronas «gigantes» de embrión en cultivo a temperatura ambiente. 🟢 Esta vez la lectura es correcta. «IP half-recovery time» (67 ± 5 / 74 ± 8 / 84 ± 11 ms en T1, T2 y T3) es la semirrecuperación de la corriente de **pico** con pulsos gemelos. Lo que se recupera es la parte que se inactiva, es decir, sobre todo la A: vale como «⚪ de origen 🟢».

| Elemento | Fuente | Veredicto |
|---|---|---|
| Que exista un potasio A en la Full | Existe en neuronas de la mosca: Shaker y Shal (Peng y Wu 2007; Ryglewski y Duch 2009; Groschner 2018, células de Kenyon in vivo). **Ninguna medida en LN** → grado C | **Firmado** como pieza condicional, que entra solo si baja Σz² de ajuste en más de 2,5 y **cuenta**. |
| Activación V½ −20 mV (Groschner 2018: −20,3 ± 1,6), k = 9 ⚪, a³ ⚪ | Groschner 2018, Resultados (Fig. 3C–D), corriente A de células de Kenyon αβc (Shal) 🟢 | **Firmado** como «⚪ de origen 🟢». |
| **Inactivación V½ −52 mV, de Peng y Wu (T1/T2)** | **Ojo: el mismo artículo de Groschner da, para la misma corriente y en la misma célula, una inactivación de −72,9 ± 1,2 mV.** Mezclar la activación de una preparación (adulta, in vivo) con la inactivación de otra (cultivo de embrión) crea un canal que no se ha medido en ningún sitio, y la diferencia es de **21 mV** | **Firmado con condición:** la inactivación lleva un margen de **−73 a −43 mV** (Groschner y las tres clases de Peng y Wu), y el informe dice cuál se usa y por qué. Mi juicio: el par coherente por defecto es el de Groschner (−20,3 / −72,9, la misma neurona adulta), con Peng y Wu en la sensibilidad. |
| **Consecuencia para tu razón física** («disponible en el sostén de Salman, casi inactivado en el reposo de la 3C») | Con k = 6, la fracción disponible b∞ vale: con V½ = −52 mV, 0,25 a −45,3 mV, 0,74 a −58,3 y 0,90 a −65; con V½ = −72,9 mV, 0,01 a −45,3, 0,08 a −58,3 y 0,21 a −65 (mi cálculo) | La razón física se sostiene en los dos casos («más disponible abajo que arriba»), **pero su tamaño cambia mucho**. Que la sensibilidad cubra el margen entero; y el voltaje de Salman, con el LJP de −13 mV (`preparaciones.md`). |
| τ_b de entrada 30 ms ⚪ | Groschner 2018 da la τ de inactivación de esa corriente: 37,2 ± 2,4 ms a +50 mV 🟢 | **Firmado.** Mejor usar **37 ms** como valor «⚪ de origen 🟢», con 30 en el margen. |
| τ_b de recuperación ≈ 107 ms (t½/ln 2) | Semirrecuperación de 67–84 ms (Peng y Wu, Tabla 2) → τ de 97 a 121 ms si la recuperación es de una sola exponencial y completa (⚪), a −80 mV de mantenimiento | **Firmado** con margen de **97 a 121 ms**. |
| τ_a = 1 ms ⚪ | Sin dato | **Firmado como ⚪**, con sensibilidad. |
| En el bloque del soma | Shal suele describirse en soma y dendritas; **no tengo fuente en la biblioteca** para la localización (grado D) | **Firmado como elección**, declarada. |
| g_A calibrado con J3-S | Es un dato de ajuste | **Firmado** (declararlo en ESTADO-3B antes). |
| E_K = −98 mV | Firmado antes (coincide con Gouwens y Wilson 2009) | — |

**Cambios antes de entrar:**
1. Inactivación con margen −73…−43 mV, eligiendo un par coherente; el defecto que recomiendo es Groschner, −20,3 / −72,9.
2. τ_b de entrada: 37 ms (Groschner 2018).
3. Recuperación con margen 97–121 ms.

---

## Adenda M3B-18 (04/12): sensibilidad ×/÷ 2 en las constantes de tiempo del potasio
En la motoneurona de vuelo MN5 (in situ), el tiempo hasta el pico de la corriente de potasio se **dobla** al bajar de 25 a 21 °C (1,05 → 2,2 ms) y casi se dobla otra vez de 21 a 17 °C (3,7 ms) (Ryglewski y Duch 2009, Resultados y Fig. 1). 🟢 Eso es un Q10 de ≈ 5–6. Como la temperatura de los registros solo se conoce de forma aproximada (≈ 22 °C, ±2–3 °C), el margen de ×/÷ 1,4 de la respuesta Q2 se queda corto para el potasio.
**Condición nueva (M3B-18):** τ_n del Kdr (P7) y τ_a y τ_b del potasio A (P7b), con sensibilidad **×/÷ 2**. Para el sodio sigue valiendo ×/÷ 1,4 (no hay dato de su Q10 en la biblioteca).

---

## Cierre del veto P7 (04/12)
Comprobado en `modelos/full-A/parametros.json`: Kdr con act_V12 = −10 mV (margen −14…−6), citado como «Peng y Wu 2007, Tabla 2, neuronas T4 silvestres "mostly Shab"», y la cita de la IP de pico retirada. k = 9, n⁴ y τ_n de 1–5 ms van como ⚪, con la sensibilidad ×/÷ 2 de M3B-18. **El veto P7 queda cerrado. P7 firmado.** Nota: el potasio A (P7b) se probó y no entra (gA = 0; ΔΣz² ≈ 0), de acuerdo con la regla de «solo si gana su sitio».
