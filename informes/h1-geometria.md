# H1 «zona de disparo lejos»: segmento sacado de la geometría medida (preparado, SIN correr)

*Técnico, ronda 3 (PLAN §10.6.4), 21/11/2026. No se ha corrido ninguna diana: esto es la configuración y la cuenta. Datos de `lecturas/geometria-7178.md` (investigador) y `lecturas/cable-constantes.md`.*

**Siglas.**
- **Segmento** = el tercer compartimento del motor (opción `segmento`), donde se miran el umbral, F, C y el bajón.
- **Cercana / resto** = las dos partes de la membrana del modelo (13,5 pF y 581,2 pF).
- **Ri** = resistencia interna del citoplasma (Ω·cm). **Cm** = capacidad de la membrana por superficie (µF/cm²). **R axial** = resistencia del cable a lo largo del neurito.
- 🟢 medido · 🟡 leído o medido por nosotros con un criterio discutible · ⚪ hipótesis o cálculo nuestro.

## 1. Resultado en una línea

```
segmento: { C: 2.44, g: 19.6, tau: 'neurona', referencia: <la decide el director>, dibujar: <la decide el director> }
segmento.enSerie: true   (cercana — segmento — resto; decisión del director, anatomía §10.9; motor ronda 3b)
disparo.huella: -1   (decidido por el director: con segmento se quita el soma aparte; en serie es obligatorio, da error si no)
rTotal: { Vantes: -45.3, dV: 21.75, Ipaso: I }   (forma nueva, PLAN §10.11; mantener 'tau' por defecto; cuenta la fuga del segmento; fuga del banco = b.rTotal(0).Rsello)
```

Margen para la prueba de sensibilidad (declarado AHORA, antes de correr nada): **g 31,3 / 19,6 / 12,2 nS** y **C 2,44 / 1,76 pF**. Ningún número sale de una diana.

## 2. De dónde sale cada número

| Parámetro | Valor | Cuenta | Origen | Marca |
|---|---|---|---|---|
| Dónde está la zona | al final del neurito principal, en la primera bifurcación (≈ 66 µm del centro del soma) | último punto antes del árbol del lóbulo; es donde ponen la zona de disparo Gouwens y Wilson 2009 (PN: «justo pasada la bifurcación») y Ravenscroft 2020 («tras la última dendrita») | `geometria-7178.md` §1 y §4; `cable-constantes.md` §2 | ⚪ (no hay medida directa en la Full) |
| **g** (unión cercana–segmento) | **19,6 nS** (central); 31,3 y 12,2 en el margen | g = 1000 / R axial; R axial soma → bifurcación = Ri · ∫ dl/(π r²) = Ri · 30,9 µm⁻¹ → **51 MΩ** con Ri 164 Ω·cm; 32 MΩ con 103 y 82 MΩ con 266 | ∫ dl/(π r²) del esqueleto de FlyWire (🟡, radios estimados por FlyWire); Ri de las tres PN de Gouwens 2009 Tabla 1 (🟢 en PN; ⚪ en una LN) | 🟡 / ⚪ |
| Ri central | 164 Ω·cm | la MEDIANA de las tres células de Gouwens (103 · 164 · 266). Es una elección de punto central, no de ajuste; por eso los extremos van al margen | Gouwens y Wilson 2009 | ⚪ |
| **C** (capacidad del segmento) | **2,44 pF** (central); 1,76 en el margen | superficie del neurito de 15 a 66 µm (≈ 244 µm², radio mediano 0,70 µm) × **1 µF/cm²** | superficie: esqueleto 🟡; Cm 1 µF/cm² = **la que ya usa el modelo**: C + C2 = 594,7 pF = 59 471 µm² (superficie de la tabla de la fusión) × 1 µF/cm² (`revision-01-partida.md`, fila C2) | 🟡 |
| C del margen | 1,76 pF | la misma superficie reescalada al método de la tabla de la fusión (esqueleto 82 500 µm² frente a tabla 59 471 µm² → × 0,72), para que el segmento y el resto de la membrana se midan igual | `geometria-7178.md` §1 | 🟡 |
| tau (fuga del segmento) | 'neurona' (66 ms) | la misma membrana que el resto de la célula (misma Rm): fuga = C/66 = 0,037 nS | decisión vigente τ 66 ms (MISION §3) | 🟢 decisión / ⚪ Rm uniforme |

**Lo que NO se añade (no hay dato):**
- La Cm de Gouwens (0,8–2,6) no se usa: el modelo ya fija Cm = 1 µF/cm² con su capacidad total; mezclar dos Cm sería un mando.
- El cuello del neurito (5–15 µm, radio 4,6 → 1,2 µm; ≈ 200 µm² más) se queda en la parte cercana, que es la que representa el soma y su arranque.
- Los 2,44 pF del segmento no se restan de C ni de C2: suman un 0,4 % a la capacidad total, menos que la incertidumbre de la superficie.
- La fuga del segmento (0,037 nS frente a 1,65 nS de toda la célula, un 2 %) **sí se cuenta en la R total** desde la ronda 3 (`rTotal` la resta de la R pasiva de las dos partes; comprobado en `motor/ronda3/prueba_segmento.log` §12).

