# Equipo Full — MISIÓN 2 (fija)

*Escrita el 26/11/2026 por encargo de Alberto, tras la revisión externa (`revision-externa/01…06`). Sustituye entera a la misión 1, que pasa a `archivo/MISION-1.md` solo como historia. Esto NO se reinterpreta, NO se amplía con adendas y NO se olvida: se lee entero al empezar, al reiniciar y antes de cada decisión importante.*

---

## 1. Qué queremos, tal cual

**Una Full (lLN2F_b, neurona 7178) que funcione DENTRO DE LA RED del lóbulo antenal y que se parezca a la Full real en lo que de verdad se ha medido.**

No queremos una copia exacta de la traza de la Fig. 3C. Hay una sola célula y un solo barrido, la corriente no está rotulada (40, 50 o 60 pA) y la duración es dudosa (3 o 6 s). Copiarla al detalle es copiar ruido.

### 1.1 Lo que tiene que cumplir, por orden de importancia

**A. En la red.** Se prueba en la COPIA de la red, con el protocolo X4: 2 s de reposo y 1 s de olor con todos los glomérulos a su espontánea + 62 Hz.

| Código | Qué | Valor que se exige | De dónde sale |
|---|---|---|---|
| A1 | Full en reposo | ≤ 1 disparo/s | Barth-Maron 2023, Fig. S6E |
| A2 | Full, pico con olor (ventana Hanning de 150 ms) | 84–100 disparos/s; vale más si es en células sueltas | Fig. S6E |
| A3 | Full, respuesta transitoria | ≈ 10 disp/s a los 0,3 s, ≈ 4 a los 0,55 s y 0–1 desde 1,3 s; cociente sostenido/pico ≤ 0,05 | Fig. S6E (con un olor de 2 s; en la prueba de 1 s se miden los tramos que caben) |
| A4 | El resto de la red no empeora | PN, LN, ORN y sus pruebas de validación iguales o mejor que con la red actual | Lista que saca el ingeniero de `al_noche/` el día 1 |

**B. Aislada, Fig. 3C.** Son los 6 rasgos de `banco/f3/puntuacion_directa.js`, con la mediana de las semillas.

| Código | Qué | Se exige | Real |
|---|---|---|---|
| R1 | Callada en reposo y antes del escalón | ≥ 95 % de semillas sin disparos | 0 disparos |
| R2 | Voltaje de reposo | −68 a −56 mV | −61,8 |
| R3 | Primer disparo | 0,05–0,5 s | 0,169 s |
| R4 | Disparos en el escalón | 4–16 | 8 |
| R5 | Frena con el tiempo | tras 2 s, menos de la mitad + 2 | 4 de 8 |
| R6 | Altura del disparo en el soma | ≥ 15 mV | ≈ 28 mV (Seki 54, Salman 50–65) |

**C. Con las 7 Full de Salman 2026** (datos en bruto, varias corrientes conocidas): el modelo tiene que quedar dentro del rango de esas células en:
- constante de tiempo;
- umbral;
- altura del disparo;
- curva de disparos frente a corriente;
- adaptación.

**D. Desempate:** la «distancia» de `puntuacion_directa.js`. Cuanto menor, mejor.

### 1.2 Cuándo está terminado

- **Terminado:** cumple A1–A4 y R1–R6, y C dentro del rango.
- **Si no se llega:** se entrega la MEJOR que haya. Lo que no está permitido es entregar «no se puede». La entrega lleva una tabla con cada exigencia: cumple o no, y por cuánto falla.
- **Mejor** se decide por este orden: más exigencias de A cumplidas, después más de B, después C y por último D.

### 1.3 Qué se entrega exactamente

En `entrega/full-v2/`:
1. `full.js`: el modelo. Se enchufa en la copia de la red cambiando solo la configuración. El técnico deja probado el guion de integración `integrar.js`.
2. `parametros.json`: cada número con su origen.
   - 🟢 medido;
   - 🟡 leído de figura;
   - ⚪ supuesto o calibrado, y con qué dato.
