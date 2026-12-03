// Evaluación de la réplica de población, regla v6d DEFINITIVA. Ligero: lee resultados/pob_decide_*.json (y pob_info_*.json si existen).
// χ²(A) = Σ ((f_mod − f_real)/(SE + 0,05))² sobre −35, −30, −25, −20, −15 (inicial). Margen = χ² ≤ χ²_mín + 4. Los 0 Hz (−50, −45, −40) aparte.
// Tardía: χ² en −25/−20/−15; pasa si χ²/3 ≤ 4 para alguna A del margen y ≈ 0 en −35/−30. Curva de la población = media de las 6 células (sin extrapolar).
// Uso: node banco/pob_eval.js
const fs = require('fs'), d = __dirname + '/resultados/', D4 = JSON.parse(fs.readFileSync(__dirname + '/seki2_panel4.json', 'utf8')).paneles.D4
const REJ = [-50, -45, -40, -35, -30, -25, -20, -15], fi = D4.lleno.map(p => Math.max(0, p.f_Hz)), si = D4.lleno.map(p => p.SE_Hz + 0.05), ft = D4.hueco.map(p => Math.max(0, p.f_Hz)), st = D4.hueco.map(p => p.SE_Hz + 0.05)
function curva(celdas, K) { return REJ.map(V => { let s = 0, n = 0; for (const c of celdas) { const p = c.serie; if (V > p[p.length - 1].V + 1e-9) continue
  for (let k = 0; k + 1 < p.length; k++) if (V >= p[k].V - 1e-9 && V <= p[k + 1].V + 1e-9) { const w = (V - p[k].V) / (p[k + 1].V - p[k].V); s += p[k][K] * (1 - w) + p[k + 1][K] * w; n++; break } } return n ? s / n : NaN }) }
const chi = (m, r, s, idx) => idx.reduce((a, k) => a + ((m[k] - r[k]) / s[k]) ** 2, 0)
const I5 = [3, 4, 5, 6, 7], I3 = [5, 6, 7]
const V = {}; for (const f of fs.readdirSync(d).filter(f => /^pob_decide_/.test(f))) { const m = f.match(/^pob_decide_(.+)_a([\d.]+)\.json$/); const j = JSON.parse(fs.readFileSync(d + f)); (V[m[1]] = V[m[1]] || []).push({ A: +m[2], j, info: fs.existsSync(d + `pob_info_${m[1]}_a${m[2]}.json`) ? JSON.parse(fs.readFileSync(d + `pob_info_${m[1]}_a${m[2]}.json`)) : null }) }
console.log(`Real D4 inicial ${fi.join(' · ')} Hz (s ${si.map(x => x.toFixed(2)).join(' · ')}) · tardía ${ft.join(' · ')}`)
const res = {}
for (const [v, L] of Object.entries(V)) { L.sort((a, b) => a.A - b.A); console.log(`\n${v}:`); const filas = []
  for (const x of L) { const p = x.j.poblaciones['7.9_7.5'], ci = curva(p.celdas, 'fi'), ct = curva(p.celdas, 'ft'), X = chi(ci, fi, si, I5), Xt = chi(ct, ft, st, I3)
    const ceros = [0, 1, 2].map(k => ci[k]), info = {}
    if (x.info) for (const [k, q] of Object.entries(x.info.poblaciones)) info[k] = chi(curva(q.celdas, 'fi'), fi, si, I5)
    filas.push({ A: x.A, ci, ct, X, Xt, ceros, fuera: p.fuera, info, sha: x.j.sha256.slice(0, 8) })
    console.log(`  A ${String(x.A).padStart(5)} · inicial ${ci.map(y => isNaN(y) ? '—' : y.toFixed(1)).join(' · ')} Hz · χ² ${X.toFixed(1)}${p.fuera ? ` (${p.fuera} células en el borde de la tabla)` : ''}${Object.keys(info).length ? ' · info χ²: ' + Object.entries(info).map(([k, y]) => k + ' ' + y.toFixed(1)).join(', ') : ''}`) }
  const min = Math.min(...filas.map(f => f.X)), best = filas.find(f => f.X === min), margen = filas.filter(f => f.X <= min + 4)
  const borde = best.A === filas[0].A || best.A === filas[filas.length - 1].A
  const tard = margen.map(f => ({ A: f.A, Xt3: f.Xt / 3, lejos: [f.ct[3], f.ct[4]] })), pasaT = tard.some(t => t.Xt3 <= 4 && t.lejos.every(y => y < 1))
  console.log(`  MEJOR A ${best.A} (χ² ${min.toFixed(1)}) · MARGEN [${margen.map(f => f.A).join(', ')}]${borde ? ' · ⚠ en el BORDE de la malla (ampliar a 0,1 / 50)' : ''}`)
  console.log(`  0 Hz (−50/−45/−40) en el margen: ${margen.map(f => f.ceros.map(y => y.toFixed(1)).join('/')).join(' · ')}`)
  console.log(`  Comprobación tardía: ${tard.map(t => `A ${t.A}: χ²/3 ${t.Xt3.toFixed(1)}, −35/−30 ${t.lejos.map(y => y.toFixed(1)).join('/')}`).join(' · ')} → ${pasaT ? 'PASA' : 'NO pasa'}`)
  if (filas.some(f => Object.keys(f.info).length)) { for (const k of Object.keys(filas.find(f => Object.keys(f.info).length).info)) { const xs = filas.filter(f => f.info[k] !== undefined), mn = Math.min(...xs.map(f => f.info[k])), mg = xs.filter(f => f.info[k] <= mn + 4).map(f => f.A)
    const sol = mg.some(a => margen.some(f => f.A === a)); console.log(`  información ${k}: margen [${mg.join(', ')}] ${sol ? '(se solapa)' : '→ «A depende de ' + (k.startsWith('7.9') ? 'el escalón' : 'la dispersión') + '»'}`) } }
  res[v] = { filas, mejor: best.A, margen: margen.map(f => f.A), borde, tardia: tard, pasaTardia: pasaT } }
fs.writeFileSync(d + 'pob_eval.json', JSON.stringify({ fecha: new Date().toISOString(), res }, null, 1))
