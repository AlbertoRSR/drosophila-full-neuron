# Contrato de neurona (misión 3 bis, MISION §5.1)

*Técnico, 04/12/2026. Lo comprueba el código: `banco/m3b/contrato.js`. Ejemplo que funciona: `modelos/ejemplo/`.*

Todos los modelos del torneo (familias A, B y C y los dos controles) se enchufan **igual** en el banco aislado
(`banco/m3b/aislada.js`) y en la copia de la red (`banco/m3b/red.js`). Así compiten en las mismas condiciones. Un modelo
matemáticamente distinto (un integra-y-dispara, un modelo de canales con cien compartimentos, otra cosa) cabe si cumple esto.

## 1. La carpeta `modelos/<nombre>/`

| Archivo | Qué lleva | Obligatorio |
|---|---|---|
| `modelo.js` | el código (§2) | sí |
| `parametros.json` | `valores` (los números), `origen` (de dónde sale cada uno, con 🟢 medido · 🟡 leído de figura · ⚪ supuesto o calibrado), `uso` (cómo se usa; 🟢 en el uso solo si es en las mismas condiciones en que se midió) y `numeros_libres: { n, cuales: [...] }` (MISION §2.6: cada número ajustado a datos y cada elección tomada mirando datos) | sí |
| `LEEME.md` | qué hipótesis encarna y **cada término con su sentido físico** (qué es en la célula) y su dato, o su ausencia declarada | sí |

- **Sin rutas fuera de la carpeta**, salvo los datos de geometría y de la red que el modelo necesite (léelos con rutas absolutas o desde
  `__dirname`): la entrega exige que cada modelo funcione solo si se copia a otro sitio.
- **No toques nada del banco** (`banco/`, `motor2/`, `nucleo_v6/`): está congelado con la etiqueta `banco-3b`. Si necesitas algo del banco,
  pídeselo al técnico («MONTAJE» en `.sync/eventos.log`).
- En el PC y en servercasa solo llegan los archivos `.js`, `.json`, `.npy`, `.gz`, `.txt`, `.csv` (no `.md`): todo lo que lea el modelo
  tiene que tener una de esas extensiones.

## 2. `modelo.js`

```js
module.exports = {
  nombre: 'mi-modelo',
  crearPoblacion(idx, parametros, opc) {   // → { neus: [una célula por idx], version: 'texto con la huella del código' }
    ...
  },
}
```

**`opc`** (lo pone el banco; igual para todos los modelos):

| Campo | Qué es |
|---|---|
| `dt` | paso del banco en ms (en la red, 0,1; el banco puede pedir la mitad en la prueba numérica) |
| `dtSub` | subpaso pedido por el banco, en ms, o `null` = usa el tuyo (decláralo en `parametros.json`) |
| `contexto` | `'red'` o `'aislada'` |
| `registro` | aislada: `null`, `'3c'` o `'salman'`: qué registro imita el protocolo. Si tu modelo tiene algo propio de cada registro (MISION §1.3, H1), úsalo aquí y **cuéntalo como elección** |
| `celulas` | una por `idx`: `{ indice_cerebro, tipo, indice_red }` (por ejemplo, para leer la geometría de cada Full) |
| `V0ref` | reposo de la tabla de la red de cada célula (mV); solo informa |
| `tausExc`, `tauInhI`, `Enic` | constantes de las corrientes sinápticas del motor (ms, ms, mV), las mismas para todos |
| `conRuido` | `true` si el protocolo trae ruido del banco |

**Estado de partida** (M3B-11): `crearPoblacion` arranca cada célula en su **estado estacionario** al voltaje de partida (o el modelo
declara en `describir()` cuánto tarda en asentar, p. ej. `asentar_ms`). La red solo deja **2 s sin medir** al empezar (tramo «asentar»);
un modelo que tarde más en asentar falla por su cuenta lo que se mida después.

**Cada célula** (objeto de `neus`) tiene:

