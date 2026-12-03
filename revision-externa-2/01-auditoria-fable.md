# Segunda auditoría externa del Equipo Full · misión 2 · 28/11/2026

*Auditor externo (Claude Fable). Solo lectura: no he tocado nada del equipo ni he lanzado simulaciones. He leído la misión, las 89 decisiones (`informes/PLAN-2.md`), los informes, el código de puntuación y los archivos de resultados, y he rehecho por mi cuenta los recuentos principales a partir de los archivos en bruto. Rutas relativas a `~/jarvis-hud/fly/fusion/ln/equipo/`.*

**Siglas que uso**
- **Full**: la neurona lLN2F_b (hay 4 en la red; la 7178 es una de ellas).
- **3C**: Fig. 3C de Barth-Maron 2023, el único registro real de una Full con un escalón de corriente (8 disparos).
- **Salman**: registros en bruto de 7 Full de otro laboratorio (Salman 2026).
- **Red / copia**: la red del lóbulo antenal; el equipo trabaja siempre en una copia.
- **A1–A4**: exigencias en la red (A1 callada en reposo; A2 pico de 82–100 disparos/s con olor; A3 respuesta que se mantiene; A4 el resto de la red no empeora).
- **B (R1–R6)**: los 6 rasgos de la 3C. **C**: parecerse a las 7 Full de Salman. **D**: distancia a la 3C (desempate).
- **Semilla**: una repetición de la misma simulación con otro azar.
- **V1–V9**: las vías de trabajo de la misión. **I_ΔV**: corriente calculada para que el modelo dé el mismo salto de voltaje que la 3C (≈ 117 pA).
- **LN**: neuronas locales. **PN**: neuronas de proyección. **ORN**: receptores de olor. **il3LN6**: una LN grande de GABA (inhibidora).
- ⚪: supuesto sin dato.

---

## 1. Resumen en 10 líneas, sin tecnicismos

1. **El equipo ha mejorado mucho.** Ha seguido el plan nuevo, ha dicho la verdad sobre lo que no sale y las cifras de la entrega coinciden con sus archivos: las he recalculado y salen iguales.
2. **La neurona entregada no está terminada, y la entrega lo dice.** Lo único sólido es que se calla en reposo dentro de la red (antes disparaba 42 veces por segundo).
3. **El «pico con olor cumple» es un espejismo de la media.** De las 4 Full, una casi nunca responde (calla en 18 de 20 repeticiones) y las otras tres se pasan (unos 150 disparos/s). La media cae en la banda por casualidad de la mezcla.
4. **El «5 de 6» en la figura 3C vale menos de lo que parece.** Solo sale con una corriente calculada a medida, con el escalón de 3 s y comparando subidas de voltaje en vez de voltajes reales. La neurona real dispara desde −24 mV; el modelo, desde −43.
5. **Esa prueba, la de repetir la 3C con los voltajes reales, no se ha hecho.** Cuesta 3–6 simulaciones y puede tumbar la pieza central del modelo, o deshacer el «choque» entre la 3C y la red que motivó media tanda 2.
6. **La red sigue sin arreglar.** Se diagnosticó bien (unas neuronas inhibidoras van a 105 disparos/s cuando deberían ir muy por debajo), pero el arreglo se probó con un solo valor, en 6 minutos, y se cerró con 8 de 10 simulaciones sin gastar.
7. **La tanda 3 se hizo en media hora.** No se repitieron las pruebas sobre el candidato final como pedía la misión: faltan la prueba de 6 s, la batería completa de la red y las semillas de las alternativas.
8. **La burocracia ha bajado en revisiones (7 frente a 62) y ya no hay adendas**, pero sigue alta: 89 decisiones, 393 cambios registrados y 108 notas de pizarra en unas 11 horas de trabajo.
9. **Se puede aceptar como entrega provisional**, es decir, como «estado del trabajo». No la pondría todavía en la red real.
10. **Sí merece la pena otra tanda, corta y con tres objetivos concretos**: la 3C con voltajes reales, el arreglo de la red y la célula que no responde.

---

## 2. Qué ha mejorado respecto a la misión 1 y a la primera revisión

### 2.1 Los cuatro experimentos que pedí entonces

