# Auditoría externa del Equipo Full · 26/11/2026

*Auditor externo (Claude Fable). Solo lectura: no he tocado nada del equipo ni he simulado nada; solo he leído informes, código y resultados, y he hecho recuentos pequeños sobre sus propios archivos. Rutas relativas a `~/jarvis-hud/fly/fusion/ln/equipo/`.*

*Siglas que uso: **Full** = la neurona lLN2F_b (la 7178 del modelo). **3C** = Fig. 3C de Barth-Maron 2023, el único registro real de la Full con un escalón de corriente. **Seki** = Seki 2010, registros de otra clase de neurona local parecida. **Zona de disparo** = el trozo de la neurona donde nacen los disparos. **Soma** = cuerpo de la neurona, donde está el electrodo. **Sello** = la fuga de la pipeta hacia 0 mV. **Fase 1 / motor 2 / motor 3** = los tres modelos del equipo (umbral simple / 3 compartimentos / árbol real de FlyWire). **Dianas D1…D17** = las medidas de la 3C que el modelo debe reproducir. ⚪ = supuesto sin dato.*

---

## 1. Resumen en 10 líneas (sin tecnicismos)

1. El equipo ha trabajado con honradez: no he encontrado ningún dato inventado, y todos los supuestos están declarados.
2. Pero **la conclusión «con los datos publicados no se puede hacer mejor» no está demostrada.** Se apoya en tres decisiones de procedimiento, no en la física.
3. **La última ronda no probó lo que decía probar.** Era para comprobar si «más potasio» arreglaba los disparos. Un desempate mandó a la final los dos modelos con MENOS potasio; los tres con más (que pasaban todos los filtros) nunca se corrieron. Sobraban unas 40 simulaciones del tope.
4. **Un filtro demasiado estricto eliminó a casi todos los candidatos.** Exigía clavar dos voltajes con una milésima de milivoltio, y a la vez con tres corrientes distintas (40, 50 y 60 pA), cuando la corriente real fue una sola y la figura se lee con un error cientos de veces mayor.
5. **La regla de puntuación no sirve para elegir.** Fallar por mucho cuesta lo mismo que fallar por poco, y pesa más el «castigo por haber buscado» que el parecido con la neurona real. Por eso «gana» un modelo que dispara 39 veces en vez de 8.
6. **Lo entregado es, en la práctica, la Full que ya tenías.** La fase 1 es el motor de partida con otros ajustes.
7. **Hay una alternativa sencilla que no se probó** y que sus propios datos sugieren: la zona de disparo al otro lado del «cuello» que separa el soma del árbol. El equipo la tenía apuntada, pero la clasificó como «parche» y no la corrió. Es una hipótesis mía, sin simular.
8. El modelo del árbol real (motor 3) no «acierta lo pasivo» como dice la entrega: sube 2–3 veces más despacio que la neurona real y sus disparos llegan al soma con 1 mV en vez de 28.
9. **Sí merece la pena otro intento, pero corto, con menos agentes y con reglas distintas** (sección 5), y en paralelo escribir al laboratorio de Wilson.
10. Aprovechable: la lectura de la figura, los tres motores, el banco de pruebas, las lecturas de artículos y el diagnóstico del ingeniero.

---

## 2. Qué han hecho bien

