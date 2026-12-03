# Revisión de la entrega · `entrega/full-v2/` (MISION §1.3)

*Revisor, 2026-11-27 23:59. Solo lectura. He abierto `RESULTADO.md` (versión de las 2026-11-27 23:59), `tabla.md`, `parametros.json`, `pruebas/igual_entrega.log`, `propuesta-red.md` y PLAN-2 P2-84…P2-88 y §C. Siglas: A1–A4, R1–R6, C y D como en MISION §1.1; I_ΔV = corriente calibrada que reproduce el salto de 21,7 mV de la 3C; S6E = tasas de las Full con olor.*

**Veredicto: BLOQUEO REVISOR entrega.** El modelo y la tabla de datos están bien hechos, y la igualdad de los archivos entregados se cumple bit a bit (`pruebas/igual_entrega.log`). Pero `RESULTADO.md`, la página que lee Alberto, presenta como acierto o como hecho cosas que no lo son. Son correcciones de texto: se levanta en cuanto estén los 6 puntos de §1.

## 1. Lo que bloquea (archivo:línea → qué hacer)

1. **A2 sale como acierto y sirve para elegir, y los datos no lo sostienen** (`RESULTADO.md:3`, `:9`, `:17`).
   - «Su pico medio con olor cae en el rango real» (`:3`) no es cierto. El dato real es la media de S6E, **83,5 ± 1,5 Hz** (`figuras/bmS6E_tolerancias.md` §2). 98,6 Hz está ≈ 10 errores por encima. Cae en la **banda de la misión** (82–100), cuyo 100 es el techo del eje ⚪ (P2-11).
   - «En A los separa dónde cae ese pico… 84,0 en V9-A, justo en el borde» (`:17`) tampoco es cierto. Los dos están dentro de 82–100, y **el 84,0 de V9-A es el que coincide con el dato**. P2-17 obliga a decir si la media cae en 82–85, y no se dice.
   - **Por el orden de la misión, los dos empatan en todo:** A igual, B 5/6, C fuera y D empate (IC solapados). Entregar el finalista de V6 **por sencillez** (no añade K) es defendible. Darle ventaja por A2 no lo es.
   - **Qué hacer:** reescribir `:3` y `:17` así: «empatan en A, B, C y D; se entrega el finalista de V6 por ser el más sencillo; V9-A falla por menos en R4 y en la F–I, y su A2 medio coincide con el dato real (83,5), mientras que el del finalista queda ≈ 15 Hz por encima». Añadir a la tabla la fila «A2 dentro del dato 82–85: ✗ / ✓ / ✗».
2. **«La membrana de las Full de Salman (R 200 MΩ…), que era 10–25 veces más sensible» es falso** (`RESULTADO.md:21`).
   - R 200 no es la de Salman: Salman mide 34–116 MΩ, con mediana 46. Los 200 salen de la subida de la 3C y de la τ de Salman en el árbol (P2-38), y en C la R queda **fuera** por construcción (`tabla.md`, C).
   - De 1 200 a 200 MΩ es ×6, no ×10–25 (esa cifra era frente a 46–116).
   - **Qué hacer:** «una membrana calibrada con la forma de la subida de la 3C y la τ de Salman (R 200 MΩ, 6 veces menos que la genérica)».
3. **B se da solo con la corriente calibrada, y se esconde que con las corrientes de la misión no dispara** (`RESULTADO.md:13`; `tabla.md`, B).
   - La línea de §C de V5 dice que I_ΔV «se da al lado de 40/50/60 pA, **nunca en su lugar**». Con 40, 50 y 60 pA el finalista da **0 disparos (3/6)**, y eso solo está en `tabla.md`.
   - Además, toda la B es con escalón de 3 s, que es un juicio ⚪ (60/40, `figuras/bm3C.md` §7). El de 6 s está «en curso».
   - **Qué hacer:** en `RESULTADO.md`, una fila de B con 40/50/60 pA (3/6) y la nota «B con I_ΔV (≈ 110–119 pA, calibrada ⚪) y escalón de 3 s (⚪); con 6 s, sin resultado» (o con el resultado, si vuelve).
4. **Falta la lista de lo que sale «por construcción»** (P2-63 d; P2-77 b). `RESULTADO.md:14` da «τ… dentro» en C como acierto, cuando τ está calibrada con Salman (P2-6, P2-38). Hay que declarar, en un apartado propio:
   - τ y R en C;
   - D11 (meseta, por I_ΔV);
   - D6 y la escala del ruido;
   - D13 (× 0,4, solo en `propuesta-red.md`);
   - el desfase fijo de D17_v (reposo calibrado a −65 frente a −61,8);
   - A2 de los dos candidatos, elegido mirando A2 (P2-88).