| Lo que pedí | ¿Aplicado? | Qué se hizo |
|---|---|---|
| Probar la zona de disparo detrás del «cuello» (V2) | **Aplicado, con otro método** | Se descartó con cuentas de circuito, no en el modelo sencillo. El motivo es sólido: con la resistencia nueva (200 MΩ en vez de 630) un cuello alto no cabe. Las bandas de zona se corrieron después (`banco/registros/m2/v6.md`, «Bandas»). Mi hipótesis queda bien refutada. |
| Correr los candidatos con más potasio (V1) | **Aplicado** | 22 simulaciones. El 60/150 dio 6 disparos, pero el disparo llega al soma con 0,1 mV (`banco/registros/m2/v1.md`). |
| Rehacer el filtro «pasivo imposible» con tolerancia realista | **A medias** | Las tolerancias se cambiaron en el código, pero los cimientos antiguos se retiraron y la pregunta dejó de importar. |
| Duración del escalón, 3 s frente a 6 s (V4) | **A medias** | La puntuación admite las dos. El candidato final solo tiene la de 3 s: la de 6 s se perdió en el PC. |

### 2.2 Las reglas y el método

| Recomendación | ¿Aplicada? | Comentario |
|---|---|---|
| Tolerancia igual al error del dato | **Sí** | `informes/matematicas-tolerancias.md`. |
| Una duda del experimento no se convierte en tres exigencias | **Sí** | Las corrientes de 40, 50 y 60 pA se puntúan por separado. |
| Puntuación por rasgos, sin suelos ni castigos inventados | **Sí** | `banco/f3/puntuacion_directa.js`, probada con tres modelos de juguete antes de usarla (P2-8). |
| Calibrar con un dato distinto del que se comprueba no es parche | **Sí** | Lista de calibraciones declaradas en `PLAN-2.md`, apartado C. |
| Los desempates no usan diferencias menores que su error | **Sí** | Se calculó el error de D y se declaró empate (P2-84, P2-89). |
| Separar «acierta por construcción» de «acierta como predicción» | **Sí** | Apartado propio en `RESULTADO.md`. Es de lo mejor de la entrega. |
| La red como prueba desde el primer día | **Sí** | Tanda 0 y tanda 1. |
| Abrir los datos de Salman | **Sí** | 7 Full medidas, y además 8 il3LN6. |
| Solo 4 Full con fisiología Full, no 8 | **Sí** | P2-12. |
| Derribar los cimientos heredados | **Sí** | El biólogo vetó cinco y el director los aceptó (P2-26). |
| Revisor de fondo, no de forma | **Sí, con un pero** | Las revisiones son ahora de contenido y han bloqueado cosas reales. El pero: siguen siendo muy rápidas (ver 5.6). |
| Nada de «última ronda pase lo que pase» | **A medias** | No hay cierre forzoso, pero dos familias se cerraron con el presupuesto casi entero (5.3). |
| Menos agentes (propuse 4) | **No** | Siguen los 10 papeles. Era decisión de la misión, no del equipo. |
| Mirar las trazas, un dibujo del modelo sobre la 3C | **No** | No hay ninguna figura nueva en la misión 2. Un dibujo habría enseñado de un vistazo lo del punto 5.2. |
| Arreglar la entrada de la red antes de integrar nada | **A medias** | Bien diagnosticada, no arreglada (5.3). |

---

## 3. Comprobación de la entrega, fila a fila

He recalculado cada cifra con un programa propio, sin usar el del equipo, salvo donde lo indico.

