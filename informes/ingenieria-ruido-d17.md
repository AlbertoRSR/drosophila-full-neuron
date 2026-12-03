# ¿Está bien escalado el ruido en D17? Diagnóstico y método (ingeniero)

*23/11/2026. Encargo del director (PLAN §14.24, revisión 48). Sin simular la neurona: linealización de la célula en su estado estacionario.*

**Cuenta:** `ingenieria/ruido_d17.js` → `ruido_d17_m2.log` (motor 2, B2) y `ruido_d17_m3.log` (motor 3, B2-m3). Servidor, REMOTO=0, < 1 min.

**Comprobación con las simulaciones del banco ya hechas** (`banco/resultados/f2c_*.json`, campo `D13_sd_antes`).

**Marcas:** 🟢 medido · 🟡 de figura · ⚪ supuesto · 🔧 cuenta mía.

**Siglas:**
- OU = ruido «con memoria» (Ornstein-Uhlenbeck);
- Rin = resistencia de entrada;
- D6 = ruido en la meseta de la 3C (sd 1,71 mV 🟡);
- D13 = ruido ANTES del escalón, a −46 mV con el sello (sd 1,21 mV 🟡, misma autocorrelación);
- D17 = reposo sin sello (−60/−62 mV, 0 Hz 🟡).

---

## 0. Resumen en cinco frases

1. **Cómo se aplica hoy** (`banco/f2/f2lib.js`, y por tanto d7.js, cadena.js y banco3):
   - el ruido es una **corriente OU fija en pA metida en el ELECTRODO (soma)**;
   - su σ se calibra en la meseta de la 3C (D6, con el sello y el escalón de 50 pA);
   - luego **la MISMA σ** se usa antes del escalón (D13) y en el reposo sin sello (D17).
2. **La ganancia de la célula (mV por pA) cambia muchísimo con el voltaje:** en la meseta la célula rectifica mucho (los K abiertos), así que la misma corriente mueve mucho más en reposo. Rin cuasi-estática en el motor 2 (B2):
   - **146 MΩ en la meseta** (−23,6 mV);
   - 878 MΩ a −45,3;
   - 1 472 MΩ en el reposo (−61,9).
3. **Resultado:** con la σ de D6 (10,5 pA, τ 60 ms), el soma tiene **sd 1,5 mV en la meseta (bien), 8,2 mV a −45 y 12,8 mV en reposo** (motor 2). **Las simulaciones del banco lo confirman:** D13 del modelo entre 7,3 y 14,5 mV frente a 1,21 mV reales, y 3–18 disparos en reposo. El motor 3 rectifica menos, pero también se pasa: 1,5 / 3,1 / 3,9 mV.
4. **El dato real dice lo contrario:** el ruido es MENOR antes del escalón (1,21) que en la meseta (1,71), un cociente de 0,71, aunque la ganancia de la célula sea mayor en −46. **La fuente del ruido crece con la despolarización.** Una corriente fija no puede dar eso, y una conductancia excitadora (inversión ≈ 0 mV) tampoco: su fuerza impulsora es MAYOR a −46 que a −24.
5. **Método propuesto, igual para todos los modelos y sin mirar D17:**
   - el ruido pasa a ser de **CONDUCTANCIA sináptica** con su potencial de inversión E_n: I_ruido = η(t)·(E_n − V)/(E_n − V_D6), con η el OU de siempre;
   - **dos números con dos datos:** σ con D6, como ahora, y E_n con D13. D13 ya está GASTADA (para H7, `banco_full.js`), así que no cuesta ninguna comprobación nueva;
   - **D17 queda como PREDICCIÓN.** Por las cuentas lineales, E_n sale ≈ −50…−58 mV, en la zona de la inhibición por cloro (−71) mezclada con algo de excitación. Encaja con una LN en una red de LN gabaérgicas; es la comprobación de plausibilidad ⚪.

---

