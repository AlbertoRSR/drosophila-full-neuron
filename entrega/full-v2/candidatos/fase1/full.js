// Candidato de referencia «fase1»: la Full entregada en la fase 1 (misión 1), puesta en las Full de la red EXACTAMENTE
// como el bloque CAND=f1 de banco/f3red/red_candidato.js (regla banco/examen/reglas/20261126-195433-banco-X4-examen-candidatos.md)
// y de banco/m2/x4_ref.js. Solo cambia configuración: membrana y adaptación de las Full; además pasa A, B y E de
// «rho × 1/R» a nS por neurona en toda la red (cambio de unidades, como la variante _nS; se informa).
'use strict'
const path = require('path')

/** R pasiva de la fase 1 con su banco (banco/banco_full.js + config). */
function rPasivaFase1(equipo, v) {
  const BF = require(path.join(equipo, 'banco', 'banco_full.js'))
  const cfg = BF.leerConfig({ CONFIG: path.join(equipo, v.config), CVAR: v.CVAR, FVI: String(v.FVI), FKI: String(v.FKI),
    UMBRAL: String(v.UMBRAL), ANS: String(v.ANS), PASO: String(v.PASO) })
  return BF.crear(cfg, true).b.rTotal(0)
}

module.exports = {
  nombre: 'fase1',
  tipo: 'umbral',
  configurar(red, par) {
    const v = par.valores, { membrana: m, o, fullK, n } = red
    const rt = rPasivaFase1(red.equipo, v), Rp = rt.R
    red.info.fase1 = { Rpasiva: Rp, Rsello: rt.Rsello }
    const Rtab = Float32Array.from(m.R)
    for (const q of ['A', 'B', 'E']) {   // nS por neurona en toda la red (mismo valor, otra unidad)
      const a = o.adapt[q]; if (a && a.rho && a.rho.length) { a.nS = Float32Array.from(a.rho, (r, k) => r * 1000 / Rtab[k]); delete a.rho }
    }
    const ka = new Float32Array(n), baj = new Float32Array(n)
    for (const k of fullK) {
      m.R[k] = Rp; m.V0[k] = v.V0_mV; m.dist[k] = v.dist_mV; o.propia.I[k] = 0
      o.adapt.A.nS[k] = v.A_nS; o.adapt.E.nS[k] = v.E_nS; if (o.adapt.B && o.adapt.B.nS) o.adapt.B.nS[k] = v.B_nS
      ka[k] = v.F_ka; baj[k] = v.bajon_mV
    }
    o.adapt.F = { ka, p: v.F_p }; o.disparo = { ...(o.disparo || {}), bajon: baj }
  },
}
