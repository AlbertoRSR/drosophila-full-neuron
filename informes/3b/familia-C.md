# Familia C · construcción del candidato (Fase 2) — modelador C, 04/12/2026

> **Estado final de la Fase 2 (M3B-27):**
> - **Candidato de la familia C al torneo: `modelos/full-C` (C1 v2), con 6 números libres:** τ_m, ḡ_Na, ΔV_Na, p, E_L y g_c, este último por sensibilidad. Pasa las pruebas numéricas (commit 7e7af57).
> - Σz² de ajuste con J6 = 33,8 (sin J6, 7,0).
> - **Fallos declarados antes del torneo:**
>   - no responde al olor (J6 = 0 Hz; §9, §16);
>   - no reposa en el estado de la 3C con su ruido: J2-V0 sale de la máscara (§7.5, §17.3);
>   - J4 ≈ 0 (§2).
> - **Variantes probadas y no admitidas:**
>   - **C2** (`modelos/full-C2`, potasio sostenido): Σz² 31,7, solo −2,1 frente a C1 v2, por debajo del listón de 2,5 (§8, §18);
>   - **C3** (`modelos/full-C3`, disparo natural): Σz² ≈ 68–72 (§11–14).
>   - No se gastan más corridas en ellas.
> - La historia completa sigue abajo, por orden.

*Aislado: no he leído nada de A ni de B ni de `datos/3b/comprobacion/`. Solo datos de ajuste. 0 corridas×semilla de cola: todo son cuentas ligeras en servercasa, con nice, en el banco aislado como módulo (bloque «ajuste») y con las medidas del examen. Lo rehace `informes/3b/familia-C-analisis/` (`ajuste.js`, `rejilla.sh`, las listas `*.txt` y sus salidas `*.jsonl`). Plan: `informes/3b/plan-C.md` v2.*

**Siglas.**
- Σz² = suma de las z² de los datos de ajuste, con las σ del examen.
- K1 y K2 = las pruebas que tumbarían el plan.
- f = fracción del voltaje del soma que llega al árbol.

## 1. El candidato: `modelos/full-C/`

Es el «árbol de sodio con soma satélite» del plan, con dos compartimentos: el soma (4,8 pF) y el árbol (590 pF), con áreas reales de FlyWire, unidos por la neurita (g_c ≈ 32 nS, f ≈ 0,52). El sodio Para va en el árbol, con su inactivación rápida y lenta medidas. El disparo se declara por despegue regenerativo y usa una plantilla. Las ecuaciones y el sentido de cada término están en `modelos/full-C/LEEME.md`; el origen y uso de cada número, en `parametros.json`.

**Valores ajustados:** τ_m = 20 ms, ΔV_Na = +2,5 mV, ḡ_Na = 500 nS (0,85 nS/pF), p = 0 y E_L = −58,8 mV (calibrado).

**Aviso importante (encontrado al cerrar, 04/12): el reposo tiene un pliegue.**
- Entre −52,5 y −41,7 mV no hay ningún estado estacionario estable: la corriente de ventana de Para (donde se solapan activación e inactivación) da pendiente negativa.
- Sin sostén, la célula reposa a −55,4 mV.
- Con 20 pA queda a −52,5 mV; con 25 pA salta a −41,7 mV, sin disparar.
- En la 3C, el sostén la deja en −41,7 mV, no en −45,3 mV (J2-V0 z = +0,9, cumple solo por la σ entre células de 4 mV).
- La regla con la que calibré E_L («−45,3 es raíz») da una raíz **inestable**: E_L no cumple lo que declaré (Ibias_3C = 0). Hace falta 24,5 pA.

**Ajuste** (banco ligero, sin ruido):

| Dato | J2-V0 | J2-salto | J2-meseta | J3-3C | J3-S (LJP −13) | J1-tau | J4 |
|---|---|---|---|---|---|---|---|
| z | +0,90 | +0,08 | 0,00 | −1,61 | −1,35 | +0,51 | −1,77 |

**Σz² = 8,6.** El valor final lo darán el registro calibrado por el guion del técnico y J6.

## 2. Lo que dijeron las pruebas del plan

### K1: ¿hay ventana para el sodio en el árbol dentro del rango de Wang?

**Sí por la regla z, no en sentido estricto.** Pide quitar el sodio persistente (rejillas 3–8, `control_p.jsonl`), y la célula no puede reposar exactamente a −45,3 mV (pliegue, §1).

- **Con el 10 % persistente de Wang (ovocito),** el reposo a −45,3 mV es inestable o biestable en todo el rango (`rejilla3.jsonl`, `rejilla6.jsonl`).
  - Solo sale con ΔV_Na ≈ +15 mV (Σz² 13,8), unos 10 mV más allá de la variante más positiva.
  - Frase: «no ha salido dentro del rango de Wang con p = 0,10 (condiciones: τ_m 12–50 ms, ḡ_Na 100–1200 nS, ΔV_Na −5…+15 mV, g_c 32 nS, banco sin ruido)».
