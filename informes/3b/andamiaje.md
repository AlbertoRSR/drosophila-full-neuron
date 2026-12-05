# Andamiaje para comparar de forma justa (Fase 0, tarea 0.6)

*Técnico, 04/12/2026. MISION §3 (0.6) y §5; roles/tecnico.md. Todas las pruebas son de **montaje**: ningún protocolo del examen (bloques
B, S, N, A, R) se ha corrido sobre ningún modelo y no se ha usado ninguna semilla 121–140. Predicción escrita antes en la pizarra
(`pizarra/n-20261204-0040-tecnico-hipotesis-andamiaje.json`).*

## En cinco líneas

1. **Contrato de neurona** (`modelos/CONTRATO.md`, comprobado por `banco/m3b/contrato.js`) y tres modelos que lo cumplen: `modelos/ejemplo`
   (plantilla de juguete), `modelos/full-v3` (control, la v3 sin cambiar un número) y `modelos/ln-generica` (control, la LN del motor).
2. **La v3 envuelta es IGUAL bit a bit a la entrega**: archivos, célula aislada y dentro de la copia de la red.
3. **El ruido del banco es portable**: el PC (Node 20) y servercasa (Node 22) dan las mismas huellas bit a bit; `Math.cos` no (por eso no se usa).
4. **Dos máquinas** por la cola: `LOCAL=1` → servercasa (trabajador local en marcha, tope 8, con `nice`), `SOLO_PC=1` → el PC; la huella y el
   manifiesto llevan `maquina`, y `banco/m3b/huellas.js` rechaza comparar resultados de máquinas u opciones distintas.
5. **La comprobación está cerrada con llave** (`banco/m3b/puerta.js`): sin el examen congelado no corre ningún bloque B, S, N, A, R; sobre un
   candidato, además, hace falta `FASE=3` y la orden del director. Presupuesto gastado: **12 de 20** corridas×semilla de andamiaje.

## 1. Qué hay y dónde

| Pieza | Archivo | Qué hace |
|---|---|---|
| Contrato | `modelos/CONTRATO.md`, `banco/m3b/contrato.js` | `crearPoblacion(idx, parametros, {dt, dtSub, …})`; cada célula: `paso(ent)` → disparos, `v()`, `vRamas()`, `reposo()`, `describir()`. Entradas: excitación (3 corrientes del motor), inhibición en corriente y en conductancias con su E, unión eléctrica, corriente inyectada, **conductancia del registro** (`gSello`, `ESello`) y ruido del banco. `cargarModelo` exige `modelo.js`, `parametros.json` (valores, origen, uso, números libres) y `LEEME.md` |
| Gancho en la red | `banco/m3b/contrato.js` (`gancho`), `banco/m3b/red.js` | adapta un modelo del contrato al gancho `full2` que **ya tenía** la copia del motor (`motor2/flybrain-real.js`): ni el motor ni `v6.js` cambian. La red se construye con `construirRed` de `entrega/full-v2/integrar.js` (código de la red, sin cambios). Solo en las 4 lLN2F_b; su corriente propia de la red a 0 (la misma regla para todos los modelos). Comprueba que no cambia nada fuera de las Full |
| Banco aislado | `banco/m3b/aislada.js` | protocolo de tramos (corriente, sello, ruido); huella sha256 del voltaje de **todos** los pasos |
| Ruido portable | `banco/m3b/azar.js` | xoshiro128** + Box-Muller con log, cos y sen propios (solo +, −, ×, ÷, √): 2 normales por célula y por paso, siempre, para todos los modelos; ruido de conductancia como dos procesos de Ornstein-Uhlenbeck |
| Puerta de la comprobación | `banco/m3b/puerta.js` | bloques B, S, N, A, R: solo con el examen congelado (`banco/m3b/examen-3b.json`, sin cambios); sobre un candidato, además `FASE=3` y `banco/m3b/ORDEN-FASE3.json` (la escribe el director tras el OK del revisor) que nombre al candidato **y a la máquina**. Semillas 121–140: solo así |
| Congelar | `banco/m3b/congelar.js` | escribe `banco/m3b/<banco\|examen>-3b.json` (sha256 de cada archivo y commit) para la etiqueta; la puerta lo comprueba también en el espejo de las máquinas, que no tienen git |
| Una sola máquina | `banco/m3b/huellas.js` | **para el matemático (juicio.js, elegir.js):** `HU.exigirComparables(resultados, { distintas: ['SEMILLA', 'MODELO'] })` lanza un error con todos los motivos si los resultados mezclan máquinas, versiones de Node, código del banco u opciones, o corrieron con código del banco sin guardar. También `node banco/m3b/huellas.js a.json b.json …` |
| Presupuesto | `banco/presupuesto.js`, `banco/m3b/fases.json` | fases de la misión 3 bis (lo anterior al 04/12 es historia), **por máquina**, y la parte `andamiaje` (tope 20) |
| Copia en bruto | `banco/m3b/copia_bruto.sh` | copia `banco/resultados/` y `banco/manifiestos/` a `~/.local/share/equipo-full/copias/` (fuera de git) con un archivo de huellas sha256 por copia; resumen en `banco/m3b/copias.log` |
| Controles | `modelos/full-v3/`, `modelos/ln-generica/` | ver §3 |

