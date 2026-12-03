# Cambios en la COPIA del motor del Equipo Full

*Una línea por cambio:*

```
fecha hora | copia de seguridad | qué | igualdad
```

*El motor real (`~/jarvis-hud/lab/motor/flybrain-real.js`) no se toca.*

- **2026-11-21 23:01** | `flybrain-real.js.bak-20261121-2301` | Opciones nuevas, todas apagadas por defecto:
  - A, B y E en nS absolutos (`A.nS`, `B.nS`, `E.nS`) y `E.capacidad 'total'` para `E.nSporPF`;
  - pieza «segmento de disparo» (`segmento`: tercer compartimento con umbral, F, C y bajón; `dibujar` = disparo como escalón a vDisparo durante msDisparo);
  - corrientes por sitio (`setCurrentEn`: cercana, resto, segmento o soma);
  - registro (`grabar` / `grabacion`: soma, cercana, resto, segmento, subida del umbral por F y por C, y umbral total);
  - lecturas `vSeg` y `segmento(i)`.
  - Igualdad: ver la línea de 23:07.
- **2026-11-21 23:07** | `flybrain-real.js.bak-20261121-2307` | Más opciones apagadas por defecto:
  - `rTotal` (R pasiva calculada para que la R total, medida como Barth-Maron, sea la dada; función exportada `rPasivaPara`; `mantener` 'tau' o 'union');
  - `C.curva 'absoluta'` (V½ −44,5 y k 5,6 por defecto; `C.ka` ya existía);
  - apunte: `disparo.reinicio` retirado de los bancos del equipo (el código se queda por la red).
  - Igualdad: `informes/igualdad-ronda2.md`.
- **2026-11-21 23:18** | `flybrain-real.js.bak-20261121-2318` | Arreglos tras el revisor y el director (PLAN §5):
  - **`segmento.dibujar`:** durante el ms dibujado, F y C ya no se relajan a +20 mV. Antes se inactivaban dos veces: una de golpe al disparar y otra al relajarse.
  - **`E.capacidad` retirada:** pedirla da error, porque E solo actúa en la parte cercana.
  - **`rTotal`:** el sello por defecto pasa a −45,0 mV (`Vsello`).
  - **Comprobaciones:** igualdad en `motor/igualdad.log`; pruebas de encendido en `motor/prueba_segmento.log`.
- **2026-11-22 00:25** | `flybrain-real.js.bak-20261121-2349` (y `motor/ronda3/flybrain-real.js.antes-ronda3`) | Ronda 3 (PLAN §10.6.4, §10.10, §10.11, §10.14), preparada en `motor/ronda3/flybrain-real.js` y subida a esta carpeta solo cuando el director lo autorice. Todo apagado por defecto:
  - **`rTotal` cuenta la fuga del segmento** (gs·gls/(gs + gls)): la membrana de dos partes lleva 1000/R_dos = 1000/R_pasiva − g_segmento; con 'union' y tau 'neurona', la τ se busca con el segmento dentro. `b.rTotal(i)` da `gSegmento_nS` y `Rdos`.
  - **`rTotal.mantener` vale 'tau' por defecto** (§10.1); con rTotal apagado no cambia nada.
  - **Sello con la I(V) real de la célula (§10.10 y §10.11):** forma nueva `rTotal { Vantes, dV, Ipaso, mantener }`; se resuelven juntos el sello Rs y la R pasiva Rp para que la célula quede EXACTAMENTE en Vantes y suba dV con el escalón. Usa el `adapt.EK` del banco (§10.14). `b.rTotal(i)` da `Rsello` (la fuga que debe poner el banco), `R`, `Rmedida`, `Rcuerda` (derivada), `Vantes` y `Vmeseta`. La forma vieja `{ R, Vsello }` sigue funcionando (Vsello por defecto −45,3), también con el sello no lineal.
  - **`setCurrentEn(i, 'cercana' | 'resto', pA)` también SIN segmento:** entra en las dos copias (zona y soma aparte). 'resto' solo en neuronas de dos partes. Además, `setCurrentEn` 'segmento' ahora despierta la neurona.
  - Comprobaciones: `motor/ronda3/prueba_segmento.log` **PRUEBA_SEGMENTO_OK** (76 ✓; pruebas nuevas 7, 12–16); `motor/ronda3/igualdad.log` **IGUALDAD_OK** (29 ✓, red incluida; 00:21–00:32). Copiados a `motor/` (los .log anteriores tienen .bak).
  - **SUBIDA a `motor/flybrain-real.js` el 2026-11-22 a las 00:33** (permiso del director, §10.10; banco avisado antes). sha256 `d4cad0f5ea04cd1515b79bf57721ed2523d41d5188d8f761c6c8c4b540cdae04`. La anterior (469af26b) queda en `flybrain-real.js.bak-20261121-2349` y `flybrain-real.js.antes-ronda3`.
