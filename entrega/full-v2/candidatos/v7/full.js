// Candidato V7 (Full sencilla de respaldo; informes/biologia-v7.md, PLAN-2 P2-25). Tipo «full2»: las Full de la red pasan a
// la célula de v7.js por el gancho full2 del motor (motor2/flybrain-real.js). Solo cambia configuración de las Full:
// o.full2 = { idx: Full, param, modulo: v7.js } y su corriente propia a 0 (V7 no tiene corriente propia).
'use strict'
const path = require('path')
const V7 = require(path.join(__dirname, '..', 'v7', 'v7.js'))

module.exports = {
  nombre: 'v7',
  tipo: 'full2',
  configurar(red, par) {
    const v = V7.leerParametros(par.valores)   // comprueba que están todos los números
    for (const k of red.fullK) red.o.propia.I[k] = 0
    red.o.full2 = { idx: red.fullK, param: v, dtSub: par.valores.dtSub_ms ?? 0.025, theta: 0.5, modulo: V7 }
    red.info.v7 = { version: V7.VERSION_V7, C_pF: v.C_pF, gL_nS: v.gL_nS, umbral_reposo_mV: V7.thetaInf(v, v.EL_mV) }
  },
}