## 1. Las cuentas (σ 10,5 pA, τ 60 ms; sd del voltaje del soma)

Linealización cuasi-estática: cada compartimento con su conductancia de pendiente, las compuertas en su equilibrio y los acoplamientos y la C reales. La sd sale de ∫|Z(f)|²·S_OU(f) df.

| Condición | Motor 2 (B2) V · Rin | sd, ruido en el soma | sd, ruido en las ramas | Motor 3 (B2-m3) V · Rin | sd, soma | sd, ramas (pesos FlyWire) |
|---|---|---|---|---|---|---|
| D6 meseta (50 pA, sello) | −23,6 · 146 MΩ | **1,50** | 0,05 | −23,6 · 187 MΩ | **1,51** | 0,65 |
| D13 antes (sello) | −45,3 · 878 MΩ | **8,18** | 0,42 | −45,3 · 603 MΩ | **3,13** | 1,87 |
| D17 reposo (sin sello) | −61,9 · 1 472 MΩ | **12,81** | 0,70 | −62,4 · 893 MΩ | **3,94** | 2,46 |
| **Cociente D13/D6** (real 0,71) | | **5,4** | 8,4 | | **2,1** | 2,9 |
| Cociente D17/D6 | | 8,5 | 14 | | 2,6 | 3,8 |

**Comprobación con el banco (motor 2, 30 semillas):**

| Modelo | D6 | D13 | Disparos en D17 |
|---|---|---|---|
| B2 M4/M5/M2 | 1,54–1,61 | 7,3–14,5 | 3–18 |
| B3 | 1,58–1,62 | 9,7–12,7 | 4,6–4,9 |

La cuenta lineal acierta el orden de magnitud. Con D13 ≈ 8–14 mV la célula se dispara sola ANTES del escalón y en reposo: **D17 está fallando por el ruido, no por el reposo**. B2 tiene un reposo estable en −62,1.

**Notas:**
- **Meter el ruido en las ramas en lugar del soma** no arregla el cociente (8,4 y 2,9) y en el motor 2 lo filtra casi todo: 0,05 mV en la meseta, así que haría falta σ ≈ 300 pA.
- **La linealización vale para lo lento** (τ del ruido 60 ms frente a compuertas de ms) y es menos fiable cerca de la ventana del sodio, donde la pendiente puede hacerse negativa. Las simulaciones del banco coinciden con ella.

## 2. Qué tendría que hacer el ruido para dar el cociente real

Si la fuente es una conductancia con inversión E_n, la corriente de ruido escala con |E_n − V|. Para el cociente D13/D6 = 0,71 🟡 hace falta:

| Motor | Cociente de fuerzas impulsoras necesario | E_n | Fuerza impulsora en −62 respecto a la de −24 | sd prevista en D17 |
|---|---|---|---|---|
| Motor 3 (B2-m3) | 0,71 / 2,07 = 0,34 | **≈ −57,5 mV** | ≈ 0,13 | ≈ 0,6 mV |
| Motor 2 (B2) | 0,71 / 5,45 = 0,13 | **≈ −49 mV** | ≈ 0,5 | ≈ 7 mV, sigue siendo mucho |

En el motor 2 la ganancia en reposo es enorme (1,5 GΩ). Ese es un defecto de su pasivo de 3 compartimentos, no del ruido.

**Plausibilidad (⚪, no se usa para elegir):**
- E_n entre −50 y −58 mV es una mezcla dominada por cloro (−71; GABA/GluCl de las LN, que dan el 35,8 % de las entradas de la 7178 🟢 FlyWire) con algo de excitación (ACh, +8,9).
- Una excitación pura (E ≈ 0) daría un cociente > 1 en los dos motores.

## 3. Método propuesto (escrito antes de aplicarlo; igual para todos los modelos; no mira D17)

