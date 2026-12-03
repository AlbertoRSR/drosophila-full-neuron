// H8 con A 2 y A 3 (PLAN §12.23/§12.26): admisibilidad por D7 en las 21 combinaciones, lado a lado. Ligero. Uso: node banco/leer_h8A.js
const fs = require('fs'), d = __dirname + '/resultados/', R = {}
for (const f of fs.readdirSync(d).filter(f => /^H8A[23]D7_/.test(f))) { const m = f.match(/^H8A([23])D7_(.+)_u(\d+)\.json$/); if (!m) continue; const j = JSON.parse(fs.readFileSync(d + f)), t = j.lecturas.vector.tabla.find(x => x.k === 'D7_primer')
  ;((R[m[2]] = R[m[2]] || {})[-m[3]] = R[m[2]][-m[3]] || {})['A' + m[1]] = { ok: t.cumple, me: t.media, p5: t.p5, p95: t.p95, sha: j.sha256.slice(0, 8) } }
const orden = ['V1', 'V2', 'V3', 'V4', 'V5k4', 'V5k7.5', 'V6k4', 'V6k7.5', 'V7k4', 'V7k7.5', 'V8k4', 'V8k7.5', 'V9', 'V10ka4.3', 'V10ka5.5', 'V10ka8.9', 'V11ka4.3', 'V11ka5.5', 'V11ka8.9', 'V12', 'V13']
let s = '| Variante | Umbral base | A 2: D7 media [p5–p95] · admisible | A 3: D7 media [p5–p95] · admisible |\n|---|---|---|---|\n', ad = { A2: [], A3: [] }, n = { A2: 0, A3: 0 }
const c = o => o ? `${o.me.toFixed(3)} [${o.p5.toFixed(3)}–${o.p95.toFixed(3)}] · ${o.ok ? '**sí**' : 'no'}` : 'fuera de su margen'
for (const v of orden) { if (!R[v]) continue; for (const u of Object.keys(R[v]).map(Number).sort((a, b) => b - a)) { const o = R[v][u]; for (const A of ['A2', 'A3']) if (o[A]) { n[A]++; if (o[A].ok) ad[A].push(`${v}/${u}`) } s += `| ${v} | ${u} | ${c(o.A2)} | ${c(o.A3)} |\n` } }
fs.writeFileSync(__dirname + '/registros/h8_A2_A3_admisibles.md', s)
console.log(`A 2: ${ad.A2.length} admisibles de ${n.A2}: ${ad.A2.join(', ') || '—'}\nA 3: ${ad.A3.length} admisibles de ${n.A3}: ${ad.A3.join(', ') || '—'}\nTabla: banco/registros/h8_A2_A3_admisibles.md`)
