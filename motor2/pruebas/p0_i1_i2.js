// motor2/pruebas/p0_i1_i2.js (técnico, 22/11/2026). Prueba P0, niveles I1 e I2 del plano (informes/ingenieria-fase2.md §3). Criterios escritos ANTES:
//   I1 FONTANERÍA: full2 en modo «pasivo equivalente» (DOS compartimentos con las MISMAS C, C2, unión y fuga que la Full de dos partes del motor, sin canales,
//      todas las entradas en la parte cercana, sin fuerza de empuje) frente a esa Full en el motor REAL (lab/motor, sin adaptación, dist 1000: no dispara).
//      Mismas entradas: escalón + OU por el electrodo, una neurona que la excita (sinapsis en corriente) y otra que la inhibe por conductancia, 6 s.
//      CRITERIO: voltaje cercano y lejano < 0,05 mV en cada ms.
//   I2 full2.js SUELTO = DENTRO DEL MOTOR: el mismo banco (juego de prueba, dt 0,05, 6 s, escalón + seno + OU) con crearSola y con motor2/flybrain-real.js
//      (una neurona full2). CRITERIO: instantes de disparo idénticos y voltajes (cuerpo, SIZ, ramas) idénticos bit a bit en cada ms.
'use strict'
const { F2, juego, cabecera, ou } = require('./comun.js'), path = require('path')
const REAL = require('~/jarvis-hud/lab/motor/flybrain-real.js'), M2 = require(path.join(__dirname, '..', 'flybrain-real.js'))
cabecera('P0 · I1 + I2'); let fallos = 0
// ------------------------------------------------ I1
{ const C = 13.5, C2 = 581.2, tau = 66, R = 630, V0 = -63, g1 = C / tau, g2 = C2 / tau, x = 1000 / R - g1, gc = x * g2 / (g2 - x)
  const pas = { compartimentos: [{ nombre: 'cercana', C_pF: C }, { nombre: 'resto', C_pF: C2 }], uniones: [{ nS: gc }], fuga: { tau_ms: tau, E_mV: V0 },
    sitios: { electrodo: 'cercana', sinapsis: 'cercana', uniones: 'cercana', disparo: 'cercana' }, disparo: { umbral_mV: 1e9, histeresis_mV: 10 }, fuerzaEmpuje: false, canales: {}, EK_mV: -90, ENa_mV: 45 }
  const mem = { R: [R, 500, 500], C: [C, 10, 10], C2: [C2, 0, 0], tau: [tau, 0, 0], V0: [V0, -60, -60], dist: [1000, 1000, 1000] }
  const con = { rowptr: new Uint32Array([0, 0, 1, 2]), post: new Uint32Array([0, 0]), w: new Int16Array([10, -8]) }
  const corre = (mod, extra) => { const b = mod.createBrainReal(mem, con, { dt: 0.05, inhibicion: { ECl: [-71, -71, -71] }, ...extra }), n = ou(7, 80, 4.9), out = []
    for (let q = 0; q < 6000; q++) { b.setCurrent(0, (q < 500 ? 0 : q < 4500 ? 50 : -20) + n(1)); if (q > 600 && q < 3000 && q % 7 === 0) b.disparar(1); if (q > 1000 && q < 5000 && q % 13 === 0) b.disparar(2); b.run(1); out.push(b.v(0), extra.full2 ? b.full2(0).V.resto : b.v2(0)) }   // en full2, v2() da el sitio de las sinapsis (aquí la cercana): el resto se lee por nombre
    return out }
  const r = corre(REAL, {}), c = corre(M2, { full2: { idx: [0], param: pas } })
  let m1 = 0, m2 = 0; for (let k = 0; k < r.length; k += 2) { m1 = Math.max(m1, Math.abs(r[k] - c[k])); m2 = Math.max(m2, Math.abs(r[k + 1] - c[k + 1])) }
  const ex = Math.max(...r.filter((_, k) => k % 2 === 0)) - V0
  const ok = m1 < 0.05 && m2 < 0.05; if (!ok) fallos++
  console.log(`I1 pasivo equivalente (unión ${gc.toFixed(4)} nS; excursión máx. del cercano ${ex.toFixed(1)} mV): diferencia máx. cercana ${m1.toExponential(3)} mV · lejana ${m2.toExponential(3)} mV → ${ok ? '✓' : '✗'} (criterio < 0,05 mV)`) }
// ------------------------------------------------ I2
{ const P = juego(), pA = q => (q < 300 ? 0 : q < 4300 ? 50 + 30 * Math.sin(q / 37) : q < 5000 ? 15 : -20)
  const S = F2.crearSola(P, { dt: 0.05 }), ns = ou(11, 80, 4.9), ts = [], vs = []; S.onSpike((i, t) => ts.push(t))
  for (let q = 0; q < 6000; q++) { S.setCurrent(0, pA(q) + ns(1)); S.run(1); vs.push(S.v(0), S.vZona(0), S.v2(0)) }
  const b = M2.createBrainReal({ R: [630], C: [13.5], V0: [-63], dist: [1000] }, null, { dt: 0.05, full2: { idx: [0], param: P } }), nb = ou(11, 80, 4.9), tb = [], vb = []; b.onSpike((i, t) => tb.push(t))
  for (let q = 0; q < 6000; q++) { b.setCurrent(0, pA(q) + nb(1)); b.run(1); vb.push(b.v(0), b.vZona(0), b.v2(0)) }
  const igT = ts.length === tb.length && ts.every((t, k) => Object.is(t, tb[k])), igV = vs.every((v, k) => Object.is(v, vb[k]))
  if (!(igT && igV)) fallos++
  console.log(`I2 suelto = motor: ${ts.length} / ${tb.length} disparos (instantes ${ts.slice(0, 6).map(t => t.toFixed(2)).join(', ')}${ts.length > 6 ? '…' : ''}); instantes ${igT ? 'idénticos' : 'DISTINTOS'}; 6000 ms × 3 voltajes ${igV ? 'idénticos bit a bit' : 'DISTINTOS'} → ${igT && igV ? '✓' : '✗'}`)
  console.log(`   (lecturas del motor: membrana(0).partes ${b.membrana(0).partes}; reposo ${b.full2(0).reposo.map(v => v.toFixed(2)).join(' / ')} mV)`) }
console.log(fallos ? `P0_I1_I2_FALLA (${fallos})` : 'P0_I1_I2_OK')