5. **`tabla.md` contradice a P2-88.** Dice «P2-87: el candidato final es (a), porque su A2 es predicho», «A2… ajustado: no» y «(predicho, no ajustado)». Hay que corregirlo a «elegido mirando A2 con 3 semillas y confirmado con 20», como ya dice `RESULTADO.md:9`.
6. **«Calla mejor la Full en reposo y no rompe A4» (`RESULTADO.md:38`) no está demostrado.** En la propia `propuesta-red.md` §3, la medida 5 pasa de 7,29 a 8,04 con 1 semilla: sin decidir (`informes/revision2-propuesta-red.md`). Además, con el × 0,4 y V9-A la Full no responde al olor. **Qué hacer:** «A4 sin decidir (1 semilla por brazo)».

## 2. Correcciones que no bloquean
- `RESULTADO.md:26`: «TEH1 completo (“no puede”, demostrado en estado estacionario)» necesita su condición: «con reposo −65 mV y la R del cimiento con y sin TTX» (P2-65). Y «con ninguna sale a la vez…» debe ser «con ninguna ha salido…».
- `RESULTADO.md:32`: «g_Na y Kdr… elegidos por la 3C» → «por la 3C y por A2 en la red» (P2-88).
- `parametros.json`:
  - `ajustado_mirando_exigencia` de gNa, gKdr y para_s: añadir «y A2 en la red (P2-56, P2-58, P2-88)»;
  - `Ri_Ohm_cm`: 🟢 medido en PN y extendido a la Full ⚪;
  - `Cm_uFcm2`: sin marca; ponerle ⚪;
  - `reposo_objetivo_mV`: ⚪ calibrado (§C), con origen 🟢 Salman;
  - `ruido_tau_ms` y `ruido_theta_grados`: «heredados de la ronda 5 de la misión 1 (cimientos retirados), no recalibrados» (ojo con L-15, el ruido no físico);
  - `zona`: el reparto 20–150 µm es ⚪ (Schenk y Gaudry solo da lo cualitativo).
- El resto de números tienen su origen y su marca. Bien.
- `pruebas/igual_entrega.log`: los tres paquetes son iguales bit a bit a sus fuentes. Bien.

## 3. Lo que está bien
- **Las frases negativas de la sección «Qué no ha salido»** usan «no ha salido» (salvo el «no puede» de TEH1, que está demostrado y solo le falta la condición). Las de A3 y la meseta están acotadas, con «hipótesis ⚪, no un hecho» y el aviso del estímulo X4. Es exactamente lo que se pidió.
- **A2 por célula ✗**, la bimodalidad y A4 ✗ se dan sin maquillar. El dato de las il3LN6 de Salman va como cota, con su supuesto.
- **Se entregan las tres variantes** con una sola tabla y con «al cribar» donde hay pocas semillas.
- **No se ha tocado la red real ni el motor real**, y se recomienda no aplicar el × 0,4.

---

## 4. Segunda mirada (P2-89) · 2026-11-28 00:02

**Veredicto: OK REVISOR entrega.** Los 6 bloqueos están resueltos:
1. **A2.** `RESULTADO.md:3, 9, 22-28` dicen la verdad:
   - el finalista está en la banda y lejos del dato (98,6 frente a 83,5 ± 1,5), y V9-A coincide con el dato;
   - por el orden de la misión los dos empatan, y se entrega el finalista por sencillez, con V9-A como alternativa recomendada si se busca el modelo más cercano a la célula real.
2. **La membrana.** `:32` es correcto: R 200, unas 6 veces menos que la genérica, no medida por Salman y fuera en C.
3. **B con 40/50/60 pA** (3/6, 0 disparos) y los dos avisos de I_ΔV y del escalón de 3 s (`:14, 18-20`).
4. **Apartado «por construcción»** (`:56-59`).
5. **`tabla.md`** ya no dice «predicho»: los dos candidatos se eligieron mirando A2 y se confirmaron con 20 semillas.
6. **A4-5 con el × 0,4**, decidido con 3 semillas pareadas, −0,04 ± 0,21 Hz (`propuesta-red.md` §3.1), con el criterio escrito antes. También se dice que la medida 4 sube de verdad (+4 ± 1 PN), aunque sigue dentro de la tolerancia. Bien.

**Las correcciones que no bloqueaban también están:** la condición de TEH1 (`:39`), «ha salido» (`:42`), g_Na y Kdr «por la 3C y por A2», y las marcas de los tres `parametros.json` (Ri extendida ⚪, Cm ⚪, reposo calibrado ⚪, ruido heredado de la misión 1 sin recalibrar; ningún número sin origen).

**Un matiz, que no bloquea:** la medida 2 de `propuesta-red.md` §3.1 (+0,41 ± 0,18) se aleja del dato (≈ 3,4) sin salir de la banda 1–5. Si algún día se propone el × 0,4 a Alberto, que se diga.
