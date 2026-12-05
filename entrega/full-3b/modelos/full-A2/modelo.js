// modelos/full-A/modelo.js — FAMILIA A: la Full biofísica rehecha desde la biología (misión 3 bis, Fase 2; modelador A).
// Contrato: modelos/CONTRATO.md. Sentido físico de cada término: LEEME.md. Origen de cada número: parametros.json.
//
// Geometría: 4 compartimentos en cadena sacados del árbol real de FlyWire (Full 7178; cuentas/reducido.py, 6 grupos con los 3 primeros fundidos
// porque en el árbol son isopotenciales): 0 = soma + neurita + tronco (donde está el electrodo y, de partida, el sodio), 1–3 = árbol
// proximal → distal. Membrana pasiva común (Rm, Cm) en todos; acoplamientos axiales fijados por el árbol (no libres).
//   C_i dV_i/dt = gL_i (E_fuga − V_i) + Σ_j gax_ij (V_j − V_i) + I_Na,i + I_Kdr,i + I_entradas,i
//   I_Na = gNa_i · m³ · ((1 − p)·h + p) · s · (E_Na − V)         (Para, variante DmNav22; p = fracción persistente; s = inactivación lenta)
//   I_Kdr = gK_i · n⁴ · (E_K − V)                                 (Shab, corriente sostenida IP)
//   compuertas x: dx/dt = (x∞(V) − x)/τx(V) (Rush-Larsen); V: Euler implícito con la matriz de la cadena (estable con subpaso dtSub).
// Entradas: Iel, gSello/ESello (electrodo) en el compartimento 0; sinápticas, ruido del banco y unión eléctrica, repartidas en el árbol (1–3)
// según su área (las sinapsis de la Full están en el neuropilo: Barth-Maron 2023, F2–F3 de mecanismos.md).
// Disparo: el voltaje del compartimento 0 cruza −20 mV hacia arriba (se rearma por debajo de −35 mV).
// Arranque: crearPoblacion y reposo() ponen la célula en su ESTADO ESTACIONARIO calculado sin entradas (M3B-11).
'use strict'
const crypto = require('crypto'), fs = require('fs')
const VERSION = 'full-A2/modelo.js sha256:' + crypto.createHash('sha256').update(fs.readFileSync(__filename)).digest('hex').slice(0, 16)

const bolt = (V, V12, k) => 1 / (1 + Math.exp((V - V12) / k))   // decreciente si k > 0 (inactivación); creciente con k < 0

function cinetica(p) {
  const q = p.Na, K = p.Kdr, eT = p.escala_tau_Na ?? 1, eK = p.escala_tau_K ?? 1
  return {
    mInf: V => Math.cbrt(bolt(V, q.act_V12, -q.act_k)),
    tauM: V => eT * (q.tau_m_min + q.tau_m_amp * Math.exp(-(((V - q.tau_m_V) / q.tau_m_ancho) ** 2))),
    hInf: V => bolt(V, q.inr_V12, q.inr_k),
    tauH: V => eT * (q.tau_h.c + q.tau_h.d / (Math.exp((V - q.tau_h.Vp) / q.tau_h.k1) + Math.exp(-(V - q.tau_h.Vp) / q.tau_h.k2))),
    sInf: V => (Number.isFinite(q.s_fija) ? q.s_fija : bolt(V, q.inl_V12, q.inl_k)),   // s_fija: solo para el control de quitar y poner
    tauS: V => eT * (q.tau_s_hip + (q.tau_s_dep - q.tau_s_hip) / (1 + Math.exp(-(V - q.inl_V12) / q.inl_k))),
    nInf: V => Math.pow(bolt(V, K.act_V12, -K.act_k), 0.25),
    tauN: V => eK * (K.tau_n_min + K.tau_n_amp * Math.exp(-(((V - K.tau_n_V) / K.tau_n_ancho) ** 2))),
    // potasio A (P7b; solo si p.KA y gA_nS > 0): a³·b
    aInf: V => p.KA ? Math.cbrt(bolt(V, p.KA.act_V12, -p.KA.act_k)) : 0,
    tauA: V => p.KA ? eK * p.KA.tau_a_ms : 1,
    bInf: V => p.KA ? bolt(V, p.KA.inact_V12, p.KA.inact_k) : 0,
    tauB: V => p.KA ? eK * (p.KA.tau_b_dep_ms + (p.KA.tau_b_hip_ms - p.KA.tau_b_dep_ms) * bolt(V, p.KA.inact_V12, p.KA.inact_k)) : 1,
  }
}

