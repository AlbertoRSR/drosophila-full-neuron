// motor/f3/prueba_f3.js (técnico, 23/11/2026; fase 3, PLAN §14): ¿hace el candidato motor/f3/flybrain-real.js lo que dice? (la igualdad con todo apagado la da motor/igualdad.js)
//   (1) E.nS y B.nS: la conductancia ya no depende de la R de la neurona (con rho, la E de la Full con R 630 salía 1,054 nS en vez de 0,5535 = 0,041 × 13,5).
//   (2) gancho full2 encendido: una Full dedicada dentro de este motor = la misma dentro de motor2/flybrain-real.js (bit a bit), con el juego de prueba de motor2.
'use strict'
const path = require('path'), C = require('./flybrain-real.js'), M2 = require('../../motor2/flybrain-real.js'), { juego, sha, ou } = require('../../motor2/pruebas/comun.js')
console.log(`PRUEBA F3 · ${new Date().toISOString()} · candidato sha256 ${sha(path.join(__dirname, 'flybrain-real.js'))} · full2.js ${sha(path.join(__dirname, 'full2.js'))}`); let f = 0
const ok = (c, t) => { if (!c) f++; console.log(`  ${c ? '✓' : '✗'} ${t}`) }
for (const R of [1200, 630]) { const mem = { R: [R], C: [13.5], V0: [-63], dist: [23], C2: [581.21], tau: [66] }
  const gE = b => b.adaptacion(0).rhoE * 1000 / R
  const rho = C.createBrainReal(mem, null, { dt: 0.05, adapt: { E: { rho: [0.6642] }, B: { rho: [1.5] } } }), ns = C.createBrainReal(mem, null, { dt: 0.05, adapt: { E: { nS: [0.5535] }, B: { nS: [1.25] } } })
  ok(Math.abs(gE(ns) - 0.5535) < 1e-6, `R ${R}: E con rho 0,6642 → ${gE(rho).toFixed(4)} nS; con E.nS 0,5535 → ${gE(ns).toFixed(4)} nS (no depende de R)`) }
{ const P = juego(), pA = q => (q < 300 ? 0 : q < 4300 ? 50 + 30 * Math.sin(q / 37) : -20)
  const corre = mod => { const b = mod.createBrainReal({ R: [630], C: [13.5], V0: [-63], dist: [1000] }, null, { dt: 0.05, full2: { idx: [0], param: P } }), n = ou(11, 80, 4.9), ts = [], vs = []; b.onSpike((i, t) => ts.push(t))
    for (let q = 0; q < 5000; q++) { b.setCurrent(0, pA(q) + n(1)); b.run(1); vs.push(b.v(0), b.vZona(0), b.v2(0)) } return { ts, vs } }
  const a = corre(C), m = corre(M2), ig = a.ts.length === m.ts.length && a.ts.every((t, k) => Object.is(t, m.ts[k])) && a.vs.every((v, k) => Object.is(v, m.vs[k]))
  ok(ig, `gancho full2 encendido: ${a.ts.length} disparos y 5000 ms × 3 voltajes idénticos a motor2 (${ig ? 'bit a bit' : 'DISTINTOS'})`) }
console.log(f ? `PRUEBA_F3_FALLA (${f})` : 'PRUEBA_F3_OK')