**Semillas:** 121–140 reservadas al torneo (la puerta las rechaza fuera de la comprobación de la Fase 3). Los archivos de `aislada.js` y `red.js`
llevan `_elegir_` o `_comprobar_` en el nombre según la semilla.

## 2. Las dos máquinas

- **Servercasa**: trabajador local **instalado y en marcha** desde el 04/12 00:31 (`remoto/trabajador_local.py --max 8`, todo con `nice`;
  los Node que lanza, con `nice -n 10` y como mucho 4 GB cada uno). **PID 218977** (también en `remoto/.trabajador_local.pid`).
  - Parar: `kill $(cat remoto/.trabajador_local.pid)` (por PID; nunca `pkill -f`). Los trabajos que llevara vuelven solos a la cola.
  - Arrancar: `cd equipo && setsid nohup nice -n 10 python3 -u remoto/trabajador_local.py --max 8 >> remoto/trabajador_local.log 2>&1 < /dev/null &`
    y apuntar el PID nuevo en `remoto/.trabajador_local.pid`. Sobrevive al cierre de la sesión; **no** arranca solo si servercasa se reinicia
    (eso sería un servicio de systemd: no se toca sin Alberto). `python3 remoto/remoto.py estado` dice si está trabajando.
- **Reparto fijo** (`remoto/CAMBIOS.md`, 04/12): `LOCAL=1` → siempre servercasa, aunque el PC esté encendido (el PC lo salta); `SOLO_PC=1` → solo
  el PC; sin fijar → el PC, y servercasa si el PC lleva 15 min sin latido (MISION §5.2). **Para cualquier comparación, fijad la máquina.**
- La cola pasa `COLA_MAQUINA` a cada trabajo y `banco/huella.js` la guarda como `maquina`; el manifiesto también (`maquina`).
- Pruebas de la cola en arenero: `remoto/pruebas/prueba_trabajador.py`, `prueba_cola.py` y `prueba_max_pc.py` → TODO OK.

## 3. Los controles

- **`modelos/full-v3`**: copia byte a byte de `entrega/full-v3/` (`full.js`, `parametros.json`, `nucleo/`) más `modelo.js`, que monta la célula
  como lo hacía `nucleo/nucleo_v6/full.js`. Lo que la v3 no tenía se traduce así (declarado en su `LEEME.md`): el sello, como corriente
  gS·(ES − V) con el voltaje al empezar el paso; el ruido del banco, con la variante de ruido de la propia v3 (usa sus potenciales de inversión,
  no los del banco). Su recuento de números libres va aparte (`numeros_libres.json`, pendiente del matemático) para no tocar `parametros.json`.
- **`modelos/ln-generica`**: en la red, las Full se quedan con la neurona del motor tal cual (`nativoRed`: `red.js` no pone gancho). Aislada,
  un motor de UNA neurona con la fila de la célula (por defecto la 7178) y las mismas opciones por neurona que en la red; electrodo, sello y
  ruido entran como corriente al empezar cada paso del motor. No funciona sola fuera del equipo (usa el motor y las tablas de la red).

## 4. Pruebas (todas por la cola, salvo la de la puerta, que no simula)