class Celula {
  constructor(p, opc) {
    this.p = p; this.dt = opc.dt
    this.nSub = Math.max(1, Math.round(opc.dt / (opc.dtSub ?? p.dtSub_ms))); this.h = opc.dt / this.nSub
    this.tausExc = opc.tausExc || []; this.tauInhI = opc.tauInhI || 1
    const n = p.areas_um2.length; this.n = n
    const Acm2 = p.areas_um2.map(a => a * 1e-8)
    this.C = Acm2.map(a => a * p.Cm_uF_cm2 * 1e6)                 // pF
    this.gL = Acm2.map(a => a / (p.Rm_kohm_cm2 * 1e3) * 1e9)         // nS
    this.gax = p.g_axial_nS.slice()
    // dónde están los canales: 'soma' = todo en el compartimento 0; 'uniforme' = misma densidad en los 4
    const Atot = p.areas_um2.reduce((s, x) => s + x, 0)
    const reparto = p.sitio_Na === 'uniforme' ? p.areas_um2.map(a => a / Atot) : p.areas_um2.map((_, i) => (i === 0 ? 1 : 0))
    this.gNa = reparto.map(f => f * p.gNa_nS); this.gK = reparto.map(f => f * p.gKdr_nS); this.gA = reparto.map(f => f * (p.gA_nS || 0))
    const Aarbol = p.areas_um2.slice(1).reduce((s, x) => s + x, 0)
    this.fSyn = p.areas_um2.map((a, i) => (i === 0 ? 0 : a / Aarbol))   // reparto de las entradas sinápticas en el árbol
    this.k = cinetica(p)
    this.V = new Float64Array(n); this.m = new Float64Array(n); this.hh = new Float64Array(n); this.s = new Float64Array(n); this.nn = new Float64Array(n); this.aa = new Float64Array(n); this.bb = new Float64Array(n)
    this.tDisparos = []; this.t = 0; this.armado = true
    this.reposo()
  }
  /** Estado estacionario sin entradas: punto fijo amortiguado de V con las compuertas en su valor de equilibrio. */
  estacionario(Iel = 0, gS = 0, ES = 0) {
    const p = this.p, k = this.k, n = this.n, V = new Float64Array(n).fill(p.E_fuga_mV)
    for (let it = 0; it < 4000; it++) {
      let dmax = 0
      for (let i = 0; i < n; i++) {
        const m = k.mInf(V[i]), h = k.hInf(V[i]), s = k.sInf(V[i]), nn = k.nInf(V[i])
        const gna = this.gNa[i] * m * m * m * ((1 - p.Na.p_persistente) * h + p.Na.p_persistente) * s, gk = this.gK[i] * nn ** 4 + this.gA[i] * k.aInf(V[i]) ** 3 * k.bInf(V[i])
        let G = this.gL[i] + gna + gk, J = this.gL[i] * p.E_fuga_mV + gna * p.E_Na_mV + gk * p.E_K_mV
        if (i > 0) { G += this.gax[i - 1]; J += this.gax[i - 1] * V[i - 1] }
        if (i < n - 1) { G += this.gax[i]; J += this.gax[i] * V[i + 1] }
        if (i === 0) { G += gS; J += gS * ES + Iel }
        const nv = J / G, d = nv - V[i]; V[i] += 0.5 * d; dmax = Math.max(dmax, Math.abs(d))
      }
      if (dmax < 1e-9) break
    }
    return V
  }
  reposo() {
    const V = this.estacionario(), k = this.k
    for (let i = 0; i < this.n; i++) { this.V[i] = V[i]; this.m[i] = k.mInf(V[i]); this.hh[i] = k.hInf(V[i]); this.s[i] = k.sInf(V[i]); this.nn[i] = k.nInf(V[i]); this.aa[i] = k.aInf(V[i]); this.bb[i] = k.bInf(V[i]) }
    this.t = 0; this.tDisparos.length = 0; this.armado = true
  }
  paso(ent) {
    const p = this.p, h = this.h, n = this.n, k = this.k, Vv = this.V, pp = p.Na.p_persistente
    const nE = ent.exc ? ent.exc.length : 0
    const a = new Float64Array(n), b = new Float64Array(n), c = new Float64Array(n), d = new Float64Array(n)
    let nd = 0
    for (let st = 0; st < this.nSub; st++) {
      const tm = (st + 0.5) * h   // mitad del subpaso, dentro del paso del banco
      // entradas sinápticas del paso (corriente y conductancia), para repartir en el árbol
      let Isyn = (ent.Igap || 0), Gsyn = 0, Jsyn = 0
      for (let j = 0; j < nE; j++) Isyn += ent.exc[j] * Math.exp(-tm / this.tausExc[j])
      if (ent.inhI) Isyn += ent.inhI * Math.exp(-tm / this.tauInhI)
      for (let q = 0; q < (ent.nCond || 0); q++) { const g = ent.cond[3 * q] * Math.exp(-tm / ent.cond[3 * q + 1]); Gsyn += g; Jsyn += g * ent.cond[3 * q + 2] }
      if (ent.ruido) { Gsyn += ent.ruido.ge + ent.ruido.gi; Jsyn += ent.ruido.ge * ent.ruido.Ee + ent.ruido.gi * ent.ruido.Ei }
      for (let i = 0; i < n; i++) {
        const V = Vv[i]
        // compuertas (Rush-Larsen)
        this.m[i] = k.mInf(V) + (this.m[i] - k.mInf(V)) * Math.exp(-h / k.tauM(V))
        this.hh[i] = k.hInf(V) + (this.hh[i] - k.hInf(V)) * Math.exp(-h / k.tauH(V))
        this.s[i] = k.sInf(V) + (this.s[i] - k.sInf(V)) * Math.exp(-h / k.tauS(V))
        this.nn[i] = k.nInf(V) + (this.nn[i] - k.nInf(V)) * Math.exp(-h / k.tauN(V))
        if (this.gA[i]) { this.aa[i] = k.aInf(V) + (this.aa[i] - k.aInf(V)) * Math.exp(-h / k.tauA(V)); this.bb[i] = k.bInf(V) + (this.bb[i] - k.bInf(V)) * Math.exp(-h / k.tauB(V)) }
        const m = this.m[i]
        const gna = this.gNa[i] * m * m * m * ((1 - pp) * this.hh[i] + pp) * this.s[i], gk = this.gK[i] * this.nn[i] ** 4 + this.gA[i] * this.aa[i] ** 3 * this.bb[i]
        let G = this.gL[i] + gna + gk + this.fSyn[i] * Gsyn
        let J = this.gL[i] * p.E_fuga_mV + gna * p.E_Na_mV + gk * p.E_K_mV + this.fSyn[i] * (Isyn + Jsyn)
        if (i === 0) { G += ent.gSello || 0; J += (ent.gSello || 0) * (ent.ESello || 0) + (ent.Iel || 0) }
        // fila i: (C/h + G + gax) V_i − gax V_j = C/h V_i,viejo + J
        a[i] = i > 0 ? -this.gax[i - 1] : 0; c[i] = i < n - 1 ? -this.gax[i] : 0
        b[i] = this.C[i] / h + G - a[i] - c[i]; d[i] = this.C[i] / h * V + J
      }
      // Thomas
      for (let i = 1; i < n; i++) { const w = a[i] / b[i - 1]; b[i] -= w * c[i - 1]; d[i] -= w * d[i - 1] }
      Vv[n - 1] = d[n - 1] / b[n - 1]
      for (let i = n - 2; i >= 0; i--) Vv[i] = (d[i] - c[i] * Vv[i + 1]) / b[i]
      const v0 = Vv[0]
      if (this.armado && v0 >= p.umbral_disparo_mV) { nd++; this.tDisparos.push(this.t + (st + 1) * h); this.armado = false }
      else if (!this.armado && v0 < p.rearme_mV) this.armado = true
    }
    this.t += this.dt
    if (this.tDisparos.length > 4096) this.tDisparos.splice(0, 2048)
    return nd
  }
  v() { return this.V[0] }
  vZona() { return this.V[0] }
  vRamas() { return this.V[this.n - 1] }
  describir() {
    return { nombre: 'full-A2', familia: 'A (biofísica)', compartimentos: this.n, sitio_Na: this.p.sitio_Na,
      variables: ['V×4', 'm', 'h', 's (inactivación lenta del Na)', 'n', 'a, b (potasio A, si gA > 0)'], gA_nS: this.p.gA_nS || 0, subpaso_ms: this.h, version: VERSION }
  }
}

module.exports = {
  nombre: 'full-A2',
  crearPoblacion(idx, parametros, opc) {
    const p = parametros.valores
    return { neus: idx.map(() => new Celula(p, opc)), version: VERSION }
  },
  _Celula: Celula,
}