- **2026-11-22 (ronda 3b)** | `motor/ronda3b/flybrain-real.js.d4cad0f5` (la copia de partida) | Preparada en `motor/ronda3b/flybrain-real.js` (sha256 `b3836a721c6ee87e0db70c743d8720727d1d013b66e9ae315b5b63eceb0077a8`). **SUBIDA a `motor/flybrain-real.js` el 2026-11-22 a las 00:50**, tras el OK REVISOR MONTAJE (ronda 3b, 00:47) y la orden del director (ronda 4, §11.4). Copia de seguridad de la d4cad0f5 en `flybrain-real.js.bak-20261122-0050` (y `flybrain-real.js.d4cad0f5`); los registros anteriores, con `.bak-20261122-0050`. Todo apagado por defecto:
  - **`rTotal.medida` (§10.23):**
    - `'protocolo'` (por defecto con `rTotal`): el sello y la R pasiva se resuelven con la MISMA medida que las dianas. Se simula el protocolo del banco (8 s con el sello desde el reposo, sello puesto cada 1 ms; V antes = media de −1,8 a −0,04 s; meseta = media de 0,3 a 5,5 s), con Newton desde la solución estacionaria y con caché.
    - `'estacionario'` = la d4cad0f5, bit a bit.
    - Célula lineal: igual que antes.
    - Caso principal (E sola): R pasiva 600,32 frente a 600,31 (ΔV del estacionario 21,7495). Con B 0,125: 630,11 frente a 634,04 (el estacionario daba ΔV 21,878).
  - **`segmento.enSerie: true`** (anatomía, §10.9): cercana — segmento — resto. Con `rTotal`, la unión resto–segmento se despeja para que el electrodo mida la R pedida. Con soma aparte da error.
  - Comprobaciones: `motor/ronda3b/prueba_segmento.log` **PRUEBA_SEGMENTO_OK** (95 ✓; nuevas 17–19); `motor/ronda3b/igualdad.log` **IGUALDAD_OK** (29 ✓, red incluida; fin 00:44).
- **2026-11-22 (ronda 4)** | `motor/ronda4/flybrain-real.js.b3836a72` (la de partida = la subida) | Preparada en `motor/ronda4/flybrain-real.js` (sha256 `f02575eefd74e10172ccec937330b26fb50ab1a6a20a3894701965f705b18996`). **NO SUBIDA**: espera el OK del revisor y la orden del director. Solo LEE el estado, sin efecto en las cuentas:
  - `b.umbralEfectivo(i)` → `{ base_mV, subeF_mV, subeC_mV, total_mV, zona_mV }`: umbral instantáneo = V0 + dist + F + C (PLAN §11.4); `zona_mV` es el voltaje donde se mira el umbral (zona o segmento). `b.grabar` ya lo registraba (umbral, subeF, subeC).
  - Comprobaciones: `motor/ronda4/prueba_segmento.log` **PRUEBA_SEGMENTO_OK** (98 ✓; nueva 20: leerlo en cada ms deja todo idéntico a b3836a72, y coincide con el registro); `motor/ronda4/igualdad.log` **IGUALDAD_OK** (fin 01:23:20, con el sha al terminar).
- **2026-11-22 (ronda 5, H10)** | `motor/ronda5/flybrain-real.js.f02575ee` (la de partida) | Preparada en `motor/ronda5/flybrain-real.js` (sha256 `2a173a728414c0156ca43f6e0d03f0c95f2ce3e05e3c7bd345125a64aab4e2e6`). **SUBIDA a `motor/flybrain-real.js` el 2026-11-22 a las 02:06** tras el OK REVISOR MONTAJE (02:06, revisión 19) y la orden del director; incluye la ronda 4 (umbral efectivo). La anterior (b3836a72) queda en `flybrain-real.js.bak-20261122-0206`. Ajuste posterior (sin tocar el motor): en `prueba_segmento.js` la ruta del CSV pasa a absoluta, para que funcione desde `motor/`. Apagada por defecto:
  - **`entradaRed` (H10, PLAN §12.9):** entrada sináptica espontánea de la red sobre el árbol (resto) como conductancias. Cada neurona de entrada dispara Poisson a la tasa de su grupo y mueve todas sus sinapsis; cinética de doble exponencial y E por grupo; UNA escala común (`escala_nS`); `media` 'dentro'/'añadida' obligatoria; semilla propia. Datos: `descargas/h10/entradas_7178.csv`. Detalle: `informes/h10-motor.md`.
  - Comprobaciones: `motor/ronda5/prueba_segmento.log` **PRUEBA_SEGMENTO_OK** (113 ✓; nueva 21: apagada = f02575ee bit a bit; sucesos = N·tasa·T; conductancia media y varianza de Campbell; entra en el resto; semilla; soma aparte; en serie); `motor/ronda5/igualdad.log` **IGUALDAD_OK** (fin 02:03:31 con el sha).
