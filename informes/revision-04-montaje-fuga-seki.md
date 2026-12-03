# Revisión 04 — Montaje (igualdad y «encendido = texto»), cuenta de la fuga, banco de Seki y PLAN §5

*Revisor del Equipo Full, 21/11/2026, 23:14–23:20 (hora del servidor). Solo lectura. Leídos: `informes/PLAN.md` §5, `motor/CAMBIOS-MOTOR.md`, `diff` de `motor/flybrain-real.js` frente a su copia `.bak-20261121-2307`, `banco/banco_full.js`, `banco/banco_seki.js`, `banco/calibrar_ruido.js`, `banco/pluma_comparar.log`, `informes/tabla-dianas.md` (v2), `DIARIO.md`.*

**Siglas:** Full = lLN2F_b (neurona 7178) · R = resistencia de entrada · A, B, E = canales de potasio (por calcio, KCNQ, Shaker) · C, F = inactivación lenta y rápida del sodio · OU = ruido con memoria · CAL / COMP = diana de calibración / de comprobación · Rs = resistencia del sello de la pipeta.

---

## 1. Montaje: igualdad y «encendido = texto» — §3 al final (estado al cerrar este informe)

A las 23:14 **no existe `motor/igualdad.log`** ni `informes/igualdad-ronda2.md` (lo cita `CAMBIOS-MOTOR.md`), y el diario no tiene «MONTAJE OK». La copia del motor cambió a las 23:08. **No doy el OK todavía.** Ver §5.

## 2. Cuenta de la fuga calculada (`rPasivaPara` y opción `rTotal`) — correcta, con 4 condiciones de uso

**Lo comprobado en el código:**
- Rs = (Esello − Vsello)·Rtotal/(Vsello − V0): la misma fórmula que el banco (`FUGA`). ✔
- Diana de la cuenta: la R que mediría el experimentador en una célula lineal de Rtotal con ese sello, Rtotal·Rs/(Rtotal + Rs). ✔ Es exactamente la forma en que se dedujo R 630.
- Corriente de la célula en estado estable: 1000·[(V − V0) + x(V)·(V − EK)]/Rp con x = conductancia de canales × Rp/1000. Para la neurona de dos partes vale porque en estado estable su conductancia de entrada es 1/R y los canales están en la parte cercana. ✔
- Se calcula ANTES de construir las constantes de las dos partes (l. 238 frente a l. 263–275): la R nueva sí llega a la unión gc. ✔
- Prohíbe A, B, E en «× 1/R» con `rTotal` (lanza error). ✔ A y D no conducen sin disparos; C y F no conducen. ✔ Declarado ⚪: estado estable (B tarda 1,7 s), A de los disparos reales ignorada.
- **Cuánto cambia con el montaje corregido** (B = 0; E 0,55 nS), cuenta mía: E añade +0,014 nS a −45 y ≈ 0 en la meseta, frente a 1,59 nS de la célula → la R pasiva sale ≈ 1 % por encima de 630. Con B 10 % (0,125 nS), ≈ +3 %. Bien: la cuenta corrige la doble cuenta sin mover casi nada.

**Condiciones de uso:**
1. El valor por defecto del motor es `Vsello −46`; el banco ya usa −45,0 (PLAN §5.2). **El banco debe pasar `rTotal.Vsello = cfg.vfuga` explícitamente**; si no, la cuenta y el sello del banco usan voltajes distintos.
2. `mantener` ('tau' o 'union') hay que elegirlo y escribirlo antes. Propongo 'tau' (τ 66 es el valor de membrana ⚪ que ya pasó D4; la unión es la que sale de R). Con un cambio de ≈ 1 % da igual, pero debe quedar escrito.
3. Con 40/50/60 pA, `rTotal.R` = ΔV/I y `Ipaso` cambian juntos (lo pide el PLAN; el banco debe pasarlos).
4. Con `E.capacidad 'total'` la cuenta funcionaría, pero el PLAN lo prohíbe (§5.5). ✔

## 3. Banco de Seki (`banco/banco_seki.js`) — protocolo bien replicado; NO usar todavía por la configuración

**Protocolo (Seki 2010, métodos 🟢) frente al banco:**

| Seki | Banco | ¿Igual? |
|---|---|---|
| Cerebro aislado, sin antenas | sin ruido por defecto (`SIG=0`), sin fuga del sello por defecto | ✔ (caso principal sin ruido, como pide el PLAN) |
| Célula llevada a −50 sin corregir con corriente | −50 sin corregir = −63 corregido = reposo del modelo → 0 pA | ✔ (equivalente) |
| Pulsos de 3 s cada 11 s | 3 000 ms + 11 000 ms | ✔ |
| Escalones de 3–20 pA que suben la base 5–10 mV | ΔI 8 pA (≈ 5 mV) y 16 pA (≈ 10 mV), crecientes, hasta el primer disparo | ✔ (se informan los dos) |
| Umbral = «mean potential of the trace in which a spike is first induced» | media del soma en los 3 s del primer pulso con disparo | ✔ ⚪ (el modelo no dibuja el disparo; con pocos disparos el error es < 0,1 mV) |
| — | 8 s de asiento antes | ✔ |

