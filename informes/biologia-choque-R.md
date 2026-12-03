# El choque de R: 46 MΩ (Salman) frente a ≈ 430–605 MΩ (deducida de la 3C)

*Biólogo, 26/11/2026, tanda 2 (PLAN-2 P2-14, P2-22). Sin simular. Marcas: 🟢 medido · 🟡 leído de figura · ⚪ cálculo mío o conocimiento general de fisiología (lo digo cuando lo es).*

**Siglas:** R = resistencia de entrada; τ = constante de tiempo; Rm = resistencia de la membrana por superficie; Ra = resistencia de acceso (pipeta + boca de la célula); LJP = potencial de unión; 3C = Fig. 3C de Barth-Maron 2023.

## 0. Lo esencial (8 líneas)

1. **Las dos cifras no son del mismo tipo.** La de Salman es una medida: ΔV / ΔI con corrientes del protocolo (−150…−20 pA, escalones de 500 ms) 🟢. La de la 3C NO: es 21,7 mV divididos por **50 pA supuestos** (la corriente de la Full no está rotulada), y luego «corregida» hacia arriba por una fuga supuesta.
2. **La forma de la subida, que no depende de la corriente, da la R sin saber la corriente.** Con el árbol real de la 7178, una R de 605 MΩ sube 3 veces más despacio que la 3C (`biologia-veto-pasivo.md` §1). La τ de Salman + la anatomía dan **R ≈ 50–200 MΩ**.
3. **Explicación más probable** ⚪: la Full de la 3C recibió **más de 50 pA (≈ 110–430 pA)** y tiene una R del orden de la de Salman, quizá algo más alta (≈ 100–250 MΩ). El choque es, sobre todo, una corriente mal supuesta.
4. **Queda una diferencia real entre laboratorios**, que no explica la corriente supuesta: la **Patchy**, con corrientes rotuladas en los dos (Barth-Maron 50–125 pA → 280–430 MΩ 🟡; Salman 23–165 MΩ 🟢), sale 3–5 veces más baja en Salman. Ahí pesan la colagenasa de Salman y el estado de las células (§2).
5. **Lo que NO lo explica:** la fuga del sello (iría en dirección contraria en la 3C y no cuadra con los reposos de Salman), el error de espacio (igual en los dos), el potencial de unión (no toca la R), el tiempo de medida (la 3C no deriva tras 100 ms).
6. **Un error de escala de la corriente de Salman (× 10)** lo explicaría todo de golpe, pero choca con la anatomía (pediría Cm ≈ 0,05–0,5 µF/cm²). Lo dejo abierto con su prueba (§2, E3).
7. **Prueba decisiva y barata** (sin red): la subida de la 3C y las t63/t90 de Salman contra el árbol real a varias R (§3). Las dos tienen que pedir la misma Rm si son la misma célula.
8. **Para la misión:** se sostiene P2-14/P2-6: R de Salman para construir. La 3C se usa en ΔV relativa; en V5 la corriente de 40/50/60 pA es casi seguro demasiado baja para cualquier R anatómica (lo aviso, no lo cambio: la misión es fija).

## 1. Cómo se obtiene cada R

