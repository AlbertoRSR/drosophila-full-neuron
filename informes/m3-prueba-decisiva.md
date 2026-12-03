# M3 · Fase 1 · La prueba decisiva y sus lecturas (biólogo, con el ingeniero y el matemático, 28/11/2026)

*Siglas: Full = lLN2F_b; 3C = Fig. 3C de Barth-Maron 2023 (una Full real, 8 disparos); B-fiel = la 3C repetida con la célula llevada a −45,3 mV como se registró; TEH1-s = el sodio del finalista (solo la inactivación lenta desplazada por TEH1, V½ −60,2); zona = zona de disparo (20–150 µm desde el soma); R = resistencia de entrada; Salman = 7 Full de otro laboratorio. Marcas: 🟢 medido · 🟡 leído de figura · ⚪ supuesto o cuenta.*
*Datos: `banco/registros/m3/fase1.md` y `.json` (banco); decisión: `banco/registros/m3/rama_fase1_20261128-1923.json` e `informes/m3-rama-fase1.md` (matemático, 496cd91); mecanismo: `informes/m3-estado-estacionario.md` §11 (ingeniero).*

## Lo que significa, en una página

**Resultado.** Con la célula a −45,3 mV, la Full con TEH1 (finalista y V9-A) **no da ni un disparo** en las 14 condiciones: 2 maneras (sello a 0 mV y corriente), 50, 100 y 125 pA, 3 s y también 6 s a 125 pA; 3 semillas. La real da 8. **Decisión de rama (matemático, `ramaFase1`): NO PASA → Fase 2B.** Es orden de Alberto y no se reabre; lo que sigue solo informa la 2B.

**Por qué (ingeniero §11).** Con el soma a −45,3, el sodio que queda (un 23 %) está casi todo **lejos** (78 % a 100–150 µm, a −57 mV). El escalón sube unos 9 mV todos los tramos: el tramo cercano llega a −37 mV pero casi no tiene sodio; el lejano tiene el sodio y se queda en −48, donde apenas se abre. **La despolarización y el sodio están en sitios distintos.**

**Las tres lecturas** (MISION §3 1.1, y una tercera mía):
1. **Si la célula de la 3C era una Full representativa** (−45,3 mV por un sello flojo sin compensar, como en Chou 2010): entonces la Full real dispara 8 veces repartidas desde una meseta de −23,6 mV, y con la nuestra con TEH1 no ha salido (condiciones en el anexo). **TEH1-s queda refutado** como descripción del sodio de la Full (regla 4.4: R6 y R8 con |z| > 3). El control con el sodio de Wang sin TEH1 es lo contrario: no se aguanta a −45,3 y dispara de más (51–92). **Proponemos (hipótesis ⚪ para la 2B, no resultado de esta prueba)** que la Full real está entre los dos: una inactivación lenta en el margen −49,5…−39,5 mV, y algo que frene la inestabilidad (un potasio de reposo, F2-iv), con el sodio **donde llega la despolarización**.
2. **Si estaba dañada**: B pesa menos y mandan A (la red) y Salman. **Tampoco salva al TEH1**: en la red la 115447 calla en 3 de 3 semillas (1.3, reposo −65, olor de 1 s; en la v2 con 20 semillas, 18 de 20) (A2-r ✗, A2-g ✗), con reposo −62 sigue casi muda (1 de 3) y el pico baja (51 frente a 76 Hz); y con Salman no da ningún disparo hasta +350 pA (en Salman disparan 2 de 7).
3. **Si estaba despolarizada entera** (no solo el soma): el tramo lejano también estaría a −45, con un 3,4 % del sodio TEH1, y daría igualmente 0. Es una cota; no se ha corrido.

**Mi juicio de biólogo:** la lectura 1 (sello en el soma) es la más probable. El sello necesario es corriente (≈ 0,65–0,8 GΩ), un daño repartido bajaría la R y la 3C la tiene alta, y el ruido antes del escalón de la manera «sello» (1,39 mV) es el real (≈ 1,4), no el de la manera «corriente» (1,97) ⚪ (indicio débil). En las tres lecturas la conclusión para la 2B es la misma.

