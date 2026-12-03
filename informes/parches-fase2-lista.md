# Lista de parches candidatos de la fase 2 — BORRADOR (biólogo, para el director)

*22/11/2026 13:10. Corrección 5 de la revisión 33: la lista la escriben el director y el biólogo, no el matemático. Esto es un BORRADOR del biólogo. **No es válido hasta que el director lo firme, se congele con sha y lo firme el revisor ANTES de ajustar el primer parche.** No ajusto nada. No he abierto nada de `banco/examen/`. El recuento de gdl sigue la tabla del §5.2 de `informes/matematicas-fase2-regla.md`, y el orden su §5.3.*

**Siglas.**
- gdl = grados de libertad.
- CAL = diana que pasa a calibración.
- Margen F = valores sin dato que se recorren.
- Las dianas D8…D17 y DD son las del §2.1 de la regla.
- I_M e I_S = inactivación intermedia y lenta del sodio. P = fracción persistente del sodio. OU = ruido con memoria.

---

## 0. Reglas de esta lista (propuesta)

1. **Solo se puede parchear lo que está en esta lista.** Añadir un candidato después suma ln m al total, con m = el número total de candidatos considerados (los de esta lista más el nuevo).
2. **Cada parche se come la diana de su FÍSICA, fijada aquí y ahora** (tabla del §1), no la que mejor salga. La física de cada diana sale de las condiciones C1–C5 del §6.4 de la regla del matemático y de lo que mide cada diana.
3. **Dos parches que se coman la misma diana NO se pueden combinar.** Así un mismo dato no calibra dos números (el fallo de contabilidad de la fase 1).
4. **No se pueden comer nunca:**
   - las exigidas (D1, D3, D4, D17 y las numéricas);
   - D10 (es la suma de las otras y es débil);
   - la «pausa» (sin potencia, §2.3 de la regla).
5. **Tope de la regla: 3 gdl en total**, contando el ln m de la búsqueda. Con 14 candidatos, ln 14 ≈ 2,6: probar la lista entera y quedarse con uno ya gasta casi todo el tope. Por eso el orden importa, y por eso propongo **probar como mucho los 5 primeros** antes de declarar «no identificable». Así la búsqueda vale ln 5 ≈ 1,6, y queda sitio para un parche de 1 gdl (1,6 + 1 = 2,6 ≤ 3). **Lo decide el director.**
6. **El parche entra como MARGEN** (las combinaciones admisibles a menos de 2 de la mejor), no como punto. Tras parchear, la 3C ya no juzga: juzga el examen.

## 1. Física → diana que se come (fijado antes)

| Física que toca el parche | Condición del matemático | Diana CAL |
|---|---|---|
| Cuánto dura la ráfaga (disponibilidad al principio, entrada rápida en la inactivación) | C1, C2 | **D8** (disparos en 0,5–1 s) |
| Disparos tardíos (disponibilidad lenta tras 2 s) | C3 | **D9** (disparos después de 2 s) |
| Bloqueo con subida lenta (crecimiento de la conductancia, pendiente del umbral) | C5 | **D11** (máximo sin disparo) |
| Disparo por fluctuación frente a disparo por rampa (ruido, acomodación) | — | **D12** |
| Corrientes lentas DURANTE la meseta (persistentes, KCNQ) | — | **DD** (deriva con disparos) |
| Lo que queda DESPUÉS del escalón (bomba, recuperación) | — | **D15** |

## 2. Candidatos, en el orden de la regla

Orden de la regla (§5.3):
1. menos gdl primero;
2. a igual gdl: fijar un margen F → llevar un valor medido a su borde → contradecir un dato → pieza nueva;
3. a igualdad, la prioridad biológica.

