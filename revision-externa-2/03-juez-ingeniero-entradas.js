// 03-juez-ingeniero-entradas.js — juez ingeniero, 2.ª revisión externa (28/11/2026). SOLO LECTURA.
// Sinapsis de ENTRADA de las 4 lLN2F_b en el conectoma de uso (lab/motor/conectoma-fusion.bin.gz, el que simula integrar.js; subconjunto
// ORN + PN + LN), por clase y signo de la presináptica. Pregunta: ¿la 115447 (calla en 18 de 20 semillas) recibe menos que las otras?
// Uso: nice timeout 300 node revision-externa-2/03-juez-ingeniero-entradas.js
'use strict'
const fs = require('fs'), zlib = require('zlib')
const ML = '~/jarvis-hud/lab/motor/', DR = __dirname + '/../motor2/datos_red/'
const gz = f => { const b = zlib.gunzipSync(fs.readFileSync(f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) }
const csv = f => zlib.gunzipSync(fs.readFileSync(f)).toString().trim().split('\n')
const split = l => { if (!l.includes('"')) return l.split(','); const o = []; let c = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(c); c = '' } else c += ch } o.push(c); return o }
const clase = new Map(); { const t = csv(DR + 'classification-fafb-v783.csv.gz'), h = t[0].split(','), ir = h.indexOf('root_id'), ic = h.indexOf('class'); for (let k = 1; k < t.length; k++) { const c = t[k].split(','); clase.set(c[ir], c[ic]) } }
const cl = [], tp = []; { const t = csv(DR + 'neuronas_fusion.csv.gz'), h = t[0].split(','); for (let k = 1; k < t.length; k++) { const c = split(t[k]), i = +c[h.indexOf('indice')]; cl[i] = clase.get(c[h.indexOf('root_id_fafb')]) || ''; tp[i] = c[h.indexOf('tipo')] } }
const con = gz(ML + 'conectoma-fusion.bin.gz'), u = new Uint32Array(con, 0, 3), N = u[1], E = u[2]
const RP = new Uint32Array(con, 12, N + 1), PO = new Uint32Array(con, 12 + (N + 1) * 4, E), W = new Int16Array(con, 12 + (N + 1) * 4 + E * 4, E)
const T = [7178, 58146, 110077, 115447], acc = Object.fromEntries(T.map(t => [t, { ORN: 0, PN: 0, 'LN+': 0, 'LN-': 0, nORN: 0, nPN: 0, nLNp: 0, nLNn: 0 }]))
const enSub = i => cl[i] === 'olfactory' || cl[i] === 'ALPN' || cl[i] === 'ALLN'
for (let j = 0; j < N; j++) { if (!enSub(j)) continue
  for (let e = RP[j]; e < RP[j + 1]; e++) { const a = acc[PO[e]]; if (!a) continue; const w = W[e]
    if (cl[j] === 'olfactory') { a.ORN += w; a.nORN++ } else if (cl[j] === 'ALPN') { a.PN += w; a.nPN++ } else if (w > 0) { a['LN+'] += w; a.nLNp++ } else { a['LN-'] -= w; a.nLNn++ } } }
console.log('destino | tipo | ORN (sinapsis/parejas) | PN | LN excitadoras | LN inhibidoras | excitación total')
for (const t of T) { const a = acc[t]; console.log(t, '|', tp[t], '|', `${a.ORN}/${a.nORN}`, '|', `${a.PN}/${a.nPN}`, '|', `${a['LN+']}/${a.nLNp}`, '|', `${a['LN-']}/${a.nLNn}`, '|', a.ORN + a.PN + a['LN+']) }
