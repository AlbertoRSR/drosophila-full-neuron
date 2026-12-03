// ingenieria/v2_pulsos.js — V2 (ingeniero, 26/11/2026; a petición del matemático): atenuación de un «disparo» (pulso de corriente de D ms) desde la zona hasta el
// soma en el árbol COMPLETO limpio del técnico (ingenieria/geometria/arbol-7178-completo.json: par, area µm², intA µm⁻¹, dist, eje). PASIVO, Rm uniforme
// despejada para la R de entrada pedida. Sin simular la neurona (Hines + Euler implícito, dt 0,01 ms). Uso: REMOTO=0 banco/turno.sh ingenieria/v2_pulsos.js
'use strict'
const fs = require('fs'), path = require('path'), f = (x, d = 3) => x.toFixed(d)
const A = JSON.parse(fs.readFileSync(path.join(__dirname, 'geometria', 'arbol-7178-completo.json'))), N = A.par.length, par = A.par, area = A.area, intA = A.intA
const RS = (process.env.RS || '160,200,250').split(',').map(Number), RIS = (process.env.RIS || '103,164,266').split(',').map(Number), CMS = (process.env.CMS || '1,0.77').split(',').map(Number)
const DUR = (process.env.DUR || '1,2,3,5').split(',').map(Number), SIT = [40, 64, 100, 145]
const sitio = d => { let b = 0; for (let i = 0; i < N; i++) if (A.eje[i] && Math.abs(A.dist[i] - d) < Math.abs(A.dist[b] - d)) b = i; return b }, ks = SIT.map(sitio)
function modelo(Ri, tau, cm) { const g = new Float64Array(N), C = new Float64Array(N), gl = new Float64Array(N)
  for (let i = 0; i < N; i++) { C[i] = cm * area[i] * 1e-2; gl[i] = C[i] / tau; if (i) g[i] = 1000 / (Ri * intA[i] * 1e-2) } return { g, C, gl } }
function resolver(M, a0, rhs, out) { const d = Float64Array.from(a0), b = Float64Array.from(rhs)
  for (let i = 1; i < N; i++) { d[i] += M.g[i]; d[par[i]] += M.g[i] }
  for (let i = N - 1; i >= 1; i--) { const p = par[i], m = M.g[i] / d[i]; d[p] -= m * M.g[i]; b[p] += m * b[i] }
  out[0] = b[0] / d[0]; for (let i = 1; i < N; i++) out[i] = (b[i] + M.g[i] * out[par[i]]) / d[i]; return out }
const rin = M => { const r = new Float64Array(N); r[0] = 1; return resolver(M, M.gl, r, new Float64Array(N))[0] * 1000 }
function pulso(M, k, D) { const dt = 0.01, a0 = Float64Array.from(M.C, (c, i) => c / dt + M.gl[i]), rhs = new Float64Array(N); let V = new Float64Array(N), pk = 0, pz = 0
  const T = D + 15; for (let s = 1; s * dt <= T; s++) { for (let i = 0; i < N; i++) rhs[i] = M.C[i] / dt * V[i]; if (s * dt <= D) rhs[k] += 100; V = resolver(M, a0, rhs, V); if (V[k] > pz) pz = V[k]; if (V[0] > pk) pk = V[0] } return pk / pz }
console.log('sitios (µm): ' + ks.map(k => f(A.dist[k], 1)).join(' / '))
for (const cm of CMS) for (const Ri of RIS) for (const R of RS) { let lo = 0.1, hi = 2000; for (let it = 0; it < 40; it++) { const m = Math.sqrt(lo * hi); if (rin(modelo(Ri, m, cm)) > R) hi = m; else lo = m }
  const M = modelo(Ri, Math.sqrt(lo * hi), cm); console.log(`Cm ${cm} Ri ${Ri} R ${R} (τ_m ${f(Math.sqrt(lo * hi), 1)} ms): ` + SIT.map((s, j) => `${s} µm [` + DUR.map(D => f(pulso(M, ks[j], D))).join(' ') + ']').join(' · ') + `   (duraciones ${DUR.join('/')} ms)`) }
