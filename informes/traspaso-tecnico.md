# Traspaso del técnico

*21/11/2026 (ronda 3 añadida el 22/11), para la siguiente versión del técnico en la sesión permanente del Equipo Full. Léelo junto con `MISION.md`, `informes/PLAN.md` (§4 a §8) y `motor/CAMBIOS-MOTOR.md`.*

**Siglas:**
- **Full** = lLN2F_b, neurona 7178.
- **Las piezas de adaptación:**
  - A: potasio activado por calcio;
  - B: potasio KCNQ;
  - C: inactivación lenta del sodio;
  - D: bomba;
  - E: potasio Shaker;
  - F: inactivación rápida del sodio.
- **OU** = ruido con memoria.

## 1. Hecho

**Ronda 1**
- **`informes/mapa-motor.md`:** mapa del motor para la Full aislada.
  - Clave: zona de disparo y soma son DOS COPIAS de la neurona de dos partes, con las mismas corrientes y el mismo ruido y sin cable entre ellas. Solo se tocan en el disparo: el bajón (zona = soma − 4,6) y la huella (soma − 1,5 mV).
- **`motor/igualdad.js`:** comprueba que la copia del motor da lo mismo que el motor real, bit a bit. Cubre:
  - el banco de la prueba 30 (8 casos) y el de la prueba 31 (11 casos);
  - 8 pruebas directas;
  - 2 trozos de red de 500 ms (3393 neuronas), cada motor en su proceso hijo. Tarda ≈ 4–5 min; ≈ 240 MB por hijo.
  - Prueba de sensibilidad: con un motor tocado a propósito (vDisparo 20,001) detecta 12 de 15 diferencias (`MOTOR_COPIA=…`).
- **Pizarra:** nota «idea», `pizarra/n-20261121-*-tecnico-segmento.json`.

**Ronda 2: montaje corregido y piezas nuevas en `motor/flybrain-real.js`**

Todo está APAGADO por defecto. Copias de seguridad: `.bak-20261121-2301`, `-2307` y `-2318`.

| Pieza | Dónde (busca en el código) | Estado |
|---|---|---|
| A, B y E en nS (`A.nS`, `B.nS`, `E.nS`) | `const rhoA`, `const rhoB`, `const rhoE` | hecho |
| `E.capacidad` | `adapt.E.capacidad retirada` | retirada: da error, por orden del revisor |
| C con curva absoluta (`C.curva 'absoluta'`, `C.vHalf` −44,5, `C.k` 5,6; `C.ka` ya existía) | `const absC`, `const vHalfC` | hecho |
| Fuga pasiva para una R total (`rTotal: { R, Ipaso, Vsello (−45 por defecto), Esello, mantener 'tau' o 'union' }`; función `rPasivaPara`) | `function rPasivaPara`, `opción rTotal` | hecho; la cuenta está en `informes/fuga-calculada.md` |
| Segmento de disparo (`segmento: { C, g, tau, referencia, dibujar }`) | `opción \`segmento\``, `function pasoSeg` | hecho |
| Arreglo de la doble inactivación de F y C con `dibujar` | `const enPico` en `pasoSeg` | hecho (23:18) |
| Dónde entra el ruido (`setCurrentEn(i, 'cercana' / 'resto' / 'segmento' / 'soma', pA)`) | `setCurrentEn(` | hecho; ver la limitación en §3 |
| Registro (`grabar(i, cada)` / `grabacion()`; además `vSeg`, `segmento(i)`, `rTotal(i)`) | `function grabarPaso` | hecho |
| Reinicio de 6 mV | comentario `RETIRADO en el Equipo Full` | apuntado: ningún banco del equipo lo usa |

**Informes:**
- `informes/segmento-motor.md`: las piezas, más la respuesta sobre D14 (§2).
- `informes/fuga-calculada.md`: la cuenta, con tablas para 630, 592/740/493 y 605/756/504 MΩ.
- `informes/ruido-conductancia.md`: estudio de H7b, sin programar.

