// Exploración (no decide nada): rangos de g_Na y g_Kdr donde la célula existe y dispara. Uso: turno.sh banco/f2/explora.js GNA=a,b GKDR=a,b S=Wang ...
const L = require('./f2lib.js'), env = process.env, fs = require('fs')
const combo = { h: env.H || 'ODowd', ka: +(env.KA || 4.3), P: env.P === '0' ? 0 : (env.P || 'wang'), s: env.S || 'Wang', tau: +(env.TAU || 3580) }
const out = { fecha: new Date().toISOString(), shas: L.SHAS(), combo, filas: [] }
for (const gNa of env.GNA.split(',').map(Number)) for (const gKdr of env.GKDR.split(',').map(Number)) {
  const t0 = Date.now(), c3 = L.celula3C(combo, { gNa, gKdr, A: +(env.A || 3) })
  if (c3.imposible) { out.filas.push({ gNa, gKdr, imposible: c3.imposible }); console.log(gNa, gKdr, 'IMPOSIBLE', c3.imposible); continue }
  const sk = L.sekiUmbral(L.celulaSeki(c3)), d7 = L.corre3C(c3, { sig: 0, taui: 40, semilla: 1, hasta1: true }).sp.find(t => t > 0)
  const r = { gNa, gKdr, Rsello: c3.Rsello, union: c3.union_nS, P: c3.Pusado, ...sk, D7_sinruido: d7, seg: (Date.now() - t0) / 1000 }
  out.filas.push(r); console.log(JSON.stringify(r)) }
fs.writeFileSync(__dirname + '/../resultados/f2_explora_' + (env.ETIQUETA || 'x') + '.json', JSON.stringify(out, null, 1))
