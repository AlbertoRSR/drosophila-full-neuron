# Traspaso del investigador (21/11/2026; actualizado 22/11/2026 tras la ronda 3)

*Marcas: 🟢 medido/escrito · 🟡 figura · ⚪ mío. Todo lo escrito está en `equipo/lecturas/`; notas en `equipo/pizarra/n-20261121-*-investigador-*.json`.*

## 1. Archivos escritos (qué hay en cada uno)

| Archivo | Contenido | Estado |
|---|---|---|
| `lecturas/zona-disparo.md` | Ravenscroft 2020 entero (Para en segmento tras la última dendrita; Kenyon 38–83 µm del soma, 22–29 µm de largo); Schenk y Gaudry 2022 (Para en neuritas principales de LN que disparan); Gouwens 2009 (PN 5–15 mV en soma; escalón llega al 40–70 % a la SIZ); tabla de altura del disparo en soma (LN > 40 mV; Full 25–30 en 3C, 10–20 con olor, pero 50–65 en Salman ⚠) | completo |
| `lecturas/sodio-inactivacion-lenta.md` | Sin datos en neuronas de mosca; cucaracha DUM V½ lenta −70 mV (Lapied 2001); ovocitos Wang 2013; Hodges 2002 (neuronas de mosca en cultivo: 1 disparo por escalón de 5 s, recuperación en 2 s) | completo |
| `lecturas/registros-full.md` | Todos los registros de la Full (Barth-Maron 3B, 3C, S2A, S2B, 2D, S6E–F; Salman; Seki grupo 2); métodos; Chou 2010 compensa el sello con corriente | completo |
| `lecturas/cable-constantes.md` | Ri, Rm, Cm medidas (solo PN de Gouwens, motoneurona de larva, HS); dónde nace el disparo en modelos | completo |
| `lecturas/geometria-7178.md` | Esqueleto FlyWire de la 7178 y 4 lLN2F más: neurito sin ramas ≈ 60 µm (hasta 66 µm del centro del soma), radio ≈ 0,70 µm; R axial 32–82 MΩ ⚪; superficie ≈ 244 µm² ⚪; §3 sinapsis: 0 entradas en el neurito, la primera a 68,6 µm, mediana 204 µm; quién entra (44 % ORN, 36 % LN, 9 % PN) | completo (ronda 3) |
| `lecturas/h7-ruido-crece.md` | H7 reformulada (ronda 3): sin medidas de ruido frente a voltaje en insectos; EK −97,9 y ECl −121 (Nernst, soluciones de Barth-Maron); cocientes previstos por fuente (potasio 1,41; GABA_A 1,28–2,1; ACh 0,38–0,52); γ de potasio de Solc y Aldrich 1988 (6–8 / 10–16 / 20–40 pS); propuesta de ruido de conductancia de potasio con γ medida | completo |
| `lecturas/pieza-E-shaker.md` | §5 (ronda 3): Peng y Wu no dan la capacidad; soma 13–18 µm ≈ 5–10 pF ⚪; E = densidad de soma. Antes: 0,041 nS/pF = cálculo nuestro de Peng y Wu (cultivo embrionario, capacidad de célula entera); curvas de Ryglewski y Duch 2009 (V½ −12,1 / −40,0 🟢; pendientes leídas de su Fig. 3F: inactivación ≈ 9–13 mV 🟡 frente a 5 ⚪ del motor) | completo |
| `lecturas/seki-protocolo.md` y `seki-detalle.md` | Protocolo exacto, definición literal del umbral, n = 4, DE 7,9, soluciones, ruido; emparejamiento Full ≈ NP2426_class1 probable, no demostrado | completo |
| `lecturas/subunidades-sodio-potasio.md` | TipE/TEH1 (Wang 2013 Tablas 1 y S1 comprobadas); sin atlas de transcriptoma de LN | completo (búsqueda negativa) |
| `lecturas/h7-conductancias-ruido.md` | I-V: Salman casi lineal, Patchy recta a 520 MΩ, Seki #1 se dobla; ruido frente a voltaje solo D13/D6 | completo, con **pedido al lector de figuras** (§5) |
| `lecturas/examen-seki-salman.md`, `lecturas/examen-tercero.md` | **SOLO director y banco.** X1, X2 y propuesta X3 (segunda ráfaga de S2A tras ≈ 1,6 s) | completo |

