# Segunda revisión externa · 03 · Juez ingeniero (modelos de neurona, canales iónicos, simulación de redes) · 28/11/2026

*Solo lectura sobre el trabajo del equipo. No he tocado el motor real, la red real ni nada del equipo. He hecho cuentas ligeras (`nice`, `timeout`): las curvas de los canales, un recuento de sinapsis del conectoma y lecturas de los archivos de resultados. Intenté una simulación de una sola célula y no la terminé: en este servidor, montar la célula y simular 1 s no acabó en 120 s. La dejo preparada para el PC. Rutas relativas a `fly/fusion/ln/equipo/`.*

**Guiones míos** (en `revision-externa-2/`):
- `03-juez-ingeniero-entradas.js`: cuenta las sinapsis de entrada de las 4 Full en el conectoma que se simula. Ejecutado.
- `03-juez-ingeniero-3c45.js`: la 3C partiendo de −45 mV. **No ejecutado**; es para el PC.

**Siglas y nombres**
- **Full**: la neurona lLN2F_b, una LN de GABA (inhibidora) del lóbulo antenal. Hay 4 en la red: 7178, 58146, 110077 y 115447.
- **LN**: neurona local. **PN**: neurona de proyección. **ORN**: neurona receptora del olor. **il3LN6**: LN de GABA gigante, con ramas en los dos lóbulos.
- **3C**: Fig. 3C de Barth-Maron 2023, el registro de una Full con un escalón de corriente (8 disparos en 6 s).
- **S2A**: Fig. S2A del mismo artículo, dos Full respondiendo a un olor.
- **Salman**: registros públicos de 7 Full y 8 il3LN6 de otro laboratorio.
- **R**: resistencia de entrada medida en el soma (cuerpo de la neurona). **Rm**: resistencia de la membrana por unidad de superficie.
- **τ**: constante de tiempo. **E_fuga**: voltaje hacia el que empuja la fuga pasiva de la membrana.
- **Para**: el canal de sodio de la mosca. Tiene tres compuertas:
  - **m**: activación;
  - **h**: inactivación rápida;
  - **s**: inactivación lenta, con dos partes: **s1**, que entra en ≈ 0,16 s, y **s2**, que entra en ≈ 3,6 s.
- **h∞ / s∞**: fracción del sodio no inactivado cuando el voltaje se mantiene fijo. **Disponibilidad**: h∞ × s∞, la fracción del sodio que puede abrirse.
- **TEH1**: subunidad auxiliar que, en ovocito, mueve s∞ de Para hacia voltajes más negativos (Wang 2013). El modelo entregado usa esa s∞ (centro −60,2 mV) en lugar de la de Para sola (−44,5 mV).
- **g_Na / Kdr**: densidad de los canales de sodio y de potasio de la zona de disparo, en nS/pF. Con Cm = 1 µF/cm², 1 nS/pF = 1 mS/cm².
- **ΔV**: comparar cuánto sube el voltaje, en vez de a qué voltaje llega.
- **A1–A4**: exigencias en la red:
  - A1: callada en reposo;
  - A2: pico de 82–100 disparos/s con olor;
  - A3: respuesta que se mantiene;
  - A4: el resto de la red no empeora.
- **X4**: el estímulo de prueba (todos los glomérulos a su tasa espontánea + 62 Hz).
- **D13**: desviación del voltaje de la Full real antes del escalón de la 3C (1,21–1,24 mV).
- **Freno presináptico**: regla del motor por la que el GABA de las LN reduce lo que liberan los ORN.
- **Copia**: la copia de la red con la que trabaja el equipo.

---

## 1. Resumen en 10 líneas, sin tecnicismos

