// Jacobiano numérico del modelo full-A en su estado estacionario (sin entradas, o con Iel/gSello dados). Estado: V×4, m×4, h×4, s×4, n×4.
// Uso: node jacobiano.js '<cambios json>' [Iel] [gSello]  → JSON {x0, J}. Cuenta ligera (sin simular), plan-A §5 paso 2.
'use strict'
const path = require('path'), A = require('./ajuste.js')
const cambios = JSON.parse(process.argv[2] || '{}'), gS = +(process.argv[4] || 0)
const { c } = A.celula(cambios), p = c.p, k = c.k, n = c.n, pp = p.Na.p_persistente
// argv[3]: corriente en pA, o «V=<mV>» para buscar la corriente que deja el soma en ese voltaje (sostén de Salman: −49,5 + LJP)
let Iel = 0
if (String(process.argv[3] || '').startsWith('V=')) { const Vo = +process.argv[3].slice(2); let a = -500, b = 500
  for (let it = 0; it < 60; it++) { const m = (a + b) / 2; if (c.estacionario(m, gS, 0)[0] < Vo) a = m; else b = m }; Iel = (a + b) / 2 }
else Iel = +(process.argv[3] || 0)
const V0 = c.estacionario(Iel, gS, 0)
const x0 = []; for (let i = 0; i < n; i++) x0.push(V0[i]); for (const f of ['mInf', 'hInf', 'sInf', 'nInf', 'aInf', 'bInf']) for (let i = 0; i < n; i++) x0.push(k[f](V0[i]))
function f(x) {
  const V = x.slice(0, n), m = x.slice(n, 2 * n), h = x.slice(2 * n, 3 * n), s = x.slice(3 * n, 4 * n), nn = x.slice(4 * n, 5 * n), aa = x.slice(5 * n, 6 * n), bb = x.slice(6 * n, 7 * n), d = []
  for (let i = 0; i < n; i++) {
    const gna = c.gNa[i] * m[i] ** 3 * ((1 - pp) * h[i] + pp) * s[i], gk = c.gK[i] * nn[i] ** 4 + c.gA[i] * aa[i] ** 3 * bb[i]
    let I = c.gL[i] * (p.E_fuga_mV - V[i]) + gna * (p.E_Na_mV - V[i]) + gk * (p.E_K_mV - V[i])
    if (i > 0) I += c.gax[i - 1] * (V[i - 1] - V[i]); if (i < n - 1) I += c.gax[i] * (V[i + 1] - V[i])
    if (i === 0) I += Iel + gS * (0 - V[i])
    d.push(I / c.C[i])
  }
  for (let i = 0; i < n; i++) d.push((k.mInf(V[i]) - m[i]) / k.tauM(V[i]))
  for (let i = 0; i < n; i++) d.push((k.hInf(V[i]) - h[i]) / k.tauH(V[i]))
  for (let i = 0; i < n; i++) d.push((k.sInf(V[i]) - s[i]) / k.tauS(V[i]))
  for (let i = 0; i < n; i++) d.push((k.nInf(V[i]) - nn[i]) / k.tauN(V[i]))
  for (let i = 0; i < n; i++) d.push((k.aInf(V[i]) - aa[i]) / k.tauA(V[i]))
  for (let i = 0; i < n; i++) d.push((k.bInf(V[i]) - bb[i]) / k.tauB(V[i]))
  return d
}
const f0 = f(x0), J = x0.map(() => [])
for (let j = 0; j < x0.length; j++) { const e = j < n ? 1e-4 : 1e-7, x = x0.slice(); x[j] += e; const f1 = f(x); for (let i = 0; i < x0.length; i++) J[i][j] = (f1[i] - f0[i]) / e }
console.log(JSON.stringify({ cambios, Iel, gSello: gS, x0, residuo_max: Math.max(...f0.map(Math.abs)), J }))
