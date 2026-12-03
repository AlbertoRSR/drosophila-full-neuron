// motor3/pruebas/m3_0_pasivo.js — PRUEBA M3-0 (ingeniero, 23/11/2026): árbol REDUCIDO (motor3/arbol-7178.json) frente al árbol COMPLETO limpio
// (ingenieria/geometria/arbol-7178-completo.json, 121 671 nodos, mismas superficies). Solo cable PASIVO (sin canales): < 1 min, REMOTO=0.
// Criterio (informes/ingenieria-motor3.md §3.2, escrito antes): Rin ± 2 %; escalón de 50 pA en el soma ± 5 % del valor final en cada instante
//   (soma y compartimentos de la zona); «disparo» (pulso de 100 pA × 1 ms) en la zona visto en el soma ± 10 %.
// Membrana: Cm del árbol (C total 595 pF), Ri 164 (y 103/266), τ_m con Rm uniforme: el que da Rin 605 MΩ en el REDUCIDO, y también 66 ms (robustez).
'use strict'
const fs = require('fs'), path = require('path'), E = path.join(__dirname, '..', '..'), f = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
// V6 (técnico, 26/11/2026): ARBOL=<archivo en motor3/> COMPLETO=<ruta> RIN=<MΩ objetivo> TAUS=<τ extra, coma>. Sin ellas, como siempre.
const AR = JSON.parse(fs.readFileSync(path.join(E, 'motor3', process.env.ARBOL || 'arbol-7178.json'), 'utf8'))
const CO = JSON.parse(fs.readFileSync(process.env.COMPLETO || path.join(E, 'ingenieria', 'geometria', 'arbol-7178-completo.json'), 'utf8'))
const RIN_OBJ = +(process.env.RIN || 605), TAUS_EXTRA = (process.env.TAUS || '66').split(',').map(Number)
const Cm = AR.Cm_final_uFcm2
function modelo(par, area, intA, Ri, tau) { const n = par.length, C = new Float64Array(n), gl = new Float64Array(n), g = new Float64Array(n)
  for (let i = 0; i < n; i++) { C[i] = Cm * area[i] * 1e-2; gl[i] = C[i] / tau; if (i) g[i] = 1000 / (Ri * Math.max(intA[i], 1e-9) * 1e-2) } return { n, par, C, gl, g } }
function resolver(M, a0, rhs, out) { const n = M.n, d = Float64Array.from(a0), b = Float64Array.from(rhs)
  for (let i = 1; i < n; i++) { d[i] += M.g[i]; d[M.par[i]] += M.g[i] }
  for (let i = n - 1; i >= 1; i--) { const p = M.par[i], m = M.g[i] / d[i]; d[p] -= m * M.g[i]; b[p] += m * b[i] }
  out[0] = b[0] / d[0]; for (let i = 1; i < n; i++) out[i] = (b[i] + M.g[i] * out[M.par[i]]) / d[i]; return out }
const Rin = (M, k = 0) => { const r = new Float64Array(M.n); r[k] = 1; return resolver(M, M.gl, r, new Float64Array(M.n))[k] * 1000 }
const MARC = [1, 2, 5, 10, 19, 30, 50, 100, 180, 400]
function escalon(M, I, k, lee) { let V = new Float64Array(M.n); const rhs = new Float64Array(M.n), out = []; let t = 0, dtp = 0, a0, q = 0
  while (t < 400 - 1e-9) { const dt = t < 20 ? 0.05 : 0.5; if (dt !== dtp) { a0 = Float64Array.from(M.C, (c, i) => c / dt + M.gl[i]); dtp = dt }
    for (let i = 0; i < M.n; i++) rhs[i] = M.C[i] / dt * V[i]; for (const [kk, w] of k) rhs[kk] += I * w; V = resolver(M, a0, rhs, V); t += dt
    while (q < MARC.length && t >= MARC[q] - 1e-9) { out.push(lee(V)); q++ } } return out }
function pulso(M, k, lee) { let V = new Float64Array(M.n); const dt = 0.02, a0 = Float64Array.from(M.C, (c, i) => c / dt + M.gl[i]), rhs = new Float64Array(M.n); let pk = 0, pz = 0
  for (let s = 1; s <= 300; s++) { for (let i = 0; i < M.n; i++) rhs[i] = M.C[i] / dt * V[i]; if (s * dt <= 1) for (const [kk, w] of k) rhs[kk] += 100 * w; V = resolver(M, a0, rhs, V); const [vs, vz] = lee(V); pk = Math.max(pk, vs); pz = Math.max(pz, vz) } return { pk, pz } }