## 2. Comprobaciones (cómo repetirlas)

```
cd ~/jarvis-hud/fly/fusion/ln/equipo
banco/turno.sh motor/prueba_segmento.js > motor/prueba_segmento.log 2>&1      # piezas bien hechas + «encendido = texto»
{ echo "IGUALDAD · $(date '+%F %H:%M:%S')"; sha256sum motor/flybrain-real.js ~/jarvis-hud/lab/motor/flybrain-real.js; banco/turno.sh motor/igualdad.js; } > motor/igualdad.log 2>&1
```

- `motor/igualdad.log` debe acabar en **IGUALDAD_OK**.
- `motor/prueba_segmento.log` debe acabar en **PRUEBA_SEGMENTO_OK**.

**Estado en el momento del traspaso (23:37): TODO COMPROBADO con la copia actual.**
- sha256 de la copia: `469af26b1faf57d9d9b1ebf66a5b9463d031eba1588587a7bd84f761d9a1593d`.
- `motor/igualdad.log`: **IGUALDAD_OK** (23:19–23:37). Comprende:
  - la Full aislada: 8 casos de la prueba 30, 11 de la prueba 31 y 8 pruebas directas;
  - la red, con «uso» y «full30».
- `motor/prueba_segmento.log`: **PRUEBA_SEGMENTO_OK**, 45 ✓. Incluye:
  - A.nS 3,968 con los mismos instantes de disparo que rho 2,5;
  - A.nS 3,97 con disparos desplazados como mucho 0,95 ms;
  - C absoluta con los parámetros de la relativa, idéntica bit a bit;
  - `dibujar` arreglado, y con `dibujar: false` igual que antes del arreglo;
  - rTotal: 630, 592, 740, 493, 605, 756 y 504 medidos en el motor con un error < 0,02 MΩ.
- «MONTAJE OK» escrito en `DIARIO.md` a las 23:38.
- **Dato para decidir `mantener`:** con 'union', τ se mueve mucho (756 a 40 pA → τ 145,5 ms; 504 a 60 pA → τ 32,6 ms). Con 'tau', lo que se mueve es la unión (1,19–2,13 nS).

## 3. Ronda 3 (22/11, PLAN §10.6.4, §10.10, §10.11, §10.14)

**Dónde:** `motor/ronda3/flybrain-real.js`, una copia aparte, para no cambiar el motor mientras el banco lo usa. `motor/ronda3/flybrain-real.js.antes-ronda3` es la 469af26b. **SUBIDA a `motor/flybrain-real.js` el 22/11 a las 00:33** (permiso del director, §10.10; banco avisado). sha256 `d4cad0f5ea04cd1515b79bf57721ed2523d41d5188d8f761c6c8c4b540cdae04`. Los registros se han copiado a `motor/`. Falta el visto del revisor para este sha.

**Qué se ha hecho:**
- **`rTotal` + segmento:** la fuga del segmento cuenta en la R pasiva. Con la geometría H1 (2,44 pF y 19,6 nS), sin el arreglo la R salía ≈ 2 % baja.
- **`rTotal.mantener` = 'tau' por defecto.**
- **Sello no lineal, forma nueva** `rTotal { Vantes, dV, Ipaso, mantener }`:
  - Rs y Rp se resuelven juntos con B y E y el `adapt.EK` del banco;
  - `b.rTotal(i).Rsello` es la fuga que pone el banco: el motor es el único sitio que la calcula;
  - con E 0,5535, B fuera, EK −90 y 50 pA: sello 1506,5 MΩ, R pasiva 601,0, R de cuerda 611,6 MΩ, V antes −45,300 y R efectiva 435,000.
- **`setCurrentEn` 'cercana' / 'resto' sin segmento**, en las dos copias (zona y soma aparte).
- **Informes:**
  - `informes/h1-geometria.md`: C 2,44 pF y g 19,6 nS, con margen 31,3/12,2 nS y 1,76 pF; predicción: la zona va pegada al soma en lo lento (0,998), y la topología del motor pierde ≈ 8 %.
  - `informes/h7b-fuga-k.md`: diseño, sin programar.

