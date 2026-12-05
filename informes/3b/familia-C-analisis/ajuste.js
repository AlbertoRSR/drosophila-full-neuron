// informes/3b/familia-C-analisis/ajuste.js — banco LIGERO del modelador C para la Fase 2 (solo datos de AJUSTE; bloque «ajuste»).
// Usa el banco aislado (banco/m3b/aislada.js, como módulo) y las medidas del examen (banco/m3b/examen/medidas.js) sobre modelos/full-C con
// parámetros cambiados EN MEMORIA. Protocolos propios, que imitan los del guion de registro (nunca los de comprobación):
//   3C  · 3 s de partida con Ibias (→ −45,3 mV) y 0,7 s de escalón (I_esc → J2-meseta); mide J2-V0, J2-salto, J2-meseta. Sin ruido.
//   Sal · partida con Ibias (→ −49,5 + LJP); 3 negativos (−20, −10, −5 mV de empuje) y una ESCALERA PROPIA de positivos (5…80 mV cada 2,5),
//         65,6 + 500 + 434,4 ms cada barrido, como el examen; R_e = 0, gSello = 0. Mide J1-tau, J3-S y J4 con medidas.medirAjusteSalman.
//   rep · reposo con I = 0 y sin entradas durante 5 s: ¿dispara solo? (estado de partida)
// Uso: nice -n 10 node informes/3b/familia-C-analisis/ajuste.js '{"dVNa_mV":5,"gNa_nS":400}' [3c,sal,rep]
'use strict'
const path = require('path'), EQ = path.join(__dirname, '..', '..', '..')
const C = require(path.join(EQ, 'banco/m3b/contrato.js')), AI = require(path.join(EQ, 'banco/m3b/aislada.js'))
const MD = require(path.join(EQ, 'banco/m3b/examen/medidas.js'))

// E_L calibrado (declarado en ESTADO-3B): el que deja el reposo SIN sostén en J2-V0 = −45,3 mV (la 3C no declara sostén).
function ELauto(m, V0 = -45.3) { const v = m.par.valores, cel = m.mod.crearPoblacion([0], m.par, { dt: 0.1, dtSub: null, tausExc: [], tauInhI: 1 }).neus[0]
  cel.h = cel.hInf(V0); cel.sa = cel.sb = cel.sInf(V0); const INa = cel.gNaEf(V0) * (v.E_Na_mV - V0)
  const IK = v.gK_nS ? v.gK_nS * cel.nInf(V0) * (cel.qInf ? cel.qInf(V0) : 1) * (V0 - v.E_K_mV) : 0; return V0 - (INa - IK) / (cel.gs + cel.gd) }
function cargar(cambios) { const m = C.cargarModelo(path.resolve(EQ, process.env.MODELO_C || 'modelos/full-C')); Object.assign(m.par.valores, cambios || {})
  if (!cambios || cambios.E_L_mV === undefined) m.par.valores.E_L_mV = ELauto(m); return m }
function correr(m, P, semilla = 9501) { const prot = { bloque: 'ajuste', dt: 0.1, grabar_cada_ms: 0.2, ...P }
  const res = AI.simular({ modelo: m, protocolo: prot, semilla }); res.protocolo_def = prot; res.grabar_cada_ms = prot.grabar_cada_ms; return res }
