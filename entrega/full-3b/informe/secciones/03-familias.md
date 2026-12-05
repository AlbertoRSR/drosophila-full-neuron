# 3. Las tres familias: qué idea de la neurona encarna cada una

*Fuentes:*
- *los planes v2:* `informes/3b/plan-A.md`, `plan-B.md` y `plan-C.md`;
- *los informes de cada familia:* `informes/3b/familia-A.md`, `familia-B.md` y `familia-C.md`;
- *el LEEME y el `parametros.json` de cada candidato,* en `modelos/`.

*Las ecuaciones completas, término a término, están en el anexo F.*

Las tres familias tienen que cumplir lo mismo:
- **mismo contrato**, es decir, la misma forma de enchufarse al banco y a la copia de la red;
- **mismos datos de ajuste**;
- **mismo registro**: las condiciones de cada experimento (sello, corriente de sostén, potencial de unión) las fija un guion común, no cada modelador (M3B-05);
- **mismo tope de números libres**;
- **cada término explicado físicamente**: qué es en la célula.

## 3.1 Familia A · la Full biofísica, rehecha desde la biología

**Sin fórmulas.**
- La Full es **una sola membrana sana**, la misma en la figura 3C, en los registros de Salman y en la red.
- Lleva **canales de mosca medidos en otras preparaciones**, puestos en sitios concretos de **su árbol real** de FlyWire.
- El árbol se reduce a 4 trozos: el soma con su tronco, y las partes proximal, media y distal del árbol.
- El disparo lo hacen:
  - el sodio Para, en la variante DmNav22, con un 10 % que no se inactiva y una inactivación lenta de segundos;
  - un potasio retardado de tipo Shab.
- **El potasio A se probó y no entra:** no mejora ningún dato de ajuste.
- Lo que cambia entre registros es **el registro**, no la célula.

**Con fórmulas.** Es un modelo de Hodgkin-Huxley en 4 compartimentos, con estos términos:
- C·dV/dt: la membrana;
- gL·(E_fuga − V): la fuga;
- el acoplamiento axial entre trozos;
- g_Na·m³·((1 − p)h + p)·s·(E_Na − V): el sodio;
- g_K·n⁴·(E_K − V): el potasio;
- las entradas del electrodo y de las sinapsis.

**Candidatos.**
- **full-A:** 11 números libres (para full-A2, el rótulo oficial es «6 números ajustados + 4–5 que dependen de valores sin dato, recuento ≈ 10–11, medido en full-A y no en A2», M3B-38). Son 6, más 5 que lo son porque el resultado depende de ellos en la prueba de sensibilidad (del Kdr, de Cm y de τ_Na), números sin dato en la Full. Como pasa del tope de 8, va al torneo **marcado «calibración, no validación»** (M3B-20).
- **full-A2:** cambia solo el supuesto del reposo. La fuga se fija con el reposo libre de Salman, en vez de suponer que la 3C no llevaba corriente de sostén (M3B-23). Entra solo si se admite.

**Qué la tumbaría.**
- Que una sola membrana no dé a la vez la carga de Salman y la de la 3C.
- Que el umbral visto desde el soma no cuadre con el dato.

**Hallazgo ya escrito (es de ajuste, no del torneo):**
- con la entrada tónica de la copia de la red (≈ 80 pA), full-A queda en **bloqueo por despolarización** y no responde al olor (M3B-26);
- el umbral visto desde el soma sale unos 14 mV por debajo del dato de Salman con cualquiera de las 9 variantes del sodio (`familia-A.md`).

## 3.2 Familia B · la Full reducida, desde la dinámica

**Sin fórmulas.**
- La Full es una célula de **umbral que acompaña al voltaje** (hipótesis H3).
- El umbral es **la cantidad de sodio que queda disponible**: al despolarizarse, el sodio se inactiva y el umbral sube.
- Un **soma pequeño**, donde nace el disparo, cuelga de un **árbol grande y pasivo**. Las áreas salen de FlyWire: el soma es ≈ 0,6 % del total.
- Eso explica la carga en dos tiempos que se ve en los registros: ≈ 80 % en pocos milisegundos y el resto en ≈ 60–90 ms.

**Con fórmulas.** Es un integra-y-dispara exponencial con dos compartimentos.
- En el soma, la subida del sodio es un término Gs·ΔT·exp((Vs − θ)/ΔT).
- El umbral es θ = VT − ΔT·ln(s·(p + (1 − p)·h)), siendo h y s el sodio libre de inactivación rápida y lenta, con las curvas de Wang 2013 y O'Dowd 1988.
- El árbol es pasivo y está unido al soma por una conductancia γ·Gd.

**Candidato: full-B-sinJ4** (6 números libres al admitirlo, M3B-25; **10 en el recuento final** con el procedimiento de A: + ΔT, variante del sodio, τ de su inactivación lenta y fracción persistente; «B = 10 con VT en el rango de Wang; B = 6 si sale», M3B-37).
- No lleva el «freno por disparo» δ, que solo se ponía para el dato J4. Con J6 en la cuenta, δ no se ganaba su sitio.
- Avisos que ya están escritos:
  - la constante de tiempo de la membrana sale larga (τm ≈ 88 ms, 3–5 veces la de las PN);
  - su umbral se apoya en Salman, que es de tipo no verificado;
  - en el soma, con corriente constante, es **biestable** entre 30 y 35 pA.

**Qué la tumbaría.** Que no haya una sola curva de umbral que dé a la vez la 3C, Salman y el olor. Si no la hay, eso ya es un resultado: los datos son de estados distintos.

## 3.3 Familia C · libre y a ciegas: «árbol de sodio con soma satélite»

**Sin fórmulas.**
- El modelador C trabajó **sin ver** nada de A ni de B.
- Su idea: la Full **dispara en su árbol**, que llena el lóbulo y se comporta casi como un solo punto eléctrico.
- El soma, donde se pone el electrodo, es **un satélite pasivo** colgado de una neurita.
- El umbral no es un número del modelo: sale de **cuánto sodio Para queda libre** de inactivación, rápida y lenta, con las curvas medidas del canal.

**Con fórmulas.** Son dos compartimentos (soma y árbol) con fuga común, C/τ_m.
- El sodio, solo en el árbol, es ḡ_Na·m∞·[(1 − p)·h·s + p]·(E_Na − V_d), con m∞, h y s de Wang 2013.
- El disparo es una plantilla de 1 ms; el soma lo ve a través de la neurita (g_c).

**Candidato: full-C (C1 v2,** 6 números libres al admitirlo, M3B-17, M3B-24 y M3B-27; **13 en el recuento final**: + E_Na, Cm, curvas del sodio, τ de la inactivación lenta, escala de τ del sodio, V_r y criterio de despegue, M3B-37).
- C2 (con un potasio sostenido) y C3 (con disparo natural) **no se admitieron**: no bajaban la Σz² de ajuste lo bastante (> 2,5).
- Fallos declarados antes del torneo:
  - sin un sello de ≥ 0,71 nS, que no es creíble, no tiene reposo estable a −45,3 mV;
  - con la entrada de la red no responde al olor (J6).

## 3.4 Controles

- **full-v3:** el modelo de la misión 3, **congelado y sin tocar**, envuelto en el contrato.
- **ln-generica:** la neurona genérica del motor de la red.

Sirven para saber dónde está el listón y para comprobar que el examen distingue. En la Fase 1, la v3 falló donde se esperaba (M3B-12).