Descargas: `descargas/zona_disparo/` (vacía: PMC bloquea curl, se leyó con WebFetch), `descargas/sodio_lento/Hodges_2002.pdf|.txt`, `descargas/registros_full/` (recortes de S2A y página S6), `descargas/geometria/` (5 esqueletos SWC, tronco de la 7178 en .npz, `sinapsis_7178.csv`), `descargas/geometria_scripts/` (tronco.py, raiz.py, sinap.py; usar con `~/jarvis-hud/fly/atlas/venv/bin/python3 -I`).

## 2. A medias

1. ~~Sinapsis sobre el esqueleto~~ HECHO en la ronda 3 (22/11): `descargas/geometria_scripts/sinap2.py` (rejilla de 3 µm, 12 min en este servidor) y `socios.py`; salidas `descargas/geometria/sinap2.log`, `socios.log`, `sinap7178.npz`.
2. **Pedido al lector de figuras** (DIARIO, «PARA LECTOR»): ruido y meseta por trazo en Barth-Maron 3C (Patchy y Full), Seki Fig. 2D1 y Salman Fig. 3A (este último es examen).

## 3. Lo que falta de §5/§6 y dónde buscar

| Tema | Falta | Dónde buscar |
|---|---|---|
| Seki | cantidad de corriente fija para −50 mV y número de escalones (no están en el texto); figuras S1D del suplemento | suplementario de J Neurophysiol 104:1007 (la web bloquea descargas automáticas: pedir a Alberto que lo baje) |
| Geometría | sinapsis (arriba); comprobar radios del esqueleto con la malla (FlyWire «L2» o la malla de Codex) | `~/jarvis-hud/fly/codex/` |
| Cable | ninguna medida en LN; solo PN | posible: Tran-Van-Minh/Wilson (si existe trabajo de dendritas de LN), Cuntz/Borst |
| E | capacidad exacta de las neuronas gigantes (Peng y Wu no la dan) | Saito y Wu 1991 (J Neurosci 11:2135) o Peng y Wu 2007b (J Neurosci 27:1072): bloqueados para descarga automática; pedir PDF a Alberto si el director lo necesita |
| H7 | densidad de canales de potasio en LN; γ del canal de fuga KCNKØ/ORK1 (Ilan y Goldstein, hacia 2000); cloruro natural en dendritas de LN | texto completo de Solc y Aldrich 1988 (PDF bloqueado); trabajos de Goldstein sobre KCNKØ |
| Inactivación lenta | velocidad de entrada a −25 mV en cualquier insecto: no encontrada | trabajos de K. Dong (BgNav, ovocitos) y de Lapied/Grolleau (DUM) a texto completo |
| Subunidades | TipE/TEH1/Shal/Sh en LN | Fly Cell Atlas o Davie 2018 (datos grandes; pedir permiso) |
| Tercer examen | el director elige entre X3 (S2A segunda ráfaga) y alternativas | `lecturas/examen-tercero.md` |
| H7 | I-V de la Full con varios escalones in vivo: solo Salman (`.abf` en OSF `pfbea`, `ILN2F.rar` 122 MB, sin descompresor .rar) | OSF; pedir a Alberto |
| Altura del disparo | contradicción Barth-Maron (pequeño) frente a Salman (grande) | `.abf` de Salman; datos de Barth-Maron solo a petición |
| O'Dowd y Aldrich 1988 | texto completo (escaneado, PMC no deja bajarlo) | pedir a Alberto el PDF |

## 4. Añadido 22/11 (PLAN §10.14)
- `lecturas/h7-ruido-crece.md` §6–7:
  - ORK1 de mosca (Ilan y Goldstein 2001, PDF en `descargas/canales_fondo/`): γ 60 pS, Po 0,93–0,99, ráfagas de minutos → fuga casi sin ruido. Sandman y TASK-6/7: sin γ. Expresión de canales de fondo en LN: no publicada.
  - Prueba de Seki: H7b calibrada con D6 prevé 1,0–1,6 mV en la meseta de Seki; la figura sugiere ≈ 0,3–0,6.
