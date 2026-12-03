# Segunda revisión externa · 05 · Juez programador · 28/11/2026

*Juez de código, reproducibilidad, pruebas e infraestructura. Solo lectura: no he modificado nada del equipo ni he usado la cola `banco/turno.sh`. He hecho comprobaciones ligeras con `nice` y `timeout 300` (unas 10 lecturas de resultados, 3 bootstrap, 2 puntuaciones). Mis guiones están en el espacio temporal de la sesión, no en el equipo. Rutas relativas a `~/jarvis-hud/fly/fusion/ln/equipo/`.*

**Siglas y nombres que uso**
- **Full**: la neurona lLN2F_b (4 en la red; la 7178 es una). **lLN2F_a**: otras 4 LN parecidas, que ya no llevan el modelo Full.
- **LN / PN / ORN**: neuronas locales / de proyección / receptores de olor. **PN uni**: PN de un solo glomérulo.
- **3C**: Fig. 3C de Barth-Maron 2023, el único escalón de corriente real de una Full (8 disparos).
- **A1–A4**: exigencias en la red (A1 callada en reposo; A2 pico con olor 82–100 Hz; A3 respuesta mantenida; A4 el resto de la red no empeora, con 10 medidas). **R1–R6**: los 6 rasgos de la 3C. **C**: las 7 Full de Salman. **D**: distancia a la 3C, el último desempate.
- **Semilla**: repetición con otro azar. **Bootstrap**: sacar muchas «muestras falsas» remezclando las semillas para estimar el error. **Pareado**: comparar dos modelos semilla a semilla, con el mismo azar.
- **IC 95 %**: intervalo de confianza del 95 %. **Hanning**: ventana en forma de campana (150 ms) para pasar de disparos a «disparos por segundo» (Hz).
- **Huella (sha)**: código de un archivo; cambia si cambia una letra. **Commit**: cada cambio guardado en git. **Manifiesto**: ficha que el equipo guarda de cada simulación.
- **PC**: el ordenador de Alberto, donde se hacen las simulaciones; **cola**: `remoto/` (cola → en curso → hechos). **Latido**: señal periódica del PC de que sigue vivo.
- **Finalista**: el candidato entregado (V6 con g_Na 60). **V9-A** (K 70) y **V9-B** (SK 3 nS): las alternativas.

---

## 1. Resumen en 10 líneas, sin tecnicismos

1. **Los números de la entrega salen de los archivos.** He rehecho con el código del equipo y con un recuento mío las cifras principales (98,6 Hz, 84,0 Hz, 7,82 Hz, 24 disparos, los intervalos de D) y coinciden.
2. **Las cuentas de medida están bien hechas**: la ventana de 150 ms, la tasa en Hz y su error son correctos. No he encontrado errores de aritmética.
3. **Pero el desempate final está mal razonado.** Las dos candidatas se simularon con las mismas 20 semillas. Comparadas semilla a semilla, V9-A queda claramente más cerca de la 3C. Con el orden de la misión, ganaría V9-A, no el finalista. Elegir «por sencillez» no está en la regla.
4. **La prueba de 6 s no «está en curso»: está perdida para siempre.** Hay un proceso esperándola desde hace 21 horas que nunca acabará, por un fallo de la cola del PC que explico abajo.
5. **Esa prueba, además, ya se sabe qué daría.** Con la regla de 6 s, el primer disparo del modelo llega demasiado pronto. Lo he comprobado con su propio código: serían 4 de 6 como mucho.
6. **Confirmo lo de Fable**: la batería grande de la red se corrió sobre otro modelo; las «20 semillas nuevas» son 17 + 3; y una de las 4 Full calla casi siempre.
7. **La trazabilidad ha mejorado mucho (ahora hay git), pero tiene agujeros.** Los resultados no guardan la huella del código de la célula. Las fichas de cada corrida apuntan a veces a un código que no fue el que corrió. Y la tabla final no trae la orden para regenerarla.
8. **La entrega no es una pieza suelta.** Depende de 4 archivos de otras carpetas del equipo y de una copia del motor muy modificada. Nunca se ha probado en la red real (no se debía), y meterla allí exige portar ese código.
9. **Veredicto: aceptable como entrega provisional**, con el desempate corregido o declarado como dudoso.
10. **Otra tanda sí, pero corta**: primero arreglar la cola y la trazabilidad (unas horas, sin simular), y después las pruebas que faltan sobre el modelo entregado.

