// modelos/full-C/modelo.js — FAMILIA C (misión 3 bis): «árbol de sodio con soma satélite» (modelador C; plan: informes/3b/plan-C.md v2).
// Dos compartimentos: SOMA pasivo (donde está el electrodo) y ÁRBOL (todo el neuropilo, casi isopotencial) con el sodio Para de disparo.
// El umbral NO es un parámetro: sale de la disponibilidad del sodio (inactivación rápida h y lenta s, curvas medidas: Wang 2013, O'Dowd 1988).
//
//   Soma:  C_s·dV_s/dt = −(C_s/τ_m)(V_s − E_L) − g_c(V_s − V_d) + I_el + gSello(ESello − V_s)
//   Árbol: C_d·dV_d/dt = −(C_d/τ_m)(V_d − E_L) − g_c(V_d − V_s) + ḡ_Na·m∞(V_d)·[(1−p)·h·s + p]·(E_Na − V_d) + I_sin + ruido
//          dh/dt = (h∞ − h)/τ_h(V_d);  s = w_a·s_a + w_b·s_b;  ds_x/dt = (s∞ − s_x)/τ_x(V_d)
//   Disparo: despegue regenerativo del árbol (dV_d/dt ≥ dVdt_disparo y V_d ≥ V_pico) → cuenta 1; plantilla (V_d = V_espiga durante w_espiga ms; el soma la ve por g_c);
//            durante la plantilla h y s_x evolucionan con su cinética a V_espiga (ρ_h, ρ_s calculados, no libres); luego V_d = V_r.
//   Control de la elección «sodio solo en el árbol» (opcional, Na_soma_factor = 0 por defecto): sodio en el soma con la MISMA densidad
//   por área que en el árbol (× Na_soma_factor) y sus propias compuertas h_s, s_s.
//   I_gap entra con peso 0 (sin dato de uniones eléctricas en la Full; biólogo, M3B-06).
// Arranque: en el PRIMER paso (y tras reposo()) la célula se coloca en su ESTADO ESTACIONARIO con las entradas constantes de ese paso
// (I_el, gSello, ruido medio): «llevaba mucho rato así» (M3B-11). Sin azar propio: el ruido es el del banco.
// Integración: subpasos; soma y árbol con Euler exponencial (entradas fijas a mitad del subpaso); compuertas con Euler exponencial.
'use strict'
const crypto = require('crypto'), fs = require('fs')
const VERSION = 'full-C/modelo.js sha256:' + crypto.createHash('sha256').update(fs.readFileSync(__filename)).digest('hex').slice(0, 16)

const bol = (V, Vh, k) => 1 / (1 + Math.exp((V - Vh) / k))          // decreciente (inactivación); para activación se usa k < 0
// τ_h(V): interpolación en log de la tabla (ms). Wang 2013 Fig. 5D (recuperación, DmNav9-1) y 5B (entrada); a −50 mV media geométrica de
// las dos medidas (5,46 y 11,5). Extremos sin dato (⚪): −120 mV → 0,8 ms; 0 y +40 mV → 0,5 ms.
const TAUH_V = [-120, -100, -90, -80, -70, -60, -50, -45, -40, 0, 40]
const TAUH_T = [0.8, 0.96, 1.11, 1.4, 2.18, 3.3, 7.92, 7.75, 6.52, 0.5, 0.5]
function tauH(V, escala) {
  if (V <= TAUH_V[0]) return TAUH_T[0] * escala
  for (let i = 1; i < TAUH_V.length; i++) if (V <= TAUH_V[i]) {
    const f = (V - TAUH_V[i - 1]) / (TAUH_V[i] - TAUH_V[i - 1])
    return Math.exp(Math.log(TAUH_T[i - 1]) * (1 - f) + Math.log(TAUH_T[i]) * f) * escala
  }
  return TAUH_T[TAUH_T.length - 1] * escala
}

