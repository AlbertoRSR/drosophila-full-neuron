// cuenta sin simular con la calibración de M5-3 (σ_i 0,731 nS a D6 1,71; sd real de la lectura → se usa real_sd 1,71 de referencia) — ligero, REMOTO=0
const path = require('path'), F3 = require('../full3.js'), E = path.join(__dirname, '..', '..')
require.cache[require.resolve(path.join(E, 'motor2', 'full2.js'))] = { id: 'f', filename: path.join(E, 'motor2', 'full2.js'), loaded: true, exports: F3 }
const L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), T = L.tabla({ h: 'ODowd', ka: 3.5, P: 0, tau: 3580, s: 'Wang' }, { gNa: 60, gKdr: 30, A: 1 }, ['EK_3C', 'm3_distal_200', 'm3_ruido_sinaptico']); T.motor3.tau_fuga_ms = 167.1558508406937
const rz = { sigma_e_nS: 0, sigma_i_nS: 0.731, real_sd: 1.71 }
for (const D6 of [1.71, 1.87]) console.log(JSON.stringify(require('../fisico3.js').fraccionNegativa(F3, T, rz, D6)))