- **Lectura de la 3C con dos métodos independientes** (vector del PDF y JPEG del editor): `figuras/bm3C.md`. Descubrieron que son 8 disparos y no 7, y que el escalón dibujado dura 6,0 s. He mirado `figuras/bm3C_comprobacion.png` y las marcas caen sobre los disparos.
- **No han inventado datos.** Cada valor lleva su origen y su marca (🟢/🟡/⚪). La entrega lista los supuestos sin dato en primer plano (`informes/ENTREGA-FULL.md`, apartado «Supuestos sin dato»).
- **Han dicho la verdad sobre el resultado.** La entrega empieza por «no como bueno» y da los fallos con números (39 disparos frente a 8; primer disparo a 0,002 s frente a 0,17 s).
- **Reglas escritas antes de simular**, con huella digital (sha), en `banco/examen/reglas/`. Y cuando se cambiaron viendo resultados, quedó declarado.
- **Errores propios cazados y arreglados:** el cálculo del reposo que no convergía sin avisar (PLAN §14.16–14.19, 46 de 332 puntos falsos, rehecho); el ruido mal escalado en reposo (PLAN §14.25); un sesgo de la regla a favor del motor 2 (lección L-03).
- **El diagnóstico del ingeniero es bueno y concreto** (`informes/ingenieria-junta-final.md` §1): el motor 3 da un solo disparo por «bloqueo por despolarización» (el sodio se queda inactivado porque la zona no baja de −23 mV), y lo demostró quitando piezas de una en una.
- **Infraestructura reutilizable:** árbol de FlyWire reducido a 177 tramos (`motor3/arbol-7178.json`, `motor3/reducir.js`), tabla de canales con fuentes (`motor2/parametros-full2.json`), banco y cola de simulaciones.
- **Memoria del proyecto:** `LECCIONES.md` (28 lecciones con su fuente) y `CATALOGO.md` son útiles de verdad.

---

## 3. Qué está mal o es dudoso

Cada punto lleva su prueba y su gravedad (ALTA = cambia la conclusión; MEDIA = la debilita; BAJA = defecto de forma).

### 3.1 La ronda 6 («más potasio») no llegó a probar los modelos con más potasio — ALTA

- **Qué pretendía:** el ingeniero vio que con más potasio de tipo Shab (g_Kdr, la «conductancia de potasio de la zona») salían 2 disparos con 90 y **7 con 150** (`informes/ingenieria-junta-final.md` §1, tabla «pasivo recalculado»). La ronda 6 se abrió para eso: g_Kdr 60, 90, 150 y 250 (PLAN §14.49).
- **Qué pasó:** los 6 candidatos pasaron TODOS los filtros. Lo he comprobado en `banco/resultados/f3cand_r6_60_150.json`, `…_60_250.json`, `…_70_250.json`, `…_60_60.json`, `…_60_90.json`, `…_70_60.json`: todos con `"pasa": true`.
- **Quién fue a la final:** solo 60/90 y 60/60, es decir, **los de menos potasio.** Los eligió el desempate «umbral más cercano a −36 mV» (DIARIO 23/11 15:24 y 15:32). Las diferencias de umbral entre ellos son de décimas (−35,7 · −36,4 · −36,6 · −36,9 · −37,0), frente a un dato real cuya dispersión es de **7,9 mV**. El desempate decidió por ruido numérico.
- **Lo que se quedó sin correr:** en la propia malla de Seki, el 60/250 daba 37 disparos, el 70/250 daba 5 y el 60/150 daba 2 (campo `n` de `banco/resultados/m3_f2_malla_…_mr6_k250.json` y `…_k150.json`), frente a 1 de los dos finalistas. Eran justo los que podían disparar repetidamente.
- **Consecuencia:** el criterio de cierre («menos de la mitad de las semillas siguen disparando»: 0/180 y 23/240) se aplicó a los dos modelos equivocados. La frase de la entrega «esa vía ya se probó en la ronda 6 y no bastó» (`informes/ENTREGA-FULL.md`, punto 4) **no se sostiene**: se probó solo el extremo bajo.
- **Coste de haberlo hecho:** 8 simulaciones por modelo. La entrega dice que se usaron ≈ 410 de 450.
- **Aviso:** no afirmo que 150 o 250 funcionen (el ingeniero preveía una ráfaga demasiado apretada). Afirmo que no se sabe, y que la ronda se cerró sin mirarlo.

### 3.2 El filtro «pasivo posible» es mucho más estricto que los datos — ALTA

El filtro exige que el modelo, antes de disparar nada, reproduzca el voltaje de antes del escalón (−45,3 mV) y la subida (21,75 mV). Si no, el candidato queda «FUERA (pasivo imposible)». Tres problemas:

