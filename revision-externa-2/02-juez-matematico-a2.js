// Juez matemático (revisión externa 2, 28/11/2026): A2 por célula, bootstrap de semillas del «pico de la media»,
// semillas de selección frente a nuevas. Solo lee banco/resultados/*.json; no simula.
// Curva: Hanning de 150 ms centrada, cada 1 ms, igual que banco/f3/puntuacion_red.js (curva()).
// Uso: nice timeout 300 node revision-externa-2/02-juez-matematico-a2.js
'use strict'
const fs = require('fs'), path = require('path')
const R = path.join(__dirname, '..', 'banco', 'resultados')
function curva(ts, n) { const out = new Float64Array(1001)
  for (const x of ts) { const a = Math.max(0, Math.ceil(x - 75 + 1e-9)), z = Math.min(1000, Math.floor(x + 75 - 1e-9))
    for (let t = a; t <= z; t++) out[t] += 0.5 * (1 + Math.cos(Math.PI * (x - t) / 75)) }
  for (let t = 0; t <= 1000; t++) out[t] = out[t] / 75 * 1000 / n
  return out }
const max = a => { let m = -Infinity; for (const x of a) if (x > m) m = x; return m }
function carga(re, sha) { const L = {}
  for (const f of fs.readdirSync(R).filter(f => re.test(f)).sort()) { const j = JSON.parse(fs.readFileSync(path.join(R, f), 'utf8'))
    if (sha && !String(j.candidato && j.candidato.sha_parametros).startsWith(sha)) continue
    const s = j.semilla; if (L[s] && j.olor_ms <= L[s].olor_ms) continue; L[s] = j }
  return L }