| Prueba | Resultado | Archivo |
|---|---|---|
| **Igualdad v3 envuelta / entrega** (semilla 9001, servercasa): 12 archivos con la misma sha256; aislada 2 s con corriente al azar del banco: huella del voltaje de los 20 000 pasos idéntica y mismos disparos; banco aislado en reposo idéntico; **red** (300 ms de reposo + 200 ms de olor de prueba a +20 Hz, que **no** es el X4): voltaje de las 4 Full cada ms, disparos de las Full y actividad del resto de la red idénticos | **IGUAL** | `banco/resultados/m3b/igualdad_v3_s9001_opc-LOCAL1-TIPOmontaje_20261204-004244-84af5b.json` |
| **Ruido portable PC / servercasa** (semilla 9002): 3 × 10⁶ normales, log, exp, cos/sen, un OU de 10⁶ pasos y el juguete con ruido 2 s en el banco aislado | **IGUAL bit a bit** (Node 20.18 frente a 22.12). Referencia: `Math.cos` **distinto** entre las dos; `Math.log` y `Math.exp`, iguales en esta prueba | `banco/resultados/m3b/comparar_azar_20261203T234333.json` (y los dos `igualdad_azar_s9002_*`) |
| **huellas.js rechaza mezclar** esas dos corridas | sí: «mezcla máquinas» y «versiones de Node distintas»; acepta los 3 costes de servercasa; rechaza dos corridas con opciones distintas (`I1_PA`) | mismo archivo; `node banco/m3b/huellas.js …` |
| **Red en las dos máquinas** con el juguete como Full por el contrato (semilla 9003; 300 ms + 200 ms de olor de prueba) | **IGUAL bit a bit**: voltaje de las 4 Full cada ms, sus disparos y la actividad del resto de la red (PC 4,8 s; servercasa 2,5 s) | `banco/resultados/m3b/red_ejemplo_andamiaje_s9003_elegir_opc-{LOCAL1,SOLO_PC1}-TIPOmontaje_20261204-004506-*.json` |
| **Paso a la mitad** (dt 0,1 → 0,05 ms y el subpaso a la mitad; estímulo de montaje: escalón y rampa) | pasan los tres. ejemplo: 49/49 disparos, desfase mediano 0,25 ms, 0,17 mV · full-v3 (escalón 150 pA, rampa a 600 pA): 2/2 disparos, desfase 0,001 ms, 0,014 mV · ln-generica: 77/77, 0,05 ms, 0,007 mV. (full-v3 con 30/120 pA no dispara: 0,000005 mV) | `banco/resultados/m3b/numericas_<modelo>_*.json` |
| **Deriva en reposo** (10 s sin entrada) | ejemplo y full-v3: pendiente 0 mV/s, 0 disparos. ln-generica **dispara sola** (28 en 10 s, por la corriente propia de la red): la deriva no se mide así; pendiente 0,005 mV/s | mismos archivos |
| **Coste** (20 células, 1 s simulado con ruido, servercasa) | ejemplo 0,010 s de cálculo por célula y s simulado, 0,06 MB/célula · **full-v3 0,82 s, 3,5 MB/célula** · ln-generica 0,034 s, 7 MB/célula (un motor entero por célula aislada; en la red no) | `banco/resultados/m3b/coste_<modelo>_s9101_*.json` |
| **Puerta** (arenero, 13 casos) | TODO OK; en el equipo de hoy, un bloque B sobre full-v3 → NO (examen sin congelar) | `node banco/m3b/pruebas/puerta.js` |
| Cola en arenero | TODO OK | `remoto/pruebas/prueba_*.py` |

**Para el revisor (ejecutar una):** `node banco/m3b/pruebas/puerta.js` (no simula) o, por la cola,
`banco/turno.sh banco/m3b/pruebas/igualdad_v3.js SEMILLA=9004 PARTE=andamiaje TIPO=montaje LOCAL=1` (≈ 20 s; debe acabar en «TODO IGUAL»).

### 4.1 Red en las dos máquinas
Con el juguete enchufado por el contrato, la red da lo mismo bit a bit en el PC y en servercasa (huella `050362f5c1261074…`). Eso NO autoriza a
mezclar máquinas en una comparación (MISION §5.2 y `huellas.js` lo siguen prohibiendo): un modelo que use `Math.cos` u otra función que
cambie entre versiones de Node podría dar distinto. Es la razón de que el ruido del banco no use ninguna.

