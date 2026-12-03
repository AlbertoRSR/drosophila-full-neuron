// motor2/pruebas/ruido_en.js (técnico, 23/11/2026; adenda 5c, PLAN §14.25–14.27): MONTAJE del ruido de conductancia en banco/f2/f2lib.js.
//   (1) SIN EN: corre3C y reposo idénticos BIT A BIT a la f2lib de antes (f2lib_antes_EN.js), mismas semillas.
//   (2) EN = ±∞: idéntico bit a bit a sin EN (adenda 5c, punto 5). (3) EN = ±1e9: diferencia máx. del voltaje (información; ≈ 1e-7 relativo).
//   (4) el factor (EN − V)/(EN − VREF) vale 1 en V = VREF. (5) calibrarEN con pocas semillas (información: E_n y D13).
//   Con motor 2 directamente, o con el motor 3: turno.sh motor3/banco3.js SCRIPT=motor2/pruebas/ruido_en.js
'use strict'
const path = require('path'), E = path.join(__dirname, '..', '..'), N = require(path.join(E, 'banco', 'f2', 'f2lib.js')), O = require(path.join(E, 'banco', 'f2', 'f2lib_antes_EN.js'))
const motor = N.SHAS().motor || 'motor2'; console.log(`RUIDO EN · ${new Date().toISOString()} · ${motor} · f2lib ${N.sha(path.join(E, 'banco', 'f2', 'f2lib.js')).slice(0, 8)} · antes ${N.sha(path.join(E, 'banco', 'f2', 'f2lib_antes_EN.js')).slice(0, 8)}`)
let f = 0; const ok = (c, t) => { if (!c) f++; console.log(`  ${c ? '✓' : '✗'} ${t}`) }, ig = (a, b) => a.length === b.length && a.every((x, k) => Object.is(x, b[k]))
const ev = process.env, combo = { h: ev.H || 'Ping', ka: +(ev.KA || 5), P: 0, tau: +(ev.TAU || 1500), s: ev.S || 'TEH1' }, dens = { gNa: +(ev.GNA || 181.019), gKdr: +(ev.GKDR || 0.1), A: +(ev.A || 3) }   // punto por variables (motor 3: otra g_Na)
const c3n = N.celula3C(combo, dens, 50, [], 'estacionario'), c3o = O.celula3C(combo, dens, 50, [], 'estacionario')
if (c3n.imposible) { console.log('pasivo imposible en este motor: ' + c3n.imposible); process.exit(0) }
const rz = { sig: 10.5, taui: 60 }
for (const s of [1, 2]) { const a = N.corre3C(c3n, { ...rz, semilla: s, dur: 1500, post: 0, en: null }), b = O.corre3C(c3o, { ...rz, semilla: s, dur: 1500, post: 0 })
  ok(ig(a.v, b.v) && ig(a.sp, b.sp), `(1) corre3C sin EN, semilla ${s}: ${a.v.length} voltajes y ${a.sp.length} disparos idénticos bit a bit a la f2lib de antes`)
  const i = N.corre3C(c3n, { ...rz, semilla: s, dur: 1500, post: 0, en: Infinity }), mi = N.corre3C(c3n, { ...rz, semilla: s, dur: 1500, post: 0, en: -Infinity })
  ok(ig(i.v, a.v) && ig(mi.v, a.v), `(2) E_n = +∞ y −∞, semilla ${s}: idénticos bit a bit a sin EN`)
  const g = N.corre3C(c3n, { ...rz, semilla: s, dur: 1500, post: 0, en: -1e9 }); let d = 0; for (let k = 0; k < g.v.length; k++) d = Math.max(d, Math.abs(g.v[k] - a.v[k]))
  console.log(`    (3) E_n = −1e9: diferencia máx. del voltaje ${d.toExponential(2)} mV (${g.sp.length} / ${a.sp.length} disparos)`) }
{ const a = N.reposo(c3n, { ...rz, semilla: 3, ms: 2500, en: null }), b = O.reposo(c3o, { ...rz, semilla: 3, ms: 2500 }), c = N.reposo(c3n, { ...rz, semilla: 3, ms: 2500, en: Infinity })
  ok(Object.is(a.v, b.v) && a.n === b.n && Object.is(c.v, a.v) && c.n === a.n, `(1)+(2) reposo (D17) sin EN = antes = E_n ∞: V media ${a.v.toFixed(4)} mV, ${a.n} disparos`) }
ok(N.ruidoI(7, -23.55, -55) === 7 && N.ruidoI(7, -45.3, -55) !== 7, `(4) factor = 1 en V = VREF (−23,55); en −45,3 con E_n −55: ${(N.ruidoI(1, -45.3, -55)).toFixed(4)}`)
{ const t0 = Date.now(), r = N.calibrarEN(c3n, rz, { NS: 2 }); console.log(`    (5) calibrarEN (2 semillas, información; punto ${JSON.stringify(combo)} ${JSON.stringify(dens)}): ${r.imposible ? 'IMPOSIBLE: ' + r.imposible + ' · borde ' : ''}E_n ${r.EN.toFixed(2)} mV · D13 ${r.D13.toFixed(3)} (real ${r.real}) · tramo ${r.tramo || '—'} · ${r.evaluaciones.length} evaluaciones · ${((Date.now() - t0) / 1000).toFixed(0)} s`) }
console.log(f ? `RUIDO_EN_FALLA (${f})` : 'RUIDO_EN_OK')
