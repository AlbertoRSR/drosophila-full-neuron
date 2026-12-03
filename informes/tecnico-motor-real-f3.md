# Fase 3 · Cambios propuestos para el motor real (técnico)

*23/11/2026. Encargo del director (PLAN §14.1–§14.3). Alberto autoriza tocar el motor real `~/jarvis-hud/lab/motor/flybrain-real.js` SOLO para: los dos errores de aplicación de la fase 1, la pieza A y (§14.3) el gancho para que la red use el motor2 en las 8 Full. Este informe es la propuesta. **El motor real NO se ha tocado:** se aplica cuando el revisor dé el OK y el director lo ordene.*

**Siglas:**
- R = resistencia de entrada de la neurona (MΩ).
- B = potasio KCNQ; E = potasio Shaker; A = potasio activado por calcio (piezas de adaptación del motor de umbral).
- rho = la conductancia expresada como «múltiplo de la fuga propia» (g = rho × 1000 / R).
- full2 = la neurona dedicada de la Full (motor2 del equipo, 3 compartimentos, canales de verdad).

## 1. Qué hay

- **Candidato:** `equipo/motor/f3/flybrain-real.js`, sha256 `f22258ea…`.
  - Es el motor real (f9c40173) más dos cosas: el arreglo (a) y el gancho `full2`. Las dos están apagadas por defecto.
  - Diferencias completas: `equipo/motor/f3/diff-real-f3.txt` (85 líneas).
- **Copia intacta del real:** `equipo/motor/f3/flybrain-real.js.real-f9c40173`.
- **Registros:**
  - `motor/f3/RESUMEN-f3.log`;
  - `igualdad_full.log`;
  - `prueba_f3.log`;
  - `red_*.out`;
  - `tasas_*.out`.

## 2. Error (a): B y E escalados con 1/R

**Qué pasa.**
- La tabla de uso `adapt-fusion.bin.gz` guarda B y E como rho.
- Para E, rho = 0,041 nS/pF × C × R_tabla / 1000. Así, con la R de la tabla, la conductancia sale bien: en la Full, R_tabla 1200 MΩ → **0,5535 nS**.
- Si alguien cambia la R de una neurona, su B y su E cambian con 1/R. Es lo que hacía el banco de la prueba 30, con la Full a R 630.
- En ese caso E pasaba a **1,054 nS (× 1,9)** y B de 1,25 a 2,38 nS. Comprobado en `prueba_f3.log` y en la cuenta con las tablas.

**Qué NO pasa.**
- En la red de uso (`al_noche/replicas.js` por defecto) ninguna neurona cambia de R. Allí la E de la Full ya es 0,5535 nS, y el error no actúa.
- Con `AL_FULL=1` la Full lleva B y E a 0, así que tampoco actúa.
- El error está en la FORMA de dar las conductancias: aparece en cuanto se cambia una R.

**Arreglo.**
- A, B y E admiten la conductancia en nS (`adapt.A.nS`, `adapt.B.nS`, `adapt.E.nS`: un número o una lista por neurona) en lugar de rho.
- Es el mismo código que la copia del equipo usa desde la ronda 2, revisado y probado 142 veces.
- Sin esas claves, todo queda como antes, bit a bit.

## 3. Error (b): la «doble inactivación del sodio al dibujar el disparo»

**No existe en el motor real.**
- Era un fallo de la opción `segmento.dibujar` de la copia del equipo (revisión 03, l. 102): F y C se inactivaban con el salto del disparo y otra vez durante el disparo dibujado.
- Se arregló en la copia el 21/11 a las 23:18 (`const enPico`; prueba 11 de `prueba_segmento.js`).
- El motor real no tiene ni `segmento` ni `dibujar`: aplica una sola vez la inactivación del disparo (`spF`, `spCf`).
- No hay nada que aplicar. FINAL.md §Propuesta 3 lo daba como «en el motor real»: **se corrige aquí**.

## 4. El gancho `full2` (PLAN §14.3)

- Es el mismo de `motor2/flybrain-real.js`, sin la comprobación de `entradaRed`, que el motor real no tiene.
- Lo que añade:
  - la opción `full2 { idx, param, dtSub (0,025), theta (0,5), modulo }`;
  - las lecturas `full2(i)` y `membrana(i)`, que dan 3 partes;
  - `setCurrentEn(i, 'cuerpo' | 'siz' | 'ramas', pA)`, solo para neuronas full2;
  - `v` = cuerpo, `vZona` = zona de disparo, `v2` = ramas;
  - esas neuronas nunca se duermen.
- El motor carga `./full2.js` (al lado del motor) o el `modulo` que se le pase.

## 5. Comprobaciones (en el PC, por `banco/turno.sh`)

| Prueba | Resultado |
|---|---|
| Igualdad con todo apagado, Full aislada (27 casos de `motor/igualdad.js`) | **27/27 bit a bit, IGUALDAD_OK** |
| Igualdad, red de 3393 neuronas, 500 ms, «uso» y «full30» | **huellas de disparos y voltajes idénticas** a la real (ae53c0b30fbe… / 98359f5ce778…) |
| E.nS / B.nS | con R 630: rho → 1,0543 nS; E.nS → 0,5535 nS (no depende de R) ✓ |
| Gancho encendido, una Full dedicada | 5000 ms × 3 voltajes y disparos **idénticos bit a bit** a motor2 ✓ |
| Tasas en la red (2 s de reposo + 1 s de olor: todos los glomérulos a su espontánea + 62 Hz; pico con Hanning de 150 ms) | igual con el real y con el candidato, ver abajo |