**Frase negativa (MISION §4.12):** «**No ha salido** la 3C desde −45,3 mV con TEH1-s (condiciones: finalista g_Na 60 / Kdr 150 = 2,5·g_Na y V9-A K 70, τ 230 ms; s∞ TEH1 −60,2/5 con h de O'Dowd −40/6 y activación −25/4,3; τ lenta 3,58 s y s1 161 ms en 81/19 %, tiempos de Para sola; P = 0; sin potasios de reposo (KCNQ y KvD a 0); Rm uniforme con R 200 MΩ y reposo −65; zona repartida 20–150 µm uniforme por superficie, árbol de la 7178; EK −97,9; ruido ⚪ escalado a 1,71 mV; rampa de 5 s y espera de 20 s a −45,3 por corriente de +98,9 pA o sello de 2,184 nS a 0 mV; 50/100/125 pA; 3 s, y 6 s a 125 pA con corriente; semillas 1–3)». No escribo «no puede salir»: el mecanismo del ingeniero es una cuenta ⚪, no una demostración general.

---

## Anexo

### A. Las 14 filas TEH1 (+ 2 de control) (`fase1.md`)

| Modelo | Manera | pA | Escalón | Disparos (s1/s2/s3) | Disparos en rampa/espera | R efectiva con ruido; sin sodio (MΩ) | R8 meseta (mV; z) | DE ruido antes / meseta (mV) | Rama |
|---|---|---|---|---|---|---|---|---|---|
| finalista | corriente | 50 | 3 s | 0/0/0 | 0 | 184; 181 | −35,9; −28,9 ✗ | 1,97 / 1,88 | NO PASA |
| finalista | corriente | 100 | 3 s | 0/0/0 | 0 | 171; 172 | −28,0; −10,4 ✗ | 1,97 / 1,41 | NO PASA |
| finalista | corriente | 125 | 3 s | 0/0/0 | 0 | 162; 165 | −24,8; −2,84 ? | 1,97 / 1,22 | NO PASA |
| finalista | sello | 50 | 3 s | 0/0/0 | 0 | 132; 131 | −38,6; −36,0 ✗ | 1,39 / 1,42 | NO PASA |
| finalista | sello | 100 | 3 s | 0/0/0 | 0 | 129; 128 | −32,3; −21,0 ✗ | 1,39 / 1,24 | NO PASA |
| finalista | sello | 125 | 3 s | 0/0/0 | 0 | 127; 126 | −29,3; −14,0 ✗ | 1,39 / 1,14 | NO PASA |
| finalista | corriente | 125 | 6 s | 0/0/0 | 0 | 166; 170 | −24,4; −1,95 ✓ | 1,97 / 1,29 | NO PASA |
| V9-A | (las mismas 7) | | | 0/0/0 en las 7 | 0 | iguales al finalista | iguales | iguales | NO PASA ×7 |
| Wang (control) | corriente | 100 | 3 s | 92/87/51 | 0/757 · 72/854 · 103/649 | 310; 180 | −24,4; −1,51 ✓ | 2,40 / 1,75 | NO PASA (R1 ✗, R2 −55,4) |
| Wang (control) | corriente | 125 | 3 s | 90/78/52 | ídem | 263; 176 | −22,6; +2,16 ? | 2,40 / 1,20 | NO PASA |

- V9-A sale **idéntico** al finalista: su pieza (pérdida de sodio por disparo) solo actúa si dispara.
- **Disparos en la espera: 0 de 42** semillas TEH1. Wang dispara en la espera (R1 ✗) y no llega a −45,3 (se queda en −55,0).
- **Ruido frente al real** (D13 antes ≈ 1,4; D6 meseta ≈ 2,0 mV, lector 0.8): la manera «sello» acierta el ruido de antes (1,39) y la «corriente» se pasa (1,97); en la meseta todas quedan por debajo (1,14–1,88). El ruido es ⚪.
- **R8:** solo la corriente de 125 pA se acerca a la meseta real (−24,8 a 3 s, z −2,84; −24,4 a 6 s, ✓). El resto falla con |z| > 3.
- **¿Pasa solo con 50 pA?** No aplica: no pasa con ninguna corriente.

### B. La R de la 3C según la corriente, frente al modelo y Salman

| Corriente de la 3C | R aparente de la 3C (21,7 mV / I) | Probabilidad (lector) | R efectiva del modelo a −45,3 (corriente / sello) | Salman (7 Full) |
|---|---|---|---|---|
| 50 pA | **≈ 434 MΩ** | ≈ 55 % | 184 / 132 | 46 de mediana (34–116) 🟢 |
| 100 pA | 217 MΩ | ≈ 20 % | 171 / 129 | |
| 125 pA | 174 MΩ | ≈ 15 % | 162 / 127 | |

- Si fue 50 pA, la célula de la 3C tenía ≈ 2,4 veces la R del modelo y ≈ 9 veces la de Salman. Con un sello en paralelo, la R de la propia célula sería aún mayor (≈ 590 MΩ ⚪). Eso no encaja con una célula dañada (el daño baja la R). Pero tampoco encaja con la membrana del modelo: la 2B (F1) tiene que explicar a la vez 46 MΩ en Salman y ≥ 174 MΩ en la 3C.
- Con 125 pA, R y meseta del modelo con corriente (162–166 MΩ; −24,4…−24,8 mV) se parecen a la 3C (174 MΩ; −23,6). Es en parte por construcción: la R de 200 se calibró con la subida de la 3C.

### C. Lo que dice cada uno para la 2B

- **Ingeniero:**
  1. **F1:** la membrana del tronco y de las primarias decide cuánto de la despolarización del soma llega al tramo de 100–150 µm, que es donde está el sodio. Una Rm más baja allí lo atenúa aún más: hay que calcular la transferencia «soma → tramo lejano», no solo la R del soma.
  2. **F2:** la identificación de la V½ se escribe con el sodio disponible (h·s) **del tramo que se despolariza en cada prueba**: la red entra por las ramas y despolariza el tramo lejano; B-fiel entra por el soma y despolariza el cercano.
  3. **Lectura doble:** con la célula entera a −45,3 da también 0. B-fiel no salva al TEH1 con ninguna lectura.
  - **Lección (regla 4.9):** la tabla de umbral se hace también desde la zona, tramo a tramo.
- **Matemático:**
  - R6 (no se puede medir: FALLA) y R7 (0 de 3) bastan cada una para NO PASA.
  - R4 da z −2,83 (SIN DECIDIR): con σ = √8, contar 0 frente a 8 no llega a |z| > 3, así que R4 sola no puede tumbar 0–2 disparos.
  - La regla de ampliar a 6 semillas no aplica, porque algo FALLA. Con 0 disparos ninguna versión de las reglas da PASA.
- **Biólogo (piezas que firmaré en la 2B):**
  - la Full real necesita sodio disponible **en el sitio al que llega la despolarización**, y una inactivación lenta que no se lo coma en segundos a −24/−45 mV en el soma;
  - candidatas con dato: V½ de la lenta en −49,5…−39,5 mV (`biologia-v3-sodio.md` §1), con las τ de la misma preparación o declaradas ⚪ (hoy son de Para sola, 0.6); un potasio de reposo (KCNQ/KvD) contra la inestabilidad que enseña Wang; la zona de disparo más cerca del tronco (dato cualitativo: Schenk y Gaudry 2022, «mostly in the primary neurites» 🟢);
  - **no** ajustar el sodio mirando la 3C mientras la célula sea dudosa (MISION F4).

### D. 1.2 y 1.3, para que conste

- **1.2, Salman con la conductancia de reposo** (16,76 nS, ⚪ no pipeta):
  - finalista y V9-A dan **0 disparos de 0 a +350 pA**, con mantenimiento de −60 pA y de 0 pA; R 43–44 MΩ, τ 23 ms;
  - C sale «DENTRO» porque no dispara y porque la conductancia se calibró con la R de Salman: **no cuenta como acierto**;
  - mi predicción era 0–2 disparos a +350 pA con −60 pA (acierto) y 1–4 con 0 pA (fallo: dio 0). La altura no se pudo medir;
  - el investigador encuentra en N4 que la conductancia que baja la R invierte a ≈ −84 mV corregido 🟢 (`m3-investigador-salman-pasivo.md` §0.6): es de potasio y de membrana, como dice la etiqueta nueva (S11).
- **1.3, reposo −62 frente a −65 en la red** (3 semillas, solo informa):
  - A2-m 51,3 frente a 76,4 Hz;
  - la 115447 responde en 1 de 3 frente a 0 de 3.
  - Confirma S13: el sodio y el reposo no se pueden separar con TEH1-s. Antes de decir que la 115447 muda «es de la red» hay que quitar y poner la pieza de la neurona (regla 4.10): eso queda para la 2B.
