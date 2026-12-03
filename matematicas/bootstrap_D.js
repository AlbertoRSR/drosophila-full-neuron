// HISTORIA (misión 2). Desde el 28/11/2026 el único guion de intervalos es banco/m3/bootstrap.js (emparejado, IC básico). Este no se usa: compara semillas sin emparejar y da percentiles crudos.
// matematicas/bootstrap_D.js — P2-84: error de D (y de «D sin D11») remuestreando las semillas (bootstrap), con la puntuación oficial.
// Matemático, 27/11/2026. Ligero (sin simular). Uso: node matematicas/bootstrap_D.js <archivo f2c …> [<archivo f2c …>] [B=2000] [DUR=3]
'use strict'
const fs = require('fs'), path = require('path'), EQ = path.join(__dirname, '..')
const P = require(path.join(EQ, 'banco', 'f3', 'puntuacion_directa.js'))
const args = process.argv.slice(2), B = +((args.find(a => /^B=/.test(a)) || 'B=2000').slice(2)), DUR = +((args.find(a => /^DUR=/.test(a)) || 'DUR=3').slice(4))
const files = args.filter(a => !/=/.test(a))
let s = 20261127; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
const q = (a, p) => { const b = [...a].sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.floor(p * b.length))] }
const res = {}
for (const f of files) {
  const S = JSON.parse(fs.readFileSync(path.resolve(f), 'utf8')).semillas, n = S.length, base = P.puntuar(S, { DUR })
  const D = [], D11 = [], R = []
  for (let b = 0; b < B; b++) { const T = Array.from({ length: n }, () => S[Math.floor(rnd() * n)]); const p = P.puntuar(T, { DUR }); D.push(p.distancia); D11.push(p.distanciaSinD11); R.push(p.rasgos) }
  const fr6 = R.filter(r => r === 6).length / B
  res[path.basename(f)] = { n, D: base.distancia, D_IC90: [q(D, 0.05), q(D, 0.95)], D_sd: Math.sqrt(D.reduce((a, x) => a + (x - D.reduce((y, z) => y + z) / B) ** 2, 0) / (B - 1)),
    D11: base.distanciaSinD11, D11_IC90: [q(D11, 0.05), q(D11, 0.95)], rasgos: base.rasgos, frac_bootstrap_6de6: fr6, Dbs: D, D11bs: D11 }
  const r = res[path.basename(f)]; console.log(`${path.basename(f)}  n ${n}  rasgos ${r.rasgos}/6  D ${r.D.toFixed(3)} [IC 90 % ${r.D_IC90.map(x => x.toFixed(3)).join('–')}]  sin D11 ${r.D11.toFixed(3)} [${r.D11_IC90.map(x => x.toFixed(3)).join('–')}]  6/6 en el ${(100 * fr6).toFixed(0)} % de los remuestreos`) }
if (files.length === 2) { const [a, b] = Object.values(res)
  // diferencia: remuestreo independiente de cada uno (las semillas de los dos modelos no están emparejadas)
  const dif = a.Dbs.map((x, i) => x - b.Dbs[i]), dif11 = a.D11bs.map((x, i) => x - b.D11bs[i])
  console.log(`diferencia D (1.º − 2.º): ${(a.D - b.D).toFixed(3)} [IC 90 % ${q(dif, 0.05).toFixed(3)}–${q(dif, 0.95).toFixed(3)}]; P(1.º < 2.º) = ${(dif.filter(x => x < 0).length / B).toFixed(2)}`)
  console.log(`diferencia D sin D11: ${(a.D11 - b.D11).toFixed(3)} [IC 90 % ${q(dif11, 0.05).toFixed(3)}–${q(dif11, 0.95).toFixed(3)}]; P(1.º < 2.º) = ${(dif11.filter(x => x < 0).length / B).toFixed(2)}`) }
for (const r of Object.values(res)) { delete r.Dbs; delete r.D11bs }
fs.writeFileSync(path.join(EQ, 'banco', 'registros', 'm2', 'bootstrap_D_p2-84.json'), JSON.stringify({ fecha: new Date().toISOString(), B, DUR, res }, null, 1))