1. El equipo ha trabajado con orden y con honradez. Los números de la entrega salen de sus archivos, y la Full entregada es, bit a bit, la que probaron.
2. La neurona entregada está callada en reposo, y eso es un avance real. Pero se comporta como un interruptor: o da una ráfaga de unos 150 disparos/s durante 0,1 s, o no da nada.
3. Por eso el «pico medio dentro de la banda» sale de mezclar células que callan con células que se pasan. La célula que casi nunca responde recibe un 15 % menos de excitación que las otras, según el conectoma. El modelo convierte esa pequeña diferencia en un «todo o nada».
4. La pieza central del modelo, la inactivación lenta del sodio tipo TEH1, hace que todo dependa muchísimo del voltaje de reposo: 3 mV de diferencia cambian en un 20 % el sodio disponible.
5. Esa misma pieza corta la ráfaga a los 0,1 s. El equipo atribuye ese corte a la red, pero es en buena parte de la neurona. Aunque llegara la excitación sostenida que falta, este modelo no la convertiría en disparos.
6. La resistencia de 200 MΩ convive con una «fuga de la pipeta» que solo se pone para imitar a Salman y que empuja hacia el reposo. Una fuga de pipeta de verdad empujaría hacia 0 mV. Es una pieza que no es físicamente coherente.
7. La red tiene sus propios fallos: neuronas inhibidoras que disparan de más, y un equilibrio que se sostiene porque un error compensa a otro. Con la red así, ninguna Full callada puede cumplir A4. Eso no es culpa de la Full.
8. Rebajar a 0,4 la entrada de las LN excitadoras a la Full no está bien justificado: el dato con el que se calibra no distingue entre ese peso y la resistencia. Hacen bien en no aplicarlo.
9. Se puede aceptar como entrega **provisional**, para trabajar en la copia. No debe ir a la red real.
10. Merece la pena otra tanda corta, centrada en la física de la neurona: una membrana con resistencia distinta según la zona, una inactivación del sodio que no sea un «interruptor» y respuestas graduadas por célula. Los arreglos de la red, para una misión aparte.

---

## 2. Qué veo bien

| # | Qué | Prueba |
|---|---|---|
| B1 | **La integración está bien hecha y verificada.** `integrar.js` comprueba que el candidato no toca nada que no sea Full (`comprobarSoloFull`). Además, la Full entregada es idéntica a la probada: misma tabla compilada y traza de 600 ms igual bit a bit, también en las dos alternativas. | `entrega/full-v2/pruebas/igual_entrega.log` |
| B2 | **La red de referencia no cambió al cambiar el motor de la copia.** Lo he comprobado yo: las dos corridas «red-actual» con olor de 2 s y semilla 12345, una con cada versión del motor (0b70ce9b y e225872f), tienen tiempos de disparo, voltaje de la 7178 e histogramas idénticos. | `banco/resultados/integrar_red-actual_o2000_s12345_20261126-211918-666a5d.json` frente a `…_20261127-031237-18cff3.json` |
| B3 | **El análisis del árbol pasivo es de ingeniería seria.** Hay una tabla de R frente a forma de subida, con Ri y Cm como sensibilidad. Se detectó y corrigió una superficie inflada (75 772 → 49 768 µm²). Se comprobó con la capacidad total de Salman (≈ 370 pF frente a 383–498). Se vio que la R y la τ de Salman no caben a la vez con una Rm uniforme. | `informes/ingenieria-choque-R.md` §4.1–§4.4 |
| B4 | **El «amperímetro» de la 7178 en la red es el diagnóstico correcto.** Separa la corriente que llega por cada fuente (ORN, PN, LN excitadoras e inhibidoras). Muestra que la meseta que falta es de excitación (≈ +45 pA), no de inhibición. | `informes/ingenieria-a3.md` §11 |
| B5 | **El mecanismo del freno presináptico está bien encontrado.** Las LN de GABA sobreexcitadas sostienen un freno que, sin ellas, se suelta. Se demostró quitando y poniendo la pieza: con el freno fijado, la red no se desinhibe. | `informes/ingenieria-familia-red.md` §5 |
| B6 | **Trazabilidad.** Cada corrida guarda la huella del código, del motor y de los parámetros, y un manifiesto con las variables de entorno. Gracias a eso he podido verificar las cosas de este informe. | `banco/manifiestos/*.json` |
| B7 | **Fallos dichos con frases acotadas y sin «no se puede».** | `RESULTADO.md`, «Qué no ha salido» |

