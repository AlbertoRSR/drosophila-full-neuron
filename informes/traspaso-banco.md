# Traspaso del BANCO DE PRUEBAS — RONDA 3 (22/11/2026, lo más reciente arriba)

**Lee primero esto; lo de debajo («Traspaso 21/11») es la historia.**

## R3.1 Hecho en la ronda 3
- `banco/config_corregido.json` (PLAN §10.2, origen de cada valor en las claves «_»): A 3,97 nS (provisional), B fuera (BNS=0.125 al lado), E 0,5535 nS, rTotal mantener 'tau', Vsello −45,3 (D1 vectorial, §10.10–§10.11), C de uso o absoluta (CVAR=absoluta: V½ −44,5, k 5,6, ka 5,5).
- **R total = r50·50/PASO calculada en el código** (r50 605): 40 → 756,25 · 50 → 605 · 60 → 504,17. Si se pasa R incoherente, ABORTA (comprobado: `banco/registros/d3_sin_disparos_sello_lineal_469af26b.log`, primera línea).
- **Sello:** con rTotal, el banco usa la R del sello que calcula el MOTOR (`b.rTotal(0).Rsello`; PLAN §10.11: el motor resuelve juntos sello y R pasiva con D1 −45,3 y ΔV 21,75). Sin rTotal, la fórmula lineal vieja. Cada registro imprime sello, rTotal y el sha256 de la copia del motor.
- **Dos lecturas de la Fig. 3C lado a lado** (`LECTURA=ambas`, por defecto): `vector` PUNTÚA (escalón 6,0 s; pluma elíptica ±28,7 ms × ±0,36 mV aplicada al modelo; rejilla 1 ms; real en `banco/real_vector.json` hecho por `banco/real_vector.py` desde `figuras/bm3C.json` + `bm3C_traza_vector.npz`; 8 disparos, D10 = 8); `png` (el `.npy`, escalón 5,7 s, columnas de 19,05 ms; PLUMA=1 o PLUMA=elipse) solo informa. Cada lectura simula su propio protocolo (6,0 y 5,7 s): «ambas» cuesta el doble.
- D1 y D3 «EXACTA por construcción» (informan, con ΔV); D4 GASTADA; margen de tiempos máx(±0,02 s; ±1,2 %·t). Ventana «antes» −1,8 a −0,04 s en la vectorial; ventanas de recuento convertidas a la escala nueva (t = 1,045·t_viejo − 0,020). Tabla en `informes/tabla-dianas.md` v3 (pendiente del visto del revisor).
- `banco_seki.js`: SIN_CORR=1 da la tabla sin la corrección de −13 mV (base −50 con corriente fija 13 mV/R; diana −26,2…−18,2); imprime sha. `calibrar_ruido.js` reescrito: calibra con la lectura vectorial y da la png al lado. `diag_ruido.js` usa la lectura vectorial. `comprobar_p30.js` y `pluma_comparar.js` fijados a la lectura png, 5,7 s, R 630 (históricos). `escribir_puntuacion.js` y `repuntuar.js` entienden las dos lecturas.
- Guiones: `banco/d3_sin_disparos.sh` (D3 sin disparos a 40/50/60, B 0,125, C absoluta + prueba de aborto) y `banco/cadena_cal.sh <uso|absoluta> <40|50|60> <ruido|seki|seki_sincorr>`.
- Resultado con el sello LINEAL (sha 469af26b, obsoleto): ΔV exacto pero nivel ≈ −0,45 mV (50 pA: D1 −45,46 / D3 −23,87). Motivó el sello no lineal del §10.10–§10.11.
- Dato: con la lectura vectorial D5 real = −0,69 mV (n 6; −0,54 con el .npy) → diana de A (§10.11).

## R3.2 Hecho después (22/11, 00:33–00:45; motor d4cad0f5, OK MONTAJE y OK CONFIG del revisor)
- rTotal en la forma nueva del motor: {Vantes −45,3, dV 21,75, Ipaso}; el sello y la R pasiva los resuelve el motor. D3 sin disparos: D1 −45,30 y ΔV 21,75 exactos a 40/50/60 pA y con C absoluta. B 0,125 da ΔV 21,88 (estado estacionario frente a una B lenta): en espera (PLAN §10.23).
- Seki usa la MISMA célula que la 3C: R pasiva de b.rTotal de la 3C, sin sello, EK de los canales −84,9.
- Reglas escritas antes de medir: `banco/examen/reglas/20261122-003353-banco-calibraciones.md` (aprobadas con 3 precisiones).
- Ruido (D6, sin disparos, lectura vectorial): τI 40 ms; amplitud 4,43/5,54/6,69 pA a 40/50/60 pA; la C absoluta sale idéntica a la de uso.
- Seki SIG 0: margen principal del umbral base −43 … −41 en las 6 cadenas. Sin la corrección de −13: −38/−37 … −33/−31.
- A con D5 (`banco/cal_A.sh`, `banco/leer_A.js`, `banco/registros/cal_A_resumen_50pA.txt`): D5 NO acota A entre 1 y 8 nS. A queda ⚪ en 3,97 y cada conclusión se comprueba con A 1 y 8 (PLAN §10.25).
- Línea base (`banco/linea_base.sh`, `banco/resumen_base.js`; 28 corridas): 5–9 de 16 ✔. El modelo dispara al instante y demasiado en todo el margen. Detalle en `informes/puntuacion.md` L1–L4.
- El PC de Alberto estaba conectado: los trabajos se lanzan en paralelo con nohup y cada uno escribe su registro en `banco/registros/`.

