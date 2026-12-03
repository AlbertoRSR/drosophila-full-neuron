# Revisión final de la entrega de la misión 3 (revisor, 2026-12-03 22:53)

*Sobre `entrega/full-v3/`, M3-16 y M3-17, `informes/ESTADO-3.md` (criterio de fin). Final: `f2r_0_g45` (g45 sin KCNQ); alternativa: `f2k_g45_k16`.*

*Siglas: A = la red; B-fiel = la Fig. 3C desde −45,3 mV; B-ΔV = la 3C desde −65; C = Salman; D = distancia a la 3C; F–I = disparos frente a corriente; ⚪ = supuesto o calibrado.*

## Veredicto: **OK REVISOR entrega**, con 3 frases que hay que añadir a `RESULTADO.md` antes de mandárselo a Alberto (no cambian nada de lo decidido)

## 1. Lo ejecutado y recalculado
- **`regenerar.sh`** (`nice -n 10 timeout 2400 entrega/full-v3/regenerar.sh`, 13 s): **IDÉNTICA** (commit 5b1c37e, **110 huellas** comprobadas). Los dos C rehechos son iguales a los guardados.
- **Bloque A** (mío, Hanning, semillas 101–120): en el final, las 4 Full responden en 20 de 20, con picos medianos de 73–75 Hz y 6–9 disparos cada una; reposo 0. Coincide con «74 / 75 / 76 / 72 Hz».
- **Bloque B** (mío): en el final, 12–17 disparos de mediana por tanda (la tabla dice 13–15 por condición), R1 0 de 20, R6 11–17 mV. La diferencia de `elegir.js` está reproducida: +26,689 [22,881 a 28,367] (`m3-revision-eleccion.md`).
- **Bloque C** (mío, desde `salman_v6_*_h-60_comprobar_…`):
  - contando los disparos del simulador en ΔI de 0 a 350 pA salen **56,0 (final) y 49,0 (alternativa)**; la tabla da **77,0 y 41,6**, con el detector de `puntuacion_salman.py`, que es el mismo con el que se mide a las reales;
  - **el veredicto no cambia:** los dos FALLAN (real 4,5 ± 4,5), con |z| de ≈ 8 a 16;
  - **pero el orden entre los dos depende del contador:** con el del simulador, la alternativa da menos (49 frente a 56), igual que en la tabla; la diferencia baja de 35 a 7 disparos. La frase de RESULTADO «en C iba por delante la alternativa» se sostiene con los dos contadores;
  - conviene una nota en `tabla.md`: el detector y el simulador no cuentan igual los disparos pequeños del soma.
- **Bloque D:** viene de los mismos archivos de B, con `puntuar()` (la regla, sin cambios). Lo da `regenerar.sh` y sale igual.
- **Una sola máquina:** las 72 corridas `_comprobar_` de A y B y las de C son del **PC (win32)**. El ruido de B-fiel es `ttx45`.

## 2. Criterio de fin (MISION §6), casilla a casilla
| Casilla | Estado |
|---|---|
| `elegir.js` con 20 semillas nuevas emparejadas | ✓ `eleccion_20261203-220617_fase3.json` (`vale_para_fase3`), reproducido |
| Pruebas de 3.3 sobre el final, sin perdidos ni «en curso» | ✓ A, A3, A3-n, A4, B-fiel (las 4 condiciones con 20 semillas; 6 s y 50 pA, informativos), B-ΔV, C y D. `presupuesto.js`: Fase 3 240 de 240, 0 perdidos, 0 sin acabar. `remoto/cola` y `en_curso` vacías. El 6 s con sello no está: es una reducción decidida por presupuesto (M3-12) y está escrita |
| `regenerar.sh` rehace `tabla.md` idéntica | ✓ **ejecutado por el revisor** |
| El revisor recalcula un número de cada tabla | ✓ A, B, C y D (§1) |
| El biólogo firma `parametros.json` | ✓ con reservas (M3-17) |
| El matemático firma cada comparación | ✓ commit 9c5e05b |
| Figuras de §2.3.5 | ✓ 4 SVG (3C B-fiel y B-ΔV; S6E del final y de la alternativa) |
| `para-mision-4.md` y `portar-al-motor-real.md` | ✓; `portar` avisa de lo que no se reproduce entre máquinas (l. 75) |
| `pruebas/` | ✓ igualdad con la copia y carpeta suelta: IGUAL; red s101: IGUAL; **B-fiel s101 en el PC: IGUAL** (0b1bdb); entre máquinas no, y está declarado |
| `git status` limpio | ✓ salvo `.sync/eventos.log`, que cambia siempre, y mi ficha, que va en este commit |

## 3. `RESULTADO.md`
- **Bien:**
  - empieza por «Te recomendamos…»;
  - dice **«el que menos falla»** y **«ráfaga casi fija, no graduada»**;
  - **fallos de fondo** escritos como tales (borde del disparo a −45,3; disparo bajo en el soma; choque de R entre la 3C y Salman);
  - **reservas del biólogo** («más calibración que biología», M3-17);
  - lo que sale por construcción;
  - desglose de A2 célula a célula;
  - lo que no ha salido, con remisión a sus condiciones;
  - los bloques que no van en la misma dirección (C a favor de la alternativa).
- **Añadir (3 frases):**
  1. **50 pA**, la corriente más probable de la 3C (≈ 55 %), es donde el final **menos falla**: 17–22 disparos y altura 22,6 mV (R6 sin decidir, z −2,9; `tabla.md` l. 73). Es informativo, porque no decide (M3-12), pero Alberto debe saberlo.
  2. **A3-n del final sale a medias**: dispara en la meseta, en parte en grupos, y en 1 de 3 semillas agota el sodio (F4).
  3. La recomendación de llevarla a la red real lleva su condición: **el × 1,9 de lentitud y las pruebas P0–P3 de `portar-al-motor-real.md`**. Lo aprueba Alberto (MISION §2.3.8). Ya está casi dicho; basta con nombrar P0–P3.