| Fila de `RESULTADO.md` | ¿Coincide con los archivos? | Archivo que lo prueba | Mi lectura |
|---|---|---|---|
| A1 · 0 Hz en reposo (20 semillas) | **Sí**, en los dos candidatos | `banco/resultados/integrar_v6t_R200_na60_k150_o2000_s*.json` (17) más 3 de `integrar_v6_o2000_s{12345,2,3}_20261127-005841-*.json`; `t1red_v9a_K70_red20_s*.json` (20) | **Se sostiene.** Es el avance real. |
| A2 · pico medio 98,6 Hz (finalista) y 84,0 Hz (V9-A) | **Sí**, exactas | los mismos | **La cifra es cierta; el «✓» no se sostiene** (5.1). |
| A2 · por célula: 4 de 80 en rango, 27 callan, 45 pasan de 100 | **Sí** (V9-A: 27, 5, 4 y 44) | los mismos | Cierto. Falta decir que 18 de esas 27 son siempre la misma célula. |
| A3 · 0 Hz a 0,3 s | **Sí** | los mismos | Se sostiene: falla. |
| A4 · LN en reposo 7,82 y 7,72 Hz (tope 7,4; red de hoy 6,04) | **Sí** (me salen 7,81, 7,72 y 6,04) | los mismos y `m2t0_x4_uso_o2000_s*.json` | Se sostiene el fallo, por poco. Pero A4 se juzga con una sola medida de diez (5.4). |
| B · 5 de 6, 24 disparos (V9-A: 17,5) | **Sí** | `f2c_v6_v6t_R200_na60_k150_pdV_dur3_20261127-030252-ac1a99.json`; `f2c_v6_v9a_K70_t230_pdV_dur3_20261127-232300-490892.json` | Cierto, con las tres condiciones del punto 5.2. |
| B · con 40, 50 y 60 pA: 0 disparos | **Sí** | `f2c_v6_v6t_R200_na60_k150_p{40,50,60}_dur3_*.json` | Se sostiene. Bien que esté en la tabla. |
| B · V9-B: 6 de 6 con 8 disparos (3 semillas) | **Sí** (7, 8 y 14) | `f2c_v6_v9b_sk3nS_pdV_dur3_20261127-232326-dfd959.json` | Cierto, y bien marcado como «al cribar». |
| C · fuera: 22–33 disparos frente a 0–4 | **Sí, aproximadamente** (con un contador sencillo me salen 22–36, y 16–26 en V9-A) | `salman_v6_v6t_R200_na60_k150_h-60_*.json`; `salman_v6_v9a_K70_t230_h-60_*.json` | Se sostiene. |
| D · 2,44 [2,21–3,26] y 2,34 [2,12–3,13] | **Sí**, ejecutando su `banco/m2/d_bootstrap.js` (solo lee) | los dos `f2c` de arriba | Se sostiene: empate. |
| «Calmar las LN de GABA desboca la red» | **Sí** para el único valor probado | `t1red_gaba017_s{12345,2}_*.json` (PN a 19 Hz) | Cierto, pero es un solo valor (5.3). |
| il3LN6 real: 0,03 Hz; en la copia, ≈ 105 Hz | No lo he recalculado | `informes/investigador-il3ln6.md` | Con una reserva importante (5.5). |

**Discrepancias menores que he encontrado**
- **«Se confirmaron con 20 semillas nuevas» no es exacto para el finalista.** Sus 20 semillas incluyen las 3 con las que se eligió (12345, 2 y 3; lo dice el propio `v6.md`, apartado «g_Na 52»). Con las 17 de verdad nuevas el pico es **95,5 Hz**, no 98,6. Sigue en la banda, así que la conclusión no cambia, pero la frase sí. En V9-A las 20 sí son nuevas.
- **Las «medianas» citadas no cuadran**: 134 Hz en P2-72 y 109 Hz en `banco/registros/m2/v9.md`. A mí me salen 157 y 144 entre las células que pasan de 100. No afecta a nada.
- **`banco/registros/m2/bootstrap_D_p2-84.json` guarda intervalos del 90 %**, distintos de los del 95 % que cita la tabla. Los de la tabla son los correctos.
- **`banco/presupuesto.md` está sin actualizar**: V8 figura con 27 simulaciones en la tabla y con 60 en el detalle; el total de 229 no cuenta V9 ni las familias de red.

---

## 4. Lo que está bien

- **Honradez.** No he encontrado ningún dato inventado. La entrega empieza por lo que no cumple, y cuando el director se entusiasmó de más («el límite no está en la neurona») el revisor lo paró y se corrigió (P2-84, punto 5).
- **Las conclusiones negativas usan las tres frases de la misión**, acotadas a lo que de verdad se corrió. En ningún sitio se afirma «no se puede con los datos publicados».
- **El revisor ha hecho su papel nuevo.** Bloqueó una vía cerrada sin simular (V9-B), obligó a marcar A2 como «elegido mirando el objetivo» y bloqueó la entrega por seis frases que decían más de lo demostrado (`informes/revision2-entrega.md`). Todo se aceptó.
- **Hallazgos sólidos y aprovechables:**
  - la Full de la red disparaba sola porque llevaba una membrana genérica unas 6 veces más sensible (`informes/tanda1-red.md`);
  - la resistencia de 630 MΩ y la constante de tiempo de 66 ms de la misión 1 estaban mal, con prueba (`informes/ingenieria-choque-R.md`);
  - la respuesta al olor que da la red se apaga a los 0,1 s y a la Full real le llega una excitación mantenida que la copia no tiene: +4 mV frente a +14,5 (`informes/ingenieria-a3.md`);
  - el equilibrio de la red actual descansa en unas neuronas inhibidoras que disparan de más.
