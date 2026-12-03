// modelos/ejemplo/modelo.js — EJEMPLO MÍNIMO DEL CONTRATO (misión 3 bis, 0.6; técnico, 04/12/2026; modelos/CONTRATO.md).
// Integra-y-dispara de JUGUETE, de un compartimento. NO es un modelo de la Full ni compite: sirve de plantilla para los modeladores y para
// probar el banco (pruebas numéricas, coste, igualdad entre máquinas). Sus números son de juguete (⚪) y no se han mirado con ningún dato.
//   C·dV/dt = −gL·(V − EL) + Iel + Igap + Σ a_j(t) + a_inh(t) + Σ g_c(t)·(E_c − V) + gS·(ES − V) + ge·(Ee − V) + gi·(Ei − V)
//   a_j(t) = a_j(0)·e^(−t/τ_j) dentro del paso (corrientes sinápticas del motor), g_c(t) = g_c(0)·e^(−t/τ_c).
//   Disparo: V ≥ Vumbral → V = Vreinicio y refractario de tref ms (el voltaje se queda fijo en Vreinicio).
// Método: subpasos de dtSub ms; en cada uno, Euler exponencial exacto para entradas fijas (evaluadas a mitad del subpaso).
'use strict'
const crypto = require('crypto'), fs = require('fs')
const VERSION = 'ejemplo/modelo.js sha256:' + crypto.createHash('sha256').update(fs.readFileSync(__filename)).digest('hex').slice(0, 16)

class Celula {
  constructor(p, opc) {
    this.p = p; this.dt = opc.dt
    this.nSub = Math.max(1, Math.round(opc.dt / (opc.dtSub ?? p.dtSub_ms))); this.h = opc.dt / this.nSub
    this.tausExc = opc.tausExc; this.tauInhI = opc.tauInhI
    this.tDisparos = []; this.t = 0; this.reposo()
  }
  reposo() { this.V = this.p.EL_mV; this.refHasta = -Infinity; this.t = 0; this.tDisparos.length = 0 }
  paso(ent) {
    const p = this.p, h = this.h, nE = ent.exc ? ent.exc.length : 0
    let k = 0
    for (let s = 0; s < this.nSub; s++) {
      const tm = (s + 0.5) * h, tAbs = this.t + s * h   // mitad del subpaso (dentro del paso del banco) y comienzo (absoluto)
      let G = p.gL_nS, J = p.gL_nS * p.EL_mV + (ent.Iel || 0) + (ent.Igap || 0)
      for (let j = 0; j < nE; j++) J += ent.exc[j] * Math.exp(-tm / this.tausExc[j])
      if (ent.inhI) J += ent.inhI * Math.exp(-tm / this.tauInhI)
      for (let q = 0; q < (ent.nCond || 0); q++) { const g = ent.cond[3 * q] * Math.exp(-tm / ent.cond[3 * q + 1]); G += g; J += g * ent.cond[3 * q + 2] }
      if (ent.gSello) { G += ent.gSello; J += ent.gSello * ent.ESello }
      if (ent.ruido) { G += ent.ruido.ge + ent.ruido.gi; J += ent.ruido.ge * ent.ruido.Ee + ent.ruido.gi * ent.ruido.Ei }
      if (tAbs < this.refHasta) continue   // refractario: V fija en el reinicio
      const Vinf = J / G; this.V = Vinf + (this.V - Vinf) * Math.exp(-h * G / p.C_pF)
      if (this.V >= p.Vumbral_mV) { k++; this.tDisparos.push(tAbs + h); this.V = p.Vreinicio_mV; this.refHasta = tAbs + h + p.tref_ms }
    }
    this.t += this.dt
    if (this.tDisparos.length > 4096) this.tDisparos.splice(0, 2048)
    return k
  }
  v() { return this.V }
  vRamas() { return this.V }   // un solo compartimento: las uniones eléctricas ven el mismo voltaje
  describir() { return { nombre: 'ejemplo', familia: 'juguete (no compite)', compartimentos: 1, variables: ['V'], disparo: 'V ≥ Vumbral, reinicio y refractario',
    subpaso_ms: this.h, version: VERSION } }
}

module.exports = {
  nombre: 'ejemplo',
  crearPoblacion(idx, parametros, opc) {
    const p = parametros.valores
    return { neus: idx.map(() => new Celula(p, opc)), version: VERSION }
  },
}