1. **Forma:** ruido de conductancia sináptica. Cada ms, I_ruido = η(t)·(E_n − V_soma)/(E_n − V_ref), con:
   - η el OU de siempre (σ, τ);
   - V_ref = −23,55 mV, el voltaje de la meseta donde se calibra σ: así en la meseta es la misma corriente que hoy.
2. **Sitio:** el mismo que hoy, el electrodo (soma), para no cambiar dos cosas a la vez. Con el motor 3 se puede pasar a las sinapsis (pesos FlyWire, `setCurrentEn` por compartimento) como variante declarada; no lo propongo como principal.
3. **Calibración, dos números con dos datos ya gastados:**
   - σ y τ con D6, exactamente como `ruidoD6` hoy;
   - **E_n con D13 (sd antes del escalón 1,21 mV)**: misma lectura vectorial, mismas semillas, búsqueda de una variable en E_n ∈ [−90, 0] mV;
   - la autocorrelación de D13 queda como comprobación (no se usa).
   - Si no hay E_n que dé D13 (con ganancias como la del motor 2 puede pasar), se informa «imposible con ruido sináptico», y el modelo compite con la E_n del borde.
4. **D17, D2 y D11–D12 quedan como comprobación:** se miden con esa E_n sin tocar nada. **El banco informa D17 con los dos ruidos**, el de hoy (corriente) y el nuevo (conductancia), para que se vea el efecto.
5. **Grados de libertad:** +1 (E_n) contra un dato ya gastado (D13), así que no se pierde ninguna comprobación limpia. Se declara en la cuenta de la regla v3 como «forma del ruido», que ya estaba prevista como diseño posible en PLAN §14.10 («otra forma del ruido sináptico»).
6. **Coste:** una búsqueda de E_n por candidato, ≈ 5–8 evaluaciones de 3–6 semillas antes del escalón (2 s cada una). Es pequeño frente a la cadena.

**Implementación** (para el técnico o el banco; no la he tocado): en `f2lib.corre3C` y `f2lib.reposo`, sustituir `I + eta` por `I + eta*(EN - v)/(EN - VREF)`, con `EN` y `VREF` por variable de entorno, y añadir `calibrarEN(c3, rz)`. Sin `EN` todo queda como hoy (compatible hacia atrás).

## 4. Lo que esto NO arregla

- En el motor 2, aun con E_n, la ganancia en reposo es tan alta (1,5 GΩ por la ventana del sodio en una zona de 2,44 pF pegada al soma) que D17 puede seguir fallando. Si es así, es un hallazgo del modelo, no del ruido.
- La forma «conductancia en el soma» es una abstracción. El ruido real entra por el árbol y en parte puede ser de los propios canales. Queda ⚪ y declarado.

## 5. Declaración (condición de la revisión 49)

**No he abierto los datos ni los resultados del examen sellado** (R1 ni ningún otro): ni para este informe ni para el motor 3.

Lo único que he tocado de `banco/examen/` son búsquedas de texto («D13») en las REGLAS escritas (`banco/examen/reglas/`), para comprobar cómo contaban D13 en la regla v3. Las búsquedas fueron:
- `grep -rln "D13" banco/examen/reglas/`, que listó 5 archivos de la fase 1;
- `grep -h "D13"` en los archivos `*fase3*` y `*v3*` de esa carpeta, que no devolvió nada;
- y al escribir esta declaración, un `ls banco/examen/` que solo lista los NOMBRES de los archivos (R1.json, X2.json…), sin abrir ninguno.

**Tras la revisión 49 (OK como método):**
- la forma, la calibración (D6 → σ y τ; D13 → E_n; si E_n sale fuera de −90…0 mV se informa sin recortar) y la aplicación igual para todos, incluido el motor 1 de la fase 1 o declarando que compite con otro ruido, las congela el director en la adenda 5c, antes de puntuar el final;
- **D17 no se presenta como predicción ciega:** se ha mirado en el cribado;
- **con E_n → ∞ se recupera el ruido actual**, y lo comprobará el MONTAJE OK de la implementación.