---

## 2. Qué veo bien

- **Git de verdad.** 393 commits, uno por cambio y con el papel en el mensaje (`director:`, `tecnico:`…). Ya no hay copias `.bak` nuevas: `.gitignore` las excluye y no hay ninguna en git. Era lo peor de la misión 1 (801 `.bak`) y está resuelto.
- **Cada resultado lleva su procedencia**: carpeta del candidato, huellas de `full.js`, `parametros.json`, script y motor, la semilla y los parámetros completos (`integrar.js` líneas 261–265). Gracias a eso he podido averiguar con qué versión salió cada número, y cada huella de script corresponde a un commit (§3.4).
- **`integrar.js` está bien hecho.**
  - Comprueba que el candidato solo toca las Full: hace una foto de las membranas antes y compara después (líneas 154–170).
  - Todo lo nuevo va apagado por defecto (`SIN_CORTE_FULL`, `K_LNEXC_FULL`, `CANS_LN_*`).
  - He revisado los cambios de la copia del motor entre las dos versiones usadas (`git diff 96febe0 d975e42`): con la opción apagada, el cálculo es el mismo bit a bit.
- **Las medidas son correctas.**
  - La ventana Hanning de 150 ms (`puntuacion_red.js` líneas 37–43; `integrar.js` líneas 189–196) está bien normalizada: la campana suma 75 ms, así que dividir por 75 ms da Hz.
  - El error de Poisson que usa, «varianza = 10 × tasa», es exacto para esa ventana (∫w² = 10 s⁻¹; lo he rehecho).
  - A1, A2 y la medida 5 de A4 cuentan exactamente lo que dicen.
- **La puntuación de la 3C (`puntuacion_directa.js`) es la misma para todos los modelos**, sin suelos ni castigos, y está documentada en la cabecera. Funciona y la he ejecutado.
- **Reproducción.** Con el código del equipo y los archivos que he elegido a mano me salen:
  - finalista: A2 98,6 ± 17,9 Hz y A4-5 7,815 Hz;
  - D: 2,444 [2,214–3,257] y 2,339 [2,115–3,127];
  - V9-B: 2,509 [2,509–6,155].

  Mi recuento independiente por célula da 27 calladas, 4 bajas, 4 en rango y 45 altas, igual que `tabla.md`.
- **Las copias de la entrega son iguales a lo que corrió.**
  - Los `valores` de `entrega/full-v2/parametros.json` coinciden uno a uno con los de `candidatos/v6t_R200_na60_k150/parametros.json`.
  - Los de `alternativas/v9a_K70_t230` coinciden con los de `ingenieria/v9cand/v9a_K70_t230`.
  - El técnico, además, lo comprobó bit a bit (`pruebas/igual_entrega.log`).
- **La cola del PC aprendió de la misión 1**: tope de 24 trabajos, espera antes de pasar al servidor, memoria limitada a 750 MB en el servidor (`banco/turno.sh`) y caché de huellas para que el PC no se quede mudo al sincronizar (`remoto/puente_pc.py` líneas 17–36).

---

## 3. Qué veo mal o dudoso, por gravedad

### 3.1 ALTA · El desempate por D está mal: comparando semilla a semilla, V9-A gana

