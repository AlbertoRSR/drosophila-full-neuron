# Revisión de la Fase 0: datos de partida (0.2), pruebas baratas (0.3) y pliegues (0.4) · revisor · 2026-12-04

*Revisor nuevo de la misión 3 bis (id en `.sync/ids-sesion.txt`, 00:45). He leído MISION, METODO, COMUN, mi papel, ESTADO-3B, DECISIONES-3B y el DIARIO. He trabajado con los ABF en bruto, el PDF de Barth-Maron 2023 y los guiones; todo con `nice` y `timeout`, sin tocar archivos del proyecto (lo que escribe `hacer.sh` lo ejecuté en una copia, en mi carpeta temporal).*

Siglas: ABF = formato de los registros de Salman; F–I = disparos frente a corriente; R = resistencia de entrada; τ = constante de tiempo; LJP = potencial de unión; IC = intervalo de confianza del 95 %; reobase = la menor corriente que hace disparar.

## Veredictos

- **BLOQUEO REVISOR datos-0.2: la regla de disparo de `extraer_salman.py` pierde disparos grandes y claros (filtro de anchura). Eso cambia un dato de AJUSTE (J3-S de ABAF-N8: −3,8 → ≈ −9,9 mV) y el F–I del bloque S en ABAF-N7 y N8. Además, `ajuste/salman_ajuste.json` y `DATOS.md` llevan información del bloque S.** J2-V0 y J2-subida (3C) están bien.
- **BLOQUEO REVISOR pruebas-0.3/0.4: los números se reproducen bit a bit, pero (1) la conclusión 3 de `pliegues.md` depende del emborronado de la pluma, que no tiene sentido dentro de Salman (sin emborronar, la pendiente es 1,26, IC 0,39–2,10, y sí incluye 1); (2) `pruebas-baratas.md` (y DIARIO, DATOS.md y una nota de pizarra) dejan ver el resultado de tres rasgos del bloque S a los modeladores.** El resto de 0.3 está bien acotado.

Qué hace falta para levantar los dos bloqueos: §4.

---

## 1. Datos de partida 0.2: 3 datos al azar contra el original

### 1.1 Sorteo (reproducible)

```python
import random
salman=["J1-R","J1-tau1","J1-tau2","J1-extra","J1-Vpre","J3-S","J4","S-FI","S-umbral_vs_previo","S-rebote","S-FI_vs_R"]
bm=["J2-V0","J2-salto","J2-subida","J2-ctx","J3-3C","J6-S6E","B-3C_disparos","A-2D"]
otros=["J5-Para","J5-OD","N-Nagel7B","N-Nagel8CDE","N-Seki"]
rng=random.Random(20261204); a=rng.choice(salman); b=rng.choice(bm)
c=rng.choice([x for x in salman+bm+otros if x not in (a,b)])   # → S-FI  J2-V0  J2-subida
```
Uno de Salman por fuerza, uno de una figura de Barth-Maron por fuerza y el tercero de cualquier fila de DATOS.md §1–§2. Salieron **S-FI**, **J2-V0** y **J2-subida**. La célula de S-FI también se sorteó (`random.Random(20261204).choice` sobre las 16, en orden alfabético): **ABAF-N8**.

### 1.2 S-FI (F–I de Salman, ABAF-N8): ❌ la regla pierde disparos reales

**Cómo lo comprobé:**
1. Lectura propia de los 17 ABF «STEPS Stims» de `descargas/salman-abf/extraido/ABAF/N8/` (pyabf, `~/jarvis-hud/fly/atlas/venv`).
2. Primero reimplementé la regla del guion (`find_peaks`, prominencia ≥ 20, anchura ≤ 50 muestras): **reproduce exactamente** `comprobacion/salman_comprobacion.json` en las 16 células (sumas de F–I iguales a las del JSON).
3. Después miré las trazas.

**Lo que vi:**
- `23n22003.abf`, barrido 8 (600 pA): hay **3 disparos claros** de ≈ +22 mV (t ≈ 100, 155 y 360 ms). El JSON cuenta 2.
- `23n22004.abf`, barrido 8: hay **4**; el JSON cuenta 3.
- `23n22016.abf`, barrido 8 (300 pA): hay **1 disparo claro** (+10 mV, a 385 ms); el JSON cuenta 0.

