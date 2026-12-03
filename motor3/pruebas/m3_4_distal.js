// motor3/pruebas/m3_4_distal.js — MONTAJE de la zona «distal» (ronda 4, PLAN §14.40). Ingeniero, 23/11/2026. Simula la neurona → PC (turno.sh).
// Uso: PARTE=igualdad | D=150|200|250
//  igualdad: full3 nuevo con zona 'repartida' = full3 v1 (copia de prueba motor3/full3_v1.js = full3.js.bak-20261123-1136) BIT A BIT en una 3C sin ruido (sello, 2 s antes, 3 s de escalón 50 pA).
//  D: zona distal desde D µm, curvas O'Dowd × Wang (k_a 3,5, τ 3580, P 0), g_Kdr 3, A 1, g_Na {10, 30} nS/pF (de MONTAJE ⚪, no calibradas):
//     pasivo estacionario a 40 y 50 pA (posible / imposible; residuo), reposo libre (valor y residuo) y una 3C SIN ruido a 50 pA (informativa: disparos,
//     primer disparo, máximo del soma) — NO es calibración ni diana.
'use strict'
const path = require('path'), E = path.join(__dirname, '..', '..')
const F3 = require('../full3.js'), V1 = process.env.PARTE === 'igualdad' ? require('../full3_v1.js') : null   // v1 ANTES de sustituir full2 en la caché (la v1 también usa full2)
require.cache[require.resolve(path.join(E, 'motor2', 'full2.js'))] = { id: 'f', filename: path.join(E, 'motor2', 'full2.js'), loaded: true, exports: F3 }
const L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), f = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
if (process.env.PARTE === 'igualdad') {
  const T = L.tabla({ h: 'Ping', ka: 3.5, P: 0, tau: 3580, s: 'TEH1' }, { gNa: 58, gKdr: 10, A: 1 }, ['EK_3C']); T.motor3.tau_fuga_ms = 1133.34
  const Sa = F3.crearSola(T), Sb = V1.crearSola(JSON.parse(JSON.stringify(T))); let mx = 0, na = 0, nb = 0; Sa.onSpike(() => na++); Sb.onSpike(() => nb++)
  for (let q = 0; q < 5000; q++) { for (const S of [Sa, Sb]) { S.setCurrent(0, (q >= 2000 ? 50 : 0) + 1000 * (0 - S.v(0)) / 11421.67); S.run(1) } mx = Math.max(mx, Math.abs(Sa.v(0) - Sb.v(0)), Math.abs(Sa.vZona() - Sb.vZona())) }
  const rep = Math.max(...Array.from(Sa.neurona.Vreposo, (v, k) => Math.abs(v - Sb.neurona.Vreposo[k])))
  console.log(`igualdad repartida (nuevo = v1): dif. máx. ${mx} mV (reposo ${rep}) · disparos ${na}/${nb} → ${mx === 0 && rep === 0 && na === nb ? 'BIT A BIT ✓' : '✗'}`)
  process.exit(0) }
const D = +(process.env.D || 200)
for (const gNa of [10, 30]) {
  const T = L.tabla({ h: 'ODowd', ka: 3.5, P: 0, tau: 3580, s: 'Wang' }, { gNa, gKdr: 3, A: 1 }, ['EK_3C', `m3_distal_${D}`])
  const M0 = (() => { const Q = JSON.parse(JSON.stringify(T)); Q._P_usado = T._P_usado; Q._variantes = T._variantes; Q.motor3.tau_fuga_ms = 300; return F3.compilarModelo(Q) })()
  const Cz = Array.from(M0.kZona).reduce((s, k) => s + M0.C[k], 0)
  console.log(`\n== distal ${D} µm · g_Na ${gNa} nS/pF · zona ${M0.kZona.length} compartimentos, ${f(Cz)} pF, g_Na total ${f(gNa * Cz, 1)} nS`)
  let c3 = null
  for (const I of [40, 50]) { try { const r = F3.rPasivaPara(T, { Vantes: -45.3, dV: 21.75, Ipaso: I, Esello: 0, medida: 'estacionario' }); console.log(`  pasivo ${I} pA: POSIBLE · sello ${f(r.Rsello / 1000, 2)} GΩ · τ_fuga ${f(r.tau_fuga_ms, 0)} ms`); if (I === 50) c3 = r }
    catch (e) { console.log(`  pasivo ${I} pA: IMPOSIBLE · ${e.message.slice(0, 140)}`) } }
  if (!c3) continue
  const S = F3.crearSola(c3.P), n = S.neurona
  console.log(`  reposo libre: soma ${f(n.Vreposo[0])} · zona máx ${f(n.vZonaMax())} mV · residuo del estacionario ${n.residuoEstacionario.toExponential(1)} pA`)
  const ts = []; S.onSpike((i, t) => ts.push(t)); let vmax = -1e9, t0 = null
  for (let q = 0; q < 11000; q++) { S.setCurrent(0, (q >= 8000 ? 50 : 0) + 1000 * (0 - S.v(0)) / c3.Rsello); S.run(1); if (q === 7999) t0 = S.t; if (q >= 8000) vmax = Math.max(vmax, S.v(0)) }
  const sp = ts.filter(t => t > t0).map(t => (t - t0) / 1000), antes = ts.filter(t => t <= t0).length
  console.log(`  3C sin ruido (50 pA, 3 s; informativa): disparos antes ${antes} · en el escalón ${sp.length}${sp.length ? ` (primero a ${f(sp[0], 3)} s)` : ''} · máximo del soma ${f(vmax, 1)} mV`) }
