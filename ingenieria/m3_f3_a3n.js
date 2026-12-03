// ingenieria/m3_f3_a3n.js — F3 (A3-n), tabla de la regla 4.9 (ingeniero, 28/11/2026). SIN SIMULAR. Finalista g45·KCNQ 1,6 (candidatos/f2k_g45_k16) con el soma en la
// MESETA REAL (−65 + 14,5 = −50,5 mV por corriente sostenida): corriente necesaria; h·s por tramo y en la zona (s en equilibrio a −50,5, y relativo al reposo);
// margen hasta el umbral con la s congelada; estabilidad (aparte, m3_estabilidad.js VS=−50.5). Con s1 normal y sin s1 (SINS1=1). Uso: [SINS1=1] node ingenieria/m3_f3_a3n.js
'use strict'
const path = require('path'), E = require('./m3_estacionario.js'), V6 = require(path.join(__dirname, '..', 'nucleo_v6', 'v6.js')), F3 = V6.F3
const v = require(path.join(__dirname, '..', 'candidatos', 'f2k_g45_k16', 'parametros.json')).valores, VM = +(process.env.VM || -50.5)
const T = V6.tablaV6(v, { contexto: 'red' }); if (process.env.SINS1) T.canales.para.grupos[0].compuertas[1].grupo.pesos = [0, 1]
const P = F3.rPasivaV6(T).P, M = F3.compilarModelo(P), N = new F3.Neurona(M, { dt: 0.05, dtSub: 0.025 }), S = E.solver(M, N)
const q = S.resolver({ Vs: VM, V0: N.Vreposo }), fr = S.congelar(q.V, { para: ['s1', 's2'] })
let Vp = null, Vpp = null, prev = null, pl = null
for (let x = VM; x <= -5; x += 0.1) { const g = Vp && Vpp ? Float64Array.from(Vp, (y, i) => 2 * y - Vpp[i]) : (Vp || q.V), r = S.resolver({ Vs: x, fr, V0: g })
  if (!(r.residuo < 1e-6)) { pl = { no_converge_desde: +x.toFixed(1) }; break }
  if (prev && r.Is < prev.Is) { pl = { V: +prev.x.toFixed(1), margen_pA: +(prev.Is - q.Is).toFixed(1) }; break }
  Vpp = Vp; Vp = r.V; prev = { x, Is: r.Is } }
const tram = [[20, 40], [40, 66], [66, 100], [100, 150]].map(([a, b]) => { let g = 0, gd = 0, gr = 0, vv = 0, n = 0
  M.inst.forEach(I => { if (I.nombre !== 'para') return; const d = M.arbol.comps[I.k].dist_um; if (d < a || d >= b) return
    const G = I.ch.gates, j = nm => G.findIndex(x => x.nombre === nm), hs = V => G[j('h')].inf(V) * (T.canales.para.grupos[0].compuertas[1].grupo.pesos[0] * G[j('s1')].inf(V) + T.canales.para.grupos[0].compuertas[1].grupo.pesos[1] * G[j('s2')].inf(V))
    g += I.g; gd += I.g * hs(q.V[I.k]); gr += I.g * hs(N.Vreposo[I.k]); vv += q.V[I.k]; n++ })
  return { tramo: `${a}–${b}`, V: +(vv / n).toFixed(1), disp_nS: +gd.toFixed(1), relativo_al_reposo: +(gd / gr).toFixed(2) } })
console.log(JSON.stringify({ sin_s1: !!process.env.SINS1, V_meseta: VM, I_sostenida_pA: +q.Is.toFixed(1), hs_zona: +S.dispZona(q.V).hs.toFixed(3), hs_zona_reposo: +S.dispZona(N.Vreposo).hs.toFixed(3), margen: pl, tramos: tram }))