## R6. Ronda 7: H13, NaP en el segmento (22/11, 06:45–07:36; motor 1dbde731)
- banco_full.js: diana nueva DD_deriva (deriva de la meseta con disparos, COMP, margen 0,15; real −0,046) y variable HUELLA. pob.js usa resultados/pob_corrientes_<ETIQUETA>.json si existe; pob_curvas.js MODO=corrientes con ETIQUETA escribe ese archivo.
- Cadena: banco/h13_combos.txt → `banco/h13_correr.sh corr|pob|d7|base|rep <lista>` (máx. 20) → node banco/pob_eval.js → node banco/h13_plan.js d7|base → node banco/h13_eval.js (banco/registros/h13/veredicto.md, resultados/h13_eval.json).
- Resultado: 1 de 12 (g 0,225 DUM 2,33 s, tras la repetición); central 0 de 4.

## R5. Ronda 6: H12 (22/11, 03:41–06:20; motor f830af8f)
- Firma subumbral: 0 compatibles de 60 (`banco/registros/h12/firma_resumen.txt`).
- Población (A, v6d) de 56 combinaciones × 10 A (+ A 0,1 para la bomba de 5 mV): `banco/h12.sh pob`, relanzado con `banco/h12_relanzar.sh` (máx. 20 turno.sh a la vez: lanzar 560 de golpe tumbó la sesión). Umbral de Seki por combinación sacado de las tablas de la población (idénticas a banco_seki.js).
- Cadena: `node banco/pob_eval.js` → `node banco/h12_plan.js d7|base` → `banco/h12_correr.sh d7|base|info|rep` → `node banco/h12_eval.js` (veredicto en `banco/registros/h12/veredicto.md`, `banco/resultados/h12_eval.json`).
- Resultado: cumple 1 de 56 (H12a_V11_D_g0.03); H12b 0 de 48 (ninguna pasa D7); central 0 de 16. Referencia sin H12 con el mismo criterio: `banco/registros/h12/referencia_sin_H12.md` (3 de 4 cumplen → poca potencia).
- Si el PC deja un trabajo «en curso» colgado: mover su .json de remoto/en_curso a remoto/hechos/<id>.abandonado y relanzarlo.

## R4. Ronda 4 (22/11, 00:45–01:45; motor b3836a72)
- **Reglas** escritas antes en `banco/examen/reglas/` (las mías: `20261122-004810-…` y su corrección `-005046-…`; H8: `-005344`, `-005456` v2, `-011211` v3, v3b CONGELADA).
- **Seki con −13,8** (config `corrSeki`; partida −63,8 con corriente fija): margen −44…−41 (C de uso) y −44…−42 (C absoluta a 50 pA). `banco/registros/cal_seki138_*.log`.
- **D3 de B 0,125**: exacto con b3836a72. `banco/registros/d3_B0125_b3836a72.log`.
- **Diagnósticos** (no puntúan): `banco/diag_umbral.js` (solo trayectoria de θ = base + F + C; sin «cuánto falta») y `banco/diag_seki_patron.js`. Informe: `informes/banco-ronda4-diagnosticos.md`.
- **H8** (`banco/h8.sh seki|d7`, `banco/leer_h8.js`; registros en `banco/registros/h8/`): 21 combinaciones de curva, 276 corridas, solo D7 → 12 admisibles (lenta de DUM, umbral más alto de su margen), solo con la entrada rápida supuesta; puntuadas con la tabla entera (33 corridas, `H8base_*`): 7–11 de 15 ✔. Detalle en `informes/puntuacion.md` §H8. D7 queda gastada.
- Banco nuevo: FVI/FKI (curva de F), SOLO=<dianas> (las calibraciones imprimen y guardan solo su diana), sha vigente b3836a72 en los avisos, Seki con la misma célula de la 3C y CORR.
- **PC de Alberto:** se cae a ratos y entonces el trabajo cae a la cola serie del servidor. Para reenviarlo, matar SOLO los PID cuya orden lleve ETIQUETA=H8… (una vez maté por error la prueba del técnico: incidente en el DIARIO).

