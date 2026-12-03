## 12. Adenda 7: ronda 3b sobre el motor 3 (23/11, escrita ANTES de correrla y DESPUÉS de ver el final: declarado)

**Motivo** (PLAN §14.31; orden de Alberto §14.10: «si no funciona, otro motor»). El final lo gana por puntos la fase 1, que es mala (primer disparo a 2 ms, 39 disparos). B1-m3 acierta lo lento y el reposo, pero no dispara en la 3C: en Seki su umbral es −21 mV frente a −36, y su g_Na está en el borde de la malla. Esta ronda solo busca **excitabilidad en la zona de disparo**, con números que ya existían; no añade piezas.

**Qué se prueba:**
- (1) la sensibilidad ya declarada «Para solo en el tronco» (adenda 4, variante `m3_solo_tronco`);
- (2) más g_Na.

**Combinaciones:** las dos de la etapa 0 (Ping 3,5/3580, la de B1-m3, y Ping 5/1500, la de B2-m3), las dos con TEH1.
- No se abren las otras 14 combinaciones TEH1. Motivo: la etapa 0 ya las descartó por Seki, y volver a abrirlas sería otra búsqueda.
- Aviso: la combinación Ping 5/1500 tuvo el pasivo imposible en el final; si vuelve a pasar, queda fuera igual que entonces.

### 12.1 Malla de Seki (mecánica, la misma LL de la etapa 0: umbral −36,0 ± 7,9, anchura 2,12 ± 0,40, suelo −4,1 por término; sin disparo en Seki, el punto queda fuera)

| Variante | g_Na (nS/pF) | g_Kdr | Corridas |
|---|---|---|---|
| Para repartida (la de hoy) | {62, 66, 70, 76, 82, 90, 100, 110, 120} (por encima del 58 ya corrido) | {0,1; 3; 10; 30} | 2 combinaciones × 4 g_Kdr = 8 |
| Para solo en el tronco | {30, 34, 38, 42, 46, 50, 54, 58, 62, 66, 70, 76, 82, 90, 100, 110, 120} (la zona cambia, así que la malla entera) | {0,1; 3; 10; 30} | 8 |

- **Cómo:** `turno.sh motor3/banco3.js SCRIPT=banco/f2/malla.js … SS=TEH1 GNA=… GK=<uno>`. Una corrida por g_Kdr, con un nombre de salida propio (MODNOM, como hizo el banco con `mm3amp_k*`). Con la variante: `M3_VARIANTES=m3_solo_tronco`.
- Se mantiene el corte de `malla.js` tras 2 imposibles seguidos.
- **2 tandas de 8.**
- **Elección:** el mejor punto de cada par (combinación, variante), con como mucho 4 candidatos. Pasan al final los **2 de mejor LL de Seki**.
- **Sin ampliaciones:** esta ya es la ampliación (la segunda del g_Na del motor 3, hecha tras ver el final y declarada así).

### 12.2 Final de la 3C de los 2 mejores (la misma puntuación del final: v3 + adendas 3, 4, 4b, 5b, 5c y 6; los mismos datos, pesos, suelo, ruido de conductancia y exclusiones: D17 y pasivo imposible)

| Parte | Cuenta | Corridas |
|---|---|---|
| Mezcla | 2 modelos × 40/50/60 pA × D6 {1,71; 1,87} | 12 |
| Repetición única | 2 × 50 pA × 2 lecturas de D6, semillas 31–60 | 4 |
| **Total del final** | | **16 (2 tandas de 8)** |

- **Se comparan** con los ya puntuados en el final (la fase 1 y B1-m3 M0), con la misma tabla y sin volver a correrlos.
- **Ganador:** la mejor puntuación con la adenda 6, con el desempate de la v3 (a menos de 2: menos gdl, y luego menos ⚪). Se dice también quién ganaba sin la adenda 6.

### 12.3 Grados de libertad

- Base del motor 3 como en el §9.2, con ln 30 en lugar de ln 29: g_Na y g_Kdr ya están contados.
- **«Solo tronco» = + ln 2** (0,69) a TODOS los modelos del motor 3 de esta ronda, de las dos variantes, porque la elección se hace mirando la puntuación.
- No añado penalización por la búsqueda, pero el número de puntos evaluados entra en la cuenta informativa del tamaño de la búsqueda (adenda 3, §8.1).

### 12.4 Coste

- **16 + 16 = 32 corridas** del motor 3, en 4 tandas de ≤ 8 (memoria).
- Si con ellas se pasa el tope de 252 de la fase, lo digo aquí y lo decide el director: el banco lleva la cuenta exacta de lo gastado.

### 12.5 Avisos escritos antes

- Puede que ni con g_Na 120 ni con «solo tronco» el umbral de Seki baje a −36. Si es así, se dice: el motor 3 no tiene bastante excitabilidad con Para uniforme en la zona, y lo que queda es el diagnóstico del ingeniero (`aafd5e1a80e868366`).
- **Si ese diagnóstico propone algo distinto** de (1) y (2), será otra adenda escrita antes; aquí no entra.
- Si sube la excitabilidad, puede volver el «todo o nada» del motor 2 (disparo a < 30 ms): **D7 lo castigará**, y no se corrige en esta ronda.
