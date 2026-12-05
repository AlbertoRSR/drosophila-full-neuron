// Pendiente de la curva corriente–voltaje estacionaria de full-C (h = h∞, s = s∞): la gSello mínima que haría estable cada voltaje es −min(dI/dV).
const A = require('./ajuste.js'); const m = A.cargar({}); const v = m.par.valores
const cel = m.mod.crearPoblacion([0], m.par, { dt: 0.1, dtSub: null, tausExc: [], tauInhI: 1 }).neus[0]
const I = V => { cel.h = cel.hInf(V); cel.sa = cel.sb = cel.sInf(V); return (cel.gs + cel.gd) * (V - v.E_L_mV) - cel.gNaEf(V) * (v.E_Na_mV - V) }   // corriente saliente neta (pA)
let peor = { V: 0, g: Infinity }
for (let V = -60; V <= -35; V += 0.5) { const g = (I(V + 0.05) - I(V - 0.05)) / 0.1; if (g < peor.g) peor = { V, g }
  if (Math.abs(V + 45.5) < 0.3) console.log('pendiente a −45,3 mV:', ((I(-45.25) - I(-45.35)) / 0.1).toFixed(2), 'nS') }
console.log('pendiente más negativa:', peor.g.toFixed(2), 'nS a', peor.V, 'mV → gSello mínima para cerrar el pliegue ≈', (-peor.g).toFixed(1), 'nS')
