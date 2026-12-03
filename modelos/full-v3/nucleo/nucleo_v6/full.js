// nucleo_v6/full.js — CÓDIGO COMÚN (misión 3, 0.3; antes entrega/full-v2/candidatos/v6/full.js). No es un candidato: no tiene
// parametros.json; cada candidato (candidatos/<nombre>/) lo reutiliza con sus valores. V6 (Full mecanística con los cimientos nuevos; informes/biologia-v6.md, PLAN-2 P2-29). Tipo «full2»: las Full de la red pasan a la
// célula del motor 3 (motor3/full3.js) por el gancho full2 del motor. Solo cambia configuración de las Full: o.full2 = { idx, param, modulo: full3 }
// y su corriente propia a 0. El pasivo se despeja al enchufar (full3.rPasivaV6: R y reposo objetivo, EK de la red −90 de la tabla).
'use strict'
const path = require('path')
const V6 = require(path.join(__dirname, 'v6.js'))

module.exports = {
  nombre: 'nucleo_v6',
  tipo: 'full2',
  configurar(red, par) {
    // REPOSO_MV (misión 3, 1.3; apagada sin la variable): cambia SOLO el reposo objetivo del pasivo (p. ej. −62 frente a −65)
    const v = process.env.REPOSO_MV ? { ...par.valores, reposo_objetivo_mV: +process.env.REPOSO_MV } : par.valores
    const c = V6.celulaV6(v, { contexto: 'red' })
    for (const k of red.fullK) red.o.propia.I[k] = 0
    red.o.full2 = { idx: red.fullK, param: c.P, dtSub: v.dtSub_ms ?? 0.025, theta: 0.5, modulo: V6.F3 }
    red.info.v6 = { version: V6.F3.VERSION_FULL3, pasivo: c.pasivo, ...(process.env.REPOSO_MV ? { reposo_objetivo_mV_por_entorno: v.reposo_objetivo_mV } : {}) }
  },
}