## 5. Presupuesto y transparencia

- `node banco/presupuesto.js --fase 0`: andamiaje **12 de 20** corridas×semilla (PC 2, servercasa 10), todas `TIPO=montaje PARTE=andamiaje`.
  La de `igualdad_v3` cuenta 1 (una semilla) pero lleva dentro 2 redes y 3 células aisladas; contadas así serían 16.
- Fuera de la cola (pruebas de humo al escribir el código, con `nice`, sin guardar resultados): full-v3 aislada 1 s en reposo, ln-generica
  aislada 100 ms en reposo, y `numericas.js` con el juguete (≈ 12 s de cálculo en total).
- Copia en bruto hecha (`banco/m3b/copias.log`).

## 6. Banco congelado

Etiqueta git **`banco-3b`** (commit 2fb18a2) con `banco/m3b/banco-3b.json`: sha256 de 18 archivos (banco/m3b, huella, manifiesto, turno,
presupuesto, la cola, el motor copiado, `integrar.js` y `opciones_al.js`). Comprobar que sigue igual:
`node -e "console.log(require('./banco/m3b/puerta.js').congelado('banco'))"`. Los modelos (`modelos/`) quedan fuera: cambian con cada familia.
Cambiar algo del banco = descongelar por escrito, volver a congelar y volver a pasar las pruebas de §4.

## 7. Calibración del registro (guion fijo del banco; encargo del director, 04/12)

**Qué es.** `banco/m3b/examen/calibrar_registro.js` (dentro de lo que congela `examen-3b`) calibra las condiciones de cada registro
de un modelo (REPARTO §4) con el MISMO guion para todos y SOLO con datos de ajuste. Escribe `modelos/<x>/registro.json` con un sello
(huella del guion, del resultado, de la carpeta del modelo y de lo calibrado). `protocolos.js` (matemático, e0ca27d) se niega a escribir
los protocolos si el sello falta o no cuadra (salida declarada `REGISTRO_A_MANO=1`: entonces esos mandos cuentan como números libres).

| Registro | Mandos | Objetivo (ajuste) | Regla para soluciones múltiples |
|---|---|---|---|
| 3C | gSello (ESello = 0), Ibias, I_escalon (> 0, libre), ruido | J2-V0 −45,3; J2-meseta; DE 1,09 mV antes del escalón | gSello MÍNIMA (rejilla 0–2 nS) con \|z\| ≤ 2 en J2-V0, J2-salto y J2-meseta |
| Salman | R_e, gSello (ESello = 0), Ibias, LJP, R medida | J1-Vpre (−49,5 + LJP), J1-tau, J3-S | R_e MÍNIMA (0–30 MΩ) compatible con J1-tau; LJP ∈ {0, −13} por menor \|z\| en J3-S (−13 si no se mide) |
| libre | Ibias_seki, Ibias_A3n, ruido_A3n, R | −50 mV; reposo + 14,5 mV; DE 1,37 mV | — |

- **Ruido** (matemático): conductancias con media 3·s y DE s, τ 3 ms, Ee 8,9 y Ei −71 mV; un solo mando s. Si sin ruido el modelo ya
  varía más que el objetivo, s = 0 (sin ruido) y se avisa.
- **Nada de comprobación:** bloque «ajuste»; en la 3C solo 0,7 s de escalón y sin guardar trazas ni disparos; en Salman, los negativos y los
  positivos hasta el PRIMER disparo grande (la F–I por encima no se simula). Pendiente para el modelador: `red.olor_Hz` (J6) y `sensibles`.

**v2 (revisor, 3.ª ronda; REPARTO §4 «v2, tercera ronda»).** La DE del ruido se mide con `medidas.deSinDisparos` y las medias con la traza
enmascarada (±60 ms de cada disparo, interpolada: `medidas.enmascarar`), igual que el dato. J2 sale de `medidas.medirAjuste3C`, que ya no
da NaN por un disparo. Vpre y R de Salman, también con la traza enmascarada. R tiene que estar entre 10 y 100 000 MΩ, y J3-S entre −150 y
100 mV; si no, el punto es «no calibrable». Lo que no se calibra va en `no_calibrado` (3C, Salman o A3n; entra en el sello), y juicio.js
deja ese bloque en SIN DECIDIR (z = 2,5). En registro.json, en el resultado y en el diario solo quedan los mandos, las z de ajuste y
«no calibrable / no calibrado» genérico: nada que dependa de disparos (comprobado en los dos registros).

