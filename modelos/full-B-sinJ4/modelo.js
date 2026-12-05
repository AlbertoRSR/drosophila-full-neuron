// modelos/full-B/modelo.js — FAMILIA B (misión 3 bis, Fase 2; modelador B, 04/12/2026). Contrato: modelos/CONTRATO.md.
// La Full reducida: soma pasivo + árbol (dos compartimentos, membrana uniforme) con un integra-y-dispara exponencial (EIF) cuyo umbral es
// la DISPONIBILIDAD DEL SODIO (Platkiewicz y Brette 2010): θ = VT − ΔT·ln(s·(p + (1 − p)·h)), h = inactivación rápida, s = lenta, p = persistente.
// Variantes (parametros.valores.variante):
//   'B2d' (candidato): el término exponencial en el ÁRBOL (zona de disparo en las ramas); soma pasivo.
//   'B2s'            : el término exponencial en el SOMA; árbol pasivo.
//   'B1'  (diagnóstico): un solo compartimento (soma + árbol juntos).
// Ecuaciones (B2):
//   Cs·dVs/dt = −Gs(Vs − EL) + Gc(Vd − Vs) + Iel + gSello(ESello − Vs) [+ EIF si B2s]
//   Cd·dVd/dt = −Gd(Vd − EL) + Gc(Vs − Vd) + I_sin + I_ruido            [+ EIF si B2d]
//   θ = VT − ΔT·ln(s·(p + (1 − p)·h))  (v2: la inactivación lenta afecta a todo el canal, incluida la parte persistente)
//   EIF = G_comp·ΔT·exp((V − θ)/ΔT);  τh(V)·dh/dt = h∞(V − Δ_Na) − h;  τs(V)·ds/dt = s∞(V − Δ_Na) − s  (V del compartimento que dispara)
//   Disparo: V ≥ Vcut → V = Vpico durante tpico, después Vr hasta tref (caricatura de la repolarización; h y s quietos durante el disparo),
//            y s ← (1 − δ)·s (fracción del sodio que entra en inactivación LENTA con cada disparo; pieza puesta por J4: depende_de_J4).
//   Cs = área_soma·Cm, Cd = área_árbol·Cm (FlyWire, por célula); Gs = Cs/τm, Gd = Cd/τm (membrana uniforme); Gc = γ·Gd.
// Entradas: el electrodo y el sello en el SOMA; sinapsis y ruido del banco en el ÁRBOL (B1: todo en el único compartimento).
// La unión eléctrica (Igap) se multiplica por factor_gap = 0 (sin dato en la Full; firma del biólogo).
// Arranque en ESTADO ESTACIONARIO calculado (Newton sobre Vs, Vd con h = h∞, s = s∞): asentar_ms = 0 (M3B-11).
// Integración (v3, 04/12, tras fallar el paso a la mitad): subpasos de dtSub ms con Runge-Kutta 4 sobre (Vs, Vd, h, s) y entradas fijas en el
// subpaso; el subpaso se parte en el instante del disparo (cruce de Vcut, interpolado) y en el final exacto del pico y del refractario.
'use strict'
const crypto = require('crypto'), fs = require('fs')
const VERSION = 'full-B-sinJ4/modelo.js sha256:' + crypto.createHash('sha256').update(fs.readFileSync(__filename)).digest('hex').slice(0, 16)
const boltz = (V, Vh, k) => 1 / (1 + Math.exp((V - Vh) / k))

/** τ por interpolación lineal de ln τ entre puntos [V, τ] (ordenados por V); fuera, el extremo. */
function tauInterp(pts) {
  const xs = pts.map(p => p[0]), ls = pts.map(p => Math.log(p[1]))
  return V => {
    if (V <= xs[0]) return Math.exp(ls[0]); const n = xs.length; if (V >= xs[n - 1]) return Math.exp(ls[n - 1])
    let i = 0; while (V > xs[i + 1]) i++
    const f = (V - xs[i]) / (xs[i + 1] - xs[i]); return Math.exp(ls[i] + f * (ls[i + 1] - ls[i]))
  }
}

