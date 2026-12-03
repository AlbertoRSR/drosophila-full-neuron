# V6 · Full mecanística con los cimientos nuevos (diseño del biólogo para el técnico)

*Biólogo, 26/11/2026, tanda 2 (PLAN-2 P2-26, P2-29, **corregido con P2-35 y P2-38**; §C «V6 · R de entrada 50–130 MΩ»). Vía principal. No simulo. Presupuesto: 60 simulaciones, las corre el banco tras «MONTAJE OK V6». Marcas: 🟢 medido · 🟡 figura · ⚪ supuesto o calibrado.*

**Siglas:** R = resistencia de entrada en el soma; Rm/Cm = resistencia/capacidad de la membrana por superficie; Ri = resistencia del citoplasma; τ_m = Rm·Cm; Para = canal de sodio; h/s = inactivación rápida/lenta del sodio; Kdr = potasio retardado (Shab); KCNQ = freno B; Shaker = freno E; ΔV-3C = 21,7 mV, el salto de la meseta de la 3C; I_ΔV = corriente que da ese salto en el modelo.

## 0. La célula, en 6 líneas

1. Árbol REAL de la 7178, Rm uniforme que da **R ≈ 200 MΩ** (175–250; P2-38: con R 100–110 la superficie limpia pide Rm ≈ 5 kΩ·cm² y τ_m ≈ 5 ms, por debajo de cualquier membrana medida; PN 8–26 🟢; antes P2-35, `ingenieria-choque-R.md` §4: superficie limpia del árbol ≈ 50 000 µm²), Cm de la anatomía (1 µF/cm²; 0,77 de sensibilidad), Ri 164 Ω·cm.
2. **Sin sello**, sin corriente propia; reposo propio **−65 mV** (ver §1: por qué no −62).
3. **Para junto al soma**: en el tronco (20–66 µm) y las neuritas primarias (66–150 µm), la zona «repartida» que ya existe; nada de cuello ni de zona a 200 µm.
4. **Canales con curvas medidas, sin desplazar:** activación O'Dowd (−25/4,3), inactivación rápida O'Dowd (−40/6) × lenta de Wang (−44,5/5,6, dos componentes 81/19 %); Shaker con su densidad medida (E); Kdr (Shab) en la zona.
5. **Lo que se apaga:** el número del freno A (vetado), el bajón de Seki (vetado), KCNQ (B = 0 en el caso central, como ya estaba).
6. Con el reposo a −65 y el salto de la 3C, la meseta queda en **≈ −43 mV**: el sodio rápido está disponible al 62 % (h∞ O'Dowd) y el lento entra despacio (τ ≈ 3,6 s) hacia el 43 % (s∞ Wang). **Esa entrada lenta es el freno natural de la 3C**: muchos disparos al principio y menos al final, sin ninguna pieza inventada.

## 1. Cimientos y números (con origen)

| Pieza | Valor central | Margen / sensibilidad | Origen |
|---|---|---|---|
| Árbol | FlyWire v783, 7178 | — | 🟢 (`ingenieria-motor3.md` §1) |
| **R de entrada en reposo** (todos los canales, escalón de −20 pA de 500 ms, media de los últimos 100 ms, como Salman) | **200 MΩ** | 175–250 | ⚪ calibrado (§C, P2-38): forma de la subida, ≈ 175 por Salman (t63/t90) y ≈ 250 por la 3C (`motor3/tabla_subida.log`); Rm dentro de la de las PN |
| Rm | lo que dé R sobre la superficie limpia | — | despejada. **Derivación en el soma (`derivacion_soma_nS`): solo en el protocolo de Salman (C), declarada en §C (P2-38)**: la herida de la pipeta explicaría la R baja (34–116) y la t63 rápida de Salman |
| Cm | **1,0 µF/cm²** | 0,77 (Gunay 🟢) | conocimiento general / 🟢 |
| Ri | 164 Ω·cm | 103 · 266 | Gouwens y Wilson 2009 🟢 (PN) |
| **Reposo propio** | **−65 mV** | −62 (3B/S2A) como sensibilidad | Salman, sin comando: −54 sin corregir → **−67** corregido; base de los escalones −52 → −65 🟢 (pasivo: calibra, P2-6). **No uso −62** porque −61,8 es el dato real de **R2**: calibrar con él sería ajustar con la comprobación (MISION §3.3) |
| Sello, fuga a −46 | **ninguno** | — | vetado (P2-26) |
| Corriente propia | 0 | — | P2-12 |
| Para: activación | m³, g∞ −25 / 4,3 | ka 3,5 · 5 | O'Dowd 1988 🟡 |
| Para: h∞ | −40 / 6 (O'Dowd) | Ping −48,3 / 6,1 | 🟢 |
| Para: s∞ y velocidades | −44,5 / 5,6; entrada 3,58 s; recuperación 0,23 s (81 %) y 5,1 s (19 %) | entrada 1,5 · 10 s | Wang 2013 🟢 (ovocito) |
| Para: persistente P | 0 | 0,10 | Olson/Lin 🟢 |
| Para: desplazamiento | **0** | lo da V3 (0 a +10 mV razonable) | `biologia-v3-sodio.md` |
| **g_Na en la zona** | 60 nS/pF ⚪ | 30 · 120 | sin dato en LN; la de la ronda 6. Cota baja medida: 0,5 nS/pF de media en neuronas de embrión enteras (O'Dowd 🟢); una zona de disparo lleva bastante más (conocimiento general) |
| **g_Kdr (Shab) en la zona** | 150 nS/pF ⚪ (= 2,5 × g_Na) | 1,5× · 4× g_Na | V1 / ronda 6 (60/150, 60/250, 70/250) |
| Shaker (freno E) | 0,041 nS/pF en el cuerpo; en la zona, × 1,11 de Para como en la tabla | — | Peng y Wu 2007 🟢 (cuerpo); el ×1,11 es ⚪ de la tabla |
| Shal (cuerpo) | 0,0975 nS/pF | 0,065 · 0,13 | tabla (PLAN §13.9) ⚪ |
| KCNQ (freno B) | 0 | 0,125 nS | sin dato de cantidad |
| kca_A (freno A), kca_Al, Kv-D, bajón | 0 | — | número vetado (P2-26); sin dato |
| Ruido | de CONDUCTANCIA en las ramas (sinapsis de FlyWire, E_exc 0, E_inh −74: variante `m3_ruido_sinaptico`), escalado para dar la sd de la meseta de la 3C (1,71 mV, D6 🟡) | — | ⚪; D6 no es exigencia. Prohibido el ruido con E fuera de −90…0 (RE-03 M8) |

**Lo que NO calibra (P2-6, MISION §3.3):** nada activo de Salman (umbral, altura, F–I, adaptación), ni R1–R6, ni A1–A4. La rejilla de §4 se juzga con ellas, no se ajusta con ellas.

## 2. La fase rápida de Salman (t63 5,6 ms)

- Ningún árbol pasivo uniforme la da (≥ 9,6 ms incluso con 50 MΩ; `ingenieria-choque-R.md` §2). La 3C también tiene «subida rápida + cola lenta».
- **Para V6 NO se añade nada en el caso central.** C pide la τ de una exponencial (10–66 ms); con R 200 y la derivación del soma en el protocolo de Salman (P2-38) se comprueba contra 10–66 ms. La t63 se informa y se marca como «sin explicar».
- Candidatas biológicas, por orden ⚪: (a) membrana más permeable cerca del soma (soma y tronco con Rm menor; por ejemplo, la herida de la pipeta en el soma, que en célula entera es una fuga REAL localizada); (b) un artefacto de la compensación de la capacidad de la pipeta; (c) un K abierto en reposo que se cierra al hiperpolarizar (daría una subida más lenta, no más rápida: improbable).
- Opción apagada para el técnico: `motor3.derivacion_soma_nS` (conductancia extra solo en el soma, con E = E_fuga). Solo se usa si C falla en τ y con su línea en §C antes.

## 3. Predicción escrita ANTES (también en la pizarra, nota `n-…-biologo-v6-prediccion`)

**3C, aislada, caso central (R 200, g_Na 60, g_Kdr 150):** *(revisada otra vez tras P2-38, antes de correr; la meseta no cambia porque la fija el ΔV. Dato nuevo que la corrige: el montaje con R 100 dio 29 disparos con 188 pA, 1 semilla)*
- Con I_ΔV ≈ 110 pA (87–124 según R; meseta ≈ −43 mV): **callada antes** (R1); **primer disparo a 0,05–0,3 s** (R3); **10–30 disparos en 6 s** (R4 en el borde alto o por encima: el montaje con R 100 dio 29; la R más alta no quita excitabilidad a la zona), **más en la primera mitad** (R5) por la entrada lenta de la inactivación del sodio; si sobran, la criba de g_Kdr/g_Na lo dirá; **altura en el soma 20–45 mV** (R6: la zona empieza a 20 µm, donde el disparo llega × 0,46–0,63; real ≈ 28).
- Con 40/50/60 pA (ΔV 4–6 mV, meseta −61…−59): **0 disparos** (R4 falla por construcción: es el choque de la corriente, P2-27).
- Lo que tumbaría la predicción: 0 disparos también con I_ΔV (el sodio de O'Dowd×Wang no basta a −43 mV: entonces V3 pasa a ser necesaria), o > 20 disparos sin freno (falta Kdr o falta la entrada lenta).

**Salman (C), protocolo de 500 ms con −60 y 0 pA:** R y τ por construcción; con la derivación del soma (R como Salman), reobase ≈ +250–300 pA; sin ella (R 200), ≈ +150 pA y bloqueo por despolarización a +350 (meseta ≈ 0 mV); 0–5 disparos a +350 con la derivación; umbral del primer disparo ≈ −40…−30 mV corregido. **Se compara con la banda de Salman en la MISMA escala** (su banda está sin corregir el potencial de unión: −13 mV).

**Red (X4, `FULL_TIPOS=b`):** con R 200 y la entrada de la red (`tanda1-red.md`: 85 pA en reposo, ≈ 250 pA en el pico; con ≈ ×0,8 de atenuación ramas→soma ⚪), **reposo ≈ −60…−55 mV → A1 cumple** (≤ 1 Hz); **pico ≈ −50…−40 mV → A2 NO llega** (predigo 0–30 Hz frente a 82–100). Datos que la corrigen: V7 con R 116 no pasó de −45,5 mV; V6 con R 100 (Rm baja) apenas movió el soma (−62), porque las sinapsis están lejos (mediana 204 µm) y con Rm baja el árbol las atenúa; con R 200 la atenuación es menor, pero no lo bastante para A2 ⚪, y A3 sin medir o transitoria pero baja. Si falla así, el fallo es de entrada × R en el arranque (la red lleva la Full de −65 a ≈ −45 mV en el pico; en S2A llega a −35/−40 🟡), no de la célula: es el criterio de «red o neurona» de P2-24.

## 4. Plan de simulaciones (60; las decide el banco)

1. **Diagnóstico (4):** caso central con I_ΔV (6 s y 3 s), con 50 pA y en X4 (olor de 2 s).
2. **Criba (27):** R {175, 200, 250} × g_Na {30, 60, 120} × g_Kdr/g_Na {1,5; 2,5; 4} con I_ΔV, escalón de 3 s (el más probable, `bm3C.md` §7), 3 semillas.
3. **Finalistas (≤ 20):** los 3 mejores por el orden A > B > C (con I_ΔV para B), con 40/50/60 pA, 3 y 6 s, protocolo de Salman (−60 y 0 pA) y X4.
4. **Reserva (9):** ampliar la rejilla si el mejor cae en un borde (L-33), o sensibilidades (R 110, P2-35; Cm 0,77, Ri 103/266, h de Ping, reposo −62).

## 5. Lista para el técnico: cambios en `motor3/full3.js` (todas APAGADAS por defecto; con ellas apagadas, igualdad bit a bit con hoy)

1. **Re-reducir el árbol** (`motor3/reducir.js`): el actual (`arbol-7178.json`) se ajustó con Rm 246,8 kΩ·cm², τ_ref 295 ms y Cm 1,1955 (para que C total diera 595 pF, cimiento vetado). Con la Rm nueva (mucho menor) los equivalentes colapsados pueden no conservar la admitancia. Hace falta `arbol-7178-v6.json` reducido con la τ_ref que dé R 200 MΩ y Cm 1 µF/cm² sobre la superficie LIMPIA (≈ 50 000 µm², P2-35), y repetir M3-0 frente al árbol completo (el de `ingenieria/choque_R.js`: R, escalón a 30/50/100 ms y atenuación del disparo dentro del criterio).
2. `motor3.Cm_uFcm2` (null = el del árbol): fija la Cm.
3. **`motor3.pasivo = 'v6'`** con `R_objetivo_MOhm` (200) y `reposo_objetivo_mV`: nueva `rPasivaV6` que despeja τ_fuga (Rm uniforme) para que la R con TODOS los canales en reposo (escalón de −20 pA de 500 ms, media de los últimos 100 ms) sea la objetivo, y E_fuga para que el reposo sea el objetivo. Sin sello, sin Vantes, sin dV ni Ipaso. Que avise si no hay solución.
4. `motor3.derivacion_soma_nS` (null): solo para la sensibilidad de §2.
5. Ruido de conductancia de la variante `m3_ruido_sinaptico` con un factor de escala para dar sd 1,71 mV en la meseta con I_ΔV.
6. **Candidato** `entrega/full-v2/candidatos/v6/` (`full.js` tipo full2 con el módulo motor3, como el gancho que propones para V7; `parametros.json` con el origen de cada número de §1).
7. **Banco 3C:** además de 40/50/60 pA, la corriente I_ΔV que da ΔV = 21,7 mV al modelo (P2-27, §C), con 3 s y 6 s. Banco de Salman con −60 y 0 pA (P2-21), filtrado a 1 kHz.
8. Variante de Para: `variantePara({ h: 'ODowd', ka: 4.3, P: 0 })` con s de Wang (la que ya existe), desplazamiento 0.
9. Prueba de igualdad (todo apagado = bit a bit igual) y «MONTAJE OK V6» en el DIARIO.

## 6. Resultado del montaje (27/11) y diagnóstico que propongo ANTES de la criba

- **Montaje OK V6** (técnico; R 200, τ_fuga 25,2 ms, E_fuga −65,5; 1 semilla): 3C con I_ΔV 119 pA → **154 disparos**, el primero a 0,023 s, altura 17,7 mV; red: reposo 1,3–4,7 Hz y pico 171–209 Hz; Salman: τ 48,8 ✓, umbral −22,8 ✓, altura 14,8 ✓, reobase 100 pA, F–I muy por encima.
- **Mi predicción de §3 falla** (10–30 disparos; A2 0–30 Hz). Con O'Dowd×Wang, a −43 mV el sodio rápido está al 62 % y el lento entra demasiado poco: la célula queda en disparo tónico. Lo que dijo la 3C real (pocos disparos sueltos) pide **menos sodio disponible a −43 mV**, no más: es lo contrario de lo que se suponía en la misión 1 (sello a −46 → había que desplazar a la derecha).
- **Diagnóstico de 2–5 corridas antes de la criba (MISION §3.8), todo con curvas medidas:**
  1. **Para + TEH1** (Wang 2013 🟢, la proteína acompañante propia de neuronas): rápida −51,7/5 y lenta −60,2/5. A −43 mV queda ≈ 15 % de la rápida y, en segundos, ≈ 3 % de la lenta; desde −65, ≈ 65–70 % (rápida 0,93 × lenta 0,72). Ojo: TEH1 también desplaza la activación a −41,1/4,6 (Wang 🟢), lo que sube la excitabilidad al arrancar; hay que poner las dos curvas juntas. Predicción (pizarra `…-biologo-v6-teh1`): ráfaga al arrancar y luego silencio; 3C 2–15 disparos; en la red, reposo < 1 Hz y pico transitorio.
  2. h∞ de Ping (−48,3/6,1 🟢, ya variante `h_Ping`): disponibilidad a −43 ≈ 0,3.
  3. g_Na de la zona a 30 (borde bajo de §1).
  4. Kdr ×4 g_Na (borde alto de §1).
- **V3 cambia de signo:** el margen de `biologia-v3-sodio.md` sigue valiendo, pero con los cimientos nuevos lo que puede hacer falta es desplazar hacia la IZQUIERDA (TEH1: −10 mV en la rápida y −16 en la lenta, medido), no a la derecha.
- **Declaración del técnico** (I_ΔV y la escala del ruido medidas con Para ≈ 0, como con TTX): biológicamente correcta. La meseta de la 3C se midió entre disparos y no hay otra forma de separarla en un modelo que dispara.
