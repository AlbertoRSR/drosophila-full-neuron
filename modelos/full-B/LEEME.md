# full-B — candidato de la familia B (misión 3 bis): soma con la zona de disparo + árbol pasivo, umbral = sodio disponible

*Modelador B, 04/12/2026. Plan: `informes/3b/plan-B.md` (v2). Informe: `informes/3b/familia-B.md`. Cuentas: `informes/3b/familia-B-cuentas/`.
Firmas del biólogo: `informes/3b/firma-biologo-B.md`, `informes/3b/firma-biologo-B-f2.md` (con adenda).*

**Siglas.** EIF = integra-y-dispara exponencial. Na = sodio. h, s = fracción del sodio sin inactivación rápida y lenta; p = fracción persistente.
LJP = potencial de unión. J1…J6 = datos de ajuste (MISION §2.2).

## Qué hipótesis encarna

La Full es una célula de **umbral que acompaña al voltaje** (H3), con el disparo en el soma o muy cerca de él (B2-s; la variante con el
disparo en el árbol, B2-d, se probó y no cumple los datos de ajuste: `informes/3b/familia-B.md` §4). El umbral es la cantidad de sodio que
queda disponible. Al despolarizarse, el sodio se inactiva (rápido, en ms, y lento, en segundos) y el umbral sube. Por eso:
- en reposo (−45,3 mV) el umbral está alto pero alcanzable: dispara ante subidas;
- con una despolarización mantenida, la inactivación lenta y el freno por disparo δ lo suben: **esta versión (con δ) no dispara en tónico
  hasta 60 pA en el soma ni hasta 300 pA en el árbol**, pero sí con 120 y 500 pA (P4 rehecho, `familia-B-cuentas/f2/salida/p4_tonico.json`;
  la frase anterior, «no dispara en tónico a ningún voltaje por debajo de 0 mV», era falsa y se retira). **Este modelo no va al torneo (M3B-25).**
- cada disparo deja el umbral más alto (J4).

El soma es pequeño y está colgado de un árbol grande (≈ 0,6 % del área; FlyWire). Eso da la carga en dos tiempos que se ve en los registros
(≈ 80 % en 2–3 ms y el resto en ≈ 90 ms).

## Ecuaciones

```
Cs·dVs/dt = −Gs(Vs − EL) + Gc(Vd − Vs) + Gs·ΔT·exp((Vs − θ)/ΔT) + Iel + gSello(ESello − Vs)
Cd·dVd/dt = −Gd(Vd − EL) + Gc(Vs − Vd) + I_sinapsis + I_ruido
θ = VT − ΔT·ln( s·(p + (1 − p)·h) )
τh(Vs)·dh/dt = h∞(Vs − Δ_Na) − h        τs(Vs)·ds/dt = s∞(Vs − Δ_Na) − s
Disparo: Vs ≥ 0 mV → Vs = +20 mV durante 1 ms y luego Vr = EL hasta 2 ms (h y s quietos), y s ← (1 − δ)·s
Cs = área_soma·Cm, Cd = área_árbol·Cm;  Gs = Cs/τm, Gd = Cd/τm;  Gc = γ·Gd
```

## Cada término, qué es en la célula y con qué dato

| Término | Qué es en la célula | Dato | Marca de uso |
|---|---|---|---|
| Cs, Cd | capacidad del soma y del árbol: área × Cm | áreas de cada Full en FlyWire (`datos/3b/ajuste/geometria_full.json`); Cm = 1 µF/cm² (sensibilidad 0,8–2,6: no cambia el ajuste) | ⚪ de origen 🟢 |
| Gs, Gd = C/τm | fuga de la membrana, la misma por unidad de área | τm = 87,7 ms con J1 (τ1, τ2 y w de las 16 células de Salman) y J2 (forma de la carga de la 3C). Es 2,8–5,3 veces la de las PN (16,6–30,6 ms; Gouwens y Wilson 2009); con τm = 45 o 60 ms el ajuste no cambia (condición Q4) | ⚪ calibrado |
| Gc = γ·Gd | conductancia de la neurita que une el soma con el árbol | γ = 0,187 con la fracción rápida de la carga (J1, J2) | ⚪ calibrado |
| EL | reposo de la membrana | J2-V0: EL = −46,13 mV deja el reposo calculado en −45,3 mV (el sodio persistente sube 0,8 mV) | ⚪ de origen 🟡 |
| Gs·ΔT·exp(…) en el SOMA | subida del sodio (activación de Para) donde nace el disparo | ΔT = 5,5 mV, pendiente de activación de DmNav9-1 (Wang 2013, Tabla 1) | ⚪ de origen 🟢 |
| θ = VT − ΔT·ln(s·(p + (1 − p)·h)) | umbral = sodio disponible (Platkiewicz y Brette 2010) | VT = −58 mV con J3-S | ⚪ calibrado |
| h∞, τh | inactivación rápida | h∞: O'Dowd 1988 (−40 mV, k 6,05); τh: Wang 2013 DmNav9-1, Fig. 5D (−100…−60 mV) y 5B (−50…−40 mV); 1 ms a −10 mV es un supuesto ⚪ | ⚪ de origen 🟢 |
| s∞, τs | inactivación lenta | s∞: Wang 2013, Tabla 1 (−44,5 mV, k 5,6); τs interpolado entre 1,16 s (−120 mV, Tabla 2) y 3,58 s (−10 mV, Tabla S1), en segundos | ⚪ de origen 🟢 (τs a −45 mV: interpolación ⚪) |
| p = 10 % | fracción persistente del sodio | Wang 2013, Fig. 2A | ⚪ de origen 🟢 |
| s multiplica también a p | la inactivación lenta afecta al canal entero, incluida la parte persistente | **sin dato** (grado D; firma del biólogo). Elegido mirando J4: sin esto, J4 no sale (control: Σz² de ajuste 18,0 frente a 0,7) | ⚪ supuesto; **depende_de_J4** |
| δ = 0,2 | fracción del sodio que queda inactivada (lenta) tras cada disparo | J4 (subida del umbral por disparo). **No es la inactivación lenta medida de Para**: con su cinética (τ ≈ 3,6 s a −10 mV) un disparo daría δ ≈ 3–6·10⁻⁴; 0,2 pide otro freno por disparo no medido (un estado intermedio de inactivación, un potasio o la bomba) | ⚪ sin origen; **depende_de_J4** |
| Δ_Na = 0 | qué variante de Para lleva la Full | fijada en DmNav9-1 + O'Dowd; perfil plano con el ajuste; con VT fijo, otras variantes de la Tabla 1 sacan J3-S de 2 → **cuenta como número libre** (M3B-06) | ⚪ |
| Vpico, tpico, Vr, tref | caricatura del disparo y su repolarización (Kdr) | +20 mV, 1 ms, EL, 2 ms; sensibilidad tpico 0,5–2 ms: no cambia el ajuste. No sale de Seki ni de Nagel | ⚪ supuesto |
| entradas | electrodo y sello en el soma; sinapsis y ruido del banco en el árbol | contrato | — |
| Igap × 0 | uniones eléctricas | sin dato en la Full (firma del biólogo) | — |

## Estado de partida

`crearPoblacion` arranca cada célula en su **estado estacionario calculado** (Newton sobre Vs y Vd con h = h∞ y s = s∞): `asentar_ms = 0` (M3B-11).

## Números libres

Ver `parametros.json → numeros_libres`. Se reajustan solo con datos de ajuste; los del registro van en `registro.json` (calibrar_registro.js, M3B-05).