- **2026-11-22 02:04** | — | Fuera del motor (no cambia su sha): `motor/h10_grupos.js` arma `entradaRed` con los valores decididos (§12.11): media 'dentro', ACh subida 1,10 / caída 3,43 ms, GABA 0,80 / 3,7 ms, tasas ORN 8, PN 3, LN 4,6 Hz.
- **2026-11-22 (ronda 6, H12)** | `motor/ronda6/flybrain-real.js.2a173a72` (la de partida = la subida) | Preparada en `motor/ronda6/flybrain-real.js` (sha256 `f830af8f2c974f92d8c0511a47e4d713a6d812c827f85b45e18cab86fbfd92ca`). **SUBIDA a `motor/flybrain-real.js` el 2026-11-22 a las 03:40** tras el OK REVISOR MONTAJE (03:39) y la orden del director; la anterior (2a173a72) queda en `flybrain-real.js.bak-20261122-0340`. Conversión de la bomba decidida: R pasiva de `b.rTotal` de cada escalón. Todo apagado por defecto:
  - **`adapt.sodioPersistente: P`** (PLAN §12.37): disponibilidad total del sodio A = P + (1 − P)·h·s, con h y s sin suelos propios y UNA ka (la de F). Con P, F va con p 0 (error si no). Con F sola, P = pF da lo mismo que F con suelo pF (matemáticamente idéntico; en la prueba, mismos disparos y 3e-8 mV de redondeo).
  - **`C.suelo` RETIRADO** (da error): contaba dos veces el sodio persistente (`informes/f-c-suelo.md`).
  - **Pieza D en corriente:** `D.pA` y `D.Imax_pA` (pA; no dependen de R; tienen prioridad sobre gamma e Imax). Conversión del margen en mV de la Full: `informes/h12-motor.md` §3.
  - Comprobaciones: `motor/ronda6/prueba_segmento.log` **PRUEBA_SEGMENTO_OK** (130 ✓; nueva 22); `motor/ronda6/igualdad.log` **IGUALDAD_OK** (fin 03:38:28 con el sha).
- **2026-11-22 (ronda 7, H13)** | `motor/ronda7/flybrain-real.js.f830af8f` (la de partida = la subida) | Preparada en `motor/ronda7/flybrain-real.js`, **sha256 `1dbde73105f0236dc4dbd3e9633e70a775dc42b3481f6c69ec5f1ef1e6a677a5`** (sustituye a la primera versión 36a5f029: la m∞ de la NaP pasa a tomarse a MITAD del paso, con un predictor y una segunda resolución; dt 0,05 frente a 0,01: de 0,048 a 0,0013 mV). **SUBIDA a `motor/flybrain-real.js` el 2026-11-22 a las 06:45** tras el OK REVISOR MONTAJE para 1dbde731 y la orden del director; la anterior (f830af8f) queda en `flybrain-real.js.bak-20261122-0645` y `flybrain-real.js.f830af8f`. Apagada por defecto:
  - **Opción `NaP: { g_nS, Vhalf, k, ENa }`** (H13, PLAN §12.45; `informes/h13-diseno.md`): corriente persistente de sodio en el SEGMENTO en serie, I = −g·m∞(V)·s·(V − E_Na) respecto al reposo, con m∞ instantánea y s = la disponibilidad lenta ABSOLUTA de la pieza C (una sola s). Requiere C con curva absoluta, segmento en serie y huella −1; no se combina con `sodioPersistente`. `b.NaP(i)` da m, s, g y la corriente.
  - **`rTotal` con la NaP dentro:** en `rPasivaPara` (I(V) en equilibrio, comprobación de estabilidad y tope de la búsqueda donde la célula deja de necesitar sello) y en la neurona interna del protocolo (C, NaP y segmento). Solo con la NaP, el ajuste por protocolo usa Newton amortiguado y recalcula el jacobiano; sin ella, el método de antes, sin tocar.
  - Comprobaciones: `motor/ronda7/prueba_segmento.log` **PRUEBA_SEGMENTO_OK** (142 ✓; nueva 23: apagada = f830af8f bit a bit; fórmula de la corriente; rTotal con NaP → −45,300 / 21,750; g 5 nS sin solución estable → error; dt 0,05 frente a 0,01: 0,0013 mV, con el margen bajado a 0,01); `motor/ronda7/igualdad.log` **IGUALDAD_OK** (fin 06:43:19 con el sha 1dbde731).
  - Prueba previa de la regla v2: `motor/ronda7/h13_previa_v2.log` (guion `h13_previa_v2.js`).
