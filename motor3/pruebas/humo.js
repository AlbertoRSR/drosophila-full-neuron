// motor3/pruebas/humo.js — prueba de humo SIN integrar en el tiempo (compila, estacionario, pasivo estacionario). Ligera → REMOTO=0.
const path = require('path'), F3 = require('../full3.js'), E = path.join(__dirname, '..', '..')
const T0 = F3.cargarTabla(path.join(E, 'motor2', 'parametros-full2.json'))
const T1 = F3.aplicarVariantes({ ...T0, variantes: { ...T0.variantes, d: { parche: { densidades_nSporPF: { cuerpo: { kca_A: 3 / 15.94 }, siz: { para: +(process.env.GNA || 181), shab: +(process.env.GKDR || 30), kca_A: 3 / 15.94 } } } } } }, ['EK_3C', 'd'])
const T = F3.variantePara(T1, { h: 'Ping', ka: 5, P: 0, s: 'TEH1', tauLenta_ms: 1500 })
let t0 = Date.now(); const r = F3.rPasivaPara(T, { Vantes: -45.3, dV: 21.75, Ipaso: 50, Esello: 0, medida: 'estacionario' })
console.log('rPasivaPara estacionario:', JSON.stringify({ Rsello_GOhm: +(r.Rsello / 1000).toFixed(3), tau_fuga_ms: +r.tau_fuga_ms.toFixed(1), Rm: +r.Rm_kOhmcm2.toFixed(1), Vmeseta: +r.Vmeseta.toFixed(3) }), (Date.now() - t0) / 1000, 's')
const M = F3.compilarModelo(r.P), n = new F3.Neurona(M, { dt: 0.05 })
console.log('compartimentos', M.nc, '· con Para', M.kZona.length, '· instancias de canal', M.inst.length, '· C total', M.C.reduce((a, b) => a + b, 0).toFixed(1), 'pF · gu[0]', M.gu[0].toFixed(2), 'nS')
console.log('reposo propio (sin sello): soma', n.Vreposo[0].toFixed(2), '· zona máx', Math.max(...Array.from(M.kZona, k => n.Vreposo[k])).toFixed(2), '· ramas', n.vRamas().toFixed(2))
// comprobación del estacionario: residuo de corriente por compartimento
const V = n.Vreposo, dp = n.depEq(V); let mx = 0; for (let k = 0; k < M.nc; k++) { let I = -M.gL[k] * (V[k] - M.EL[k]); for (const S of M.instK[k]) I -= n.corrienteEq(S, V[k], dp); for (let i = 1; i < M.nc; i++) { if (i === k) I += M.gax[i] * (V[M.par[i]] - V[i]); if (M.par[i] === k) I += M.gax[i] * (V[i] - V[k]) } mx = Math.max(mx, Math.abs(I)) }
console.log('residuo máximo del estacionario', mx.toExponential(2), 'pA')