class Celula {
  constructor(p, opc) {
    this.p = p; this.dt = opc.dt
    this.nSub = Math.max(1, Math.round(opc.dt / (opc.dtSub ?? p.dtSub_ms))); this.h_ = opc.dt / this.nSub
    this.tausExc = opc.tausExc || []; this.tauInhI = opc.tauInhI || 1
    const cm = p.Cm_uF_cm2 * 0.01                                       // pF/µm²
    this.Cs = p.A_soma_um2 * cm; this.Cd = p.A_arbol_um2 * cm
    this.gs = this.Cs / p.tau_m_ms; this.gd = this.Cd / p.tau_m_ms
    const d = p.dVNa_mV
    this.Va = p.Na_act_V12_mV + d; this.ka = p.Na_act_k_mV
    this.Vh = p.Na_inact_V12_mV + d; this.kh = p.Na_inact_k_mV
    this.Vsl = p.Na_lenta_V12_mV + d; this.ksl = p.Na_lenta_k_mV
    this.tauHesc = p.tau_Na_escala
    this.tDisparos = []; this.reposo()
  }
  mInf(V) { return 1 / (1 + Math.exp(-(V - this.Va) / this.ka)) }
  hInf(V) { return bol(V, this.Vh, this.kh) }
  sInf(V) { return bol(V, this.Vsl, this.ksl) }
  // τ de la inactivación lenta (ms): de su valor de recuperación (−120 mV) a su valor de entrada (−10 mV), con un paso sigmoide centrado en
  // la curva s∞ (⚪ supuesto de forma). Wang 2013 Tabla 2 (recuperación 0,23 s y 5,1 s) y Tabla S1 (entrada 3,58 s), en segundos.
  tauS(V, rec) { const p = this.p, f = 1 / (1 + Math.exp(-(V - this.Vsl) / this.ksl)); return (rec + (p.tau_lenta_entrada_ms - rec) * f) * this.tauHesc }
  gNaEf(V) { const p = this.p, s = p.w_a * this.sa + p.w_b * this.sb; return p.gNa_nS * this.mInf(V) * ((1 - p.p_persistente) * this.h * s + p.p_persistente) }
  gNaSoma(V) { const p = this.p; if (!p.Na_soma_factor) return 0; const s = p.w_a * this.sas + p.w_b * this.sbs
    return p.gNa_nS * p.A_soma_um2 / p.A_arbol_um2 * p.Na_soma_factor * this.mInf(V) * ((1 - p.p_persistente) * this.hs * s + p.p_persistente) }
  reposo() { this.t = 0; this.tDisparos.length = 0; this.espigaHasta = -Infinity; this.porAsentar = true
    this.dVd = 0; this.Vs = this.Vd = this.p.E_L_mV; this.h = 1; this.sa = this.sb = 1; this.hs = 1; this.sas = this.sbs = 1 }
  // Estado estacionario con entradas constantes: corriente total en el árbol = 0 (bisección en V_d), soma pasivo en equilibrio.
  asentar(Iel, gS, ES, gExt, JExt) {
    const p = this.p, gc = p.g_c_nS
    const fAt = Vd => {
      this.h = this.hInf(Vd); this.sa = this.sb = this.sInf(Vd)
      let Vs = (this.gs * p.E_L_mV + gc * Vd + Iel + gS * ES) / (this.gs + gc + gS)
      if (p.Na_soma_factor) for (let it = 0; it < 30; it++) { this.hs = this.hInf(Vs); this.sas = this.sbs = this.sInf(Vs); const g = this.gNaSoma(Vs)
        Vs = (this.gs * p.E_L_mV + gc * Vd + Iel + gS * ES + g * p.E_Na_mV) / (this.gs + gc + gS + g) }
      return { I: -this.gd * (Vd - p.E_L_mV) - gc * (Vd - Vs) + this.gNaEf(Vd) * (p.E_Na_mV - Vd) + JExt - gExt * Vd, Vs }
    }
    // Con el sodio puede haber varias raíces: se toma la MÁS BAJA en la que la corriente pasa de entrante a saliente (estable).
    let a = -130, b = null
    for (let V = -130; V <= 60; V += 0.25) { if (fAt(V).I <= 0) { b = V; break } a = V }
    if (b === null) { this.Vd = 60; this.Vs = fAt(60).Vs; this.porAsentar = false; return }
    for (let i = 0; i < 60; i++) { const m = 0.5 * (a + b); if (fAt(m).I > 0) a = m; else b = m }
    const Vd = 0.5 * (a + b), r = fAt(Vd); this.Vd = Vd; this.Vs = r.Vs; this.porAsentar = false
  }
  paso(ent) {
    const p = this.p, hh = this.h_, nE = ent.exc ? ent.exc.length : 0, gc = p.g_c_nS
    const Iel = ent.Iel || 0, gS = ent.gSello || 0, ES = ent.ESello || 0
    if (this.porAsentar) {
      let g0 = 0, J0 = 0; if (ent.ruido) { g0 = ent.ruido.ge + ent.ruido.gi; J0 = ent.ruido.ge * ent.ruido.Ee + ent.ruido.gi * ent.ruido.Ei }
      this.asentar(Iel, gS, ES, g0, J0)
    }
    let k = 0
    for (let s = 0; s < this.nSub; s++) {
      const tm = (s + 0.5) * hh, tAbs = this.t + s * hh
      // entradas en el árbol (sinapsis y ruido del banco); I_gap con peso 0
      let Gx = 0, Jx = (ent.inhI ? ent.inhI * Math.exp(-tm / this.tauInhI) : 0)
      for (let j = 0; j < nE; j++) Jx += ent.exc[j] * Math.exp(-tm / this.tausExc[j])
      for (let q = 0; q < (ent.nCond || 0); q++) { const g = ent.cond[3 * q] * Math.exp(-tm / ent.cond[3 * q + 1]); Gx += g; Jx += g * ent.cond[3 * q + 2] }
      if (ent.ruido) { Gx += ent.ruido.ge + ent.ruido.gi; Jx += ent.ruido.ge * ent.ruido.Ee + ent.ruido.gi * ent.ruido.Ei }
      // soma y árbol ACOPLADOS (como full-C2, M3B-24): Euler implícito de 2×2 con las conductancias congeladas y corrección del sodio del
      // árbol en el punto medio. El sodio del soma (solo en el control, Na_soma_factor > 0) se congela al principio del subpaso.
      const gNs = this.gNaSoma(this.Vs), Gs = this.gs + gc + gS + gNs, Js = this.gs * p.E_L_mV + Iel + gS * ES + gNs * p.E_Na_mV
      if (tAbs < this.espigaHasta) {                                       // plantilla del disparo: V_d fijo; soma implícito
        this.Vd = p.V_espiga_mV
        this.Vs = (this.Cs / hh * this.Vs + Js + gc * this.Vd) / (this.Cs / hh + Gs)
      } else {
        if (this.espigaHasta > -Infinity && tAbs - hh < this.espigaHasta) { this.Vd = p.V_r_mV }   // fin de la plantilla
        const V0 = this.Vd, Vs0 = this.Vs
        const resolver = gNa => { const Gd = this.gd + gc + gNa + Gx, Jd = this.gd * p.E_L_mV + gNa * p.E_Na_mV + Jx
          const a11 = this.Cs / hh + Gs, a22 = this.Cd / hh + Gd, b1 = this.Cs / hh * Vs0 + Js, b2 = this.Cd / hh * V0 + Jd, det = a11 * a22 - gc * gc
          return [(b1 * a22 + gc * b2) / det, (a11 * b2 + gc * b1) / det] }
        let [vs1, vd1] = resolver(this.gNaEf(V0))
        ;[vs1, vd1] = resolver(this.gNaEf(0.5 * (V0 + vd1)))
        this.Vs = vs1; this.Vd = vd1
        this.dVd = (this.Vd - V0) / hh
      }
      if (p.Na_soma_factor) { const W = this.Vs; this.hs = this.hInf(W) + (this.hs - this.hInf(W)) * Math.exp(-hh / tauH(W, this.tauHesc)); const si = this.sInf(W)
        this.sas = si + (this.sas - si) * Math.exp(-hh / this.tauS(W, p.tau_lenta_rec_a_ms)); this.sbs = si + (this.sbs - si) * Math.exp(-hh / this.tauS(W, p.tau_lenta_rec_b_ms)) }
      // compuertas (Euler exponencial)
      const V = this.Vd
      const th = tauH(V, this.tauHesc); this.h = this.hInf(V) + (this.h - this.hInf(V)) * Math.exp(-hh / th)
      const si = this.sInf(V)
      this.sa = si + (this.sa - si) * Math.exp(-hh / this.tauS(V, p.tau_lenta_rec_a_ms))
      this.sb = si + (this.sb - si) * Math.exp(-hh / this.tauS(V, p.tau_lenta_rec_b_ms))
      // disparo = despegue regenerativo del árbol: dV_d/dt ≥ umbral de pendiente (y V_d por encima de V_pico, que solo excluye artefactos)
      if (tAbs >= this.espigaHasta && this.Vd >= p.V_pico_mV && (this.dVd >= p.dVdt_disparo_mV_ms || this.Vd >= p.V_techo_mV)) {
        k++; this.tDisparos.push(tAbs + hh); this.espigaHasta = tAbs + hh + p.w_espiga_ms; this.Vd = p.V_espiga_mV
      }
    }
    this.t += this.dt
    if (this.tDisparos.length > 4096) this.tDisparos.splice(0, 2048)
    return k
  }
  v() { return this.Vs }
  vRamas() { return this.Vd }
  vZona() { return this.Vd }
  describir() { return { nombre: 'full-C', familia: 'C (libre)', compartimentos: 2, variables: ['V_s', 'V_d', 'h', 's_a', 's_b'],
    disparo: 'dV_d/dt ≥ dVdt_disparo → plantilla y V_r; umbral emergente de m∞·h·s (Para)', subpaso_ms: this.h_, arranque: 'estado estacionario en el primer paso con sus entradas',
    asentar_ms: 0, version: VERSION } }
}

module.exports = {
  nombre: 'full-C',
  crearPoblacion(idx, parametros, opc) {
    const p = parametros.valores
    return { neus: idx.map(() => new Celula(p, opc)), version: VERSION }
  },
}