## R4.1 Pendiente
- Lo que decida el director tras H8.

---

# Traspaso del BANCO DE PRUEBAS (21/11/2026)

*Autor: banco. Para quien retome el rol en la sesión permanente del Equipo Full. Todo en `~/jarvis-hud/fly/fusion/ln/equipo/`.*

**Siglas:** Full = lLN2F_b (neurona 7178, interneurona local de GABA) · COMP = diana de comprobación · CAL = calibración · OU = ruido «con memoria» (Ornstein-Uhlenbeck) · sd = desviación típica.

## 1. Hecho

- **Banco común** `banco/banco_full.js`: la Full aislada con la COPIA del motor del equipo, siguiendo el protocolo de la Fig. 3C. Partes del protocolo:
  - fuga del sello;
  - escalón de 5,7 s;
  - 2 s después de quitar la corriente;
  - reposo sin fuga (para D17).
  - **Configuración y piezas nuevas:** variables de entorno, o CONFIG / ADAPT_JSON / OPCIONES_JSON / PIEZA.
  - **Comprobado:** repite EXACTAMENTE las pruebas 30 y 31 (`banco/comprobar_p30.log`).
- **Valores por defecto actuales:**
  - **R 605 MΩ con 50 pA (decisión del director, PLAN §8)**; barridos 40 pA / 756 MΩ · 50 / 605 · 60 / 504;
  - fuga del sello hacia **−45,0**;
  - umbral −40;
  - A × 0,5 y B × 0,1 (montaje viejo, «× 1/R»);
  - bajón 4,6;
  - F ka 5,5, p 0,1;
  - ruido 4,9 pA, 80 ms;
  - pluma de 1 px.
  - Si la meseta D3 se desvía más de 0,3 mV de −23,4, la salida imprime «⚠ AVISO D3».
- **Lectura de la figura, igual en la real y en el modelo** (`medir`):
  - columnas de 19,05 ms;
  - pluma de radio 1 px (medida en la figura);
  - mitad del trazo;
  - exclusión de ±60 ms alrededor de cada disparo.
  - La real está en `banco/real_traza.json`: es el `.npy` de la medida 29, **corregido tras 5,63 s**, porque ahí el borde inferior recogía el rótulo «1 sec».
- **Tabla de dianas** `informes/tabla-dianas.md` v2: D1–D17, tipos del PLAN y criterio (el valor real dentro del 5–95 % de 30 semillas; márgenes de ±0,02 s y ±0,5 mV). La firmó el revisor con 6 condiciones, todas aplicadas (§6 de la tabla).
- **Lecturas nuevas de la real:**
  - D1: −45,0;
  - D3: −23,4 (el −24,4 era el borde inferior);
  - D6: sd 1,71 (no 1,87);
  - D5: −0,54 (no −0,3);
  - D11: −17,5;
  - D13: sd 1,21;
  - D15: −42,7 · −45,6 · −45,7;
  - D14: altura ≈ 27–31 mV; la anchura no se puede medir.
- **Puntuación de partida** (`informes/puntuacion.md`, `banco/puntuacion.json`; montaje viejo, R 630, fuga −46):
  - umbral −40: 8 de 18 COMP ✔;
  - umbral −38: 9 de 18, pero el ✔ de D10 no cuenta, porque el −38 se eligió mirando D10.
  - Fallan siempre: primer disparo, pausa entre 1 y 2 s, máximo sin disparo, sd antes del escalón y caída al quitar la corriente.
- **Diagnóstico de la lectura** (`banco/pluma_comparar.log`):
  - la pluma de 1 px reproduce la autocorrelación real antes del escalón;
  - el cociente de sd antes/meseta es 0,86 en el modelo y 0,71 en la real; la autocorrelación a 95 ms en la meseta es 0,45 frente a 0,23.
  - Conclusión: ninguna amplitud de ruido arregla D6 y D13 a la vez.
- **Monitor:** cada corrida escribe `banco/ultima_traza.json` (semilla 1, cada 10 ms) y `escribir_puntuacion.js` actualiza `banco/puntuacion.json`.

## 2. A medias (preparado, SIN correr)

- `banco/calibrar_ruido.js`: calibración del ruido solo con D6 (sd 1,71 y autocorrelación), sin disparos; informa de D13 sin tocarla.
- `banco/banco_seki.js`: protocolo exacto de Seki 2010 para calibrar el umbral base. Detalles:
  - escalones de 3 s cada 11 s, de 8 o 16 pA, desde −63;
  - sin fuga del sello;
  - umbral efectivo = voltaje medio del soma en el primer pulso con disparo;
  - caso principal `SIG=0`; con ruido como caso secundario.