- **Qué dice la entrega:** «D: empate (bootstrap)», porque los dos intervalos se solapan (`tabla.md` fila D; `RESULTADO.md`; PLAN-2 P2-89). Ante el empate se entrega el finalista «por sencillez».
- **Qué pasa:** los dos archivos de la 3C usan **las mismas semillas, de la 1 a la 20**:
  - `banco/resultados/f2c_v6_v6t_R200_na60_k150_pdV_dur3_20261127-030252-ac1a99.json`;
  - `banco/resultados/f2c_v6_v9a_K70_t230_pdV_dur3_20261127-232300-490892.json`.

  Por tanto llevan el mismo ruido, y lo correcto es comparar la **diferencia semilla a semilla** (bootstrap pareado). Ver si dos intervalos sueltos se solapan exagera el empate.
- **Mi cálculo** (con `puntuar()` del equipo, 1000 réplicas): D(finalista) − D(V9-A) = **0,105, con IC 95 % [0,049 – 0,210]**. No incluye el 0: **V9-A está más cerca de la 3C, y no es por azar.**
- **Además, el bootstrap simple del equipo está sesgado hacia arriba**:
  - la mediana de las réplicas del finalista es 2,53, frente al valor real de 2,44;
  - en V9-B el valor real coincide con el borde inferior del intervalo (2,509 [2,509–6,155]).

  El motivo es que cada réplica repite semillas, la dispersión del modelo baja, y eso infla las z (`d_bootstrap.js` línea 9 con `puntuacion_directa.js` línea 104).
- **Consecuencia:** la misión dice «A, luego B, luego C y por último D» (`MISION.md` línea 48), y la sencillez no está en esa regla. **Con su propio orden, el candidato que toca entregar es V9-A**, que además coincide con el dato real de A2 (84,0 frente a 83,5 ± 1,5). La diferencia de D es pequeña en la práctica, pero la frase «empate» no se sostiene.
- **Arreglo:** un `d_bootstrap.js` pareado cuando las semillas coinciden (unas 10 líneas), o declarar «V9-A mejor en D» y decidir con eso.

### 3.2 ALTA · La prueba de 6 s está huérfana: ni está «en curso» ni volverá

- **Estado real (28/11, 00:23):**
  - `remoto/en_curso/20261127-030251-ba6f1f.json` lleva `reintentos: 2` y empezó por tercera vez a las 21:32;
  - el PC está vivo, pero dice `activos: 0` (`remoto/.latido`);
  - en el servidor siguen esperando `banco/turno.sh` (PID 344871) y `remoto.py correr` (PID 344877), con **21 h 20 min**.
- **Por qué no volverá:** `remoto/remoto.py` líneas 27–66 solo devuelve un trabajo a la cola si `reintentos < 2`. Si no, espera **para siempre**: no hay salida de error, ni aviso, ni tiempo máximo. El trabajo ya no lo tiene nadie.
- **Contradicciones en la entrega:**
  - `tabla.md` dice «EN CURSO (> 135 min; el tope de la app es 3 h)».
  - `RESULTADO.md` dice «no llegó a terminar».
  - La de 3 s con 20 semillas tardó **573 s** en el PC (`remoto/hechos/20261127-030252-ac1a99.json`). La de 6 s debería tardar unos 20 minutos, no 3 horas: el «tope de 3 h» no explica nada.
- **Por qué se perdía** (leyendo `remoto.py` y `puente_pc.py`):
  1. **La vuelta a la cola se decide con un latido viejo.** Línea 40: si han pasado más de 120 s desde `empezado` y el último latido decía `activos == '0'`, el trabajo vuelve a la cola. No se comprueba que ese latido sea **posterior** a la recogida del trabajo.
     - Cuando el PC recoge un trabajo, el latido que queda escrito es el de justo antes, con 0 activos.
     - Si después el PC se queda callado unos minutos (sincronizando archivos), a los 120 s el servidor da el trabajo por perdido aunque el PC lo esté haciendo.
  2. **El PC se quedaba callado al sincronizar.** Cada archivo pedido recalculaba las huellas de 229 MB (el diagnóstico del director a las 22:00, DIARIO línea 721, es correcto). Se arregló con la caché a las 22:00, pero el tercer intento ya había empezado a las 21:32, antes del arreglo.
  3. **Siempre le tocaba al mismo.** El PC coge el trabajo más antiguo de la cola (`puente_pc.py` línea 83, orden alfabético por la hora). ba6f1f era el más antiguo, así que era el primero que el PC recogía al reconectarse y el primero en sufrir el silencio de la sincronización. Gastó sus 2 reintentos así.
  4. **Una vez agotados los reintentos, nadie lo ve**: no hay aviso y el estado queda «lanzado» en el manifiesto.