**Comprobaciones:**
- `motor/ronda3/prueba_segmento.log`: **PRUEBA_SEGMENTO_OK**, 76 ✓.
- `motor/ronda3/igualdad.log`: **IGUALDAD_OK**, 29 ✓, red incluida. Para comprobar una copia aparte: `banco/turno.sh motor/igualdad.js MOTOR_COPIA=<ruta absoluta>`, con `REMOTO=0` delante si la carpeta no está en el PC.

**OJO con el servidor:** está muy cargado. Las pruebas van con nice 19 y hacen cola en el cerrojo detrás del banco y de otros trabajos, así que tardan. No dejes nunca una prueba tuya ocupando el cerrojo si el banco espera.

## 3b. Ronda 3b (22/11, §10.23 y topología en serie) — SUBIDA el 22/11 a las 00:50 (OK del revisor a las 00:47)

**Dónde:** `motor/ronda3b/flybrain-real.js`, sha256 `b3836a72…0077a8`. Parte de la d4cad0f5, cuya copia está en `motor/ronda3b/flybrain-real.js.d4cad0f5`. Solo se sube con orden del director, avisando antes al banco.

**Qué cambia:**
- **`rTotal.medida`:** `'protocolo'` por defecto (sello y R pasiva con la misma medida que las dianas D1 y D3, simulando el protocolo del banco, `medirProtocoloRT`) o `'estacionario'` (= d4cad0f5, bit a bit).
- **`segmento.enSerie: true`:** cercana — segmento — resto.

**Comprobaciones:**
- `motor/ronda3b/prueba_segmento.log`: **PRUEBA_SEGMENTO_OK**, 95 ✓.
- `motor/ronda3b/igualdad.log`: **IGUALDAD_OK**, 29 ✓.

**Cifras clave:**
- Con B 0,125 a 50 pA: ΔV 21,7500, R pasiva 630,11 y sello 1541,02. El estacionario daba 21,878.
- Caso principal: R pasiva 600,32 frente a 600,31; el ΔV se mueve 0,0005 mV.
- En serie, H1 central a 50 pA: unión resto–segmento 1,869 nS.

**Para subirla:**
1. Copia con fecha de `motor/flybrain-real.js`.
2. `cp` de la 3b.
3. Comprobar el sha.
4. Copiar los registros a `motor/`.
5. Línea en CAMBIOS-MOTOR.md, DIARIO y avisos.

## 3c. Ronda 4 (22/11, PLAN §11.4)

- **`motor/ronda4/flybrain-real.js`** (sha `f02575ee…8996`), SIN SUBIR. **Orden del director:** no se sube mientras corre la malla H8 del banco. Se sube cuando acabe H8, con el OK del revisor y avisando antes al banco. Añade `b.umbralEfectivo(i)`, que solo lee. PRUEBA_SEGMENTO_OK (98 ✓) e IGUALDAD_OK.
- **`informes/f-c-partida.md`:** F y C están normalizadas a −63 y se equilibran a −45,3 durante el sello. Con las curvas actuales, la subida es de +4,0 a +5,0 mV; el umbral al empezar queda en −38,6 … −35,5. Guion: `motor/fc_partida.js`.
- **Cuidado con el cerrojo:** el banco limpia su cola matando PID. Lanza siempre con `ETIQUETA=tecnico-…` para que se vea de quién es.
- **La línea «fin» de igualdad.log lleva el sha** (petición del revisor):

  ```
  echo "fin $(date) · sha256 de la copia al terminar: $(sha256sum $C)"
  ```

## 3d. Ronda 5: H10 (22/11, PLAN §12.9)

