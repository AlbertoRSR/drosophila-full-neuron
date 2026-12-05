// Cuenta previa para C2 (sin simular): ¿qué conductancia de potasio sostenido (tipo Shab; Peng y Wu 2007 Tabla 3: V½ ≈ −15 mV) cierra el pliegue de full-C?
// Curva estacionaria del árbol + soma con los valores de C1 y I_K = gK·n∞(V)·(V − E_K); E_K = 25,4·ln(3/140) = −97,6 mV (soluciones de Barth-Maron).
const A = require('./ajuste.js'); const m = A.cargar({}); const v = m.par.valores
const cel = m.mod.crearPoblacion([0], m.par, { dt: 0.1, dtSub: null, tausExc: [], tauInhI: 1 }).neus[0]
const EK = 25.4 * Math.log(3 / 140)
const IC1 = V => { cel.h = cel.hInf(V); cel.sa = cel.sb = cel.sInf(V); return (cel.gs + cel.gd) * (V - v.E_L_mV) - cel.gNaEf(V) * (v.E_Na_mV - V) }
console.log('E_K =', EK.toFixed(1), 'mV')
for (const V12 of [-19, -15, -11]) for (const k of [8, 12, 16]) {
  const n = V => 1 / (1 + Math.exp(-(V - V12) / k))
  let gmin = null
  for (let gK = 0; gK <= 400; gK += 2) {
    const I = V => IC1(V) + gK * n(V) * (V - EK)
    let ok = true; for (let V = -70; V <= -38; V += 0.25) if ((I(V + 0.05) - I(V - 0.05)) / 0.1 <= 0) { ok = false; break }
    if (ok) { gmin = gK; break }
  }
  console.log(`V½ ${V12} k ${k}: gK mínima para curva monótona en −70…−38 mV = ${gmin} nS` + (gmin ? `  (n∞(−45) = ${n(-45).toFixed(3)}, corriente K a −45 = ${(gmin * n(-45) * (-45 - EK)).toFixed(0)} pA)` : ''))
}