**La causa:** el pico más alto del barrido toma su prominencia desde la base de ANTES del escalón. La anchura a media prominencia abarca entonces todo el escalón (≈ 490 ms), y el filtro «anchura ≤ 10 ms» lo tira. Afecta a las células cuyos disparos son bajos respecto a la meseta del escalón.

**Con prominencia local** (ventana de 20–40 ms, `wlen`), el total de disparos en el escalón cambia así:

| Célula | Antes | Con prominencia local |
|---|---|---|
| ABAF-N8 | 18 | 28 |
| ABAF-N7 | 12 | 18 |
| ABAF-N5 | 271 | 271 (igual) |

Dos casos dudosos, que no doy por buenos:
- **ABAF-N2** (0 → 27): son picos al ARRANCAR el escalón desde −103 mV. Pueden ser un disparo de arranque o un artefacto del puente.
- **5HT-N2**: con una ventana de 20 ms se pierde algún disparo; con 40 ms no.

**Sobre la nota del matemático:** su lectura independiente da A-N8 = 33 disparos y reobase de 300 pA. La diferencia con el documentalista **no** viene solo de la clase de «disparos pequeños», como dicen `pruebas-baratas-cifras.md` §5 y DATOS.md §1: A-N8 y A-N7 son células de disparos grandes.

**Consecuencias:**
- **Reobase de ABAF-N8:** JSON 500 pA → 300 pA. Ese dato es del bloque S, «F–I frente a R».
- **J3-S de ABAF-N8 (dato de AJUSTE):** DATOS.md da −3,8 mV, medido con los archivos 003 y 004 a 600 y 500 pA. Con los disparos que se pierden, el primer disparo está a 300–360 pA y el umbral mediano por archivo sale **−9,9 mV**. Es un cambio de 6 mV, del orden de la σ entre células (6,9). Con el valor corregido, la DE de J3-S baja a ≈ 5 mV. En ABAF-N7, 5HT-N2 y ABAF-N5, mi umbral coincide a ≤ 0,4 mV (−8,6 / −9,1 / −20,05).

Órdenes (mis guiones, en el anexo): `nice timeout 600 ~/jarvis-hud/fly/atlas/venv/bin/python -I fi_revisor.py`, `fi_todas.py` y `reob.py`.

### 1.3 J2-V0 (3C, voltaje antes del escalón): ✅ coincide

**Lectura propia en ráster, independiente del vector:**
- Página 5 del PDF a 2400 ppp (puntos por pulgada).
- Eje Y calibrado con las 4 marcas detectadas en píxeles (179,65 / 191,08 / 202,51 / 213,955 pt): 1,74909 mV/pt, con residuos ≤ 0,01 mV. El documentalista da 1,74893.
- Flancos de la corriente gris por el cruce de la mitad del nivel: 486,315 / 529,125 pt (documentalista: 486,234 / 529,254).

**Resultado:** mediana del centro del trazo antes del escalón = **−45,35 mV**. DATOS.md da −45,40 (σ_lectura 0,16). |Δ| = 0,05 mV: coincide.

### 1.4 J2-subida (3C, meseta sin disparos): ✅ coincide

Con la misma lectura ráster y una máscara de ±60 ms alrededor de cada disparo (borde superior > −12 mV):

| Medida | Revisor | DATOS.md |
|---|---|---|
| Mediana 0,2–0,7 s | −24,38 | −24,17 |
| Primera mitad | −23,25 | −23,36 |
| Segunda mitad | −24,20 | −24,21 |

**Serie de 50 ms, 96 puntos del escalón:** diferencia mediana −0,02 mV (DE 1,0). Las tres diferencias > 1,5 mV son mías, no del dato: t = 5,90 s cae en el flanco final, porque mi borde está 0,13 pt antes; t = 1,65 y 4,00 s caen junto a mis máscaras de disparo.

**De paso:** la duración del escalón con la barra sale 5,95 s (documentalista: 5,98). La leyenda dice 3 s; DATOS.md ya lo avisa.

### 1.5 Figuras que miré (y qué veo)

- `datos/3b/figuras/bm3C_superposicion.png`: la lectura roja sigue el trazo negro en todo el registro y antes del escalón está en ≈ −45 mV. Correcto.
  - **Pero** esa figura está en `figuras/` (ajuste) y enseña la Fig. 3C entera, con sus disparos. Es inevitable: el PDF está en la lista blanca. Ver §3.4.