**Problema que bloquea su uso:** `banco_seki.js` toma la configuración de `banco_full.js`, y la configuración por defecto del banco **sigue siendo la antigua**: A y B en «× 1/R» (`ax 0,5`, `bx 0,1` → B al 19 %), E «de uso» (1,05 nS, × 1,9), C de uso (ka 5, curva relativa) (`banco_full.js` l. 6–7 y 24–26, función `crear`). Con esa configuración `rTotal` ni siquiera puede usarse (lanza error por rho). **Exijo** que antes de calibrar exista una configuración corregida escrita (archivo `CONFIG`): A.nS 3,97 (provisional), B fuera (caso principal) y B.nS 0,125 (secundario), E.nS 0,5535, F igual, rTotal con Vsello −45,0 y `mantener` escrito; y dos variantes de C (la de uso, decisión de Alberto, y la absoluta con ka 5,5, opción pendiente de Alberto). La calibración del umbral se hace **para cada variante de C**.

Nota: con `SIG=0`, A no puede mover el umbral de Seki (A solo se carga con disparos, y los pulsos anteriores al primero con disparo no tienen ninguno). La «segunda vuelta umbral ↔ A» del PLAN §5.3.4 debería converger en una sola vuelta; si no lo hace, es una señal de que algo más se cuela (ruido, D, o la medida). Se informa tal cual.

## 4. Ruido y grosor del trazo — aprobado

- `calibrar_ruido.js`: CAL de D6 con la misma lectura que la real (pluma, columnas de 19,05 ms, mitad del trazo, meseta 0,3–5,5 s), sin disparos (umbral +1000), 4 semillas por memoria. D13 se imprime solo como información. ✔ Cumple §5.3.1.
- Grosor: «el trazo mide como mínimo 0,4–0,6 mV de alto (≈ 2 px) y cada disparo ocupa 3 columnas → pluma de radio 1 px» (tabla v2). Es una lectura razonable de la propia figura ⚪; la pluma solo se aplica al modelo, porque la real ya la trae dibujada; la mitad del trazo no depende del grosor vertical. ✔ Misma lectura en los dos lados.
- **Condición:** la recalibración del ruido también debe hacerse con la configuración corregida (la sd depende de R y de los canales abiertos en la meseta) y de nuevo para 40 y 60 pA (R cambia con la corriente).
- `pluma_comparar.log` es de la configuración antigua (meseta −28,0): sirve para ver el efecto de la pluma, no para puntuar.

## 5. PLAN §5: ¿falta alguna condición mía?

Están todas las de la revisión 03 (fuga, umbral con el error de la media y el protocolo exacto, prohibición escrita, −40 de referencia, A provisional, tabla con 6 condiciones, igualdad, segmento sin `dibujar`, E solo en la parte cercana). **Faltan o hay que precisar:**
1. **Configuración corregida escrita** antes de cualquier calibración (§3). Hoy el banco por defecto es el montaje antiguo, y la línea base de las 23:11 (`banco/base_umbral-40.log`) es de ese montaje: vale como diagnóstico «antes», no como «línea base corregida».
2. **Variantes de C:** como la C absoluta necesita el visto bueno de Alberto, la cadena 1–4 de §5.3 debe correrse para las dos variantes de C, no solo para una.
3. **40/50/60 pA en las calibraciones**, no solo al puntuar: el ruido, el umbral (por R) y A dependen de R, y R cambia con la corriente. Una cadena 1–4 por corriente.
4. **Aviso de Seki:** el texto de Seki no dice si corrigió la unión líquida; la corrección de −13 mV es deducción ⚪. Si no hubiera que corregir, el efectivo sería −22 y la Full no dispararía (prueba 28). Escribirlo como límite de la calibración.
5. `rTotal.Vsello` y `mantener` escritos en la configuración (§2).

## 6. Estado del OK del montaje

Pendiente. Lo daré en `DIARIO.md` con una línea «OK REVISOR MONTAJE» cuando: (a) exista `motor/igualdad.log` posterior a la última modificación de la copia (23:08) y con su sha256 igual al de la copia actual; (b) haya pruebas de «encendido = texto» para A.nS, E.nS, C absoluta = relativa con los mismos parámetros, y `rTotal` (que la R medida en el banco sea la pedida).

## 7. Corrección a la revisión 03 (23:18)
En la revisión 03 §2 dije que tras el escalón la real bajaba a −50,6/−52,5 mV, por debajo del −45 de partida. El banco ha visto (23:14) que esa lectura estaba contaminada por el rótulo «1 sec» del .npy; releída del PNG, D15 real es −42,7 · −45,6 · −45,7 mV: **vuelve a su partida, sin bajón sostenido**. D15 sigue siendo COMP, pero ya no apunta a un hiperpolarizado lento (A, bomba D); retiro ese comentario.
Y sobre la puntuación de partida (23:17): «ningún cambio de amplitud del ruido arregla a la vez D6 y D13» confirma la regla de la revisión 02 (D13 no se arregla moviendo la amplitud por voltaje): con la pluma y sin disparos el modelo da 1,55 antes y 1,81 en la meseta (cociente 0,86) y la real 1,21 y 1,71 (cociente 0,71): el ruido real crece MÁS con el voltaje que el del modelo (y en la meseta se hace más rápido: autocorrelación a 95 ms 0,23 frente a 0,58). Falta una pieza, no un número. (Ojo: la línea del diario de las 23:17 dice «se hace más pequeño», que no es lo que dicen sus propios números.)
**Aviso nuevo:** el banco ha usado la autocorrelación de D13 (antes del escalón) para dar por buena la pluma de 1 px (`puntuacion.md` l. 69). Con eso la **autocorrelación de D13 queda gastada como CAL de la lectura**; solo la sd de D13 sigue siendo comprobación. Hay que apuntarlo en la tabla de dianas.