| | Salman 2026 | Barth-Maron 2023, 3C |
|---|---|---|
| Preparación | in vivo, antenas secas, vaina limpiada con **colagenasa al 2 %** 🟢 | in vivo, antenas secas, vaina quitada con pinzas (práctica del laboratorio de Wilson) 🟢 |
| Pipeta / amplificador / solución | 7–9 MΩ / Axopatch 200B / aspartato potásico 🟢 | 6–10 MΩ / Axopatch 200B / aspartato potásico 🟢 |
| Línea genética | VT043679 🟢 | R78F09 🟢 |
| Corriente | rotulada, −100…+350 pA sobre −60 pA de mantenimiento (llegada sin comprobar, P2-21) 🟢 | **sin rotular** (las Patchy del panel: 50–125 pA) 🟢 |
| R | ΔV estacionario / ΔI con escalones NEGATIVOS, 7 células: 34–116 MΩ (mediana 46) 🟢 | 21,7 mV / 50 pA supuestos = 434 MΩ; con fuga supuesta, 605–630 ⚪ |
| τ | 2 tiempos: 2,7–8,7 ms y 20–74 ms 🟢 | 73 % del salto en ≤ 30 ms, 91 % a 100 ms 🟡 |
| Reposo | −54 mV sin corregir sin comando (≈ −67 corregido) 🟢 | −45,3 corregido antes del escalón (−33 sin corregir) 🟡; la misma célula tipo en 3B/S2A: −60/−62 🟡 |
| n | 7 (16 en total) | 1 célula, 1 barrido |

## 2. Explicaciones posibles, cada una con lo que predice y si se puede probar con lo que tenemos

| # | Explicación | Mecanismo (fisiología) | Predice | ¿Se prueba ya? | Mi peso ⚪ |
|---|---|---|---|---|---|
| **E1** | **La corriente de la 3C no fue 50 pA** | R real ≈ 100–250 MΩ; 21,7 mV ⇒ ≈ 90–220 pA | La subida de la 3C encaja con el árbol real a R ≈ 80–250 MΩ y no a 605 | **Sí**: cálculo estático (§3). Ya hay un punto: a 605 MΩ falla ×2–3 | **Alto** |
| E2 | **Estado de la célula / preparación de Salman** (colagenasa, células «cansadas», conductancia extra) | Una conductancia grande que invierte cerca del reposo (K⁺ o Cl⁻; p. ej., daño de membrana selectivo o inhibición tónica GABA alta) baja la R sin despolarizar | R baja también en Patchy e il3LN6 (se cumple 🟢); sin correlación R–reposo (se cumple 🟢, `salman_metodos.md` §2.3); registros «raros» (13–28 MΩ en 5 de las 2024) (se cumple 🟢) | Parcial: con los .abf, ver si la R baja a lo largo del registro de cada célula (deterioro). Ya visto: la R varía ×2,5 dentro de N8 🟢 | **Medio**: explica la Patchy; no basta para el ×10 de la Full |
| E3 | **Error de escala de la corriente en Salman** (el comando entrega ≈ 10 veces menos de lo rotulado) | Conocimiento general ⚪, sin comprobar en el manual: en el Axopatch 200B la sensibilidad del comando de corriente depende de un ajuste del amplificador (β); un desajuste con el programa daría un factor fijo | Todas las R de Salman (Full, Patchy, il3LN6) bajas por el mismo factor (se cumple); el salto instantáneo I·Ra al empezar el escalón, 10 veces más pequeño de lo esperado (Ra 15–30 MΩ ⇒ 15–30 MΩ «instantáneos»; medido −2,6…+1,2 🟢, pero tomado en la PRIMERA muestra, que puede ser anterior al salto) | **Sí, barata:** remedir el salto a 0,2–0,6 ms del inicio en los .abf (investigador). **En contra:** la τ no depende de la escala; τ lenta 20–74 ms + árbol real ⇒ R ≤ 200 MΩ; R 460 pediría Cm 0,05–0,5 µF/cm² (lo normal es ≈ 0,8–1; Gunay 0,77 🟢) | **Bajo–medio** |
| E4 | Fuga del sello o daño en la 3C | Fuga hacia 0 mV | BAJA la R aparente de la 3C, no la sube | Ya decidido | **Descartada como causa del choque** |
| E5 | Fuga del sello en Salman | Fuga hacia 0 mV | Reposos de ≈ −7 mV si explicara 600 → 70 MΩ | Ya hecho (`salman_metodos.md` §2.3): reposos −45…−61 | **Descartada** |
| E6 | Error de espacio (árbol grande medido en el soma) | El soma «ve» poco del árbol en lo rápido | Igual en los dos laboratorios (mismo tipo de pipeta en el soma) | — | **No explica la diferencia**; sí explica los dos tiempos de carga |
| E7 | Potencial de unión | Desplaza voltajes absolutos | No toca ΔV ni R | — | **No explica** (sí afecta al umbral: el −9 mV de Salman es ≈ −22 corregido) |
| E8 | Tiempo de medida (500 ms frente a segundos) | Una corriente lenta de entrada (NaP, calcio) subiría la R aparente en escalones largos | La 3C seguiría subiendo tras 100 ms | Ya: la meseta de la 3C no deriva (−0,05 ± 0,15 mV/s 🟡) | **Descartada** |
| E9 | Rango de voltaje (Salman mide con corriente negativa; la 3C a −24 mV) | Rectificación | Curva I–V doblada | Salman: I–V recta de −100 a +350 pA 🟢; Patchy de BM se dobla hacia ARRIBA 🟡 (una corriente de entrada amplifica al despolarizar) | **Contribución pequeña posible** en BM; no da ×10 |
| E10 | Otra célula (líneas distintas) | VT043679 y R78F09 podrían marcar subconjuntos | Morfología distinta | No hay rellenos en Salman | Abierta, sin prueba posible |