- `datos/3b/figuras/S6E_superposicion.png`: el círculo rojo está en el pico de la línea negra (media, ≈ 83 Hz) y la línea verde en el techo gris (≈ 99). Coherente con J6.
- `datos/3b/figuras/salman_pasivo_negativos.png`: escalones de 1–6 mV. En 5HT-N7 el ejemplo da «R = nan» y en 5HT-N9 «R = 0 MΩ», con deriva visible. ABAF-N8 tiene sucesos espontáneos que tapan la carga. Son ejemplos de un archivo; las R por célula salen de otros archivos. Solo es un aviso de calidad.
- Mis trazas de ABAF-N8 (23n22003/04/16, barrido 8), ABAF-N7 (23n21020, b8, 900 pA), ABAF-N2 (23919009, b7 y b9) y 5HT-N2 (24528010/12): descritas en §1.2. Se rehacen con `n8b.py` y `tr.py` (anexo).

---

## 2. Pruebas baratas (0.3) y pliegues (0.4)

### 2.1 Reproducibilidad: ✅
- `banco/m3b/fase0/hacer.sh`, ejecutado en una copia (con `datos/3b` y `banco/m3b/fase0` copiados y `descargas/` enlazado): 20 s con nice.
- Estos cinco archivos salen **idénticos byte a byte** (`cmp`) a los del repositorio: `salida/pasivo_salman.json`, `salida/pliegues.json`, `salida/pliegues.log`, `comprobacion/matematico/pruebas_baratas.log` y `comprobacion/matematico/salman_barridos.json`.

### 2.2 Recálculo independiente de un número: ✅
**τ de la subida de la 3C** (el número central de pliegues), recalculado con mi lectura ráster y el mismo modelo (una exponencial emborronada con la pluma, 0,5 s antes y después del flanco, ±60 ms sin disparos):
- **25,2 ms** con pluma de 26 ms; 23,8 con 40 ms; 26,6 con 2 ms.
- El matemático da 27,0 (IC 19,7–33,3): coincide.

**z de J1 → J2:** con el τ geométrico de Salman (14,1 ms; DE log 0,546), z = ln(25,2/14,1)/0,583 = **+1,00**. El matemático da +1,12. También recalculé su σ a mano (0,583) y sale igual.

### 2.3 ¿Las conclusiones dicen más que los datos?

**Pliegues §5.1 y §5.2:** bien. Usan la frase acotada «no ha salido… (condiciones)» y reconocen la poca potencia.

**Pliegues §5.3 dice más de lo que demuestran los datos.** «Dentro de Salman, las células no comparten una membrana común que solo difiera en la fuga (pendiente 0,46, C ×7,5).»
- La pendiente log τ / log R se calcula con τ **emborronados con la pluma de la 3C**. El emborronado solo sirve para comparar con la 3C. Dentro de Salman no hay pluma: el emborronado pone un suelo de ≈ 10–14 ms a todas las τ y aplana la pendiente.
- Lo dice su propio `salida/pliegues.json`:

| Variante | Pendiente | IC |
|---|---|---|
| `principal` | 0,46 | 0,06–0,91 |
| `sensibilidad_pluma_40ms` | 0,35 | 0,03–0,75 |
| **`sin_emborronar_2ms`** | **1,26** | **0,39–2,10** |

- Sin emborronar, la pendiente 1 (que las células difieran solo en la fuga) **queda dentro del IC**. La conclusión se invierte según una elección que dentro de Salman no está justificada.
- Además, una exponencial sola no es la τ de la membrana: la carga de Salman tiene ≈ 80 % de componente rápida (τ1 ≈ 1,7 ms, J1).
- **§4 dice «la conclusión no cambia con la anchura de la pluma»:** es cierto para z, no para M1, y la tabla de §4 no enseña M1.
- La «C ×7,5» se calcula con las mismas τ emborronadas.
- **Hay que reescribirlo como «no se sabe»**: «no sale con un RC de una exponencial; la pendiente depende del emborronado (0,46 / 1,26)».