- **Arreglo (sin simular):**
  - volver a la cola solo si el latido es posterior a `empezado`, o si el PC no está vivo;
  - al agotar los reintentos, que el trabajo falle con un mensaje claro y deje el estado «perdido» en su manifiesto;
  - un tiempo máximo por trabajo (por ejemplo, 5 veces lo que tardó uno parecido);
  - cancelar ya los dos procesos de ba6f1f y volver a encolar la prueba si se quiere.
- **Y aun así se sabe lo que daría:** con la regla de 6 s, R3 pide el primer disparo entre 0,05 y 0,5 s, y el del finalista es 0,031 s. Lo he pasado por `puntuar()` con DUR = 6 sobre los mismos tiempos: **R3 = falso**. El primer disparo no depende de cuánto dure el escalón, así que lo coherente es escribir «con 6 s: como mucho 4 de 6». Coincido con Fable.

### 3.3 ALTA · A4: la batería grande es de otro modelo, y hay una medida fuera de su banda que no sale en la tabla

- **Batería sobre otro modelo (confirmo a Fable):**
  - `banco/resultados/a4_v6_k1_20261127-223458-747ea2.json` lleva en `copia.candidato.carpeta` el valor `entrega/full-v2/candidatos/v6`;
  - los `valores` de esa carpeta tienen `para_s: "Wang"`; el finalista tiene `"TEH1"`, y es lo único que cambia entre los dos.
  - O sea: es la «V6 central», que dispara en reposo. Las medidas 7 a 10 de A4 **no existen para el modelo entregado**.
- **Una trampa de nombres que lo explica:** `candidatos/v6/` es a la vez
  - (a) el **código común** del que cuelgan todos los candidatos V6: `entrega/full-v2/full.js` línea 7, `alternativas/*/full.js` línea 4 y `candidatos/v6t_R200_na60_k150/full.js` línea 4 hacen `require('…/candidatos/v6/full.js')`;
  - (b) **un candidato** con sus propios parámetros (Wang).

  Quien lance «el v6» cree usar el modelo de V6 y corre otro. Hay que separar el código (por ejemplo, `nucleo_v6/`) de los candidatos.
- **Medida 3 de A4 (PN uni casi mudas):**
  - con las 20 semillas del finalista sale **0,71**, y la banda es 0,31–0,69;
  - la red de hoy da 0,739 (1 semilla, `integrar_red-actual_o2000_s12345_20261127-031237-18cff3.json`).

  Las dos están fuera de la banda; la candidata no empeora respecto a hoy.
  - **Pero el veredicto del script cambia según qué archivos se le den.** Con la referencia `m2t0_x4_uso_*` (la que cita `tabla.md`), esos archivos no tienen tasas de PN uni, y `puntuacion_red.js` da **«no cumple»**. Añadiendo los `integrar_red-actual_*`, da **«cumple»**.
  - La tabla solo enseña la medida 5. Deberían salir las medidas 2–5, con la orden exacta.

### 3.4 MEDIA · Trazabilidad: lo que corrió no siempre es lo que dicen las fichas

