# M3 · Fase 3 · Expediente de `elegir.js` para los dos finalistas (fijado antes de ver ninguna semilla nueva)

*Matemático, 28/11/2026, por M3-12 y MISION §9 (última línea); bloque C cambiado por M3-13 (C con ruido y emparejado), también antes de ver semillas. Se fija **antes** de correr las semillas 101–120. Un cambio después de ver resultados lleva commit, su porqué y el OK del revisor. Archivos: `banco/m3/expedientes/fase3_f2k_g45_k16.json` y `banco/m3/expedientes/fase3_f2r_0_g45.json`.*

**Siglas.** A: la red. B-fiel: la 3C desde −45,3 mV. C: Salman. D: distancia a la 3C. ⚪: supuesto o calibrado. Emparejado: las mismas semillas en los dos.

## 1. Los dos finalistas (comprobados en `candidatos/`)

| | **f2k_g45_k16** | **f2r_0_g45** |
|---|---|---|
| Qué es | g45 · KCNQ 1,6 nS/pF (zona y cuerpo) | g45 sin KCNQ |
| Lo común | membrana A (Rm 1,0 / 50 kΩ·cm² hasta 66 µm), sodio Wang con V½ −44,5, g_Na 45, Kdr 112,5 (2,5·g_Na), toda la zona | igual |
| **Parámetros ⚪ calibrados (desempate)** | **7** | **6** |

## 2. Qué entra en cada bloque (todo con las semillas 101–120 `_comprobar_`, las mismas en los dos)

| Bloque | Archivos (patrón en `banco/resultados/`, salvo C) | Qué se calcula | Programa |
|---|---|---|---|
| **A** | `integrar_<cand>_o1000_s<101–120>_comprobar_*.json`: una corrida X4 por semilla (copia oficial, olor 1 s) | suma de excesos de **A1** (≤ 1 Hz en ≥ 95 %, cada Full, vale la peor), **A2-r** (≥ **20 Hz** en ≥ 90 %, cada Full), **A2-m** (83,5 ± 9), **A2-g** (115447 entre el 40 y el 100 %). **Desglose célula a célula** en el veredicto. Informan: A2-r con 40 Hz y A2-g con 30 % | `bloqueA_m3` (`puntuacion_red.js`) |
| **B** (B-fiel) | `f2c_bfiel_<cand>_{corriente,sello}_i{100,125}_dur3_comprobar_*.json`: **exactamente 4 condiciones**: maneras a (sello) y b (corriente) × 100 y 125 pA, escalón de 3 s, **solo con `RUIDO_BFIEL=ttx45`** (el ruido calibrado con TTX, M3-08). Una condición puede venir en varios trozos de semillas (se juntan; una semilla repetida es error) | **media** de las 4 sumas de excesos de R1–R8 (MISION §9, M3-03). Con 20 semillas R7 decide (ya no solo informa) | `rasgosM3` (`puntuacion_directa.js`) |
| **C** (Salman) | `banco/registros/m3/c_salman_<cand>_h-60_comprobar.json` = salida de `banco/m3/c_salman_semillas.py` sobre la corrida Salman **−60 pA con el ruido de base de Salman** (`SALMAN_SD_BASE_MV=0.17`, la mediana de las 7; 0,08–0,56 mV) y **5 semillas 101–105** `_comprobar_`, emparejadas (M3-13) | suma de excesos de **R** (frente a 67,1 ± 12,5 MΩ), **τ lenta** (frente a 42,8 ± 7,5 ms) y **F–I** (disparos sumados en ΔI 0…350 pA, frente a 4,5 ± 4,5), con σ_modelo = DE/√5. El real es la media de las 7 Full de Salman (hoja7, `resumen_oficial`, **la misma medida que el modelo**, semilla a semilla con `puntuacion_salman.py`). σ = SEM; en la F–I, el mayor entre el SEM y max(1, √real). **Umbral y altura solo informan** (MISION §2.1 C) | `elegir.js` (`realesC`) |
| **D** | los mismos 4 archivos de B | **media** de las 4 distancias D, tal cual y sin exceso (MISION §9, M3-03) | `puntuar()` |

- **C con ruido y emparejado (M3-13; bloqueo del revisor, `informes/m3-revision-F3F4.md` §3):** C decide **como los demás bloques**, con el bootstrap emparejado de las 5 semillas comunes y el IC 95 % sin el 0. Ya no hay rama «sin ruido» en `elegir.js`. Antes, con una sola corrida sin ruido, cualquier diferencia distinta de 0 decidía. Si en C faltan las semillas 101–105, el veredicto sale «NO VALE PARA LA FASE 3». Son +10 corridas×semilla.
- **τ en C:** se compara la mediana por barrido del ajuste de dos exponenciales en el modelo con lo mismo en las células (42,8 ms). No es el 49,7 de F1, que era el ajuste a la traza media. Así la medida es la misma en el dato y en el modelo (lección de M3-09).
- **Orden** (MISION §2.2): A → B → C → D, bootstrap emparejado de 2 000 remuestreos con el IC básico. Si empatan en los cuatro, gana el de menos ⚪.
- Lo demás (B-fiel 6 s y 50 pA, B-ΔV, A3, A3-n, A4, la variante con las sinapsis de 1–4) va con 3–5 semillas `_comprobar_`, **solo informa** y no entra en el expediente (M3-12).

