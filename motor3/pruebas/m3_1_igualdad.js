// motor3/pruebas/m3_1_igualdad.js — PRUEBA M3-1 (ingeniero, 23/11/2026): el motor 3 con un «árbol» de 3 compartimentos (cuerpo 13,5 — siz 2,44 — ramas
// 581,2 pF; tallo 51 MΩ; unión despejada por motor2) reproduce motor2 (full2.js) con la MISMA tabla. Criterio (I1 de la fase 2): voltajes < 0,05 mV en cada ms
// y los mismos disparos. Protocolos: (a) 3C sin ruido (sello, 2 s antes, 3 s de escalón 50 pA); (b) entrada sináptica por las ramas (excitación + inhibición
// por conductancia) 500 ms. Simula la neurona → en el PC (turno.sh).
'use strict'
const path = require('path'), fs = require('fs'), E = path.join(__dirname, '..', '..'), F2 = require(path.join(E, 'motor2', 'full2.js')), F3 = require('../full3.js')
const T0 = F2.cargarTabla(path.join(E, 'motor2', 'parametros-full2.json')), dens = { cuerpo: { kca_A: 3 / 15.94 }, siz: { para: 181.019, shab: 30, kca_A: 3 / 15.94 } }
const T1 = F2.variantePara(F2.aplicarVariantes({ ...T0, variantes: { ...T0.variantes, d: { parche: { densidades_nSporPF: dens } } } }, ['EK_3C', 'd']), { h: 'Ping', ka: 5, P: 0, s: 'TEH1', tauLenta_ms: 1500 })
const r2 = F2.rPasivaPara(T1, { Vantes: -45.3, dV: 21.75, Ipaso: 50, Esello: 0, medida: 'estacionario' }), P2 = r2.P, gT = 1000 / 51, gU = r2.union_nS
// árbol de 3 compartimentos con Cm 1 (área = C × 100 µm²) y Ri 164
const Ri = 164, intA = g => 1000 / (Ri * g * 1e-2)
const arb = { version: 'arbol M3-1 (3 compartimentos = motor2)', Cm_final_uFcm2: 1, comps: [
  { nombre: 'cuerpo', clase: 'cuerpo', zona: 'soma', area_um2: 1350, padre: -1, intA_um: 0, dist_um: 0, sinapsis: 0 },
  { nombre: 'siz', clase: 'siz', zona: 'tronco', area_um2: 244, padre: 0, intA_um: intA(gT), dist_um: 60, sinapsis: 0 },
  { nombre: 'ramas', clase: 'ramas', zona: 'equivalente', area_um2: 58120, padre: 1, intA_um: intA(gU), dist_um: 200, sinapsis: 1 }] }
fs.writeFileSync(path.join(__dirname, 'arbol-m3_1.json'), JSON.stringify(arb))
const T3 = { ...JSON.parse(JSON.stringify(T1)), motor3: { arbol: 'pruebas/arbol-m3_1.json', Ri_Ohm_cm: Ri, zona: 'repartida', tau_fuga_ms: P2.fuga.tau_ms } }; T3._P_usado = T1._P_usado; T3._variantes = T1._variantes
// MISMO estado inicial en los dos (el de full2 tras su reposo): así se compara solo la integración. (Aviso: el estacionario de full2 con esta tabla
//   sale −73/−73/−65 mV, un Newton sin converger; el de full3 da otro punto. Se informa aparte; aquí no se juzga.)
const iguala = (N2, N3) => { N3.V.set(N2.V); N3.x.set(N2.x); N3.dep.set(N2.dep); N3.armado = N2.armado }
const S2 = F2.crearSola(P2, { dt: 0.05 }), S3 = F3.crearSola(T3, { dt: 0.05 }); iguala(S2.neurona, S3.neurona); const sp2 = [], sp3 = []; S2.onSpike((i, t) => sp2.push(t)); S3.onSpike((i, t) => sp3.push(t))
let mx = 0, mxZ = 0, mxR = 0
for (let q = 0; q < 5000; q++) { for (const [S] of [[S2], [S3]]) { S.setCurrent(0, (q >= 2000 ? 50 : 0) + 1000 * (0 - S.v(0)) / r2.Rsello); S.run(1) }
  mx = Math.max(mx, Math.abs(S2.v(0) - S3.v(0))); mxZ = Math.max(mxZ, Math.abs(S2.vZona() - S3.vZona())); mxR = Math.max(mxR, Math.abs(S2.v2() - S3.v2())) }
const okA = mx < 0.05 && mxZ < 0.05 && mxR < 0.05 && sp2.length === sp3.length && sp2.every((t, i) => Math.abs(t - sp3[i]) < 1e-9)
console.log(`(a) 3C sin ruido: dif. máx. cuerpo ${mx.toExponential(2)} · zona ${mxZ.toExponential(2)} · ramas ${mxR.toExponential(2)} mV · disparos motor2 ${sp2.length}, motor3 ${sp3.length} ${okA ? '✓' : '✗'}`)
// (b) entrada sináptica (paso de la neurona directo, como el gancho del motor)
const M2 = F2.compilarModelo(P2), N2 = new F2.Neurona(M2, { dt: 0.1 }), M3 = F3.compilarModelo(T3), N3 = new F3.Neurona(M3, { dt: 0.1 }); iguala(N2, N3)
let mb = 0, c2 = 0, c3 = 0; const cond = Float64Array.from([2, 7, -71, 1, 30, -71])
for (let q = 0; q < 5000; q++) { const t = q * 0.1, ent = { Iel: 0, Igap: 3 * Math.sin(t / 37), exc: [40 * (1 + Math.sin(t / 11)), 20, 5], inhI: 2, nCond: 2, cond }
  c2 += N2.paso(ent); c3 += N3.paso(ent); mb = Math.max(mb, Math.abs(N2.V[0] - N3.V[0]), Math.abs(N2.V[1] - N3.vZonaMax()), Math.abs(N2.V[2] - N3.V[2])) }
const okB = mb < 0.05 && c2 === c3
console.log(`(b) sinapsis por las ramas 500 ms: dif. máx. ${mb.toExponential(2)} mV · cruces motor2 ${c2}, motor3 ${c3} ${okB ? '✓' : '✗'}`)
console.log(okA && okB ? 'M3_1_OK' : 'M3_1_FALLA')
