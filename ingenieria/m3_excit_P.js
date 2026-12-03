// ingenieria/m3_excit_P.js — ¿es posible el pasivo de la 3C (D1 −45,3, ΔV 21,75) en el motor 3 con P > 0 (margen de la mezcla)? Solo estacionario → REMOTO=0.
'use strict'
const path = require('path'), E = path.join(__dirname, '..'), F3 = require(path.join(E, 'motor3', 'full3.js'))
require.cache[require.resolve(path.join(E, 'motor2', 'full2.js'))] = { id: 'f', filename: path.join(E, 'motor2', 'full2.js'), loaded: true, exports: F3 }
const L = require(path.join(E, 'banco', 'f2', 'f2lib.js'))
for (const [P, g, zona] of [['wang', 58, 'repartida'], ['wang', 30, 'repartida'], ['wang', 15, 'repartida'], ['lin', 30, 'repartida'], ['wang', 58, 'tronco'], ['wang', 120, 'tronco']]) {
  const t0 = Date.now(), T = L.tabla({ h: 'Ping', ka: 3.5, P, tau: 3580, s: 'TEH1' }, { gNa: g, gKdr: 10, A: 1 }, ['EK_3C', ...(zona === 'tronco' ? ['m3_solo_tronco'] : [])])
  let txt; try { const r = F3.rPasivaPara(T, { Vantes: -45.3, dV: 21.75, Ipaso: 50, Esello: 0, medida: 'estacionario' }); txt = `posible: sello ${(r.Rsello / 1000).toFixed(2)} GΩ, τ_fuga ${r.tau_fuga_ms.toFixed(0)} ms` } catch (e) { txt = 'IMPOSIBLE · ' + e.message.slice(0, 170) }
  console.log(`P ${P} (modelo ${T._P_usado.valor}) g ${g} ${zona}: ${txt} (${((Date.now() - t0) / 1000).toFixed(0)} s)`) }
