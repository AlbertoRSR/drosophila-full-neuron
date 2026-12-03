// entrega/full-v2/candidatos/v7/v7.js — V7, FULL SENCILLA DE RESPALDO (técnico, 26/11/2026; diseño del biólogo en
// informes/biologia-v7.md; PLAN-2 P2-25 y §C). Modelo FENOMENOLÓGICO declarado: un compartimento sin corriente propia
// y un umbral con dos memorias:
//   C·dV/dt = −(V − E_L)/R + I_entrada                         (integrador con fuga; τ = R·C)
//   θ = θ_acom + θ_disp
//   dθ_acom/dt = (θ∞(V) − θ_acom)/τ_acom,  θ∞(V) = θ0 + k_a·ln(1 + exp((V − V½)/k_h))   (Platkiewicz y Brette 2011)
//   dθ_disp/dt = −θ_disp/τ_rec;  en cada disparo θ_disp += Δθ
//   V ≥ θ (fuera del refractario) → disparo; V = V_reset durante t_ref.
// Misma interfaz que motor2/full2.js para el gancho `full2` del motor (crearPoblacion) y para los bancos (crearSola).
// La ENTRADA de la red se trata IGUAL que en full2.js (núcleos A1/A3/A80 con fuerza de empuje nicotínica, A25 y
// conductancias inhibidoras con su E); solo cambia la membrana. El «dibujo» del disparo (para medir la altura, R6) solo se
// ve en v() de crearSola: el voltaje que usa la red (uniones eléctricas) es el de la dinámica.
'use strict'
const VERSION_V7 = 'v7 v1 · 26/11/2026'

/** Comprueba y completa los parámetros (valores de parametros.json, campo «valores»). */
function leerParametros(p) {
  const v = { ...p }
  const need = ['R_MOhm', 'tau_ms', 'EL_mV', 'theta0_mV', 'ka_mV', 'Vmedia_h_mV', 'kh_mV', 'tau_acom_ms', 'dtheta_mV', 'tau_rec_ms',
    't_ref_ms', 'V_reset_mV', 'pico_dibujo_mV', 'dibujo_ms']
  for (const k of need) if (!Number.isFinite(v[k])) throw new Error(`v7: falta el parámetro numérico ${k}`)
  if (!(v.R_MOhm > 0 && v.tau_ms > 0 && v.tau_acom_ms > 0 && v.tau_rec_ms > 0)) throw new Error('v7: R, τ, τ_acom y τ_rec > 0')
  v.C_pF = v.tau_ms / v.R_MOhm * 1000   // τ (ms) / R (MΩ) = C (nF) → pF
  v.gL_nS = 1000 / v.R_MOhm
  return v
}

/** Umbral de equilibrio de la acomodación (θ∞, mV) a un voltaje V. */
function thetaInf(P, V) {
  const x = (V - P.Vmedia_h_mV) / P.kh_mV
  return P.theta0_mV + P.ka_mV * (x > 30 ? x : Math.log1p(Math.exp(x)))   // ln(1 + e^x) sin desbordar
}

