# Cambios del motor 3 de la Full (`equipo/motor3/`)

Una línea por cambio (ingeniero, constructor por decisión del director, PLAN §14.12). Diseño: `informes/ingenieria-motor3.md`.

**Lo que NO se toca:**
- el motor real (`lab/motor/flybrain-real.js`);
- `motor2/full2.js` y su tabla: el motor 3 los REUTILIZA sin cambiarlos.

## Archivos

| Archivo | Qué es |
|---|---|
| `full3.js` | la neurona con su árbol. Misma interfaz que full2: `crearSola`, `crearPoblacion`, `rPasivaPara`, `variantePara`, `aplicarVariantes`, `cargarTabla`, `compilarModelo`, `Neurona` |
| `parametros-full3.json` | bloque `motor3` (árbol, Ri, zona, τ_fuga marcador) y sus variantes. Se AÑADE a `motor2/parametros-full2.json`: los canales, las densidades por pF y los módulos son los de motor2 |
| `arbol-7178.json` | árbol reducido de la 7178 (177 compartimentos), con las sinapsis de entrada por compartimento |
| `reducir.js` | el reductor que lo genera desde el esqueleto de FlyWire |
| `banco3.js` | ADAPTADOR: corre `banco/f2/*.js` con el motor 3 sin tocarlos. Uso: `turno.sh motor3/banco3.js SCRIPT=banco/f2/d7.js …` |
| `pruebas/` | `m3_0_pasivo.js`, `m3_1_igualdad.js`, `m3_3_paso.js`, `humo.js` |

**Cómo se ejecuta cada prueba:**
- M3-0 y la prueba de humo son álgebra pasiva o estacionaria: servidor, REMOTO=0, < 1 min.
- M3-1 y M3-3/M3-4 simulan la neurona: en el PC, por `turno.sh`.

## Supuestos declarados ⚪ (para la lista de la entrega)

1. **Morfología:**
   - **Esqueleto:** FlyWire v783, «sk_lod1_783_healed», 7178 = root 720575940609282825.
   - **Diámetros:** son los que FlyWire estima de la malla de microscopía electrónica, no medidos con óptica 🟡. Por debajo de 0,1 µm no son fiables: **radio mínimo 0,1 µm** ⚪.
   - **Artefactos de la malla del soma, quitados:**
     - los 175 pinchos del nodo del soma (como en geometria-7178 §0);
     - 204 ramitas de < 50 µm unidas a ≤ 20 µm del centro del soma (1 045 µm de cable).
   - **Superficie:** troncos de cilindro sin la pendiente entre radios (la malla da saltos de radio 6 → 0,5 µm que inflaban la superficie unas 20 veces). Dentro del radio del soma cuenta solo la esfera.
2. **Cm = 1,1955 µF/cm²:** la que da la C total en vigor de 595 pF con la superficie final del esqueleto limpio (49 768 µm²). El informe de diseño decía 0,785: ese valor salía con la superficie inflada por los artefactos.
3. **Ri = 164 Ω·cm:** mediana de las tres PN de Gouwens y Wilson 2009 (103 · 164 · 266). No está medido en una LN. Sensibilidad: variantes m3_Ri103 y m3_Ri266.
4. **Rm uniforme, despejada.** τ_fuga = Rm·Cm se despeja con D1/ΔV (`full3.rPasivaPara`), como la unión en motor2. τ 66 ms deja de ser una entrada.
   - **Cuenta pasiva sin canales (M3-0):** para Rin 605 MΩ hace falta τ_m ≈ 226 ms con Ri 164 (266 con Ri 103; 175 con Ri 266).
   - El informe de diseño decía 270–295: era con la superficie inflada.
   - Con canales, el valor despejado sale distinto (prueba de humo con g_Na 37 y g_Kdr 3: τ_fuga 388 ms).
5. **Clases de densidad:**
   - **'cuerpo':** soma y cuello hasta 20 µm. Lleva las densidades del cuerpo de motor2, por pF.
   - **'siz':** tronco de 20–66 µm y las dos neuritas primarias de 66–150 µm, siguiendo en cada brazo la rama de más cable. Lleva las densidades de la zona de motor2 por pF (Para, Shab, Shaker = 1,11 × Para, A…), **uniformes por superficie**. Apoyo: Schenk y Gaudry 2022, «mostly in the primary neurites» 🟢 cualitativo.
   - **'ramas':** el resto. Sensibilidad fijada antes: `m3_solo_tronco`.