**Resultado (corridas 20261204-045448, servercasa, semilla de ruido 9201; instalados y sellados):**
- **full-v3** (`…full-v3…93a440.json`):
  - 3C: gSello 0,25 nS, Ibias 169 pA, I_escalon 276 pA (frente a 50–125 pA: solo informa). z de J2-V0, J2-salto y J2-meseta = −0,01 / −0,82 / 0.
  - Salman: LJP −13 (J3-S z −2,85; con 0, z −5,33), R_e 0 (|z| de J1-tau 0,65), gSello 0, R 81 MΩ.
  - libre: R 82 MΩ, Ibias_seki 162 pA, Ibias_A3n 150 pA.
  - `no_calibrado` = ['3C', 'A3n']: el ruido no llega a la DE objetivo.
- **ln-generica** (`…ln-generica…60fd11.json`):
  - 3C: no calibrable.
  - Salman: LJP −13 (J3-S sin valor con 0 y con −13), R_e 2,5 MΩ (con R_e 0 el punto no es calibrable), R 1159 MΩ, J1-tau z 0,79.
  - libre: R 461 MΩ.
  - `no_calibrado` = ['3C', 'A3n'].
- El juguete `modelos/ejemplo` sale no calibrable en la 3C y en A3n, como debe.

**v3 (revisor, 4.ª ronda; REPARTO §4, ad0248a).** Ahora «no calibrado» solo se marca si el objetivo es inalcanzable POR ABAJO (ni con el ruido
máximo se llega a la DE pedida) o si en Salman no hay R física.
- Si el modelo ya varía de más, o dispara solo: ruido 0, calibrado.
- Si Ibias o I_escalon no convergen: el valor más cercano, sin marca, y se juzga igual.
- juicio.js: «no calibrado» nunca mejora un veredicto.

Resultado (corridas 20261204-051001, servercasa, semilla de ruido 9201; instalados y sellados, `no_calibrado` vacío en los dos):
- **full-v3**:
  - 3C: gSello 0 nS, Ibias 182 pA, I_escalon 268 pA, ruido 0 («el modelo ya varía de más»); z con ruido de J2-V0, J2-salto y J2-meseta = 0,12 / −1,02 / 0,00. **La 3C es juzgable.**
  - Salman y libre: como en la v2.
- **ln-generica**:
  - 3C: gSello 0 (ninguna gSello compatible: la de menor |z| de J2-salto), Ibias 15,7 pA, I_escalon 6,25 pA (los más cercanos), s 0,020 nS.
  - Salman: LJP −13, R_e 2,5 MΩ.
  - Se juzga todo; lo que falle, fallará.

**Corridas del guion:** v1, 8; v2, 12 (incluidas las fallidas, descritas en los commits); v3, 2. Andamiaje en total: **34 de 36** (el director
subió el tope de 20 a 30, 32 y 36). Además hubo pruebas de humo con el juguete fuera de la cola, de pocos minutos de cálculo.

**Para la Fase 1:** si se quiere, la calibración oficial de los controles se puede repetir con las dos semillas de ruido por defecto (9201 y
9202); hoy usa una. Faltan `sensibles` y `red.olor_Hz` (del modelador o de la Fase 1).

## 8. Lo que NO está o queda por hacer

- **Congelar el examen** (`node banco/m3b/congelar.js examen` + etiqueta `examen-3b`): es del matemático, cuando tenga juicio.js, elegir.js,
  tolerancias.json y los protocolos (mejor en `banco/m3b/examen/`, que `congelar.js` recoge solo).
- **Los protocolos del examen** (3C, Salman, X4, A2-grad, robustez) no existen todavía: se escribirán con `aislada.js` y `red.js`. Avisad al
  técnico para el montaje.
- El contrato no deja sacar números al azar al modelo: si un modelo necesita ruido propio (por ejemplo, de canales), se añade al banco para todos.
- El trabajador de servercasa no arranca solo tras un reinicio de servercasa (sería systemd: decisión de Alberto).
- `ln-generica` aislada no admite entradas sinápticas (solo en la red, donde las pone el motor).
