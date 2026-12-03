# Pendiente para el director (informes que llegaron durante el traspaso y que el director anterior no llegó a procesar)

## Revisor, último informe (21/11 23:34): no hay OK del montaje todavía

**Por qué no hay OK:**
- `motor/igualdad.log` estaba sin terminar a las 23:35: le faltaban la línea final `IGUALDAD_OK` y la de «fin». Corría con la copia de las 23:18, sha256 `469af26b…`.
- `motor/prueba_segmento.log` acaba en `PRUEBA_SEGMENTO_FALLA (1)`. Es la prueba (9), que está mal planteada: compara 3,97 con 3,968. Hay que rehacerla con 3,968. El motor está bien, porque la prueba (5) da nS = rho exacto.

**Lo que da por bueno:**
- la fuga calculada (`rPasivaPara`);
- el banco de Seki (el caso principal va sin ruido);
- las lecturas del banco (pluma de 1 px y ±0,5 mV; la exclusión de ±60 ms, siempre que se den ±40 y ±80 ms al lado);
- la corrección de la traza desde 5,63 s;
- **R 605** (PLAN §8), que no es un parche;
- en el motor: C absoluta igual a la relativa bit a bit, el arreglo de `dibujar` y la retirada de `E.capacidad`.

**Lo que hay que corregir:**
1. **PLAN §6.3 dice el ruido al revés.** El ruido real CRECE con el voltaje: la sd pasa de 1,21 a 1,71 mV (+41 %), y en el modelo solo un 17 %. H7a sola predice mal la amplitud.
2. **D13 se gasta si sirve para elegir la variante de H7.** Su autocorrelación ya está gastada, porque se usó para validar la pluma. Propone una reserva sellada: el ruido en reposo de la Fig. 3B (≈ −61 mV), que debe leer el lector de figuras.
3. **El banco sigue con la configuración vieja por defecto:** A, B y E en «× 1/R» y sin `rTotal`. Con R 605 eso da A 4,13 y E 1,10 nS, en vez de 3,97 y 0,55. No se calibra nada sin un CONFIG corregido.
4. **Quedan valores de 592 en el banco:** `banco_full.js` l. 6, 12 y 24, y `banco_seki.js` l. 10. En `comprobar_p30.js`, el 630 está bien a propósito.
5. **R × I no está atado en el código:** hay que calcular R = 605 × 50 / PASO, o abortar si no cuadra.
6. **Calibraciones:** se hacen para las dos variantes de C y para 40, 50 y 60 pA.
7. **Aviso:** la corrección de −13 mV que se aplica al umbral de Seki es una deducción, no un dato.

Lo que queda por revisar está en `informes/traspaso-revisor.md` §3–§4.

## Banco (traspaso 21/11 23:36)

- R 605 está puesta, pero **no se ha comprobado**. Indicio: con el montaje viejo, la meseta sin disparos salía −25,0 (1,6 mV por debajo de −23,4). Lo primero que hay que mirar en la primera corrida es D3; el banco imprime «⚠ AVISO D3» si se desvía más de 0,3 mV.
- El resto está en `informes/traspaso-banco.md`.

## Investigador (traspaso 21/11 23:37)

Lo tiene todo en `informes/traspaso-investigador.md` y `lecturas/`. Lo más importante:

**Anatomía (apoya H1):**
- El sodio (Para) está en un segmento después de la última entrada de dendritas; en las LN que disparan, «mostly in primary neurites».
- El neurito principal de la 7178 mide ≈ 60 µm sin ramas, con radio 0,70 µm, y da 32–82 MΩ en serie.

**D14 (altura del disparo en el soma), contradictoria:**
- Fig. 3C ≈ 25–30 mV;
- S2A 10–20 mV;
- Salman 3A 50–65 mV (baja resolución).

**Dos piezas que deben figurar como extrapolación o préstamo en HIPOTESIS-MODELO:**
- E: los 0,041 nS/pF son una cuenta nuestra ⚪; las curvas vienen de MN5 (Ryglewski y Duch 2009) y las pendientes 11/5 no tienen origen.
- C: viene de ovocitos a −10 mV. En la cucaracha (otra especie) la curva lenta es V½ −70 y k 10,5. Hodges 2002: las neuronas «de un solo disparo» necesitan ≈ 2 s para volver.

