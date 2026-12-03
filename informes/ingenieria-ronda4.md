# Ronda 4: cómo hacer que el motor 3 dispare desde la meseta sin romper el pasivo ni el reposo (ingeniero)

*23/11/2026. Encargo del director (PLAN §14.39). Sin simular: estados estacionarios del árbol de B1-m3.*

**Cuenta:** `ingenieria/ronda4_perfil.js` → `ronda4_perfil.log`. La base es `informes/ingenieria-motor3-excitabilidad.md`.

**Marcas:** 🟢 medido · 🟡 de figura · ⚪ supuesto · 🔧 cuenta mía.

## 0. El problema en una línea

El sodio que hace falta disponible en la meseta (−24 mV) produce, a −45,3 mV (antes del escalón), una corriente de ventana que hace imposible el pasivo de la 3C con 40 pA. En la zona actual (tronco y primarias, pegada al soma) los dos voltajes son los del soma, y no hay manera de tener una cosa sin la otra (rondas 3b y 3c).

## 1. El dato nuevo: el árbol «comprime» el voltaje lejos del soma 🔧

La corriente del electrodo entra por el soma y se reparte por el árbol, así que lejos del soma el voltaje sube menos. Cifras con B1-m3, en estado estacionario y con el soma fijado:

| Sitio | Soma en −45,3: V local | Soma en −24: V local | Disponible h·s en la meseta, Ping×TEH1 · O'Dowd×Wang | Ventana g∞·h·s antes del escalón, O'Dowd×Wang |
|---|---|---|---|---|
| soma / tronco | −45,3 / −45,4 | −24,0 / −25,0 | 1e-5 · 0,16–0,23 % | 1,1e-3 |
| primaria 145 µm | −46,9 | −30,7 | 1e-4 · 1,4 % | 8,7e-4 |
| núcleo ≈ 200 µm | −48,3 | −33,5 | 4e-4 · 3,1 % | 6,8e-4 |
| núcleo ≈ 250–280 µm | −49,8 | **−36,5** | 1e-3 · **6,6–7,2 %** | **4,9e-4** |

**Lectura:**
- **Lejos del soma (≈ 250 µm por el cable), la meseta local es de −36,5 mV**, no −24, y el «antes» es −50, no −45,3.
- **Con las curvas de O'Dowd×Wang**, que ya están en el margen de la mezcla, eso da 45 veces más sodio disponible en la meseta que en el soma, y a la vez la MITAD de corriente de ventana antes del escalón. **Esto separa las dos cosas que en la zona actual van juntas.**
- **Con Ping×TEH1** el sodio disponible sigue siendo de 1e-3 incluso lejos: esa pareja de curvas no sirve en ningún sitio.

**Cuánto sodio haría falta** (orden de magnitud ⚪):
- **Zona lejana:** la pendiente rápida del sodio en la meseta local es ≈ g·h·s·dg∞/dV·(E_Na − V) ≈ g × 0,07 × 0,011/mV × 81 mV ≈ 0,06·g. Para vencer una carga local de 1–2 nS bastan ≈ 30 nS en total: unos 10 nS/pF en los 2,7 pF del núcleo de más allá de 200 µm.
  - Su ventana antes del escalón: 30 nS × 4,9e-4 × 95 mV ≈ **1,4 pA**. El pasivo de la 3C no lo nota.
- **Zona actual (tronco):** con O'Dowd×Wang harían falta ≈ 25 veces más (≈ 700 nS), con ≈ 70 pA de ventana antes del escalón. Eso es lo que hizo imposible la ronda 3c.

## 2. Las cuatro ideas

