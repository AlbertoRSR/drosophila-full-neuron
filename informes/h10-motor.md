# H10 en el motor: entrada espontánea de la red como conductancias por el árbol (opción `entradaRed`)

*Técnico, ronda 5, 22/11/2026. Encargo: PLAN §12.9 y regla `banco/examen/reglas/20261122-015323-director-H10-evaluacion.md`. Base: `informes/h7c-diseno.md`. Motor: `motor/ronda5/flybrain-real.js`, sobre la f02575ee (ronda 4). SIN SUBIR hasta la orden del director.*

**Siglas.**
- **ACh** = acetilcolina. **GABA** = ácido gamma-aminobutírico (inhibidor).
- **ORN / PN / LN** = neuronas receptoras del olfato / de proyección / locales.
- **Resto** = la parte lejana del modelo (el árbol).
- **OU** = ruido con memoria que se usaba hasta ahora.

## 1. Qué hace

- Cada neurona de entrada de la Full dispara como Poisson a la tasa de su grupo. Al disparar, abre de golpe TODAS sus sinapsis sobre la Full: escala × peso × n, una doble exponencial de pico 1.
- La conductancia de cada grupo entra SOLO en el resto: −Σ g_k·(V_resto − E_k).
- Va con o sin segmento, en estrella o en serie. Con soma aparte, la copia del soma recibe la misma.
- La Full nunca se duerme mientras tiene la opción.
- Semilla propia y reproducible, independiente del resto del motor.
- Sustituye al OU: el banco pone SIG 0 y pasa `entradaRed`.

## 2. Datos (archivo nuevo)

`descargas/h10/entradas_7178.csv` (1 914 filas; script `descargas/geometria_scripts/entradas_csv.py`).
- Cada fila es una neurona de entrada con su grupo, su número de sinapsis sobre la 7178, su clase de FlyWire, su tipo y su transmisor.
- Es la MISMA agrupación que `h7c_prevision.py` del investigador. Los totales coinciden con su tabla §1.1:
  - ORN 1 433 neuronas / 8 531 sinapsis;
  - PN 184 / 1 740;
  - LN_ACh 61 / 2 551;
  - LN_inh 121 / 3 273;
  - otros_ACh 61 / 1 027;
  - otros_inh 36 / 578;
  - modulador 18 / 1 528.

## 3. Cómo se usa (forma de la opción)

```
entradaRed: {
  neuronas: [0], semilla: <entero>, escala_nS: <UNA escala común, la calibra el banco con D6>,
  media: 'dentro' | 'añadida',      // obligatorio, ver §4
  grupos: [ { nombre, n: [sinapsis por neurona de entrada], tasa_Hz, E_mV, tauCaida_ms, tauSubida_ms (por defecto 1 ms, la del motor), peso (por defecto 1) }, … ] }
```

Configuración que corresponde a la regla del director:

| Grupo | n (del CSV) | tasa | E | caída | subida | peso |
|---|---|---|---|---|---|---|
| ORN | grupo ORN | 8 Hz 🟢 | 0 mV | 2,38 ms | 1 ms (motor) | 1 |
| PN | grupo PN | 3 Hz (1–5) 🟢 | 0 | 2,38 | 1 | 1 |
| LN_ACh | grupo LN_ACh | 4,6 Hz (1,8 / 7,4) 🟢 | 0 | 2,38 | 1 | 1 |
| LN_inh | grupo LN_inh | 4,6 Hz (1,8 / 7,4) 🟢 | ECl −74 / −121 ⚪ | 3,7 | 1 | g_GABA/g_ACh 1 / 2 ⚪ |

- otros_ACh, otros_inh y modulador quedan fuera, como en la previsión del investigador: no tienen tasa medida.
- **Dos avisos para el director:**
  1. **Caída de la ACh:** el investigador usó τ = 2,38/ln 2 = 3,43 ms («media caída» leída como tiempo a la mitad) y tu encargo dice 2,38 ms. El motor no elige: el banco pasa `tauCaida_ms`. Hay que decir cuál vale antes de calibrar, porque cambia la varianza que calibra D6.
  2. **Subida:** si no se da, se usa la del motor (1,0 ms). Con dato hay ACh 1,10 ms (Kazama y Wilson 2008) y GABA 0,80 ms (Su y O'Dowd 2003, en cultivo).

## 4. `media`: qué se hace con la conductancia media (decisión que dejo al director, obligatoria en la opción)

- **'dentro':** la R 605, el reposo −63 y el sello se midieron in vivo, con la red funcionando. Por eso la conductancia media de la red ya está en la R y el reposo, y se añade solo la fluctuación g − ⟨g⟩.
  - Es el diseño de `h7c-diseno.md`.
  - `rTotal` sigue valiendo tal cual: el sello y la R pasiva no cambian.
  - La conductancia física total nunca es negativa, porque g es la de verdad (≥ 0) y solo se le resta una constante.
- **'añadida':** se añade la conductancia entera. Movería el reposo y la R: con ECl −74 y GABA × 2, el reposo bajaría y la R también. Entonces haría falta meter la media en `rTotal`, y eso NO está hecho.
- Mi recomendación ⚪: 'dentro', por coherencia con cómo se midieron R y el reposo. No la pongo por defecto porque es una decisión de modelo.

## 5. Comprobaciones

- `motor/ronda5/prueba_segmento.log`: **PRUEBA_SEGMENTO_OK** (113 ✓).
- `motor/ronda5/igualdad.log`: **IGUALDAD_OK** (fin 02:03:31; sha `2a173a72…e2e6`).

Prueba 21:
- **Apagada:** idéntica bit a bit a la f02575ee.
- **Sucesos en 20 s** (todos dentro de su error):

  | Grupo | Contados | Esperados |
  |---|---|---|
  | ORN | 229 834 | 229 280 ± 479 |
  | PN | 11 183 | 11 040 ± 105 |
  | LN_ACh | 5 627 | 5 612 ± 75 |
  | LN_inh | 11 085 | 11 132 ± 106 |

- **Conductancia media:** 5,565 nS medida frente a 5,610 de teoría (escala 0,01 nS, GABA × 2).
- **Varianza de LN_inh:** dentro del 10 % de Campbell.
- **Entra en el resto:** las medias de la cercana y del resto (3,868 · 4,350 mV) coinciden con el estacionario con ⟨g⟩ en el resto (3,862 · 4,344).
- **Con 'dentro':** el voltaje medio queda en −0,18 ± 0,12 mV.
- **Otras:** la semilla es reproducible; el soma aparte va con la zona (0,004 mV); funciona con el segmento en serie.

## 6. Decisiones del director (PLAN §12.11) y cómo quedan

- **`media` = 'dentro'.**
- **Caída de la ACh:** τ 3,43 ms (2,38 ms es el tiempo a la mitad).
- **Subidas:** ACh 1,10 ms y GABA 0,80 ms.
- **NO los pongo como valores por defecto dentro del motor**, por dos razones:
  1. Cambiaría el sha 2a173a72 y el OK del revisor dejaría de valer.
  2. El motor no sabe qué grupo es de ACh y cuál de GABA, así que pondría un valor por defecto a ciegas.
- **En su lugar, `motor/h10_grupos.js`** (fuera del motor) arma la opción con la tabla de FlyWire y esos valores: `entradaRedH10({ ECl, peso, escala_nS, semilla, tasaLN })`. El banco solo recorre lo que dice la regla: ECl −74 / −121, peso 1 / 2, tasa de las LN y la escala.
