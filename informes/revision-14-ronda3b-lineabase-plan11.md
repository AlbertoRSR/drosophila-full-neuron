# Revisión 14 — Montaje ronda 3b, línea base corregida (L1–L4) y PLAN §11

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Leídos y comprobados:*
- *`motor/ronda3b/igualdad.log` y `prueba_segmento.log`, `motor/CAMBIOS-MOTOR.md` (ronda 3b), sha256 calculados por mí;*
- *`informes/puntuacion.md` L1–L4 y `banco/examen/reglas/20261122-003353-banco-calibraciones.md`;*
- *`banco/registros/cal_ruido_*`, `cal_seki_*`, `cal_A_*`;*
- *PLAN §10.25 y §11;*
- *`figuras/seki2D_ruido.json` y `.md`.*

**Siglas:** COMP / CAL = diana de comprobación / de calibración · D5 = cambio del soma tras cada disparo · D7 = primer disparo · D10 = número de disparos · D11 = máximo sin disparar · F / C = inactivación rápida / lenta del sodio · OU = ruido de corriente con memoria · sha = huella del archivo del motor.

---

## 1. Montaje ronda 3b — **OK REVISOR MONTAJE para sha `b3836a72…0077a8`** (DIARIO)

- IGUALDAD_OK (29 ✓, red incluida), inicio 00:40:07 con sha b3836a72, fin 00:44:34. El archivo no cambia desde 00:38:50, antes del inicio. Motor real intacto (f9c40173). ✔
- PRUEBA_SEGMENTO_OK (95 ✓). (17): con `medida 'protocolo'`, el sello y la R pasiva salen de la misma medida que la diana. (18): `'estacionario'` es la d4cad0f5 bit a bit. (19): `enSerie` funciona y da error con soma aparte. ✔
- Nota: la línea «fin» de este registro ya no repite el sha (la de la ronda 3 sí lo hacía). El sha de la cabecera coincide con el actual y el archivo es anterior al inicio, así que vale. Pido que vuelva a imprimirse al final.

**¿Obliga a rehacer las calibraciones? — No, basta con declararlo.** En el caso principal, `'protocolo'` frente a `'estacionario'` da ΔV 21,7500 frente a 21,7495 mV, R pasiva 600,32 frente a 600,31 MΩ y sello 1499,37 frente a 1499,34. Son 0,0005 mV, unas 100 veces menos que el error de lectura (±0,05 mV) y nada al lado del ruido (sd 1,71). Ninguna calibración ni puntuación puede cambiar por eso.
- Cada registro nuevo debe decir «motor b3836a72, medida protocolo; calibraciones hechas con d4cad0f5 (diferencia 0,0005 mV, declarada)».
- **B 0,125 sí cambia** (R pasiva 630,1 frente a 634,0; ΔV 21,75 frente a 21,88): su D3 se repite con b3836a72 antes de usarlo.

## 2. Calibraciones de la cadena — **conformes a las reglas, con un fallo de procedimiento sin consecuencias**

| Paso | Comprobado en los registros | Veredicto |
|---|---|---|
| Ruido (D6) | τI por distancia de la autocorrelación: el mínimo está en 40 ms (distancia 0,069; la siguiente, 0,138, así que no se promedia). Amplitudes 4,43 / 5,54 / 6,69 pA. C de uso y absoluta dan tablas **idénticas** (como debe ser sin disparos). D13 solo se informa (1,61 frente a 1,24). | ✔ |
| Seki (umbral) | Misma célula de la 3C: «R pasiva 600,31 MΩ (de la 3C)», EK −84,9 solo en los canales. Mi condición de la revisión 11 se cumple. Margen −43…−41 en las 6 cadenas; sin la corrección de −13 mV, −38…−31. | ✔ |
| A (D5) | D5 no acota A entre 1 y 8 nS. La decisión (§10.25) deja A como ⚪ sin calibrar, con 3,97 de referencia y A 1 y 8 al lado en la línea base. Es honesto: no se elige ningún punto. | ✔ |
| **Procedimiento** | La regla decía «solo se mira D5; el resto de la tabla no se lee». Pero los registros `cal_A_*` **imprimen D7, D10 y «disparos antes de 1 s»** (por ejemplo, A 6 y 8 dan ✔ en «antes de 1 s»). | **Fallo sin consecuencias:** A no se fijó (ni con D5 ni con nada), y el umbral ya estaba fijado por Seki. Nada quedó contaminado. **Desde ahora, las corridas de calibración imprimen SOLO su diana de calibración** (el banco debe tener un modo que oculte las COMP). |

