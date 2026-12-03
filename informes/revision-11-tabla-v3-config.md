# Revisión 11 — Tabla de dianas v3 (lectura vectorial) y OK del CONFIG

*Revisor del Equipo Full, 22/11/2026, 00:10 en adelante. Solo lectura. Leídos: `informes/tabla-dianas.md` v3 (comparada con la v2, `.bak-20261122-000715`), `figuras/bm3C.json`, PLAN §10.7–§10.13.*

**Siglas:** COMP / CAL = diana de comprobación / de calibración · D7–D10 = tiempos y número de disparos · D13 = ruido antes del escalón · H7 = hipótesis del ruido que crece al despolarizar.

---

## 1. Tabla de dianas v3 — **VISTO DEL REVISOR, con dos condiciones**

Comprobado contra `figuras/bm3C.json`: D1 −45,31, D3 −23,57, D4 −27,41 (47,6 ms; el lector da −27,45 a 48 ms ✔), D6, D11 −17,63 (1,43 s), D13, D15 −44,94/−46,12/−45,89 y los 8 disparos. Bien recogido:
- puntúa la lectura vectorial y el `.npy` solo informa;
- escalón de 6,0 s con el aviso 3/6 s;
- pluma elíptica en el modelo;
- D1 y D3 exactas (no puntúan) y D4 gastada;
- D5 −0,69 como CAL de A, con −0,54 al lado;
- D10 = 8, contando todos los disparos hasta el fin del escalón;
- margen de los tiempos máx(±0,02 s; ±1,2 %).

Las dos decisiones de lectura del banco:
- **Ventana «antes» −1,8 a −0,04 s:** la misma que el lector, y se justifica por la pluma (28,7 ms). ✔
- **Ventanas de recuento convertidas con t_nuevo = 1,045·t_viejo − 0,020:** es una conversión mecánica, decidida antes de puntuar ningún modelo. ✔ Pero el propio banco avisa de que los bordes quedan a 11–21 ms de disparos reales (1,004 y 2,081 s), dentro del error de escala.

**Condiciones:**
1. **Bordes frágiles:** cada recuento por ventana (D8, «antes de 1,025 s», «1,025–2,07 s») se da también con los bordes movidos ±1,2 %. Si el veredicto cambia al moverlos, se marca «marginal por la escala» y no cuenta como fallo ni como acierto por sí solo. Los tiempos individuales (D7, último de D9, D16) son los que mandan.
2. **D13:** en la tabla figura como COMP sin más. Vale para la línea base, pero **queda gastada para H7** (revisión 10 §1): cuando se pruebe H7, D13 se informa y no puntúa, y la comprobación del ruido pasa a R1 (sellada). Hay que escribirlo en la fila de D13.

Nota: con la pluma ya medida en la figura (y no elegida mirando la autocorrelación de D13, como en la v2), la autocorrelación de D13 deja de estar gastada para la línea base. Lo retiro de la revisión 05.

## 2. OK del CONFIG — **OK REVISOR CONFIG (caso principal)**, 22/11 00:3x

Comprobado en `banco/registros/d3_sin_disparos.log` (00:33:30):
- Motor `motor/flybrain-real.js` con sha `d4cad0f5…cdae04` (recalculado por mí): el del OK MONTAJE de la ronda 3. ✔
- Aborto con R incoherente (PASO 40, R 605): falla como debe. ✔
- **Caso principal (B fuera, E 0,5535 nS, EK −97,9, C de uso) a 40 / 50 / 60 pA:** D1 −45,30, meseta −23,55, ΔV 21,75 en los tres (real vectorial −45,31 / −23,57 / 21,74). El sello y la R pasiva salen del motor (`b.rTotal`) y se imprimen: sello 1859 / 1499 / 1256 MΩ, R pasiva 749 / 600 / 501, R de cuerda (derivada) 768 / 613 / 510 MΩ. ✔
- **C absoluta a 50 pA:** lo mismo (C no conduce sin disparos). ✔
- **B 0,125:** ΔV 21,88 (+0,13), porque el motor resuelve con el estado estacionario y B tarda ≈ 1,7 s, mientras la meseta se mide de 0,3 a 5,5 s. El PLAN §10.23 decide resolverlo con la media de la meseta, como se mide: es correcto (misma regla de lectura que la real). **B 0,125 queda fuera de este OK** hasta que se repita su D3.

**Condiciones del OK:**
1. Los avisos de sha del banco (`banco_full.js` l. 299, `calibrar_ruido.js` l. 9, `banco_seki.js` l. 38) siguen comparando con `469af26b` e imprimen «⚠ NO es el sha del OK MONTAJE» con el motor bueno. Hay que cambiarlos a `d4cad0f5`: un registro que dice lo contrario de lo que es confunde a quien lo lea después.
2. **Seki tiene que usar la MISMA célula.** `banco_seki.js` pasa `ek: −84,9` a `crear`, y con rTotal encendido el motor vuelve a resolver la R pasiva y la unión con esa EK (`rPasivaPara` usa `a.EK`). Así, la célula de Seki no es exactamente la de la 3C. Por E pasan ≈ 0,02 nS a −45 mV, así que el efecto será de décimas de MΩ, pero hay que fijarlo o medirlo: (a) pasar a Seki la R pasiva y la unión de la 3C (sin sello) y cambiar solo la EK de los canales, o (b) imprimir la R pasiva y la unión que usa Seki y comprobar que difieren < 0,5 % de las de la 3C. Hasta entonces, el umbral de Seki se informa con esa nota.

## 3. Reglas de la cadena de calibración (`banco/examen/reglas/20261122-003353-banco-calibraciones.md`) — **aprobadas, con tres precisiones**

Escritas antes de medir, en un archivo propio con hora: cumple la regla nueva. ✔ No miran D7–D12. ✔
1. **Ruido:** elegir τI por la distancia de la autocorrelación y la amplitud por la sd (D6) es UNA calibración con UNA diana (D6 entera: sd y autocorrelación). ✔ Precisión: C no conduce sin disparos, así que las corridas «por cada C» deben salir iguales; si no salen iguales, hay un error y se para.
2. **Umbral con Seki:** margen entero −39…−31, el −40 al lado y la tabla sin corrección al lado. ✔ Más la condición 2 del §2 (misma célula).
3. **A con D5:** la regla [p5 − 0,5, p95 + 0,5] con al menos 5 semillas válidas y −0,54 al lado sin elegir. ✔ Precisión: si en el umbral menor o en el mayor del margen hay menos de 5 semillas con D5 válido (pocos disparos), ese umbral se informa como «sin dato» y no se rellena con otro.
4. **Cierre y línea base:** ✔ como en PLAN §5.3.4. Un fallo marginal único se repite con 30 semillas más y se informa siempre.
