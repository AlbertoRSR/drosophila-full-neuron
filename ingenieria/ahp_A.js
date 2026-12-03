// Ingeniero, 22/11/2026. Cuenta de comprobación LIGERA (una neurona, sin ruido, < 10 s simulados): ¿cuánto baja el soma tras UN disparo con A 2 nS?
// y ¿cuánto baja con una corriente de prueba igual a la de A tras un disparo (13,4 pA) sin disparos? Contrasta la cuenta de servilleta.
// Uso: CONFIG=banco/config_corregido.json ANS=2 UMBRAL=-42 node ingenieria/ahp_A.js
process.env.CONFIG = process.env.CONFIG || '~/jarvis-hud/fly/fusion/ln/equipo/banco/config_corregido.json'
const B = require('~/jarvis-hud/fly/fusion/ln/equipo/banco/banco_full.js')
const cfg = { ...B.leerConfig(), sig: 0 }
function corrida(extra, umbral, quitar) {
  const c = { ...cfg, umbral, quitar: quitar || [] }, { b } = B.crear(c, true), FUGA = B.sello(c, b)
  const sp = []; b.onSpike((n, t) => sp.push(t))
  let I = 0; const ms = () => { b.setCurrent(0, I + 1000 * (0 - b.v(0)) / FUGA); b.run(1) }
  for (let q = 0; q < 8000; q++) ms()
  const t0 = b.t, v = [], ad = []
  I = c.paso; for (let q = 0; q < 3000; q++) { if (extra) I = c.paso + extra(q); ms(); v.push(b.v(0)); const a = b.adaptacion(0), u = b.umbralEfectivo(0); ad.push({ x: a.x, ca: a.calcio, bomba: a.bomba_mV, F: u.subeF_mV, C: u.subeC_mV, zona: u.zona_mV }) }
  return { v, ad, sp: sp.map(t => t - t0), rt: b.rTotal(0) }
}
const f = x => (x == null || isNaN(x) ? String(x) : (+x).toFixed(2))
// 1) sin disparos (umbral +100): meseta y respuesta a −13,4 pA de 1000 a 1150 ms
const s0 = corrida(null, 100), s1 = corrida(q => (q >= 1000 && q < 1150 ? -13.4 : 0), 100)
console.log('rTotal', JSON.stringify(s0.rt))
console.log('sin disparos: meseta a 1000 ms', f(s0.v[999]), '· a 3000', f(s0.v[2999]), '· subeF', f(s0.ad[999].F), 'subeC 1 s / 3 s', f(s0.ad[999].C), f(s0.ad[2999].C))
for (const d of [5, 20, 50, 100, 149, 200, 300]) console.log(`  −13,4 pA durante 150 ms: ΔV a ${d} ms = ${f(s1.v[999 + d] - s0.v[999 + d])} mV`)
// 2) con disparos, umbral del config
const u = +(process.env.UMBRAL || -42), s2 = corrida(null, u), s3 = corrida(null, u, ['A'])
console.log(`con disparos (umbral ${u}, A ${cfg.ans} nS, sin ruido): disparos en 3 s`, s2.sp.length, '→', s2.sp.slice(0, 12).map(t => t.toFixed(0)).join(' '))
console.log('   sin A:', s3.sp.length, '→', s3.sp.slice(0, 12).map(t => t.toFixed(0)).join(' '))
const t1 = Math.round(s2.sp[s2.sp.length - 1] || 0)
for (const k of [0, 1, 2, 3].map(j => Math.round(s2.sp[j] || -1)).filter(x => x >= 0)) {
  const row = [-5, 2, 10, 50, 100, 150, 200, 300].filter(d => k + d >= 0 && k + d < 3000).map(d => `${d}:${f(s2.v[k + d])}/x${s2.ad[k + d].x.toFixed(3)}`)
  console.log(`  disparo a ${k} ms → soma(mV)/x ${row.join('  ')}`)
}
console.log('  último disparo', t1, 'ms; bomba a 3 s', f(s2.ad[2999].bomba), 'mV; subeC a 3 s', f(s2.ad[2999].C), '; zona-umbral a 3 s', f(s2.ad[2999].zona - (u + s2.ad[2999].F + s2.ad[2999].C)))
