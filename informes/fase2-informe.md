# Equipo Full · Informe de la fase 2: motor propio de la Full (22/11/2026)

*Para Alberto. Escrito por el director y revisado por el revisor (revisión 38). Detalle técnico en `informes/PLAN.md` §13 y en `banco/registros/fase2/veredicto-v1.md` y `veredicto-v2.md`.*

## En tres frases

1. Hemos construido un motor propio solo para la Full, con canales de verdad (sodio y potasios con medidas de mosca) en lugar del disparo por umbral, sin tocar el motor real.
2. **No basta:** ninguna versión reproduce a la vez los registros de Seki (umbral y disparo estrecho) y el primer disparo retrasado de la Fig. 3C. Lo dice la regla que escribimos antes de simular.
3. Los parches de la lista aprobada no lo arreglan (explicado abajo). Necesito que decidas cómo seguir.

## Qué se ha hecho

- **Motor nuevo** (`motor2/full2.js`): la Full con tres partes (cuerpo, zona de disparo al final del tallo y ramas), con el sodio de mosca (Para) con su freno rápido y su freno lento, los potasios Shab, Shaker y Shal, la pieza A y la fuga. Apagado, da exactamente lo mismo que el motor real, también dentro de la red. Todos los números tienen fuente; los prestados están marcados.
- **Lo que no es de mosca o no es «real», dicho claro:**
  - la pieza A sigue siendo la misma abstracción de la fase 1 (un potasio que sube con cada disparo), no un canal concreto, por respetar tu decisión de mantenerla;
  - la proporción de Shaker en la zona de disparo viene de otra neurona de mosca (una motoneurona, Gunay 2015).
- **Regla escrita y congelada antes de simular**: 3 revisiones de la regla y 2 del montaje por el revisor, con el examen sellado sin abrir. Una cosa la decidí después de una primera exploración: exigir que cada combinación se acerque de verdad a cada dato de Seki. Está declarado, y el veredicto no depende de ello.
- **Versión 1:** tras el primer disparo, la neurona se quedaba atascada arriba (unos −20 mV). El matemático y el ingeniero vieron por qué: una parte del sodio queda abierta a ese voltaje y los potasios eran demasiado lentos.
- **Versión 2** (la única revisión de diseño que permite la regla): más potasio Shaker en la zona de disparo y el cierre lento del potasio Shab, medido en el canal de mosca. Arregló el disparo estrecho, pero solo en el caso sin sodio persistente.

## Lo que ha salido

*(«Datos de calibración» = los datos que se usan para fijar los números del modelo: el umbral y la anchura del disparo de Seki, y el momento del primer disparo de la Fig. 3C. Los demás detalles de la figura sirven para comprobar.)*

- **Con el sodio persistente medido** (10 % en el canal de mosca expresado en huevo de rana; 20,5 % en motoneuronas de embrión de mosca; en el modelo equivalen a un 4–12 %), ninguna combinación da a la vez el umbral y el disparo estrecho de Seki. Y las que dan bien el umbral no disparan nunca en la Fig. 3C.
- **Sin sodio persistente** (un caso que no está medido: en las LN se sabe que ese sodio existe), sí salen el umbral y la anchura de Seki en 395 puntos de 18 combinaciones. Pero en la Fig. 3C el modelo hace «todo o nada»: o dispara a los ≈ 7 ms del escalón, o se queda callado los 6 segundos. Ninguno acierta el primer disparo. La real tarda 0,17 s y luego sigue con 7 disparos más.
- **Tu pregunta del tiempo a −45 mV:** la simulación solo dejaba 8 s a la célula antes del escalón. Lo cambiamos para que llegue en equilibrio, como la real tras minutos registrada, y lo probamos en los 16 mejores candidatos y en las combinaciones centrales: apenas cambió. Había que comprobarlo y ahora está mejor hecho.
- **La lectura de la figura está bien:** comprobado otra vez que en los primeros 30 ms no hay ningún disparo escondido.

## Por qué los parches de la lista no sirven

Los 5 parches aprobados eran:
- elegir entre las dos curvas medidas del sodio, fijar la velocidad del freno lento y fijar la pendiente del sodio: ya estaban todos probados dentro de la malla, y con ninguno salió una combinación válida;
- un freno que se acumula con cada disparo: actúa después de cada disparo, así que no puede retrasar el primero;
- el potasio lento B (KCNQ): no se ha probado; lo dejo dicho.

Además, la regla no permite que un parche se «coma» un dato de calibración, y lo que falla son justo datos de calibración.

## Qué significa

El modelo con canales tiene un comportamiento de «interruptor» en la Fig. 3C que la Full real no tiene: la real se queda unos 0,15 s cerca de −25 mV y luego dispara; el modelo, o salta enseguida, o nunca. En el primer disparo es el mismo atasco de la fase 1, ahora con un modelo mucho más realista; lo demás de la figura no se llegó a comprobar. Lo que falta puede ser un dato que no tenemos, una pieza que no hemos puesto, o alguna de nuestras suposiciones sobre la Fig. 3C (que el escalón sea de 50 pA y cómo era la fuga de la pipeta).

## Lo que necesito que decidas

1. **Cerrar aquí la Full aislada** y quedarnos con lo aprendido (recomendado). El motor real no se toca. Seguiría en pie, si la apruebas, la propuesta de arreglar en el motor real los dos errores de aplicación que encontramos en la fase 1.
2. **Escribir al laboratorio de Wilson** (solo puedes tú). Te preparo el correo en inglés pidiendo: registros largos de la Full a varias corrientes; la corriente real del escalón de la Fig. 3C y su duración; y si había fuga de la pipeta y cómo compensaron el registro. Es lo que de verdad desbloquearía esto.
3. **Probar fuera de la regla que el sodio persistente también se cierra despacio** (como en mamífero; en mosca no está medido). Necesita tu permiso. Es dudoso que arregle el primer disparo, porque sin sodio persistente también falla.
4. **Un parche fuera de la lista**, solo con tu permiso: por ejemplo, un retraso del primer disparo ajustado a mano. Te lo desaconsejo: lo ajustaríamos mirando la figura que ya hemos mirado mil veces, y nuestro examen sellado apenas puede juzgarlo (la parte de los escalones no distingue un modelo bueno de uno malo y la otra solo mide el ruido). Daría una Full que «se parece», sin que podamos saber si es verdad.

## Pendiente menor

- El técnico debe arreglar un fallo de cálculo del ajuste pasivo (no converge en la mitad de los candidatos sin sodio persistente). No cambia el veredicto: los que sí se pudieron calcular fallan todos el primer disparo.
