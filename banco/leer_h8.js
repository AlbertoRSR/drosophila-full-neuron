// H8, fase 2: admisibilidad por D7 (SOLO D7). Ligero. Uso: node banco/leer_h8.js
const fs = require('fs'), d = __dirname + '/resultados/', filas = []
for (const f of fs.readdirSync(d).filter(f => /^H8D7_/.test(f))) {
  const j = JSON.parse(fs.readFileSync(d + f)), t = j.lecturas.vector.tabla.find(x => x.k === 'D7_primer'), m = f.match(/^H8D7_(.+)_u(\d+)_a([\d.]+)\.json$/)
  filas.push({ v: m[1], u: -m[2], a: +m[3], media: t.media, p5: t.p5, p95: t.p95, ok: t.cumple, n: t.validas, sha: j.sha256.slice(0, 8) })
}
filas.sort((x, y) => x.v.localeCompare(y.v) || y.u - x.u || x.a - y.a)
const f2 = x => isNaN(x) ? '—' : x.toFixed(3)
console.log('variante · umbral base · A · D7 media [p5–p95] (válidas) · admisible (real 0,169 ± 0,02) · sha')
for (const r of filas) console.log(`${r.v} · ${r.u} · ${r.a} · ${f2(r.media)} [${f2(r.p5)} – ${f2(r.p95)}] (${r.n}/30) · ${r.ok ? 'ADMISIBLE' : 'no'} · ${r.sha}`)
const ad = filas.filter(r => r.ok); console.log(`\nAdmisibles: ${ad.length} de ${filas.length}` + (ad.length ? ': ' + ad.map(r => `${r.v}/${r.u}/A${r.a}`).join(', ') : ''))
