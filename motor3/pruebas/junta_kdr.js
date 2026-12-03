// motor3/pruebas/junta_kdr.js — junta (PLAN §14.48): r4 distal 200 (O'Dowd × Wang, g_Na 60, A 3) con g_Kdr por ENCIMA del borde de la malla de la ronda 4 (30):
// pasivo estacionario a 40/50/60 pA (recalculado de verdad) y una 3C sin ruido a 50 pA con ese pasivo (informativa). → PC.
'use strict'
const path = require('path'), E = path.join(__dirname, '..', '..'), F3 = require('../full3.js')
require.cache[require.resolve(path.join(E, 'motor2', 'full2.js'))] = { id: 'f', filename: path.join(E, 'motor2', 'full2.js'), loaded: true, exports: F3 }
delete process.env.EN; const L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), f = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
for (const gK of [30, 60, 90, 150]) { const T = L.tabla({ h: 'ODowd', ka: 3.5, P: 0, tau: 3580, s: 'Wang' }, { gNa: 60, gKdr: gK, A: 3 }, ['EK_3C', 'm3_distal_200']); let r50 = null, txt = []
  for (const I of [40, 50, 60]) { try { const r = F3.rPasivaPara(T, { Vantes: -45.3, dV: 21.75, Ipaso: I, Esello: 0, medida: 'estacionario' }); if (I === 50) r50 = r; txt.push(`${I} pA posible (τ ${f(r.tau_fuga_ms, 0)})`) } catch (e) { txt.push(`${I} pA IMPOSIBLE`) } }
  let sp = []; if (r50) { const S = F3.crearSola(r50.P), ts = []; S.onSpike((i, t) => ts.push(t)); L.equilibrioSello(S, { P: r50.P, Rsello: r50.Rsello }); for (let q = 0; q < 2000; q++) { S.setCurrent(0, 1000 * (0 - S.v(0)) / r50.Rsello); S.run(1) } const t0 = S.t
    for (let q = 0; q < 6000; q++) { S.setCurrent(0, 50 + 1000 * (0 - S.v(0)) / r50.Rsello); S.run(1) } sp = ts.filter(t => t > t0).map(t => +((t - t0) / 1000).toFixed(3)); const pre = ts.filter(t => t <= t0).length; txt.push(`3C sin ruido: ${sp.length} disparos ${JSON.stringify(sp.slice(0, 12))}, antes ${pre}`) }
  console.log(`g_Kdr ${gK}: ${txt.join(' · ')}`) }
