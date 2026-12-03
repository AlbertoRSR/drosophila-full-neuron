# Revisión 37 · Montaje de la REVISIÓN ESTRUCTURAL v2 (motor2)

*Revisor, 22/11/2026 ~15:30. Leído: PLAN §13.14–13.21, `informes/ingenieria-fase2-diagnostico.md` (§3–4), `informes/matematicas-fase2-bloqueo.md` (§0–1), `lecturas/fase2-shab-inactivacion.md`, `motor2/CAMBIOS-MOTOR2.md`, los diffs de `full2.js` (.bak 1511 → 1519 → actual) y de la tabla (.bak 1519 → v2b), y los registros `p0_i1_i2.log`, `p1_pasivo.log`, `p3_fijacion.log`, `c3_P.log` e `igualdad_*.log`. No he abierto el examen.*

**Siglas.** SIZ = zona de disparo. Kf = potasio rápido que inactiva (Shaker/Shal). Ks = potasio lento (Shab). hK = inactivación lenta de Shab. gdl = grados de libertad. F⁻ = fluoruro en la pipeta.

## 0. Veredicto

**OK REVISOR MONTAJE v2** sobre los sha FINALES:
- `full2.js` **ad3299a7…667e**: no es el 5e897a38 que cita el encargo. Tras la v2b el técnico añadió la forma de densidad `{ comoEn }` para la variante «Shab del cuerpo = zona». Es un cambio solo aditivo, lo he leído en el diff y P3 se corrió con este sha;
- tabla **78240b19…0370** (v2b, Shab del cuerpo 0,07 nS/pF);
- `motor2/flybrain-real.js` 0b70ce9b, sin cambios.

Pongo dos condiciones de documentación y una de lectura del veredicto (§5). Ninguna exige otra revisión.

## 1. ¿La v2 se justifica fuera de la 3C? Sí, con un matiz

- **El disparador no es la 3C.** Es que la v1 no se podía calibrar (§4a) con datos de CALIBRACIÓN: el soma no se repolariza y la anchura es ≥ 3,7 ms frente a 2,12 de Seki (`veredicto-v1.md`). El veredicto v1 no mira D8–D17.
- **V2-K.** Sus razones son independientes de la 3C:
  - la anchura de Seki;
  - Gunay 2015 Tabla 6, el único modelo publicado de una SIZ de mosca, con Kf 200 nS frente a NaT 180 nS, es decir, 1,11;
  - Shaker es axonal, y el 0,041 era una densidad de CUERPO en cultivo.
  - No es un parche: el número es prestado y fijo, no se ha mirado ninguna diana para elegirlo y sustituye a un margen que estaba mal fundado. **0 gdl: de acuerdo.**
  - Lo débil hay que decirlo: es una proporción de OTRA neurona (aCC) y con OTRO sodio (ventana 12 veces menor). Va como ⚪ prestado.
- **«Zona aislada» rechazada.** Lo que la descarta es la anchura de Seki (acoplamiento ≥ 13 nS) y el pasivo (ΔV 21,75, que es exacta por construcción y no una diana de comprobación). No se usa ninguna comprobación de la 3C. Correcto.
- **El matiz (hK de Shab).** Cuando el diagnóstico dice «la 3C admite como mucho 11,25 nS/pF», se refiere a lo PASIVO de la 3C: g_fuga ≥ 0 en la meseta D3, que es exacta por construcción. Eso es una exigida, no una comprobación, así que es legítimo. Pero el ingeniero buscó expresamente «un Kdr que se inactive lento, así no pesa en la meseta de 6 s» (§4.2 (i)), y el dato apareció. **Se buscó un dato que ayuda.** El dato es real, del mismo canal (Carrillo 2013; Arias-Olguín 2013), y la Ks de Gunay no podía verlo (escalones de 50 ms). Lo acepto como DATO, pero hay que vigilar el sesgo de buscar solo lo que conviene. Por eso pongo la condición L1.

## 2. gdl del hK de Shab

- hK∞ −56,3 / 5,5 con suelo 0,05 y recuperación 76 / 40 / 16 ms: 🟢 en el canal de mosca expresado (Sf9). Para nuestra célula es 🟡, porque no es una neurona, no se dio la temperatura y la pipeta llevaba F⁻ 90 mM. **0 gdl: de acuerdo**, porque no se elige nada.
- τ 1,6 s para V ≥ −20 mV: es la media ponderada de 0,6 y 2,1 s (sale 1,6 con 30/68 %). Está bien declarada.
- **τ 0,61 s a −40 mV: ⚪.** Es la vía desde cerrado leída del modelo de los autores; el 39 % que no entra por esa vía no está en una h sola. Es un número sin dato directo, en el tramo de voltaje que más pesa (la meseta de −26 mV en la zona). Pido una sensibilidad (condición L2).
- **V½: la incertidumbre va contra lo que conviene.** El F⁻ corre las curvas hacia la izquierda (dato de sodio), y −56 es justo lo que hace que Shab esté inactivada al 89 % a −45 mV. La medida nativa (fotorreceptor, Hardie 1991, en resumen) da ≈ −40. La variante `shab_hK_vh40` existe: bien. Su papel lo fija L1.
- Declarado y correcto: una sola h no da la U del primer segundo.