3. `RESULTADO.md`: una página.
   - la tabla A/B/C/D;
   - qué se cambió respecto a la Full actual y por qué;
   - qué supuestos ⚪ quedan.
4. Si se propone cambiar la red real: `propuesta-red.md`, con el cambio exacto y su efecto. **La red real (`al_noche/`) y el motor real los cambia Alberto, o se cambian con su permiso.**

---

## 2. El plan: tandas fijas, en este orden

### Tanda 0 — Preparación (día 1, máximo medio día)

1. **Control de versiones.** `git init` en `equipo/`, con un commit por cambio. Se acaban las copias `.bak` dentro del equipo.
2. **Datos de Salman.** Descargar `ILN2F.rar` (122 MB) de OSF: https://osf.io/download/68d987b436438ff331b8f897/.
   - **Para abrirlo:** usar un descompresor de usuario, sin `sudo` (por ejemplo, el `unrar` gratuito de rarlab en `~/.local/bin`, o una herramienta de Python).
   - **Si no se puede abrir:** se pide a Alberto ESE MISMO DÍA, que lo pasa a .zip.
   - **Para leer los .abf:** `pyabf`, en el entorno virtual.
   - **Qué se saca de cada una de las 7 Full:**
     - τ (constante de tiempo de la membrana);
     - resistencia de entrada;
     - umbral;
     - altura del disparo;
     - disparos frente a corriente;
     - adaptación;
     - duración real del escalón.
   - Esos datos dejan de ser «examen sellado»: **son datos de calibración.**
3. **La red como prueba desde el primer momento.** Montar X4 sobre la Full actual y sobre la fase 1, como referencia del punto de partida.
4. **Puntuación.** La puntuación oficial es `banco/f3/puntuacion_directa.js`; la antigua `puntuacion.js` no se usa.

### Tanda 1 — ¿Por qué la red sobreexcita a las Full?

**El hecho:** con la Full actual, la red las tiene a 26–46 disparos/s en reposo, cuando deberían estar casi calladas. El motor 3 se queda en la red a ≈ −36 mV, cuando su reposo aislado es −62 (`banco/registros/fase3/x4.md`). Si la red está mal, **ninguna** neurona funcionará.

**Preguntas que hay que contestar, con cifras:**
1. ¿Cuánta corriente excitadora y cuánta inhibidora le llega a la Full en reposo? ¿De quién: ORN, PN, otras LN?
2. ¿Los pesos y el número de sinapsis hacia la Full salen del conectoma? ¿Hay algún factor de escala heredado sin dato?
3. **Las Full de la red.**
   - La red trata como Full a 8 neuronas (lLN2F_a y lLN2F_b), pero Barth-Maron dice que hay **2 por hemisferio y solo de tipo LN2F_b**.
   - ¿Qué pasa si solo las LN2F_b llevan la fisiología Full y las lLN2F_a se quedan como LN normal?
4. ¿Es la entrada de reposo de los receptores (ORN) la que sostiene la despolarización?
5. ¿Qué cambia si se pone la Full aislada con la entrada de la red, frente a la red sin la Full?

**Salida de la tanda:** un diagnóstico de una página y, si hace falta, `propuesta-red.md`, que se prueba en la COPIA de la red. Mientras Alberto no apruebe el cambio de la red real, el resto del trabajo usa la copia corregida y lo declara.

### Tanda 2 — Las vías que quedaron sin probar (OBLIGATORIAS)

**Todas se corren contra la 3C y en la red.** Ninguna se descarta sin haberla corrido. Una vía no puede cerrarse con una sola rejilla de valores: si el mejor resultado cae en el borde, se amplía.