---

## 3. Qué veo mal o dudoso, por gravedad

### M1 · ALTA. La Full del modelo es un interruptor: A2 se cumple por la fracción de células que responden, no por la frecuencia

**Datos que he sacado yo** de los 17 archivos `banco/resultados/integrar_v6t_R200_na60_k150_o2000_s*.json`:
- Cuando una Full responde, da **13–24 disparos entre los 23 y los 140 ms**, es decir, ≈ 150–250 disparos/s dentro de la ráfaga. Cuando no responde, da **0**. No hay casos intermedios.
- La ráfaga acaba casi siempre en el mismo sitio: **109–142 ms** en todas las semillas y células.
- Entre los 0,3 y los 2 s, la 7178 se queda a **−59,4 mV**, solo ≈ +3 mV sobre su voltaje al empezar el olor (≈ −62). La Full real de la S2A sube +14,5 mV.

**Por qué calla siempre la misma.** Lo he contado en el conectoma de uso (`03-juez-ingeniero-entradas.js`):

| Full | Sinapsis de ORN | De PN | De LN excitadoras | De LN inhibidoras | Excitación total | Excitación / inhibición | Calla en (Fable) |
|---|---|---|---|---|---|---|---|
| 7178 | 3923 | 887 | 2072 | 2451 | 6882 | 2,81 | 4 de 20 |
| 58146 | 4333 | 756 | 2165 | 2115 | 7254 | 3,43 | 4 de 20 |
| 110077 | 4195 | 879 | 2157 | 2170 | 7231 | 3,33 | 1 de 20 |
| **115447** | **3353** | 804 | **1833** | 2445 | **5990** | **2,45** | **18 de 20** |

- La 115447 recibe **un 13–17 % menos de excitación**, con la misma inhibición.
- Una neurona con respuesta graduada daría con eso un 15–30 % menos de disparos. El modelo, en cambio, da 0 frente a 150.
- La conclusión es que **la clase de excitabilidad del modelo es la equivocada**: tiene un umbral alto (≈ −22 mV en el soma) y la respuesta al olor es un transitorio que lo roza.
- Consecuencia: la media de A2 ≈ (fracción que responde) × 150 Hz. Al elegir g_Na 60 mirando A2 se ha ajustado esa fracción, no la frecuencia. Ese número no se puede identificar así y no aguanta un cambio pequeño en la red: con las sinapsis de 1–4 añadidas responden las 4 y la media sube a 130 Hz (P2-75).
- Coincido con Fable (5.1), y añado el mecanismo y la cifra de entrada.

### M2 · ALTA. La pieza central (TEH1 solo en s∞) es la que corta la ráfaga, hace el modelo hipersensible al reposo y es incompatible con la 3C en voltaje real

**Cómo está montada.**
- La disponibilidad de Para es h × (0,81·s1 + 0,19·s2).
- s1 y s2 tienen las dos la s∞ de TEH1 (−60,2 mV, pendiente 5).
- La entrada de s1 es de **161 ms**. Sale de una regla de escala (0,23 s × 3,58/5,1), sin medida propia ⚪, y no depende del voltaje (`motor2/full2.js:484-485`; `motor2/parametros-full2.json`, s1).
- La h es la de O'Dowd, medida en otra preparación (híbrido declarado ⚪, P2-51).

**Cuentas directas con esas curvas** (sin simular):

