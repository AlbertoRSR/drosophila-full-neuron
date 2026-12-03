// Juez matemático (revisión externa 2): D emparejado por semilla (V6 finalista frente a V9-A K 70), sesgo del bootstrap
// y sensibilidad de D a la dispersión del modelo. Solo lee los f2c ya guardados; no simula.
// Uso: nice timeout 300 node revision-externa-2/02-juez-matematico-d.js
'use strict'
const fs = require('fs'), path = require('path'), E = path.join(__dirname, '..'), P = require(path.join(E, 'banco', 'f3', 'puntuacion_directa.js'))
const lee = f => JSON.parse(fs.readFileSync(path.join(E, 'banco', 'resultados', f), 'utf8')).semillas
const A = lee('f2c_v6_v6t_R200_na60_k150_pdV_dur3_20261127-030252-ac1a99.json'), B = lee('f2c_v6_v9a_K70_t230_pdV_dur3_20261127-232300-490892.json')
const sem = S => S.map(s => s.semilla ?? s.seed ?? '?')
console.log('semillas V6:', sem(A).join(','), '\nsemillas V9-A:', sem(B).join(','))
const tot = S => S.map(s => (s.tiempos || []).filter(t => t >= 0 && t < 3).length)
const ta = tot(A), tb = tot(B); console.log('disparos por semilla V6 :', ta.join(' ')); console.log('disparos por semilla V9A:', tb.join(' '))
const m = a => a.reduce((x, y) => x + y, 0) / a.length, r = (a, b) => { const ma = m(a), mb = m(b); let s = 0, sa = 0, sb = 0; a.forEach((x, i) => { s += (x - ma) * (b[i] - mb); sa += (x - ma) ** 2; sb += (b[i] - mb) ** 2 }); return s / Math.sqrt(sa * sb) }
console.log('correlación de recuentos entre los dos, misma posición:', r(ta, tb).toFixed(2))
const pa = P.puntuar(A, { DUR: 3 }), pb = P.puntuar(B, { DUR: 3 })
console.log('D V6', pa.distancia, 'D V9-A', pb.distancia, '\nz V6 ', JSON.stringify(pa.z), '\nz V9A', JSON.stringify(pb.z))
let s = 7; const u = () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
const dif = [], dA = [], n = A.length
for (let b = 0; b < 2000; b++) { const I = A.map(() => Math.floor(u() * n)); const x = P.puntuar(I.map(i => A[i]), { DUR: 3 }).distancia, y = P.puntuar(I.map(i => B[i]), { DUR: 3 }).distancia; dif.push(x - y); dA.push(x) }
dif.sort((a, b) => a - b); dA.sort((a, b) => a - b)
console.log(`diferencia emparejada D(V6) − D(V9-A): ${(pa.distancia - pb.distancia).toFixed(3)} · IC95 [${dif[49].toFixed(3)}, ${dif[1949].toFixed(3)}] · P(V6 mayor) ${(dif.filter(x => x > 0).length / 2000).toFixed(2)}`)
const mb = m(dA); console.log(`sesgo del bootstrap de D(V6): media remuestreada ${mb.toFixed(3)} frente a ${pa.distancia}; IC «básico» (2D − percentiles) [${(2 * pa.distancia - dA[1949]).toFixed(2)}, ${(2 * pa.distancia - dA[49]).toFixed(2)}]`)
// sensibilidad: D con el error del dato solo (sin la dispersión del modelo en el denominador)
const { DATOS } = P.real(3)
