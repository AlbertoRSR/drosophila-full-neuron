# Revisión del candidato C1 v2 (`modelos/full-C`) antes de la Fase 3 · revisor · 2026-12-04

*Este archivo solo habla de la familia C, del examen y de los datos; lo puede leer el modelador C. C2 se revisará aparte cuando esté.*

Siglas: J = dato de ajuste; dt/2 = prueba de paso de integración a la mitad; DE = desviación típica del voltaje; Σz² = suma de errores al cuadrado.

## Veredicto: **BLOQUEO REVISOR candidato-C** (C1 v2)

Hay tres problemas de fondo y dos administrativos. La limpieza está bien.

## 1. Lo que está bien

- **Limpieza:**
  - en los manifiestos, sobre `modelos/full-C` solo han corrido `calibrar_registro`, `calibrar_olor`, `salman_umbral`, `numericas` y `coste`, **ningún protocolo de comprobación**;
  - en su código y en `familia-C.md` no hay referencias a `comprobacion/`, a Seki ni a Nagel;
  - las cifras S vistas por accidente están declaradas desde el plan;
  - aislado: no hay ninguna referencia a trabajo de otras familias.
- **Registro:** `--comprobar` → «SELLADO y al día»; `no_calibrado = []`; sensibles declarados (τ_m, ḡ_Na).
- **Arranque en estacionario:** la prueba de deriva pasa (10 s sin moverse, sin disparos).
- **Coste:** ≈ 0,016 s de cálculo por célula y segundo simulado, barato para la red.
- **Firma del biólogo** (`firma-biologo-C-f2.md`): sin vetos. Ver §3.4 para las correcciones que pidió.

## 2. Lo que he recalculado y mirado

- **Ventana de ajuste de la 3C**, simulada con su registro sellado (12 s antes y 0,7 s de escalón; ruido del registro; semillas 9201–9203). J2-V0 −45,28, J2-salto 4,25 y J2-meseta −24,17 mV. **Coinciden** con las z del guion del banco (J2-salto z −1,52).
- **La traza del ajuste (la miré).** En el estado de la 3C, **con su ruido, el modelo no reposa:** en las 5 semillas que probé, el voltaje va de unos −58 a −10 mV, con una media sin máscara de unos −38 mV.
  - El −45,3 de J2-V0 sale **porque la máscara tapa las excursiones**, no porque la célula esté ahí.
  - Además, la calibración del ruido eligió el lado de arriba de un salto: la DE sin disparos sale ≈ 3,7 mV frente a 1,09.
  - Es el «pliegue del reposo» que C ya había declarado (familia-C.md §7.5), visto ahora en la traza.

## 3. Problemas

1. **La prueba numérica oficial falla:** `numericas_full-C_…112343` da `paso_mitad.pasa = false`, con un rms fuera de los disparos de 3,5 mV (el límite es 0,5). **Sin pasar dt/2 no va al torneo.** El arreglo que ya tiene C2 (esquema de integración) se aplica a C1 v2 y se repite la prueba.
2. **J6 = 0: no responde al olor.** `calibrar_olor` no converge: con olor_Hz = 40 la Full da 0 Hz de pico, z −5,2. Así no puede pasar A2r ni A2-grad. Si es real, es un resultado (frase acotada); si viene del estado de reposo de arriba, hay que entenderlo antes del torneo. **Pido** la traza de la red en la calibración del olor y la explicación en `familia-C.md`.
3. **El estado de la 3C no es fiel** (§2): con la regla del examen, B saldrá «no fiel» (DE fuera de 0,5–2 veces 1,09). **Lo dejo dicho ahora para que no sea una sorpresa:** en la Fase 3 decidiré que su B no es fiel, salvo que el modelo cambie.
4. **Administrativos:**
   - **El recuento no coincide:** `parametros.json → numeros_libres.n = 7`, pero el recuento firmado (M3B-24) es **6** («sodio solo en el árbol» deja de contar). `elegir.js` lee ese número para el AIC: hay que corregirlo a 6 o justificar el 7.
   - **Las correcciones del biólogo** (E_L que no coincide con su origen, la marca de las curvas medias de Para, la cuenta de g_c): hay que confirmar en `familia-C.md` que están hechas, citando el commit.

**También:** que C declare si le ha llegado algún mensaje del equipo con trabajo de otras familias (alguien del equipo recibió por error un mensaje con recuentos ajenos). Si no le ha llegado ninguno, basta con una línea.

## 4. Qué levanta el bloqueo

- 3.1 (dt/2 pasa);
- 3.2 (J6 explicado, o frase acotada);
- 3.4 (n = 6 y las correcciones confirmadas).

El 3.3 no bloquea la entrada al torneo, pero queda escrito.

---

## Segunda ronda (7e7af57 / be6cd2d, M3B-27) · 2026-12-04 15:43

**OK REVISOR candidato-C** (full-C, C1 v2), con sus fallos declarados.
- **Prueba numérica oficial:** pasa (`numericas_full-C_…112942`, el sha del modelo d8113…, es el actual): deriva 0 y paso a la mitad con rms 0,02 mV.
- **Coste:** ≈ 0,016 s por célula y segundo simulado.
- **Registro:** «SELLADO y al día» (con el integrador nuevo); 6 libres en `parametros.json`, como el recuento firmado; sensibles τ_m y ḡ_Na.
- **Correcciones del biólogo hechas** (aafc7dc: E_L igual a su origen, la marca de la media de Para, g_c). **Ningún mensaje** con trabajo de otras familias (§375 de familia-C.md).
- **J6 = 0, explicado con la traza de la red:** bloqueo por despolarización; la célula salta a la rama alta del pliegue y no vuelve (§9, §16). La frase acotada está escrita. Lo juzgará el bloque A.
- **El estado de la 3C** (lo he comprobado yo con el registro nuevo, 5 semillas). Sigue sin reposar: −57 a −9 mV, con una media sin máscara de unos −37 mV.
  - **Corrijo lo que dije en la 1.ª ronda:** con la máscara de ráfagas del examen, la fidelidad formal **pasa** (DE sin disparos 0,96 y voltaje medio con máscara −45,3). Así que **B no saldrá «no fiel»: se juzgará**, y R1 dirá si dispara antes del escalón. No hay vía de escape.
  - familia-C.md (l. 370) dice «B saldrá no fiel». Conviene ajustarlo a esto.