- **Predicciones escritas antes de simular**, y varias fallaron y se dijo. Por ejemplo, el biólogo predijo 3–12 disparos y salieron 154 (P2-31, P2-44).
- **Control de versiones**: 393 cambios registrados, cada resultado con la huella del código que lo produjo. Gracias a eso se cazó que 6 corridas usaban una copia vieja del modelo (lección L-65).
- **Ninguna pregunta técnica a Alberto**, y no se ha tocado la red real ni el motor real.
- **No he encontrado errores de código** en la puntuación de la red ni en la de la 3C: mis recuentos independientes dan lo mismo.

---

## 5. Lo que está mal o es dudoso, por orden de gravedad

### 5.1 El pico con olor (A2) no cumple de verdad: la media mezcla una célula muda con tres que se pasan — ALTA

- **El dato.** He separado las 4 Full en las 20 semillas (archivos de la fila A2 del apartado 3):

| Célula | Finalista: calla en… | Finalista: cuando responde | V9-A: calla en… |
|---|---|---|---|
| 7178 | 4 de 20 | 92–235 Hz | 5 de 20 |
| 58146 | 4 de 20 | 59–206 Hz | 3 de 20 |
| 110077 | 1 de 20 | 53–211 Hz | 2 de 20 |
| **115447** | **18 de 20** | 110 y 147 Hz | **17 de 20** |

- **Qué significa.** No es que «unas veces respondan y otras no» al azar: una de las cuatro células casi nunca responde y las otras tres dan unos 150 Hz. **Sin la célula 115447, el pico medio es 128 Hz en el finalista y 108 Hz en V9-A, fuera de la banda de 82–100.**
- **El propio equipo vio la contraprueba.** Al devolverle a las Full las sinapsis pequeñas que la copia descarta, responden las 4 y la media sube a 130 Hz (P2-75).
- **Por qué importa.** La cantidad de sodio (g_Na 60) y la fuerza K 70 se eligieron mirando esa media. Es decir, se ajustó la neurona para compensar a una célula que no recibe bastante entrada. La misión dice que A2 «vale más si es en células sueltas», y ahí son 4 de 80.
- **Mi lectura.** En la red, la entrega cumple **1 de 4** (A1), no 2 de 4. `RESULTADO.md` da los números, pero no dice que la muda sea siempre la misma, y eso cambia el diagnóstico: el problema no es de azar, es de **qué le llega a esa célula**. Nadie lo ha mirado.
- **Añadido.** Elegir K con una sola semilla fue elegir sobre ruido: con la misma semilla, K 35 da 76 Hz, K 50 da 0, K 70 da 96 y K 100 da 87 (`t1red_v9a_K*_t230_red2_s12345_*.json`). No hay tendencia.

### 5.2 El «5 de 6» en la 3C depende de tres decisiones, y la prueba fiel no se ha hecho — ALTA

1. **La corriente.** Solo dispara con I_ΔV (≈ 117 pA), calculada a partir de la propia figura. Con 40, 50 y 60 pA no dispara. *Declarado en la entrega.*
2. **La duración.** El primer disparo del modelo llega a los 0,031 s. Con el escalón de 3 s el margen empieza en 0,025 s y pasa por poco. Con el de 6 s el margen empieza en 0,05 s (`puntuacion_directa.js`, línea de R3) y **fallaría: serían 4 de 6.** No hace falta simular para saberlo, porque el primer disparo no depende de cuánto dure el escalón. La entrega dice que la prueba de 6 s «no llegó a terminar», pero no dice esto.
3. **El voltaje, que es lo grave.**
   - En el registro real la neurona está a **−45,3 mV** antes del escalón y sube a **−23,6 mV**; desde ahí da sus 8 disparos sueltos (`figuras/bm3C.md` §2).
   - El modelo parte de **−65 mV** y sube a unos **−43 mV**. Desde P2-26 solo se compara «cuánto sube», no «a qué voltaje está».
   - Con la pieza central del modelo (la inactivación lenta del sodio «TEH1», centrada en −60,2 mV), el sodio disponible en equilibrio es el **72 % a −65 mV**, el **5 % a −45 mV** y el **0,1 % a −24 mV** (cuenta directa con la curva que figura en `parametros.json`).
   - Es decir: puesto en las condiciones reales del registro, el modelo arrancaría con unas 15 veces menos sodio y probablemente no dispararía nada, cuando la neurona real sí dispara. **No está simulado: es una cuenta mía.** Pero es justo la prueba que hay que hacer: mantener el modelo a −45 mV unos segundos y luego dar el escalón.