- **Con p ≤ 0,015** sale dentro del rango: Σz² 8,6–9,4, todas las |z| ≤ 1,8.
- **Control de p:**
  - con p ≥ 0,06 se rompe (Σz² ≥ 29);
  - p = 0 se gana su sitio (ΔΣz² ≈ 20 > 2,5), y queda en el borde físico de su margen;
  - apoyo biológico: en neuronas de mosca, O'Dowd 1988 ve el sodio casi totalmente inactivado a −20 mV;
  - es una **elección tomada mirando J2-V0**, y cuenta.
- **Lectura:** para estar callada a −45,3 mV y disparar en Salman desde −62,5 mV, la Full no puede tener sodio que no se inactive. La diferencia entre los dos registros es de **estado**: desde abajo hay sodio disponible; a −45 mV, menos.

### K2: ¿sale J4 de la cinética del sodio?

**No.** El modelo da J4 ≈ 0 (z ≈ −1,8). Cumple solo porque la σ del examen es ancha (0,5·real). La inactivación rápida se recupera entre disparos, y la lenta casi no entra en un disparo de 1 ms (τ de entrada de 3,6 s).

No añado ninguna pieza: aunque llevara J4 a z = 0, la mejora máxima (z² ≈ 3,1) no supera el listón de dos números nuevos (más de 5). Por eso `depende_de_J4` = [].

