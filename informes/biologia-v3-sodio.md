# V3 · Sodio desplazado: qué dice la biología y cuánto se puede desplazar

*Biólogo, 26/11/2026, tanda 2 (MISION §2 T2, V3; coautor con el matemático). No repito lo ya leído: las tablas de curvas están en `lecturas/sodio-neuronas.md`, `sodio-disponibilidad.md`, `sodio-inactivacion-lenta.md`, `sodio-uso.md` y `fase3-variantes-para.md`. Aquí van el juicio y el MARGEN. Marcas: 🟢 medido · 🟡 figura · ⚪ juicio mío o conocimiento general.*

**Siglas:** Para = canal de sodio de la mosca (gen *para*, proteína DmNav). h∞ = fracción del sodio no inactivada (rápida); s∞ = lo mismo, inactivación lenta; V½ = voltaje de la mitad; k = pendiente; NaP = corriente de sodio persistente; TipE/TEH1 = proteínas acompañantes del canal; DUM = neuronas dorsales de cucaracha; LJP = potencial de unión.

## 0. Respuesta corta

1. **El hecho a explicar está ahora en DOS laboratorios:** la Full dispara desde mesetas sostenidas de **−24 mV** (3C 🟡) y de ≈ **−33 mV** (Salman, meseta ≈ −20 sin corregir 🟢), con umbral **≈ −35 a −21 mV** corregido. Y se bloquea si la meseta sigue subiendo (Salman N4 a −31 mV, 38 s sin disparos 🟢; 3B 🟡). La Full vive en el filo del bloqueo.
2. **En neuronas de insecto la inactivación rápida medida está donde en ovocito:** O'Dowd y Aldrich 1988 (neuronas de embrión de mosca) V½ −40 ± 1, k 6 🟢; DUM de cucaracha −41, k 9,7 🟢; ovocito DmNav9-1 −41,4 / 4,8 🟢. **No hay ninguna medida en LN ni en neuronas adultas de mosca** 🟢 (ausencia).
3. **Fuentes biológicas de desplazamiento a la derecha (+) que existen:**
   - variantes de empalme: hasta **+9 mV** (DmNav14 −32,1; DmNav15 −34,9; 5-3 −35,1 frente a −41) 🟢 (Olson 2008);
   - edición del ARN: en el canal de cucaracha (BgNav) cambia la activación de variantes concretas y en *para* existe la misma edición U→C que crea corriente persistente 🟢 (Song 2004 y trabajos de Dong; ver fuentes) — magnitud en la inactivación de *para*: no medida;
   - diferencias entre laboratorios con el MISMO clon: 5,6 mV (DmNav26, Wang −34,1 frente a Olson −39,7) 🟢;
   - el fluoruro de la pipeta de O'Dowd (KF/CsF 70 mM) desplaza la inactivación hacia negativo en canales de mamífero ⚪ (conocimiento general): la V½ real en neurona podría ser unos mV más positiva que −40.
4. **Fuentes que empujan al revés (−):** TEH1 (−10 mV en la rápida, −13 a −16 en la lenta 🟢, Wang 2013); la lenta de DUM a −70 🟢. Que la Full exprese TEH1 no se sabe.
5. **La pendiente pesa tanto como el desplazamiento:** con V½ −41, a −24 mV queda disponible un 3 % del sodio rápido con k 5 y un **15 %** con k 9,7 (la de una neurona real de insecto, DUM 🟢) ⚪. Usar k de neurona (≈ 6–9,7) en vez de la de ovocito (4–5) equivale a varios mV de desplazamiento sin mover V½.
6. **La temperatura** (los dos laboratorios trabajan a temperatura ambiente, 20–25 °C ⚪) cambia sobre todo las VELOCIDADES (Q10 ≈ 2–3, conocimiento general), no la V½ más de unos pocos mV.
7. **La zona de disparo no está en el soma:** si el escalón entra por el soma y la zona está detrás del cuello (V2), la zona ve un voltaje MÁS BAJO que el soma en la meseta. Cada mV de diferencia soma–zona es un mV menos de desplazamiento necesario. **V2 y V3 no son independientes**: se declaran juntas o se dice cuánto pone cada una.

## 1. Margen biológico que propongo para la línea de PLAN-2 §C