- **`motor/ronda5/flybrain-real.js`** (sha `2a173a72…e2e6`, sobre la f02575ee): **SUBIDA el 22/11 a las 02:06** (OK del revisor, revisión 19), con la ronda 4 incluida. Ayuda para el banco: `motor/h10_grupos.js` (valores del §12.11). Opción `entradaRed`: entrada espontánea de la red por el árbol como conductancias.
- **Datos:** `descargas/h10/entradas_7178.csv`, una fila por neurona de entrada, con la agrupación del investigador.
- **Uso y decisiones pendientes:** `informes/h10-motor.md`. Falta decidir `media` 'dentro'/'añadida' y si la caída de la ACh es 2,38 o 3,43 ms.
- **Comprobaciones:** PRUEBA_SEGMENTO_OK (113 ✓) e IGUALDAD_OK.
- **Para subirla:** primero la f02575ee (ronda 4); luego esta, que la incluye. Basta con subir esta: contiene la ronda 4. Antes hace falta el OK del revisor y que no corra ninguna calibración del banco.

## 3e. Ronda 6: H12 (22/11, PLAN §12.31 y §12.37)

- **`motor/ronda6/flybrain-real.js`** (sha `f830af8f…92ca`, sobre la 2a173a72): **SUBIDA el 22/11** tras el OK del revisor. Bomba: pA = mV × 1000 / R pasiva de `b.rTotal` de cada escalón (decidido).
- **Qué añade:**
  - `adapt.sodioPersistente: P` (A = P + (1 − P)·h·s);
  - `C.suelo` retirado;
  - bomba D en pA (`D.pA`, `D.Imax_pA`).
- **Informes:** `informes/f-c-suelo.md` (por qué el producto contaba dos veces la persistente) y `informes/h12-motor.md` (uso y conversión: pA = mV de la Full × 1000 / R pasiva).
- **Comprobaciones:** PRUEBA_SEGMENTO_OK (130 ✓) e IGUALDAD_OK.

## 3f. Ronda 7: H13 (22/11, PLAN §12.45)

- **`motor/ronda7/flybrain-real.js`** (sha `1dbde731…77a5`, sobre la f830af8f; la m∞ de la NaP se toma a mitad del paso): **SUBIDA el 22/11** tras el OK del revisor. Añade la opción `NaP` (corriente persistente de sodio en el segmento en serie, con la s de C) y la mete dentro de `rTotal`.
- **Diseño:** `informes/h13-diseno.md`.
- **Prueba previa de la regla v2:** `motor/ronda7/h13_previa_v2.js` y su `.log`. Resultado: H13 no cae.
- **Comprobaciones:** PRUEBA_SEGMENTO_OK (142 ✓) e IGUALDAD_OK.
- **Ojo:**
  - la m∞ se toma a mitad del paso (predictor): con dt 0,05 frente a 0,01, 0,0013 mV. La prueba previa v2 se corrió con la versión anterior (36a5f029; diferencia de unos 0,05 mV, despreciable para pendientes);
  - el ajuste por protocolo con la NaP tarda 2–4 iteraciones.

## 3g. Contactos (22/11, director)

- Los avisos al banco van a **a75da0da576640675**, la instancia actual.
- La antigua (a65b2cf…) no se usa ni se contesta: un mensaje la reanuda.

## 4. A medias / limitaciones conocidas

- **Topología:** decidida EN SERIE (director, 22/11). Está hecha en la ronda 3b, sin subir.
- **Con segmento + soma aparte**, el soma aparte es una copia sin segmento: no mide la R pedida ni recibe 'cercana' / 'resto'. Con segmento hay que quitar la huella.
- **D14 (altura del disparo en el soma):** sigue igual (`dibujar` es un escalón; solo sirve para lo cualitativo).
- **H7b:** DESCARTADA (PLAN §10.16); su diseño queda en `h7b-fuga-k.md`.
- **H7c (ruido sináptico como conductancias en el resto):** diseño en `informes/h7c-diseno.md`. Se programa solo con orden del director, después de la línea base y de H1.
- **Revisor:** OK REVISOR MONTAJE (ronda 3) para el sha d4cad0f5.

## 5. Órdenes cumplidas

PLAN §10.6.4 (puntos 1–4), §10.10, §10.11 y §10.14 (EK en el sello, prueba 7 con EK −97,9).