- **El equipo lo tenía apuntado.** El biólogo escribió: «si la célula de la 3C pasó minutos a −46 mV, su sodio lento estaba en parte inactivado» (`informes/biologia-veto-pasivo.md`, línea 47), y también que la Full real dispara desde mesetas de −24 mV (3C) y −33 mV (Salman), en dos laboratorios (`informes/biologia-v3-sodio.md`, línea 9). Al pasar a comparar subidas, ese hecho dejó de comprobarse.
- **Consecuencias.**
  - La vía V3 de la misión («la real dispara a −24 mV; estimar cuánto está desplazado el sodio») no se contestó: se sustituyó por la contraria (P2-46, «V3 cambia de signo»).
  - La idea de fondo de la tanda 2 («lo que acierta la 3C no responde en la red, y al revés»), que justificó abrir la vía V9, puede ser en parte un efecto de simular la 3C desde un estado que no es el del registro. En la red la neurona parte del reposo, con el sodio disponible; en la 3C real partía ya despolarizada.
- **La forma tampoco se parece.** El modelo da 24 disparos apretados en 0,2 s y calla; la real da 8 repartidos por todo el escalón, 4 de ellos al final. El rasgo «frena con el tiempo» se cumple porque es blando (lo dice la tabla). Sin un dibujo superpuesto esto no se ve.

### 5.3 El arreglo de la red se cerró antes de tiempo — ALTA, porque es lo que más bloquea

- **La familia «GABA»** (calmar las 18 neuronas inhibidoras que disparan de más) se cerró con **un solo valor, el extremo del margen** (resistencia × 0,17, de un margen 0,17–1), 2 semillas y 2 de 10 simulaciones (`informes/ingenieria-familia-red.md` §8). Se lanzó a las 23:36 y se cerró a las 23:42.
  - Con 0,17 las neuronas pequeñas se quedan a 0 Hz: el propio informe dice que «se pasan de frenada».
  - El mecanismo del fallo está bien identificado: el freno sobre los receptores se calcula como 4,6 dividido por la tasa media de esas neuronas; al bajarlas de 6,8 a 3,4 Hz el «freno» pasa a valer 1,36, o sea, se convierte en amplificador.
  - **Lo evidente que falta**: un valor intermedio que deje esa media cerca de 4,6 Hz (freno neutro), o corregir solo las il3LN6, o ajustar a la vez la regla del freno. Sobraban 8 simulaciones.
  - La misión dice que una vía no se cierra con un solo punto ni cuando el mejor valor cae en el borde.
- **La familia «meseta»** (la excitación mantenida que falta) se cerró con 6 de 10. Aquí las pruebas sí fueron variadas y la frase final es prudente. Lo que no se probó es un olor realista: el estímulo de prueba (todos los glomérulos a la vez, con un escalón plano) no es el olor del experimento real. La entrega lo reconoce.
- **Otras vías cerradas con presupuesto de sobra**: V7 (26 de 60) y V3 (22 de 60). Están razonadas, pero no «ampliadas» como pide la misión.

### 5.4 La tanda 3 no hizo lo que pedía la misión — MEDIA-ALTA

La misión pedía «repetir A, B, C y D sobre el candidato final, con semillas». La tanda 3 duró de las 23:36 a las 00:05 y la tabla final se hizo «solo con lo ya medido» (cabecera de `tabla.md`). Falta:
- **La batería completa de la red (medidas 7 a 10 de A4) sobre el modelo entregado.** Se corrió con otro modelo, el «V6 central», que dispara en reposo. Lo he comprobado en `banco/resultados/a4_v6_k1_20261127-223458-747ea2.json`: el campo `candidato.carpeta` es `candidatos/v6` y la huella de los parámetros es distinta de la del finalista. En la tabla, A4 es una sola medida de diez.
- **La prueba de 6 s del finalista** (perdida en el PC).
- **Las alternativas**: V9-B tiene 1 semilla en la red y no tiene prueba de Salman; V9-A no tiene 40, 50 y 60 pA.
- **El punto intermedio de V9-B.** Entre 1 nS (pico de 93 Hz, 17 disparos) y 3 nS (8 disparos, pico de 56 Hz) se probó 2 nS con una semilla y dio 55 Hz. Con una célula muda de cada cuatro, una semilla no decide nada (5.1).