| # | Parche | Tipo (§5.2) | gdl | Diana CAL | Base biológica / por qué podría hacer falta |
|---|---|---|---|---|---|
| 1 | Elegir mirando entre las dos series de h∞ de mosca (O'Dowd −40 / Ping −48,3), en lugar de llevar las dos como margen | discreta, k = 2 | 0,69 | **D8** | Las dos están medidas en neuronas de mosca; la elección cambia la disponibilidad al principio |
| 2 | Elegir mirando la zona de disparo «al final del tallo» frente a «en la primera rama» | discreta, k = 2 | 0,69 | **D11** | Hipótesis anatómica ⚪. Cambia la caída de voltaje lento cuerpo–zona, y con ella el bloqueo |
| 3 | Elegir mirando KCNQ {0; 0,125 nS} | discreta, k = 2 | 0,69 | **DD** | Corriente lenta en la meseta |
| 4 | Elegir mirando Shaker en la zona {0; 0,041} | discreta, k = 2 | 0,69 | **D8** (choca con el n.º 1: no se combinan) | Frena los disparos pegados de la ráfaga |
| 5 | Fijar en un punto la τ de entrada de **I_S** (lenta) a −24 mV, dentro de su margen F | F → punto | 1 | **D9** | El número que más falta en la biología (no está medido en ningún insecto). Prioridad biológica 1 |
| 6 | Fijar en un punto la τ de entrada de **I_M** (intermedia), dentro de su margen F | F → punto | 1 | **D8** | Prioridad 2 |
| 7 | Fijar P (fracción persistente) en un punto dentro de su margen MEDIDO (0 … 0,205) | F → punto | 1 | **DD** | Pone el suelo y la deriva. Prioridad 3 |
| 8 | Fijar k_a (pendiente de activación del sodio) dentro de {3,5 … 5} | F → punto | 1 | **D11** | Pendiente del umbral con el voltaje (C5). Prioridad 4 |
| 9 | Fijar la densidad de Shal en las ramas dentro de {0 … la del cuerpo} | F → punto | 1 | **D8** | Prioridad 5. No puede comerse D7 (gastada) |
| 10 | Llevar la activación de Shab (V½) al borde de sus series medidas (Gunay −12,85 frente a Peng y Wu −10, o Smith en la neurona de reloj) | medido → borde | 1 | **D11** | Más conductancia de potasio a −20 mV (C5) |
| 11 | Ruido: amplitud o memoria fuera de lo que da D6 | contradice dato | 1 + «contradice dato» | **D12** | Solo con una razón biológica escrita antes (p. ej., que el ruido in vivo de las ramas no es el de la meseta) |
| 12 | h∞ de Para fuera de las dos series medidas (más allá de −40 / −48,3) | contradice dato | 1 + «contradice dato» | **D8** | Solo si hubiera una razón escrita (otra subunidad medida) |
| 13 | Bomba Na/K encendida, con la forma medida (Pulver y Griffith 2010) y la densidad libre | pieza nueva con forma medida | 1 | **D15** | Lo que queda después del escalón |
| 14 | Vía de entrada en la inactivación lenta DESDE ABIERTO (por disparo; forma de Mickus 1999, mamífero), con la tasa libre | pieza nueva con forma prestada | 1 | **D8** (la acumulación por disparo actúa en la ráfaga) | Adaptación por uso. Préstamo de mamífero ⚪ |

**Notas sobre el orden:**
- Los n.º 1–4 (0,69 gdl) van primero por regla. Entre ellos pongo delante el 1 y el 2 porque su base es dato o anatomía; el 3 y el 4 son márgenes que el director ya ha declarado.
- Si la corrección 2 del matemático deja la curva lenta (s∞ de Wang / Wang + TEH1 / DUM) como **margen F** y no como R5, aparece un candidato más: «elegir mirando la s∞ (k = 3)», con 1,10 gdl y **D9** como CAL. Si R5 la elige con D7, no es un parche y no entra.
- El Q10 NO está en la lista. No tiene una física localizada en una diana: cambia todo a la vez. Cambiarlo mirando resultados cuesta ln 2 (§13.6) y, además, queda **prohibido como parche** (propuesta).

## 3. Lo que NO puede ser parche nunca (prohibido, ni con gdl)

- Para en el cuerpo.
- Reglas de umbral, periodo refractario o «bloqueo» en el código.
- Un tercer estado de inactivación del sodio.
- Ruido inyectado en la zona de disparo o en el cuerpo.
- Mover el tallo fuera de 32–82 MΩ.
- Retocar R, τ o el sello.
- Calibrar Shal o Shaker con D7.
- Mover cada curva de Para por separado.
- Recortar un margen medido mirando una diana.

(Lista completa y razones en `informes/biologia-fase2.md` §4.)

## 4. Lo que tiene que decidir el director antes de congelar

1. El tope de candidatos que se prueban (propongo 5, §0.5).
2. Si acepta la tabla física → diana del §1, y la regla de «no combinar dos parches con la misma diana».
3. Si el Q10 queda fuera de la lista.
4. El candidato que dependa de la corrección 2 (s∞ como margen F o con R5).
