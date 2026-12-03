# F y C en el voltaje de partida del protocolo de la 3C (solo descripción; no se cambia nada)

*Técnico, 22/11/2026. Encargo: PLAN §11.4 (H8). Motor d4cad0f5, que en F y C es idéntico a la 3b. Banco común con `banco/config_corregido.json`: E 0,5535, B fuera, EK −97,9, rTotal con V antes −45,3 y ΔV 21,75, escalón de 50 pA. Sin ruido ni disparos. Cálculo: `motor/fc_partida.js` (solo lee), corrido con `banco/turno.sh motor/fc_partida.js`.*

**Siglas.**
- **F** = inactivación RÁPIDA del sodio, como subida del umbral.
- **C** = inactivación LENTA del sodio, como subida del umbral.
- **Disponibilidad** = fracción de canales de sodio que no están inactivados.

## 1. Cómo están hechas F y C en el motor (respuesta corta: normalizadas a −63, y se EQUILIBRAN al voltaje que haya)

**Las dos se normalizan al reposo propio V0 = −63 mV.** El umbral «base» (V0 + dist; −43 … −41 tras la calibración con Seki) es el umbral con la disponibilidad que hay a −63. Lo que suben F y C es la subida RESPECTO a −63:

```
F:  subeF = −ka·ln(H),   H se relaja hacia  h∞(V)/h∞(−63),   h∞(V) = p + (1 − p)/(1 + e^((V − Vi)/ki))
    Vi −41,4 · ki 4,8 · ka 5,5 · entrada 7 ms · salida 3,8 ms   (DmNav9-1 en ovocitos, Wang 2013 🟢; p 0,1 ⚪)
C:  subeC = −ka·ln(0,8·Sf + 0,2·Ss),   Sf y Ss se relajan hacia  s∞(V)/s∞(−63),   s∞(V) = 1/(1 + e^((V − V½)/k))
    uso:      V½ = umbral − 5·(c − 1) (con c 1,35 y umbral −42 → −43,75) · k 5 · ka 5 · entrada 3,58 s (Wang 2013) · salida 230/5100 ms
    absoluta: V½ −44,5 · k 5,6 (Wang 2013 🟢) · ka 5,5 · entrada 3,58 s · salida 230/5100 ms
```

**En el protocolo del banco**, la célula sale de su reposo (−63; F y C en 0) y pasa 8 s sostenida por la fuga del sello en −45,3 antes del escalón.
- En esos 8 s, F y C se mueven hacia su equilibrio en −45,3: no se quedan normalizadas a −63.
- **F llega al equilibrio enseguida** (entrada 7 ms).
- **C NO llega** en 8 s: le falta un ≈ 14 %, porque su entrada es de 3,58 s.
- En la célula real, sostenida «mucho tiempo» por el sello (duración no medida ⚪), C estaría en su equilibrio.

## 2. Números: subida del umbral sostenida en −45,3 (mV)

Columnas: **C**; **umbral base (mV)**; **F a 0,2 s / en equilibrio**; **C a 8 s, al empezar el escalón del banco**; **C en equilibrio (60 s)**; **umbral efectivo al empezar el escalón**; **umbral en equilibrio a −45,3**.

| C | Base | F | C a 8 s | C en equilibrio | Umbral al empezar | Umbral en equilibrio |
|---|---|---|---|---|---|---|
| uso | −43 | +1,69 / +1,73 | +2,63 | +3,07 | −38,64 | −38,20 |
| uso | −42 | +1,69 / +1,73 | +2,28 | +2,65 | −37,99 | −37,63 |
| uso | −41 | +1,69 / +1,73 | +1,97 | +2,27 | −37,31 | −37,01 |
| uso | −40 (referencia) | +1,69 / +1,73 | +1,68 | +1,93 | −36,59 | −36,35 |
| absoluta | −43 | +1,69 / +1,73 | +2,78 | +3,23 | −38,49 | −38,04 |
| absoluta | −42 | +1,69 / +1,73 | +2,78 | +3,23 | −37,49 | −37,04 |
| absoluta | −41 | +1,69 / +1,73 | +2,78 | +3,23 | −36,49 | −36,04 |
| absoluta | −40 (referencia) | +1,69 / +1,73 | +2,78 | +3,23 | −35,49 | −35,04 |

- Con la curva «de uso», C depende del umbral base, porque su V½ va pegado al umbral. Con la absoluta no.
- La cuenta a mano de las fórmulas de §1 da lo mismo: F +1,73; C uso (−42) +2,65; C absoluta +3,23.
- **Total en −45,3 con las curvas actuales: +4,0 a +5,0 mV** sobre el umbral base. El umbral efectivo al empezar el escalón queda en **−38,6 … −35,5 mV**.

## 3. Para comparar (cuentas de las mismas fórmulas, en equilibrio)

- **En la meseta (−23,55 mV):** F +11,6 mV, C uso (−42) +20,2 mV y C absoluta +20,5 mV. Son subidas de equilibrio, así que tardan: F unos 7 ms; C, segundos.
- **Lo que pide la lectura del director (PLAN §11.2):** umbral al empezar por encima de ≈ −26 mV, es decir, ≈ 19 mV sobre −45,3. Con las curvas actuales, F + C en −45,3 dan 4–5 mV: **faltan ≈ 11–14 mV**.
  - Con el umbral base de Seki (−43 … −41), el umbral efectivo al empezar está en −38,6 … −37,3.
  - La célula sube de −45,3 a −38 en pocos ms, antes de que F (7 ms) alcance a subir hacia su +11,6 de la meseta. Eso encaja con el primer disparo a ≈ 10 ms que ve el banco. Es una lectura mía ⚪; la trayectoria completa la mide el banco, en su diagnóstico 1.
- **Respecto a H8 (§11.3):** con estas curvas (las de uso y la de Wang 2013, medidas en ovocitos), la subida en −45 es **< 5 mV**, que es el criterio que tumbaría H8 «con cualquier curva medida». No la tumba todavía: faltan las curvas medidas en neuronas de mosca o de insecto que está buscando el investigador.
  - Lo que manda en −45 es la cola de h∞ entre −63 y −45. Con Vi −41,4 y ki 4,8, a −45,3 queda el 73 % disponible.
  - Una curva con Vi unos 10 mV más negativo daría mucho más (cuenta pendiente cuando haya dato; no la hago para no elegir).

## 4. Respuesta a la pregunta del director (H2.5)

- **¿Equilibradas a −45,3 o normalizadas a −63?** Las dos cosas a la vez.
  - El motor NORMALIZA a −63: el umbral base vale para −63, y así se calibró con Seki, que partía de ≈ −63 corregido.
  - En el protocolo de la 3C, F y C SE EQUILIBRAN hacia −45,3 durante el tiempo sostenido: F del todo; C un 86 % en los 8 s del banco.
  - Es coherente con la calibración: Seki parte de −63 y la 3C de −45,3, y el motor ya lo trata así.
- **El único cabo ⚪ es la duración del sostenimiento** (8 s en el banco, no medida en la real). Con C en equilibrio, el umbral sube 0,3–0,45 mV más. No cambia la conclusión.