const media = a => a.reduce((s, x) => s + x, 0) / a.length
const vFinal = (res, ms) => { const v = res.resultado[0].v, n = Math.round(ms / 0.2); return media(v.slice(-n)) }
// Ibias que deja el soma en V objetivo (bisección; la célula arranca en su estacionario, 1 s de comprobación)
function ibias(m, Vobj, extra = {}) {
  let a = -400, b = 400
  // si la corrida dispara, se toma como «demasiado alto» (se busca la rama sin disparos, la del voltaje de partida)
  for (let i = 0; i < 22; i++) { const c = (a + b) / 2, r = correr(m, { tramos: [{ ms: 400, Iel: c, ...extra }] }); if (!r.resultado[0].disparos.length && vFinal(r, 50) < Vobj) a = c; else b = c }
  return (a + b) / 2
}
function prot3C(m) {
  const Ib = ibias(m, -45.3)
  let a = 0, b = 2000
  for (let i = 0; i < 22; i++) { const c = (a + b) / 2
    const r = correr(m, { tramos: [{ ms: 3000, Iel: Ib, etiqueta: 'antes' }, { ms: 700, Iel: Ib + c, etiqueta: 'escalon' }] })
    if (MD.medirAjuste3C(r)['J2-meseta'] < -24.17) a = c; else b = c }
  const r = correr(m, { tramos: [{ ms: 3000, Iel: Ib, etiqueta: 'antes' }, { ms: 700, Iel: Ib + (a + b) / 2, etiqueta: 'escalon' }] })
  const o = MD.medirAjuste3C(r); return { Ibias_pA: +Ib.toFixed(1), I_esc_pA: +((a + b) / 2).toFixed(1), ...o }   // sin recuento de disparos del escalón (terreno del bloque B)
}
function protSal(m, LJP) {
  const Vobj = -49.5 + LJP, Ib = ibias(m, Vobj)
  const r10 = correr(m, { tramos: [{ ms: 400, Iel: Ib }, { ms: 500, Iel: Ib - 10 }] })
  const R = (vFinal(r10, 100) - Vobj) / -10 * 1000   // MΩ
  const tr = [{ ms: 3000, etiqueta: 'asentar', Iel: Ib }]
  const barrido = D => { const dI = D / R * 1000
    tr.push({ ms: 65.6, etiqueta: 'antes', Iel: Ib }, { ms: 500, etiqueta: 'escalon', empuje_mV: D, dI_pA: dI, Iel: Ib + dI }, { ms: 434.4, etiqueta: 'despues', Iel: Ib }) }
  for (const D of [-20, -10, -5]) barrido(D)
  for (let D = 5; D <= 80; D += 2.5) barrido(D)
  const r = correr(m, { registro: 'salman', LJP_mV: LJP, Re_MOhm: 0, tramos: tr })
  return { LJP, Ibias_pA: +Ib.toFixed(1), R_MOhm: +R.toFixed(1), ...MD.medirAjusteSalman(r) }
}
function protRep(m) { const r = correr(m, { tramos: [{ ms: 5000, Iel: 0 }] }); return { V_reposo: +vFinal(r, 500).toFixed(2), disparos_5s: r.resultado[0].disparos.length } }

if (require.main === module) setImmediate(() => {
  const cambios = JSON.parse(process.argv[2] || '{}'), que = (process.argv[3] || '3c,sal,rep').split(',')
  const m = cargar(cambios), out = { cambios, E_L_mV: +m.par.valores.E_L_mV.toFixed(2) }
  if (que.includes('rep')) out.rep = protRep(m)
  if (que.includes('3c')) out['3C'] = prot3C(m)
  if (que.includes('sal')) out.Sal = [0, -13].map(L => protSal(m, L))
  if (out['3C'] && out.Sal) out.z = zs(out)
  console.log(JSON.stringify(out))
})
// Σz² de ajuste con las σ del examen (banco/m3b/examen/reales_ajuste.json; σ = √(σ_lectura² + σ_entre²)); J3-S con el mejor LJP.
const SIG = { 'J2-V0': [-45.3, Math.hypot(0.16, 4)], 'J2-salto': [17.9, Math.hypot(0.2, 8.95)], 'J2-meseta': [-24.17, Math.hypot(0.16, 4)], 'J3-3C': [-17.0, Math.hypot(0.8, 4)],
  'J3-S': [-12.17, Math.hypot(1, 4.86)], 'J4': [1.037, Math.hypot((1.303 - 0.757) / 3.92, 0.519)] }
function zs(o) { const z = {}
  for (const k of ['J2-V0', 'J2-salto', 'J2-meseta', 'J3-3C']) { const x = o['3C'][k]; z[k] = Number.isFinite(x) ? (x - SIG[k][0]) / SIG[k][1] : 6 }
  const S = o.Sal.map(s => ({ s, z3: Number.isFinite(s['J3-S']) ? (s['J3-S'] - SIG['J3-S'][0]) / SIG['J3-S'][1] : 6 })).sort((a, b) => Math.abs(a.z3) - Math.abs(b.z3))[0]
  z.LJP = S.s.LJP; z['J3-S'] = S.z3; z['J1-tau'] = Number.isFinite(S.s['J1-tau']) ? Math.log(S.s['J1-tau'] / 6.7522) / Math.hypot(0.1, 1.0918) : 6
  z.J4 = Number.isFinite(S.s.J4) ? (S.s.J4 - SIG.J4[0]) / SIG.J4[1] : 2.5
  z.suma = ['J2-V0', 'J2-salto', 'J2-meseta', 'J3-3C', 'J3-S', 'J1-tau', 'J4'].reduce((a, k) => a + Math.min(36, z[k] ** 2), 0); return z }
module.exports = { zs, ELauto, cargar, correr, ibias, prot3C, protSal, protRep }
