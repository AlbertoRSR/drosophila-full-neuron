// motor3/pruebas/tabla_subida.js — subida pasiva del soma en el ÁRBOL COMPLETO limpio de la 7178 (técnico, 26/11/2026; PLAN-2 P2-35, petición
// del ingeniero). Sin canales (no simula la neurona): Rm uniforme despejada para cada R de entrada; escalón en el soma, sin sello.
// Para cada (Cm, Ri, R): τ_m = Rm·Cm, C total, fracción del salto en continua a 30/50/100 ms (3C 0,73/0,83/0,91) y t63/t90 (Salman 5,6/28 ms).
// Uso: node motor3/pruebas/tabla_subida.js [COMPLETO=ingenieria/geometria/arbol-7178-completo.json] [RS=46,60,…] [CMS=1,0.77] [RIS=103,164,266]
'use strict'
const fs = require('fs'), path = require('path'), E = path.join(__dirname, '..', '..'), env = process.env
const CO = JSON.parse(fs.readFileSync(env.COMPLETO || path.join(E, 'ingenieria', 'geometria', 'arbol-7178-completo.json'), 'utf8'))
const n = CO.par.length, par = Int32Array.from(CO.par), area = Float64Array.from(CO.area), intA = Float64Array.from(CO.intA)
const RS = (env.RS || '46,60,80,100,120,160,200,250,300,400').split(',').map(Number)
const CMS = (env.CMS || '1,0.77').split(',').map(Number), RIS = (env.RIS || '103,164,266').split(',').map(Number)
const areaTot = area.reduce((a, b) => a + b, 0)

/** Resuelve (diag a0 + uniones) x = rhs en el árbol (Hines). */
function resolver(a0, g, rhs, out) {
  const d = Float64Array.from(a0), b = Float64Array.from(rhs)
  for (let i = 1; i < n; i++) { d[i] += g[i]; d[par[i]] += g[i] }
  for (let i = n - 1; i >= 1; i--) { const p = par[i], m = g[i] / d[i]; d[p] -= m * g[i]; b[p] += m * b[i] }
  out[0] = b[0] / d[0]; for (let i = 1; i < n; i++) out[i] = (b[i] + g[i] * out[par[i]]) / d[i]; return out
}
function modelo(Cm, Ri, tau) {
  const C = Float64Array.from(area, a => Cm * a * 1e-2), gl = Float64Array.from(C, c => c / tau)   // pF, nS
  const g = Float64Array.from(intA, (x, i) => (i ? 1000 / (Ri * Math.max(x, 1e-9) * 1e-2) : 0))      // nS
  return { C, gl, g }
}
const rin = M => { const r = new Float64Array(n); r[0] = 1; return resolver(M.gl, M.g, r, new Float64Array(n))[0] * 1000 }   // MΩ
/** Subida del soma a un escalón de 1 pA (Euler implícito; dt 0,05 ms hasta 40 ms, luego 0,5 ms). */
function subida(M, T) {
  let V = new Float64Array(n); const rhs = new Float64Array(n), tt = [], vv = []; let t = 0, dtp = 0, a0
  while (t < T - 1e-9) { const dt = t < 40 ? 0.05 : 0.5; if (dt !== dtp) { a0 = Float64Array.from(M.C, (c, i) => c / dt + M.gl[i]); dtp = dt }
    for (let i = 0; i < n; i++) rhs[i] = M.C[i] / dt * V[i]; rhs[0] += 1; V = resolver(a0, M.g, rhs, V); t += dt; tt.push(t); vv.push(V[0]) }
  return { tt, vv }
}
const en = (tr, x) => { for (let i = 0; i < tr.tt.length; i++) if (tr.tt[i] >= x - 1e-9) return tr.vv[i]; return tr.vv[tr.vv.length - 1] }
const cruce = (tr, y) => { for (let i = 1; i < tr.vv.length; i++) if (tr.vv[i] >= y) { const a = tr.vv[i - 1], b = tr.vv[i]; return tr.tt[i - 1] + (tr.tt[i] - tr.tt[i - 1]) * (y - a) / (b - a) } return NaN }
const f = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : '—'), filas = []
console.log(`árbol completo: ${n} nodos, superficie ${f(areaTot, 0)} µm²`)
for (const Cm of CMS) for (const Ri of RIS) {
  console.log(`\n== Cm ${Cm} µF/cm² (C total ${f(Cm * areaTot * 1e-2, 0)} pF) · Ri ${Ri} Ω·cm · R | τ_m (= Rm kΩ·cm² × Cm) | Rm | 30/50/100 ms (3C 0,73/0,83/0,91) | t63 / t90 (Salman 5,6 / 28)`)
  for (const R of RS) {
    let lo = 0.05, hi = 20000; for (let it = 0; it < 60; it++) { const m = Math.sqrt(lo * hi); if (rin(modelo(Cm, Ri, m)) > R) hi = m; else lo = m }
    const tau = Math.sqrt(lo * hi), M = modelo(Cm, Ri, tau), r = rin(M)
    if (Math.abs(r / R - 1) > 0.01) { console.log(`${R} MΩ: inalcanzable (${f(r, 1)})`); continue }
    const tr = subida(M, Math.max(400, 12 * tau)), Vdc = r / 1000, fr = [30, 50, 100].map(x => en(tr, x) / Vdc)
    const t63 = cruce(tr, 0.632 * Vdc), t90 = cruce(tr, 0.9 * Vdc)
    filas.push({ Cm, Ri, R, tau_m_ms: tau, Rm_kOhmcm2: tau / Cm, C_total_pF: Cm * areaTot * 1e-2, f30: fr[0], f50: fr[1], f100: fr[2], t63, t90 })
    console.log(`${String(R).padStart(4)} | ${f(tau, 2).padStart(7)} | ${f(tau / Cm, 2).padStart(7)} | ${fr.map(x => f(x, 2)).join(' / ')} | ${f(t63, 1)} / ${f(t90, 1)}`)
  }
}
const sal = path.join(E, 'motor3', 'tabla_subida.json'); fs.writeFileSync(sal, JSON.stringify({ script: 'motor3/pruebas/tabla_subida.js', superficie_um2: areaTot, nodos: n, filas }, null, 1))
console.log('→ ' + sal)
