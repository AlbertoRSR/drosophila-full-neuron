# Full v3 · Resultado de la misión 3 (03/12/2026)

**Te recomendamos** quedarte con la Full v3, **g45 sin KCNQ** (sin potasio de reposo KCNQ; carpeta `entrega/full-v3/`), como la mejor Full que tenemos. Dentro de la red se calla en reposo y **responden al olor las 4 células**, también la 115447, que con la v2 callaba en 18 de 20 repeticiones. Llevarla a la red real lo decides tú: te recomendamos hacerlo, porque en la red es mejor que la Full de hoy, que dispara sola a unos 42 disparos/s. Antes habría que pasar las pruebas P0–P4 de `portar-al-motor-real.md` (la P3 ya está hecha), y el motor iría unas 1,9 veces más lento. **No reproduce la Fig. 3C** (el único registro real de una Full con un escalón de corriente), y su respuesta al olor es una ráfaga casi fija, no graduada como la real.

*Siglas: semilla = repetición con otro azar; z = cuántos errores separan el modelo del dato (|z| ≤ 2 cumple, 2–3 sin decidir, > 3 falla); 3C fiel = la Fig. 3C con la célula llevada a −45,3 mV, como se registró; Salman = 7 Full reales de otro laboratorio; IC = intervalo de confianza del 95 %; ⚪ = supuesto o calibrado.*

## La tabla (20 semillas nuevas, 101–120, las mismas para los dos; detalle en `tabla.md`)
| | **Final: g45** | Alternativa: g45 + KCNQ | ¿Decide? |
|---|---|---|---|
| **A · red: callada en reposo** | CUMPLE (20/20) | CUMPLE | sí |
| **A · cada Full responde al olor** | CUMPLE, 4 de 4 en 20/20 | CUMPLE | sí |
| **A · pico medio (real 83,5 Hz)** | 74,3 Hz, CUMPLE (z −0,96) | 93,8 Hz, CUMPLE | sí |
| **A · la que recibe menos responde algo menos** | 0,96, CUMPLE por la regla, pero las 4 dan casi lo mismo | 1,32, sin decidir | sí |
| **A2 célula a célula** (pico de su media) | 7178: 74 · 58146: 75 · 110077: 76 · **115447: 72 Hz** | 95 · 84 · 85 · 116 Hz | — |
| A3 · respuesta mantenida | ✗ 0 Hz a 0,3 s (es sobre todo de la red) | ✗ | no |
| A3-n · aislada con la meseta real | a medias: dispara 1,8–3,5 Hz, en parte en grupos; en F4, en 1 de 3 semillas agotó el sodio | dispara 0–11 Hz | no |
| **B · 3C fiel** (100 y 125 pA, sello o corriente) | **FALLA**: dispara antes del escalón (R1, 0/20), 13–15 disparos (real 8), altura 12–16 mV (real 29), meseta −33 a −37 mV (real −23,6) | FALLA más: 43–47 disparos | **sí: gana el final por fallar menos**, +26,7 [22,9–28,4] |
| B · 3C a 50 pA (la corriente más probable, ≈ 55 %; informativa) | donde **menos falla**: 17–22 disparos, altura 22,6 mV (sin decidir, z −2,9) | 45–52 disparos | no |
| C · Salman | R ≈ 80 MΩ por construcción; tiempo lento: mediana 31 ms frente a 43 (una semilla rara de 511 ms infla la media; no lo contamos como acierto); dispara de más con 250–350 pA (77 frente a 4,5) | dispara de más, pero menos (42): **en C iba por delante la alternativa** | no se llegó a mirar (B decidió antes) |
| D · distancia a la 3C | 3,73 | 3,51 | empate |

**Cómo se eligió:** el programa `elegir.js`, con las reglas fijadas antes de ver las semillas, mira los bloques en orden y decide con el primero que separa a los dos de verdad. En la red empatan. **En la 3C fiel los dos fallan, y el final es el que menos falla.** No es uno que la reproduzca. **Los bloques no van en la misma dirección:** en Salman (C) iba por delante la alternativa (dispara menos de más), pero B decidió antes, como fija la regla. Revisado y recalculado por el revisor; comparaciones firmadas por el matemático.

## Lo que sale por construcción (no cuenta como acierto)
La resistencia y el tiempo lento de Salman (la membrana se calibró con ellos; el tiempo lento cumple con la mediana, 31 ms, z −1,6); el voltaje de partida de la 3C fiel (se impone).

## Qué cambió respecto a la Full v2 y por qué
1. **Membrana distinta por zonas** (más permeable cerca del soma): da la resistencia de Salman (≈ 80 MΩ, no 200).
2. **Sodio sin la pieza TEH1**, que quedó refutada: con la célula a −45,3 mV no daba ningún disparo. Ahora la inactivación lenta está a −44,5 mV y hay menos sodio (g_Na 45 en vez de 60).
3. Con esto las 4 Full responden en la red y la célula deja de ser un interruptor entre células.

## Fallos de fondo (escritos como tales, no como «otro fallo»)
- A −45,3 mV la célula está al borde del disparo, y con el ruido real dispara antes del escalón.
- El disparo llega bajo al soma y la meseta queda baja.
- La resistencia de la 3C (≥ 174 MΩ) y la de Salman (46 MΩ) no caben en una misma membrana: posiblemente son preparaciones distintas. Va a la misión 4.

## Supuestos ⚪ que quedan (detalle de cada número en `parametros.json`, firmado por el biólogo)
Las dos resistencias de membrana; la cantidad de sodio y la posición de su inactivación (elegidas mirando la red y la 3C); el potasio atado al sodio (2,5 veces); el ruido (calibrado con el sodio bloqueado). Más calibración que biología: el biólogo no lo veta, pero lo deja escrito.

## Lo que no ha salido (con todas sus condiciones en `informes/m3-f2-sodio.md`)
TEH1 desde −45,3 mV; mover la inactivación lenta entre −49,5 y −39,5 mV con g_Na de 30 a 120; cambiar la pieza que corta la ráfaga (demostrado que no puede); el potasio de reposo KCNQ entre 0 y 4,8.

## Lo que es de la red → `para-mision-4.md`
Respuesta mantenida al olor (falta excitación sostenida), LN de GABA sobreexcitadas, freno presináptico, olor realista y el choque de resistencias 3C/Salman.

*Archivos: `full.js`, `parametros.json`, `nucleo/` (funciona sola), `alternativas/`, `tabla.md` (la rehace `regenerar.sh`, idéntica), `resultados.sha256`, `figuras/`, `pruebas/`, `portar-al-motor-real.md`, `para-mision-4.md`.*
