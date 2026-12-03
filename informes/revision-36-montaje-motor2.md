# Revisión 36 · Montaje de motor2 v1d y adenda §13.12–13.13

*Revisor, 22/11/2026 ~13:30. Revisado: `motor2/full2.js` (sha256 09d62d19… ✔ comprobado), `motor2/parametros-full2.json` (5e45258c… ✔), `motor2/flybrain-real.js` (0b70ce9b… ✔), `motor2/CAMBIOS-MOTOR2.md`, registros `igualdad_I0a/b/c.log`, `igualdad_red.log`, `p0_i1_i2.log`, `p1_pasivo.log`, `p2_paso.log`, `p3_fijacion.log`, `nap_ventana.log`; PLAN §13.12–13.13; `lecturas/fase2-adenda-para.md` y `fase2-canales.md` (temperaturas); la pieza A de la fase 1 en `motor/flybrain-real.js` (l. 86 y 456) para compararla. He volcado la tabla v1d entera y la he comparado con PLAN §13.6–13.9 y §13.12–13.13.*

**Siglas.** SIZ = zona de disparo. CN = Crank-Nicolson (método numérico). P = fracción persistente del sodio. τh = constante de tiempo de la inactivación rápida. k_a = pendiente de la activación del sodio. gdl = grados de libertad.

---

## 0. Veredicto

**OK REVISOR MONTAJE motor2** para `full2.js` 09d62d19 + `motor2/flybrain-real.js` 0b70ce9b + tabla `parametros-full2.json` 5e45258c, **con tres condiciones que hay que cumplir ANTES de calibrar** (§4). Las tres son pequeñas, y ninguna exige otra revisión si se cumplen tal como están escritas:
- **C1:** cómo se lee la exigida numérica de la regla congelada;
- **C2:** P3 en la tabla exacta;
- **C3:** qué P le llega al motor.

Ninguna decisión de la adenda es un parche disfrazado. Ninguna choca con la regla congelada, salvo el punto de método de la C1.

---

## 1. La tabla frente a la regla y la adenda (comprobado campo a campo)

