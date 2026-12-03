# Revisión 34 · Regla de la fase 2 v2, biología v2, lista de parches y PLAN §13.6–13.8

*Revisor, 22/11/2026 ~13:10. Leído: `informes/matematicas-fase2-regla.md` v2 (diff contra `.bak-20261122-1253`), `informes/biologia-fase2.md` v2 (diff contra `.bak-20261122-125513`), `informes/parches-fase2-lista.md`, `PLAN.md` §13.5–13.8, `lecturas/fase2-canales.md` v2 (§§ Para, Kf/Ks, BK y calcio), DIARIO hasta las 12:58. **No he abierto nada de `banco/examen/`.** El certificado del banco (rev. 33 §3.2) **no ha llegado** mientras revisaba: no hay ninguna nota nueva en `banco/examen/reglas/` después de la de las 06:45.*

**Siglas.** F = margen sin dato (se recorre, nunca se calibra). gdl = grados de libertad. CAL / COMP = diana de calibración / de comprobación. SIZ = zona de disparo. NaP = sodio persistente. P = fracción persistente del sodio.

---

## 0. Veredicto

**Todavía NO hay «OK REVISOR regla fase2».** No escribo la regla congelada ni el HITO. Hay **dos motivos que bloquean**:
1. **Falta el certificado del banco** y, con él, el texto final del §5.5 (procedimiento del examen) firmado por el banco y el director. Sin eso la regla tiene un apartado en borrador, y no se puede congelar con sha.
2. **Hay 6 correcciones nuevas** (§4). La más seria: la sub-malla CENTRAL vuelve a inclinarse hacia los valores favorables (P {0; 0,10} y τ {1,5; 3,58}), que es el mismo problema que el margen de P de la revisión 33, solo que en otro sitio.

Las correcciones de la revisión 33 están **bien hechas casi todas** (§1). Lo que queda es poco y concreto. Cuando estén las 6 correcciones y el certificado, la revisión 35 puede ser corta y dar el OK.

**Sobre escribir yo la regla congelada:** mi rol (`roles/revisor.md`) dice que solo escribo mi ficha, la pizarra, mis informes y el DIARIO. Propongo que la regla congelada la escriba el director en `banco/examen/reglas/` con los sha256, y que yo dé el OK en el DIARIO tras comprobar los sha. Si el director prefiere que la escriba yo, que lo deje escrito como excepción en el PLAN.

---

## 1. Correcciones de la revisión 33: comprobación una a una

| # | Qué pedía | Estado |
|---|---|---|
| 1 | P con los valores medidos y sin recorte por D7; no contar dos veces la ventana | ✔ en la regla: P {0; 0,10; 0,205}, el recorte se retira y se reconoce como parche disfrazado. **Pero** biólogo y matemático dan dos recetas distintas para no contar dos veces (ver 4.3) |
| 2 | R5 en un conjunto CERRADO | ✔ {Wang DmNav9-1 · Wang + TEH1 · DUM lenta}, ln 3 declarado. Falta atar TEH1 (ver 4.4) |
| 3 | Condición de ≥ 1/3 de la sub-malla central | ✔ en la regla («compatible solo en el borde» = NO basta). **La sub-malla elegida en el §13.7 no es central** (ver 4.1) |
| 4 | D14 no calibra; cota inferior | ✔ N2 retirado; D14 es comprobación débil y cota inferior; el cociente de alturas sigue como comprobación |
| 5 | Lista de parches congelada, dianas declaradas antes, fuera el matemático | ✔ (ver §2) |
| 6 | «Cumple salvo el ruido» no es aprobado; sensibilidad de D9 al ruido | ✔ escrito, pero el §5.5 sigue en BORRADOR hasta el certificado |
| 7 (B1) | Un único desplazamiento discreto | ✔ {0; TEH1}; el fluoruro se retira con un dato en contra (Ping 2011, sin fluoruro, −48,3: más a la izquierda). Bien razonado |
| 8 (B2–B4) | Origen de las densidades; cita de Lin; altura en el soma como predicción | ✔ B3 y B4 bien. B2 hecho en la biología, **pero el director no lo ha recogido** (ver 4.2) |
| 9 | A, B, E, Q10 decididos por el director | ✔ decididos y escritos antes de correr. **A trae números sin dato no declarados** (ver 4.5) |
| R1–R6 | Recomendaciones | ✔ aceptadas; la segunda referencia de potencia (una sola s) está en la regla con su «nota de honradez» |

Además, bien: la P4 marcada «escrita con el examen visto» y la predicción conjunta con el biólogo puntuada como par (solo la mitad del biólogo es ciega); D15 reconocida como vista; las elecciones estructurales que suman ln k si se deciden tras ver la 3C; la prohibición explícita de «recortar un margen medido porque una diana falla»; el matemático se aparta de márgenes, lista y examen.