- **Pendiente:** sd medida por el lector en Seki Fig. 2D1. Regla fijada: ≥ 1,0 mV, H7b viva; ≤ 0,6 mV, descartada.
- §8 de `h7-ruido-crece.md` (PLAN §10.16–10.17): H7c no da el ×1,8 de Seki; H7d-1 no cuadra; H7d-2 (ruido de canales de sodio) con previsiones escritas antes de probar (meseta 3C 1,6–1,7 de media y BAJANDO en el escalón; R1 ≈ 0,12 solo sodio). H7d queda escrita y sin probar (no hay g, V½ ni k de sodio persistente en LN).

## 5. Ronda 4 (22/11, PLAN §11)
- `lecturas/ljp-seki.md` (H9 tumbada):
  - el −13 de Barth-Maron está MEDIDO (Gouwens 2009, método de Neher);
  - Henderson (script `descargas/geometria_scripts/ljp_henderson.py`, movilidades de LJPcalc en `descargas/ljp/`) da 17–18 mV en valor absoluto, pero Seki − Barth-Maron = +0,8 mV robusto → Seki ≈ −13,8.
  - Avisado al director de que el valor absoluto se aparta > 3 mV.
- `lecturas/sodio-disponibilidad.md` (H8 viva, no probada):
  - solo hay curvas de ovocito (Wang 2013, Olson 2008, Lin 2009) y el modelo de Lin 2012;
  - Δumbral −45,3 frente a −63,8: 3,5–26 mV (DmNav9-1 ≈ 5–8,5);
  - script `descargas/geometria_scripts/sodio_disponibilidad.py`.
- `lecturas/s6ef-protocolo.md`: protocolo de S6E–F (examen X3), sin cifras. Las cifras que había en `registros-full.md` línea 12 están selladas en `banco/examen/X3_retirado_de_lecturas.md`. Siguen en abierto en MISION §4 y en `hz_ln/INFORME.md` (decide el director).
- **Pendiente:**
  - curvas del sodio en neuronas (O'Dowd y Aldrich 1988 escaneado; Lapied 2001 bloqueado): pedir PDF a Alberto si hace falta;
  - entrada de la inactivación lenta a −45 mV: no medida en ningún insecto.
- `lecturas/sodio-neuronas.md`:
  - O'Dowd y Aldrich 1988 (dentro del conjunto H8);
  - Lapied 2001, lenta −70/10,5 y rápida k 9,7: FUERA del conjunto, avisado al director; la regla no se toca sin él y el revisor;
  - sin datos de inactivación por uso.
- Ronda 5:
  - `lecturas/h11-adaptacion-ln.md`: en LN de mosca sin cinéticas; IK(Ca) de cucaracha BK rápido, no da la adaptación;
  - `lecturas/h10-red-espontanea.md`: entradas, tasas, tamaños; H7c sin calibrar;
  - previsión de R1 en `banco/examen/reglas/20261122-015203-investigador-H7c-prevision-R1-v2.md` (la `-015156` queda sustituida).
  - Pendiente: Tabla S1 de Hallem; texto de MN5 (ECl −74); Iniguez 2013 y Husch 2009 completos.
- H11 §5: Iniguez 2013 y Husch 2009 leídos enteros. En PN, el calcio T α1T es un FRENO (quitarlo aumenta el disparo); para una pieza en la Full quedarían 4 números libres; no se propone como origen de la ráfaga.
- `lecturas/seki-tabla-vs-fig2.md`: la Fig. 2D4 de Seki está interpolada (n = 6) y la Tabla 1 usa 4 células; ninguna con LJP.
- `lecturas/adaptacion-lenta.md`: bomba (Pulver 2010) da datos a la pieza D salvo la escala a la Full; dSK y KNa sin cinética usable.
- §12.28–12.30:
  - `lecturas/sodio-uso.md`: sin datos de insecto; referencia de mamífero;
  - `lecturas/expresion-ln.md`: no hay atlas de LN; FCA no bajado, por decisión razonada;
  - `lecturas/ln-escalon-largo.md`: sin registro largo en mosca; candidato débil Schenk 2022 (sin mirar).