**Para H7:**
- La curva corriente-voltaje de la Full de Salman (OSF, 7 células) es casi recta.
- No hay medidas de ruido frente a voltaje.

**Exámenes:**
- `lecturas/examen-seki-salman.md`;
- `lecturas/examen-tercero.md`, que propone X3: la segunda ráfaga de S2A, que es de red.

**A medias:**
- situar las 44 002 sinapsis sobre el esqueleto (`descargas/geometria_scripts/sinap.py`, lento sin scipy);
- el rar de 122 MB de Salman, porque no hay descompresor.

## Lector (traspaso 21/11 23:4x): HALLAZGO IMPORTANTE

**La Fig. 3C del PDF es vectorial**, no una imagen. Se lee con PyMuPDF a 1,39 ms y 0,017 mV, unas 14 veces más fino que el PNG.

**El escalón dura 6,005 ± 0,07 s.** Comprobado con la barra de la Fig. 3B: 1,975 s frente a 2 s.

**La escala de tiempo del `.npy` y de `real_traza.json` está ≈ 4,5 % corta.**
- Disparos: 0,166/0,169 · 0,587/0,594 · 0,862/0,871 · 1,000/1,005 · 2,074/2,081 · 2,880/2,885 · 4,215/4,221 s.
- Hay un posible 8.º disparo real a 5,978 s.
- Afecta a D7–D10, D12, D15 y D16.

**Voltajes:**
- D1, mitad del trazo: −45,32;
- meseta, mitad: −23,57 (borde inferior −25,12);
- coinciden con el banco a ≈ 0,2 mV, salvo la meseta por el borde.

**Pluma:** 0,413 pt, es decir, 0,72 mV y ±28,7 ms en forma de elipse. El banco usa ±19 ms. Propone que el banco dibuje el modelo con la operación exacta (`traspaso-lector.md` §3.5).

**Aviso de independencia:** leyó `tabla-dianas.md` antes de la orden de no mirarla (lo declara).

**Detalle y pendientes:** `informes/traspaso-lector.md` y `figuras/bm3C_*`. Quedan:
- 2.ª lectura desde el JPEG;
- la Fig. 3B;
- S6E–F;
- Seki;
- el examen sellado.

## Técnico (traspaso 21/11 23:37): MONTAJE OK

- **Igualdad:** IGUALDAD_OK, en `motor/igualdad.log`, sha256 469af26b….
- **Pruebas de «encendido = texto»:** PRUEBA_SEGMENTO_OK, 45 comprobaciones. La prueba (9) se ha rehecho con 3,968.
- **Opciones nuevas:**
  - `A.nS`, `B.nS`, `E.nS` (`E.capacidad` da error);
  - `C.curva 'absoluta'`;
  - `rTotal` / `rPasivaPara`: para 605 MΩ con E 0,55, la R pasiva es 595,0 con B 0 y 630,6 con B 0,12. Cuenta en `informes/fuga-calculada.md`;
  - `segmento {C, g, tau, referencia, dibujar}`;
  - `setCurrentEn(i, 'cercana'|'resto'|'segmento'|'soma', pA)`;
  - `grabar` / `grabacion`.
- **TE TOCA DECIDIR `rTotal.mantener`** ('tau': τ 66 fijo, cambia la unión de 1,19 a 2,13 nS; 'union': cambia τ). Afecta a D4.
- **El revisor NO ha escrito aún «OK REVISOR MONTAJE».** Tiene que comprobar el log terminado y la prueba (9) rehecha.
- **D14** solo puede ser cualitativa: el disparo con `dibujar` es un supuesto.
- **H7b (ruido de conductancia):** solo estudiado, en `informes/ruido-conductancia.md`. Le falta el potasio de la cuenta, cuyo potencial de inversión no tiene dato. El revisor debe decir si esa cuenta gasta D13.
- **Pendientes:** que `rTotal` cuente la fuga del segmento, y que 'cercana' y 'resto' funcionen como sitio del ruido sin segmento.