| Decisión | En la tabla v1d | ✔/✘ |
|---|---|---|
| Para solo en la SIZ; cuerpo y ramas sin Para | `densidades.siz.para` = MARCADOR (R4); no hay Para en cuerpo ni en ramas | ✔ |
| m: g∞ = m∞³ Boltzmann −25 / k_a (O'Dowd Fig. 2C), τm de Gunay | m vh −25, k 4,3, curva «conductancia»; τm sigmoide de Gunay | ✔ |
| h∞ O'Dowd −40/6; τh empalme: Gunay para V ≥ −30, 4,6 ms a −70 | Compruebo la forma «alta»: τh(−30) = 0,36 + e^(9,35/10,47) = 2,8 ms y τh(−10) = 0,72 ms, iguales que la caída medida por O'Dowd (2,8 y 0,8). P3 da 4,598 frente a 4,600 a −70 | ✔ |
| s de dos componentes 81/19; entrada lenta 3,58 s y rápida 0,23·τ/5,1; recuperación 0,23/5,1 s | s1: 161,45 ms (entrada) / 230 ms (recuperación); s2: 3580 / 5100; pesos 0,81/0,19; P3 ✔ en las dos | ✔ |
| TEH1 solo cambia s∞ (§13.9.4) | `variantePara` cambia s y h por separado; h no se desplaza con s | ✔ |
| Shaker: cuerpo 0,041 nS/pF; SIZ 0,041 (central); inactivación k 11 | 0,041 / 0,041; compuerta b con k −11; activación de la Kf; la k 6 solo como sensibilidad (`shaker_k6`) | ✔ |
| Shal: solo la cinética de la Kf; cuerpo 0,0975; ramas 0; sin reparto 40/60 | ✔, con las variantes 0,065 / 0,13 / ramas = cuerpo | ✔ |
| Shab = Ks de Gunay; densidades R/N | Ks −12,85/19,91; densidades MARCADOR (N1) | ✔ |
| A = la pieza de la fase 1 (+1 por disparo, τ 150 ms, Hill K 10, n 1), en cuerpo y SIZ, ramas 0, τ ×0,33/×3 | Igual a `motor/flybrain-real.js` l. 456 (tauCa 150, K 10, hill 1); densidades MARCADOR (R6); variantes 49,5 / 450 ms; P3: 10 cruces dan c 7,059 (esperado 7,058) | ✔ |
| B = 0 en el caso principal; 0,125 solo como sensibilidad | kcnq 0 en el cuerpo; variante B_0125 | ✔ (aviso menor: las curvas de KCNQ de la tabla, −4,9/15,2, no son las de la B de la fase 1, −15/17; da igual con B = 0, pero la sensibilidad usa otra curva: dejarlo escrito) |
| cac, BK y bomba de reserva, apagados | `activo: false` | ✔ |
| Q10 solo si la fuente se aleja > 2 °C de 22 | O'Dowd 19–24 °C (figuras a 22), Gunay a temperatura ambiente, Ryglewski 24 °C (no > 2): ninguna se corrige; `temperatura_C` null = ≈ 22 | ✔ (recomiendo escribir en la tabla que null quiere decir «≈ 22 °C, sin corregir») |
| Tallo 51 MΩ (sensibilidad 32 y 82); C 13,5 / 2,44 / 581,2 pF; τ 66 | ✔ | ✔ |
| Umbral de «disparo» −10 mV con histéresis | Solo CUENTA disparos para `emitir`; no los genera. P4 comprueba 0/−20 | ✔ (no es una regla de umbral) |

## 2. Registros P0–P3

- **P0 (igualdad):**
  - Full aislada, 27 de 27 idénticas con el gancho apagado (en copia y en vacío);
  - red «uso» y «full30» con las mismas huellas de disparos y voltajes que la real;
  - la prueba DETECTA el cambio cuando se enciende el gancho (I0c, 27 ✗);
  - I1 (pasivo equivalente, diferencia < 5·10⁻⁵ mV) e I2 (suelto = motor, bit a bit).
  - Correcto.
- **P1 (pasivo):** P1_OK. El cociente cuerpo/SIZ para un pulso de 1 ms es 0,587, frente a 0,57 del cálculo del cable (3 %).
- **P2 (paso de tiempo):** FALLA con el criterio escrito, en los casos de subida lenta. Lo trato en §3(a).
- **P3 (fijación de voltaje, implementación):** 41 de 41 con las compuertas de la v1d, pero sobre la tabla `da506a0c`, no sobre la 5e45258c (C2).
- **NaP por protocolo** (`nap_ventana.log`): P del modelo = 0,0412 / 0,1006 (O'Dowd) y 0,0510 / 0,1178 (Ping), casi sin depender de k_a. Coincide con la tabla.

## 3. La adenda: ¿hay parches disfrazados?

**(a) P2, criterio nuevo tras ver el fallo.** Es de MÉTODO y lo acepto. Razón: el fallo no es del integrador, que converge con orden 2 (CN: 17,6 → 3,7 ms al pasar de 0,025 a 0,0125). El instante de un disparo de subida lenta está mal condicionado: +0,001 pA lo mueve 1,9 ms. Pedir 0,05 ms ahí es pedir algo que la propia física no fija. El criterio nuevo es razonable: estadísticas de las dianas con cambio < 1/4 de la dispersión entre semillas, y < 0,05 ms en los disparos nítidos. No toca ningún número del modelo, así que no es un parche.

**Pero choca con la regla congelada (C1).** La regla del matemático §3.1 pone como EXIGIDA previa: «con dt/2, los tiempos de disparo cambian ≤ 0,5 ms y el recuento es igual en ≥ 95 % de las semillas». Con el mismo mal condicionamiento, los disparos tardíos (por ruido, cerca de la frontera) se moverán más de 0,5 ms con dt/2. Esa exigida fallaría por un motivo numérico y bloquearía todo, o bien tentaría a reinterpretarla después de ver resultados. Hay que decidirlo AHORA (C1).

**(b) τh.** No es parche: corrige un choque con la clase M de la regla (h de O'Dowd, medida y fija). La forma de Gunay, a −70, era una extrapolación (111,8 ms) que contradice dos medidas de mosca (4,6 y 3,9 ms) y Lin 2012 (2,8). Además se decidió por el dato, no por un resultado.

**(c) Activación O'Dowd con el margen de k_a.** No es parche. La regla del matemático ya ponía la activación de O'Dowd (−25 / 3–5 🟡) en la clase M y el margen de k_a en la F. La adenda devuelve la tabla a eso, en lugar de la m de Gunay que el §13.7 había puesto sin querer. Es una sola célula 🟡, y está bien que V½ ±5 y la m de Gunay vayan solo como sensibilidad.

**(d) P por el protocolo simulado.** No es parche; es la forma correcta de la regla del §13.9.3: el dato se reproduce simulando su propia medida. Está declarado que son fracciones a tiempo corto (16 y 50 ms). Una nota: el P del modelo queda en ≈ 0,4–0,6 × el medido. Eso es lo esperable al pasar de «cociente con el pico» a «suelo del canal», pero hay que informarlo así a Alberto («los 10 % y 20,5 % medidos equivalen a un suelo de 4–12 % en el modelo»).

**(e) Shaker k 11.** No es parche: es la decisión §13.6, con su origen (Ryglewski y Duch Fig. 3F 🟡). Shal se queda con la k 6 de la Kf. Bien separados.

## 4. Condiciones (antes de la calibración R4–R6)

**C1. Exigida numérica de la regla congelada (director + ingeniero; una adenda escrita antes de calibrar).** Dejar escrito que la exigida §3.1 se lee así:
- (i) el **recuento** igual con dt/2 en ≥ 95 % de las semillas se MANTIENE tal cual;
- (ii) el «≤ 0,5 ms» se aplica a los disparos NÍTIDOS (los mismos del criterio nuevo de P2);
- (iii) para los demás disparos se aplica el criterio de distribución del §13.12(a) (< 1/4 de la dispersión entre semillas).

Esto se decide ahora, por la razón de mal condicionamiento ya medida en P2, y no se cambia después.

**C2. P3 sobre la tabla exacta 5e45258c.** P3 se corrió sobre `da506a0c` («la v1d sin el bloque P_modelo»), que no está guardada, y no he podido reproducir su sha. P3 dura segundos: hay que repetirlo con la tabla 5e45258c y apuntar «P3_OK» con ese sha en el DIARIO. Si sale P3_OK, no hace falta revisión nueva.

**C3. Qué P le llega al motor.** `variantePara(…, { P })` mete el número tal cual en el suelo de Para. Si un guion del banco le pasa 0,10 o 0,205 (los MEDIDOS) en lugar de 0,0412… (los del MODELO), se rompe en silencio la decisión §13.9.3/§13.13(d). Hay que hacer una de estas dos cosas:
- que el guion de la cadena lea el P de `tabla.P_modelo[serie de h][k_a]`, con una comprobación que se niegue a correr si P ∉ {0} ∪ valores de `P_modelo`;
- o que `variantePara` acepte la etiqueta («P_010» / «P_0205») y busque el número.

En los dos casos, el banco registra el P usado en cada corrida.

## 5. Recomendaciones

- **R1.** El caso (c) de P2 («olor de juguete») da 0,27 ms a 0,025 y no es un escalón nítido. Antes de la comprobación en red (reposo ≈ 0 Hz, olor 84–100 Hz), repetir esas estadísticas de red con dt/2 del subpaso.
- **R2.** Escribir en la tabla que `temperatura_C: null` = «≈ 22 °C, no se corrige» (hoy hay que deducirlo).
- **R3.** Dejar escrito en `CAMBIOS-MOTOR2.md` que la sensibilidad `B_0125` usa las curvas de KCNQ de Cavaliere y Hodge (−4,9/15,2), no las de la B de la fase 1.
- **R4.** El texto `_` copiado en la variante `m_Gunay` («Boltzmann −25/4,3…») no corresponde a esa variante: corregir el comentario (no cambia nada del cálculo).

## 6. Motor real

`~/jarvis-hud/lab/motor/flybrain-real.js`: sha256 **f9c40173…577e**, el mismo que cita `CAMBIOS-MOTOR2.md`, y fecha de modificación **21/11/2026 20:39**, anterior a toda la fase 2. **No se ha tocado.** La copia del equipo `motor/flybrain-real.js` sigue siendo 1dbde731 (base de motor2 + gancho; 50 líneas de diferencia, todas del gancho, y la igualdad bit a bit las neutraliza con el gancho apagado).

## 7. Visado

**OK REVISOR MONTAJE motor2** (full2.js 09d62d19 · motor2/flybrain-real.js 0b70ce9b · tabla 5e45258c), con C1–C3 obligatorias antes de calibrar.
