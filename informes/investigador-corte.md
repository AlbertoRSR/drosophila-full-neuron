# El corte «≥ 5 sinapsis por pareja» y la entrada de las 4 lLN2F_b (P2-74, H1 de `informes/biologia-meseta.md`)

*Investigador, 27/11/2026. Cálculo sin simular; todo 🟢 recuento del conectoma, salvo lo marcado ⚪.*

**Código y datos:**
- `figuras/corte_ln2fb_copia.py` → `banco/corte_ln2fb_copia.json`: el conectoma que usa la copia, `~/jarvis-hud/fly/conectoma.bin.gz`, leído en flujo.
- `figuras/corte_ln2fb.py` → `banco/corte_ln2fb.json`: la tabla «princeton» de FlyWire v783 sin umbral, de Codex.

**Siglas:**
- pareja = un emisor y un receptor;
- ORN = receptor olfativo; PN = neurona de proyección; LN = interneurona local (exc/inh según el signo del proyecto);
- «otras» = higro- y termosensoriales, ALIN, ALON y otras;
- Princeton y Buhmann = dos tablas de sinapsis distintas del MISMO FlyWire v783.

## 0. Respuesta corta

1. **Los pares de 1–4 sinapsis hacia la 7178 son sobre todo de ORN, no de LN.**
   - De los 927 pares de 1–4 sinapsis, 711 son de ORN (77 %), 117 de PN (13 %), 66 de LN (7 %) y 33 de otras.
   - La tumba de H1 en el conectoma («que sean mayoritariamente de LN») **no se cumple: H1 sigue en pie.**
2. **El corte es selectivo en la Full:** quita el **26 % de las sinapsis ORN→7178 y el 21 % de las PN→7178**, pero solo el 2–3 % de las de LN. En las otras tres lLN2F_b, lo mismo: ORN 27–34 %, PN 21–22 %.
3. **PERO el corte NO quita «la mitad».** El 54 % / 49 % de H1 junta dos cosas distintas:
   - (a) el corte, que quita ≈ 26 % (ORN) y 21 % (PN) dentro de la tabla que usa la copia;
   - (b) **la tabla de sinapsis.**
     - La copia usa la tabla «Buhmann», vía `2025_Connectivity_783.parquet` (Shiu y otros), y coincide exactamente: ORN→7178 da 1 401 + 3 923 y PN da 235 + 897.
     - Los 8 531 / 1 740 de `lecturas/h10-red-espontanea.md` son de la tabla «Princeton», que detecta **1,6 veces más sinapsis** en estas parejas: 8 540 ORN y 1 775 PN hacia la 7178.
   - Sin el corte, en la MISMA tabla de la copia, la entrada directa de la 7178 crece **× 1,36 (ORN) y × 1,26 (PN)**, no × 2,2 y × 2,0.
   - Con la tabla Princeton completa, sí sale × 2,2 (ORN) y × 2,0 (PN), pero también crecen las LN (× 1,3).
4. **Las LN típicas pierden MÁS entrada de ORN con el corte que las Full.**
   - En la copia: mediana del 91 % de sus sinapsis de ORN (suma del 56 %), porque la mayoría recibe a los ORN solo por pares débiles.
   - Las Full pierden el 26 %.
   - Abrir el corte solo hacia las 4 lLN2F_b (opción del técnico) es asimétrico: dejaría a las demás LN con el corte que más las castiga. Hay que decirlo al dar el resultado ⚪.

## 1. La 7178 y las otras tres lLN2F_b, en el conectoma de la copia (tabla Buhmann)

Columnas: **pares 1–4 / pares ≥ 5**; **sinapsis en pares de 1–4 / en pares de ≥ 5**; **% que quita el corte**.

| Emisor | 7178 | 58146 | 110077 | 115447 |
|---|---|---|---|---|
| ORN | 711 / 433 · 1 401 / 3 923 · **26,3 %** | 768 / 471 · 1 609 / 4 333 · 27,1 % | 744 / 462 · 1 529 / 4 195 · 26,7 % | 802 / 386 · 1 703 / 3 353 · 33,7 % |
| PN | 117 / 59 · 235 / 897 · **20,8 %** | 105 / 57 · 218 / 756 · 22,4 % | 108 / 59 · 230 / 879 · 20,7 % | 113 / 63 · 225 / 824 · 21,4 % |
| LN exc | 17 / 43 · 46 / 2 072 · 2,2 % | 10 / 43 · 21 / 2 165 · 1,0 % | 15 / 40 · 31 / 2 157 · 1,4 % | 18 / 40 · 42 / 1 833 · 2,2 % |
| LN inh | 49 / 69 · 97 / 2 944 · 3,2 % | 68 / 55 · 126 / 2 643 · 4,5 % | 66 / 65 · 127 / 2 667 · 4,5 % | 58 / 68 · 121 / 2 944 · 3,9 % |
| Otras | 33 / 36 · 62 / 1 389 · 4,3 % | 34 / 33 · 65 / 1 376 · 4,5 % | 55 / 45 · 118 / 1 572 · 7,0 % | 31 / 37 · 54 / 1 344 · 3,9 % |
| **Total** | **927 / 640 · 1 841 / 11 225 · 14,1 %** | 985 / 659 · 2 039 / 11 273 · 15,3 % | 988 / 671 · 2 035 / 11 470 · 15,1 % | 1 022 / 594 · 2 145 / 10 298 · 17,2 % |

**Reparto de la entrada de la 7178** (porcentaje de sinapsis):
- Con el corte (lo de hoy): ORN 34,9 · PN 8,0 · LN exc 18,5 · LN inh 26,2 · otras 12,4.
- Sin el corte: ORN 40,7 · PN 8,7 · LN exc 16,2 · LN inh 23,3 · otras 11,1.

