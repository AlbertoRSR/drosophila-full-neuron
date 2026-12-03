// ingenieria/m3_excit.js — ¿por qué la zona del motor 3 (B1-m3) no llega al umbral? Ingeniero, 23/11/2026 (PLAN §14.31). NO simula la neurona en el tiempo:
// curva I–V CUASI-ESTÁTICA con el soma fijado (todas las compuertas en equilibrio salvo la inactivación lenta s, CONGELADA en s0 = su valor en el voltaje
// de mantenimiento del protocolo). Un tramo de pendiente negativa (pliegue) = la célula puede disparar al despolarizarla despacio; sin pliegue = no.
// Ligero (estacionarios del árbol) → REMOTO=0.
'use strict'
const path = require('path'), E = path.join(__dirname, '..'), F3 = require(path.join(E, 'motor3', 'full3.js'))
require.cache[require.resolve(path.join(E, 'motor2', 'full2.js'))] = { id: 'f', filename: path.join(E, 'motor2', 'full2.js'), loaded: true, exports: F3 }
const L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), f = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
const combo = { h: 'Ping', ka: 3.5, P: 0, tau: 3580, s: 'TEH1' }, TAUF = 1133.34   // B1-m3 del final (τ_fuga del registro m3_f2c_…_g58_k10_a1)
const b = (V, vh, k) => 1 / (1 + Math.exp((vh - V) / k))
const sInf = { TEH1: V => b(V, -60.2, -5), Wang: V => b(V, -44.5, -5.6) }, hInf = V => b(V, -48.3, -6.1)
console.log('Disponibilidad del sodio h∞·s∞ (Ping; s TEH1 | s Wang):')
for (const V of [-63.8, -45.3, -35, -24]) console.log(`  ${V} mV: h∞ ${f(hInf(V), 3)} · s∞ TEH1 ${f(sInf.TEH1(V), 3)} → ${f(hInf(V) * sInf.TEH1(V), 4)} | s∞ Wang ${f(sInf.Wang(V), 3)} → ${f(hInf(V) * sInf.Wang(V), 4)}`)
function tabla(gNa, s0, zona) { const T = L.tabla(combo, { gNa, gKdr: 10, A: 1 }, ['EK_3C']); T.motor3.tau_fuga_ms = TAUF; T.motor3.zona = zona
  T.densidades_nSporPF.siz.shaker = 1.11 * gNa; T.densidades_nSporPF.siz.para = gNa * s0   // s congelada: g·s0 con s ≡ 1 (Shaker atado a la g de Para SIN s)
  for (const c of T.canales.para.compuertas) if (c.nombre === 's1' || c.nombre === 's2') c.inf = { vh: 1000, k: -5 }
  return T }
function curva(T) { const M = F3.compilarModelo(T), n = new F3.Neurona(M, { dt: 0.05 }), out = []; let Vg = null
  for (let v = -70; v <= -5 + 1e-9; v += 0.5) { const fij = new Float64Array(M.nc).fill(NaN); fij[0] = v; const V = n.estacionario(null, Vg, fij); Vg = V; const dp = n.depEq(V)
    let I = M.gL[0] * (v - M.EL[0]); for (let i = 1; i < M.nc; i++) if (M.par[i] === 0) I -= M.gax[i] * (V[i] - v); for (const S of M.instK[0]) I += n.corrienteEq(S, v, dp)
    let zmax = -1e9; for (const k of M.kZona) zmax = Math.max(zmax, V[k]); out.push({ v, I, zmax }) }
  let pk = null; for (let i = 1; i + 1 < out.length; i++) if (out[i].I > out[i - 1].I && out[i].I >= out[i + 1].I) { pk = out[i]; break }
  let gmin = Infinity; for (let i = 1; i < out.length; i++) gmin = Math.min(gmin, (out[i].I - out[i - 1].I) / 0.5)
  return { pk, gmin, M, out } }
const CASOS = [['repartida g58 (B1-m3)', 58, 'repartida'], ['solo tronco g58 (misma densidad)', 58, 'tronco'], ['solo tronco g240 (misma g total)', 240, 'tronco'], ['repartida g87 (×1,5)', 87, 'repartida'], ['repartida g116 (×2)', 116, 'repartida'], ['solo tronco g480', 480, 'tronco']]
const S0 = [['3C: s TEH1 en −45,3', sInf.TEH1(-45.3)], ['Seki: s TEH1 en −63,8', sInf.TEH1(-63.8)], ['3C con s Wang en −45,3', sInf.Wang(-45.3)]]
console.log(`\nI–V cuasi-estática del soma (s congelada). «Pliegue» = máximo local de la corriente: la célula dispara si se la despolariza más allá. g_mín = pendiente mínima (nS; < 0 = pliegue)`)
for (const [nom, g, zona] of CASOS) { const T0 = tabla(g, 1, zona), M0 = F3.compilarModelo(T0), Ct = Array.from(M0.kZona).reduce((s, k) => s + M0.C[k], 0)
  console.log(`\n== ${nom}: zona ${M0.kZona.length} compartimentos, ${f(Ct, 2)} pF, g_Na total ${f(g * Ct, 0)} nS`)
  for (const [sn, s0] of S0) { const r = curva(tabla(g, s0, zona))
    const a = (v) => r.out.find(o => Math.abs(o.v - v) < 0.01)
    console.log(`  ${sn.padEnd(24)} s0 ${f(s0, 3)} (g eficaz ${f(g * s0 * Ct, 1)} nS): ${r.pk ? `PLIEGUE con el soma en ${f(r.pk.v, 1)} mV (zona máx ${f(r.pk.zmax, 1)}), corriente ${f(r.pk.I, 1)} pA` : 'sin pliegue'} · pendiente mín ${f(r.gmin, 3)} nS · zona a soma −24: ${f(a(-24).zmax, 1)} mV`) } }
