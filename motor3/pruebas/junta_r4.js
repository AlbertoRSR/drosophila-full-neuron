// motor3/pruebas/junta_r4.js — junta de evaluación (PLAN §14.48): ¿por qué el mejor del motor 3 (r4: distal 200, O'Dowd × Wang, g_Na 60, g_Kdr 30, A 3) da UN
// solo disparo en la 3C? Prueba corta (3C sin ruido, 50 pA, 6 s) quitando piezas de una en una con el MISMO pasivo (sello y τ_fuga del banco; no se recalibra:
// es diagnóstico, no candidato). Registra en la zona (compartimento más alto): h, s1, s2 de Para, n·hK de Shab, g de A, a +5/+50/+200/+1000 ms del 1.er disparo.
// Ingeniero, 23/11/2026. Simula la neurona → PC (turno.sh).
'use strict'
const path = require('path'), E = path.join(__dirname, '..', '..'), F3 = require('../full3.js')
require.cache[require.resolve(path.join(E, 'motor2', 'full2.js'))] = { id: 'f', filename: path.join(E, 'motor2', 'full2.js'), loaded: true, exports: F3 }
delete process.env.EN; const L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), f = (x, d = 3) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
const RS = 1283.9500683634005, TAUF = 167.1558508406937
function tabla(mod) { const T = L.tabla({ h: 'ODowd', ka: 3.5, P: 0, tau: 3580, s: 'Wang' }, { gNa: 60, gKdr: mod.gKdr ?? 30, A: mod.A ?? 3 }, ['EK_3C', 'm3_distal_200']); T.motor3.tau_fuga_ms = TAUF
  if (mod.sinS) for (const c of T.canales.para.compuertas) if (c.nombre === 's1' || c.nombre === 's2') { c.inf = { vh: 1000, k: -5 } }   // sin inactivación lenta (s ≡ 1)
  if (mod.sinHK) { const sh = T.canales.shab; if (sh.grupos) sh.grupos = sh.grupos.map(g => ({ ...g, suelo: 1 })) }   // Shab sin su inactivación lenta hK
  return T }
const CASOS = [['base (r4)', {}], ['sin A', { A: 0 }], ['A × 3 (9 nS)', { A: 9 }], ['sin Shab (g_Kdr 0)', { gKdr: 0 }], ['Shab × 3 (g_Kdr 90)', { gKdr: 90 }], ['Shab sin hK', { sinHK: true }], ['sodio sin s (inactivación lenta)', { sinS: true }]]
for (const [nom, mod] of CASOS) { let T; try { T = tabla(mod) } catch (e) { console.log(nom, 'ERROR', e.message); continue }
  const S = F3.crearSola(T), n = S.neurona, M = n.M, ts = []; S.onSpike((i, t) => ts.push(t))
  try { L.equilibrioSello(S, { P: T, Rsello: RS }) } catch (e) { console.log(nom, 'sin equilibrio sellado:', e.message.slice(0, 80)); continue }
  const ip = M.inst.findIndex(I => I.nombre === 'para' && I.k === M.kZona[M.kZona.length - 1]), I0 = M.inst[ip], gix = nm => I0.off + I0.ch.gates.findIndex(g => g.nombre === nm)
  const ish = M.inst.find(I => I.nombre === 'shab' && I.k === I0.k), iA = M.inst.find(I => I.nombre === 'kca_A' && I.k === I0.k)
  const muestra = () => ({ V: f(n.V[I0.k], 1), h: f(n.x[gix('h')]), s1: f(n.x[gix('s1')]), s2: f(n.x[gix('s2')]), shab: ish ? f(ish.ch.abierto(n.x, ish.off), 4) : '-', gA: iA ? f(iA.g * iA.ch.abierto(n.x, iA.off), 3) : '-' })
  for (let q = 0; q < 2000; q++) { S.setCurrent(0, 1000 * (0 - S.v(0)) / RS); S.run(1) }
  const antes = muestra(), t0 = S.t, reg = {}; let t1 = null
  for (let q = 0; q < 6000; q++) { S.setCurrent(0, 50 + 1000 * (0 - S.v(0)) / RS); S.run(1)
    if (t1 === null && ts.some(t => t > t0)) t1 = S.t
    if (t1 !== null) for (const d of [5, 50, 200, 1000]) if (!reg[d] && S.t >= t1 + d) reg[d] = muestra() }
  const sp = ts.filter(t => t > t0).map(t => +((t - t0) / 1000).toFixed(3))
  console.log(`\n== ${nom}: disparos ${sp.length} ${JSON.stringify(sp.slice(0, 10))}\n   antes del escalón ${JSON.stringify(antes)}\n   tras el 1.º: ${Object.entries(reg).map(([d, m]) => `+${d} ms ${JSON.stringify(m)}`).join(' | ')}`) }
