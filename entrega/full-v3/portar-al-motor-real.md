# Cómo llevar la Full v3 al motor real

*Técnico, 29/11 y 03/12/2026 (MISION §2.3.8). Candidato final: **`f2r_0_g45`** (g_Na 45, V½ −44,5, membrana A, sin KCNQ; M3-16); alternativa `f2k_g45_k16`. **No se ha portado nada:** el motor real (`~/jarvis-hud/lab/motor/flybrain-real.js`) y la red real (`al_noche/`) no se han tocado. Portar lo aprueba Alberto.*

**Siglas.** Full: la neurona lLN2F_b del lóbulo antenal que modela el equipo. Motor real: el simulador de la red que usa la app de Jarvis. Copia: la versión del motor con la que trabaja el equipo (`equipo/motor2/flybrain-real.js`). Gancho: el punto del motor donde se le dice «estas neuronas no las calcules tú; las calcula este otro módulo».

## 1. En una frase

Al motor real solo le falta **el gancho `full2`**: unas 45 líneas que la copia del equipo ya tiene y que permiten que las 4 lLN2F_b se calculen con el módulo de la Full (árbol real, canales, membrana por zonas, KCNQ) en lugar de con la neurona sencilla del motor. Todo lo demás de la Full va en archivos aparte, que se copian junto al motor sin cambiarlo.

## 2. Qué hay que añadir al motor real

**Las 45 líneas del gancho**, tal como están en `equipo/motor2/flybrain-real.js` (la diferencia con su base, `equipo/motor/flybrain-real.js`, es solo esto):

| Dónde (líneas de la copia) | Qué hace |
|---|---|
| opción `full2` en `createBrainReal` (l. 290) | `full2 = { idx, param, dtSub, theta, modulo }`; sin ella, nada cambia |
| bloque «GANCHO DE LA FULL DEDICADA» (l. 901–924) | crea la población de Full con `modulo.crearPoblacion` y marca sus neuronas |
| `pasoF2` y su llamada en el bucle (l. 916, 962–963) | en cada paso le pasa a cada Full lo que el motor ya calcula (excitación A1/A3/A80, A25, inhibición GABA-A/B y glutamato, uniones eléctricas, corriente) y recoge sus disparos |
| `setCurrentEn`, `full2(i)`, `membrana(i)` (l. 1007, 1027, 1050) | inyectar corriente en la Full y leer su estado (solo diagnóstico) |

**Los archivos que van junto al motor** (los mismos que `entrega/full-v3/nucleo/`, copiados por `copiar_nucleo.sh` con su huella en `nucleo/ORIGEN.sha256`):

- `nucleo_v6/v6.js` y `full.js`: construyen la célula desde `parametros.json`;
- `motor3/full3.js`, `parametros-full3.json`, `arbol-7178-v6.json`, `sinapsis-tipo-7178-v6.json` (y `arbol-7178.json` y `sinapsis-tipo-7178.json`): el árbol real de la 7178 y su integrador;
- `motor2/full2.js` y `parametros-full2.json`: los canales.

En total, unos 250 kB. **La membrana por zonas (F1) y el KCNQ en la zona (F2-iv) no tocan el motor:** son opciones de `full3.js` y `v6.js` que se encienden desde `parametros.json`.

**Cómo se enchufa** (lo hace hoy `nucleo_v6/full.js`, desde `integrar.js`):
```js
o.full2 = { idx: [las 4 lLN2F_b], param: celulaV6(valores, { contexto: 'red' }).P, dtSub: 0.025, theta: 0.5, modulo: full3 }
// y la corriente propia de esas 4 neuronas, a 0
```

## 3. Lo que hay que saber antes (dos diferencias que no son la Full)

1. **La copia base del equipo no es el motor real de hoy.**
   - El equipo partió de `equipo/motor/flybrain-real.js` (sha 1dbde731…, 1 033 líneas). El motor real actual tiene 680 líneas (sha f9c40173…, del 21/11 20:39).
   - La copia lleva opciones que añadió el equipo en la misión 1 y que el real no tiene: `segmento`, `rTotal`, `NaP`, `entradaRed`, conductancias en nS absolutos y el suelo de `cansancioLN` (P2-62).
   - Ninguna la usa la Full v3 en la red. Con la red de la entrega solo se encendería el suelo de `cansancioLN` si se pasa `CANS_LN_SUELO`, y la entrega no lo pasa.
   - Pero **no está demostrado** que, con esas opciones apagadas, la copia dé exactamente lo mismo que el real: es la prueba P1 de §5.