- **Los resultados no guardan la huella del código de la célula.**
  - Se guardan las huellas de `full.js` y `parametros.json`, pero el modelo de verdad está en `candidatos/v6/v6.js` y `motor3/full3.js`, y de esos solo se guarda un texto fijo: `"full3 v1 · 23/11/2026"` (`motor3/full3.js` línea 25).
  - Ese texto **no ha cambiado** en 5 commits de `full3.js` (del 26/11 22:12 al 27/11 00:56), y `v6.js` ha cambiado 7 veces en la misión 2.
  - La igualdad entre versiones se apoya en la palabra del técnico («tablas compiladas idénticas», commit 5132d34), no en los resultados.
- **Las huellas guardadas ya no corresponden a ningún archivo actual:**
  - `sha_full` de los 20 resultados del finalista es `c15b4fff…`; el `full.js` actual es `4bc7c142…` (cambió al unificar, commit 5132d34);
  - `sha_parametros` de los resultados es `e9604e5b…`; el de la entrega es `bdb69471…`, porque cambiaron los textos de origen. Los números son iguales; lo he comprobado campo a campo.
  - Quien compruebe solo por huella concluirá que la entrega no es lo que se midió.
- **Las 20 semillas del finalista salieron con 4 versiones de `integrar.js` y 2 de la copia del motor:**
  - scripts `00ab29` (semillas 12345, 2 y 3, commit 117062f), `728849` (4–9), `51212b` (10–17, 19 y 20) y `89cfca` (semilla 18);
  - motores `0b70ce` y `e22587`.
  - Los cambios van apagados por defecto, así que no cambian el número. Pero nadie lo dejó escrito ni lo comprobó volviendo a correr.
- **Las fichas apuntan a veces a un código que no fue el que corrió.**
  - El manifiesto `banco/manifiestos/20261127-222429-ae48d0.json` dice script `728849…`, «igual al commit: sí», commit 27ad1b5, lanzado a las 22:24.
  - Ese resultado lleva `sha_script` `89cfca`, del commit b523371 de las **22:31**.
  - Motivo: el manifiesto se escribe al **encolar**, pero el PC sincroniza el código al **ejecutar**. Si alguien cambia el script mientras hay trabajos en cola, corren con el código nuevo. Fiable es la huella del propio resultado; la del manifiesto no.
- **Git, al cierre:** después del último commit (81aadde, 00:02) quedan sin guardar `banco/manifiestos/indice.jsonl` (+103 líneas), 7 manifiestos modificados, unos 20 nuevos (`git status`) y `matematicas/cola.sh`. De 389 manifiestos, 96 no están en git.

### 3.5 MEDIA · La tabla no se puede regenerar con una orden

- No hay ninguna orden escrita que produzca `tabla.md`.
  - El último resultado guardado de `puntuacion_red.js` es `banco/registros/m2/puntuacion_red_2026-11-27T02-10-05-631Z.json`, de antes de las 20 semillas.
  - `banco/registros/m2/v6.md` línea 155 cuenta que se copiaron archivos a mano a una carpeta temporal para puntuarlos juntos.
  - Yo he tenido que elegir a mano 23 archivos de entre 4 343. Además, `banco/resultados` contiene otros `integrar_v6_*` con la semilla 12345 (de montaje y de otros candidatos), que el script agrupa por carpeta y podría mezclar si no se tiene cuidado.
- **Los resultados en bruto (301 MB) no están en git**, cosa razonable, pero tampoco hay huella de cada archivo de salida en su manifiesto (`escritos` solo guarda el nombre). Si un resultado se sobrescribe o se corrompe, no se puede detectar.
- **Arreglo:**
  - un `entrega/full-v2/regenerar.sh` con la lista exacta de archivos y las órdenes (`puntuacion_red.js`, `puntuacion_directa.js --dur 3`, `d_bootstrap.js`, `puntuacion_salman.py`);
  - un `entrega/full-v2/resultados.sha256` con la huella de esos archivos, en git.

### 3.6 MEDIA · A2 con 20 semillas: la regla tapa el propio error del script

