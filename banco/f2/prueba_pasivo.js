// Prueba del pasivo corregido (no simula en el tiempo): casos que antes salían IMPOSIBLES.
const L = require('./f2lib.js')
for (const [c, d] of [[{ h: 'ODowd', ka: 5, P: 0, tau: 1500, s: 'Wang' }, { gNa: 16, gKdr: 10, A: 3 }], [{ h: 'ODowd', ka: 4.3, P: 0, tau: 3580, s: 'Wang' }, { gNa: 16, gKdr: 10, A: 3 }], [{ h: 'ODowd', ka: 5, P: 0, tau: 1500, s: 'Wang' }, { gNa: 22.627, gKdr: 1, A: 3 }], [{ h: 'ODowd', ka: 4.3, P: 'lin', tau: 3580, s: 'Wang' }, { gNa: 64, gKdr: 1, A: 3 }]]) {
  const r = L.celula3C(c, d); console.log(JSON.stringify(c), JSON.stringify(d), r.imposible ? 'IMPOSIBLE ' + r.imposible : `unión ${r.union_nS.toFixed(4)} nS · sello ${r.Rsello.toFixed(0)} MΩ · vía ${r.via}`)
  if (!r.imposible) { const F2 = L.F2, n = new F2.Neurona(F2.compilarModelo(r.P), { dt: 0.05 }) } }