6. **Consecuencia de 5:**
   - la zona pasa de 2,44 pF (motor2) a 11,9 pF, así que las densidades por pF de motor2 dan 4,9 veces más conductancia total en la zona;
   - **g_Na y g_Kdr hay que recalibrarlos con la malla del motor 3** (banco3 + malla.js): no valen los números de motor2;
   - **la A** (f2lib divide los nS de A entre 15,94 pF) queda como densidad por pF. En el motor 3, cuerpo + zona suman 20,6 pF: A total = 1,29 × la del banco.
7. **Reducción del árbol (`reducir.js`):**
   - **Con detalle:** soma, cuello, tronco y brazos (tramos ≤ 3 / 4 µm) y el «núcleo», todo nodo con > 2 000 µm de cable aguas abajo (tramos ≤ 8 µm).
   - **Subárboles de 50–2 000 µm:** equivalente de 2 compartimentos con la misma superficie. Sus 3 números se ajustan a la admitancia del subárbol real a 0, 10, 100 y 1 000 Hz, con Ri 164 y τ 295 ms de referencia.
   - **Ramitas de < 50 µm:** su membrana va al compartimento de unión.
   - Son ajustes a la propia morfología, no a datos: 0 gdl.
8. **Sinapsis:**
   - las 19 228 de entrada de FlyWire (sin autapsis) van al nodo más cercano (error máximo 2,1 µm) y de ahí a su compartimento;
   - la entrada del motor (por neurona) se reparte con esos pesos: todas las fuentes comparten la misma distribución espacial ⚪;
   - la conductancia inhibidora y las uniones eléctricas, igual.
9. **Disparo:** cruce hacia arriba de −10 mV del MÁXIMO voltaje entre los compartimentos con Para (histéresis 10 mV, como motor2).
10. **Las otras 7 Full:** sus esqueletos están en `ingenieria/geometria/` (4 copiados de `descargas/geometria`, 3 sacados del zip de Codex sin descargar nada). Faltan sus sinapsis por posición, que solo existen de la 7178. Hasta que estén, la red usaría el árbol de cada una con los pesos repartidos por superficie ⚪, o el de la 7178. Se decide en la integración.

## Cambios

- 2026-11-23 00:58–01:06 · `reducir.js` y `arbol-7178.json`.
  - Primera versión: 528 compartimentos, superficie del cuello inflada.
  - Correcciones: artefactos quitados, superficie sin pendiente, nodos dentro del soma en el soma, núcleo > 2 000 µm, tramos de 3 / 4 / 8 µm.
  - Versión final: **177 compartimentos** (cuerpo + cuello 6, zona 60 = tronco 16 + primarias 44, ramas 111). Segunda pasada con CMFIT = 1,1955 para que el ajuste use la Cm final.
- 2026-11-23 01:08 · `full3.js` v1.
  - Expande la tabla de motor2 a N compartimentos por clase y compila con `full2.compilarModelo` (mismos canales).
  - Integra con Hines + θ y Rush-Larsen; despeja τ_fuga en `rPasivaPara`; el disparo es el máximo de la zona.
  - **Newton estacionario robusto:** solo acepta un paso si baja el residuo, y si no converge arranca desde las raíces de la célula isopotencial.
  - (copia: full3.js.bak-20261123-0113)
- 2026-11-23 01:08 · `parametros-full3.json` y `banco3.js` (adaptador).
- **Hallazgo al montar M3-1** (avisado al director): el `estacionario` de full2 no converge con la base B1. Da −73/−73/−65 mV con un residuo de 2–14 pA; suelta, la célula dispara 2 veces y acaba en −43 mV. Con B2 converge. En full3 está arreglado; full2 no se ha tocado.

## Pruebas (criterio escrito en `informes/ingenieria-motor3.md` §3.2, antes)

