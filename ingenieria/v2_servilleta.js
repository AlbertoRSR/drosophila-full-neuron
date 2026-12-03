// ingenieria/v2_servilleta.js — V2 (ingeniero, 26/11/2026): cuenta PASIVA de la cadena cuerpo —Rc— zona —Rt— ramas con el sello (Rs hacia 0 mV) en el cuerpo.
// Capacidades y fuga de motor2/parametros-full2.json (13,5 / 2,44 / 581,2 pF; fuga C/66 ms; E −63). Para cada Rc se despejan Rs y Rt con D1 (−45,3 mV antes)
// y ΔV 21,75 mV a I pA (lo que hace rPasivaPara) y se dan V del cuerpo a 30/50/100 ms (D4 real −29,5 / −27,2 / −25,5) y V de la zona. Sin canales. No simula la red.
'use strict'
const C = [13.5, 2.44, 581.2], g = C.map(c => c / 66), V0 = -63
const sol3 = (A, b) => { A = A.map(r => r.slice()); b = b.slice(); const n = 3
  for (let i = 0; i < n; i++) { let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k; [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]]
    for (let k = i + 1; k < n; k++) { const f = A[k][i] / A[i][i]; for (let j = i; j < n; j++) A[k][j] -= f * A[i][j]; b[k] -= f * b[i] } }
  const x = [0, 0, 0]; for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let j = i + 1; j < n; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i] } return x }
const mat = (Rc, Rt, Rs) => { const G = [[g[0] + 1000 / Rs, 0, 0], [0, g[1], 0], [0, 0, g[2]]]
  for (const [a, b, R] of [[0, 1, Rc], [1, 2, Rt]]) { const u = 1000 / R; G[a][a] += u; G[b][b] += u; G[a][b] -= u; G[b][a] -= u } return G }
const est = (Rc, Rt, Rs, I) => sol3(mat(Rc, Rt, Rs), [g[0] * V0 + I, g[1] * V0, g[2] * V0])
function resolver(Rc, I) { let best = null
  for (let q = 0; q <= 600; q++) { const Rt = Math.exp(Math.log(1) + q / 600 * Math.log(20000)); let lo = 50, hi = 1e7
    for (let it = 0; it < 80; it++) { const m = Math.sqrt(lo * hi); if (est(Rc, Rt, m, 0)[0] > -45.3) lo = m; else hi = m }
    const Rs = Math.sqrt(lo * hi), dV = est(Rc, Rt, Rs, I)[0] - est(Rc, Rt, Rs, 0)[0]
    if (!best || Math.abs(dV - 21.75) < Math.abs(best[2] - 21.75)) best = [Rt, Rs, dV] } return best }
function tray(Rc, Rt, Rs, I, ts) { const G = mat(Rc, Rt, Rs); let v = est(Rc, Rt, Rs, 0), t = 0, dt = 0.005; const out = []
  for (const T of ts) { while (t < T - 1e-9) { const J = [g[0] * V0 + I, g[1] * V0, g[2] * V0], d = [0, 1, 2].map(i => (J[i] - G[i].reduce((s, x, j) => s + x * v[j], 0)) / C[i]); v = v.map((x, i) => x + dt * d[i]); t += dt } out.push(v.slice()) } return out }
const f = x => x.toFixed(1)
for (const I of (process.argv[2] || '50').split(',').map(Number)) { console.log(`I = ${I} pA · Rc | Rt despejada | Rs | cuerpo a 6/30/50/100 ms (real ≈ −30,5 a 6 ms; −29,5/−27,2/−25,5) | zona antes / meseta | ramas meseta`)
  for (const Rc of [32, 51, 82, 100, 150, 200, 250, 300, 400, 500, 600]) { const [Rt, Rs, dV] = resolver(Rc, I)
    if (Math.abs(dV - 21.75) > 0.3) { console.log(Rc, 'sin solución', f(dV)); continue }
    const tr = tray(Rc, Rt, Rs, I, [6, 30, 50, 100]), a = est(Rc, Rt, Rs, 0), b = est(Rc, Rt, Rs, I)
    console.log(`${String(Rc).padStart(4)} | ${Rt.toFixed(0).padStart(6)} | ${Rs.toFixed(0).padStart(6)} | ${tr.map(x => f(x[0])).join(' / ')} | ${f(a[1])} / ${f(b[1])} | ${f(b[2])}`) } }
