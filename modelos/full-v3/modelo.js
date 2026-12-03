// modelos/full-v3/modelo.js — CONTROL: la Full v3 de la misión 3, CONGELADA, envuelta en el contrato (misión 3 bis, 0.6; técnico, 04/12/2026).
// Código y números: copia byte a byte de entrega/full-v3/ (full.js, parametros.json y nucleo/, con nucleo/ORIGEN.sha256). No se cambia NADA:
// este archivo solo construye la célula como lo hacía nucleo/nucleo_v6/full.js (V6.celulaV6 → F3.crearPoblacion, θ = 0,5, dtSub del
// parametros.json o 0,025 ms) y traduce las dos entradas del contrato que la v3 no tenía:
//   · gSello/ESello (conductancia del registro): corriente gS·(ES − V_electrodo) con el voltaje al EMPEZAR el paso, sumada a Iel (explícita;
//     con gS·dt/C ≪ 1 es estable). En la red gSello no existe y el paso es el de siempre (igualdad bit a bit: banco/m3b/pruebas/igualdad_v3.js).
//   · ruido del banco: si conRuido, la célula se construye con la variante v6_ruido de la v3 y recibe ge, gi con setRuidoSinaptico (la v3
//     usa SUS potenciales de inversión del ruido, no los Ee/Ei del banco: limitación del control congelado, declarada en LEEME.md).
// opc.registro ('3c' | 'salman' | null): la v3 usaba EK distinto en la 3C (variante EK_3C de su tabla); se respeta tal cual.
'use strict'
const path = require('path')
const V6 = require(path.join(__dirname, 'nucleo', 'nucleo_v6', 'v6.js'))

class Celula {
  constructor(n) { this.n = n; this._e = { Iel: 0, Igap: 0, exc: null, inhI: 0, nCond: 0, cond: null } }
  paso(ent) {
    const n = this.n
    if (ent.ruido) n.setRuidoSinaptico(ent.ruido.ge, ent.ruido.gi)
    if (!ent.gSello) return n.paso(ent)   // la red: el paso de siempre, con el mismo objeto de entradas
    const e = this._e   // con sello: copia de las entradas con la corriente del sello sumada al electrodo
    e.Iel = (ent.Iel || 0) + ent.gSello * (ent.ESello - n.V[n.M.kEl]); e.Igap = ent.Igap || 0; e.exc = ent.exc || null; e.inhI = ent.inhI || 0; e.nCond = ent.nCond || 0; e.cond = ent.cond || null
    return n.paso(e)
  }
  v() { return this.n.V[this.n.M.kEl] }
  vZona() { return this.n.V[this.n.M.kDis] }
  vRamas() { return this.n.V[this.n.M.kSin] }   // lo que la red pone en V[i] y ven las uniones eléctricas (igual que el gancho de siempre)
  reposo() { this.n.reposo() }
  get tDisparos() { return this.n.tCruces }
  corrientes() { return this.n.corrientes() }
  describir() {
    const M = this.n.M
    return { nombre: 'full-v3', familia: 'control (misión 3, congelado)', compartimentos: M.nc,
      disparo: 'cruce hacia arriba del máximo de la zona de disparo (umbral con histéresis)', version: M.version || V6.F3.VERSION_FULL3, primeros: Array.from(M.nom).slice(0, 3),
      subpaso_ms: this.n.h, theta: this.n.theta }
  }
}

module.exports = {
  nombre: 'full-v3',
  control: true,
  crearPoblacion(idx, parametros, opc) {
    const v = parametros.valores
    const contexto = opc.registro === '3c' ? '3c' : opc.registro === 'salman' ? 'salman' : 'red'
    const c = V6.celulaV6(v, { contexto, ruido: !!opc.conRuido })
    const pob = V6.F3.crearPoblacion(idx, c.P, { dt: opc.dt, dtSub: opc.dtSub ?? v.dtSub_ms ?? 0.025, theta: 0.5, tausExc: opc.tausExc, tauInhI: opc.tauInhI,
      V0ref: opc.V0ref, Enic: opc.Enic })
    return { neus: pob.neus.map(n => new Celula(n)), version: pob.version, pasivo: c.pasivo }
  },
}