## 3. Línea base corregida (L1–L4) — **VÁLIDA**

- Cubre el margen entero: umbral −43…−40 (el −40, fuera del margen, va al lado), C de uso y absoluta, 40/50/60 pA y A 1 / 3,97 / 8 en el centro. Son 28 corridas × 30 semillas con el sha bueno. Puntúa la lectura vectorial. ✔
- Las cuentas «X/16» excluyen bien D5 y D6 (calibraciones). Lo he comprobado sumando la columna absoluta_50_u42: 7/16. ✔
- Los fallos son lejanos y de todo el margen (D7 0,00 frente a 0,17 en las 28 corridas): no son por azar y no dependen de la elección de A, del umbral ni de la C. La conclusión «falta un mecanismo, no calibración fina» se sostiene. ✔
- **Correcciones de texto:**
  1. L1 pone «D6 sd con disparos» en la lista de lo que falla siempre. D6 es CAL y su diana es sin disparos; la sd con disparos es una consecuencia de disparar de más. Debe ir aparte, como información.
  2. «5–9 de 16 frente a 8 de 18 de la partida» compara dos tablas distintas (v2 con 18 y v3 con 16, otra lectura y otro escalón). No se debe leer como empeoramiento ni como mejora.
  3. B 0,125 no está (en espera): decirlo en L1.

## 4. PLAN §11

### 4.1 **ERROR DE COPIA en §11.2 y §11.4(2) sobre Seki — hay que corregirlo antes de cualquier diagnóstico**
- El PLAN dice que en Seki «a +50 pA su célula queda en ≈ −30 mV con UN solo disparo (a 1,20 s), no al empezar», y en el encargo al banco: «+30: 0; +50: 1 a 1,20 s».
- **Lo medido** (`figuras/seki2D_ruido.json`): **+30 pA: 2 disparos, a 0,064 y 0,154 s; +50 pA: 11 disparos, una RÁFAGA de 10 entre 0,029 y 0,316 s más uno suelto a 1,199 s; +70 pA: 92, todo el escalón.** La célula de Seki **dispara AL EMPEZAR** y luego se calla («terminated spiking after a few action potentials», como dice el artículo).
- **Consecuencia para el diagnóstico (2):** la regla «si el modelo dispara al empezar también en Seki, el fallo está en el generador de disparos y no en el sello» está al revés: la real de Seki también dispara al empezar. Lo que distingue a la Full de la 3C es que, sostenida en −45, no dispara al empezar; la de Seki, que parte de ≈ −63, sí. Eso **va a favor de H8**, pero es una observación, no una prueba.
- El diagnóstico (2) tiene sentido si compara el patrón entero (ráfaga temprana + silencio a +50; 2 tempranos a +30). La regla y la ventana deben escribirse en un archivo antes de correr.