| Pieza | Referencia | Desplazamiento razonable | Extremo (se declara aparte y se justifica) | Fuera de la biología conocida |
|---|---|---|---|---|
| **V½ de la inactivación RÁPIDA** | −41 mV (Wang DmNav9-1; O'Dowd; DUM) | **0 a +10 mV** (−41 → −31) | +10 a +15 (−31 → −26): variante extrema + fluoruro + laboratorio, juntos | **> +15 mV** (V½ > −26): ninguna variante ni neurona medida |
| k de la rápida | 4–7,5 (ovocito) | **4–9,7** (9,7 = DUM, neurona real) | — | > 10 |
| **V½ de la inactivación LENTA** | −44,5 (Wang) | **−5 a +5 mV** (−49,5…−39,5; variantes −44,5…−49,2 🟢) | hasta −60 (TEH1) o −70 (DUM) hacia negativo | desplazarla a la derecha > +5: ningún dato |
| Entrada en la lenta a −24 mV | τ 3,58 s medida a −10 (ovocito) | τ 1–10 s ⚪ (mamífero 1–2 s 🟢 por resumen) | 10–30 s | < 0,5 s |
| Activación (V½) | −29 (Wang) | −37 a −11 (Olson, sin los dos extremos) 🟢 | −48 a −7 (extremos de Olson) | — |
| NaP (persistente) | — | **1,5–10 % del pico** (Lin 2009 1,5–6,2 %; Olson ≈ 10 % en 5 variantes 🟢) | — | > 20 % ⚪ |

**Regla de uso** ⚪: el matemático estima con la 3C y con Salman CUÁNTO desplazamiento hace falta (V3). Si sale dentro de «razonable», se acepta; si cae en «extremo», se declara con la combinación que lo justifica; si cae en «fuera», V3 no se cierra con «no puede salir» (MISION §3.6) sino que se mira primero si el cuello (V2) o la pendiente k lo cubren.

## 2. Por qué la propia Full apunta a un desplazamiento pequeño (⚪, cuenta con la regla de Platkiewicz y Brette)

- Con V½ −41, k 5, k_a 5,5 y equilibrio, el umbral a una meseta sostenida de −24 mV queda en ≈ −21 mV; a −31 mV, en ≈ −28 mV (`biologia-v7.md` §3). Es decir, **con las curvas de ovocito SIN desplazar, la célula queda justo en el filo**: dispara a −24 solo con el ruido (3C) y casi nada a −31. Cuadra con lo observado SI la densidad de sodio en la zona basta para disparar con un 3 % disponible. Lo que hace falta mover es **la disponibilidad**, no necesariamente V½: con k 9,7 la disponibilidad a −24 sube de 3 % a 15 %.
- La inactivación lenta es la que más pesa (Wang: s∞(−24) ≈ 0,03 en equilibrio). Que la Full aguante 3–6 s disparando en −24 indica que **la lenta entra despacio a ese voltaje** (τ ≥ varios s) o que está menos desplazada a la izquierda de lo que dice el ovocito. Si la 3C partía de minutos a −46 mV (`biologia-veto-pasivo.md` §3), parte de la lenta ya estaba dentro antes del escalón.

## 3. Lo que NO se sabe (y no se puede inventar)

- Qué variantes de empalme y de edición de *para* hay en la Full (no existe atlas de transcriptoma de LN anotadas; `lecturas/subunidades-sodio-potasio.md`).
- Si la Full lleva TipE o TEH1.
- La velocidad de entrada en la lenta a −40…−20 mV en cualquier canal o neurona de insecto.
- Si la actividad reajusta el empalme de *para* en LN adultas: en motoneuronas de larva la actividad cambia el empalme (exones que suben la NaP) y la cantidad de Para (vía Pumilio) (Lin y otros 2012, J Neurosci, laboratorio de Baines; Mee y otros 2004, J Neurosci — citados de memoria ⚪, sin releer aquí) — en LN adultas, sin dato.

## 4. Fuentes nuevas de esta nota (lo demás, en las lecturas citadas)

- Song W, Liu Z, Tan J, Nomura Y, Dong K (2004) RNA editing generates tissue-specific sodium channels with distinct gating properties. J Biol Chem (2004; PMID 15136570) — búsqueda web, resumen: la edición explica la activación desplazada de BgNav1-1 y 1-2 🟢 (resumen). https://pmc.ncbi.nlm.nih.gov/articles/PMC3066004 · https://pmc.ncbi.nlm.nih.gov/articles/PMC511065 (resultados de la búsqueda; texto completo NO leído).
- Edición U→C en BgNav y en *para* que genera corriente persistente (trabajos del laboratorio de Dong; resultado de búsqueda, sin leer el texto completo) 🟢 resumen.
- Olson 2008: https://pmc.ncbi.nlm.nih.gov/articles/PMC3056540 (ya leído en `fase3-variantes-para.md`).
- Platkiewicz J, Brette R (2011) PLoS Comput Biol 7:e1001129 (regla del umbral; ya usada en `sodio-disponibilidad.md`).