const red = c => modelo(AR.comps.map(x => x.padre), AR.comps.map(x => x.area_um2), AR.comps.map(x => x.intA_um), ...c)
const com = c => modelo(CO.par, CO.area, CO.intA, ...c)
// compartimentos de la zona donde se comparan voltajes: tronco a ≈ 40 µm, fin del tronco, primarias a ≈ 100 y ≈ 145 µm (brazo 1)
const sz = AR.comps.map((c, i) => [c, i]).filter(([c]) => c.clase === 'siz'), cerca = d => sz.reduce((b, x) => (Math.abs(x[0].dist_um - d) < Math.abs(b[0].dist_um - d) ? x : b))[1]
const SIT = [['soma', 0], ['tronco ~40 µm', cerca(40)], ['fin tronco ~64 µm', cerca(64)], ['primaria ~100 µm', cerca(100)], ['primaria ~145 µm', cerca(145)]]
// en el completo: voltaje del compartimento = media ponderada por superficie de los nodos de su EJE (camino del detalle; sin las ramitas absorbidas, que en el
//   reducido no tienen voltaje propio: corrección de la MEDIDA, declarada tras la primera corrida, el criterio no cambia); corriente en un compartimento = repartida por superficie
const nodosDe = new Map(); CO.comp.forEach((c, i) => { if (!nodosDe.has(c)) nodosDe.set(c, []); nodosDe.get(c).push(i) })
const pesos = c => { const ns = nodosDe.get(c).filter(i => !CO.eje || CO.eje[i] || c === 0), a = ns.reduce((s, i) => s + CO.area[i], 0); return ns.map(i => [i, a > 0 ? CO.area[i] / a : 1 / ns.length]) }
const leeC = c => { const w = pesos(c); return V => w.reduce((s, [i, x]) => s + x * V[i], 0) }
let ok = true; const fallos = []
for (const Ri of (process.env.RIS || "164,103,266").split(",").map(Number)) {
  let lo = +(process.env.TAU_MIN || 10), hi = 5000; for (let it = 0; it < 50; it++) { const m = Math.sqrt(lo * hi); if (Rin(red([Ri, m])) > RIN_OBJ) hi = m; else lo = m } const tau605 = Math.sqrt(lo * hi)
  for (const tau of (Ri === 164 ? [tau605, ...TAUS_EXTRA] : [tau605])) { const R = red([Ri, tau]), C = com([Ri, tau]), rR = Rin(R), rC = (() => { const r = new Float64Array(C.n); r[0] = 1; return resolver(C, C.gl, r, new Float64Array(C.n))[0] * 1000 })()
    const eR = (rR - rC) / rC; console.log(`\n== Ri ${Ri}, τ_m ${f(tau, 1)} ms (Rm ${f(tau / Cm, 1)} kΩ·cm², Cm ${Cm}): Rin reducido ${f(rR, 1)} MΩ · completo ${f(rC, 1)} MΩ · error ${f(100 * eR, 2)} % ${Math.abs(eR) <= 0.02 ? '✓' : '✗'}`)
    if (Math.abs(eR) > 0.02) { ok = false; fallos.push(`Rin Ri ${Ri} τ ${f(tau, 0)}`) }
    const lR = V => SIT.map(([, c]) => V[c]), lC = (() => { const ls = SIT.map(([, c]) => (c === 0 ? V => V[0] : leeC(c))); return V => ls.map(l => l(V)) })()
    const sR = escalon(R, 50, [[0, 1]], lR), sC = escalon(C, 50, [[0, 1]], lC), fin = sC[MARC.length - 1][0]
    SIT.forEach(([n], j) => { const er = MARC.map((t, q) => (sR[q][j] - sC[q][j]) / fin), mx = Math.max(...er.map(Math.abs)), b = mx <= 0.05
      if (!b) { ok = false; fallos.push(`escalón ${n} Ri ${Ri} τ ${f(tau, 0)}`) }
      console.log(`  escalón, ${n.padEnd(18)} reducido ${sR.map(v => f(v[j] / fin, 3)).join(' ')} | completo ${sC.map(v => f(v[j] / fin, 3)).join(' ')} | error máx ${f(100 * mx, 2)} % del final ${b ? '✓' : '✗'}`) })
    for (const [n, c] of SIT.slice(1)) { const pR = pulso(R, [[c, 1]], V => [V[0], V[c]]), pC = pulso(C, pesos(c), V => [V[0], leeC(c)(V)]), aR = pR.pk / pR.pz, aC = pC.pk / pC.pz, er = (aR - aC) / aC, b = Math.abs(er) <= 0.10
      if (!b) { ok = false; fallos.push(`disparo ${n} Ri ${Ri} τ ${f(tau, 0)}`) }
      console.log(`  «disparo» en ${n.padEnd(18)} local ${f(pR.pz, 2)}/${f(pC.pz, 2)} mV · soma ${f(pR.pk, 3)}/${f(pC.pk, 3)} mV · cociente ${f(aR, 4)} frente a ${f(aC, 4)} (${f(100 * er, 1)} %) ${b ? '✓' : '✗'}`) } } }
console.log(`\n${ok ? 'M3_0_OK' : 'M3_0_FALLA'} · compartimentos reducido ${AR.comps.length} · completo ${CO.par.length} ${fallos.length ? '· fallos: ' + fallos.join('; ') : ''}`)