1. **Tolerancia de una milésima de milivoltio.** `motor3/full3.js:257` y `:280` exigen error ≤ 0,001 mV. La figura se lee con ± 0,36 mV por el grosor del trazo, y el propio voltaje de antes tiene un vaivén de 1,24 mV (`figuras/bm3C.md` §2). El equipo además declaró ± 1,5 mV de margen en la subida por la resistencia de la pipeta (PLAN §12.38).
2. **Un «salto» de centésimas descalifica.** Mensajes literales de candidatos eliminados:
   - `V antes SALTA de -45.30 a -45.30 mV` (varios en `banco/resultados/f3cand_r3c_*.json` y `f3cand_r4_d150_*.json`);
   - `ΔV SALTA de 21,77 a 21,70 mV`, que dejó fuera al finalista 60/90 de la ronda 6 (`banco/registros/fase3/final.md`, sección «Ronda 6»). El objetivo era 21,75.
   - Recuento mío sobre sus archivos: en `motor2/pasivo_f3/*.out`, de 114 eliminados por «salto», **41 saltan 0,5 mV o menos y 22 saltan 0,05 mV o menos.** En los candidatos del motor 3 (`f3cand_*.json`), 12 de 17.
3. **Se exige a la vez con 40, 50 Y 60 pA.** Esas tres corrientes representan la duda sobre UNA corriente real desconocida. Lo lógico es pedir que exista solución con alguna, o al menos con la central (50). Con la regla del equipo:
   - los 15 candidatos de la ronda 3c cayeron casi todos «a 40 pA» por quedarse a 0,5–1,25 mV de la subida (`ΔV ya es 20.50…21.23 < 21.75`), dentro del margen de ± 1,5 mV que el propio equipo había declarado;
   - al menos dos de ellos (`f3cand_r3c_ODowd_0_Wang_30_30.json` y `…_Wang_38_3.json`) **no tienen ningún fallo a 50 pA**, la corriente que el equipo toma como central. Nunca se corrieron en la 3C.
- **Consecuencia:** la frase central del equipo, «el conflicto es estructural: o el sodio se inactiva o el pasivo se hace imposible» (PLAN §14.39; lecciones L-12 y L-20), descansa en este filtro. Parte de esos «imposibles» lo son solo por la tolerancia y por exigir las tres corrientes.
- **Matiz honrado:** algunos saltos son grandes (60 de 114 pasan de 1,5 mV) y varios vienen de que la célula ya dispara antes del escalón; esos sí son rechazos legítimos. Lo que falta es haberlos separado.

### 3.3 La regla de puntuación no distingue un modelo bueno de uno malo — ALTA

- **Suelo de −4,1 por diana** (`banco/f3/puntuacion.js`, constante `SUELO`): dar 39 disparos cuesta lo mismo que dar 1. El matemático lo reconoce (`informes/matematicas-junta-final.md` §1).
- **Pesa más el castigo que el ajuste.** Con sus números: el motor 3 ajusta mejor (−33,74 frente a −36,26 sin la diana del reposo, `banco/registros/fase3/modelos_final_puntuacion.json`), pero paga 16,42 de penalización frente a 11,10. Acertar del todo el número de disparos vale como mucho ≈ 2,5 puntos (peso 0,6 × 4,1); haber buscado cuesta 5,3.
- **La diana del reposo (adenda 6) es asimétrica.** A la fase 1 no se le puntúa («reposo de construcción», `puntuacion.js`, línea de `d.reposo`); al motor 3 sí, y **acertando de lleno pierde 2,08 puntos** (es el máximo que da esa fórmula con ± 3 mV). Comprobado: `reposo: -2.081` en `modelos_final_sin-Seki_adenda6_puntuacion.json`; la fase 1 no tiene esa fila.
- **El criterio de entrega contradice al ganador.** PLAN §14.33 dice que si el ganador falla el número de disparos o el retraso «se abre otra ronda». La adenda 11 dice que la ronda 6 es «la última, pase lo que pase». Las dos reglas chocan, y se aplicó la que cierra.
- **Consecuencia:** «gana la fase 1» no significa nada sobre la neurona. Y la fase 1 es el motor de umbral de partida con A = 2: lo entregado es, en esencia, lo que había el 21/11.