El corte baja el peso de ORN + PN del 49 % al 43 % de la entrada.

## 2. La misma 7178 en la tabla Princeton (la de `h10-red-espontanea.md`)

| Emisor | Pares 1–4 / ≥ 5 | Sinapsis 1–4 / ≥ 5 | Total | % que quita el corte | Total Princeton ÷ total de la copia |
|---|---|---|---|---|---|
| ORN | 796 / 639 | 1 681 / 6 859 | 8 540 | 19,7 % | **1,60** |
| PN | 115 / 89 | 247 / 1 528 | 1 775 | 13,9 % | **1,57** |
| LN exc | 13 / 50 | 34 / 2 663 | 2 697 | 1,3 % | 1,28 |
| LN inh | 51 / 78 | 101 / 3 815 | 3 916 | 2,6 % | 1,30 |
| Otras | 37 / 46 | 81 / 2 219 | 2 300 | 3,5 % | 1,58 |
| **Total** | 1 012 / 902 | 2 144 / 17 084 | 19 228 | 11,2 % | 1,47 |

- Las otras tres lLN2F_b, igual: el corte quita el 18–21 % de ORN y el 13–14 % de PN.
- ⚪ No sé cuál de las dos tablas es más fiel. La copia usa Buhmann, con el filtro estándar de FlyWire. Princeton detecta más sinapsis sobre todo en las parejas sensoriales (ORN y PN × 1,6, LN × 1,3). Es una decisión de red, no de la Full, y si se cambia afecta a TODO el lóbulo.

## 3. Comparación con las LN típicas (425 ALLN que no son lLN2F_b)

Columnas: % de cada entrada que quita el corte, mediana por célula (solo células con ≥ 20 sinapsis de esa clase) y, entre paréntesis, sobre la suma de todas.

| Emisor | Copia (Buhmann) | Princeton | 4 lLN2F_b (copia) | 4 lLN2F_a (Princeton) | 90 LN grandes, ≥ 5 000 sinapsis (Princeton) |
|---|---|---|---|---|---|
| ORN | **91 %** (56 %) | **85 %** (48 %) | 26–34 % | 44 % | 82 % (44 %) |
| PN | 30 % (12 %) | 35 % (9 %) | 21–22 % | 10 % | 4 % |
| LN exc | 18 % (7 %) | 27 % (6 %) | 1–2 % | 1 % | 1 % |
| LN inh | 26 % (14 %) | 30 % (12 %) | 3–5 % | 3 % | 8 % |
| Total | 36 % (21 %) | 33 % (19 %) | 14–17 % | 17 % | 15 % |

- **Las lLN2F_b son las LN a las que el corte quita MENOS entrada de ORN:** el 26 %, frente al 91 % de mediana. Reciben muchos ORN con pares fuertes: 433 pares de ≥ 5 hacia la 7178.
- **Lo que tienen de especial es que, dentro de la propia Full, el corte quita la entrada directa (ORN y PN) y casi nada de la de LN.** Eso cambia su reparto (§1) aunque la pérdida total sea pequeña (14 %).

## 4. Qué cambia para H1 y para la prueba del técnico (⚪)

- **La servilleta de H1 (meseta de +4 a +8–10 mV) suponía ORN × 2,2 y PN × 2,0.** Con la tabla de la copia sin el corte, el aumento es × 1,36 y × 1,26.
- Con el mismo razonamiento de la servilleta (parte directa ∝ sinapsis, mismo cansancio, inhibición igual), la meseta pasaría de ≈ +4 a **≈ +5,3 mV**, por debajo del +7 de la tumba.
- **Para llegar a los +8–10 mV hace falta además cambiar a la tabla Princeton**, que sube también las LN (× 1,3) y, por tanto, la inhibición.
- **Propuesta para la opción del técnico** (`informes/PLAN-2.md` P2-74, paso 3): dos niveles, para separar las dos causas.
  - (a) Buhmann sin el corte hacia las 4 lLN2F_b: + 1 401 ORN, + 235 PN, + 205 del resto hacia la 7178.
  - (b) Princeton sin el corte hacia las 4 lLN2F_b, con los recuentos de §2. Es un cambio de fuente.
  - Avisar de que, en cualquiera de las dos, las demás LN siguen con el corte que les quita el 56 % de su ORN.
- **La predicción del biólogo se puede comprobar así:** si (a) no sube la meseta por encima de +7 mV y (b) sí, el hueco era de tabla, no de corte.

## 5. Corrección (27/11, tras la respuesta del biólogo, `biologia-meseta.md` §7)

- **El nivel (b), con la tabla Princeton, NO vale como prueba de meseta tal como lo propuse.**
- El 0,99 pA por sinapsis se obtuvo dividiendo la corriente unitaria medida (Kazama y Wilson 2008) entre las sinapsis por pareja de la tabla de la copia, la Buhmann (`BIBLIOTECA-MOSCA.md` l. 38).
- Si se pasa a Princeton (× 1,6 sinapsis en ORN y PN), hay que bajar el peso por sinapsis × 1/1,6 para no contar dos veces la corriente medida. La corriente ORN→Full quedaría casi igual.
- Lo único que cambiaría es el reparto: ORN y PN × 1,6 frente a LN × 1,3. Es decir, ≈ × 1,2 a favor de la entrada directa, sin el corte ⚪.
- **Queda como prueba solo el nivel (a):** tabla Buhmann sin el corte hacia las 4 Full, con ≈ +5,3 mV de servilleta y +4,4 mV en la corrida del biólogo.