const celulas = j => j.full.filter(c => String(c.tipo).replace(/"/g, '') === 'lLN2F_b').map(c => ({ k: c.k, ts: c.ts.map(t => t - j.t_olor_ms).filter(t => t > -80 && t < 1080) }))
const picoPool = cs => max(curva(cs.flatMap(c => c.ts), cs.length))
let semAle = 1; const u = () => { semAle = (semAle * 16807) % 2147483647; return semAle / 2147483647 }
function informe(nombre, L) { const sems = Object.keys(L), cel = Object.fromEntries(sems.map(s => [s, celulas(L[s])])), todas = sems.flatMap(s => cel[s])
  const P = picoPool(todas), ps = sems.map(s => picoPool(cel[s])), m = ps.reduce((a, b) => a + b, 0) / ps.length, sd = Math.sqrt(ps.reduce((a, b) => a + (b - m) ** 2, 0) / (ps.length - 1))
  const B = []; for (let b = 0; b < 2000; b++) B.push(picoPool(sems.map(() => sems[Math.floor(u() * sems.length)]).flatMap(s => cel[s]))); B.sort((a, b) => a - b)
  console.log(`\n== ${nombre}: ${sems.length} semillas (${sems.join(',')})`)
  console.log(`   pico de la media ${P.toFixed(1)} Hz · por semilla: media ${m.toFixed(1)}, sd ${sd.toFixed(1)}, 1,96·sd/√n ${(1.96 * sd / Math.sqrt(ps.length)).toFixed(1)}`)
  console.log(`   bootstrap de semillas (2000): IC95 [${B[49].toFixed(1)}, ${B[1949].toFixed(1)}] · P(82–100) ${(B.filter(x => x >= 82 && x <= 100).length / B.length).toFixed(2)} · P(>100) ${(B.filter(x => x > 100).length / B.length).toFixed(2)} · P(<82) ${(B.filter(x => x < 82).length / B.length).toFixed(2)}`)
  const ks = [...new Set(todas.map(c => c.k))]
  for (const k of ks) { const v = todas.filter(c => c.k === k).map(c => max(curva(c.ts, 1))), r = v.filter(x => x >= 5)
    console.log(`   célula k=${k}: calla (<5 Hz) en ${v.length - r.length}/${v.length}; cuando responde ${r.length ? Math.min(...r).toFixed(0) + '–' + Math.max(...r).toFixed(0) : '—'} Hz (mediana ${r.length ? r.sort((a, b) => a - b)[Math.floor(r.length / 2)].toFixed(0) : '—'})`) }
  for (const k of ks) console.log(`   sin k=${k}: pico de la media de las otras 3 = ${picoPool(todas.filter(c => c.k !== k)).toFixed(1)} Hz`)
  const pc = todas.map(c => max(curva(c.ts, 1)))
  console.log(`   célula×semilla: ${pc.filter(x => x < 5).length} callan · ${pc.filter(x => x >= 82 && x <= 100).length} en 82–100 · ${pc.filter(x => x >= 60 && x <= 130).length} en 60–130 · ${pc.filter(x => x > 100).length} > 100 (mediana de las >100: ${(a => a.length ? a[Math.floor(a.length / 2)].toFixed(0) : '—')(pc.filter(x => x > 100).sort((a, b) => a - b))})`)
  return { P, ps: Object.fromEntries(sems.map((s, i) => [s, ps[i]])) } }
const fin = carga(/^integrar_v6t_R200_na60_k150_o2000_s\d+_.*\.json$/)
const sel = carga(/^integrar_v6_o2000_s\d+_20261127-005841-.*\.json$/, 'e9604e5bde')
const F = informe('Finalista V6 · 20 semillas tal como la tabla (17 nuevas + 3 de la selección)', { ...fin, ...sel })
informe('Finalista V6 · solo las 17 nuevas (fuera de muestra)', fin)
informe('Finalista V6 · solo las 3 de la selección (P2-56)', sel)
informe('g_Na 45 (rival de la selección) · 3 semillas', carga(/^integrar_v6_o2000_s\d+_20261127-005841-.*\.json$/, 'bc0e03c4b3'))
const V = informe('V9-A K 70 · 20 semillas', carga(/^t1red_v9a_K70_red20_s\d+_.*\.json$/))
// emparejado por semilla: ¿comparten el azar de la red?
const com = Object.keys(F.ps).filter(s => s in V.ps), d = com.map(s => F.ps[s] - V.ps[s]), md = d.reduce((a, b) => a + b, 0) / d.length, sdd = Math.sqrt(d.reduce((a, b) => a + (b - md) ** 2, 0) / (d.length - 1))
const r = (() => { const a = com.map(s => F.ps[s]), b = com.map(s => V.ps[s]), ma = a.reduce((x, y) => x + y) / a.length, mb = b.reduce((x, y) => x + y) / b.length; let sab = 0, saa = 0, sbb = 0; for (let i = 0; i < a.length; i++) { sab += (a[i] - ma) * (b[i] - mb); saa += (a[i] - ma) ** 2; sbb += (b[i] - mb) ** 2 } return sab / Math.sqrt(saa * sbb) })()
console.log(`\n== Emparejado V6 − V9-A por semilla (${com.length} comunes): diferencia media ${md.toFixed(1)} Hz, sd ${sdd.toFixed(1)}, 1,96·se ${(1.96 * sdd / Math.sqrt(d.length)).toFixed(1)}; correlación entre semillas r = ${r.toFixed(2)}`)
// pendiente de A2 frente a g_Na (misma red, mismas 3 semillas de la selección)
informe('g_Na 52 · 3 semillas (selección)', carga(/^integrar_v6t_R200_na52_k130_o2000_s\d+_.*\.json$/))
// K de V9-A elegido con 1 semilla (12345): ¿hay tendencia?
for (const K of [35, 50, 70, 100]) { const L = carga(new RegExp(`^t1red_v9a_K${K}_t230_red2_s12345_.*\\.json$`)); if (Object.keys(L).length) { const c = celulas(Object.values(L)[0]); console.log(`K ${K} (semilla 12345): pico de la media ${picoPool(c).toFixed(1)} Hz; por célula ${c.map(x => max(curva(x.ts, 1)).toFixed(0)).join(' / ')}`) } }