| V (mV) | h∞ (O'Dowd) | s∞ TEH1 | **Disponible con TEH1** | Disponible con Para sola (s∞ Wang) |
|---|---|---|---|---|
| −65 (reposo del modelo) | 0,985 | 0,72 | **0,71** | 0,96 |
| −61,8 (reposo de R2 en la 3C) | 0,974 | 0,58 | **0,56** | 0,93 |
| −59,4 (la 7178 con olor, 0,3–2 s) | ≈ 0,96 | ≈ 0,46 | **≈ 0,44** | ≈ 0,90 |
| −47,5 (meseta real de la S2A sobre −62) | 0,78 | 0,073 | **0,057** | 0,49 |
| −45,3 (antes del escalón real de la 3C) | 0,71 | 0,048 | **0,034** | 0,38 |
| −43 (meseta del modelo en la 3C, en ΔV) | 0,62 | 0,031 | **0,019** | 0,27 |
| −24 (meseta real de la 3C) | 0,065 | 0,0007 | **0,00005** | 0,002 |

**Qué se deduce.**
1. **Hipersensibilidad al reposo.** Pasar de −65 a −61,8 mV (el desfase D17_v que se declara «fijo») quita un 21 % del sodio. El margen declarado del reposo (−67…−60) cubre de 0,79 a 0,47: un factor 1,7, del tamaño de pasar de g_Na 30 a 60. **g_Na y el reposo no se pueden separar.** El «5 de 6» de la 3C y A2 dependen de un reposo que se calibró con Salman, la misma preparación cuya R se considera dañada (ver M3).
2. **La ráfaga la corta s1, no solo la red.** Con la ráfaga a −35/−45 mV, s∞ ≈ 0, y s1 cae con τ 161 ms. Eso coincide con el fin de ráfaga a 109–142 ms, igual en todas las semillas (M1). El equipo escribe que «A3 es, sobre todo, de la entrada» (`ingenieria-a3.md` §3 y §14), pero la tabla dice otra cosa: **si llegara la meseta real (+14,5 mV, unos −47 mV), el modelo tendría un 6 % del sodio y no daría la cola de disparos que pide A3.** Lo que falta no es solo entrada: con TEH1, A3 tampoco sale con la entrada buena. Esto no lo dice ni la entrega ni Fable.
3. **La 3C en voltaje real es imposible para este modelo, y no hace falta simularlo.** A −24 mV queda un 0,005 % del sodio. Coincido con Fable (5.2) en el diagnóstico. Discrepo en que haga falta gastar simulaciones para «ver si TEH1 sobrevive»: no sobrevive en voltaje absoluto. La pregunta útil es otra: **¿cuál de las dos lecturas es la física?**
   - Comparar en ΔV es lo mismo que suponer que, en la célula de la 3C, todas las curvas están desplazadas ≈ +20 mV respecto al modelo, o que el registro está desplazado. Es decir, la célula de la 3C sería anómala.
   - El propio equipo lo apoya en parte: a −45 mV la célula se habría excluido con el criterio de Salman (`biologia-veto-pasivo.md` §3), y la S2A, del mismo artículo, reposa a −60/−62.
   - Si la célula de la 3C es anómala, **no debería ser la referencia que elige la pieza central** (TEH1 se eligió «mirando la 3C»: forma de ráfaga y silencio).
   - Y la forma tampoco cuadra: el modelo da 24 disparos en 0,2 s y luego calla; la real da 8 repartidos en 6 s, 4 de ellos después del primer segundo. Ese reparto irregular, con una meseta de ruido de 1,7 mV, es el de una célula **justo bajo el umbral que dispara por el ruido**. No es el de una ráfaga que se apaga por inactivación.
   - En mi revisión anterior recomendé desplazar las curvas a la derecha, en voltaje absoluto. El equipo cambió a ΔV y desplazó a la izquierda (P2-46). Dentro de su marco es coherente; el problema es que ese marco descansa sobre una sola célula sospechosa.

### M3 · ALTA. El pasivo: R 200 MΩ y una «fuga de pipeta» que no se comporta como una fuga de pipeta

- La R de Salman (34–116 MΩ, mediana 46) se explica con una conductancia extra en el soma, puesta solo en el protocolo de Salman (P2-38).
- En el código esa conductancia va **hacia E_fuga**, es decir, hacia ≈ −65 mV (`motor3/full3.js:92-93`: «conductancia EXTRA solo en el soma, hacia E_fuga»).
- Una fuga de pipeta o un daño de membrana empujan hacia ≈ 0 mV. Para bajar 200 MΩ a 46 hacen falta ≈ 16,7 nS. Con 16,7 nS hacia 0 mV y la célula a −65 con ≈ 5 nS, el reposo quedaría en **≈ −15 mV**. Salman mide −54 sin corregir, unos −67 corregidos.
- Por tanto, **la hipótesis «pipeta» no cuadra con el reposo de Salman**. Solo cuadra una conductancia que lleve al reposo, y eso es una propiedad de la membrana de la célula, no un artefacto.
- Esa hipótesis tiene nombre en el propio equipo: la «Rm no uniforme» (soma y tronco más permeables), que el ingeniero propuso y no se corrió (`ingenieria-choque-R.md` §4.5 punto 3; PLAN-2 l. 189 y 208). Explica a la vez:
  - la R baja y la fase rápida de ≈ 4 ms de Salman;
  - su cola lenta de ≈ 41 ms;
  - y la subida de la 3C «en dos tiempos», que el mismo informe anota (§2, «una subida más rápida y una cola más lenta»).
- **Por qué es grave.** La R es el número que más pesa en lo que mira la red:
  - A1, porque con más R el ruido sináptico despolariza más;
  - D13 y el × 0,4 (M5);
  - y el «interruptor» de M1.

  Con una Rm no uniforme, la R vista desde el soma en la red bajaría hacia 50–120 MΩ. Eso cambia A1, el ruido y la fuerza del transitorio a la vez. Es la primera variante física que debió probarse, antes que V8 o V9.

### M4 · MEDIA. La red: A4 no puede juzgar a la Full, y la familia GABA no era tarea de la Full

- **A4-5 no se puede cumplir con ninguna Full callada.** Con las 4 Full pasivas o calladas, las LN en reposo dan 7,1–7,8 Hz en 10 corridas (`ingenieria-familia-red.md` §2), frente a un tope de 7,4 y 6,04 en la red de hoy.
  - En la red de hoy, A4 se cumple porque la Full actual dispara a 42 Hz en reposo y aporta freno.
  - A1 y A4-5 son incompatibles en esta copia, sea cual sea la Full. **Que A4 falle no es una prueba contra la Full entregada.** La entrega lo intuye («con cualquier Full que calle»), pero lo presenta como un fallo del candidato.
- **El freno presináptico.**
  - En el código, p = max(0,07; 4,6 / max(tasa, 1)). La tasa es la media, **ponderada por número de sinapsis**, de las LN inhibidoras que contactan con **cada** receptor, con los pesos del conectoma completo (`motor2/flybrain-real.js:794-796` y `833-836`; `motor2/datos_red/opciones_al.js:15-20`).
  - El informe la describe como «media de TODAS las LN de GABA, cada una con peso 1» (`ingenieria-familia-red.md:49`). La tabla de p (0,66 → 1,36) es, por tanto, una aproximación, no la cifra del motor. Con la il3LN6 a 105 Hz y muchas sinapsis sobre los receptores, su peso real puede ser mayor que en la media simple.
  - **La regla quiere p = 1 en el reposo real**: el peso de 0,99 pA de Kazama se midió con la inhibición de reposo presente. La copia funciona con p ≈ 0,66. Es decir, en reposo los ORN liberan un tercio menos de lo calibrado. Eso enmascara un exceso de excitación ORN→PN de al menos × 1,4, que el equipo encontró (§5–§7) y no pudo localizar.
- **Mi lectura.** El defecto de fondo parece el mismo que tenía la Full: una membrana genérica (R ≈ 1200 MΩ) en LN grandes. La il3LN6 a 105 Hz es el síntoma. Con R × 0,17 baja a 18–22 Hz.
  - Arreglarlo exige recalibrar a la vez el resto de la red: el freno, la excitación ORN→PN y las propiedades de las PN. **Es una misión de red, no de la Full.**
  - Fable propone buscar un factor intermedio que deje el freno «neutro» (≈ 4,6 Hz). Yo no lo haría: sería ajustar un parámetro para que dos errores se sigan compensando. Calibraría con el dato (Chou ≈ 10 Hz para las pan-glomerulares) y arreglaría la pieza que sobra.
- **La familia GABA, cerrada con 2 de 10.** El diagnóstico se sostiene: el fallo viene del freno, no de cuánto se calman esas LN, y por eso un segundo valor no cambiaría la conclusión. Que se cerrara con 2 simulaciones es defendible como diagnóstico. Lo que no se sostiene es la frase «la red NO se propone» sin un encargo de red con dueño.

### M5 · MEDIA. El × 0,4 de `propuesta-red.md` calibra una mezcla de cosas

- El dato D13 (1,21 mV) es la desviación del voltaje antes del escalón en **una** célula, la de la 3C. Tiene tres límites:
  1. **Se leyó con el grosor del trazo:** la pluma mide 0,72 mV × 57 ms (`figuras/bm3C.md` §1) y suaviza el ruido, así que lo subestima.
  2. **La célula estaba a −45 mV**, probablemente dañada (M2), con R y fuerzas impulsoras distintas.
  3. **No distingue peso de R:** la desviación del voltaje crece con el peso de las sinapsis y con la R. Con una Rm no uniforme (M3), los 4,38 mV del modelo bajarían sin tocar ninguna sinapsis.
- Es un cambio **solo en un tipo de sinapsis** (ALLN(+) → lLN2F_b, 166 conexiones) y quita ≈ 1/3 de la señal de olor.
- **Coincido con no aplicarlo a la red real.** Tampoco lo usaría como «configuración de trabajo» sin antes probar la Rm no uniforme.

### M6 · MEDIA. La il3LN6 a 105 Hz frente a ≈ 0 en Salman

- Que 7 de 8 il3LN6 no disparen en el soma ni llevadas a −5 mV indica que su soma no ve los disparos: o no los tiene, o nacen lejos (`informes/investigador-il3ln6.md` §0). **Esa tasa es una cota baja del soma, no la tasa de la célula.**
- Coincido con Fable (5.5). Para calibrar usaría Chou 2010 (≈ 10 Hz 🟡). Aun así, 105 Hz en una LN gigante con membrana genérica es casi seguro excesivo (M4).

### M7 · MEDIA-BAJA. La integración: buena, pero no está lista para la red real

1. **Lo que no queda en el archivo de resultado.** Las opciones de entorno `CANS_LN_SUELO`, `CANS_LN_TAU` y `CANS_LN_F` se aplican dentro de `construirRed` (`integrar.js:120-122`), antes de la foto de opciones. Por eso no aparecen ni en `info` ni en `opciones_red_cambiadas`. El nombre del archivo (`integrar.js:266`) tampoco lleva ninguna opción. Ejemplo:
   - `integrar_red-actual_o1000_s12345_20261127-222604-22fdcb.json` se llama como una corrida normal;
   - pero lleva K_LNEXC_FULL 0,4 y suelo 0,10. El suelo solo consta en su manifiesto.

   Lo detecté porque su reposo de las LN (5,77 Hz) no cuadraba con el de las demás (6,08). Quien lea solo `banco/resultados/` se puede equivocar.
2. **La entrega no es autónoma.** `entrega/full-v2/full.js` depende de `candidatos/v6/v6.js`, que a su vez carga `motor3/full3.js`, `motor2/full2.js`, `motor2/parametros-full2.json`, `motor3/parametros-full3.json` y el árbol. **El motor real no tiene el gancho `full2`**: en `lab/motor/flybrain-real.js` no hay ninguna aparición de «full2». La propuesta de gancho (`informes/tecnico-motor-real-f3.md`) era de la misión 1, para la Full de 3 compartimentos.
   - Para llevarla a la red real hace falta: el gancho, la copia de esos archivos junto al motor y una prueba de igualdad con todo apagado sobre la red real. Nada de eso está en la entrega.
3. **Coste.** La Full entregada tiene 283 compartimentos. En el PC una corrida de red tarda ≈ 37 s. En este servidor no pude ni montar la célula y simular 1 s en 120 s (incluye el ajuste del pasivo, que no he podido separar). Si la red real corre en el servidor, hay que medirlo antes de integrar.
4. **Detalle del estímulo X4.** Todos los receptores de un glomérulo reciben la espontánea del primero de la lista + 62 Hz (`integrar.js:242`). Es menor, pero es otra razón por la que X4 no es un olor.

### M8 · BAJA. Hay que leer con cuidado lo de la «Kdr 150»

- g_Na 60 y Kdr 150 nS/pF, es decir, 60 y 150 mS/cm², están en el rango alto de una zona de disparo. Son posibles.
- Pero el cociente fijo Kdr = 2,5 × g_Na y la zona repartida (tronco 20–66 µm y primarias 66–150 µm) son decisiones ⚪.
- La altura del disparo en el soma (26,5 mV) cuadra con la 3C (≈ 28). En cambio, los disparos de la ráfaga no se encogen como en la S2A (30–36 frente a 10–20 mV; `ingenieria-a3.md` §8). Es otra señal de que la dinámica del sodio durante la ráfaga no es la real.

---

## 4. Coincidencias y discrepancias con Fable (`01-auditoria-fable.md`)

| Punto | Fable | Yo |
|---|---|---|
| A2 «cumple» por la media (5.1) | Alta: una célula muda y tres que se pasan | **Coincido**, y añado la causa: un interruptor que amplifica un 15 % de diferencia de entrada (tabla de M1) |
| 3C en voltaje real (5.2) | Alta; propone 3–6 simulaciones desde −45 mV | **Coincido en el diagnóstico. Discrepo en el remedio:** la cuenta de disponibilidad ya da el resultado (M2.3). Lo que hay que decidir es si la célula de la 3C es una referencia válida, y no lo es para elegir la pieza central |
| A3 «es de la entrada» | Lo acepta como hipótesis declarada | **Discrepo:** con TEH1, aun con la meseta real, queda un 6 % del sodio y no hay cola. A3 también es de la neurona (M2.2) |
| Familia GABA cerrada con 2 de 10 (5.3) | Alta: faltó un valor intermedio | **Discrepo en parte:** el diagnóstico se sostiene y el intermedio sería un parche de errores compensados. Lo que falta es una misión de red (M4) |
| A4 | Fallo de la entrega, juzgado con 1 medida de 10 | **Matizo:** A1 y A4-5 son incompatibles en esta copia; A4 no juzga a la Full (M4) |
| il3LN6 (5.5) | Dato débil | **Coincido** (M6) |
| Tanda 3 incompleta (5.4) | Media-alta | Coincido, aunque no es mi campo |
| Pasivo, fuga hacia E_fuga, Rm no uniforme | No lo trata | **Nuevo (M3)**: es la incoherencia física más clara del modelo |
| Sensibilidad al reposo (−65 frente a −61,8) | No lo trata | **Nuevo (M2.1)** |
| × 0,4 | Lo da por bueno como no aplicado | **Añado** que el dato no separa peso de R ni del grosor del trazo (M5) |
| Integración | Sin errores de código en la puntuación | **Coincido**, y añado la trazabilidad de las opciones, la falta del gancho en el motor real y el coste (M7) |
| Descripción del freno | — | **Nuevo:** el informe lo describe de forma distinta al código (M4) |

---

## 5. Respuestas

### ¿Se puede aceptar la entrega?

**Provisional, sí; tal cual para la red real, no.**
- **Se sostiene:**
  - la Full callada en reposo en la copia;
  - el diagnóstico de la red (freno, LN de GABA, meseta que falta);
  - y la herramienta de integración.
- **No se sostiene como modelo físico de la Full:**
  - es un interruptor (M1);
  - descansa en una inactivación híbrida que la hace hipersensible al reposo y corta la ráfaga (M2);
  - y su pasivo explica a Salman con una pieza que no es una fuga de pipeta (M3).
- **No debe ir a la red real** hasta que:
  - el motor real tenga el gancho;
  - la entrega sea autónoma;
  - y haya una prueba de igualdad sobre la red real (M7).

### ¿Merece la pena otra misión o tanda? ¿Con qué objetivo concreto?

**Sí: una tanda corta de neurona (≈ 40–60 simulaciones) y, aparte, una misión de red.**

**Tanda «Full física»**, en este orden:
1. **Rm no uniforme** (soma y tronco permeables, con la fuga hacia el reposo), en la red, en la 3C y en Salman, **sin derivación especial para Salman**.
   - Objetivo medible: una sola membrana que dé a la vez la R y la τ de Salman, la subida en dos tiempos de la 3C y A1 en la red.
   - Es cálculo pasivo más unas pocas corridas.
2. **Sustituir TEH1-s**, o al menos s1 de 161 ms ⚪, por una dinámica del sodio que no haga de interruptor.
   - Objetivo medible: **respuesta graduada por célula**, con al menos 3 de 4 Full entre 60 y 130 Hz en 3 semillas o más, y que la 115447 responda menos que las otras, pero responda.
   - Exigir también que el modelo no cambie más de un 10 % al mover el reposo ± 3 mV.
3. **La 3C como comprobación, no como molde.** Ver la forma (disparos repartidos por ruido, no ráfaga y silencio) y dejar de usarla para elegir piezas mientras la célula sea dudosa.
4. **Reglas de la tanda:** dibujar siempre la traza sobre la real, y dar A2 siempre por célula.

**Misión de red** (otro equipo, o el mismo con otro encargo): membrana según el tamaño para las LN grandes, freno con p = 1 en el reposo real, y búsqueda del exceso ORN→PN. A4 se rehace después. Hasta entonces, A4 no debería usarse para juzgar a la Full.

### ¿Cómo mejoraríais al equipo?

1. **Un análisis de estado estacionario antes de cada criba:** tablas de disponibilidad, umbral y R efectiva como la de M2. Habría señalado en minutos lo de A3 y lo del reposo. Las cuentas sin simular las hacían bien en pasivo (`choque-R`); faltó hacerlas en activo.
2. **Comprobar la física de cada pieza «de protocolo»:** ¿hacia qué voltaje empuja la fuga?, ¿es coherente con el reposo medido? (M3).
3. **Separar las exigencias que dependen de la red de las que dependen de la neurona**, y no puntuar a la Full con una exigencia que ninguna Full puede cumplir en esa red (M4).
4. **Que el resultado sea legible sin el manifiesto:** todas las opciones de entorno dentro del JSON y en el nombre del archivo (M7.1).
5. **Antes de declarar algo «de la entrada»**, quitar y poner la pieza de la neurona que podría causarlo. Para A3: s1 con su τ multiplicada por 3 o con la s∞ de Para sola.
6. **Una figura por candidato:** traza en la red, con la disponibilidad del sodio debajo. El interruptor y el corte por s1 se ven a simple vista.
7. **Menos piezas a la vez:** cada vía cambió varias cosas (zona, sodio, K, ruido, R). Con 1 o 2 grados de libertad bien elegidos (la Rm no uniforme y la dinámica de s), el problema queda mejor planteado.

---

*Límites: no he simulado (el intento con una célula no terminó en este servidor). Las conclusiones de M2 son cuentas en estado estacionario con las curvas del propio modelo. Las de M1, recuentos del conectoma y de los archivos de resultados. No he revisado el detector de disparos de Salman ni la puntuación de la 3C línea a línea.*