### 5.5 El dato de las il3LN6 de Salman es más débil de lo que parece — MEDIA

- `RESULTADO.md` lo usa como indicio de que la red está mal: reales a 0,03 Hz, copia a 105 Hz.
- Pero el mismo informe dice que **7 de esas 8 células no disparan ni llevándolas a −5 mV** con corrientes enormes (`informes/investigador-il3ln6.md` §0). Una célula que no dispara ni así no informa de cuánto dispara en reposo: o está dañada, o sus disparos no llegan al soma.
- La entrega lo matiza («es una cota»). Yo no lo usaría como objetivo para arreglar la red.
- La misma reserva vale para la prueba C: 5 de las 7 Full de Salman no disparan ni con +350 pA (P2-16). Que el modelo quede «fuera de Salman» puede deberse en parte a la preparación de Salman. Bien que el equipo pusiera A y B por delante de C.

### 5.6 Revisiones de fondo, pero en minutos, y sin recalcular — MEDIA

- La revisión de la entrega se firmó a las 23:59 y el visto bueno llegó a las 00:02.
- El revisor lee informes y textos, y lo hace bien. Pero no abre los archivos en bruto. Por eso no vio lo de la célula muda (5.1), lo de las «20 semillas nuevas» ni que la batería de la red era de otro modelo (5.4).

### 5.7 Decisiones que bailan — MEDIA-BAJA

En 20 minutos el candidato final cambió tres veces de argumento: P2-85 (gana V9-A), P2-87 (gana V6 «porque su A2 es predicción»), P2-88 («los dos están ajustados, gana V6 por centrado») y P2-89 («empate, V6 por sencillez»). El resultado final es honrado, pero el director decide primero y el revisor corrige después. Sería más limpio al revés.

### 5.8 ¿Ha bajado la burocracia? — a medias

| | Misión 1 | Misión 2 (unas 11 h de trabajo) |
|---|---|---|
| Revisiones | 62 | 7 |
| Adendas | decenas | 0 |
| Informe a Alberto | largo | 1 página por tanda |
| Decisiones numeradas | — | 89 (`PLAN-2.md`, 96 000 caracteres) |
| Diario | — | 305 líneas, de 320 caracteres de media (no «una línea por cosa») |
| Notas de pizarra | — | 108 |
| Informes tocados | — | 40 |

Ha bajado donde más dolía y lo que queda es más útil. Pero sigue siendo mucho papel para unas 350 simulaciones.

### 5.9 Sesgos de «elegir mirando el objetivo»

Están **declarados**, que es lo importante: g_Na y K se eligieron mirando A2; la zona, la corriente y el ruido, mirando la 3C. Lo único no declarado es lo de 5.1: el objetivo que se miraba era una media engañosa.

---

## 6. Lo que queda sin probar y parece más prometedor

Por orden de «cuánto puede cambiar el resultado por simulación gastada»:

1. **La 3C con los voltajes reales** (3–6 simulaciones). Mantener el modelo a −45,3 mV durante 8 s o más y dar el escalón hasta −23,6 mV. Con el finalista y con una variante sin TEH1 (las curvas medidas sin desplazar, que según el biólogo dejan la célula «justo en el filo» a −24 mV).
   - Si el finalista no dispara, la pieza TEH1 queda refutada y hay que volver a la V3 original.
   - Si una variante da disparos sueltos por ruido, puede salir a la vez la 3C y la ráfaga en la red sin necesidad de la vía V9.
