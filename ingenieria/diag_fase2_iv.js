// ingenieria/diag_fase2_iv.js — DIAGNÓSTICO del bloqueo tras el primer disparo (fase 2). Ingeniero, 22/11/2026. NO decide ni ajusta nada.
// SOLO ÁLGEBRA DE ESTADO ESTACIONARIO (no integra la neurona en el tiempo): ligero, REMOTO=0.
// (1) Curva I–V «rápida» de la célula de Seki con la inactivación lenta s CONGELADA (s1, s2 fijas) y el resto de compuertas en equilibrio:
//     se recorre el voltaje de la ZONA (Vz) y se despeja ramas y cuerpo; la corriente de electrodo I(Vz) que sostiene cada estado. Un pliegue
//     (I baja al subir Vz) = biestabilidad: estado bajo (reposo/umbral) y estado ALTO (meseta). Se descompone la corriente en la meseta.
// (2) Por qué g_Kdr alta hace imposible la célula de la 3C: corrientes estacionarias en −45,3 y en la meseta (−23,55) por canal.
'use strict'
const path = require('path'), E = path.join(__dirname, '..'), L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), F2 = L.F2
const PTS = [
  { nom: 'A', combo: { h: 'ODowd', ka: 5, P: 0, tau: 1500, s: 'Wang' }, gNa: 11.314, gKdr: 1 },
  { nom: 'B', combo: { h: 'ODowd', ka: 5, P: 0, tau: 1500, s: 'TEH1' }, gNa: 90.51, gKdr: 1 },
  { nom: 'C', combo: { h: 'ODowd', ka: 5, P: 0, tau: 1500, s: 'TEH1' }, gNa: 128, gKdr: 3 },
  { nom: 'D', combo: { h: 'ODowd', ka: 4.3, P: 'wang', tau: 3580, s: 'Wang' }, gNa: 8, gKdr: 1 }]
const f = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
// corrientes de canal de un compartimento k a voltaje v con s congelada (sFix: {s1, s2}); devuelve {total, porCanal}
function Icomp(M, k, v, sFix) { let tot = 0; const o = {}
  for (const I of M.inst) { if (I.k !== k) continue; const ch = I.ch, xs = new Float64Array(ch.nG)
    ch.gates.forEach((g, j) => { xs[j] = (sFix && I.nombre === 'para' && (g.nombre === 's1' || g.nombre === 's2')) ? sFix[g.nombre] : g.ca ? g.inf(v, 0) : g.inf(v) })
    const gab = I.g * ch.abierto(xs, 0), i = gab * (v - ch.E); o[I.nombre] = { g: gab, I: i, gmax: I.g }; tot += i }
  o.fuga = { g: M.gL[k], I: M.gL[k] * (v - M.EL[k]) }; tot += o.fuga.I; return { tot, o } }
// curva rápida parametrizada por Vz (cadena cuerpo 0 – siz 1 – ramas 2)
function curva(M, sFix, extraKz = 0, EK = -84.9) {
  const gs = M.gu[0], gu = M.gu[1], r = []
  for (let vz = -80; vz <= 10.0001; vz += 0.1) {
    const vr = (gu * vz + M.gL[2] * M.EL[2]) / (gu + M.gL[2])   // ramas: solo fuga + unión (shal 0 en ramas)
    const iz = Icomp(M, 1, vz, sFix), Iz = iz.tot + extraKz * (vz - EK) + gu * (vz - vr)   // corriente que SALE de la zona por canales, fuga y hacia ramas
    const vs = vz + Iz / gs, is = Icomp(M, 0, vs, null)    // el cuerpo aporta Iz a la zona por el tallo
    r.push({ vz, vr, vs, Iel: is.tot + gs * (vs - vz), iz, is }) }
  return r }