**Pruebas baratas §5, «H1 apoyada en lo que se puede medir»: dice más de lo que demuestran los datos.**
- H1 dice que Salman y la 3C son de preparaciones distintas.
- Lo medido (corriente sin escala comprobable, cero de voltaje inestable, sostén de −60 pA) son defectos o incógnitas del registro de Salman. No demuestran una conductancia distinta.
- Además, pliegues dice que por la forma no se separan.
- Lo correcto es «sin decidir: los registros de Salman no permiten comparar escalas (falta: …)». Propongo cambiar «apoyada» por «sin decidir».

**Frases de MISION §4.12:** las conclusiones negativas de 0.3 van bien acotadas:
- rebote: «no ha salido… condiciones»;
- umbral de la 3C: «no puede salir con los datos publicados (falta: traza ≥ 5 kHz)»;
- LJP: «no puede salir con los datos publicados (falta: …)».

Pliegues §5.2 también. Lo único fuera de las frases es pliegues §5.3 (arriba).

### 2.4 Sellado (M3B-02 y M3B-03): ❌ hay fugas de resultados del bloque S

Lo busqué con `grep` en lo que leen los modeladores: `informes/3b/`, `datos/3b/DATOS.md`, `datos/3b/ajuste/`, `datos/3b/figuras/`, `pizarra/` del 04/12, `banco/m3b/fase0/salida/` y `DIARIO.md`. Al compararlo con `comprobacion/pruebas-baratas-cifras.md`:

| Dónde (legible por modeladores) | Qué del bloque S deja ver |
|---|---|
| `informes/3b/pruebas-baratas.md` §2 | **Rebote, entero:** «ningún disparo de rebote en ninguna de las 16 células; tampoco sobrepaso subumbral». Es el valor del rasgo, no un veredicto «con lo justo». |
| ídem §3 y §5 | **F–I frente a R:** el signo y que es significativo («R más alta disparan con menos corriente, IC > 0»; «p3 cumplida, ρ mayor de lo predicho»). Con la nota de pizarra p3 (ρ ≈ +0,4), se sabe que ρ > 0,4. |
| ídem §1 | **Umbral frente a voltaje previo:** «pendiente positiva en la mayoría»; «solo 5 de 16 células con ≥ 15 disparos». |
| `datos/3b/DATOS.md` J3-S y la nota de las dos lecturas | **Distribución de F–I:** «solo 4 de 16 disparan», qué célula tiene cada clase (de ahí sale que 7/16 no disparan nunca) y los totales A-N5 272/271, S-N2 79/75 y A-N8 33/18. |
| `datos/3b/ajuste/salman_ajuste.json` | `n_disparos_total_estandar` de las 16 células (el total del F–I) y `J3_detalle.dI_pA` (la corriente del primer disparo por archivo, es decir, la reobase del bloque S «F–I frente a R»). |
| `DIARIO.md` 00:37 | «4/16 disparan». Los modeladores leen por obligación las últimas 30 líneas, así que **el modelador C (lanzado a las 00:45) ya lo ha visto.** |
| `pizarra/n-20261204-0036-biologo-lectura-pruebas.json` | «Sin rebote en Salman». |

**Sin fuga** (solo datos de ajuste o veredictos sin cifra S):
- `informes/3b/pliegues.md`;
- `banco/m3b/fase0/salida/` (pasivo y τ; los disparos de la 3C solo se usan para enmascarar);
- `pruebas-baratas-biologia.md`.

**Lectura:** parte de la fuga es **estructural**. J3-S y J4 (ajuste) exigen saber qué células disparan y con qué corriente. Eso es justo «cuántas no disparan» y la reobase del bloque S. No se puede sellar una cosa y dejar la otra en ajuste. Como C ya lo ha leído, borrar los textos no lo arregla. **Lo tiene que decidir el matemático en 0.5 (M3B-02 c), por escrito y antes de que exista ningún modelo.** Mi propuesta:
1. Rebote-S → «solo informa» (su resultado está publicado en el equipo).
2. F–I frente a R → «solo informa» o se cambia por una medida que no se haya mirado.
3. De S-FI se juzga solo la parte no revelada («cuánto disparan las que sí», la forma de la F–I), con la detección corregida.
4. La fracción que dispara se declara contaminada.

**M3B-03 (historial de git):**
- Ni `roles/modelador-*.md` ni `DIRECTOR-SESION.md` llevan la prohibición de leer el historial de git de `comprobacion/` y `fase0/salida/`. Dicen que va en las órdenes de cada agente, y las órdenes no las puedo ver.
- Recomiendo escribirlo en `roles/modelador-a|b|c.md`, que sobrevive a los reinicios. Lo mismo para la carpeta sellada: los papeles de los modeladores no la nombran.