- **M3-0 (`m3_0_164.log`, `m3_0_103_266.log`): M3_0_OK.** Reducido de 177 frente a completo de 121 671 nodos:
  - Rin: error de 0,6–1,7 %;
  - escalón: error ≤ 1,8 % del final en el soma, el tronco y las primarias;
  - «disparo» visto en el soma: −6,3 … +3,5 %;
  - con Ri 103 / 164 / 266 y τ despejado o 66 ms.
  - Corrección de la MEDIDA tras la primera corrida (declarada): en el completo, el voltaje «local» de un compartimento es el de los nodos de su eje, sin las ramitas absorbidas, que en el reducido no tienen voltaje propio. El criterio no cambia.
- **M3-1 (`m3_1.log`): M3_1_OK.** Con un árbol de 3 compartimentos (13,5 / 2,44 / 581,2 pF; 51 MΩ; la unión que despeja motor2) y el mismo estado inicial, full3 = full2:
  - 3C sin ruido: diferencia máxima 9e-11 mV, 2 disparos en los dos;
  - sinapsis por las ramas: 1,2e-10 mV.
- **M3-2:** los canales son los de full2 por construcción. `full3.compilarModelo` llama a `full2.compilarModelo`, que compila con `compilarCanal`, y no hay copia del código. P3 de motor2 vale tal cual, y M3-1 lo confirma con los canales en marcha.
- **M3-3 / M3-4 (`m3_3_*.log`).** Célula de MONTAJE (no calibrada ⚪): cinéticas de B1 (Ping, k_a 5, P 0, τ 1500, s TEH1), A 3 nS, pasivo estacionario.
  - **Qué células existen con las densidades por pF de motor2 y la zona de 11,9 pF:**
    - g_Na 55, 70 y 120: imposibles (no hay sello ni fuga que den D1/ΔV);
    - g_Na 30: posible, sin disparo en Seki;
    - **g_Na 45 (g_Kdr 0,1 y 3): posible**; Seki umbral −27,2 / −28,0 mV, anchura 4,04 / 4,08 ms, altura en el soma 24,9 / 24,6 mV; **sin disparos en la 3C** a 50 pA;
    - g_Na 37 / g_Kdr 3: umbral −21,6 mV, un disparo pequeño (18,5 mV).

    No es calibración: el banco tiene que rehacer la malla con el motor 3.
  - **Convergencia (P2 a):**
    - de 0,025 a 0,0125 ms, umbral, anchura y altura de Seki iguales a 0,001 mV / 0,001 ms / 0,01 mV (g_Na 45, los dos g_Kdr; g_Na 37 igual), y el número de disparos en la 3C igual (0 en las 10 semillas);
    - Euler implícito (θ 1) a 0,025 ms se aparta 0,10 ms en la anchura (4,19 frente a 4,08), así que **queda Crank-Nicolson a 0,025 ms**;
    - **la parte estadística de P2 a (D7, D10 con dispersión entre semillas) no se puede juzgar con esta célula, que no dispara en la 3C: se REPITE con la primera célula calibrada del motor 3, como se hizo en motor2.**
  - **Tablas de compuertas** (añadidas tras la primera medida de coste): x∞ y e^(−h/τ) cada 0,02 mV con interpolación lineal. M3-1 con tablas: diferencia máxima con full2 de 3,9e-5 mV. Frente al cálculo directo (`m3_3_d_g45_k3.log`), Seki da lo mismo: umbral −27,968, anchura 4,083 ms, altura 24,64 mV en los dos; sin tablas cuesta 82 µs por subpaso.
  - **Coste medido en el PC (una corrida = un proceso de una CPU):**
    - **sin tablas: 68 µs por subpaso** → 38 s de CPU por cada 3C de 14 s;
    - **con tablas: 21–34 µs por subpaso** (según la carga del PC) → **15–23 s de CPU por cada 3C de 14 s** (motor2: ≈ 0,4 s);
    - **memoria: 133–158 MB de RSS por proceso** (montón 8–33 MB). Una tanda de 16 son ≈ 2,5 GB en el PC: hay que comprobar que el PC los tiene; en el servidor no se corre.
    - **Para el banco:** un d7.js (Seki + ruido + 30 semillas) cuesta del orden de 15–30 min de CPU por punto, y un cadena.js de 30 semillas (≈ 30 × (14 + 5) s simulados) ≈ 15–20 min.
    - **En la red** (8 Full a 0,025 ms): ≈ 8 × 40 000 × 25 µs ≈ 8 s de CPU por segundo simulado, frente a ≈ 40–50 de la red: **≈ +15–20 %** (no el +4–8 % estimado en el diseño; el coste está en los canales de los 60 compartimentos de la zona, no en el árbol).