### 4.2 Diagnósticos: ¿gastan dianas?
- **(1) Trayectoria del umbral efectivo del modelo en el protocolo de la 3C:** NO gasta nada si solo se describe el modelo. Pero «**cuánto falta para no disparar hasta 0,17 s**» es una cifra sacada de D7 (COMP). Si esa cifra se usa después para elegir una curva de H8 o un valor, **D7 queda gastada**. Condición: que no se calcule, o que se guarde sellada y no se lea hasta después de elegir las curvas de H8 por sus datos.
- **(2) Seki en el modelo:** el patrón de disparos de Seki ya lo han visto el lector y el director, pero todavía no se ha usado para elegir nada. Puede servir como COMP de H8 si la regla se escribe en un archivo con hora ANTES de correr, con el error de dibujo (2,87 ms/columna) y con una única célula de Seki (n = 1 por corriente).
- **§11.2 («su umbral efectivo al empezar está por encima de ≈ −26 mV, ≈ 19 mV sobre la partida»):** es una cuenta hecha con D4 (gastada), D7 y D11 (COMP). Está bien para orientar. **Pero la previsión de H8 («≈ 15–20 mV más alto») es casi ese mismo número:** la previsión no puede ser la diana. H8 debe dar su previsión con las curvas medidas y la cuenta hecha, no con el número que se quiere obtener.

### 4.3 H8 (disponibilidad del sodio a −45) — **aceptable como hipótesis, con condiciones**
1. **El modelo ya mantiene la célula en −45 durante 8 s antes del escalón** (`pre: 8000` en los registros). Con la entrada de C de 3,58 s, eso es ≈ 2,2 τ (≈ 89 % del equilibrio). Así que el «protocolo distinto» ya está en el modelo, con las curvas actuales. Lo que H8 cambia de verdad son **las curvas** (medidas en lugar de las de uso). Hay que escribirlo así.
2. **La duración del sostenimiento real a −45 no se conoce** (⚪: «mucho tiempo»). Los 8 s son un supuesto que pesa con C lenta. Hay que declararlo y dar también el equilibrio completo (sostenimiento infinito), sin elegir entre los dos mirando D7.
3. **Varias curvas medidas** (O'Dowd y Aldrich 1988, Lin 2012, Sun 2012, cucaracha como préstamo): regla escrita antes; se informan TODAS o su margen. No se elige la que dé 0,17 s.
4. **Si cambian F o C, se rehace la cadena entera:** Seki (umbral base, que depende de F y C), A, línea base. Lo de «tumbarla si sube < 5 mV con cualquier curva medida» es una buena regla de refutación.

### 4.4 H9 (potencial de unión calculado) — **bien**, con un aviso
- Calcular con la ecuación de Henderson y las soluciones publicadas es dato + física, no un ajuste. ✔
- **Aviso:** si también cambia la corrección de Barth-Maron (−13 en la 3C), se mueven TODAS las dianas de voltaje (D1, D3, D11, D15), el sello y la R pasiva. Antes del cálculo hay que escribir qué se rehace en cada caso, y que se acepta el resultado salga lo que salga.

### 4.5 Fig. S6E–F («highly transient») — **cuidado con el examen**
X3 (respuesta al olor muy transitoria, Fig. S6E–F) es un **EXAMEN de red** (PLAN §1.2). Que el investigador lea «qué mide exactamente» (método, condiciones) está bien. Sus **números** deben ir sellados a `banco/examen/`, no a la pizarra ni al director como resumen.

## 5. Resumen

| Punto | Veredicto |
|---|---|
| Montaje 3b (b3836a72) | **OK**; no rehacer calibraciones: declarar 0,0005 mV; B 0,125 se repite |
| Calibraciones | Conformes; fallo de procedimiento (las corridas de A imprimen COMP) sin consecuencias → ocultar COMP desde ahora |
| Línea base | **Válida**; 3 correcciones de texto |
| §11 Seki | **ERROR DE COPIA:** Seki dispara al empezar (2 a +30; ráfaga + 1 a +50). Corregir antes del diagnóstico (2) |
| Diagnóstico (1) | No calcular (o sellar) «cuánto falta para 0,17 s»: gastaría D7 |
| H8 | Aceptable: el modelo ya sostiene 8 s a −45; lo que cambia son las curvas; sostenimiento ⚪; todas las curvas medidas; rehacer la cadena |
| H9 | Bien; escribir antes qué se rehace si cambia también la de Barth-Maron |
| S6E–F | Es examen X3: números sellados |