class NeuronaV7 {
  constructor(P, { dt, dtSub = 0.025, theta = 0.5, tausExc = [1, 3, 28], tauInhI = 25, V0ref = -63, Enic = 8.9 }) {
    const k = Math.round(dt / dtSub)
    if (!(k >= 1) || Math.abs(k * dtSub - dt) > 1e-9 * dt) throw new Error(`v7: dt ${dt} no es múltiplo entero de dtSub ${dtSub}`)
    this.P = P; this.dt = dt; this.nSub = k; this.h = dt / k; this.theta = theta; this.V0ref = V0ref; this.Enic = Enic
    // «modelo» con los campos que lee el motor (un compartimento: cuerpo = electrodo = sinapsis = disparo)
    this.M = { nc: 1, nom: ['cuerpo'], ix: () => 0, kEl: 0, kSin: 0, kGap: 0, kDis: 0, C: [P.C_pF], gu: [], gL: [P.gL_nS],
      EL: [P.EL_mV], fuerzaEmpuje: true, umbral: NaN }
    this.V = new Float64Array(1); this.Isitio = new Float32Array(1)
    this.eExc = Float64Array.from(tausExc, t => Math.exp(-this.h / t)); this.mExc = Float64Array.from(tausExc, t => Math.exp(-0.5 * this.h / t))
    this.eInh = Math.exp(-this.h / tauInhI); this.mInh = Math.exp(-0.5 * this.h / tauInhI)
    this.eAcom = Math.exp(-this.h / P.tau_acom_ms); this.eRec = Math.exp(-this.h / P.tau_rec_ms)
    this.tCruces = []; this.nCruces = 0
    this.reposo()
  }
  /** Estado de reposo sin entradas: V = E_L, umbral en equilibrio, sin memoria de disparos. */
  reposo() {
    this.V[0] = this.P.EL_mV; this.thAcom = thetaInf(this.P, this.P.EL_mV); this.thDisp = 0; this.refHasta = -1; this.tUlt = -1e9
    this.t = 0; this.tCruces.length = 0; this.nCruces = 0; this.Isitio.fill(0); this.Vreposo = Float64Array.from(this.V)
  }
  umbralActual() { return this.thAcom + this.thDisp }
  /** UN paso del motor (dt). ent como en full2.js: { Iel, Igap, exc: [a1, a3, a80], inhI, nCond, cond [g, τ, E]·nCond }. */
  paso(ent) {
    const P = this.P, h = this.h, th = this.theta, C = P.C_pF / h
    const ex = ent.exc, nE = ex ? ex.length : 0, aE = this._aE || (this._aE = new Float64Array(4))
    const gC = this._gC || (this._gC = new Float64Array(64)), eC = this._eC || (this._eC = new Float64Array(64))
    const nCo = ent.nCond || 0, co = ent.cond
    for (let j = 0; j < nE; j++) aE[j] = ex[j] * this.mExc[j]
    let aI = (ent.inhI || 0) * this.mInh
    for (let q = 0; q < nCo; q++) { gC[q] = co[3 * q] * Math.exp(-0.5 * h / co[3 * q + 1]); eC[q] = Math.exp(-h / co[3 * q + 1]) }
    let cruces = 0
    for (let s = 0; s < this.nSub; s++) {
      const tS = this.t + (s + 1) * h, V = this.V[0]
      // corrientes y conductancias del subpaso (igual que full2.js)
      let G = P.gL_nS, J = P.gL_nS * P.EL_mV + this.Isitio[0] + (ent.Iel || 0) + (ent.Igap || 0)
      let ie = 0; for (let j = 0; j < nE; j++) ie += aE[j]
      if (ie !== 0) { const f = (this.Enic - V) / (this.Enic - this.V0ref); ie *= f > 0 ? f : 0 }   // fuerza de empuje nicotínica
      J += ie + aI
      for (let q = 0; q < nCo; q++) { G += gC[q]; J += gC[q] * co[3 * q + 2] }
      // voltaje (Crank-Nicolson / θ-método, como full2.js); durante el refractario se queda en V_reset
      let Vn = ((C - (1 - th) * G) * V + J) / (C + th * G)
      if (tS <= this.refHasta) Vn = P.V_reset_mV
      // umbral: acomodación (con V del principio del subpaso) y memoria de disparos
      const tinf = thetaInf(P, V); this.thAcom = tinf + (this.thAcom - tinf) * this.eAcom; this.thDisp *= this.eRec
      if (tS > this.refHasta && Vn >= this.thAcom + this.thDisp) {
        const thAntes = this.thAcom + this.thDisp
        const frac = V < thAntes ? (thAntes - V) / (Vn - V) : 0, tc = this.t + (s + frac) * h
        cruces++; this.nCruces++; this.tCruces.push(tc); if (this.tCruces.length > 4096) this.tCruces.shift()
        this.thUlt = thAntes; this.tUlt = tc
        this.thDisp += P.dtheta_mV; this.refHasta = tc + P.t_ref_ms; Vn = P.V_reset_mV
      }
      this.V[0] = Vn
      for (let j = 0; j < nE; j++) aE[j] *= this.eExc[j]
      aI *= this.eInh
      for (let q = 0; q < nCo; q++) gC[q] *= eC[q]
    }
    this.t += this.dt
    return cruces
  }
  /** Voltaje «dibujado» para medir (R6): 1 ms en θ + pico y bajada lineal hasta V_reset en el resto de dibujo_ms. */
  vDibujo() {
    const P = this.P, s = this.t - this.tUlt
    if (!(s >= 0 && s < P.dibujo_ms)) return this.V[0]
    const top = this.thUlt + P.pico_dibujo_mV, plano = Math.min(1, P.dibujo_ms / 2)
    return s < plano ? top : top + (P.V_reset_mV - top) * (s - plano) / (P.dibujo_ms - plano)
  }
  corrientes() {
    const P = this.P, V = this.V[0]
    return { 'cuerpo.fuga': { g_nS: P.gL_nS, I_pA: P.gL_nS * (V - P.EL_mV) }, umbral: { acom_mV: this.thAcom, disp_mV: this.thDisp,
      total_mV: this.umbralActual(), inf_mV: thetaInf(P, V) }, _v7: VERSION_V7 }
  }
}

/** Población para el gancho `full2` del motor (motor2/flybrain-real.js): mismas opciones que full2.crearPoblacion. */
function crearPoblacion(idx, param, o) {
  const lista = Array.isArray(param) ? param : idx.map(() => param)
  const neus = idx.map((i, q) => new NeuronaV7(leerParametros(lista[q]), { ...o, V0ref: Array.isArray(o.V0ref) ? o.V0ref[q] : o.V0ref }))
  return { neus, version: VERSION_V7 }
}

/** Neurona suelta para los bancos (misma interfaz que full2.crearSola, índice 0). v() devuelve el voltaje con el dibujo del disparo. */
function crearSola(param, { dt = 0.05, dtSub = 0.025, theta = 0.5, V0ref = -63, Enic = 8.9, tausExc = [1, 3, 28], tauInhI = 25 } = {}) {
  const n = new NeuronaV7(leerParametros(param), { dt, dtSub, theta, V0ref, Enic, tausExc, tauInhI }), listeners = []
  let t = 0, Iext = 0; const spikes = new Uint32Array(1), ent = { Iel: 0, Igap: 0, exc: null, inhI: 0, nCond: 0, cond: null }
  return {
    N: 1, dt, version: VERSION_V7, neurona: n, get t() { return t }, spikes,
    setCurrent(i, pA) { Iext = pA },
    run(ms) {
      const m = Math.round(ms / dt)
      for (let q = 0; q < m; q++) { const tn = t + dt; ent.Iel = Iext; const k = n.paso(ent); for (let r = 0; r < k; r++) { spikes[0]++; for (const L of listeners) L(0, tn) } t = tn }
    },
    onSpike(fn) { listeners.push(fn) }, reset() { n.reposo(); Iext = 0; t = 0; spikes[0] = 0 },
    v: () => n.vDibujo(), vDinamica: () => n.V[0], umbral: () => n.umbralActual(), corrientes: () => n.corrientes(),
    cruces: () => n.tCruces.slice(), reposoV: () => Array.from(n.Vreposo),
  }
}

module.exports = { VERSION_V7, leerParametros, thetaInf, NeuronaV7, crearPoblacion, crearSola }
