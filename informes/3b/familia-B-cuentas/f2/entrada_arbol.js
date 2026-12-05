// informes/3b/familia-B-cuentas/f2/entrada_arbol.js — propiedad del modelo (sin datos): disparos de full-B ante una corriente en el ÁRBOL
// (como la sinapsis) que sube con constante de tiempo τ_sub hasta una amplitud A y se mantiene 1 s. Cuenta los disparos en los primeros 200 ms
// y el pico de despolarización del soma sin disparo. Usa el mismo paso que el banco (exc[] del contrato con τ enorme = corriente mantenida).
// Modelador B, 04/12/2026. Uso: nice -n 10 node informes/3b/familia-B-cuentas/f2/entrada_arbol.js
'use strict'
const path = require('path'), C = require(path.join(__dirname, '..', '..', '..', '..', 'banco/m3b/contrato.js'))
const m = C.cargarModelo('modelos/full-B')
function correr(A, tauSub) {
  const opc = C.opcionesBanco({ dt: 0.1, dtSub: null, contexto: 'aislada', celulas: [{ indice_cerebro: 7178, tipo: 'lLN2F_b' }], V0ref: [-63] })
  opc.tausExc = [1e12, 1e12, 1e12]
  const c = m.mod.crearPoblacion([0], m.par, opc).neus[0]
  let n200 = 0, nTot = 0, vmax = -1e9
  for (let k = 0; k < 15000; k++) { const t = k * 0.1, on = t >= 500
    const I = on ? A * (1 - Math.exp(-(t - 500) / tauSub)) : 0
    const s = c.paso({ exc: [I, 0, 0], Iel: 0 }); if (on) { nTot += s; if (t < 700) n200 += s } if (on && t < 700 && !s) vmax = Math.max(vmax, c.v()) }
  return { n200, nTot_1s: nTot, vSoma_max: +vmax.toFixed(1) }
}
for (const tauSub of [1, 10, 50]) for (const A of [10, 20, 40, 80, 160, 320]) console.log(JSON.stringify({ tauSub, A_pA: A, ...correr(A, tauSub) }))
