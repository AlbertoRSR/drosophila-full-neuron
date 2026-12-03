// motor3/ruido3.js — RUIDO SINÁPTICO DE CONDUCTANCIA en las ramas para los bancos del motor 3 (ronda 5, adenda 10 R + 10a). Ingeniero, 23/11/2026.
// Lo instala motor3/banco3.js con RUIDO3=sinaptico: sustituye en f2lib corre3C, reposo, ruidoD6 y calibrarEN (cadena.js y d7.js los llaman por L.*).
// MODELO: dos OU de media cero (fluctuación alrededor de la conductancia tónica de la red, que ya está DENTRO del pasivo medido ⚪), con la MISMA τ:
//   g_e(t) = σ_e·x_e(t) (ACh, E 0 mV), g_i(t) = σ_i·x_i(t) (GABA + glutamato, E −74 mV = E_Cl de las ramas); nS en total, repartidos por compartimento con
//   los pesos de FlyWire por transmisor (full3, motor3.ruido_sinaptico). Se sortean cada ms (como el ruido de siempre). CONDUCTANCIAS CON SIGNO: no se recortan
//   ni se reflejan (así la media no se mueve); es físico solo si la media tónica supera la fluctuación: comprobación 3σ < fuga de las ramas (fisico()).
// MALLA CONGELADA (adenda 10a; su sha es el de este archivo): τ ∈ {20, 40, 60, 80} ms × dirección θ ∈ {0; 22,5; 45; 67,5; 90}° con σ_e = σ·cos θ, σ_i = σ·sin θ
//   (θ 0 = solo ACh; θ 90 = solo GABA). La intensidad σ NO va en malla: sale de escalar la sd de D6 (lineal, como ruidoD6 de siempre) y se comprueba con una
//   segunda pasada. χ² de cada punto: autocorrelaciones de D6 a 19/38/57 ms (error 0,05 ⚪) y sd de D13 predicha (error 0,12 mV ⚪). Si el mejor cae en un
//   borde de la malla (τ 20 u 80; θ 0 o 90) se informa (borde_tau, borde_theta); ampliarla sería otra ronda.
'use strict'
const TAUS = [20, 40, 60, 80], THETAS = [0, 22.5, 45, 67.5, 90], ER = +(process.env.RUIDO3_ER || 0.05), ED13 = +(process.env.RUIDO3_ED13 || 0.12)
function instalar(L) {
  const F = L.F2, sola = (P, dtSub) => F.crearSola(P, { dt: 0.05, dtSub }), VREF = -23.55, EE = 0, EI = -74
  const sig0 = th => { const c = Math.cos(th * Math.PI / 180), s = Math.sin(th * Math.PI / 180); return 10 / (c * Math.abs(EE - VREF) + s * Math.abs(EI - VREF)) }   // ≈ 10 pA equivalentes en la meseta
  const dir = c3 => c3._ruido3 || { theta: 45 }
  const ou = (u, tau) => { const gau = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u()), a = Math.exp(-1 / tau), b = Math.sqrt(1 - a * a); let xe = gau(), xi = gau(); return () => { xe = a * xe + b * gau(); xi = a * xi + b * gau(); return [xe, xi] } }
  // corre3C: igual que f2lib (pre, equilibrio con el sello, escalón, post) con el ruido de conductancia en las ramas; sig = σ total (nS), taui = τ (ms)
  function corre3C(c3, { paso = 50, sig, taui, semilla, dur = 6000, post = 2000, pre = 8000, hasta1 = false, dtSub = 0.025, equilibrio = false }) {
    const S = sola(c3.P, dtSub); let EQ = null; if (equilibrio) { EQ = L.equilibrioSello(S, c3); pre = 2000 }
    const th = dir(c3).theta, se = sig * Math.cos(th * Math.PI / 180), si = sig * Math.sin(th * Math.PI / 180), nx = ou(L.azar(semilla * 7919), taui), Rs = c3.Rsello
    let I = 0; const ts = []; S.onSpike((i, c) => ts.push(c))
    const ms = () => { const [xe, xi] = nx(); S.setRuidoSinaptico(0, se * xe, si * xi); S.setCurrent(0, I + 1000 * (0 - S.v(0)) / Rs); S.run(1) }
    const v = [], tv = []
    for (let q = 0; q < pre; q++) { ms(); if (q >= pre - 1800) { v.push(S.v(0)); tv.push(q + 1 - pre) } }
    const t0 = S.t; I = paso
    for (let q = 0; q < dur; q++) { ms(); v.push(S.v(0)); tv.push(q + 1); if (hasta1 && ts.some(x => x > t0)) break }
    I = 0; if (!hasta1) for (let q = 0; q < post; q++) { ms(); v.push(S.v(0)); tv.push(dur + q + 1) }
    return { v, tv, sp: ts.map(x => (x - t0) / 1000), off: dur / 1000, eq: EQ } }
  function reposo(c3, { sig, taui, semilla, dtSub = 0.025, ms = 5000 }) { const S = sola(c3.P, dtSub), RL = c3._RL || (c3._RL = L.reposoLibre(c3.P))
    if (RL.elegida) { S.neurona.ponerEquilibrio(Float64Array.from(RL.elegida.V)); S.neurona.dep.set(S.neurona.depEq(Float64Array.from(RL.elegida.V))) }
    const th = dir(c3).theta, se = sig * Math.cos(th * Math.PI / 180), si = sig * Math.sin(th * Math.PI / 180), nx = ou(L.azar(semilla * 7919 + 17), taui)
    let n = 0, sv = 0, nv = 0; S.onSpike((i, c) => { if (c > ms - 2000) n++ })
    for (let q = 0; q < ms; q++) { const [xe, xi] = nx(); S.setRuidoSinaptico(0, se * xe, si * xi); S.setCurrent(0, 0); S.run(1); if (q >= ms - 2000) { sv += S.v(0); nv++ } } return { n, v: sv / nv } }
  // calibración (una corrida por modelo): malla τ × θ; en cada punto, NS semillas con σ0(θ) → sd de D6, autocorrelaciones y sd de D13; escala lineal a la sd real
  function ruidoD6(c3, { paso = 50, NS = 3, dtSub = 0.025, equilibrio = false } = {}) {
    const RM = L.real3C(), dia = [RM.D6_r19, RM.D6_r38, RM.D6_r57], d13 = RM.D13_sd_antes, fil = []
    const mide = (sig, taui, ns) => { let sd = 0, s13 = 0; const rr = [0, 0, 0]; for (let s = 1; s <= ns; s++) { const m = L.medir3C(corre3C(c3, { paso, sig, taui, semilla: 1000 + s, post: 0, dtSub, equilibrio })); sd += m.D6_sd / ns; s13 += m.D13_sd_antes / ns; [m.D6_r19, m.D6_r38, m.D6_r57].forEach((x, k) => rr[k] += x / ns) } return { sd, s13, rr } }
    for (const taui of TAUS) for (const theta of THETAS) { c3._ruido3 = { theta }; const s0 = sig0(theta), m = mide(s0, taui, NS), k = RM.D6_sd / m.sd
      const chi2 = dia.reduce((s, x, j) => s + ((x - m.rr[j]) / ER) ** 2, 0) + ((k * m.s13 - d13) / ED13) ** 2
      fil.push({ taui, theta, sig0: s0, sd: m.sd, r: m.rr, d13_pred: k * m.s13, chi2, sig: s0 * k }) }
    const best = fil.slice().sort((a, b) => a.chi2 - b.chi2)[0]; c3._ruido3 = { theta: best.theta }
    const m2 = mide(best.sig, best.taui, NS), sig = best.sig * RM.D6_sd / m2.sd
    const out = { modelo: 'conductancia sináptica (ronda 5)', taui: best.taui, sig, theta: best.theta, sigma_e_nS: sig * Math.cos(best.theta * Math.PI / 180), sigma_i_nS: sig * Math.sin(best.theta * Math.PI / 180),
      borde_tau: best.taui === TAUS[0] || best.taui === TAUS[TAUS.length - 1], borde_theta: best.theta === THETAS[0] || best.theta === THETAS[THETAS.length - 1],
      chi2: best.chi2, d13_segunda: m2.s13 * RM.D6_sd / m2.sd, filas: fil, sd2: m2.sd, real_sd: RM.D6_sd, real_D13: d13, errores: { r: ER, D13: ED13 } }
    out.fisico = fisico(c3, out); return out }
  // ¿físico? 3σ de cada conductancia (repartida) frente a la fuga de las ramas: en total y compartimento a compartimento (con σ escalado a D6 1,87, el más alto)
  function fisico(c3, rz) { const M = F.compilarModelo(c3.P), R = M.RS; let gl = 0; for (let k = 0; k < M.nc; k++) if (M.clases[k] === 'ramas') gl += M.gL[k]
    const esc = 1.87 / rz.real_sd, se = rz.sigma_e_nS * esc, si = rz.sigma_i_nS * esc; let peor = 0
    for (let k = 0; k < M.nc; k++) if (M.gL[k] > 0) peor = Math.max(peor, 3 * (R.wE[k] * se + R.wI[k] * si) / M.gL[k])
    return { fuga_ramas_nS: gl, tres_sigma_e_nS: 3 * se, tres_sigma_i_nS: 3 * si, total_ok: 3 * se < gl && 3 * si < gl, peor_compartimento_cociente: peor, veredicto: 3 * se < gl && 3 * si < gl ? 'físico (3σ < fuga de las ramas)' : 'RUIDO NO FÍSICO (3σ ≥ fuga de las ramas)' } }
  const calibrarEN = () => ({ EN: null, nota: 'ruido sináptico de conductancia (ronda 5): E_n no aplica; la dirección θ hace su papel' })
  Object.assign(L, { corre3C, reposo, ruidoD6, calibrarEN, ruido3: { TAUS, THETAS, fisico } }) }
module.exports = { instalar, TAUS, THETAS }