| Vía | Qué | Detalle |
|---|---|---|
| V1 | Más potasio en la zona de disparo | Correr en la 3C los candidatos que pasaron todos los filtros y nunca se probaron: 60/150, 60/250 y 70/250 (`banco/resultados/f3cand_r6_*.json`). Seguir subiendo si mejora. |
| V2 | Zona de disparo detrás del «cuello» | Orden soma — resistencia alta — zona de disparo — árbol. La resistencia (≈ 300 MΩ) se calibra con la subida rápida de la 3C (≈ 15 mV en pocos ms, D4). Esto NO es un parche: sale de un dato propio. |
| V3 | Sodio desplazado | La real dispara estando a −24 mV, lo que con las curvas actuales es imposible. Estimar con la 3C (y con Salman) cuánto está desplazada la inactivación del sodio, y probarlo. |
| V4 | Duración del escalón | Correr con 3 s y con 6 s y decir cuál encaja (o qué dice Salman). |
| V5 | Corriente del escalón | 40, 50 y 60 pA por separado, sin mezclarlos; se dice con cuál encaja cada modelo. |
| V6 | τ y resistencia de verdad | Sustituir la τ de 66 ms (prestada de otra neurona, MBON-α3) y la resistencia por las de las Full de Salman. |
| V7 | Full sencilla de respaldo | Un modelo que imita el comportamiento sin modelar cada canal (callada en reposo, ráfaga y luego se apaga), declarado como tal. Se hace EN PARALELO para que la red tenga siempre una Full que funcione. Solo se entrega si ninguna vía mecanística llega más lejos en A. |
| V8 | Ajuste automático | En el motor 2 (el barato), un optimizador global con márgenes biológicos amplios que conteste: «¿qué tendría que ser verdad para reproducir la 3C y la red?». Lo que salga son predicciones que se pueden refutar, y se declaran ⚪. |

**Se pueden añadir vías nuevas.** Si un motor no sirve, se hace otro (orden de Alberto del 23/11, que sigue en pie).

### Tanda 3 — Combinar y entregar

- Juntar lo que funcione.
- Repetir A, B, C y D sobre el candidato final, con semillas.
- Escribir la entrega de §1.3.

---

## 3. Reglas fijas

1. **Puntuar.**
   - Solo con `puntuacion_directa.js`, igual para todos los modelos.
   - Si se cambia, antes se comprueba con 3 modelos de juguete (perfecto, 1 disparo, 40 disparos) que los ordena bien, y se apunta.
   - Nada de suelos, ni de dianas distintas según el modelo, ni de penalizaciones inventadas.
2. **Tolerancias reales.** Toda exigencia lleva una tolerancia igual a su error de medida. **Prohibido exigir igualdad exacta con datos leídos de figuras.**
3. **Calibrar está permitido.**
   - Un número sin dato se puede calibrar con un dato medido, siempre que se declare ANTES, en una línea, con qué dato se calibra y que ese dato no sea de las exigencias de comprobación.
   - Tiene que quedar dentro de un margen biológico razonable y marcado ⚪.
   - No hace falta una adenda ni el permiso del revisor por cada número.
4. **Nada es intocable.** Los supuestos de la misión 1 se pueden cambiar si los datos lo piden. Son estos:
   - R 630 MΩ;
   - τ 66 ms;
   - la fuga del sello a −46 mV;
   - los frenos A, B, C, E y F;
   - el bajón de Seki;
   - los dos compartimentos.

   Si una comprobación falla por más de 3 veces su margen, la hipótesis que la produce **queda refutada** y se cambia; no se arrastra «como otro fallo».
5. **Seki es secundario.** Es otra clase de neurona: puede informar, pero no se usa para filtrar ni elegir candidatos.
6. **Conclusiones negativas, con tres frases y nunca otra:**
   - «no ha salido con X»;
   - «no puede salir con X porque Y (demostrado)»;
   - «no puede salir con los datos publicados» (solo si TODAS las vías de la tanda 2 están corridas y ampliadas).
7. **Presupuesto por pregunta.**
   - Cada vía empieza con un máximo de 60 simulaciones. Si mejora alguna exigencia, sigue; si no mejora nada en 60, se cierra con «no ha salido con X» y se pasa a la siguiente.
   - Las simulaciones van por la cola del PC (`banco/turno.sh` / `remoto/`).
8. **Una prueba barata antes que una rejilla.** Ante un fallo, primero un diagnóstico de quitar y poner piezas (2–5 simulaciones). La rejilla grande, después.
9. **Sin inventar datos.** Lo que no se pueda descargar va a `dudas/` con el enlace exacto, para Alberto.
10. **No se toca:**
    - el motor real ni la red real (`al_noche/`);
    - la app, el puente ni Hermes;
    - secretos, `sudo`, cortafuegos, SSH, cuentas ni dinero.

    Todo se trabaja en copias.