2. **Los datos de la red.** La copia de la red (`motor2/datos_red/` y los `.gz` de `lab/motor/`) se construye como `motor2/pruebas/red_tasas.js` (variante «uso»). La red real (`al_noche/`) puede llevar otras opciones (`al_noche/opciones_al.js`). Portar la Full no cambia eso, pero los números de la entrega se midieron en la copia.

## 4. Cuánto más lento va (candidato final)

Medido en servercasa (03/12), red de 3 s, semilla 1, una corrida detrás de otra y sin más carga (`banco/turno.sh` con `REMOTO=0`):

| Red | Segundos (2 corridas) | Memoria (proceso) |
|---|---|---|
| red actual (las 4 lLN2F_b, neurona del motor) | 11,5 y 11,7 | 260 / 242 MB |
| con la Full final (`f2r_0_g45`) | 21,6 y 22,0 | 212 / 209 MB |

**× 1,9 en tiempo y la misma memoria.** En el PC de Alberto, con 10–14 trabajos a la vez, la red del final tardó 63 s de mediana (20 corridas de la Fase 3): el × depende de la carga, no de la Full. La estimación anterior (× 3,4–4,3) era de la v2 y con el PC cargado.

## 5. Pruebas que habría que pasar (todas por la cola; ninguna corrida todavía)

| # | Prueba | Cómo | Cumple si |
|---|---|---|---|
| P0 | **Gancho apagado = motor real sin tocar** | red «uso», 3 semillas, en una COPIA del motor real con las 45 líneas y `full2` sin pasar, frente al motor real tal cual | disparos e histogramas idénticos bit a bit (como I0 de la copia: `motor2/igualdad_red.log`) |
| P1 | **Copia del equipo = motor real** (las dos sin Full de árbol) | la misma red y semillas con `motor2/flybrain-real.js` y con el real | idénticos bit a bit; si no, lista de las diferencias y de qué opción vienen |
| P2 | **La Full en el motor real = la Full en la copia** | `integrar.js` con `MOTOR` = copia del real + gancho, `CANDIDATO=entrega/full-v3`, semillas 1–3, frente a lo mismo con la copia | si P1 dio igual, bit a bit; si no, A1, A2-r, A2-m y A2-g por célula con la regla z y emparejados |
| P3 | **Célula suelta**: `entrega/full-v3/pruebas/igualdad_copia.js` desde la carpeta copiada fuera del equipo | modo «suelta» | IGUAL bit a bit con `huellas_esperadas.json` · **HECHA el 03/12: IGUAL** (`pruebas/RESULTADO.md`) |
| P4 | **Coste** | las 3 semillas de P0 y de P2 | tiempo y memoria · **medido en la copia: × 1,9** (§4); falta en el motor real |

## 6. Qué tendría que aprobar Alberto (y qué no se hace sin él)

- Añadir las 45 líneas del gancho al motor real (con copia de seguridad con fecha) y copiar `nucleo/` junto a él.
- Cambiar en la red real qué modelo usan las 4 lLN2F_b.
- Hasta entonces, todo se queda en las copias del equipo.

## 7. Lo que falta (y no se hace sin Alberto)

- P0, P1, P2 y P4 en el motor real: necesitan una copia del motor real con el gancho, y eso ya es empezar a portar.
- **Ojo al portar, aunque no es de la Full:** la misma corrida no da exactamente lo mismo en el PC de Alberto (Electron en Windows) y en servercasa (Node 22 en Linux) cuando hay ruido de Box-Muller (log y cos difieren en la última cifra): la red sale igual bit a bit, B-fiel no (`pruebas/RESULTADO.md`). Es decir: **B-fiel y A3-n no son reproducibles bit a bit en otra máquina; la red sí.** Una comparación bit a bit tiene que hacerse siempre en la misma máquina (y la prueba P2, en la máquina donde corra el motor real).