## 3. Tabla y registros

- **Tabla v2b**, comprobada en el diff:
  - Shab = n⁴·hK en zona y cuerpo, con τ_hK en tabla (16 / 40 / 76 / 610 / 1600 ms a −120 / −100 / −80 / −40 / −20);
  - Shaker de la zona = `{ de: 'para', factor: 1,11 }`; Shaker del cuerpo 0,041;
  - **Shab del cuerpo 0,07 nS/pF fijo (§13.15)**, con las variantes `shab_cuerpo_0` y «= zona»;
  - variantes `shab_hK_vh40` y `shab_sin_hK` (la referencia v1d).
  - Pequeña nota: 0,07 es la parte SOSTENIDA de Peng y Wu (escalones de 500 ms). Con τ_hK de 1,6 s, en 500 ms se inactiva poco, así que usarla como g máxima es coherente.
- **P3_OK (52)** con full2.js ad3299a7 y tabla 78240b19. Incluye: Shab hK (τ 1600, nivel 0,0506, recuperaciones 76,00 / 40,00 / 16,00, V½ −56,30), V2-K (135,4 nS = 1,11 × 122), Shab del cuerpo 0,945 nS, y que la tabla con marcadores se niega a montar.
- **C3_OK** (el P va por etiqueta; un número suelto se rechaza).
- **P1_OK y P0** (I0 igualdad 27 ✓ en copia y vacío, red con las huellas de la real, I1/I2) se corrieron con full2.js **5e897a38**, no con el final. Lo acepto sin repetirlo por esta razón: el único cambio posterior es la rama `comoEn`, que solo se ejecuta si una densidad es un objeto con esa clave, y con el gancho apagado full2.js ni se carga (I0).
- **Arreglo del null que daba 0 en silencio:** bien encontrado y bien declarado. El técnico dice que no afectó a ningún resultado previo porque las pruebas usaban tablas completas. Lo doy por bueno: la v1 se calibró con densidades rellenadas por el banco.

## 4. M1 y la ventana de ±60 ms

- `rPasivaPara` pasa a 'protocolo' por defecto (el estacionario suponía la s en equilibrio, y no lo está en 0,3–5,5 s), con una búsqueda por bisección en la franja válida. P1b da D1 −45,3000 y ΔV 21,7500. Correcto, y es lo que pidió el diagnóstico.
- **Ventanas sin ±60 ms alrededor de cada disparo (⚪ del técnico): ACEPTADO.**
  - Las ventanas del código son [−1800, −40] ms y [300, 5500] ms, quitando ±60 ms, que es exactamente la definición de D1 y D3 en `tabla-dianas.md` v3.2 («meseta 0,3–5,5 s sin ± 60 ms de disparos»). Se mide el modelo como se midió la real.
  - Informa cuántos disparos ha quitado, y falla con un error si las ventanas quedan vacías.
  - Solo un aviso: si el modelo dispara mucho más que la real en la meseta, la media de D3 se hace con menos tiempo útil. Que el banco registre `info.disparos` en cada calibración.

## 5. Condiciones

- **L1 (lectura del veredicto, escrita ANTES de calibrar).** La V½ de hK no entra en la mezcla, pero el veredicto de la v2 se da también con `shab_hK_vh40`, en las mismas combinaciones centrales. Si la v2 «cumple» con −56,3 y no con −40, el veredicto es «cumple solo con la curva del canal expresado (F⁻)», nunca «cumple» a secas.
- **L2.** Sensibilidad de τ_hK(−40) a ×0,5 y ×2 (una variante cada una), informada junto al veredicto. No decide.
- **D1 (documentación).** Apuntar en `CAMBIOS-MOTOR2.md` la v2b: tabla 78240b19 (Shab del cuerpo 0,07), full2.js ad3299a7 (`comoEn`), y que P3 (52) se corrió con estos sha. Hoy el archivo se queda en 5e897a38 / fd975a79.

## 6. Motor real

`~/jarvis-hud/lab/motor/flybrain-real.js` sigue con el sha256 f9c40173…577e. No se ha tocado.

## 7. Visado

**OK REVISOR MONTAJE v2**: full2.js ad3299a7 · tabla 78240b19 · motor2/flybrain-real.js 0b70ce9b. Antes de calibrar: L1 escrito por el director y D1 hecho; L2 se informa con el veredicto.

## 8. Añadido (15:23)

`CAMBIOS-MOTOR2.md` ya apunta la v2b (15:20): tabla 78240b19 con Shab del cuerpo a 0,07 nS/pF, y full2.js ad3299a7 con la forma `{ comoEn }`, que es aditiva y sirve solo para la variante «= zona». Coincide con lo que vi en el diff. `p0_i1_i2.log` lleva ya el sha ad3299a7. **D1 queda cumplida.** Siguen pendientes L1 (que el director la escriba antes de calibrar) y L2 (que se informe con el veredicto).