function sInf(M, v) { const I = M.inst.find(I => I.nombre === 'para'), o = {}; I.ch.gates.forEach(g => { if (g.nombre === 's1' || g.nombre === 's2') o[g.nombre] = g.inf(v) }); return o }
for (const p of PTS) {
  console.log(`\n=== punto ${p.nom}: ${JSON.stringify(p.combo)} gNa ${p.gNa} gKdr ${p.gKdr} nS/pF (zona) ===`)
  const c3 = L.celula3C(p.combo, { gNa: p.gNa, gKdr: p.gKdr, A: 3 }); if (c3.imposible) { console.log('IMPOSIBLE', c3.imposible); continue }
  console.log(`sello ${f(c3.Rsello / 1000, 3)} GΩ · unión zona–ramas ${f(c3.union_nS, 3)} nS · vía ${c3.via}`)
  const Ps = L.celulaSeki(c3), M = F2.compilarModelo(Ps), Ih = L.Ipara(Ps, -63.8)
  console.log(`gmax zona: ${M.inst.filter(I => I.k === 1).map(I => `${I.nombre} ${f(I.g, 1)} nS`).join(' · ')} | cuerpo: ${M.inst.filter(I => I.k === 0).map(I => `${I.nombre} ${f(I.g, 2)}`).join(' · ')} | tallo ${f(M.gu[0], 1)} nS · fuga zona ${f(M.gL[1], 3)} cuerpo ${f(M.gL[0], 3)} ramas ${f(M.gL[2], 2)} nS`)
  console.log(`I de mantenimiento (soma −63,8): ${f(Ih, 2)} pA`)
  for (const [et, vS] of [['s∞(−63,8) (recuperada)', -63.8], ['s∞(−40)', -40], ['s∞(−36)', -36]]) {
    const sF = sInf(M, vS), cv = curva(M, sF)
    // pliegues: máximos/mínimos locales de Iel(vz)
    const ext = []; for (let i = 1; i + 1 < cv.length; i++) { const a = cv[i - 1].Iel, b = cv[i].Iel, c = cv[i + 1].Iel; if ((b > a && b > c) || (b < a && b < c)) ext.push({ tipo: b > a ? 'máx' : 'mín', vz: cv[i].vz, vs: cv[i].vs, I: b - Ih }) }
    console.log(` s congelada = ${et}: s1 ${f(sF.s1, 3)} s2 ${f(sF.s2, 3)} → pliegues (I sobre la de mantenimiento): ${ext.map(e => `${e.tipo} I=${f(e.I, 1)} pA en zona ${f(e.vz, 1)} / cuerpo ${f(e.vs, 1)}`).join(' ; ') || 'NINGUNO (curva monótona)'}`)
    if (ext.length >= 2) { const Imax = ext[0].I, Imin = ext[1].I
      for (const dI of [Math.max(Imin, 0) + 0.5, Imax - 0.5].filter((x, i, a) => a.indexOf(x) === i)) { const Iobj = Ih + dI
        // estado ALTO: primera raíz por encima del mínimo
        let hi = null; for (let i = 1; i < cv.length; i++) if (cv[i].vz > ext[1].vz && (cv[i - 1].Iel - Iobj) * (cv[i].Iel - Iobj) <= 0) { hi = cv[i]; break }
        if (!hi) continue
        const z = hi.iz.o, s = hi.is.o, gs = M.gu[0], gu = M.gu[1]
        console.log(`   con I = mant + ${f(dI, 1)} pA: estado ALTO zona ${f(hi.vz, 1)} · cuerpo ${f(hi.vs, 1)} · ramas ${f(hi.vr, 1)} mV`)
        console.log(`     ZONA (pA, + = sale): ${Object.entries(z).map(([k, x]) => `${k} ${f(x.I, 1)} (g ${f(x.g, 3)} nS)`).join(' · ')} · hacia ramas ${f(gu * (hi.vz - hi.vr), 1)} · desde cuerpo ${f(-gs * (hi.vs - hi.vz), 1)}`)
        console.log(`     CUERPO (pA): ${Object.entries(s).map(([k, x]) => `${k} ${f(x.I, 1)} (g ${f(x.g, 3)})`).join(' · ')} · hacia zona ${f(gs * (hi.vs - hi.vz), 1)} · electrodo ${f(Iobj, 1)}`)
        // K extra en la zona (conductancia constante hacia EK) que borra el pliegue a esa corriente
        let need = null; for (const gx of [0.1, 0.2, 0.5, 1, 2, 3, 5, 8, 12, 20, 30, 50, 80, 120, 200]) { const c2 = curva(M, sF, gx); let pl = false; for (let i = 1; i + 1 < c2.length; i++) if (c2[i].Iel < c2[i - 1].Iel) { pl = true; break } if (!pl) { need = gx; break } }
        console.log(`     conductancia K constante extra en la zona para que NO haya pliegue: ${need === null ? '> 200' : '≈ ' + need} nS (≈ ${need === null ? '—' : f(need / 2.44, 2)} nS/pF)`) } } }
  // ventana de Na en la zona (sin s y con s∞(−63,8))
  const Ip = M.inst.find(I => I.nombre === 'para' && I.k === 1); let best = { v: 0, w: 0 }
  for (let v = -70; v <= 0; v += 0.5) { const xs = new Float64Array(Ip.ch.nG); Ip.ch.gates.forEach((g, j) => { xs[j] = (g.nombre === 's1' || g.nombre === 's2') ? 1 : g.inf(v) }); const w = Ip.ch.abierto(xs, 0); if (w > best.w) best = { v, w } }
  console.log(` ventana de Para (m∞³·h∞, s = 1): máx ${f(100 * best.w, 2)} % de gmax en ${best.v} mV → ${f(best.w * Ip.g, 2)} nS`)
}
// (2) g_Kdr alta: corrientes en −45,3 y en la meseta de la 3C (cuerpo −23,55), célula de la 3C (EK −97,9) con la unión despejada a gKdr 1
console.log('\n=== (2) Kdr alta y la célula de la 3C (EK −97,9): corriente estacionaria del Kdr de la zona ===')
for (const v of [-63, -45.3, -40, -30, -27, -23.55, -20, -10, 0]) { const n = 1 / (1 + Math.exp((-12.85 - v) / 19.91)); console.log(`V ${v}: n∞ ${f(n, 3)} · n∞⁴ ${f(n ** 4, 5)} → por cada nS/pF en la zona (2,44 pF): g ${f(2.44 * n ** 4, 4)} nS, I ${f(2.44 * n ** 4 * (v + 97.9), 2)} pA`) }
for (const p of [PTS[0], PTS[1]]) for (const gKdr of [1, 3, 5, 10, 20]) {
  const c3 = L.celula3C(p.combo, { gNa: p.gNa, gKdr, A: 3 })
  if (c3.imposible) { console.log(`${p.nom} gNa ${p.gNa} gKdr ${gKdr}: IMPOSIBLE (${c3.imposible.slice(0, 160)})`); continue }
  const M = F2.compilarModelo(c3.P), n = new F2.Neurona(M, { dt: 0.05 })
  for (const vs of [-45.3, -23.55]) { const fij = new Float64Array(3).fill(NaN); fij[0] = vs; const V = n.estacionario(null, null, fij)
    const z = Icomp(M, 1, V[1], null), s = Icomp(M, 0, vs, null)
    console.log(`${p.nom} gNa ${p.gNa} gKdr ${gKdr} (sello ${f(c3.Rsello / 1000, 2)} GΩ, unión ${f(c3.union_nS, 3)} nS): cuerpo ${vs} zona ${f(V[1], 2)} ramas ${f(V[2], 2)} | zona: ${Object.entries(z.o).map(([k, x]) => `${k} ${f(x.I, 2)}`).join(' ')} | cuerpo: ${Object.entries(s.o).map(([k, x]) => `${k} ${f(x.I, 2)}`).join(' ')} | ramas fuga ${f(M.gL[2] * (V[2] - M.EL[2]), 2)} pA`) } }