- 2026-11-23 01:40 · full3.js: tablas de compuertas (opción `tablas: false` en crearSola = cálculo directo); compilarModelo con { permitirDespejar } da un mensaje claro: el respaldo pasivoBanco de motor2 no aplica, porque lo despejado es τ_fuga. (copia: full3.js.bak-20261123-0141)
- 2026-11-23 01:20 · full2.js cambiado por el técnico (estacionario con comprobación del residuo, sha 864035c0…). full3 usa full2.Neurona como base y su propio estacionario, así que no le afecta; banco3 registra el sha de full2 en SHAS().

## Ronda 4 (PLAN §14.40): zona de disparo DISTAL

- **2026-11-23 11:36 · full3.js (941bb0a9…), parametros-full3.json (c626b80f…): `motor3.zona = 'distal'` con `motor3.zona_desde_um`.**
  - La clase siz pasa a ser las neuritas principales del detalle (primarias y núcleo) a ≥ zona_desde_um por el cable. Tronco, primarias más cercanas y equivalentes son ramas; soma y cuello, cuerpo.
  - Variantes: m3_distal_150, m3_distal_200 (principal) y m3_distal_250.
  - 'repartida' y 'tronco' no cambian.
  - Copias: full3.js.bak-20261123-1136, parametros-full3.json.bak-20261123-1136, y la copia de prueba motor3/full3_v1.js (= la v1, para la igualdad en el PC, que no recibe los .bak).
- **Tamaño de la zona distal** (el árbol tiene detalle hasta 276 µm):

  | Desde | Compartimentos | C de la zona |
  |---|---|---|
  | 150 µm | 20 | 8,07 pF |
  | 200 µm | 10 | 2,69 pF |
  | 250 µm | 4 | 0,62 pF |

  Si hiciera falta más zona más lejos, el reductor puede extender el detalle (DMAX 300); no se ha hecho.

## Pruebas de la ronda 4 (`pruebas/m3_4_distal.js`, en el PC)

- **Igualdad (`m3_4_igualdad.log`):** con zona 'repartida' (B1-m3), full3 nuevo = full3 v1 **BIT A BIT** (diferencia 0 mV en una 3C sin ruido; reposo idéntico).
- **Zona distal (`m3_4_distal_{150,200,250}.log`).** Curvas O'Dowd × Wang, k_a 3,5, τ 3580, P 0, g_Kdr 3, A 1; g_Na 10 y 30 nS/pF de MONTAJE ⚪, no calibradas.
  - **El pasivo de la 3C es POSIBLE a 40 y 50 pA en los 6 casos:** sello 1,4–1,9 GΩ, τ_fuga 173–307 ms.
  - **El reposo libre converge** en −62,9…−63,0 mV, con residuo ≤ 1,3e-10 pA.
  - **3C sin ruido** (informativa, no diana):

    | Zona, g_Na | Disparos |
    |---|---|
    | 150 µm, 10 nS/pF | 1, a 0,165 s |
    | 200 µm, 30 nS/pF | 1, a 0,340 s |
    | 150 µm, 30 nS/pF | 1 antes del escalón (demasiado sodio) |
    | resto | 0 |

    El máximo del soma sin disparo es −20,7…−23,6 mV.
  - El paso de tiempo y el coste son los de M3-3/M3-4; hay menos compartimentos con canales.

## M3-3 estadística (revisiones 45 y 57), con el primer candidato de la ronda 4 que dispara

- **Candidato:** zona distal 200 µm, O'Dowd × Wang, k_a 3,5, τ 3580, P 0, g_Na 60, g_Kdr 30, A 1.
- **Protocolo:** el de cadena.js (pasivo 'protocolo', equilibrio con el sello, 50 pA), con el ruido del banco FIJO: σ 11,55 pA, τ 20 ms, E_n −93,87 mV. 10 semillas por paso, emparejadas: el ruido se sortea cada ms, así que cada semilla recibe el mismo ruido con los dos pasos.
- **Archivos:**
  - `pruebas/m3_3_distal.js` → `m3_3_distal_{0.025,0.0125}.log`;
  - `pruebas/m3_3_comparar.js` → `m3_3_distal_comparacion.log`;
  - full3.js 941bb0a9…, full2.js 1dbabef4…, tabla c11a4664….