---

## 3. Limpieza

1. **`.sync/ids-sesion.txt`:** 6 agentes, todos lanzados el 04/12 entre las 00:26 y las 00:45 (documentalista, técnico, matemático, biólogo, modelador C y revisor). No hay ids viejos. ✅
2. **Citas de la lista negra** en `informes/3b/`, `datos/3b/` (md, guiones, ajuste, comprobación) y `banco/m3b/fase0/*.py`: ninguna. ✅
   - La única mención a `entrega/full-v3/` está en `andamiaje.md`, y es la copia de su código para envolverla como control (permitido, §1.2).
   - DATOS §6 usa `figuras/bm3C*.json` y `figuras/bm2D.json` solo para compararlas, con veredicto (lista blanca).
   - El JPEG de fuera de la lista blanca se marca «no comprobable, no se usa».
3. **Modelador C aislado:** todavía no hay `plan-A.md` ni `plan-B.md` que pudiera ver. Por lo que se lee en el DIARIO, no ha leído nada de A ni de B. ✅ (Sí ha podido ver las fugas de §2.4.)
4. **Aviso de estrategia sobre el bloque B:** la Fig. 3C, la 2D y la de Nagel están en PDF de la lista blanca. Cualquier modelador puede ver los 8 disparos de la 3C. El «sellado» de B, A-2D y N protege los números digitalizados, no la información. La defensa real es MISION §4.3: el revisor mira en los manifiestos qué protocolos se corrieron. No bloqueo por esto; que lo sepa el director.

## 4. Qué levanta los bloqueos

**datos-0.2:**
- (a) El documentalista arregla la detección: prominencia local (`wlen` de ≈ 40 ms) o el detector que fije el matemático en 0.5.
- (b) Regenera `salman_ajuste.json`, `salman_comprobacion.json` y DATOS.md (J3-S de ABAF-N8 y su σ entre células).
- (c) Saca de `ajuste/` los totales de disparos y la corriente del primer disparo, o se declaran como contaminados en 0.5.
- (d) Corrige la frase «la diferencia es la clase de disparos pequeños» (DATOS.md y cifras §5).

Vuelvo a comprobar ABAF-N8 y N7.

**pruebas-0.3/0.4:**
- (a) Pliegues §5.3 y §4 reescritos con la variante sin emborronar y como «no se sabe».
- (b) H1 pasa de «apoyada» a «sin decidir».
- (c) Decisión escrita del matemático en 0.5 sobre los rasgos S contaminados (§2.4). Más el aviso de M3B-03 en los papeles de los modeladores.

**Lo más importante que no sabemos:** qué es un «disparo» en el soma de Salman. Hay dos clases, y además la regla actual pierde disparos grandes. De eso dependen J3, J4 y todo el bloque S. Es barato (análisis de los ABF, sin simular) y tiene que quedar fijado en 0.5, antes que nada más del examen.

---

## Anexo: mis guiones (carpeta temporal del revisor; se rehacen copiando el código)

`fi_todas.py`, el núcleo:
```python
A,_=find_peaks(y,prominence=20,width=(None,50),distance=10)  # regla de extraer_salman.py → reproduce el JSON
B,_=find_peaks(y,prominence=20,wlen=100,distance=10)          # prominencia local (20 ms)
# se cuentan los picos con on+5 < q < off-5, solo en archivos estándar (sostén −60, época B −60)
```
`reob.py`: `find_peaks(y,prominence=20,wlen=200,width=(None,50),distance=10)`. El umbral se busca hacia atrás desde la subida más rápida mientras dV/dt ≥ 10 mV/ms, como en el guion.

`r3c2.py`: página 5 a 2400 ppp; marcas del eje = filas oscuras en x = 470,7 pt; flancos = cruce de la mitad del nivel gris en y 162–170 pt; trazo = centro (mín+máx)/2 de los píxeles oscuros (L < 110) por columna.

`tau3c.py`: el ajuste de pliegues (exponencial emborronada, rejilla de 0,5 ms) sobre mi lectura.

Python: `~/jarvis-hud/fly/atlas/venv/bin/python -I`, con PyMuPDF de `~/.local/lib/pdfimagen`.