**Tasas** (`tasas_*.out`; real = candidato con todo apagado):

| Red | Full en reposo | Full, pico con olor | PN (reposo/olor) | LN sin Full | ORN |
|---|---|---|---|---|---|
| uso (real y candidato) | **26–46 Hz** | **105–291 Hz** | 1,1 / 21,4 | 6,1 / 20,9 | 11,8 / 73,9 |
| full30 (real y candidato) | 0–477 Hz (7 de 8 saturadas) | 476 Hz | 0,0 / 3,5 | 0,9 / 9,0 | 11,8 / 73,9 |
| full30 con E.nS / B.nS (arreglo puesto) | igual (saturadas) | 476 Hz | 0,0 / 3,5 | 0,9 / 9,6 | 11,8 / 73,9 |

**Lectura.**
- Los arreglos no cambian la red de uso: son idénticos bit a bit.
- La condición X4 (Full en reposo ≈ 0 Hz; pico con olor 84–100 Hz) **no la cumple hoy la red de uso**, ni con el motor real ni con el candidato. Las Full de la red de uso disparan de más.
- Es justo lo que tiene que arreglar la Full nueva (full2 + la A nueva), y se comprobará con el gancho encendido.
- El olor de esta prueba es fuerte (todos los glomérulos +62 Hz). La comprobación final usará el olor de la regla del matemático.

## 6. Cómo se usa desde la red (integración, SIN tocar `al_noche/`)

Quien monte la red (un guion nuevo del equipo, o Alberto al integrar) añade a las opciones del motor:

```js
const F2 = require('<lab/motor>/full2.js')                              // la versión final de motor2/full2.js, copiada junto al motor
let T = F2.cargarTabla('<equipo>/motor2/parametros-full2.json')         // tabla del equipo
T = F2.aplicarVariantes(T, ['…módulos ganadores…'])                     // p. ej. A nueva
T = F2.variantePara(T, { h: 'Ping', ka: 5, P: 0, s: 'TEH1', tauLenta_ms: 1500 })   // base elegida (B1 de la etapa 0)
// densidades calibradas (g_Na, g_Kdr, A…) y sello/unión: rPasivaPara con la EK de la RED (−90) si se quiere la célula sin pipeta
o.full2 = { idx: FULLK, param: T, dtSub: 0.025, theta: 0.5 }             // FULLK = las 8 Full (lLN2F_a, lLN2F_b)
```

- **A.nS / B.nS / E.nS:** para cambiar la R de una neurona sin arrastrar B y E, se dan en nS:
  - `o.adapt.E.nS = lista`, con 0,041 × C de la parte cercana;
  - `o.adapt.B.nS = lista`, con rho_B × 1000 / R_tabla;
  - y se quita la clave `rho`.

  Así lo hace `motor2/pruebas/red_tasas.js` (variante `_nS`).
- **Con el gancho encendido:** las 8 Full ignoran su membrana, su adaptación A–F, el umbral, el soma aparte y el reinicio de la tabla. El resto de la red no cambia.
- **Coste:** medido por el ingeniero, ≈ 1 % de la red (0,39 s de CPU por segundo simulado para las 8 Full).

## 7. Para aplicar: lo hace Alberto, en UNA sola aplicación con el full2.js ganador (PLAN §14.11)

El técnico no puede escribir en `lab/motor/`: el sistema de permisos lo denegó el 23/11 y no se ha forzado. El motor real sigue en f9c40173.

**Órdenes exactas** (en el servidor, desde cualquier carpeta):

```bash
cd ~/jarvis-hud/lab/motor
S=$(date +%Y%m%d-%H%M)
cp -p flybrain-real.js flybrain-real.js.bak-$S          # copia de seguridad con fecha
sha256sum flybrain-real.js.bak-$S                       # debe dar f9c401736c26c60d…
cp ~/jarvis-hud/fly/fusion/ln/equipo/motor/f3/flybrain-real.js flybrain-real.js
sha256sum flybrain-real.js                              # debe dar f22258eaf1bc1284…
# y, cuando esté la Full ganadora (la A nueva), su full2.js al lado del motor:
cp ~/jarvis-hud/fly/fusion/ln/equipo/motor2/full2.js full2.js
sha256sum full2.js                                      # el sha que diga el HITO del montaje final
```

**Después** (lo hace el técnico, en el PC por `banco/turno.sh`):
1. Igualdad: `motor/igualdad.js SOLO=full` y `motor2/pruebas/igualdad_red.js` con el real nuevo. Las huellas de red deben seguir siendo uso ae53c0b30fbe…/40cdb92f3d9c… y full30 98359f5ce778…/2e7e46b6aa1d….
2. Si algo no da igual, se restaura: `cp -p flybrain-real.js.bak-$S flybrain-real.js`.
3. CAMBIOS-MOTOR.md, DIARIO, pizarra y HITO «MOTOR REAL APLICADO f3».