## 4. Menos papeleo (fijo)

- **Sin adendas.** Si una regla cambia, se cambia en su archivo, con un commit que diga por qué.
- **Una revisión por tanda**, al cerrarla, y una cada vez que alguien quiera escribir una conclusión negativa. No hay revisión por cada paso.
- **DIARIO.md:** una línea por cosa hecha.
- **Pizarra:** una nota por hito, decisión o resultado, en el momento (regla de Alberto del 22/11, que sigue).
- **Informe a Alberto:** UNA página por tanda, en español llano. El detalle va en un anexo aparte.
- **A Alberto solo se le pregunta** lo que el equipo no puede hacer:
  - descargar algo de pago;
  - escribir a otro laboratorio;
  - abrir algo que necesite su PC;
  - aprobar un cambio en la red o en el motor real.

  Nada técnico.

## 5. Roles (el mismo equipo, con encargos nuevos)

| Rol | Encargo principal en la misión 2 |
|---|---|
| **Director** | Orden de las tandas, reparto, presupuesto e informe de una página. Decide; no pregunta lo técnico. |
| **Ingeniero** | Dirige la tanda 1 (la red) y la vía V2 (el cuello). Hace el análisis de circuito antes de cualquier rejilla. |
| **Biólogo** | **Abogado de la biología:** puede vetar cimientos que choquen con la anatomía o los datos (regla 3.4). Datos de Salman con el lector. Pregunta de las 8 / 4 Full. |
| **Matemático** | Guardián de la puntuación (regla 3.1). Vías V3 (sodio) y V8 (optimizador). Tolerancias. |
| **Técnico** | Implementa las piezas en las copias, mantiene `git` y deja `integrar.js` para la red. |
| **Banco** | Corre todo por la cola, hace X4 desde el día 1 y aplica `puntuacion_directa.js`. Nombres de archivo únicos por corrida. |
| **Investigador / Lector** | Salman en bruto (tanda 0) y la bibliografía del desplazamiento del sodio y de la zona de disparo. |
| **Bibliotecario** | Inventario corto: qué dato hay, de dónde viene y quién lo usa. |
| **Revisor** | **Abogado del diablo de los supuestos y de la estrategia, no de las formas.** Comprueba que no se cierra ninguna vía sin correrla, que las conclusiones usan las tres frases de la regla 3.6 y que nada se presenta como demostrado sin estarlo. |

## 6. Lo que ya sabemos y no hay que repetir

- **Lo que sale de la revisión externa:**
  - La fase 1 entregada el 26/11 no vale: 39 disparos, el primero a 0,002 s.
  - Con la puntuación directa queda en el puesto 12 de 53.
  - Ningún modelo de los 53 ya simulados da 4–16 disparos (`banco/registros/fase3/puntuacion_directa_*.json`).
- **El motor 3 con la zona de disparo a 200 µm** acierta el reposo y el primer disparo, pero da 1 disparo y llega al soma con ≈ 1 mV. **Esa colocación queda refutada por R6** (regla 3.4).
- **Lo que se aprovecha:** la lectura de la Fig. 3C (`figuras/bm3C.md`), los motores 2 y 3, el banco, `LECCIONES.md`, `CATALOGO.md`, las juntas finales y `informes/biologia-supuestos.md`.
- **El correo al laboratorio de Wilson** está enviado y sin respuesta. No se espera: se trabaja sin él.
- **Gouwens y Wilson 2009** ya está en `~/proyectos/mosca-lecturas/texto/Gouwens_Wilson_2009.txt`. No hay que pedirlo.

## 7. Orden de Alberto que sigue en pie (23/11)

«Vuestro trabajo es entregarme esa neurona: haced TODO LO QUE NECESITÉIS.»
- Si un motor no sirve, se hace otro.
- Se entrega la mejor posible, con sus diferencias medidas.
- Nada técnico se le pregunta.
- Sin inventar datos.
