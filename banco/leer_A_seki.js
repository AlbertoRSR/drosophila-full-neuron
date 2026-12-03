// Margen de A con Seki Fig. 2 D4 para cada variante y cada lectura del eje (reglas v2/v4/v5; detalles del banco -021452 y -021635). Ligero.
// E(A) = media de ((f_mod − f_real)/f_real)² (f_real = 0 → (f_mod/f_ref)², f_ref = menor f_real > 0); T = media de ((SE + lectura)/f_real o f_ref)²; margen: E ≤ E_mejor + T.
// Uso: node banco/leer_A_seki.js
const fs = require('fs'), d = __dirname + '/resultados/', D4 = JSON.parse(fs.readFileSync(__dirname + '/seki2_panel4.json', 'utf8')).paneles.D4
const fr = D4.lleno.map(p => Math.max(0, p.f_Hz)), se = D4.lleno.map(p => p.SE_Hz), EL = 0.05, fref = Math.min(...fr.filter(x => x > 0))
const rel = (m, r) => r > 0 ? ((m - r) / r) ** 2 : (m / fref) ** 2, T = fr.reduce((s, r, k) => s + ((se[k] + EL) / (r > 0 ? r : fref)) ** 2, 0) / fr.length
const V = {}; for (const f of fs.readdirSync(d).filter(f => /^calA_seki_.+_a[\d.]+\.json$/.test(f))) { const j = JSON.parse(fs.readFileSync(d + f)), m = f.match(/^calA_seki_(.+)_a([\d.]+)\.json$/); (V[m[1]] = V[m[1]] || []).push({ A: +m[2], j }) }
const out = {}
console.log(`Real D4 inicial (Hz): ${fr.join(' · ')} · SE ${se.join(' · ')} · T ${T.toFixed(4)}`)
for (const [v, L] of Object.entries(V)) {
  L.sort((a, b) => a.A - b.A); out[v] = {}
  for (const lec of ['base', 'media']) {
    const filas = L.filter(x => x.j['inicial_' + lec]).map(x => { const fm = x.j['inicial_' + lec].map(o => o.fi); return { A: x.A, fm, E: fm.reduce((s, m, k) => s + rel(m, fr[k]), 0) / fr.length } })
    if (!filas.length) continue
    const best = filas.reduce((a, b) => b.E < a.E ? b : a), margen = filas.filter(f => f.E <= best.E + T).map(f => f.A), borde = best.A === filas[0].A || best.A === filas[filas.length - 1].A
    out[v][lec] = { filas, mejor: best.A, margen, borde }
    console.log(`\n${v} · lectura ${lec}:`); for (const f of filas) console.log(`  A ${String(f.A).padStart(5)} · ${f.fm.map(x => x.toFixed(0)).join(' · ')} Hz · E ${f.E.toFixed(3)}`)
    console.log(`  MEJOR ${best.A} (E ${best.E.toFixed(3)}) · MARGEN [${margen.join(', ')}]${borde ? ' · ⚠ mejor en el BORDE de la malla' : ''}`)
  }
  const a = out[v].base?.margen || [], b = out[v].media?.margen || [], sol = a.some(x => b.includes(x)) || (a.length && b.length && Math.max(Math.min(...a), Math.min(...b)) <= Math.min(Math.max(...a), Math.max(...b)))
  out[v].veredicto = sol ? `UNIÓN [${[...new Set([...a, ...b])].sort((x, y) => x - y).join(', ')}]` : 'A depende de cómo se lea el eje (márgenes sin solape)'
  console.log(`  → ${v}: ${out[v].veredicto}`)
}
fs.writeFileSync(d + 'calA_seki_resumen.json', JSON.stringify({ fecha: new Date().toISOString(), T, fref, out }, null, 1))
