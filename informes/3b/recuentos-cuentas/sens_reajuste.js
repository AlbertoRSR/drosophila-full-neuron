// informes/3b/recuentos-cuentas/sens_reajuste.js — matemático, 04/12/2026. Recuento de números libres con el MISMO procedimiento que A
// (MISION §2.6; recuentos-f2.md), en el CANDIDATO REAL: full-B-sinJ4 (familia B) y full-C (C1 v2, familia C). Solo datos de ajuste.
// Procedimiento, igual para todos (fijado antes de correr):
//   1) base: los libres reajustados con sus reglas declaradas (B: EL a J2-V0 dentro de evaluar; C: E_L a J2-V0, ELauto).
//   2) cada número FIJADO, en cada extremo de su margen, con las reglas del paso 1. Si algún rasgo de ajuste mueve |Δz| > 1 o deja de medirse:
//   3) se reajusta el número libre que fija J3-S DENTRO DE SU MARGEN (B: VT en −66,5…−49,5 mV = −58 ± 8,5, la mitad de la dispersión
//      de los V½ de activación de Wang; C: ΔV_Na en −5…+5 mV, el rango de Wang que declara C) y se vuelve a medir.
//   4) si aún hay |Δz| > 1 o un rasgo no medible → ese número CUENTA como libre.
// Uso: nice -n 10 node informes/3b/recuentos-cuentas/sens_reajuste.js FAM=B|C PARTE=k PARTES=n   → salida/sens_<FAM>_<k>.json
'use strict'
const path = require('path'), fs = require('fs'), os = require('os')
const EQ = path.join(__dirname, '..', '..', '..')
const arg = Object.fromEntries(process.argv.slice(2).map(a => a.split('=')))
const FAM = arg.FAM, PARTE = +(arg.PARTE || 1), N = +(arg.PARTES || 1)
const W = JSON.parse(fs.readFileSync(path.join(EQ, 'datos/3b/ajuste/J5_canales.json'))).Wang2013_Para.tabla
let evalCaso, casos, knob, margen
if (FAM === 'B') {
  process.env.MODELO_DIR = 'modelos/full-B-sinJ4'
  const U = require(path.join(EQ, 'informes/3b/familia-B-cuentas/f2/umbral.js'))
  const base = require(path.join(EQ, 'banco/m3b/contrato.js')).cargarModelo('modelos/full-B-sinJ4').par.valores
  evalCaso = (o, soloJ3S = false) => { const e = U.evaluar(o, soloJ3S ? { conJ4: false, conCota: false } : {}); return e.error ? { z: null, error: e.error } : { z: e.z } }
  knob = 'VT_mV'; margen = [-66.5, -49.5]
  const tauhW = base.tau_h_puntos_ms
  casos = [['dT 3', { dT_mV: 3 }], ['dT 7,5', { dT_mV: 7.5 }], ['p 0', { p_persist: 0 }], ['p 0,14', { p_persist: 0.14 }],
    ['τNa ×1,4', { factor_tau: 1.4 }], ['τNa ÷1,4', { factor_tau: 1 / 1.4 }], ['tpico 0,5', { tpico_ms: 0.5 }], ['tpico 2', { tpico_ms: 2 }],
    ['tref 1', { tref_ms: 1 }], ['tref 4', { tref_ms: 4 }], ['Cm 0,8', { Cm_uF_cm2: 0.8 }], ['Cm 2,6', { Cm_uF_cm2: 2.6 }],
    ...(tauhW ? [['τh −70: 4,6 (O\'Dowd)', { tau_h_puntos_ms: tauhW.map(([V, t]) => [V, V === -70 ? 4.6 : t]) }]] : []),
    ['τs 0,23 s', { tau_s_puntos_ms: [[-120, 230], [-10, 230]] }], ['τs 5,1 s', { tau_s_puntos_ms: [[-120, 5100], [-10, 5100]] }],
    ['Δ_Na −12', { dNa_mV: -12 }], ['Δ_Na +6', { dNa_mV: 6 }],
    ...Object.entries(W).map(([n, f]) => [`Wang ${n}`, { h_V12_mV: f.inactivacion_rapida.V12_mV, h_k_mV: f.inactivacion_rapida.k_mV, s_V12_mV: f.inactivacion_lenta.V12_mV, s_k_mV: f.inactivacion_lenta.k_mV, dT_mV: f.activacion.k_mV }])]
} else if (FAM === 'C') {
  process.env.MODELO_C = 'modelos/full-C'
  const A = require(path.join(EQ, 'informes/3b/familia-C-analisis/ajuste.js'))
  evalCaso = (o, soloJ3S = false) => { try { const m = A.cargar(o); const r = { '3C': soloJ3S ? { 'J2-V0': 0, 'J2-salto': 17.9, 'J2-meseta': -24.17, 'J3-3C': -17 } : A.prot3C(m), Sal: [0, -13].map(L => A.protSal(m, L)) }
    const z = A.zs(r); delete z.suma; delete z.LJP; return { z } } catch (e) { return { z: null, error: String(e.message || e) } } }
  knob = 'dVNa_mV'; margen = [-5, 5]
  casos = [['E_Na 55', { E_Na_mV: 55 }], ['E_Na 85', { E_Na_mV: 85 }], ['τNa ×1,4', { tau_Na_escala: 1.4 }], ['τNa ÷1,4', { tau_Na_escala: 1 / 1.4 }],
    ['Cm 0,8', { Cm_uF_cm2: 0.8 }], ['Cm 2,6', { Cm_uF_cm2: 2.6 }], ['espiga 0,5 ms', { w_espiga_ms: 0.5 }], ['espiga 2 ms', { w_espiga_ms: 2 }],
    ['V_espiga 0', { V_espiga_mV: 0 }], ['V_espiga 40', { V_espiga_mV: 40 }], ['V_r −60', { V_r_mV: -60 }], ['V_r −40', { V_r_mV: -40 }],
    ['dV/dt 10', { dVdt_disparo_mV_ms: 10 }], ['dV/dt 40', { dVdt_disparo_mV_ms: 40 }],
    ['lenta rec ×2', { tau_lenta_rec_a_ms: 460, tau_lenta_rec_b_ms: 10200 }], ['lenta rec ÷2', { tau_lenta_rec_a_ms: 115, tau_lenta_rec_b_ms: 2550 }],
    ['lenta entrada ×2', { tau_lenta_entrada_ms: 7160 }], ['lenta entrada ÷2', { tau_lenta_entrada_ms: 1790 }],
    ...Object.entries(W).map(([n, f]) => [`Wang ${n}`, { Na_act_V12_mV: f.activacion.V12_mV, Na_act_k_mV: f.activacion.k_mV, Na_inact_V12_mV: f.inactivacion_rapida.V12_mV, Na_inact_k_mV: f.inactivacion_rapida.k_mV, Na_lenta_V12_mV: f.inactivacion_lenta.V12_mV, Na_lenta_k_mV: f.inactivacion_lenta.k_mV }])]
} else throw new Error('FAM=B|C')