- `banco/diag_ruido.js`: diagnóstico H7 sin disparos. Da el cociente de sd antes/meseta, la autocorrelación a 95 ms y la conductancia total a ≈ −45 y ≈ −23 mV.
- Pendiente: la columna «lectura del lector» en `informes/puntuacion.md`, cuando el lector de figuras confirme o corrija las lecturas.
- Pendiente: comprobar que D3 sale −23,4 con R 605 y la fuga calculada. Con el montaje viejo, sin disparos, salía −25,0 (R 630, fuga −46), 1,6 mV por debajo.

## 3. Siguiente (PLAN §5, §6, §8 y §9; solo tras «MONTAJE OK» del técnico en DIARIO.md y el OK escrito del revisor)

1. **Ruido:** `calibrar_ruido.js` con el montaje corregido, a 40/756, 50/605 y 60/504.
2. **Diagnóstico H7:** `diag_ruido.js` con el montaje viejo (`VFUGA=-46 R=630`), con el corregido (B = 0 y B 0,12 nS; E 0,55) y con el ruido en el soma, en la parte cercana y en el resto (opción del técnico).
3. **Umbral:** `banco_seki.js`. Sacar la tabla «umbral base → umbral efectivo» y el intervalo que da −39 a −31 (secundario: −43 a −27). El −40 siempre al lado.
4. **A:** calibrarla con D5 = −0,54 y darla como margen. Después repetir el paso 3 (dos vueltas como mucho).
5. **Línea base corregida**, 30 semillas, con la tabla entera:
   - todos los umbrales del margen, nunca uno elegido;
   - C actual y C absoluta;
   - B 0 y B 0,12 nS;
   - 40, 50 y 60 pA.
   - Un fallo marginal único se repite con 30 semillas más.
6. **X2 y X5 (examen, en `banco/examen/`) no se corren** hasta que el director declare un candidato cerrado.

## 4. Comandos

```
cd ~/jarvis-hud/fly/fusion/ln/equipo
./banco/turno.sh banco/banco_full.js UMBRAL=-40 SEMILLAS=30 ETIQUETA=caso [PASO=40 R=756] [AX= BX= CC= SIG= TAUI= VFUGA= PLUMA= QUITAR=A,E] [OPCIONES_JSON='{…}'] [PIEZA=ruta.js]
./banco/turno.sh banco/banco_seki.js UMBRALES=-50:-34:1 DIS=8,16 SIG=0 ETIQUETA=caso
./banco/turno.sh banco/calibrar_ruido.js [TAUS=20,40,60,80,100,120,150] [PASO= R=]
./banco/turno.sh banco/diag_ruido.js ETIQUETA=caso [montaje]
./banco/turno.sh banco/comprobar_p30.js          # comprueba que el banco sigue repitiendo la prueba 30 (R 630, fuga −46)
node banco/escribir_puntuacion.js banco/resultados/A.json [B.json]   # tabla markdown + puntuacion.json (ligero)
node banco/repuntuar.js banco/resultados/A.json                       # repuntuar con la real actual sin simular
```

**turno.sh (NOVEDAD).**
- Si la app de Jarvis del PC de Alberto está conectada, la simulación corre allí: es mucho más rápido y se pueden lanzar varias `turno.sh` en paralelo.
- Los archivos que el script escribe en `equipo/banco/` vuelven solos al servidor.
- Si el PC no está, o se cae a mitad, corre en el servidor como antes: una a la vez, con tope de memoria. En el servidor, una corrida de 30 semillas tarda ≈ 12 min con la CPU compartida.
- `REMOTO=0` fuerza el servidor.
- Nunca `node` directo con cosas pesadas, ni `pkill -f`.

## 5. Archivos

- `banco/`:
  - bancos: `banco_full.js`, `banco_seki.js`, `calibrar_ruido.js`, `diag_ruido.js`;
  - comprobación y diagnóstico: `comprobar_p30.js` y `.log`, `pluma_comparar.js` y `.log`;
  - herramientas ligeras: `escribir_puntuacion.js`, `repuntuar.js`;
  - la real: `real_traza.json`;
  - monitor: `puntuacion.json`, `ultima_traza.json` (aparece en la primera corrida);
  - resultados: `base_umbral-40.log`, `base_umbral-38.log`, `resultados/*.json`;
  - copias `.bak-*`.
- `informes/`: `tabla-dianas.md` (v2, firmada), `puntuacion.md`, este traspaso.
- Pizarra: `pizarra/n-20261121-2311-banco.json` (puntuación de partida).