## 3. Qué predice esta geometría ANTES de correr (cuentas, no dianas)

1. **En lo lento, la zona va pegada al soma.** Atenuación de un voltaje estable del soma al segmento: g/(g + fuga) = 19,6/19,64 = **0,998**. Constante de tiempo de la unión: C/g = **0,12 ms** (0,08 con Ri 103; 0,20 con Ri 266). Con esta geometría el segmento NO tiene «su propio voltaje» en escalas de ms o más lentas: el ruido de 80 ms y la meseta le llegan casi enteros.
2. **La topología del motor pone la zona en el lado equivocado, pero el error es pequeño.** En la neurona real el árbol cuelga de la bifurcación, es decir, DETRÁS de la zona: soma — neurito (≈ 51 MΩ) — zona — árbol. En el motor el resto (el árbol) cuelga de la parte cercana y el segmento es una rama aparte. La zona real vería una fracción del voltaje del árbol de ≈ R axial / (R axial + 1/gc) = 51/(51 + 1/gc). Con la unión cercana–resto de la R 605 con 'tau' (gc ≈ 1,64 nS con B 0,12 nS, `prueba_segmento.log` §7; 1/gc ≈ 610 MΩ; entre 1,19 y 2,13 nS en el barrido 40/50/60 pA) sale ≈ **8 %** (5–12 % con Ri 103–266). Es decir: aunque se arreglara la topología, la zona estaría a menos de ~1/10 del camino del soma al árbol. **Decisión del director (22/11): se usa la topología EN SERIE**, que es la anatomía medida (§10.9). Está programada en `motor/ronda3b/` como `segmento.enSerie: true` (cercana — segmento — resto). Con `rTotal`, la unión resto–segmento se despeja para que el electrodo mida la R pedida. Sin subir hasta que lo diga el director.
3. **Consecuencia para H1, escrita antes de probar (refutable):** con la geometría medida, el segmento solo separa la zona del soma durante el disparo y en lo muy rápido (< 1 ms). Si en la Fig. 3C los disparos tardíos sin subida del soma necesitan una zona con voltaje propio en escalas de decenas de ms, **H1 en esta forma no lo explicará**, y habrá que mirar otra cosa (dónde entra el ruido, H7, o una zona más lejos que la primera bifurcación, que hoy no tiene dato).
4. **Lo que el disparo hará en el soma (aviso para D5 y D14, no se corre):** con g 19,6 nS el segmento arrastra la parte cercana con τ ≈ 13,5/(19,6 + 0,2 + gc) ≈ 0,6 ms. Por eso:
   - el bajón del segmento (−4,6 mV durante el refractario de 2 ms) se verá casi entero en el soma (≈ 4 mV, breve);
   - con `dibujar` (+20 mV durante 1 ms), el soma subiría del orden de 40–45 mV, más que los 25–30 de la Full real (D14). La forma dibujada es ⚪ (1 ms, +20 mV), así que D14 sigue siendo solo cualitativo (`segmento-motor.md` §2).
   - `referencia` del bajón ('cercana', 'soma' o 'segmento') no sale de la geometría: la decide el director con el dato de Seki (el bajón de 4,6 mV se midió en el SOMA).

5. **El ruido sináptico entra por el árbol (decisión PLAN §10.9), y eso cambia poco la cuenta de 2.** Con el ruido en el resto, la parte cercana lo recibe filtrado por la unión gc (≈ 610 MΩ, τ de la diferencia ≈ C/(gc + …) de unos pocos ms) y el segmento lo copia de la cercana (0,998). En la célula real la zona está entre el soma y el árbol y vería ese ruido ≈ 8 % «antes» que el soma (§3.2). Con la topología del motor ese 8 % se pierde: es el único efecto de H1 que depende de la topología, y se declara aquí antes de correr.

## 4. Para el banco (cuando el director lo mande)

- Configuración corregida (`banco/config_corregido.json`) + lo de §1, con `disparo.huella: -1`.
- Variantes declaradas antes de correr: central (C 2,44, g 19,6); g 31,3 y 12,2; C 1,76. Son prueba de sensibilidad, NO calibración: no se elige entre ellas mirando dianas.
- Requiere la copia del motor de la ronda 3, subida a `motor/flybrain-real.js` el 22/11 a las 00:33 (sha d4cad0f5…): con la copia 469af26b `rTotal` no cuenta la fuga del segmento (la R medida saldría ≈ 2 % baja) ni tiene la forma nueva con el sello no lineal.
- **Sinapsis (investigador, PLAN §10.9):** neurito de 6–66 µm sin ninguna entrada; primera entrada a 68,6 µm; mediana 204 µm. Confirma §2 (la zona en el neurito, antes de toda entrada). **Decisión del director:** toda la entrada sináptica y su ruido entran por el árbol (`setCurrentEn(i, 'resto', pA)`), nunca por soma ni neurito. Funciona con segmento (desde la ronda 2) y sin segmento (desde la ronda 3, `motor/ronda3/`), para comparar H1 con y sin zona aparte con el ruido en el mismo sitio.
