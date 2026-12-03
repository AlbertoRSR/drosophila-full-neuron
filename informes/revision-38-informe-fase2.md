# Revisión 38 · Informe de la fase 2 para Alberto (`informes/fase2-informe.md`)

*Revisor, 22/11/2026. Cotejado con `banco/registros/fase2/veredicto-v2.md`, PLAN §13.16–13.27, `FINAL.md` §«Propuesta» y DIARIO 22:07. Revisión rápida, sin simular nada.*

## 0. Veredicto

El informe es claro y casi todo está respaldado. Lo importante (el motor dedicado NO basta, «todo o nada» en la 3C, examen poco potente, no recomendar el parche a mano) está bien dicho. Hay que hacer **8 correcciones** antes de enviarlo. Tres son de fondo (1, 2 y 3) y el resto de precisión.

## 1. Lo que está bien respaldado

- **«Todo o nada»:** cuando el modelo dispara, lo hace a ≈ 7 ms (mediana 7,2 ms, máximo 8,9 ms). Solo dispara en el 38 % de las semillas, y el resto queda en silencio 6 s. Hay 0 de 201 evaluables con D7 bien, y 0 de 16 en equilibrio (veredicto-v2).
- **Las centrales que dan bien el umbral no disparan en la 3C en ninguna semilla** (14 puntos).
- **La pregunta del tiempo a −45 mV y la lectura de los primeros 30 ms** (DIARIO 22:07: el borde superior no pasa de −30 mV en esos 30 ms). Respaldadas.
- **Potencia del examen:** X2 no distingue el motor de la fase 1 y R1 tiene potencia solo por el ruido (certificado del banco 130322). Bien resumido.
- **Desaconsejar el parche fuera de la lista: de acuerdo**, y con la razón correcta.
- **«Los dos errores de aplicación»** existen en FINAL.md §Propuesta 3: B y E escalados con 1/R, y la doble inactivación del sodio.
- **Pendiente menor:** 194 de 395 candidatos sin converger, y los 201 calculables fallan D7. Exacto.

## 2. Correcciones

1. **«Los parches de la lista no pueden arreglarlo, porque … la regla no deja que un parche se los "coma"».** Es cierto, pero no es la razón más fuerte, y dicho así suena a que la regla nos ata las manos. La razón de hecho es esta:
   - los parches n.º 1, 5 y 8 fijan valores que YA estaban en la malla calibrada (las dos h∞, τ 1,5/3,58/10 y k_a 3,5/4,3/5), y ninguno es calibrable;
   - el n.º 14 (inactivación por disparo) actúa DESPUÉS de cada disparo, así que no puede retrasar el primero;
   - el n.º 3 (KCNQ) no se ha probado. Decirlo así: «no probado; es una corriente lenta y no esperamos que cambie el primer disparo» (⚪).

   Propuesta: «Los 5 parches de la lista ya se han probado de hecho (sus valores estaban en la malla) o no pueden actuar antes del primer disparo; además la regla no deja ajustar un parche con datos de calibración».
2. **«Es el mismo atasco … confirma que falta un dato, no un ajuste».** Es una exageración. El veredicto confirma que con ESTAS piezas y ESTAS suposiciones no sale. Lo que falta puede ser:
   - un dato;
   - una pieza que no tenemos;
   - o una de nuestras suposiciones sobre la Fig. 3C: el escalón de 50 pA (la figura no tiene escala de corriente) y la fuga del sello hacia 0 mV (deducida, decisión de Alberto en MISION §3).

   Además, «el mismo atasco» solo vale para el PRIMER disparo (D7). En la fase 2 no se llegó a mirar lo demás (tardíos, D11), porque no hubo ningún candidato calibrable. Propuesta: «Falla en lo mismo que la fase 1 en lo primero que se mira, el primer disparo. Esto descarta que el problema fuese el disparo por umbral. Lo que falta puede ser un dato, una pieza, o alguna de nuestras suposiciones sobre cómo se hizo la Fig. 3C».
3. **Falta una opción que el propio PLAN tiene (§13.24): el sodio persistente bajo la inactivación lenta.**
   - Es un cambio de estructura sin dato de mosca (en mamífero sí existe). Está fuera de la lista y de la única revisión permitida, así que necesita el permiso de Alberto, y suma ln 2.
   - Podría hacer calibrables las centrales, pero es dudoso que arregle el primer disparo, porque con P 0 también falla.
   - Hay que nombrarlo en «Lo que necesito que decidas», con esa valoración (y, si el director lo cree, desaconsejado). Si no, se esconde una salida que el equipo ya estudió.
4. **«Con el sodio persistente medido en neuronas de mosca (10 % y 20,5 %)»: mal etiquetado** (es el mismo error de la revisión 33). El 10 % es del canal de mosca expresado en ovocito (Wang 2013) y el 20,5 % de motoneuronas de embrión in situ (Lin 2009). Añadir, como pedía la revisión 36, que en el modelo equivalen a un suelo del 4–12 % (son medidas a tiempo corto).
5. **«Sin sodio persistente … (395 combinaciones)».** Son 395 PUNTOS de 18 combinaciones (veredicto-v2). Además, el P 0 no es un valor medido: el NaP existe en las LN de mosca (Sun 2012). Decirlo, para que no parezca la versión «buena».
6. **«Versión 2 … arregló el disparo estrecho».** Solo sin sodio persistente. Con los valores medidos de P, la anchura de Seki sigue fuera (§13.23: «siempre anchura fuera»). Añadir «(solo sin sodio persistente)».
7. **«Todos los números tienen fuente; los prestados están marcados».** Falta decir lo que la revisión 35 pidió que constara: **la pieza A es una abstracción sin identidad biológica** (⚪, la misma de la fase 1, con 1 número calibrado con Seki). Además, la proporción de Shaker de la zona viene de otra neurona (motoneurona aCC, modelo de Gunay). Una frase basta.
8. **Precisión en dos frases:**
   - «Revisada cinco veces por el revisor»: fueron tres revisiones de la regla (33–35) y dos del montaje (36–37). Decirlo así.
   - «Lo cambiamos para que llegue en equilibrio … No cambió nada»: el equilibrio se probó en los 16 mejores candidatos con P 0 y en las centrales con umbral, no en todos; y «apenas cambió» (V del electrodo −45,32 a −45,67). Decirlo así.
   - Añadir media línea honrada: la «admisión absoluta» (|z| ≤ 2) se escribió DESPUÉS de una exploración (PLAN §13.16, declarada). El veredicto no depende de ella: las centrales con el umbral bien no disparan nunca en la 3C, y las de P 0 fallan D7 igual.

## 3. Claridad para Alberto

Está bien escrito. Dos ajustes:
- en «En tres frases», explicar «datos de calibración» con media frase: «los datos con los que se fijan los números, no los que sirven para comprobar»;
- en la opción 2, decir QUÉ se pediría: registros largos de la Full a varias corrientes, la escala de corriente de la Fig. 3C y cómo se hizo el registro (si había fuga del sello). Eso enlaza con la corrección 2.

**Sin OK para enviar hasta aplicar 1–8.** No hace falta otra revisión completa: basta con que el director me pase el texto final y compruebo esos puntos.

## 4. Comprobación de la versión corregida (22:26)

Las 8 correcciones y las 2 de claridad están aplicadas en `informes/fase2-informe.md` (sha256 2ca8cf86…). Detalle menor que no bloquea: «LN» aparece sin explicar (interneurona local del lóbulo antenal). **OK REVISOR informe fase2.**
