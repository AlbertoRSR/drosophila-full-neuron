// ingenieria/diag_fase2_iv2.js — diagnóstico fase 2, parte 2 (SOLO álgebra estacionaria, REMOTO=0). Ingeniero, 22/11/2026. No decide nada.
// (a) ventana de Para (m∞³·h∞·s) con cada h∞ (O'Dowd −40/6, Ping −48,3/6,1; Gunay −47/5 solo como comparación) y la de Gunay 2015 completa.
// (b) ¿cabe el potasio de la SIZ de Gunay (Ks/NaT 700/180, Kf/NaT 200/180; Tabla 6, modelo de 2 compartimentos) en el presupuesto pasivo de la 3C?
//     con el tallo de 51 MΩ y, como comparación, con el acoplamiento de Gunay (1,3 nS = 770 MΩ).
// (c) disponibilidad de Na (h∞·s∞) en el umbral de Seki (−36 corregido).
'use strict'
const path = require('path'), E = path.join(__dirname, '..'), L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), F2 = L.F2
const b = (V, vh, k) => 1 / (1 + Math.exp((vh - V) / k)), f = (x, d = 3) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
console.log('(a) ventana m∞³·h∞ (s = 1), máximo y valor en −36, −30, −25, −20 mV')
const gO = (V, ka) => b(V, -25, ka), mG3 = V => b(V, -29.13, 8.92) ** 3
const H = { "O'Dowd −40/6": V => b(V, -40, -6), 'Ping −48,3/6,1': V => b(V, -48.3, -6.1), 'Gunay −47/5': V => b(V, -47, -5) }
for (const [nh, hf] of Object.entries(H)) for (const [nm, mf] of [['g∞ −25/4,3', V => gO(V, 4.3)], ['g∞ −25/5', V => gO(V, 5)], ['m Gunay³', mG3]]) {
  let best = { v: 0, w: 0 }; for (let v = -70; v <= 0; v += 0.25) { const w = mf(v) * hf(v); if (w > best.w) best = { v, w } }
  console.log(`  ${nh} × ${nm}: máx ${f(100 * best.w, 2)} % en ${best.v} · ${[-36, -30, -25, -20].map(v => `${v}: ${f(100 * mf(v) * hf(v), 2)} %`).join(' · ')}`) }
console.log('(c) disponibilidad h∞·s∞ en −36 y −63,8 mV (s Wang −44,5/5,6; TEH1 −60,2/5; DUM −70/10,5)')
for (const [nh, hf] of Object.entries(H)) for (const [ns, sv] of [['Wang', [-44.5, 5.6]], ['TEH1', [-60.2, 5]], ['DUM', [-70, 10.5]]]) console.log(`  ${nh}, s ${ns}: −36 → h ${f(hf(-36))} · s ${f(b(-36, sv[0], -sv[1]))} · h·s ${f(hf(-36) * b(-36, sv[0], -sv[1]))} | −63,8 → s ${f(b(-63.8, sv[0], -sv[1]))}`)
// (b) presupuesto pasivo
console.log('(b) potasio de la SIZ de Gunay en nuestra zona (célula de la 3C, EK −97,9): ¿hay sello y unión que den D1 −45,3 y ΔV 21,75?')
const orig = F2.cargarTabla.bind(F2)
let EXTRA = null
F2.cargarTabla = (r, v) => { const P = orig(r, v); if (EXTRA) P.variantes = { ...P.variantes, diag: { parche: EXTRA } }; return P }
const casos = [
  ['A (Wang, gNa 11,3)', { h: 'ODowd', ka: 5, P: 0, tau: 1500, s: 'Wang' }, 11.314],
  ['B (TEH1, gNa 90,5)', { h: 'ODowd', ka: 5, P: 0, tau: 1500, s: 'TEH1' }, 90.51]]
for (const [nom, combo, gNa] of casos) for (const [et, ks, kf, tallo] of [
  ['base gKdr 1, Shaker 0,041', 1, 0.041, null], ['Kf de Gunay (Shaker zona = 1,11 × gNa), gKdr 1', 1, 1.11 * gNa, null],
  ['Ks de Gunay (gKdr = 3,9 × gNa), Shaker 0,041', 3.89 * gNa, 0.041, null], ['Ks y Kf de Gunay', 3.89 * gNa, 1.11 * gNa, null],
  ['Ks y Kf de Gunay + tallo 770 MΩ (acoplamiento de Gunay 1,3 nS)', 3.89 * gNa, 1.11 * gNa, 770],
  ['Ks de Gunay ×0,1 + tallo 770 MΩ', 0.389 * gNa, 1.11 * gNa, 770]]) {
  EXTRA = { densidades_nSporPF: { siz: { shaker: kf } } }
  let c3
  if (tallo) { // uniones es lista: se cambia la primera a mano tras construir la tabla
    const T = L.tabla(combo, { gNa, gKdr: ks, A: 3 }, ['EK_3C', 'diag']); T.uniones = [{ R_MOhm: tallo }, T.uniones[1]]
    try { const r = F2.rPasivaPara(T, { Vantes: -45.3, dV: 21.75, Ipaso: 50, Esello: 0 }); c3 = { Rsello: r.Rsello, union_nS: r.union_nS } } catch (e) { c3 = { imposible: e.message } } }
  else c3 = L.celula3C(combo, { gNa, gKdr: ks, A: 3 }, 50, ['diag'])
  console.log(`  ${nom} · ${et}: ${c3.imposible ? 'IMPOSIBLE · ' + c3.imposible.slice(0, 140) : `sello ${f(c3.Rsello / 1000, 2)} GΩ, unión ${f(c3.union_nS)} nS`}`) }
EXTRA = null
// estacionario del Shaker/Kf en −45,3 y −26 (por nS de gmax)
for (const v of [-63.8, -45.3, -36, -26, -20]) { const a = b(v, -17.55, 7.27) ** 4, bb = b(v, -45, -11), bs = b(v, -45, -6); console.log(`  Kf/Shaker estacionario en ${v}: a∞⁴ ${a.toExponential(2)} · b∞ (k 11) ${f(bb)} → ${(a * bb).toExponential(2)} · b∞ (k 6, Gunay) ${f(bs)} → ${(a * bs).toExponential(2)} por nS de gmax`) }