- El script calcula A2 = 98,6 con un error de ±17,9 (IC 80,7–116,5). Con su regla general (`juicio()`, líneas 71–74), eso es «compatible (más semillas)», es decir, sin decidir.
- La regla P2-18 (línea 159) dice que con 16 semillas o más manda el valor medido, sin su error, y lo convierte en ✓. Está declarada, pero hace que un valor pegado al techo cuente como cumplido. Con las 17 semillas nuevas sale 95,5 Hz (recuento mío, igual que Fable).
- **Por célula** (mi recuento): la 115447 calla en 18 de 20 semillas con el finalista y en 17 de 20 con V9-A; las otras tres callan en 1–5 de 20. No es azar: es una célula. Coincido con Fable.

### 3.7 MEDIA · La entrega no es independiente, y llevarla a la red real exige portar código

- `entrega/full-v2/full.js` (2 líneas útiles) depende de:
  - `candidatos/v6/full.js` y `candidatos/v6/v6.js`;
  - `motor3/full3.js`, el árbol de 283 compartimentos;
  - `motor2/flybrain-real.js`, la copia del motor con el gancho `full2`.

  Si se copia la carpeta `entrega/full-v2` a otro sitio, no funciona.
- **La copia del motor se ha alejado mucho del motor real.**
  - `motor2/flybrain-real.js` tiene 1 067 líneas; el real, 680.
  - Además, la «copia base» del equipo (`motor/flybrain-real.js`, huella `1dbde731…`) ya no es igual al motor real actual (`f9c40173…`): el equipo lleva desde el 21–22/11 sobre una base modificada.
  - Para la red real habría que portar el gancho `full2` y `full3.js` al motor real. Eso no está escrito en ningún sitio de la entrega.
- **Coste:** una corrida de 4 s de red tarda 129 s con la Full de árbol frente a 38 s con la Full actual (manifiestos `…222429-ad1269` y `…211918-666a5d`), unas 3,4 veces más, y usa 223 MB. En el servidor (1 CPU, 1,8 GB) es asumible, pero hay que decirlo.

### 3.8 BAJA · Detalles

- `banco/f3/puntuacion_red.js` línea 188 imprime «ref undefined» porque lee `x.ref`, y el campo se llama `hoy`. Solo afecta al texto.
- `integrar.js` línea 248 guarda `olor_pico_Hz` con la ventana del olor entero (2 s), mientras que la puntuación usa 0–1 s. No afecta a la tabla, porque la puntuación recalcula desde los tiempos, pero el campo engaña a quien lo lea directamente.
- `entrega/full-v2/pruebas/igual_entrega.js` compara el código actual con el código actual, en otra carpeta: 600 ms, 150 pA y sin ruido. Prueba que las copias son iguales, no que la entrega reproduce los resultados guardados. Bastaría añadir una semilla de la 3C comparada con su `f2c_*.json`.
- Mi comprobación de que las tres células entregadas son distintas entre sí no terminó en 300 s en el servidor (construir la célula ya es pesado aquí). No la doy por hecha. En `igual_entrega.log`, V9-A y V9-B dan los dos 17 disparos en 600 ms; es plausible, pero conviene que la prueba enseñe también que son distintas.
- `banco/presupuesto.md` no está al día (lo dice Fable; no lo he rehecho).

---

## 4. Coincidencias y discrepancias con Fable

