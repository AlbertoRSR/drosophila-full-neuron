# Firma del biólogo · piezas de la familia B en la Fase 2 (`modelos/full-B/modelo.js`) — 04/12/2026

*He revisado la cabecera de `modelos/full-B/modelo.js` y las cinco piezas que me pasa el director. Cifras re-comprobadas en Wang 2013 (Tablas 2 y S1; `datos/3b/ajuste/J5_canales.json` para las Fig. 5B y 5D), O'Dowd y Aldrich 1988 (Fig. 5), Seki 2010 (Tabla 1) y Gouwens y Wilson 2009 (Tabla 1). Marcas: 🟢 medido · 🟡 de figura · ⚪ supuesto o «mi juicio».*

**Resumen:** se firman las cinco, con condiciones. **Sin vetos.** Lo más importante: hay que usar los puntos de recuperación de Wang (−70 y −60 mV) en τh, con O'Dowd a la sensibilidad, y la condición Q4 se activa (τm ≈ 88 ms).

| # | Pieza | Comprobación | Veredicto |
|---|---|---|---|
| 1 | τh(V) interpolado en ln entre: Wang 5D (0,96 ms a −100 mV), O'Dowd (4,6 ms a −70 mV), Wang 5B (11,5 / 7,75 / 6,52 ms a −50 / −45 / −40 mV) y un supuesto de 1 ms a −10 mV | Las cifras son correctas (J5_canales.json; O'Dowd y Aldrich 1988, Fig. 5: «time constant = 4.6 msec»). **Pero Wang 5D tiene puntos propios a −90, −80, −70 y −60 mV en la misma variante (DmNav9-1): 1,11 / 1,40 / 2,18 / 3,30 ms** 🟡. A −70 mV, Wang da 2,18 ms y O'Dowd 4,6 ms. **Mezclar preparaciones en una misma curva** (ovocito a −100, neurona de embrión a −70, ovocito a −50) crea una curva que no es de ninguna de las dos. Además, a −50 mV la entrada (11,5 ms, 5B) y la recuperación (5,46 ms, 5D) difieren en un factor 2: una sola τh no puede dar las dos | **Firmado con corrección:** la curva principal, con los puntos de Wang solos (5D de −100 a −60 mV y 5B de −50 a −40 mV, todos de DmNav9-1). O'Dowd (4,6 ms a −70) y la recuperación a −50 (5,46 ms) van a la sensibilidad. El punto de 1 ms a −10 mV es ⚪; hay que declararlo como supuesto (la caída de la corriente a 0…+40 mV, en O'Dowd Fig. 4C, solo dice que se acelera con el voltaje). El factor_tau (temperatura, Q2) se aplica a todo: bien. |
| 2 | τs(V) interpolado en ln entre 1,16 s a −120 mV y 3,58 s a −10 mV | 1,16 s = 0,81·0,23 + 0,19·5,1 s: la media ponderada de las dos componentes de la recuperación (Tabla 2), cuenta correcta. 3,58 s = entrada a −10 mV (Tabla S1). Unidades en segundos (decisión de la Fase 0) | **Firmado como ⚪**, con dos condiciones: (i) una sola exponencial con la media ponderada no reproduce la cola lenta (19 % con 5,1 s); en la sensibilidad, probad también 0,23 s y 5,1 s como extremos. (ii) Entre −120 y −10 mV no hay ninguna medida: la τ a −45…−70 mV es interpolación. |
| 3 | Disparo como caricatura: a 0 mV, la zona se fija a +20 mV durante 1 ms y luego a EL hasta los 2 ms; h y s quietos durante el disparo | No hay forma del disparo de la Full con la que fijarlo sin mirar datos de comprobación (R6 solo informa). Para el margen: la semianchura del disparo de LN en el soma es de 1,86–2,12 ms (Seki 2010, Tabla 1, cerebro aislado, otras clases de LN) 🟢 | **Firmado como ⚪**, con sensibilidad de la duración del pico de 0,5 a 2 ms. Que h y s queden quietos durante el disparo es coherente con que la inactivación del disparo entre por el salto δ: el efecto del disparo sobre el sodio queda entero en δ. Que se diga así en el LEEME. |
| 4 | Igap = 0 (factor_gap = 0) | Es la condición que puse en la Fase 0 (no hay uniones eléctricas descritas en la Full) | **Firmado.** |
| 5 | Áreas de `geometria_full.json` (FlyWire) y Cm = 1 µF/cm² | Geometría 🟢 (conectoma). Cm = 1 ⚪; las PN de la mosca dan de 0,8 a 2,6 µF/cm² (Gouwens y Wilson 2009, Tabla 1) | **Firmado**, con Cm de 0,8 a 2,6 en la sensibilidad (condición de la Fase 0). |
| — | Primer resultado pasivo: τm ≈ 88 ms (55–135) | **Se activa la condición Q4.** (i) Hay que declarar que es ≈ 2,8–5,3 veces el Rm·Cm de las PN (16,6–30,6 ms; Gouwens y Wilson 2009, Tabla 1). (ii) Hay que probar, como control, que parte de la componente lenta sea activa o de una membrana no uniforme. (iii) Hay que hacer la sensibilidad con τm ≤ 60 ms: el límite inferior de vuestro intervalo (55 ms) ya cae ahí, así que es barato | **Firmado** como ⚪ calibrado, con las tres condiciones. |

## Qué tiene que cambiar antes de entrar
1. **τh:** usar los puntos de Wang de −100 a −40 mV (una sola preparación) y llevar O'Dowd a la sensibilidad.
2. **τs:** en la sensibilidad, probar los extremos 0,23 s y 5,1 s, además de la media.
3. **Disparo:** duración del pico de 0,5 a 2 ms en la sensibilidad.
4. **τm:** cumplir las tres condiciones de Q4.

---

## Adenda (04/12): cambio de pieza pedido por el modelador B — sodio disponible = s·(p + (1−p)·h), y el salto δ va a s

**1. ¿Entra también la fracción persistente en la inactivación lenta?**
- **No hay ningún dato en la biblioteca.** Wang 2013 mide la inactivación lenta con el **pico** transitorio tras prepulsos de 60 s (Métodos; Fig. 6). De la corriente persistente solo dice que se queda en ≈ 10 % del pico con y sin TipE/TEH1 (Fig. 2A, leyenda). No dice si se inactiva de forma lenta. → **grado D**.
- **Mi juicio:** es plausible. La persistente la lleva **la misma proteína** (es una componente del canal DmNav9-1 expresado solo, Fig. 2A). Un estado de inactivación lenta del canal debería cerrar también ese modo.
- **Firma:** se admite como ⚪. Condiciones:
  - el control de quitar y poner contra la forma anterior (p + (1−p)·h·s);
  - contarla como **elección tomada mirando J4**, como ya declaras.

**2. ¿Puede cada disparo meter una fracción δ del sodio en inactivación LENTA?**
- **El mecanismo tiene base:** la entrada en inactivación lenta depende del voltaje y del tiempo despolarizado (Wang 2013, Fig. 6B; Tabla S1).
- **Pero su tamaño, sacado de la cinética medida, es minúsculo.** A −10 mV la entrada tiene τ ≈ 3,6 s (Tabla S1). Un disparo de 1–2 ms despolarizado mete, por tanto, δ_s ≈ 1–2 ms / 3 600 ms ≈ **3·10⁻⁴ a 6·10⁻⁴** por disparo. Es cálculo mío con la cinética a −10 mV; a +20 mV no está medida y podría ser algo más rápida (⚪).
- **Condición de la firma:**
  - Si el ajuste a J4 pide un δ del orden de 10⁻³ o menor, la pieza **es** la inactivación lenta de Para tal como se mide: «⚪ de origen 🟢».
  - Si pide un δ mucho mayor (por ejemplo, ≥ 10⁻²), **ya no es la inactivación lenta medida**. Entonces hay que nombrarla de otra forma y marcarla ⚪ sin origen: un estado de inactivación intermedio no medido en Para, u otro freno (potasio, bomba). El informe tiene que decir cuál de los dos casos sale.

---

## Adenda M3B-18 (04/12): sensibilidad ×/÷ 2 en las constantes de tiempo del potasio
En la motoneurona de vuelo MN5 (in situ), el tiempo hasta el pico de la corriente de potasio se **dobla** al bajar de 25 a 21 °C (1,05 → 2,2 ms) y casi se dobla otra vez de 21 a 17 °C (3,7 ms) (Ryglewski y Duch 2009, Resultados y Fig. 1). 🟢 Eso es un Q10 de ≈ 5–6, y la temperatura de los registros solo se conoce de forma aproximada (≈ 22 °C, ±2–3 °C).
**Condición nueva (M3B-18):** en la caricatura del disparo, la parte que representa la repolarización por potasio (tpico y tref) lleva sensibilidad **×/÷ 2**. En la práctica, el tiempo del pico de 0,5 a 2 ms ya pedido cubre ×/÷ 2 alrededor de 1 ms; hay que extender tref de forma igual (de 1 a 4 ms alrededor de 2 ms). Para las τ del sodio (τh, τs) sigue valiendo ×/÷ 1,4.
