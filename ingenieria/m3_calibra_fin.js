// ingenieria/m3_calibra_fin.js — MISIÓN 3, 0.7 (ingeniero). SIN SIMULAR. Calibra el criterio de FIN de ráfaga con la 3C ΔV de la misión 2 (finalista desde −65,
// 116,5 pA: último disparo a 0,18–0,23 s, 17–24 disparos; banco/resultados/f2c_v6_v6t_R200_na60_k150_pdV_dur3_20261127-030252-ac1a99.json).
// s relativa al fin: s_rel(t) = suelo + (1 − suelo)·(0,81·e^(−t/161) + 0,19·e^(−t/3580)), suelo = s∞(zona en la ráfaga ≈ −45)/s(partida).
// k = escalón / corriente necesaria con s × s_rel(fin). Con la misma k se predice el fin desde −45,3 (maneras a y b, 100 y 125 pA).
'use strict'
const fs = require('fs'), path = require('path'), E = require('./m3_estacionario.js'), r = (x, d = 3) => +x.toFixed(d)
const c = E.CANDS[0], { M, N } = E.hacerCelula(c), S = E.solver(M, N), q45 = S.resolver({ Vs: E.VOBJ }), Ib = q45.Is, gA = Ib / -E.VOBJ
const escala = (fr, f) => fr.map(a => (a === null ? null : a.map(x => (Number.isNaN(x) ? x : x * f))))
const nec = (fr0, f, gS, Vd, I0) => { const u = E.pliegue(S, { fr: escala(fr0, f), gS, Vdesde: Vd, paso: 0.5 }); return u.hay ? u.I_pA - I0 : Infinity }
const srel = (t, suelo) => suelo + (1 - suelo) * (0.81 * Math.exp(-t / 161.45) + 0.19 * Math.exp(-t / 3580))
const sT = V => E.b(V, -60.2, 5)
const fr65 = S.congelar(N.Vreposo, { para: ['s1', 's2'] }), fr45 = S.congelar(q45.V, { para: ['s1', 's2'] })
const out = { calibracion: {}, prediccion: [] }
for (const tFin of [180, 200, 230]) {   // fin de la ráfaga desde el inicio del escalón (0,18–0,23 s en las 3 semillas)
  const suelo = sT(-45) / sT(-65), f = srel(tFin, suelo), n = nec(fr65, f, 0, -65, 0)
  out.calibracion[tFin] = { suelo: r(suelo), s_rel_fin: r(f), necesario_pA: r(n, 1), k: r(116.5 / n) } }
console.log('calibración', JSON.stringify(out.calibracion))
const ks = Object.values(out.calibracion).map(x => x.k), kmin = Math.min(...ks), kmax = Math.max(...ks)
const suelo45 = sT(-44.2) / sT(S.zona(q45.V))   // zona en el escalón ≈ −44 (meseta con s congelada) frente a la zona en la partida (−53,2)
for (const [man, gS, I0] of [['b', 0, Ib], ['a', gA, 0]]) for (const P of [100, 125]) {
  const n1 = nec(fr45, 1, gS, E.VOBJ, I0), fila = { manera: man, escalon_pA: P, necesario_s_entera_pA: r(n1, 1), cociente_escalon_necesario: r(P / n1, 2) }
  for (const [nom, k] of [['k_min', kmin], ['k_max', kmax]]) {   // f de fin: necesario(f) = P / k  (bisección en f)
    if (P / n1 < k) { fila[nom] = 'no sostiene: P/necesario < k desde el principio'; continue }
    let lo = 0.02, hi = 1; for (let it = 0; it < 14; it++) { const m = Math.sqrt(lo * hi); if (nec(fr45, m, gS, E.VOBJ, I0) > P / k) lo = m; else hi = m }
    const f = Math.sqrt(lo * hi); let t = null
    if (f > suelo45) { let a = 0, z = 20000; for (let q = 0; q < 60; q++) { const m = (a + z) / 2; if (srel(m, suelo45) > f) a = m; else z = m } t = r(a, 0) }
    fila[nom] = { f_fin: r(f), t_fin_ms: t } }
  out.prediccion.push(fila); console.log(JSON.stringify(fila)) }
out.k = [kmin, kmax]; out.suelo45 = suelo45
fs.writeFileSync(path.join(__dirname, 'm3_calibra_fin.json'), JSON.stringify(out, null, 1))
