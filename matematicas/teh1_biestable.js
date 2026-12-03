// matematicas/teh1_biestable.js — P2-63 (1): ¿con qué g_Na tiene la V6 con TEH1 COMPLETO un reposo único y estable en −65 mV con Rm biológica?
// Matemático, 27/11/2026. SIN simular en el tiempo: solo estados estacionarios del motor 3 (Neurona.estacionario, el mismo Newton del despeje).
// Método:
//  - célula = candidatos/v6-teh1 (Para + TEH1 de Wang 2013: h −51,7/5, s −60,2/5, activación −41,1/4,6), contexto de la red (EK −90), g_Kdr = 2,5·g_Na;
//  - τ_fuga (= Rm en kΩ·cm² con Cm 1) fijada en valores biológicos (PN 8–26 kΩ·cm², Gouwens 2009 🟢; V6-TTX 29, P2-53);
//  - E_fuga por bisección para que, con el soma FIJADO a −65 mV, la corriente inyectada en estado estacionario sea 0 (reposo en −65);
//  - curva I–V estacionaria con el soma fijado, de −90 a −20 mV: los ceros son los equilibrios de la célula libre. Reposo ÚNICO y estable en −65 ⇔
//    un solo cero (en −65) y pendiente positiva. Biestable ⇔ hay otro cero (o la pendiente se hace negativa y vuelve a cruzar).
// Uso: node matematicas/teh1_biestable.js [tau1,tau2,…] [gNa1,gNa2,…]
'use strict'
const path = require('path'), fs = require('fs'), EQ = path.join(__dirname, '..')
const V6 = require(path.join(EQ, 'entrega', 'full-v2', 'candidatos', 'v6', 'v6.js')), F3 = V6.F3
const base = JSON.parse(fs.readFileSync(path.join(EQ, 'entrega', 'full-v2', 'candidatos', 'v6-teh1', 'parametros.json'), 'utf8')).valores
const taus = (process.argv[2] || '8,13,29').split(',').map(Number), gnas = (process.argv[3] || '10,15,20,23,30,45,60').split(',').map(Number)
const copia = o => JSON.parse(JSON.stringify(o))
function celula(gNa, tau, E, ttx = false) {
  const v = { ...base, gNa_nSpF: gNa, gKdr_nSpF: 2.5 * gNa }, T = V6.tablaV6(v, { contexto: 'red' }), Q = copia(T)
  if (ttx) for (const cl of Object.keys(Q.densidades_nSporPF || {})) if (Q.densidades_nSporPF[cl] && typeof Q.densidades_nSporPF[cl].para === 'number') Q.densidades_nSporPF[cl].para = 1e-9   // «con TTX», como sinSodio de full3.rPasivaV6
  Q._variantes = T._variantes; Q._P_usado = T._P_usado; Q.motor3.tau_fuga_ms = tau; Q.fuga = { ...(Q.fuga || {}), E_mV: E }
  return new F3.Neurona(F3.compilarModelo(Q), { dt: 0.05, dtSub: 0.025, theta: 0.5 }) }
// corriente que hay que inyectar en el soma para tenerlo fijado a v en estado estacionario (misma cuenta que Icel de full3.rPasivaPara)
function Icel(n, v, Vg) { const M = n.M, fij = new Float64Array(M.nc).fill(NaN); fij[0] = v; const V = n.estacionario(null, Vg, fij), dp = n.depEq(V)
  let I = M.gL[0] * (v - M.EL[0]); for (let i = 1; i < M.nc; i++) if (M.par[i] === 0) I -= M.gax[i] * (V[i] - v); for (const S of M.instK[0]) I += n.corrienteEq(S, v, dp); return { I, V } }
const out = []
for (const tau of taus) for (const gNa of gnas) {
  // E_fuga con I(−65) = 0: I(−65) baja al subir E (fuga más despolarizante)
  let lo = -130, hi = 0, E = null
  for (let it = 0; it < 40; it++) { const m = (lo + hi) / 2, I = Icel(celula(gNa, tau, m), -65, null).I; if (I > 0) lo = m; else hi = m }
  E = (lo + hi) / 2; const n = celula(gNa, tau, E)
  let Vg = null, prev = null, ceros = [], minPend = Infinity, curva = []
  for (let v = -90; v <= -20 + 1e-9; v += 0.5) { const r = Icel(n, v, Vg); Vg = r.V; curva.push([v, r.I])
    if (prev) { const pend = (r.I - prev[1]) / 0.5; minPend = Math.min(minPend, pend); if (prev[1] === 0 || prev[1] * r.I < 0) ceros.push(+(prev[0] + 0.5 * prev[1] / (prev[1] - r.I)).toFixed(2)) }
    prev = [v, r.I] }
  const unico = ceros.length === 1 && Math.abs(ceros[0] + 65) < 0.6
  // R «con TTX» (P2-48/P2-64): sin sodio, misma fuga (τ, E); reposo propio sin sodio (cero de la I–V) y pendiente allí
  const nt = celula(gNa, tau, E, true); let a = -100, b = -40, Ia = Icel(nt, a, null).I
  for (let it = 0; it < 50; it++) { const m = (a + b) / 2, Im = Icel(nt, m, null).I; if (Im * Ia > 0) { a = m; Ia = Im } else b = m }
  const Vt = (a + b) / 2, sl = (Icel(nt, Vt + 1, null).I - Icel(nt, Vt - 1, null).I) / 2, R_ttx = 1000 / sl
  const s65 = (Icel(n, -64, null).I - Icel(n, -66, null).I) / 2, R_sodio = 1000 / s65
  const fila = { tau_fuga_ms: tau, gNa, E_fuga: +E.toFixed(2), ceros, unico, R_con_sodio: +R_sodio.toFixed(1), R_ttx: +R_ttx.toFixed(1), reposo_ttx: +Vt.toFixed(2), pendiente_min_nS: +minPend.toFixed(3), I_min_pA: +Math.min(...curva.filter(c => c[0] > -65).map(c => c[1])).toFixed(2) }
  out.push(fila); console.log(JSON.stringify(fila)) }
fs.writeFileSync(path.join(EQ, 'banco', 'registros', 'm2', process.env.SALIDA || 'teh1_biestable.json'), JSON.stringify({ fecha: new Date().toISOString(), base: 'candidatos/v6-teh1 (contexto red, EK −90), g_Kdr = 2,5·g_Na', filas: out }, null, 1))