| Punto de Fable | Mi comprobación | ¿De acuerdo? |
|---|---|---|
| Las cifras de la entrega salen de los archivos | Rehechas con su código y con el mío | **Sí** |
| «20 semillas nuevas» son 17 + 3; con las 17 nuevas, 95,5 Hz | 95,5 Hz; las 3 viejas salieron además con otra versión del script y del motor | **Sí**, y añado lo de las versiones |
| La 115447 calla en 18 de 20 (17 de 20 en V9-A) | Igual | **Sí** |
| La batería A4 se corrió sobre `candidatos/v6` | `copia.candidato.carpeta` = `candidatos/v6`, con `para_s` Wang | **Sí**, y añado que el nombre de carpeta lo provoca (§3.3) |
| Con 6 s, R3 fallaría (4 de 6) | Lo he pasado por `puntuar()` con DUR = 6: R3 falso | **Sí** |
| D: «empate», se sostiene | Con la comparación pareada, V9-A es mejor: [0,049–0,210] | **No.** Fable comparó intervalos sueltos, como el equipo |
| La prueba de 6 s «se perdió en el PC» | Está huérfana, con un proceso esperando para siempre; explico la causa (§3.2) | **Sí**, y amplío |
| `bootstrap_D_p2-84.json` guarda intervalos del 90 % | No lo he rehecho; los del 95 % de la tabla sí salen | Sin opinión |
| «No he encontrado errores de código» en la puntuación | Las cuentas están bien; los fallos están en la infraestructura (cola, huellas, fichas) y en la estadística del desempate | **En parte** |
| La medida 3 de A4 | Fable no la menciona: fuera de banda en la candidata y en la red de hoy, y el veredicto cambia según los archivos | Añadido mío |

---

## 5. Respuestas

### ¿Se puede aceptar la entrega?

**Provisional, sí. Tal cual, no.** Antes de darla por buena, tres correcciones de texto (sin simular):
1. Cambiar el desempate: comparada semilla a semilla, V9-A gana en D. O se entrega V9-A, o se dice que el finalista se elige saltándose la regla de la misión.
2. Quitar «EN CURSO» y «no llegó a terminar» y escribir «la de 6 s no se corrió; con la regla de 6 s, R3 fallaría por construcción».
3. Decir que A4 solo tiene las medidas 1–6 para el modelo entregado (la batería 7–10 es de otro modelo), y enseñar las medidas 2–5, incluida la 3, fuera de banda en los dos lados.

No la llevaría a la red real hasta que haya un procedimiento escrito para portar `full2` y `full3.js` al motor real, con una prueba de igualdad.

### ¿Merece la pena otra misión o tanda? ¿Con qué objetivo concreto?

**Sí, una tanda corta, en dos partes.**
- **Parte 0, infraestructura (sin simular, unas horas del técnico):**
  - arreglar la cola (latido posterior a la recogida, fallo claro al agotar los reintentos, tiempo máximo) y matar los procesos de ba6f1f;
  - guardar en cada resultado la huella de todos los archivos de código que usa la célula (o el commit en el momento de ejecutar) y la huella de cada archivo de salida;
  - separar `nucleo_v6/` de los candidatos;
  - escribir `regenerar.sh` y `resultados.sha256` para la entrega;
  - hacer pareado `d_bootstrap.js`;
  - hacer un commit al cerrar que deje `git status` limpio.
  - **Objetivo medible:** que otra persona, con una sola orden, regenere `tabla.md` idéntica.
- **Parte 1, ciencia (la de Fable, con la que estoy de acuerdo):** la 3C desde los voltajes reales, mirar qué le llega a la célula 115447 y la batería A4 completa sobre el modelo **entregado**, con 3 semillas o más.

### ¿Cómo mejoraríais al equipo?

1. **Una orden por cifra:** cada número de `tabla.md` lleva al lado la orden y los archivos que lo producen. El revisor ejecuta una de esas órdenes antes de firmar.
2. **Comparar siempre por parejas** cuando dos candidatos comparten semillas. Lo decide el matemático y lo comprueba el revisor.
3. **No llamar igual a código y candidato.** Una carpeta es código o es un candidato, nunca las dos cosas.
4. **Congelar el código mientras haya trabajos en cola**, o encolar con el commit fijo, para que la ficha diga la verdad. El técnico puede rechazar cambios a `integrar.js` o `v6.js` con trabajos pendientes.
5. **Vigilar la cola:** un trabajo de más de 2 horas, o con los reintentos agotados, sale en el informe de cada tanda. Ningún «EN CURSO» en una entrega.
6. **Una prueba de entrega de verdad:** la entrega reproduce al menos una semilla de la red y una de la 3C de los resultados guardados, bit a bit. No basta con comparar la copia consigo misma.
