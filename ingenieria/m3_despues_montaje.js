// ingenieria/m3_despues_montaje.js — MISIÓN 3, tras el montaje de B-fiel (ingeniero, 28/11/2026). SIN SIMULAR. ¿Por qué la cuenta de 0.7 predijo una ráfaga
// (≈ 8 disparos, manera b, 100 pA) y el montaje da 0? Curva I–V del soma COMPLETA con s1, s2 congeladas en el estado de −45,3 (no solo hasta el primer máximo),
// voltaje máximo y medio de la zona en cada punto, sodio disponible donde se despolariza, y estados estacionarios con la corriente del escalón.
'use strict'
const fs = require('fs'), path = require('path'), E = require('./m3_estacionario.js')
const c = E.CANDS[0], { M, N } = E.hacerCelula(c), S = E.solver(M, N), q45 = S.resolver({ Vs: E.VOBJ }), Ib = q45.Is
const fr = S.congelar(q45.V, { para: ['s1', 's2'] }), r = (x, d = 2) => +x.toFixed(d)
const zmax = V => { let m = -1e9; for (const k of M.kZona) m = Math.max(m, V[k]); return m }
const iv = []; let V0 = q45.V
for (let v = -45.3; v <= -10; v += 0.5) { const q = S.resolver({ Vs: v, fr, V0 }); V0 = q.V; const dz = S.dispZona(q.V, fr)
  iv.push({ V_soma: r(v), I_sobre_Ib: r(q.Is - Ib, 1), zona_max: r(zmax(q.V)), zona_media: r(S.zona(q.V)), hs_zona: +dz.hs.toFixed(3), m3_zona: +dz.m3.toFixed(4), res: +q.residuo.toExponential(0) }) }
console.table(iv.filter((x, i) => i % 3 === 0))
// sodio por tramos de la zona en −45,3 (dónde está el sodio que queda y cuánto se despolariza cada tramo con el escalón sin sodio)
const tramos = [[20, 40], [40, 66], [66, 100], [100, 150]], qs = S.resolver({ Iinj: Ib + 100, fr, V0: q45.V })
const porTramo = tramos.map(([a, b]) => { let g = 0, gd = 0, v0 = 0, v1 = 0, n = 0
  M.inst.forEach((I, q) => { if (I.nombre !== 'para') return; const d = M.arbol.comps[I.k].dist_um; if (d < a || d >= b) return
    const x = I.ch.gates, xs = x.map((gg, j) => (Number.isNaN(fr[q][j]) ? gg.inf(q45.V[I.k]) : fr[q][j])), h = xs[1], s = 0.81 * xs[2] + 0.19 * xs[3]
    g += I.g; gd += I.g * h * s; v0 += q45.V[I.k]; v1 += qs.V[I.k]; n++ })
  return { tramo_um: `${a}–${b}`, gNa_nS: r(g, 0), disponible_nS: r(gd, 1), V_antes: r(v0 / n), V_escalon_s_congelada: r(v1 / n), sube_mV: r((v1 - v0) / n) } })
console.table(porTramo)
console.log('escalón b 100 pA con s congelada: soma', r(qs.V[0]), 'zona max', r(zmax(qs.V)), 'residuo', qs.residuo.toExponential(1))
fs.writeFileSync(path.join(__dirname, 'm3_despues_montaje.json'), JSON.stringify({ iv, porTramo, escalon_b100_s_congelada: { soma: qs.V[0], zona_max: zmax(qs.V), residuo: qs.residuo } }, null, 1))
