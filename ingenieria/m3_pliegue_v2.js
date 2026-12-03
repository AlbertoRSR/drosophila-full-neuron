// ingenieria/m3_pliegue_v2.js — corrección de m3_estacionario.js (pliegue): el barrido de 0.7 aceptaba puntos SIN converger (residuo > 1e-6 pA) y tomó por
// «pliegue» el primer punto donde el Newton fallaba (−33,3 mV en la manera b). Aquí: continuación con paso fino (0,1 mV), arranque extrapolado y residuo
// comprobado; un pliegue solo cuenta si los dos puntos que lo definen convergen. Ingeniero, 28/11/2026. Sin simular.
'use strict'
const fs = require('fs'), path = require('path'), E = require('./m3_estacionario.js'), r = (x, d = 2) => +x.toFixed(d)
const out = {}
for (const c of [E.CANDS[0], E.CANDS[3]]) {
  const { M, N } = E.hacerCelula(c), S = E.solver(M, N), q45 = S.resolver({ Vs: E.VOBJ }), Ib = q45.Is, gA = Ib / -E.VOBJ
  const frS45 = S.congelar(q45.V, { para: ['s1', 's2'] }), frS65 = S.congelar(N.Vreposo, { para: ['s1', 's2'] })
  const barre = (fr, gS, Vd, I0, paso = 0.1) => { let Vp = null, Vpp = null, prev = null, maxI = -1e9, ult = null
    for (let v = Vd; v <= -5; v += paso) { const V0 = Vp && Vpp ? Float64Array.from(Vp, (x, k) => 2 * x - Vpp[k]) : (Vp || (Vd > -50 ? q45.V : N.Vreposo))
      const q = S.resolver({ Vs: v, fr, gS, V0 }); if (!(q.residuo < 1e-6)) return { pliegue: false, no_converge_desde_mV: r(v), I_max_hasta_ahi: r(maxI - I0, 1) }
      if (prev && q.Is < prev.Is) return { pliegue: true, V_soma: r(prev.v), escalon_necesario_pA: r(prev.Is - I0, 1) }
      maxI = Math.max(maxI, q.Is); Vpp = Vp; Vp = q.V; prev = { v, Is: q.Is } }
    return { pliegue: false, hasta_mV: -5, I_max: r(maxI - I0, 1) } }
  out[c.nombre] = { s_desde_65: barre(frS65, 0, -65, 0), eq_desde_65: barre(null, 0, -65, 0), b_s_desde_45: barre(frS45, 0, E.VOBJ, Ib), a_s_desde_45: barre(frS45, gA, E.VOBJ, 0), b_eq_desde_45: barre(null, 0, E.VOBJ, Ib) }
  console.log(c.nombre, JSON.stringify(out[c.nombre]))
}
fs.writeFileSync(path.join(__dirname, 'm3_pliegue_v2.json'), JSON.stringify(out, null, 1))
