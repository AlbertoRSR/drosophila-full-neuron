// ingenieria/m3_f2_iv.js — (iv) tabla de la regla 4.9 (ingeniero, 28/11/2026). SIN SIMULAR. g45 / −44,5 (candidatos/f2r_0_g45) + KCNQ (curva de HEK,
// Cavaliere y Hodge 2011 ⚪) en la zona y el cuerpo, densidad KCNQ (env, nS/pF): I_b a −45,3; umbral desde −65 con la s congelada (pliegue convergido;
// la corriente del escalón que hace falta, como medida de la F–I); h·s en la zona; g del KCNQ abierto a −65 y a −45,3 (nS). La estabilidad, con m3_estabilidad.js.
// Uso: KCNQ=0.8 nice timeout 300 node ingenieria/m3_f2_iv.js
'use strict'
const path = require('path'), E = require('./m3_estacionario.js'), V6 = require(path.join(__dirname, '..', 'nucleo_v6', 'v6.js')), F3 = V6.F3
const v0 = require(path.join(__dirname, '..', 'candidatos', 'f2r_0_g45', 'parametros.json')).valores, k = +(process.env.KCNQ || 0)
const v = process.env.GNA ? { ...v0, gNa_nSpF: +process.env.GNA, gKdr_nSpF: 2.5 * +process.env.GNA } : v0   // GNA: otra g_Na con Kdr atado
const T = V6.tablaV6(v, { contexto: '3c' }); if (k > 0) { T.densidades_nSporPF.siz.kcnq = k; T.densidades_nSporPF.cuerpo.kcnq = k }
const P = F3.rPasivaV6(T).P, M = F3.compilarModelo(P), N = new F3.Neurona(M, { dt: 0.05, dtSub: 0.025 }), S = E.solver(M, N)
const q45 = S.resolver({ Vs: -45.3, V0: N.Vreposo }), fr65 = S.congelar(N.Vreposo, { para: ['s1', 's2'] })
let Vp = null, Vpp = null, prev = null, pl = null
for (let x = -65; x <= -5; x += 0.1) { const g = Vp && Vpp ? Float64Array.from(Vp, (y, i) => 2 * y - Vpp[i]) : (Vp || N.Vreposo), q = S.resolver({ Vs: x, fr: fr65, V0: g })
  if (!(q.residuo < 1e-6)) { pl = { no_converge_desde: +x.toFixed(1) }; break }
  if (prev && q.Is < prev.Is) { pl = { V: +prev.x.toFixed(1), necesario_pA: +prev.Is.toFixed(1) }; break }
  Vpp = Vp; Vp = q.V; prev = { x, Is: q.Is } }
const fr45 = S.congelar(q45.V, { para: ['s1', 's2'] }); let pl45 = null; { let Vp = null, Vpp = null, prev = null
  for (let x = -45.3; x <= -5; x += 0.1) { const g = Vp && Vpp ? Float64Array.from(Vp, (y, i) => 2 * y - Vpp[i]) : (Vp || q45.V), q = S.resolver({ Vs: x, fr: fr45, V0: g })
    if (!(q.residuo < 1e-6)) { pl45 = { no_converge_desde: +x.toFixed(1) }; break }
    if (prev && q.Is < prev.Is) { pl45 = { V: +prev.x.toFixed(1), margen_pA: +(prev.Is - q45.Is).toFixed(1) }; break }
    Vpp = Vp; Vp = q.V; prev = { x, Is: q.Is } } }
const gK = V => { let s = 0; M.inst.forEach(I => { if (I.nombre !== 'kcnq') return; s += I.g * I.ch.abierto(Float64Array.from(I.ch.gates, gg => gg.inf(V[I.k])), 0) }); return s }
const Rp = (I0, V0) => { const u = S.resolver({ Iinj: I0 + 1, V0 }), d = S.resolver({ Iinj: I0 - 1, V0 }); return (u.V[0] - d.V[0]) / 2 * 1000 }
console.log(JSON.stringify({ KCNQ_nSpF: k, R_65: +Rp(0, N.Vreposo).toFixed(0), hs_zona_65: +S.dispZona(N.Vreposo).hs.toFixed(3), I_b_45: +q45.Is.toFixed(1), gNa: v.gNa_nSpF, pliegue_desde_65: pl, margen_desde_45: pl45,
  gKCNQ_abierto_nS: { '-65': +gK(N.Vreposo).toFixed(2), '-45.3': +gK(q45.V).toFixed(2) } }))