- **Reproduce al banco:** sello 1 283,95 MΩ, τ_fuga 167,16 ms y D7 de la semilla 1 = 0,2229 s, como en su registro.
- **Resultado: M3_3_OK.**
  - D7 0,2010 ± 0,0229 s, D10 1, D11 −19,26 ± 0,55 mV, D15 −45,13 ± 0,38 mV y D2 0 dan lo MISMO con 0,025 y con 0,0125 ms (diferencia 0 a la resolución de la lectura).
  - Los 10 disparos emparejados no se mueven a la resolución del registro de disparos (la rejilla del paso del banco, 0,05 ms). El instante interpolado no lo guarda f2lib: el criterio de < 0,05 ms se cumple a esa resolución.
  - Coste: 4,7 frente a 8,5 s de CPU por 3C. **Se queda 0,025 ms.**

## Ronda 5 (PLAN §14.47; adendas 10 y 10a; revisión 60). Detalle y expectativas: `informes/ingenieria-ronda5.md`

- **2026-11-23 14:43–14:45 · full3.js (4a8a1215…):**
  - (R) `setRuidoSinaptico(i, g_e, g_i)`: conductancias con signo, repartidas con los pesos de FlyWire por transmisor; E de `motor3.ruido_sinaptico`;
  - (C) `motor3.conductor_desde_um` y `conductor_factor`.
  - Copia: full3.js.bak-20261123-1443, y `full3_r4.js` como copia de prueba de la r4.
- **parametros-full3.json (a88df9f8…):** variantes `m3_ruido_sinaptico` (E 0 / −74), `m3_primarias_conductoras` (66 µm) y `m3_conductoras_x05`.
- **ruido3.js (8c295b9d…; CONGELA la malla τ {20, 40, 60, 80} × θ {0; 22,5; 45; 67,5; 90}°) y banco3.js (3f4daeca…):** `RUIDO3=sinaptico`.
- **sinapsis-tipo-7178.json (9464f4e2…):** sinapsis por compartimento y transmisor. El reductor tiene la opción TIPOS; el árbol no cambia (comprobado).
- **Supuestos ⚪ nuevos:**
  - ruido = fluctuación de media cero alrededor de la conductancia tónica (no se recorta);
  - glutamato = inhibidor (GluCl); otros transmisores fuera;
  - E_GABA −74 mV (la de las ramas, según la adenda 10);
  - E_ACh 0;
  - una sola τ para los dos;
  - errores del χ²: 0,05 y 0,12 mV.
- **Pruebas:**
  - M5-1 BIT A BIT;
  - M5-2: C imposible en 7 de 8;
  - M5-3: R calibra en una corrida (163 s de CPU) → θ 90°, τ 20 ms (bordes), σ_i 0,73 nS, D13 1,28 frente a 1,24; físico en total (2,40 < 3,49 nS), no en el peor compartimento (× 4,4).

## 28/11/2026 · técnico · misión 3, tarea 0.2
- `full3.js`: la constante de versión deja de ser un texto fijo y pasa a ser la huella sha256 (16 primeras cifras) del propio archivo. Solo cambia ese texto (sale en `info` y en `membrana()`); los cálculos no cambian (prueba de igualdad de la 0.3, `banco/m3/igualdad_nucleo.js`).

## 28/11/2026 · técnico · misión 3, 2B, F1 (membrana por clases)
- `motor3.rm_por_clases = { cerca_kOhmcm2, resto_kOhmcm2, cerca_hasta_um }` (apagado sin el campo): fuga por compartimento g = C/(Rm·Cm);
  «cerca» = clase 'cuerpo' + clase 'siz' a < cerca_hasta_um (66). `rPasivaV6` con el campo: no despeja τ_fuga (la R sale de la Rm), solo E_fuga
  (la misma en todo el árbol) para el reposo; la R se mide y se informa. Lo pone `nucleo_v6/v6.js` con `rm_cerca_kOhmcm2` en parametros.json.
- Apagado: igual bit a bit (`banco/resultados/igualdad_nucleo_f1_apagada_20261128-195920-69f959.json`). A y B: `…_f1_AB_20261128-195920-9c8456.json`.
