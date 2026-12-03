# full-v3 — CONTROL congelado (la Full de la misión 3)

**Qué es:** la Full v3 tal como se entregó en la misión 3 (`entrega/full-v3/`), envuelta en el contrato de la misión 3 bis
(`modelos/CONTRATO.md`) para que compita en las mismas condiciones que los candidatos A, B y C (MISION §0.4 y §3, Fase 1).
No es un candidato: es el listón. **No se cambia ningún número** (roles/tecnico.md).

**Qué hipótesis encarna y el sentido físico de cada término:** no lo escribe el técnico (empezamos de cero, MISION §1: los números
de la v3 no son datos). Su código está aquí entero (`nucleo/`); lo que haga falta explicar lo hará el equipo con el examen nuevo (Fase 1).

## Archivos
| Archivo | Qué | Origen |
|---|---|---|
| `full.js`, `parametros.json`, `nucleo/` | código y números de la v3 | copia byte a byte de `entrega/full-v3/` (sha256 en `nucleo/ORIGEN.sha256`; `parametros.json` igual que el de la entrega) |
| `modelo.js` | envoltorio del contrato | técnico, 04/12/2026 |
| `numeros_libres.json` | recuento de números libres | pendiente: lo cuenta el matemático (Fase 1) |

## Cómo traduce el contrato (y sus límites, declarados)
- **Red:** el mismo paso que el gancho de siempre (`nucleo/nucleo_v6/full.js`): igualdad bit a bit en `banco/m3b/pruebas/igualdad_v3.js`.
- **Conductancia del registro** (`gSello`, `ESello`): corriente gS·(ES − V) con el voltaje al empezar el paso, sumada al electrodo
  (explícita; la v3 no tenía sello). Es una elección del envoltorio, igual para cualquier valor del sello.
- **Ruido del banco:** con `conRuido` se construye con la variante de ruido de la propia v3 (`v6_ruido`) y recibe `ge`, `gi` del banco;
  usa sus propios potenciales de inversión del ruido, no los `Ee`/`Ei` del banco (limitación del control congelado).
- **`registro`** ('3c' | 'salman'): la v3 cambiaba su EK en la 3C (variante `EK_3C` de su tabla); se respeta tal cual.
- `dtSub`: el de su `parametros.json` (o 0,025 ms) salvo que el banco lo imponga (prueba numérica de paso a la mitad).