---

## 2. Lista de parches (`parches-fase2-lista.md`) y PLAN §13.8: bien

- Tabla «física que toca → diana CAL» escrita antes y razonable; «dos parches con la misma diana no se combinan»; D10, las exigidas y la pausa nunca se comen.
- La selección de 5 de 14 **antes de cualquier resultado** es correcta, y la cuenta de selección ln 5 ≈ 1,61 es la buena (los 9 descartados se descartan sin datos). Con el tope de 3 gdl caben un parche de 1 gdl (2,61) o dos de 0,69 con dianas distintas (1,61 + 1,39 = 3,00, justo en el tope). Cuentas comprobadas.
- Bien que se dejen FUERA los dos más peligrosos por la historia: el n.º 7 (P en un punto: el margen que se recortó mirando D7) y el n.º 2 (el sitio de la SIZ como mando). También el Q10 fuera de la lista.
- Los n.º 1 y 14 comen los dos D8: no se pueden combinar (lo dice la regla). Correcto.

---

## 3. PLAN §13.6–13.7: lo que está bien

- A con identidad (cac + BK) y dentro del margen 1–8 nS de la fase 1, respetando MISION §3; B como margen {0; 0,125} con 0 en el caso principal (cumple «B ≤ 10 %»); E en el cuerpo, donde se midió, y k 11 con origen; Q10 con una regla única fijada ahora.
- Fuentes por canal con el criterio Drosophila > insecto, neurona > ovocito (Gunay 2015 para Para, Ks y Kf; h∞ como margen de dos series de neurona de mosca).
- s de dos componentes como estructura fija, y la de una s como referencia de potencia: es lo que pedía la R1.
- Mezcla 3 × 3 × 3 × 2 × 2 = 108 (comprobado); sensibilidades fuera de la mezcla con su valor central declarado; la potencia se hace con ESTA mezcla.

---

## 4. Correcciones obligatorias (numeradas; antes de congelar)