Frase: «no ha salido la subida del umbral con el sodio Para solo (condiciones: las cinéticas de Wang y O'Dowd ×/÷1,4, plantilla de 0,5–2 ms, V_r −60…−40)».

### M3: sensibilidad de los números fijados (`sensibilidad.jsonl`, `sens2.jsonl`)

Mi predicción queda refutada en parte (nota de pizarra hip-M3).

- **Cambian el régimen** (Σz² de 8,6 a 50–85):
  - **g_c** ×0,5 y ×3;
  - **τ_m** +12 %;
  - ḡ_Na −20 % y +30 % (el valle va de 450 a 550 nS).
- **Mueven el ajuste menos de 1σ:**
  - E_Na de 55 a 85 mV (113 mV no aplica al árbol);
  - τ del sodio ×/÷1,4;
  - pesos y τ de la inactivación lenta (también los de TEH1);
  - plantilla: 0,5–2 ms y 0/+40 mV;
  - V_r de −60 a −40 mV;
  - umbral de pendiente de 10 a 40 mV/ms (con el respaldo de 0 mV).
- **Cm** no tiene efecto si ḡ_Na se lleva como densidad.
- **«Sensibles» para el bloque R:** τ_m y g_c.

**Riesgo declarado (K3, robustez):** además del pliegue del reposo (§1), que es un salto de 11 mV con 5 pA: el candidato vive en un valle estrecho. Con +12 % de τ_m la 3C ya no queda callada en su meseta. El bloque R mueve los sensibles ±10 %: puede salir «interruptor». Lo digo antes del torneo.

## 3. Números libres (para la firma del matemático)

**7:** τ_m, ḡ_Na, ΔV_Na, p (elección mirando J2-V0), E_L (calibrado), g_c (fijado por la geometría, pero cuenta porque el ajuste depende de él) y la elección «sodio solo en el árbol».

- Son 2 más que el objetivo de 5 y 1 menos que el tope de 8.
- Por el listón del BIC, p se gana su sitio (ΔΣz² ≈ 20).
- g_c no se ajustó: viene de la geometría y no hay alternativa ajustada con la que compararlo.
- El registro va aparte (M3B-05).

## 4. Cambios respecto al plan v2 (y por qué)

1. **Disparo por despegue** (dV_d/dt ≥ 20 mV/ms, o V_d ≥ 0 mV) en vez de «V_d ≥ 0 mV». Con el criterio antiguo, el pie del disparo que mide el examen en el soma saltaba de forma artificial (rejillas 1–5, descartadas). Es la definición fisiológica del despegue y no mueve el ajuste en 10–40 mV/ms.
2. **p = 0** (ver K1).
3. **g_c fijado con la geometría** (neurita de 66 µm, radio 0,74 µm, Ri = 100 Ω·cm ⚪), en lugar de ajustado. Cuenta igual.
4. **Arreglos del modelo durante la construcción:**
   - el estado estacionario toma la raíz estable más baja;
   - en mi banco, la búsqueda de Ibias se queda en la rama sin disparos.
   - Las rejillas 1–2 se hicieron con esos fallos y no valen. Valen la 3 y siguientes.
5. **Análisis fuera de `modelos/full-C/`**, para no cambiar la huella de la carpeta que sella el registro.
6. **Nada se ajustó a disparos del escalón de la 3C:** mi banco no los cuenta.

## 5. Pendiente (no lo hago yo)

- Técnico, ya encargado por el director:
  - `calibrar_registro.js` y su `--instalar`;
  - `calibrar_olor.js` (J6);
  - pruebas numéricas y de coste.
- Biólogo: firma de p = 0 y del criterio de disparo.
- Matemático: firma del recuento.
- Revisor: el candidato, incluida la calibración declarada tarde.

## 6. Predicciones para el torneo (escritas antes)

1. **N1:** el rebote crece con la duración de la hiperpolarización (pendiente > 0), por la recuperación lenta del sodio.
2. **B:** la 3C queda casi callada en la meseta; si dispara, se espacia con el tiempo.
3. **A2g:** la respuesta crece con la intensidad del olor (el olor entra por el árbol).
4. **R y A1:** riesgo de interruptor (§2) y de saltos entre los dos estados de reposo con el ruido de la red (§1).

## 7. Correcciones tras la firma del biólogo (`informes/3b/firma-biologo-C-f2.md`), 04/12

1. **E_L:** `parametros.json` guardaba −50 mV, pero el ajuste se hizo con −58,82 (mi banco lo fijaba en memoria). Corregido en aafc7dc; el técnico recalibra el registro desde ahí.
   - Con −50, el ajuste da Σz² = 15,0 y la célula reposa a −37 mV sin sostén.
2. **Curvas de Para:** «🟢 componentes, ⚪ la media».
3. **g_c:**
   - Mi cuenta suma segmento a segmento, con el radio de cada trozo, y da 31 MΩ ≈ 32 nS. La del biólogo, con el radio mediano uniforme, da 38 MΩ ≈ 26 nS.
   - **Sensibilidad** (`sens3.jsonl`): con g_c = 26 el ajuste se rompe (Σz² 83); con 12, 20, 32 y 64 no (≈ 9).
   - **La respuesta no es monótona:** el candidato está en un borde de régimen. Lo añado al riesgo K3.
   - Con Ri de 100 a 270 Ω·cm (las PN dan 102–266), g_c va de 32 a 12 nS.
4. **p = 0, predicción comprobable** (biólogo, datos-que-faltan n.º 3): **si la Full tiene una corriente persistente como la del ovocito (≥ 6 % del pico), este modelo cae.** O'Dowd habla de la disponibilidad del pico; solo indirectamente de la corriente persistente.
5. **¿Qué mantiene la 3C a −45,3 mV?** En el modelo, **nada**.
   - **El modelo no reproduce el estado estable de la 3C** (callada y estable a −45,3 mV durante ≥ 12 s, MISION §2.3) **salvo que el registro llevara una conductancia de sello que Barth-Maron no declara.**
   - Un sostén solo no basta: −45,3 mV cae dentro del pliegue (§1) y es inestable con cualquier corriente constante.
   - Una conductancia de sello añade pendiente positiva y podría estabilizarlo. **No lo he probado.** La gSello que calibre el guion lo dirá; si no basta con 0–2 nS, el desacuerdo es definitivo.
   - El z dentro de la σ de 4 mV **no lo arregla**: es un fallo del modelo frente al estado de la 3C, y la 3C ya es el registro que lo tumba (biólogo, adenda a `firma-biologo-C-f2.md`).
   - **Cuenta hecha** (`familia-C-analisis/pendiente_reposo.js` y `.txt`, estado estacionario, sin simular):
     - la pendiente de la curva corriente–voltaje a −45,3 mV es −0,71 nS, así que solo un sello de **≥ 0,71 nS** (por debajo de 1,4 GΩ) haría estable ese punto;
     - cerrar todo el pliegue pide ≈ 6 nS (la pendiente más negativa es −6,0 nS, a −48 mV);
     - la regla del biólogo, escrita antes de esta cuenta, dice que más de ≈ 0,5 nS no es creíble: los sellos medidos con esa pipeta son de ≈ 0,1 nS (Gouwens y Wilson 2009).
   - **Conclusión (lectura biológica, no veredicto).**
     - Con el criterio de plausibilidad del biólogo (sello creíble ≤ 0,5 nS), el candidato no reproduce el reposo estable de la 3C. Lo leo como fallo físico del candidato: «no puede salir el reposo estable de la 3C con un sello creíble, porque −45,3 mV cae en la pendiente negativa de la corriente de ventana del sodio (demostrado; condiciones: valores de aafc7dc, h = h∞, s = s∞, sello ≤ 0,5 nS)».
     - **Esto informa, no decide:** el examen congelado acota gSello a 0–2 nS (calibrar_registro.js), así que el guion puede encontrar un sello de 0,71–2 nS que estabilice el punto. Quien juzga el candidato es elegir.js.
     - Si el guion calibra una gSello por encima de 0,5 nS, el informe lo dirá junto al resultado.

## 8. Variante C2 (M3B-15): un potasio sostenido que estabiliza el reposo · `modelos/full-C2/`

**Pieza:** un potasio sostenido, no inactivante, tipo Shab, en el árbol.
- Activación a la mitad a −10 mV (Peng y Wu 2007, Tabla 2, neuronas T4 silvestres; corregido por el biólogo, porque el −15 era la corriente de pico del potasio total).
- E_K = −97,6 mV; pendiente k = 12 mV ⚪; τ_n = 5 ms ⚪.
- La firma el biólogo. Predicciones escritas antes en la pizarra (hip-C2, hip-C2sens).
- La línea de calibración se envió al director antes de la rejilla.

**Cuenta previa** (`pliegue_K.txt`, sin simular): entre 16 y 90 nS de potasio sostenido dejan estable la curva corriente–voltaje entre −70 y −38 mV.

**Resultado** (`c2_rejilla1.jsonl`, `c2_rejilla2.jsonl`, banco ligero, solo ajuste, 0 corridas de cola):
- **Con gK ≥ 20 nS la célula reposa estable a −45,3 mV sin sostén y sin disparar.** El fallo de C1 (§7.5) desaparece.
- **Punto C2:** gK = 90 nS, τ_m = 25 ms, ΔV_Na = +5 mV (en el borde del rango de Wang), ḡ_Na = 500 nS, E_L = −48,4 mV.
- **Σz² de ajuste ≈ 5,0** (4,9–5,3 según el redondeo de E_L y la búsqueda de Ibias de mi banco), todas las |z| ≤ 1,8. E_L se guarda con 4 decimales (−48,4087), porque el ajuste es sensible a ±0,01 mV.
- Con gK = 220 sale 4,1, pero pide E_L = −33 mV (poco físico para una fuga). El paisaje no es monótono.

**Admisión del 8.º número** (debe bajar Σz² > 2,5):

| Comparación | Σz² | Diferencia | ¿Cumple? |
|---|---|---|---|
| frente a C1 entregado | 8,6 → 5,0 | −3,6 | sí |
| frente al control gK = 0 reajustado en la misma rejilla | 6,6 → 5,0 | −1,6 | no |

La ganancia de verdad (reposo estable a −45,3 sin sostén) apenas se ve en Σz², porque el Ibias del registro iguala J2-V0. **Decide el matemático.**

**Sensibilidad** (`c2_sens.jsonl`, `c2_sens_inact.jsonl`):
- **Más robusto que C1:**
  - g_c entre 16 y 64 nS da Σz² de 2,0 a 6,3 (en C1, 26 nS lo rompía);
  - ḡ_Na ±10 % y gK ±11 % dan Σz² ≤ 7,3;
  - τ_m +10 % da 5,7.
- **Lo que empeora:**
  - τ_m −10 % da Σz² 21,4: J4 cae a −4,5 (la subida del umbral se vuelve bajada);
  - V½K = −14 da 16,8, y τ_n = 2,5 ms da 12,1, sobre todo por J4.
- **Sensibles propuestos para el bloque R:** τ_m y ḡ_Na.
- **Inactivación lenta del potasio** (condición del biólogo): con τ de 0,4 o 1 s y q∞ con V½ −50 o −40 ⚪, **el reposo ya no se sostiene a −45,3** (cae a −49…−55 mV, J2-V0 z +1,1…+2,3). Lo que cuenta es la posición de q∞, no τ.
  - **El arreglo de C2 depende de que el potasio sostenido no esté inactivado a −45 mV.**
  - No hay dato de la inactivación estacionaria del potasio sostenido. Va para el biólogo a datos-que-faltan.

**Recuento: 8** (el tope):
- τ_m, ḡ_Na, ΔV_Na, p, E_L, g_c, gK y la elección «sodio solo en el árbol»;
- g_c sigue contado, aunque en C2 ya no cambia el régimen: si el matemático lo descuenta, son 7.

**Pendiente:** registro y olor_Hz de full-C2 (técnico), firma del recuento (matemático) y revisión.

## 9. Fallo de fondo: la célula no responde al olor (J6) · 04/12

**Lo que vio el técnico** (montaje de full-C, `banco/resultados/m3b/olor_full-C_…c2caba.json`):
- en la red, full-C casi no responde al olor: J6 ≈ 1 Hz con olor_Hz de 40 a 62, y −1 Hz con 3000–6000 Hz;
- queda **z(J6) = −5,1** (el dato real son 83 Hz).

**Diagnóstico aislado** (`familia-C-analisis/fI_arbol.js` y `.txt`; conductancia excitadora constante en el árbol, E = 0, 1 s, sin ruido):

| Modelo | Respuesta a la entrada en el árbol |
|---|---|
| C1 | 14 → 23 → 36 disparos/s con 1, 2 y 4 nS; con 8 nS o más, **bloqueo** (1 disparo y meseta a −22…−16 mV) |
| C2 | **ningún disparo** de 1 a 64 nS; meseta de −42 a −23 mV |

**Por qué** (lectura física, con los datos):
- En las curvas de Para medidas por Wang (con el desplazamiento ajustado), la inactivación (V½ ≈ −34 mV) queda a la izquierda de la activación (≈ −22 mV).
- Una despolarización lenta, la de una entrada sostenida, inactiva el sodio antes de que despegue: es acomodación y, al final, bloqueo.
- La célula solo dispara cuando parte de un estado con sodio disponible y la subida es rápida, como en los escalones de Salman desde −62 mV.
- C2 lo agrava: reposa a −45,3 mV, con parte del sodio ya inactivado, y el potasio frena la subida.

**Frase acotada:** «no ha salido una respuesta sostenida de decenas de Hz a una entrada en el árbol con el sodio Para de Wang y sin potasio de repolarización (condiciones: plantilla de disparo con V_r −50 mV; ḡ_Na 500 nS; valores de C1 y C2; entrada constante, sin ruido)».

**Consecuencia:**
- los dos candidatos fallarán A2r y probablemente A2g;
- la idea de la familia (el umbral sale de la disponibilidad del sodio, con el sodio solo en el árbol) **no basta**: falta algo que devuelva el sodio en cada ciclo.
- Candidatos físicos:
  - un potasio de repolarización que lleve el árbol por debajo de −60 mV tras cada disparo;
  - una activación del sodio que no sea instantánea;
  - sodio con curvas más positivas que las de Wang.
- Cualquiera de ellos es una pieza nueva y el recuento ya está en el tope (8).

## 10. C1 v2 (M3B-17) y el control de «sodio solo en el árbol» · 04/12

- **C1 v2** (`modelos/full-C`): es el control anidado gK = 0 reajustado de la rejilla de C2.
  - τ_m = 25 ms, ΔV_Na = 0 mV, ḡ_Na = 400 nS, p = 0, E_L recalibrado = −61,1 mV, con la misma regla.
  - Código: añade la opción `Na_soma_factor`, apagada en el candidato.
- **Su Σz² de ajuste no está bien definida: de 6,6 a 14,8** según el último decimal de E_L (J2-V0 de +0,3 a −2,1).
  - Es otra vez el pliegue del reposo (§7.5): el estado de la 3C es inestable y lo que resulta depende de cómo cae la búsqueda del sostén.
  - **Mandan las z del guion del técnico**, no las de mi banco.
- **Control de la elección «sodio solo en el árbol»** (`c1v2_control_soma.jsonl`; predicción en la pizarra, hip-NaSoma):
  - con sodio también en el soma, a la misma densidad, reajustado: mejor Σz² **6,01**;
  - con sodio solo en el árbol: **6,58**;
  - **la elección no se gana su sitio** (le haría falta bajar > 2,5, y sale +0,6 a favor de la alternativa);
  - motivo: el soma es el 0,8 % del área, así que la diferencia no se nota con estos datos.
  - Se mantiene contada (7 libres) y se dice así.

## 11. Variante C3 (M3B-16): disparo natural con potasio de repolarización · CONDICIONAL (§12)

**Pieza** (firmada por el biólogo como ⚪, `firma-biologo-C-f2.md` §C3): la plantilla + V_r se sustituye por un disparo natural. Lo repolariza el potasio sostenido tipo Shab de C2, en densidad alta. Predicción escrita en la pizarra (hip-C3); calibración declarada antes (ESTADO-3B).

**Entrada sostenida en el árbol** (`fI_arbol.js`; J6 pide ≥ 83 Hz sin bloqueo):

| ḡ_Na / gK (nS) | Respuesta | Juicio |
|---|---|---|
| 3000 / 1000 | 10 → 89 disparos/s al subir la entrada de 1 a 64 nS, sin bloqueo | lo que pide J6 |
| 3000 / 3000 | salta a 80 Hz con la entrada mínima | interruptor |
| ≤ 1000 / cualquiera | 0–4 disparos/s | no dispara |

Para disparar a 80 Hz con las curvas de Wang hacen falta ≈ 3000 nS de sodio. Eso son unos 50 mS/cm², ≈ 100 veces lo medido en cultivo (biólogo). El cociente gK/ḡ_Na es 0,33, dentro de su rango de cultivo.

**Ajuste** (`c3_rejilla1.jsonl`, `c3_rejilla2.jsonl`; 135 puntos):
- **mejor Σz² = 24,7**, con J2-V0 −3,3 y J2-meseta −2,6 (ḡ_Na 3000, gK 600, τ_m 30, ΔV_Na +2,5), y con E_L = −88 mV para conseguirlo;
- los puntos con J2-V0 ≈ 0 piden E_L absurdos (de −26 a +68 mV);
- **el sodio que hace falta para la respuesta al olor trae una corriente de ventana a −45 mV demasiado grande** para que la célula repose allí y se quede casi callada en la meseta de la 3C.

**Frase acotada:** «no ha salido, con el sodio de Wang (ΔV_Na −2,5…+5), en un árbol de un solo compartimento, a la vez el reposo estable a −45,3 mV con la meseta de la 3C (J2) y una respuesta sostenida de ≥ 83 Hz a la entrada en el árbol (J6) (condiciones: ḡ_Na 400–4000 nS, gK 100–3000 nS tipo Shab, τ_m 20–35 ms, p = 0, g_c 32 nS, banco sin ruido)».

**Lectura de la familia:**
- con este sodio, la Full no puede ser a la vez una célula tranquila a −45 mV y una que dispare a 80 Hz con su propia membrana;
- o falta otra pieza que separe las dos cosas en el espacio o en el tiempo, por ejemplo una zona de disparo distinta del resto del árbol, o un sodio con curvas más positivas;
- o la 3C y el olor no son del mismo estado de la célula.
- Va a datos-que-faltan: la curva del sodio medida en la Full.

**Al torneo:** ver §12.

## 12. Corrección: J6 también es de ajuste, y eso cambia la comparación · 04/12

En §11 comparé solo J1–J4, y J6 (el pico con olor, 83 Hz) también es de ajuste (MISION §2.2).

| | Σz² de J1–J4 | z(J6) | Σz² con J6 |
|---|---|---|---|
| C1 | 6,6–14,8 | −5,1 (técnico, en C1 v1; C1 v2 tiene el mismo bloqueo) | ≈ 33–41 |
| C3 (ḡ_Na 2000, gK 400, τ_m 25, ΔV_Na +5) | 25,7 (todas las \|z\| < 3; la peor, J3-3C −2,8) | pendiente: la entrada en el árbol da 6 → 98 disparos/s sin bloqueo (`c3_fI_mejores.txt`), así que puede llegar a 83 Hz con la escala del olor | ≈ 26 si J6 queda en \|z\| ≈ 0 |

- **C3 es un candidato condicional.** Hay que calibrar su olor_Hz (2 corridas×semilla, técnico) y que el matemático compare con J6 incluido.
- **Si C3 gana a C1 frente a su control anidado** (C2 reajustado, con plantilla), entra al torneo en lugar de C2. Ese control también hay que puntuarlo con J6: C2 da 0 disparos con entrada en el árbol, así que su J6 será muy malo.
- **Las elecciones que miré con la tasa en el árbol solo usan J6** (≥ 83 Hz sin bloqueo). No he mirado la gradación con el olor (A2-grad).

## 13. C3: sensibilidad pedida por el biólogo (gK/ḡ_Na y τ_n ×/÷2) · 04/12 (M3B-19)

Punto C3: ḡ_Na = 2000, gK = 400 (cociente 0,2), τ_m = 25, ΔV_Na = +5. Ficheros `c3_sens_fI.txt` y `c3_sens.jsonl`.

| Variante | Entrada en el árbol (1 → 64 nS), disparos/s | Σz² de J1–J4 |
|---|---|---|
| base (gK/ḡ_Na 0,2; τ_n 2,5 ms) | 0, 6, 16, 29, 45, 65, 98 · graduada, sin bloqueo | 25,7 |
| gK/ḡ_Na 0,1 (gK 200) | 0, 0, 13, 56, **3, 1** · bloqueo a partir de 32 nS | 25,4 |
| gK/ḡ_Na 0,5 (gK 1000) | **42**, 45, 50, 58, 72, 91 · salta a 42 Hz con 2 nS (interruptor) | **94** |
| τ_n ×0,5 (1,25 ms) | 6, 22, 39, 60, 93, **4** · bloqueo a 64 nS | **88** |
| τ_n ×2 (5 ms) | 7, 15, 23, 33, 48, 72 · graduada | **69** |

**Lectura:**
- El disparo graduado y sin bloqueo **sobrevive solo en una franja estrecha** (gK/ḡ_Na ≈ 0,2, τ_n ≈ 2,5–5 ms).
- Con un cociente ≤ 0,5, el disparo existe, pero con 0,1 se bloquea y con 0,5 se vuelve interruptor.
- El ajuste es aún más frágil: τ_n ×/÷2 o gK ×2,5 lo rompen (Σz² 69–94).
- **Riesgo alto de «interruptor» en el bloque R.** Lo digo antes del torneo.

**Condiciones del biólogo que van en el informe:**
- el sodio de C3 es unas **70–100 veces** el medido en cultivo (O'Dowd, «500 pS/pF»);
- el potasio, unas 30–40 veces;
- la frase acotada de C3 está en §11.

## 14. z OFICIALES del montaje (técnico, MONTAJE OK, 04/12) · lo que cambian

Registro y olor calibrados por los guiones del banco. J3-3C no está: se mide en la corrida B.

| | J2-V0 | J2-salto | J2-meseta | J1-tau | J3-S | J4 | J6 | Σz² sin J6 | **Σz² con J6** |
|---|---|---|---|---|---|---|---|---|---|
| C1 v2 | 0,00 | −1,52 | 0,00 | 0,89 | −1,29 | −1,93 | −5,17 (0 Hz) | 8,5 | **35,2** |
| C2 | 0,02 | 0,48 | 0,00 | 0,53 | −0,53 | −0,64 | −5,17 (0 Hz) | 1,0 | **27,9** |
| C3 | −1,42 | −1,98 | −6,33 | 0,16 | −2,14 | −1,91 | −4,18 (15,8 Hz) | 54,3 | **71,8** |

**Lo que cambia:**
1. **C3 se descarta.** Con el ruido calibrado, la meseta de la 3C falla (−6,3). En la red se satura en 15,8 Hz con olor_Hz = 1393. Además la regla del guion eligió gSello = 1,5 nS, por encima de lo creíble según el biólogo (≤ 0,5).
2. **C2 frente a C1 v2, con las z oficiales:** 27,9 frente a 35,2, una diferencia de **−7,3** (sin J6, −7,5). Supera el listón de 2,5 del 8.º número.
   - La decisión M3B-17 («C2 no se admite», −1,6) se tomó con las cifras de mi banco ligero, sin ruido y con mi búsqueda de sostén.
   - **Que el matemático la rehaga con las z oficiales.**
3. **C2 no pasa la prueba numérica de paso de tiempo a la mitad** (`numericas_full-C2_…515ad2.json`; la deriva sí pasa). C1 pasa con el mismo criterio de disparo. Hay que entenderlo antes del torneo; no lo he mirado.
4. **Ninguno de los tres responde al olor como la Full real** (83 Hz): C1 y C2 dan 0 Hz, C3 15,8 Hz. Es el fallo de fondo de la familia (§9, §11).

**Presupuesto de C:** 38 de 60 corridas×semilla (recuento oficial de presupuesto.js; el técnico corrigió el 45 que dio primero).

## 15. Candidatos de C al torneo (M3B-24) y el arreglo numérico de C2 · 04/12

**Decisión M3B-24** (con las z oficiales):
- Van **C2 y C1 v2**. C3 no se admite.
- **«Sodio solo en el árbol» deja de contar**, porque su control no la distingue.
- Recuento: **C1 v2 = 6 libres** (τ_m, ḡ_Na, ΔV_Na, E_L, p y g_c, este último por sensibilidad) y **C2 = 7** (los mismos más gK).
- **Condición para C2:** pasar las pruebas numéricas, que el técnico recalibre el registro y vuelva a medir con J6, y que siga bajando Σz² > 2,5 frente a C1 v2.

**El fallo de paso a la mitad de C2** (`familia-C-analisis/dt_C2_conv.txt`; predicción en la pizarra, hip-dt):
- **Mi predicción de un salto de rama queda refutada.** Era **error de integración**: la diferencia cae a la mitad cada vez que se divide el paso.
- **Causa:** soma y árbol se integraban por separado, uno tras otro, con la conductancia de sodio del principio del subpaso. Con 30 pA, la célula hace excursiones lentas que no llegan a disparo (hasta −16 mV) y son muy sensibles a ese error.
- **Arreglo** (`modelos/full-C2/modelo.js`):
  - soma y árbol se resuelven **juntos**, con un Euler implícito de 2×2;
  - el sodio se vuelve a evaluar en el punto medio (predictor-corrector);
  - el subpaso baja a **0,003125 ms**: RMS de dt frente a dt/2 = 0,34 mV (< 0,5);
  - las z de ajuste cambian < 0,05 con dt/2;
  - el coste sube unas 8 veces (≈ 0,13 s por célula y segundo simulado, estimado; lo mide el técnico).
- **C1 v2 seguramente también falla:** en mi prueba local da RMS 4,0 mV y 2 frente a 3 disparos a dt, aunque converge desde dt/2. Que el técnico le pase la prueba oficial. Si falla, el mismo arreglo vale, y su registro se recalibra.

**La frase del olor, para las dos (M3B-24):** «no ha salido respuesta al olor: J6 = 0 Hz en la red con olor_Hz de 40 a 1000 (C1 v2 y C2), por acomodación y bloqueo del sodio de Wang en un árbol sin potasio de repolarización (§9); C3, que la buscaba, no ajusta (§11, §14)».

## 16. Hallazgo del diagnóstico del banco en la red (técnico; M3B-26) · 04/12

- **La excitación de la red llega bien** a C1 v2 y C2: ≈ 80 pA tónicos en reposo y ≈ 145 pA con olor.
- Con esa entrada, **los dos quedan en bloqueo por despolarización ya en reposo** (≈ −30 a −41 mV) y no disparan.
- Es el mismo fallo de fondo declarado en §9: el sodio de Wang se inactiva con una entrada sostenida en el árbol, y no hay un potasio que lo devuelva en cada ciclo.
- **No ajusto nada mirando el reposo en la red** (A1 es de comprobación, M3B-26). Queda como hallazgo y como predicción para el torneo: **C1 v2 y C2 fallarán A2r**, y en A1 estarán callados por bloqueo, no por estar en reposo.
- **Traza del técnico** (C1 v2, montaje, semilla 9501: `banco/resultados/m3b/diag_red_s9501_opc-LOCAL1-TIPOmontaje-TRAZA1_20261204-112652-17e803.json`):
  - parte de −57,2 mV; con la primera entrada (≈ 130 pA) **salta a −18,7 mV y ya no vuelve**: −25, −28 y −30 mV a 1, 2 y 3 s, aunque la excitación baje a ≈ 20 pA; con olor, entre −30 y −40 mV;
  - 1 disparo en 5 s; soma y árbol van juntos (diferencia < 0,3 mV).
- **Lectura:** es el **pliegue del reposo** (§1, §7.5) en la red. La célula es biestable: un empujón la pasa a la rama alta, donde el sodio está inactivado, y nada la devuelve, porque C1 no tiene potasio. Hay histéresis: al bajar la entrada no regresa.
- C2 tiene el reposo estable a −45,3 mV en aislado, pero con ≈ 80 pA tónicos también acaba bloqueada (§9: con entrada en el árbol no dispara).

## 17. Respuesta a la revisión del candidato (`informes/3b/revision-candidato-C.md`) · 04/12

1. **Paso a la mitad de C1 v2** (3.1): en `modelos/full-C` va el mismo integrador acoplado que en C2 (§15), con dtSub 0,003125 ms.
   - Prueba local con el estímulo de numericas.js: RMS 0,18 mV y 4 = 4 disparos; con el esquema viejo eran 3,49 mV y 2 frente a 3.
   - Las z de ajuste con dt/2 cambian ≤ 0,15 (J4: −0,87 → −1,02).
   - Hay que recalibrar el registro y repetir la prueba oficial (técnico).
2. **J6 = 0** (3.2): la explicación, con la traza de la red, está en **§9 y §16**: bloqueo por despolarización, y en C1 la célula salta a la rama alta del pliegue y no vuelve. Frase acotada en §15.
3. **El estado de la 3C no es fiel** (3.3), y lo declaro como hallazgo:
   - con el ruido de su registro, C1 v2 **no reposa**: va de −58 a −10 mV (media sin máscara ≈ −38);
   - **su J2-V0 = −45,3 sale de la máscara, no de la célula**; es el pliegue de §7.5;
   - **el informe no debe dar J2-V0 de C1 por bueno sin esta nota**;
   - Corrección (revisor, OK candidato-C): con el registro nuevo, la fidelidad formal de B **pasa** con la máscara del examen; el bloque B se juzgará normalmente y lo que pase en reposo lo dirá R1.
4. **Recuento** (3.4):
   - `full-C` → numeros_libres.n = **6** (M3B-24);
   - `full-C2` → **7**: lo cambio cuando el técnico termine su calibración en marcha, porque tocar su `parametros.json` rompe el sello.
5. **Correcciones del biólogo, hechas** (commit aafc7dc): E_L guardado igual a su origen, la marca «🟢 componentes, ⚪ la media» de las curvas de Para y la cuenta de g_c (32 nS tramo a tramo, aceptada por el biólogo; sensibilidad a Ri en §7).
6. **Mensajes con trabajo de otras familias:** no me ha llegado ninguno. No he abierto `informes/3b/recuentos-f2.md`.

## 18. z oficiales con el integrador nuevo (técnico, 04/12): C2 ya no pasa la regla frente a C1 v2

| | J2-V0 | J2-salto | J2-meseta | J1-tau | J3-S | J4 | J6 | Σz² sin J6 | **Σz² con J6** |
|---|---|---|---|---|---|---|---|---|---|
| C1 v2 (7e7af57; pasa dt/2 y la deriva; coste 0,109 s por célula y segundo simulado) | 0,03 | −0,58 | 0,01 | 0,89 | −1,48 | −1,93 | −5,17 (0 Hz) | 7,0 | **33,8** |
| C2 (415a6a5; pasa dt/2 y la deriva; coste 0,124 s) | 0,03 | 0,69 | −0,01 | 0,53 | −1,03 | −1,77 | −5,17 (0 Hz) | 5,0 | **31,7** |

- **Diferencia C2 − C1 v2 = −2,1** (sin J6, −2,1): **no llega al listón de 2,5** del número de más (gK).
- La ventaja de −7,3 de §14 venía en parte del integrador viejo, que no convergía: C1 v2 tenía allí un J2-salto de −1,52 y ahora de −0,58.
- **Que el matemático rehaga M3B-24 con estas z.** Por la regla, C2 dejaría de admitirse y al torneo iría solo C1 v2.
- Las z de C2 son con el registro de 415a6a5. El técnico las repite cuando selle el registro con n = 7 (d37ed97), que solo cambia el recuento.
- Presupuesto de C: 55 de 60, más 3 de la recalibración de C2, ≈ 58.

## 19. Decisión M3B-27 · 04/12

Con las z oficiales de los modelos arreglados, C2 no se admite: gK baja la Σz² solo 2,1 (< 2,5). **Candidato de C al torneo: `modelos/full-C` (C1 v2), con 6 libres.** C2 y C3 quedan como variantes probadas y no admitidas. No se gastan más corridas en C2.
