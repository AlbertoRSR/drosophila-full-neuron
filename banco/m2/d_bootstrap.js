// HISTORIA (misión 2). Desde el 28/11/2026 el único guion de intervalos es banco/m3/bootstrap.js (emparejado, IC básico). Este no se usa: compara semillas sin emparejar y da percentiles crudos.
// banco/m2/d_bootstrap.js — IC del 95 % de la distancia D (y de D sin D11) por bootstrap de semillas, con puntuar() de banco/f3/puntuacion_directa.js.
// Uso: node banco/m2/d_bootstrap.js <archivo f2c_….json> [DUR=3|6] [B=2000]. No simula. Semilla del remuestreo fija (1).
'use strict'
const fs = require('fs'), path = require('path'), P = require(path.join(__dirname, '..', 'f3', 'puntuacion_directa.js'))
const f = process.argv[2], DUR = +(process.env.DUR || 3), B = +(process.env.B || 2000)
const S = JSON.parse(fs.readFileSync(f, 'utf8')).semillas
let s = 1; const u = () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
const base = P.puntuar(S, { DUR }), d = [], d2 = [], r = []
for (let b = 0; b < B; b++) { const X = S.map(() => S[Math.floor(u() * S.length)]); const p = P.puntuar(X, { DUR }); if (!p) continue; d.push(p.distancia); d2.push(p.distanciaSinD11); r.push(p.rasgos) }
const q = (a, x) => { const z = [...a].sort((m, n) => m - n); return z[Math.min(z.length - 1, Math.floor(x * z.length))] }
console.log(JSON.stringify({ archivo: path.basename(f), semillas: S.length, DUR, B, rasgos: base.rasgos, R: base.R, D: base.distancia, D_IC95: [q(d, 0.025), q(d, 0.975)], D_sinD11: base.distanciaSinD11, D_sinD11_IC95: [q(d2, 0.025), q(d2, 0.975)], frac_6de6: r.filter(x => x === 6).length / r.length, resumen: base.resumen }))
