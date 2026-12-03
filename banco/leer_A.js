// Resumen de la calibración de A: SOLO D5 (reglas §3). Ligero. Uso: node banco/leer_A.js
const fs = require('fs'), d = __dirname + '/resultados/', pct = (a, p) => { const s = a.filter(x => !isNaN(x)).sort((x, y) => x - y); if (!s.length) return NaN; const i = p * (s.length - 1), f = Math.floor(i); return s[f] + (s[Math.min(f + 1, s.length - 1)] - s[f]) * (i - f) }
const filas = []
for (const f of fs.readdirSync(d).filter(f => /^A_(uso|absoluta)_\d+_u\d+_a[\d.]+\.json$/.test(f))) {
  const j = JSON.parse(fs.readFileSync(d + f)), s = j.semillas.map(x => x.D5_cambio), v = s.filter(x => !isNaN(x)), p5 = pct(s, 0.05), p95 = pct(s, 0.95)
  const ok = r => v.length >= 5 ? (r >= p5 - 0.5 && r <= p95 + 0.5) : null
  filas.push({ C: j.cfg.cvar, P: j.cfg.paso, U: j.cfg.umbral, A: j.cfg.ans, n: v.length, media: v.reduce((a, b) => a + b, 0) / (v.length || 1), p5, p95, ok069: ok(-0.69), ok054: ok(-0.54), sha: j.sha256.slice(0, 8) })
}
filas.sort((a, b) => a.C.localeCompare(b.C) || a.P - b.P || a.U - b.U || a.A - b.A)
const m = x => x === null ? 'sin dato' : x ? '✔' : '✘'
console.log('C · pA · umbral base · A nS · semillas con D5 · D5 media [p5–p95] · −0,69 · −0,54 · sha')
for (const r of filas) console.log(`${r.C} · ${r.P} · ${r.U} · ${r.A} · ${r.n}/10 · ${isNaN(r.media) ? '—' : r.media.toFixed(2)} [${isNaN(r.p5) ? '—' : r.p5.toFixed(2)} – ${isNaN(r.p95) ? '—' : r.p95.toFixed(2)}] · ${m(r.ok069)} · ${m(r.ok054)} · ${r.sha}`)