## 3. Cuenta de parámetros ⚪ calibrados (para el desempate final)

**Regla (fija):** cuenta toda clave de `parametros.json` que tenga un valor usado (no null) y que, además, tenga un «ajustado_mirando_exigencia» que no empiece por «no», o la palabra «calibrad» en su origen o en su uso. **Los números atados entre sí cuentan como uno.** Corregido el 29/11, antes de ver las semillas, con el aviso del biólogo (`informes/m3-biologia-piezas-2B.md`): la primera cuenta (9 / 8) contaba dos veces a Kdr y a la V½.

- **Comunes (6):**
  - g_Na 45, con Kdr = 2,5·g_Na atado;
  - V½ de la s∞ −44,5 (para_s Wang con para_ds_mV 0: es una sola elección);
  - reposo −65, calibrado con Salman;
  - Rm cercana 1,0;
  - Rm del resto 50;
  - fin de la zona cercana, 66 µm.
- **f2k_g45_k16 suma el KCNQ 1,6** (`kcnq_nSpF` = `kcnq_zona_nSpF`, atados) → **7**. **f2r_0_g45 → 6.**
- El biólogo cuenta 5 / 4, porque no cuenta el reposo ni el fin de la zona. **En todas las cuentas la diferencia es 1, así que el desempate no cambia.**
- Los ceros «por falta de dato» (KvD, K(Ca), sodio persistente…) y los números de tabla no son calibraciones. Son supuestos ⚪ y salen en `parametros.json`, pero no cuentan aquí.

## 4. Comprobaciones que hace `elegir.js` (modo estricto por defecto; `--prueba` lo quita y el veredicto dice «NO VALE PARA LA FASE 3»)

1. **Rechaza (error) cualquier archivo con `_elegir_` o sin `_comprobar_` en el nombre**, y cualquier semilla fuera de 101–120. En C mira el archivo de entrada de Salman.
2. **Rechaza un B que no tenga exactamente** corriente/sello × 100/125 pA, 3 s, B-fiel, **con `RUIDO_BFIEL=ttx45`** (añadido el 03/12, antes de ver semillas). El ruido se lee de la huella (`huella.entorno.RUIDO_BFIEL`) y del nombre; si no coinciden, o falta, se rechaza. Lo comprueba con la cabecera de cada archivo (`manera`, `corriente_escalon_pA`, `duracion_escalon_s`, `version_prueba`).
3. Si en A, B o D no están **las 20** semillas 101–120, el veredicto sale «NO VALE PARA LA FASE 3».
4. Juguetes nuevos (`banco/m3/juguetes_m3.js`): con archivos `_elegir_`, con semillas 1–20 o con un B de una sola condición, `elegir.js` da error. Dos C con ruido y 5 semillas emparejadas: con Δ = 0,001 no deciden (empate) y con una diferencia real sí. Un B con otro ruido se rechaza y con `ttx45` pasa. **43 de 43 bien.**

## 5. Órdenes (para el banco, cuando estén las corridas)

```
cd ~/jarvis-hud/fly/fusion/ln/equipo
# C (M3-13): Salman −60 pA con ruido de base 0,17 mV y semillas 101–105, y su puntuación semilla a semilla
#   corrida: banco/turno.sh banco/m2/v6_banco.js CANDIDATO=candidatos/<cand> PROTO=salman HOLD=-60 SALMAN_SD_BASE_MV=0.17 SEMILLAS=5 SEMILLA0=101 TIPO=comprobar
for c in f2k_g45_k16 f2r_0_g45; do
  f=$(ls banco/resultados/salman_v6_${c}_h-60_comprobar_*SALMAN_SD_BASE_MV*.json); [ $(echo "$f" | wc -l) -eq 1 ] || { echo "ERROR: el comodín de $c no da exactamente 1 archivo"; exit 1; }
  ~/jarvis-hud/fly/atlas/venv/bin/python3 -I banco/m3/c_salman_semillas.py "$f" banco/registros/m3/c_salman_${c}_h-60_comprobar.json
done
# la elección (escribe banco/registros/m3/eleccion_<fecha>_fase3.json)
nice -n 10 timeout 1800 ~/.local/opt/node/bin/node banco/m3/elegir.js banco/m3/expedientes/fase3_f2k_g45_k16.json banco/m3/expedientes/fase3_f2r_0_g45.json --etiqueta fase3
```

**Nombres que tienen que llevar las corridas** (si el técnico los cambia, se cambia el patrón **antes** de correr):
- `integrar_<cand>_o1000_s<semilla>_comprobar_…`
- `f2c_bfiel_<cand>_<corriente|sello>_i<100|125>_dur3_comprobar_…RUIDO_BFIELttx45…`
- `salman_v6_<cand>_h-60_comprobar_…SALMAN_SD_BASE_MV…` (ruido de base 0,17 mV, semillas 101–105). El comodín tiene que dar **exactamente un archivo** por finalista: la orden de arriba lo comprueba.

Los expedientes de la v2 (`banco/m3/expedientes/v2_*.json`) siguen sirviendo solo con `--prueba`.