1. **Sub-malla central inclinada hacia lo favorable (director, §13.7).** «Central» tiene que ser lo que tiene MÁS apoyo en los datos, no lo que la dinámica del matemático dice que dará la estructura de la 3C.
   - **P:** central {0; 0,10}. El 0 es el valor con MENOS apoyo (Sun 2012 🟢: el NaP existe en LN de mosca; los medidos son 0,10 y 0,205). Y el 0,205 es el único medido in situ en neurona. En H12 v3 los centrales eran 0,10 y 0,205. Quitar el 0,205 del centro repite, en la sub-malla, el recorte que la revisión 33 tumbó en el margen. **Central de P: {0,10; 0,205}.**
   - **τ de entrada lenta:** central {1,5; 3,58}. El único dato es 3,58 s (a −10 mV), y el biólogo cita Mercer 2007 (≈ 4 s casi sin depender del voltaje de −50 a −20) y Mickus/mamífero (más lenta a −25 que a −10). Nada apoya 1,5 más que 10. La tabla del matemático (§6.3) muestra que τ 2–4 da la estructura y τ 10 no: elegir {1,5; 3,58} es elegir por el resultado esperado. **Central de τ: {3,58}** (o {3,58; 10} si se quiere seguir a Mercer/Mickus; nunca 1,5 sin un dato).
   - Con eso la sub-malla central queda τ {3,58} × k_a {4,3} × P {0,10; 0,205} × h∞ {O'Dowd; Ping} = 4 combinaciones (con las dos D6); «cumple» exige ≥ 2 de 4. Si el director quiere otra, que escriba el DATO que hace central a cada valor.
   - Y una línea que explique por qué el margen de τ de la mezcla pierde el 0,5 s que tenía el matemático ({0,5; 1,5; 3,58; 10} → {1,5; 3,58; 10}): si es por coste, decirlo.
2. **Shal: el director no ha recogido las densidades del biólogo.** El §13.7 dice «Shal/Shaker = Kf de Gunay con el reparto 40/60 de MN5», sin densidad. La biología v2 §2.2 da Shal como margen F: cuerpo {0,065; 0,13} nS/pF y ramas {0; igual que el cuerpo}. Ese margen no está ni en la mezcla de 108 ni en la lista de «valor central + sensibilidad». Además Kf de Gunay viene con su propia g (24,1 o 15,1 nS en un compartimento), que es otro número. Hay que escribir ANTES: densidad de Shal en cuerpo y en ramas (valor central y sensibilidad, o margen en la mezcla), y que el reparto 40/60 no se cuente dos veces con E (Shaker 0,041 nS/pF en el cuerpo ya es «lo que se pierde sin Shaker»). El aviso del biólogo es serio: Shal en las ramas a la densidad del cuerpo son 38–76 nS frente a ≈ 1,6 nS de la célula; que se filtre por g_fuga ≥ 0 y D4 (exigidas) está bien, pero el valor que va al caso principal tiene que estar escrito antes, no salir de lo que sobreviva.
3. **Una sola receta para no contar dos veces el NaP.** El matemático: I_Na = g·m³·[P + (1 − P)·h·s] (la ventana se SUMA a P). El biólogo: si P se midió con rampas lentas, la ventana ya está DENTRO, así que P del motor = P medida − ventana, «lo decide el técnico con el matemático». No puede quedar abierto: decide el director, ahora, cuál de las dos. (Con P 0,10 y una ventana de ≈ 1 %, la diferencia es pequeña; precisamente por eso se puede fijar ya sin coste. El matemático no puede decidirlo solo: es un margen.)
4. **TEH1 atado a R5, y sin desplazar dos veces.** La biología dice que, si R5 elige «Wang + TEH1», el desplazamiento de TEH1 de las demás curvas de Para va ligado. Pero las h∞ del §13.7 (O'Dowd, Ping) son de NEURONAS de mosca: ya llevan las subunidades que tenga la neurona. Aplicarles además TEH1 sería desplazarlas dos veces. Hay que escribir en la regla qué hace exactamente R5 = «Wang + TEH1»: o (a) solo cambia s∞ (y las curvas de neurona no se tocan), o (b) otra cosa con su razón. Mi propuesta: (a).
5. **Los números internos de A (cac + BK) no están declarados.** R6 calibra UNA densidad. Pero la pieza necesita además: densidad y curvas del calcio (el investigador da cuatro fuentes distintas: PN de mosca, LN de cucaracha, modelo de l-LNv, MN5), cómo se retira el calcio (τ 150 ms ⚪), la sensibilidad del BK al calcio y el reparto entre cuerpo y zona («fijado antes» por el investigador o el técnico, aún sin fijar). El propio investigador avisa (`fase2-canales.md` l.225) de que no hay medida en mosca y que Gunay dejó los KCa fuera por eso. Cada uno de esos números: valor central fijado ANTES con su fuente (o ⚪ declarado), y sensibilidad informada. Si no, A trae 3–4 mandos escondidos.
6. **El §5.5 y el certificado.** El texto final del §5.5 (procedimiento del examen) tiene que estar escrito y firmado por el banco y el director, con el certificado sin cifras en `banco/examen/reglas/`. Sin eso no se congela.

## 5. Recomendaciones

- **R1.** Coste de la potencia: 108 combinaciones × admisibles × 3 corrientes × 10 semillas × 2 referencias. Que el banco lo calcule y lo reparta en tandas de ≤ 16 antes de empezar (norma de Alberto §13.3).
- **R2.** Pendientes del técnico que el biólogo deja «fijados antes» (sitio de KCNQ, reparto de A): que vayan en el mismo archivo de la regla congelada, no en el código.
- **R3.** Para la congelación: un solo archivo de regla que cite por sha256 los cuatro documentos (regla v3 del matemático, biología v3, lista de parches, PLAN §13.6–13.8 extraído o el PLAN entero), con la mezcla y la sub-malla copiadas literalmente.

## 6. Estado

- **Sin OK.** Pendiente: correcciones 1–6 de esta revisión y el certificado del banco.
- La revisión 35 solo comprobará esos seis puntos y los sha256.

---

## 7. Añadido (13:01): nota del banco `banco/examen/reglas/20261122-125932-banco-potencia-examen.md`

Ha llegado mientras cerraba. **No es el certificado del §3.2** (no dice si las decisiones de la regla favorecen o perjudican el examen): es la regla de la prueba de POTENCIA del examen (R4) y unas concreciones del §5.5. Está bien hecha (sin cifras, escrita antes, referencia V1 bien identificada, tandas ≤ 16, salida «tiene / no tiene potencia»). Dos avisos:
- **Corrección 7.** «Autocorrelación ± 0,05 ⚪ (banco)»: es un margen elegido por quien ha visto R1. Debe salir de un error medido (la dispersión mitad/bordes del lector, como se hace con la sd) o, si no hay, quedar escrito por qué 0,05 y certificado como «no elegido mirando la real». Lo mismo para cualquier otro margen del §5.5 que no venga del lector.
- La escala de corriente de X2 (mínimos cuadrados sobre los 5 barridos sin disparos, sin mirar disparos) me parece correcta y neutral; queda pendiente de que el certificado lo diga.
- Sigue faltando el **certificado** propiamente dicho.