### 3.4 Una alternativa clara sin explorar: la zona de disparo al otro lado del «cuello» — ALTA

*Esto es una hipótesis mía, con cuentas a mano y sin simular. La doy porque sale de los datos del propio equipo.*

- **El dato:** al poner la corriente, la neurona real sube ≈ 15 de los 21,7 mV en pocos milisegundos y el resto despacio (`figuras/bm3C.md` §2, D4: −29,5 mV a los 30 ms; PLAN §12.38: «+14–16 mV en ≈ 6 ms»). Eso es la firma de un soma pequeño unido al árbol grande por una resistencia alta, de unos 300 MΩ (15 mV / 50 pA).
- **Lo que hizo el equipo:** en el motor 2, esa resistencia alta se puso ENTRE la zona de disparo y el árbol, con la zona pegada al soma (51 MΩ, `motor2/parametros-full2.json`, `uniones`). El ingeniero avisa de que esa resistencia «hace de cuello… sin dato anatómico» (`informes/ingenieria-fase2.md:128`). Con ese orden, la zona ve los −23,6 mV del soma y el sodio se queda inactivado (queda un 6 % disponible): de ahí todo el «conflicto estructural».
- **El orden contrario** (soma — resistencia alta — zona — árbol) deja la zona del lado del árbol. Cuenta a mano con el sello de ≈ 1,5 GΩ: la zona estaría a ≈ −55 mV antes del escalón y a ≈ −45 mV durante él, no a −23,6. Ahí el sodio está disponible (≈ 70 % con la curva de O'Dowd) y la célula queda rozando el umbral: justo la situación en la que el ruido da disparos sueltos y escasos. También explicaría el retraso del primer disparo (el árbol sube despacio) y que el disparo llegue al soma atenuado a unos 30 mV.
- **El equipo lo tenía a mano y lo vetó.** Es el «parche P1: resistencia del tallo 150/300 MΩ» de `banco/examen/reglas/20261123-0027-director-biologo-parches-f3.md`. Se catalogó como parche «porque contradice el margen anatómico» (51 MΩ, sacado de los radios de FlyWire), nunca se corrió, y en el motor 3 «no aplica» (`informes/matematicas-fase3-regla.md:272`).
- **Por qué no es un parche:** la resistencia sale de un dato medido propio (la subida rápida, D4), no de la diana que se quiere arreglar. Es exactamente la «constante que une dos magnitudes» de `METODO.md` §2.2. Y los radios finos de FlyWire son poco fiables (la entrega lo admite: «por debajo de 0,1 µm»); la resistencia va con el radio al cuadrado.
- **Señal de que la anatomía «pura» falla:** el motor 3, con árbol pasivo uniforme, no reproduce esa subida (punto 3.5). El ingeniero lo sabía desde el diseño: «con la morfología real, el soma de la Full NO puede saltar deprisa… llega al 10–16 % a los 19 ms; la 3C dice ≈ 80 %» (`informes/ingenieria-motor3.md:27`). Según `METODO.md` §2.1, cuando teoría y experimento chocan manda el experimento; aquí mandó la anatomía.

### 3.5 «El motor 3 acierta lo lento y lo pasivo» está exagerado — MEDIA-ALTA

- **Lo que acierta es por construcción.** El voltaje de antes (D1) y la meseta (D3) se despejan a propósito con el sello y la fuga (`full3.js`, función `rPasivaPara`); el reposo lo fija el voltaje de la fuga (−63). No son predicciones.
- **Lo que sí es predicción pasiva, falla.** Valores de sus semillas (`banco/resultados/m3_f2c_…mr5R…p50_d1.71.json`, mismo modelo base r4 60/30):
  - a los 30 / 50 / 100 ms del escalón: modelo −36,6 / −34,1 / −30,8 mV; real −29,5 / −27,2 / −25,5;
  - 0,1 s después de quitar la corriente: modelo −36,8 mV; real −44,9;
  - en la puntuación, las tres dianas de subida (D4) y D15 a +0,1 s están en el suelo para el motor 3.
- **El disparo llega al soma con ≈ 0,9–1 mV**; el real mide 27,5–30,7 mV. En el protocolo de Seki, 0,12–0,14 mV (campo `altura` de las mallas), frente a ≈ 55 mV reales. Es un fallo de 30 a 400 veces en uno de los datos más seguros de la figura, y en la regla solo cuesta 2 puntos (D14, peso 0,5).
- **El retraso del primer disparo (0,20 s), su único acierto dinámico, probablemente sale de que el modelo sube demasiado despacio**, no del mecanismo real.
- **El borrador de correo a Wilson** (`informes/entrega-5-datos-y-pdf.md`) dice «our model reproduces the resting potential, the plateau and the latency of the first spike». Con lo anterior, yo no lo enviaría así.

### 3.6 Protocolo de la 3C: dos dudas grandes sin análisis de sensibilidad — MEDIA

- **Duración: 3 s o 6 s.** El pie de figura dice «3-s pulses» (`Barth-Maron_2023.txt:459`); la barra de tiempo da 6,0 s. El equipo usa 6 s y deja «el aviso abierto» (PLAN §10.3). La comprobación que citan es la barra de la Fig. 3B, que es otro panel con otra barra: no verifica la de la 3C. Si el pie tiene razón, TODOS los tiempos se dividen por dos (primer disparo a 0,085 s, ruido el doble de rápido, subida aún más brusca). Reescalar las dianas y repuntuar no cuesta ninguna simulación, y no se hizo. Además, la entrega escribe «≈ 5,8 s» cuando su lectura cerrada es 6,00 s.
- **Corriente: desconocida.** La 3C de la Full no está rotulada; 50 pA es una suposición por analogía con las Patchy. Bien declarado, pero ver 3.2 (la duda se convirtió en triple exigencia).
- **La neurona se registró dentro del cerebro vivo**, con la red funcionando («whole-cell in vivo», `Barth-Maron_2023.txt:1657`). El equipo la simula «aislada + ruido». El ruido ajustado necesita un potencial de inversión de −101,8 mV (por debajo del potasio, −97,9), y en varios modelos se va a −300 «borde» (`banco/registros/fase3/final.md`, «Reposo libre y E_n»). Eso indica que el modelo de ruido no es físico. Los disparos tardíos de la figura tienen pinta de salir de ese ruido de red; la hipótesis de red (H10) se descartó con un cálculo de sucesos independientes (`informes/FINAL.md`), no con una simulación.
- **Fue Alberto, no el equipo, quien detectó** que la célula solo pasaba 8 s a −45 mV antes del escalón, sin llegar al equilibrio (PLAN §13.27). Es un fallo de «replicar el protocolo exacto» que el revisor no había visto.

### 3.7 Vías descartadas con muy poca prueba — MEDIA

- **Sodio a lo largo de las neuritas** (ronda 5, variante C), la vía natural para que el disparo llegue grande al soma: se probaron **8 puntos, todos con la misma densidad que la zona**, y se cortó «tras 2 imposibles seguidos» (`banco/resultados/…primarias_conductoras_mr5C_k*.json`; `final.md`, «Ronda 5»). No se probaron densidades menores (10–30 %).
- **Inactivación lenta más lenta (τ 10 s)**, propuesta por el biólogo y dentro de un margen ya declarado: «NO se prueba» sobre el mejor motor 3 (PLAN §14.49). Costaba 8 simulaciones.
- **Curvas del sodio tomadas como intocables.** Vienen de huevos de rana (Wang, Olson) y de neuronas embrionarias en cultivo, una sola célula (O'Dowd; `motor2/parametros-full2.json`, `_fuente` de `para`). Entre esos sistemas y una neurona adulta, desplazamientos de 5–10 mV son corrientes. Se trataron como dato fijo y mover la inactivación quedó «prohibido como parche».
- **Los 5 parches autorizados nunca se usaron,** aunque la regla los permitía cuando el ganador tuviera dianas fuera (y las tenía casi todas).

### 3.8 Seki como vara de calibrar — MEDIA

- La célula de Seki no es la Full (el equipo lo llama «el supuesto más frágil», `informes/FINAL.md`).
- Con la zona distal, la anchura del disparo no se puede medir y su término va al suelo, así que **todos los puntos empatan** y decide el desempate (PLAN §14.44). Es decir, la selección de finalistas de las rondas 4 y 6 la hizo una regla improvisada «viendo el empate», no los datos.
- La conductancia A (g_r) acabó en el borde de su lista (4) y «no se amplía».

### 3.9 La prueba en la red no informa de nada — MEDIA

- En la red, el motor 3 está a ≈ −36 mV «en reposo» (`banco/registros/fase3/x4.md`); la Full real reposa a ≈ −60 (Fig. S2A). Y la Full que ya usa el motor real dispara a 26–46 Hz en reposo cuando debería estar callada. **Es la red la que empuja de más a la Full.**
- Recomendar la fase 1 «porque en la red tiene el mismo patrón de fallos que la Full actual» es recomendar no cambiar nada. Ninguna neurona, ni una perfecta, se portará bien en esa red hasta arreglar esa entrada.

### 3.10 Defectos de forma — BAJA

- **Archivo de puntuación pisado.** `banco/registros/fase3/modelos_final_adenda6_puntuacion.json` da al mejor motor 3 −54,26, y el informe dice −52,24. La causa probable: la corrida de sensibilidad (reposo −74,8) se guarda con el mismo nombre (`puntuacion.js`, variable `sal`, que solo mira si hay reposo). El número del informe es coherente con el resto; el archivo en disco no es el que decide.
- **Se pide a Alberto un artículo que ya está en la biblioteca.** Gouwens y Wilson 2009 está entero en `~/proyectos/mosca-lecturas/texto/Gouwens_Wilson_2009.txt` (76 KB, versión de PMC), con la dirección de correo de Wilson que el borrador dice que «falta».
- **Dos adendas duplicadas** escritas a la vez por director y matemático, dos veces (PLAN §14.15 y §14.51).
- **El examen sellado se abrió antes de tiempo** por el matemático (lección L-09).

### 3.11 Proceso: mucha burocracia y revisión de forma, poca de fondo — MEDIA

- 62 revisiones y 28 archivos de reglas solo en la fase 3, en unos dos días y medio de trabajo real (21–23/11 y 26/11).
- El revisor aprobó la ronda 6 **un minuto después** de escribirse la regla (DIARIO 23/11: 15:17 adenda, 15:18 «OK REVISOR»). Comprobó que estaba escrita antes, la penalización y la huella; no que el desempate mandaría a la final lo contrario de lo que la ronda buscaba (3.1).
- El equipo se impuso a sí mismo un tope de simulaciones y un «última ronda pase lo que pase» que la orden de Alberto (MISION §11: «rendirse no es una opción… otro motor, y otro») no pedía.

### ¿Inventaron algo? ¿Se desviaron?

- **Inventar: no.** No he encontrado ningún dato sin origen.
- **Rendirse antes de tiempo: sí, en parte** (3.1, 3.7), y por cumplir sus propias reglas, no por dejadez.
- **Desviarse del encargo: sí, en el espíritu.** El encargo era «la mejor neurona posible»; el equipo acabó optimizando «la que gana con la regla congelada», y la regla no mide parecido (3.3).

---

## 4. Diagnóstico: por qué no funciona la neurona

Por orden de importancia, según lo que he podido comprobar:

1. **La zona de disparo está en el lado equivocado de la resistencia que separa el soma del árbol** (3.4). Puesta junto al soma, ve −23,6 mV durante 6 s y el sodio se inactiva: de ahí salen los dos fallos opuestos que se repiten en los tres motores (o no dispara, o dispara al instante). Es mi hipótesis principal y **no está simulada**: hay que probarla.
2. **El método cerró puertas que la física dejaba abiertas.** El filtro pasivo (3.2) y el desempate por Seki (3.1, 3.8) eliminaron o apartaron precisamente los candidatos que podían disparar varias veces.
3. **Se pidió a un solo trazo más de lo que puede dar.** Una célula, una corriente desconocida, una duración dudosa, un estado de partida deducido (el sello), y registrada en vivo. Con eso no se pueden exigir milésimas ni 16 dianas con verosimilitud; sí un patrón (pocos disparos, retraso, pausa, tardíos, meseta plana).
4. **El ruido es parte del mecanismo y está mal modelado.** Los disparos tardíos reales probablemente los dispara la red; el modelo usa un ruido genérico con parámetros no físicos (3.6).
5. **Los canales de sodio están prestados** de preparaciones muy distintas y se trataron como exactos (3.7).

Lo que NO creo que sea la causa: errores gordos de programación. No he encontrado ninguno en unidades ni en ecuaciones en lo que he leído (`puntuacion.js`, `full3.js` en su parte pasiva, la tabla de canales). El problema es de planteamiento y de reglas, no de código. (No he auditado línea a línea el integrador ni el motor de la fase 1.)

---

## 5. ¿Merece la pena volver a mandar al equipo, o hay algo mejor?

**Sí merece la pena, pero no «el mismo equipo otra vez con más rondas».** Propongo una campaña corta y dirigida, con cuatro experimentos concretos en este orden. Casi todo corre en el modelo ligero de 3 compartimentos (segundos por simulación, no una hora).

1. **Cambiar el orden en el motor 2** (soma — resistencia alta — zona — árbol), con la resistencia calibrada SOLO con la subida rápida (D4) y sin mirar los disparos. Predicción escrita antes: zona a ≈ −45 mV en la meseta, primer disparo retrasado, pocos disparos sueltos, disparo de ≈ 25–35 mV en el soma. Si falla, se descarta con datos y se ha perdido una tarde.
2. **Correr lo que se dejó sin correr:** los tres candidatos de la ronda 6 con más potasio (60/150, 60/250, 70/250) y los dos de la ronda 3c que tienen pasivo a 50 pA. Unas 40 simulaciones.
3. **Repetir el filtro pasivo con tolerancia realista** (± 0,4 mV en el voltaje de antes, ± 1,5 mV en la subida, y bastando una de las tres corrientes) sobre los 175 «imposibles», sin simular nada nuevo, para ver cuántos resucitan.
4. **Sensibilidad de la duración (3 s frente a 6 s):** reescalar las dianas y repuntuar. Cero simulaciones.

**En paralelo, lo que de verdad lo resolvería: escribir al laboratorio de Wilson.** La lista de datos del biólogo (`informes/biologia-junta-final.md`) es buena. Corregiría el correo (3.5) y pondría primero las dos preguntas baratas de contestar: cuánta corriente y cuánto duró el escalón de la 3C, y si usaron corriente de mantenimiento.

**Una alternativa a considerar** si lo que te importa es la red: la función de la Full en el lóbulo es su respuesta al olor (ráfaga breve y luego silencio con el voltaje alto, Fig. 3B y S2A, con disparos de 10–20 mV). Ese comportamiento tiene dos células y varios ensayos, y es lo que la red necesita. Puede ser mejor diana principal que un único escalón de corriente desconocida. Y antes de integrar ninguna Full, hay que arreglar la entrada de la red que la tiene a −36 mV en reposo (3.9).

**Lo que no haría:** integrar la fase 1 «como entrega». No cambia nada respecto a lo que hay.

---

## 6. Cómo mejoraría al equipo

**Reglas**

1. **Tolerancias = error del dato.** Ningún filtro puede ser más fino que la incertidumbre de la medida que comprueba. Toda exigencia lleva su ± escrito.
2. **Una incógnita del experimento no se convierte en tres exigencias.** Si la corriente es 40, 50 o 60, basta con que el modelo funcione con una; se informa con cuál.
3. **Puntuación por bandas, no por verosimilitud con suelo.** Para cada diana: dentro / cerca / lejos, con la distancia en unidades del error real. Y una tabla, no un único número. Sin penalización por «haber buscado» mientras ningún modelo acierte: esa penalización es para elegir entre modelos buenos, no entre malos.
4. **Redefinir «parche».** Calibrar un parámetro con un dato medido distinto de la diana que se quiere arreglar NO es parche (caso del cuello y D4). Parche es ajustar con la propia diana.
5. **Prohibido el «última ronda pase lo que pase» y los topes autoimpuestos.** El cierre lo decide una lista: «¿queda algún candidato que pasa los filtros sin correr? ¿alguna vía descartada con menos de N puntos?». Si la respuesta es sí, no se cierra.
6. **Los desempates no pueden usar diferencias menores que el error del dato.** Si empatan, van todos a la final o se sortea.
7. **Cada ronda declara su pregunta, y el revisor comprueba al final que los modelos corridos la contestan.**

**Roles**

8. **Menos agentes y menos papel.** Para esto bastan cuatro: director, un modelador (ingeniero + técnico), un lector-biólogo y un revisor. Ocho especialistas producen duplicados (dos adendas iguales, dos veces) y 62 revisiones.
9. **Un «abogado del diablo» de física,** distinto del revisor de procedimiento. Su única tarea: ante cada «es imposible» o «no hay candidatos», buscar por qué podría ser un artefacto de la regla. Nadie del equipo tenía ese encargo.
10. **El revisor revisa el fondo, no solo la forma.** Un visto bueno en un minuto no es una revisión. Lista mínima: ¿la tolerancia es razonable?, ¿los finalistas contestan la pregunta?, ¿la conclusión se sigue de los números?

**Método**

11. **Primero el modelo más simple que pueda fallar deprisa.** Las ideas estructurales (dónde va la zona, qué orden de compartimentos) se prueban en el modelo de 3 compartimentos en segundos, antes de montar un árbol de 177 tramos a una hora por tanda.
12. **Cuando dato y anatomía chocan, manda el dato** (ya está en `METODO.md` §2.1; no se aplicó con la subida rápida).
13. **Mirar las trazas, no solo las tablas.** Cada modelo finalista debería entregarse con su dibujo superpuesto a la 3C. Un vistazo habría mostrado que el motor 3 sube despacio y que sus disparos no se ven en el soma.
14. **Antes de pedir un PDF a Alberto, buscar en `~/proyectos/mosca-lecturas/texto/`.**
15. **Los informes separan «acierta por construcción» de «acierta como predicción».**

---

## Qué parte del trabajo es aprovechable

| Qué | Dónde | Para qué sirve |
|---|---|---|
| Lectura de la 3C y de Seki | `figuras/bm3C.*`, `figuras/seki2*` | Dianas fiables (con la duda 3 s/6 s) |
| Modelo de 3 compartimentos con canales | `motor2/full2.js`, `motor2/parametros-full2.json` | Base para el experimento 1 de la sección 5 |
| Árbol de FlyWire reducido | `motor3/arbol-7178.json`, `motor3/reducir.js`, `motor3/full3.js` | Comprobar después lo que funcione en el modelo simple |
| Banco y cola de simulaciones | `banco/f2/`, `banco/f3/`, `banco/turno.sh` | Tal cual, cambiando la puntuación |
| Lecturas de artículos | `lecturas/*.md` | Fuentes de canales y protocolos |
| Diagnóstico del bloqueo por despolarización | `informes/ingenieria-junta-final.md` | Punto de partida del siguiente intento |
| Lecciones y catálogo | `LECCIONES.md`, `CATALOGO.md` | Evitar repetir lo ya probado (revisando L-12 y L-20 a la luz de 3.2) |
| Arreglo del motor real (B y E) | `informes/tecnico-motor-real-f3.md` §7 | Independiente de todo lo anterior; se puede aplicar |

## Límites de esta auditoría

- No he simulado nada: mi hipótesis principal (3.4) son cuentas a mano.
- No he revisado línea a línea el integrador ni el motor de la fase 1, ni las rondas de la fase 1 (H7–H13) en detalle.
- No he comprobado las curvas de canales contra los artículos originales.
- El recuento de «saltos» (3.2) es sobre los archivos que quedan en disco; puede no coincidir exactamente con los 194 casos del PLAN §14.21.
