// ingenieria/m3_estabilidad.js — ESTABILIDAD LINEAL del punto fijo de la célula entera (ingeniero, 28/11/2026). SIN SIMULAR.
// Lección del quitar y poner (m3-f2-sodio §4): una pendiente I–V positiva en continua (R efectiva > 0) NO garantiza que la célula se quede quieta: puede
// oscilar (disparo seguido) alrededor del punto fijo. Aquí: jacobiano del sistema completo (283 voltajes + 1 088 compuertas con τ) en el punto fijo con la
// corriente de mantenimiento en el soma, por diferencias finitas, escrito a JSON para que m3_estabilidad.py saque los autovalores (parte real > 0 = inestable).
// Uso: nice timeout 300 node ingenieria/m3_estabilidad.js <parametros.json> <I_soma_pA> <salida.json> [cambios JSON]
'use strict'
const fs = require('fs'), path = require('path'), E = require('./m3_estacionario.js')
const V6 = require(path.join(__dirname, '..', 'nucleo_v6', 'v6.js')), F3 = V6.F3
const [, , PAR, IPA, OUT, CAMB] = process.argv
const v = { ...require(path.resolve(PAR)).valores, ...(CAMB ? JSON.parse(CAMB) : {}) }
// (iii): S1F = factor de la τ de s1 (tabla entera); SINS1 = 1 → pesos 0/1 (solo s2). Se modifica la tabla ANTES de despejar el pasivo.
const P = (() => { if (!process.env.S1F && !process.env.SINS1 && !process.env.KCNQ) return V6.celulaV6(v, { contexto: process.env.CTX || '3c' }).P
    const T = V6.tablaV6(v, { contexto: process.env.CTX || '3c' }), s1 = T.canales.para.compuertas.find(c => c.nombre === 's1')
    if (process.env.S1F) s1.tau.tau = s1.tau.tau.map(x => x * +process.env.S1F)
    if (process.env.SINS1) T.canales.para.grupos[0].compuertas[1].grupo.pesos = [0, 1]
    if (process.env.KCNQ) { T.densidades_nSporPF.siz.kcnq = +process.env.KCNQ; T.densidades_nSporPF.cuerpo.kcnq = +process.env.KCNQ }   // (iv): KCNQ en zona y cuerpo (nS/pF)
    return F3.rPasivaV6(T).P })(), M = F3.compilarModelo(P), N = new F3.Neurona(M, { dt: 0.05, dtSub: 0.025 }), S = E.solver(M, N)
// MANERA=a (sello): conductancia gS en el soma hacia 0 mV, de tamaño I_b/(0 − VS) para dejar el soma en VS; I0 = 0. Sin ella: manera b (corriente I0).
const qVS = process.env.VS ? S.resolver({ Vs: +process.env.VS, V0: N.Vreposo }) : null
const SELLO = process.env.MANERA === 'a', Ib = qVS ? qVS.Is : null
const gS = SELLO ? Ib / (0 - +process.env.VS) : 0
const I0 = SELLO ? 0 : (IPA === 'auto' ? Ib : +IPA), V0 = qVS ? qVS.V : N.Vreposo, q = S.resolver({ Iinj: I0, gS, ES: 0, V0 })
if (!(q.residuo < (+process.env.TOL_RES || 1e-6))) throw new Error('sin punto fijo con ' + I0 + ' pA (residuo ' + q.residuo + ')')
const nc = M.nc, dep0 = M.deps.map(d => d.reposo)
// estados: V[0..nc) y compuertas con τ (índices de N.x)
const gidx = []; M.inst.forEach(I => { if (I.ch.bomba) return; I.ch.gates.forEach((g, j) => { if (g.tau !== null) gidx.push({ I, j, o: I.off + j }) }) })
const ns = nc + gidx.length
const x0 = new Float64Array(M.nX); M.inst.forEach(I => { if (I.ch.bomba) return; I.ch.gates.forEach((g, j) => { x0[I.off + j] = g.ca ? g.inf(q.V[I.k], dep0[I.dep[j]]) : g.inf(q.V[I.k]) }) })
function rhs(y) {   // y: estado completo → derivadas (mV/ms y 1/ms)
  const V = y.subarray(0, nc), x = Float64Array.from(x0); gidx.forEach((s, i) => { x[s.o] = y[nc + i] })
  // compuertas instantáneas (τ null) en su equilibrio con el V actual
  M.inst.forEach(I => { if (I.ch.bomba) return; I.ch.gates.forEach((g, j) => { if (g.tau === null) x[I.off + j] = g.ca ? g.inf(V[I.k], dep0[I.dep[j]]) : g.inf(V[I.k]) }) })
  const Inet = new Float64Array(nc)
  for (let k = 0; k < nc; k++) Inet[k] = -M.gL[k] * (V[k] - M.EL[k])
  Inet[0] += I0 - gS * V[0]   // manera a: sello hacia 0 mV
  for (const I of M.inst) { if (I.ch.bomba) continue; Inet[I.k] -= I.g * I.ch.abierto(x, I.off) * (V[I.k] - I.ch.E) }
  for (let i = 1; i < nc; i++) { const p = M.par[i], g = M.gax[i]; Inet[i] += g * (V[p] - V[i]); Inet[p] += g * (V[i] - V[p]) }
  const d = new Float64Array(ns); for (let k = 0; k < nc; k++) d[k] = Inet[k] / M.C[k]
  gidx.forEach((s, i) => { const g = s.I.ch.gates[s.j], Vk = V[s.I.k]; d[nc + i] = (g.inf(Vk) - y[nc + i]) / g.tau(Vk) })
  return d }
const y0 = new Float64Array(ns); y0.set(q.V); gidx.forEach((s, i) => { y0[nc + i] = x0[s.o] })
const f0 = rhs(y0), J = new Float64Array(ns * ns)
for (let c = 0; c < ns; c++) { const h = c < nc ? 1e-4 : 1e-6, y = Float64Array.from(y0); y[c] += h; const f = rhs(y); for (let r = 0; r < ns; r++) J[r * ns + c] = (f[r] - f0[r]) / h }
let maxf0 = 0; for (const z of f0) maxf0 = Math.max(maxf0, Math.abs(z))
fs.writeFileSync(OUT, JSON.stringify({ ns, nc, manera: SELLO ? 'a' : 'b', sello_nS: gS, I_pA: I0, V_soma: q.V[0], residuo_f0: maxf0, J: Array.from(J) }))
console.log(JSON.stringify({ ns, manera: SELLO ? 'a' : 'b', sello_nS: +gS.toFixed(3), I_pA: I0, V_soma: +q.V[0].toFixed(2), residuo_f0: maxf0 }))