// ---- (2) ¿puede haber disparos DESDE la meseta (soma −24)? Pendiente RÁPIDA de la zona: m∞ instantánea, el resto de compuertas congeladas en su valor de
//   la meseta. Si la suma de las pendientes rápidas de la zona es más negativa que la conductancia que la carga (resto de la célula, en continua), la meseta es
//   inestable en lo rápido (puede salir un disparo o una oscilación). Con P (parte persistente del sodio, margen {0; wang; lin} de la mezcla).
console.log('\n(2) Desde la meseta de la 3C (soma −24 mV, todo en equilibrio): pendiente RÁPIDA de la zona frente a su carga')
for (const P of [0, 'wang', 'lin']) for (const [g, zona] of [[58, 'repartida'], [116, 'repartida'], [240, 'tronco']]) {
  let T; try { T = F3.variantePara(L.tabla({ ...combo }, { gNa: g, gKdr: 10, A: 1 }, ['EK_3C']), { h: 'Ping', ka: 3.5, P, s: 'TEH1', tauLenta_ms: 3580 }) } catch (e) { console.log('  P', P, e.message.slice(0, 80)); continue }
  T.motor3.tau_fuga_ms = TAUF; T.motor3.zona = zona
  const M = F3.compilarModelo(T), n = new F3.Neurona(M, { dt: 0.05 }), fij = new Float64Array(M.nc).fill(NaN); fij[0] = -24; const V = n.estacionario(null, null, fij), dp = n.depEq(V)
  // pendiente rápida: solo cambia m de Para con V; el resto congelado → derivada de I_Para respecto a V con m∞(V) y lo demás fijo, + conductancias congeladas
  let sumFast = 0, sumFrozen = 0, sumNa = 0; const dg = Float64Array.from(M.gL)   // diagonal de la matriz rápida (fuga + canales congelados + pendiente rápida del Na)
  for (let k = 0; k < M.nc; k++) for (const I of M.instK[k]) { const ch = I.ch, xs = new Float64Array(ch.nG); ch.gates.forEach((gt, j) => { xs[j] = gt.ca ? gt.inf(V[k], dp[I.dep[j]]) : gt.inf(V[k]) })
    if (I.nombre === 'para') { const jm = ch.gates.findIndex(gt => gt.nombre === 'm'), Iv = dv => { const y = Float64Array.from(xs); y[jm] = ch.gates[jm].inf(V[k] + dv); return I.g * ch.abierto(y, 0) * (V[k] + dv - ch.E) }; dg[k] += (Iv(1e-3) - Iv(-1e-3)) / 2e-3 } else dg[k] += I.g * ch.abierto(xs, 0) }
  // estabilidad rápida de TODA la célula: matriz de árbol simétrica (Laplaciano + diagonal); definida positiva ⇔ todos los pivotes de Hines > 0
  const d = Float64Array.from(dg); for (let i = 1; i < M.nc; i++) { d[i] += M.gax[i]; d[M.par[i]] += M.gax[i] } let pivNeg = 0, pivMin = Infinity
  for (let i = M.nc - 1; i >= 1; i--) { if (d[i] <= 0) pivNeg++; pivMin = Math.min(pivMin, d[i]); d[M.par[i]] -= M.gax[i] * M.gax[i] / d[i] } if (d[0] <= 0) pivNeg++; pivMin = Math.min(pivMin, d[0])
  const Rlin = 1 / d[0]
  for (const k of M.kZona) for (const I of M.instK[k]) { const ch = I.ch, xs = new Float64Array(ch.nG); ch.gates.forEach((gt, j) => { xs[j] = gt.ca ? gt.inf(V[k], dp[I.dep[j]]) : gt.inf(V[k]) })
    const ab = ch.abierto(xs, 0)
    if (I.nombre === 'para') { const jm = ch.gates.findIndex(gt => gt.nombre === 'm'), Iv = dv => { const y = Float64Array.from(xs); y[jm] = ch.gates[jm].inf(V[k] + dv); return I.g * ch.abierto(y, 0) * (V[k] + dv - ch.E) }; const d = (Iv(1e-3) - Iv(-1e-3)) / 2e-3; sumFast += d; sumNa += I.g * ab * (V[k] - ch.E) }
    else sumFrozen += I.g * ab }
  // carga de la zona: conductancia hacia fuera de la zona (fuga de la zona + uniones con compartimentos que no son zona) — en continua, aproximación por defecto
  let carga = 0; const esZ = new Uint8Array(M.nc); for (const k of M.kZona) { esZ[k] = 1; carga += M.gL[k] } for (let i = 1; i < M.nc; i++) if (esZ[i] !== esZ[M.par[i]]) carga += M.gax[i]
  console.log(`  P ${String(P).padEnd(4)} g ${g} ${zona.padEnd(9)}: zona a ${f(Math.max(...Array.from(M.kZona, k => V[k])), 1)} mV · I_Na de la zona ${f(sumNa, 1)} pA · pendiente rápida del Na (zona) ${f(sumFast, 2)} nS · pivotes negativos ${pivNeg} ${pivNeg ? '(INESTABLE en lo rápido: puede disparar)' : '(estable)'} · R de entrada «rápida» del soma ${f(Rlin * 1000, 0)} MΩ`) }