2. **La célula 115447** (0 simulaciones para empezar). Contar sus sinapsis de entrada frente a las otras tres y mirar qué le llega en el pico. Si es el corte de «5 o más sinapsis por pareja» (P2-74), el arreglo es de la red y tiene dato: el conectoma sin corte. Después, ajustar el sodio con las 4 respondiendo; con las 4 la media ya da 130 Hz, así que hay que bajarlo.
3. **Arreglar las neuronas inhibidoras junto con el freno** (las 8 simulaciones que sobraron). Barrer el factor entre 0,3 y 0,7 buscando que la media de esas neuronas quede en ≈ 4,6 Hz, y medir las medidas 2 a 5 de A4 con la Full callada. Es lo que decide A4, y afecta a toda la red, no solo a la Full.
4. **A3, la respuesta mantenida.** Faltan unos +45 pA sostenidos. Antes de buscar más piezas, probar un olor con la forma real en los receptores (pico y bajada, y solo los glomérulos de ese olor) en vez del escalón plano en todos. Si la meseta aparece, era el estímulo.
5. **Cerrar los flecos**: 6 s del finalista, batería A4 completa sobre el modelo entregado y V9-B intermedia con 3 semillas o más.

---

## 7. Respuestas

### ¿Se puede aceptar esta entrega?

**Como provisional, sí. Como definitiva, no.**
- Es un informe honrado del estado del trabajo, con cifras que salen de los archivos.
- Lo que se sostiene: la Full se calla en reposo y deja de dominar la red. Eso ya es mejor que la Full actual, que va a 42 Hz en reposo y a 274 Hz con olor.
- Lo que no se sostiene como acierto: A2 (5.1) y el 5 de 6 de la 3C (5.2).
- **No la pondría aún en la red real.** Sube la actividad de fondo de las LN de 6,0 a 7,8 Hz, su ráfaga con olor dura 0,1 s en vez de mantenerse, y falta la batería completa de la red con ella. En la copia sí es una buena base de trabajo.

### ¿Merece la pena otra tanda? ¿Con qué objetivo?

**Sí: una tanda corta, de 60 a 80 simulaciones, con tres objetivos cerrados y en este orden.**
1. **«3C fiel»**: la prueba del punto 6.1. Objetivo: saber si TEH1 sobrevive al voltaje real. Decide qué neurona se lleva al resto.
2. **«Red»**: los puntos 6.2 y 6.3. Objetivo medible: con la Full callada, las medidas 2 a 5 de A4 dentro de su dato y las 4 Full respondiendo al olor.
3. **«Rematar»**: ajustar el sodio con la red corregida, exigiendo el pico **por célula** (al menos 3 de 4 células entre 60 y 130 Hz, por ejemplo), y repetir A, B, C y D con 20 semillas y la batería completa. Ahora sí, la tanda 3 que pedía la misión.

A3 (la respuesta mantenida) lo dejaría como pregunta abierta declarada, salvo que el punto 6.4 lo resuelva barato.

### ¿Cómo mejoraría al equipo?

1. **El revisor recalcula un número de cada tabla desde los archivos en bruto** antes de firmar. Con eso habría visto 5.1 y 5.4.
2. **Toda media va con su desglose por célula.** Si una media sale de mezclar ceros con valores altos, no cuenta como cumplida.
3. **Regla de cierre**: una vía o familia no se cierra con menos de 3 valores, ni con el mejor en el borde, ni con más de la mitad del presupuesto sin gastar, salvo demostración. El revisor lo comprueba.
4. **Replicar el protocolo real antes de puntuar**: voltaje de partida, corriente y duración. Si se cambia algo (como comparar subidas en vez de voltajes), se corre también la versión fiel y se enseñan las dos.
5. **Un dibujo por candidato final**: su traza encima de la 3C y su respuesta al olor encima de la real.
6. **El director decide después de la revisión, no antes**, y una sola vez (5.7).
7. **Nada de elegir con 1 semilla** cuando el resultado es de «todo o nada»: 3 como mínimo.
8. **Menos papel**: decisiones solo cuando cambian el rumbo (unas 20, no 89), presupuesto llevado por un programa y no a mano, y diario de una línea corta.
9. **Menos agentes a la vez en la recta final.** Las últimas dos horas tuvieron 148 cambios registrados; ahí nacieron los vaivenes y los flecos.

---

## Límites de esta auditoría

- No he simulado nada. Lo de 5.2 (el modelo no dispararía desde −45 mV) es una cuenta con la curva del propio modelo, no un resultado.
- No he revisado línea a línea el motor del árbol (`motor3/full3.js`), ni `v6.js`, ni la lectura de los registros de Salman.
- La prueba C la he comprobado con un contador de disparos propio y sencillo; puede diferir en algún disparo del oficial.
- No he comprobado las cifras de la meseta (+4,1 y +14,5 mV) ni las de las il3LN6: las tomo de los informes.