## 3. Lo que pido para decidir (por orden de coste)

1. **Cálculo estático, sin red** (ingeniero o técnico, 2–5 cuentas): árbol de la 7178, Rm uniforme, escalón en el soma. ¿Qué R reproduce la subida de la 3C (0,73 / 0,83 / 0,91 a 30 / 50 / 100 ms, con la pluma de 57 ms) y qué R las t63/t90 de Salman (5,6 / 28 ms de mediana)? **Predicción:** 3C → 80–250 MΩ; Salman → 30–120 MΩ. Si la 3C pide > 400 MΩ, E1 cae y retiro el veto (`biologia-veto-pasivo.md` §6).
2. **Salto instantáneo en Salman** (investigador, solo leer los .abf): voltaje a 0,2–0,6 ms del inicio del escalón frente a la base, en los escalones negativos. Con Ra sin compensar de 15–30 MΩ ⚪ se esperan 1,5–3 mV con −100 pA; si sale ≈ 0,2 mV, E3 gana peso (o compensaron el puente).
3. **Deterioro dentro de cada célula de Salman** (investigador): R frente al número de archivo/tiempo desde que se abre la célula. Si baja con el tiempo, E2.

## 4. Qué cambia en las vías

- **V6:** se sigue con la R de Salman (🟢, calibración, P2-6). La τ, con dos tiempos (`biologia-veto-pasivo.md` §4).
- **V5 (40/50/60 pA):** con cualquier R ≤ 250 MΩ esas corrientes dan ≤ 15 mV y la 3C no se puede reproducir (pide 21,7). No cambio la misión: lo aviso para que el banco dé, además, como INFORMACIÓN, el resultado con la corriente que da ΔV = 21,7 mV en cada modelo.
- **V2 (cuello):** la R del cuello se calibra con la subida rápida de la 3C; sirve también para la prueba 1 de §3.
- **Red:** con R 46 MΩ la entrada de la red solo sube a la Full +11,5 mV en el pico (`tanda1-red.md`); con el umbral real (≈ −35…−21 mV corregido) no puede disparar. Ver `biologia-v7.md` §2.

## Fuentes
`lecturas/salman-7full.md`; `lecturas/salman-continuos.md`; `figuras/bm3C.md`; `~/proyectos/mosca-lecturas/full_membrana/salman_metodos.md` (§2.1 tabla de métodos, §2.3 aritmética del sello, §3.5 Patchy de Barth-Maron, §4 tabla de R); `informes/ingenieria-motor3.md` §2; `~/proyectos/mosca-lecturas/texto/Barth-Maron_2023.txt:459`.
