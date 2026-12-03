// ingenieria/v2cand/cuello — PRUEBA DE LA VÍA V2 (ingeniero, 26/11/2026), NO es una entrega: la célula del motor 2 con la zona de disparo detrás del cuello
// (uniones [R_c, despejada]) enchufada en las Full de la copia de la red. Igual que el bloque m3 de banco/f3red/red_candidato.js, con f2lib (motor 2).
// R_c por entorno (V2_RC) o parametros.json; base por V2_BASE (B2 | r4). EK −90 (la de la red, sin pipeta) ⚪. El sello solo existe en la 3C: en la red NO se pone.
'use strict'
const path = require('path')
module.exports = {
  nombre: 'v2_cuello', tipo: 'full2',
  configurar(red, par) {
    const v = par.valores, Rc = +(process.env.V2_RC || v.Rc_MOhm), base = process.env.V2_BASE || v.base, b = v.bases[base], paso = +(process.env.V2_PASO || v.paso_pA)
    process.env.F2_MOD_JSON = JSON.stringify({ parche: { uniones: [{ R_MOhm: Rc }, { nS: 'despejar' }] } })
    const L = require(path.join(red.equipo, 'banco', 'f2', 'f2lib.js'))
    const c3 = L.celula3C(b.combo, b.dens, paso, [], 'protocolo'); delete process.env.F2_MOD_JSON
    if (c3.imposible) throw new Error('v2_cuello: pasivo imposible: ' + c3.imposible)
    const P = JSON.parse(JSON.stringify(c3.P)); P.EK_mV = -90
    red.o.full2 = { idx: red.fullK, param: P, dtSub: 0.025, theta: 0.5, modulo: L.F2 }
    Object.assign(red.info, { Rc, base, paso, Rsello_3C: c3.Rsello, union_zona_ramas_nS: c3.union_nS })
  },
}