| Idea | Qué gana | Qué cuesta | Veredicto |
|---|---|---|---|
| **A. Zona de disparo lejos, en las neuritas principales a ≥ 200 µm** (los compartimentos de «núcleo» del árbol, clase siz), con h O'Dowd × s Wang | separa la disponibilidad en la meseta (×45) de la ventana antes del escalón (×0,5); el primer disparo se retrasa solo (la zona carga despacio, ≈ 100–200 ms, D7); la zona está donde llegan las sinapsis (mediana 204 µm), bien para D11/D12 y el olor | (1) el disparo llega muy pequeño al soma si viaja pasivo (×0,002–0,02 desde 250 µm): en la meseta el tronco está a −24 y no conduce (sodio inactivado), así que en la 3C el soma vería disparos PEQUEÑOS. En Seki (desde −64) el sodio está disponible en todo el camino y el disparo sí se propaga, grande. Esto encaja cualitativamente con la 3C real (disparos pequeños en la meseta) frente a Seki (46–62 mV en LN parecidas) ⚪, pero hay que medirlo con D14. (2) Una decisión estructural nueva: dónde empieza la zona. Dato solo cualitativo (Schenk y Gaudry: «mostly in the primary neurites»): se fija antes, ≥ 200 µm, y 150 / 250 como sensibilidad; ln k si se elige mirando | **FAVORITA** |
| **B. Sodio con menos inactivación solo en la zona** (otra h∞/s∞ o P solo allí) | arreglo directo de la meseta | no hay medida de una isoforma de Para propia de la SIZ en mosca ⚪ (las variantes de corte cambian la persistente, Lin 2009, pero sin curva para la zona de una LN); sería un número libre sin dato, casi un parche; y P > 0 ya rompe el pasivo (4 de 6) | no, salvo dato |
| **C. Separar más la zona del soma** (más R en serie) | la zona tendría voltaje propio en lo rápido | en continua no baja la meseta local: la corriente entra por el soma y una zona entre el soma y el árbol sigue al soma. Solo baja si la zona está DETRÁS de la carga del árbol, que es la idea A. Además la anchura de Seki pide ≥ 13 nS de acoplamiento si la zona es la que pinta el disparo del soma | no; es A mal planteada |
| **D. Cambiar el supuesto que hace imposible el pasivo a 40 pA** (sello, escalón, E_n) | si 40 pA no es el escalón, quizá cabe más sodio | E_n no entra en el pasivo (es ruido). El escalón (40/50/60 ⚪) y la inversión del sello (parche P3: −20/+10, lista congelada) son márgenes ya declarados: tocarlos ahora es mover la portería después de ver el resultado. Y la causa no es el sello: es la ventana del sodio antes del escalón | no como palanca principal; P3 sigue en la lista de parches |

## 3. Propuesta concreta para la ronda 4 (escrita antes de correr)

1. **Estructura:** variante nueva del motor 3, «zona distal»: clase siz (Para, Shab, Shaker = 1,11 × Para, A) en los compartimentos de «núcleo» con distancia por el cable ≥ 200 µm, y el tronco y las primarias pasan a ramas.
   - **Implementación:** un valor nuevo de `motor3.zona` en `full3.js` (`'distal'`, con `zona_desde_um`), sin tocar nada más.
   - El árbol actual tiene 10 compartimentos de núcleo de ≥ 200 µm (2,7 pF; hasta 276 µm). Para tener más zona y detalle, el reductor puede extender el detalle (DMAX 300).
   - **Sensibilidad fijada ahora:** desde 150 y desde 250 µm.
2. **Curvas:** h O'Dowd × s Wang, k_a 3,5, τ 3 580, P 0. Ping×TEH1 como comprobación de que no sirve.
3. **Calibración:** g_Na y g_Kdr con Seki (malla mecánica del matemático), con el filtro de reposo de la adenda 7b y el pasivo de la 3C posible a 40, 50 y 60 pA.
4. **Predicciones escritas ANTES, para no engañarnos:**
   - (i) el pasivo de la 3C será posible porque la ventana antes del escalón es pequeña;
   - (ii) habrá disparos en la meseta de la 3C;
   - (iii) en la 3C esos disparos serán PEQUEÑOS en el soma (pocos mV) y en Seki grandes;
   - (iv) el primer disparo de la 3C tardará más de 50 ms.

   Si (iii) choca con la D14 real (25–30 mV, lectura sin aprobar), se dice y se mira si hace falta sodio a lo largo de las primarias para conducir: sería una segunda variante, escrita antes.
5. **Coste de cálculo:** el mismo motor 3 (≈ 21–34 µs por subpaso, 133–158 MB, tandas de 8 como mucho). Hay menos compartimentos con canales (≈ 10–20 frente a 60), así que algo más barato.

**Grados de libertad:**
- la elección «distal» es estructural, como fue «repartida»;
- la distancia (150 / 200 / 250 µm) se fija antes y se informa como sensibilidad: si se eligiera mirando, ln 3;
- las curvas O'Dowd×Wang están en la mezcla.