| Método | Qué hace |
|---|---|
| `paso(ent)` | avanza **un paso del banco** (`dt`) y devuelve **cuántos disparos** hubo en él (entero ≥ 0) |
| `v()` | voltaje del soma, el que ve el electrodo (mV) |
| `vRamas()` | voltaje que ven las uniones eléctricas (si no tienes ramas, el mismo que `v()`) |
| `reposo()` | vuelve al estado de reposo (lo usa el reinicio de la red) |
| `describir()` | objeto con lo que el modelo quiera contar: nombre, compartimentos, variables, `subpaso_ms`, versión… |
| `vZona()` (opcional) | voltaje de la zona de disparo, si la hay |
| `tDisparos` (opcional) | lista de instantes exactos de disparo (ms) |

**`ent`, las entradas de un paso** (si un campo no viene, vale 0 o `null`):

| Campo | Unidades | Qué es | Cómo varía dentro del paso |
|---|---|---|---|
| `Iel` | pA | corriente inyectada por el electrodo (y, en la red, nada más) | constante |
| `Igap` | pA | corriente de las uniones eléctricas (la calcula la red con `vRamas()`) | constante |
| `exc` | pA × 3 | corrientes excitadoras del motor al **empezar** el paso | cada una cae con su `tausExc[j]`: a·e^(−t/τ) |
| `inhI` | pA | corriente inhibidora en corriente | cae con `tauInhI` |
| `nCond`, `cond` | nS, ms, mV | `nCond` conductancias inhibidoras `[g, τ, E]` seguidas en `cond` | cada g cae con su τ; corriente g·(E − V) |
| `gSello`, `ESello` | nS, mV | **conductancia del registro** (sello o fuga del electrodo) y su potencial | constante |
| `ruido` | nS, mV | `null` o `{ ge, gi, Ee, Ei }`: ruido sináptico de conductancia **generado por el banco** | constante en el paso |

- Corriente positiva = entra en la célula y la despolariza.
- **Dónde** entra cada cosa (soma, ramas, zona de disparo) lo decide el modelo y lo explica en su `LEEME.md`.
- **El ruido es del banco**, igual para todos (2 números al azar por célula y por paso, se usen o no; `banco/m3b/azar.js`, portable entre
  el PC y servercasa). Un modelo **no** puede sacar números al azar por su cuenta: si los necesita (por ejemplo, ruido de canales), lo pide
  al técnico y se añade al banco para todos.

## 3. Cómo se prueba un modelo

```bash
node -e "const C=require('./banco/m3b/contrato.js'); console.log(C.cargarModelo('modelos/mi-modelo').info)"   # ¿cumple la forma?
banco/turno.sh banco/m3b/pruebas/numericas.js MODELO=modelos/mi-modelo PARTE=<familia> TIPO=montaje LOCAL=1   # paso a la mitad y deriva
banco/turno.sh banco/m3b/pruebas/coste.js MODELO=modelos/mi-modelo SEMILLA=9101 PARTE=<familia> TIPO=montaje LOCAL=1   # coste
```

- Banco aislado con un protocolo tuyo de ajuste: `banco/turno.sh banco/m3b/aislada.js MODELO=modelos/mi-modelo PROTO=<protocolo.json> SEMILLA=n LOCAL=1`
  (formato del protocolo en la cabecera de `banco/m3b/aislada.js`; `bloque` = `ajuste`).
- **Los protocolos de comprobación (bloques B, S, N, A, R) no corren sobre un candidato antes de la Fase 3:** `banco/m3b/puerta.js` lo impide.
- Semillas de búsqueda: cualquiera salvo **121–140** (reservadas para el torneo). Los nombres llevan `_elegir_` o `_comprobar_` solos.
- **`LOCAL=1`** = servercasa (siempre encendida); **`SOLO_PC=1`** = el PC. Una comparación, toda en la misma máquina (`banco/m3b/huellas.js` la rechaza si no).