class Celula {
  constructor(p, opc, cel) {
    this.p = p; this.dt = opc.dt
    this.nSub = Math.max(1, Math.round(opc.dt / (opc.dtSub ?? p.dtSub_ms))); this.hs = opc.dt / this.nSub
    this.tausExc = opc.tausExc; this.tauInhI = opc.tauInhI
    const ar = (p.areas_um2 && cel && p.areas_um2[String(cel.indice_cerebro)]) || p.areas_um2_media   // [soma, árbol] µm²
    const cm = p.Cm_uF_cm2 * 0.01                                                                  // pF/µm² (1 µF/cm² = 0,01 pF/µm²)
    this.uno = p.variante === 'B1'
    if (this.uno) { this.C = (ar[0] + ar[1]) * cm; this.G = this.C / p.tau_m_ms }                   // nS (pF/ms)
    else { this.Cs = ar[0] * cm; this.Cd = ar[1] * cm; this.Gs = this.Cs / p.tau_m_ms; this.Gd = this.Cd / p.tau_m_ms; this.Gc = p.gamma * this.Gd }
    this.enSoma = p.variante === 'B2s'
    this.tauH = tauInterp(p.tau_h_puntos_ms.map(([V, t]) => [V + p.dNa_mV, t * p.factor_tau]))
    this.tauS = tauInterp(p.tau_s_puntos_ms.map(([V, t]) => [V + p.dNa_mV, t * p.factor_tau]))
    this.Vr = p.Vr_mV ?? p.EL_mV
    this.tDisparos = []; this.t = 0; this.reposo()
  }
  hInf(V) { return boltz(V, this.p.h_V12_mV + this.p.dNa_mV, this.p.h_k_mV) }
  sInf(V) { return this.p.con_lenta ? boltz(V, this.p.s_V12_mV + this.p.dNa_mV, this.p.s_k_mV) : 1 }
  theta(h, s) { const p = this.p; return p.VT_mV - p.dT_mV * Math.log(p.lenta_forma === 'solo_transitoria' ? p.p_persist + (1 - p.p_persist) * h * s : s * (p.p_persist + (1 - p.p_persist) * h)) }   // la inactivación lenta es del canal entero (también de su parte persistente)
  eif(V, G, h, s) { const p = this.p, x = Math.min((V - this.theta(h, s)) / p.dT_mV, 30); return G * p.dT_mV * Math.exp(x) }
  /** Estado estacionario sin entradas: Newton sobre (Vs, Vd) con h = h∞, s = s∞ del compartimento que dispara. */
  reposo() {
    const p = this.p
    const F = this.uno
      ? v => [-this.G * (v[0] - p.EL_mV) + this.eif(v[0], this.G, this.hInf(v[0]), this.sInf(v[0]))]
      : v => { const [Vs, Vd] = v, Ve = this.enSoma ? Vs : Vd, hh = this.hInf(Ve), ss = this.sInf(Ve)
          return [-this.Gs * (Vs - p.EL_mV) + this.Gc * (Vd - Vs) + (this.enSoma ? this.eif(Vs, this.Gs, hh, ss) : 0),
                  -this.Gd * (Vd - p.EL_mV) + this.Gc * (Vs - Vd) + (this.enSoma ? 0 : this.eif(Vd, this.Gd, hh, ss))] }
    let v = this.uno ? [p.EL_mV] : [p.EL_mV, p.EL_mV]
    for (let it = 0; it < 60; it++) {
      const f = F(v), n = v.length, J = []
      for (let j = 0; j < n; j++) { const w = v.slice(); w[j] += 1e-4; const g = F(w); J.push(g.map((x, i) => (x - f[i]) / 1e-4)) }   // J[j][i] = ∂F_i/∂v_j
      let d
      if (n === 1) d = [-f[0] / J[0][0]]
      else { const a = J[0][0], b = J[1][0], c = J[0][1], e = J[1][1], det = a * e - b * c; d = [-(e * f[0] - b * f[1]) / det, -(-c * f[0] + a * f[1]) / det] }
      v = v.map((x, i) => x + Math.max(-2, Math.min(2, d[i])))
      if (Math.max(...d.map(Math.abs)) < 1e-9) break
    }
    if (this.uno) { this.V = v[0] } else { this.Vs = v[0]; this.Vd = v[1] }
    const Ve = this.uno ? v[0] : (this.enSoma ? v[0] : v[1])
    this.h = this.hInf(Ve); this.s = this.sInf(Ve); this.Vss = v.slice()
    this.fase = 0; this.hasta = -Infinity; this.t = 0; this.tDisparos.length = 0
  }
  /** Derivadas con entradas fijas; y = [Vs, Vd, h, s] (B1: [V, h, s]); con fijo, el compartimento que dispara y h, s no cambian. */
  deriv(y, Gsyn, Jsyn, gS, Jel, fijo) {
    const p = this.p
    if (this.uno) { const [V, h, s] = y; if (fijo) return [0, 0, 0]
      return [(-this.G * (V - p.EL_mV) + this.eif(V, this.G, h, s) - (Gsyn + gS) * V + Jsyn + Jel) / this.C, (this.hInf(V) - h) / this.tauH(V), p.con_lenta ? (this.sInf(V) - s) / this.tauS(V) : 0] }
    const [Vs, Vd, h, s] = y, Ve = this.enSoma ? Vs : Vd
    const dVs = (this.enSoma && fijo) ? 0 : (-this.Gs * (Vs - p.EL_mV) + this.Gc * (Vd - Vs) - gS * Vs + Jel + (this.enSoma ? this.eif(Vs, this.Gs, h, s) : 0)) / this.Cs
    const dVd = (!this.enSoma && fijo) ? 0 : (-this.Gd * (Vd - p.EL_mV) + this.Gc * (Vs - Vd) - Gsyn * Vd + Jsyn + (this.enSoma ? 0 : this.eif(Vd, this.Gd, h, s))) / this.Cd
    if (fijo) return [dVs, dVd, 0, 0]
    return [dVs, dVd, (this.hInf(Ve) - h) / this.tauH(Ve), p.con_lenta ? (this.sInf(Ve) - s) / this.tauS(Ve) : 0]
  }
  /** Avanza dur ms (Runge-Kutta 4) con entradas fijas; el exponente del EIF está acotado en eif(). */
  integrar(dur, Gsyn, Jsyn, gS, Jel, fijo) {
    if (dur <= 0) return
    const y = this.uno ? [this.V, this.h, this.s] : [this.Vs, this.Vd, this.h, this.s], f = x => this.deriv(x, Gsyn, Jsyn, gS, Jel, fijo)
    const sum = (a, b, c) => a.map((x, i) => x + c * b[i])
    const k1 = f(y), k2 = f(sum(y, k1, dur / 2)), k3 = f(sum(y, k2, dur / 2)), k4 = f(sum(y, k3, dur))
    const n = y.map((x, i) => x + dur / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]))
    if (this.uno) [this.V, this.h, this.s] = n; else [this.Vs, this.Vd, this.h, this.s] = n
  }
  paso(ent) {
    const p = this.p, hs = this.hs, nE = ent.exc ? ent.exc.length : 0
    let k = 0
    for (let q = 0; q < this.nSub; q++) {
      const tm = (q + 0.5) * hs, tAbs = this.t + q * hs
      let Gsyn = 0, Jsyn = (ent.Igap || 0) * p.factor_gap
      for (let j = 0; j < nE; j++) Jsyn += ent.exc[j] * Math.exp(-tm / this.tausExc[j])
      if (ent.inhI) Jsyn += ent.inhI * Math.exp(-tm / this.tauInhI)
      for (let c = 0; c < (ent.nCond || 0); c++) { const g = ent.cond[3 * c] * Math.exp(-tm / ent.cond[3 * c + 1]); Gsyn += g; Jsyn += g * ent.cond[3 * c + 2] }
      if (ent.ruido) { Gsyn += ent.ruido.ge + ent.ruido.gi; Jsyn += ent.ruido.ge * ent.ruido.Ee + ent.ruido.gi * ent.ruido.Ei }
      const gS = ent.gSello || 0, Jel = (ent.Iel || 0) + gS * (ent.ESello || 0)
      // v3 (paso a la mitad): el subpaso se parte en los instantes exactos del disparo (interpolado) y del final del pico y del refractario
      let tL = tAbs, resto = hs
      for (let guarda = 0; resto > 1e-12 && guarda < 8; guarda++) {
        if (this.fase) {
          const dur = Math.min(resto, Math.max(0, this.hasta - tL)); this.integrar(dur, Gsyn, Jsyn, gS, Jel, true); tL += dur; resto -= dur
          if (tL >= this.hasta - 1e-12) { if (this.fase === 1) { this.fase = 2; this.hasta += p.tref_ms - p.tpico_ms; this.setVe(this.Vr) } else this.fase = 0 }
        } else {
          const guardado = this.uno ? [this.V, this.h, this.s] : [this.Vs, this.Vd, this.h, this.s], V0 = this.ve()
          this.integrar(resto, Gsyn, Jsyn, gS, Jel, false)
          const V1 = this.ve()
          if (V1 < p.Vcut_mV) { tL += resto; resto = 0; break }
          // disparo: se vuelve atrás y se integra solo hasta el cruce (interpolación lineal)
          const f = Math.max(0, Math.min(1, (p.Vcut_mV - V0) / (V1 - V0))), d1 = f * resto
          if (this.uno) [this.V, this.h, this.s] = guardado; else [this.Vs, this.Vd, this.h, this.s] = guardado
          this.integrar(d1, Gsyn, Jsyn, gS, Jel, false); tL += d1; resto -= d1
          k++; this.tDisparos.push(tL); this.s *= (1 - p.delta)
          this.fase = 1; this.hasta = tL + p.tpico_ms; this.setVe(p.Vpico_mV)
        }
      }
    }
    this.t += this.dt
    if (this.tDisparos.length > 4096) this.tDisparos.splice(0, 2048)
    return k
  }
  ve() { return this.uno ? this.V : (this.enSoma ? this.Vs : this.Vd) }
  setVe(x) { if (this.uno) this.V = x; else if (this.enSoma) this.Vs = x; else this.Vd = x }
  v() { return this.uno ? this.V : this.Vs }
  vRamas() { return this.uno ? this.V : this.Vd }
  vZona() { return this.ve() }
  describir() {
    const p = this.p
    return { nombre: 'full-B-sinJ4', familia: 'B (reducida)', variante: p.variante, compartimentos: this.uno ? 1 : 2,
      zona_de_disparo: this.uno ? 'único compartimento' : (this.enSoma ? 'soma' : 'árbol'),
      variables: this.uno ? ['V', 'h', 's'] : ['Vs', 'Vd', 'h', 's'], subpaso_ms: this.hs, asentar_ms: 0, estado_inicial: 'estacionario calculado (Newton)',
      reposo_mV: this.Vss, C_pF: this.uno ? this.C : [this.Cs, this.Cd], G_nS: this.uno ? this.G : [this.Gs, this.Gd, this.Gc], version: VERSION }
  }
}

module.exports = {
  nombre: 'full-B-sinJ4',
  crearPoblacion(idx, parametros, opc) {
    const p = parametros.valores
    return { neus: idx.map(i => new Celula(p, opc, opc.celulas ? opc.celulas[i] : null)), version: VERSION }
  },
}