const peorDelta = (z, z0) => { let p = 0, nomed = []
  for (const k of Object.keys(z0)) { const a = z[k], b = z0[k]; if (a === null || a === undefined || !Number.isFinite(a) || Math.abs(a) >= 6) { if (Number.isFinite(b) && Math.abs(b) < 6) nomed.push(k); continue } if (Number.isFinite(b)) p = Math.max(p, Math.abs(a - b)) }
  return { p, nomed } }
const out = [], f = path.join(__dirname, 'salida', `sens_${FAM}_${PARTE}.json`); fs.mkdirSync(path.dirname(f), { recursive: true })
const b0 = evalCaso({}); const z0 = b0.z
casos.forEach(([n, o], i) => { if (i % N !== PARTE - 1) return
  let e = evalCaso(o), d = e.z ? peorDelta(e.z, z0) : { p: Infinity, nomed: ['todo'] }, reaj = null
  if (d.p > 1 || d.nomed.length) {   // paso 3: el número libre que fija J3-S, dentro de su margen
    let mejor = null
    for (let x = margen[0]; x <= margen[1] + 1e-9; x += (margen[1] - margen[0]) / 8) { const q = evalCaso({ ...o, [knob]: x }, true); const zz = q.z && q.z['J3-S']; if (Number.isFinite(zz) && Math.abs(zz) < 6 && (!mejor || Math.abs(zz) < Math.abs(mejor.z))) mejor = { x, z: zz } }
    if (mejor) { const e2 = evalCaso({ ...o, [knob]: mejor.x }), d2 = e2.z ? peorDelta(e2.z, z0) : { p: Infinity, nomed: ['todo'] }; reaj = { [knob]: mejor.x, z: e2.z, peor_dz: d2.p, no_medibles: d2.nomed }; e = e2; d = d2 }
    else reaj = { [knob]: null, nota: `ningún ${knob} en su margen da J3-S medible` }
  }
  const cuenta = d.p > 1 || d.nomed.length > 0 || (reaj && reaj[knob] === null)
  out.push({ caso: n, cambio: o, z: e.z, peor_dz: +(Number.isFinite(d.p) ? d.p.toFixed(3) : d.p), no_medibles: d.nomed, reajuste: reaj, CUENTA: cuenta, error: e.error || null })
  console.log(n, cuenta ? 'CUENTA' : 'no', Number.isFinite(d.p) ? d.p.toFixed(2) : d.p, d.nomed.join(','))
  fs.writeFileSync(f, JSON.stringify({ guion: 'informes/3b/recuentos-cuentas/sens_reajuste.js', FAM, base: z0, maquina: os.hostname(), fecha: new Date().toISOString(), corridas_x_semilla_cola: 0, resultados: out }, null, 1))
})
