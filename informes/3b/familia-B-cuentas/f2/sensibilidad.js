// informes/3b/familia-B-cuentas/f2/sensibilidad.js — Fase 2, familia B: sensibilidad de los números FIJADOS y controles de quitar y poner,
// con los datos de AJUSTE (J3-S, J4, J2-salto, cota J3-3C). VT y δ quedan fijos en su valor ajustado; EL se recalibra a J2-V0 (es la regla).
// Si un cambio dentro del margen saca algún |z| de 2, ese número cuenta como libre (MISION §2.6). Modelador B, 04/12/2026; sin la cola.
// Uso: nice -n 10 node informes/3b/familia-B-cuentas/f2/sensibilidad.js PARTE=1..4 (cuatro procesos)
'use strict'
const path = require('path'), fs = require('fs'), os = require('os'), crypto = require('crypto')
const U = require('./umbral.js'), C = require(path.join(__dirname, '..', '..', '..', '..', 'banco/m3b/contrato.js'))
const W = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '..', '..', 'datos/3b/ajuste/J5_canales.json'))).Wang2013_Para.tabla
const arg = Object.fromEntries(process.argv.slice(2).map(a => a.split('=')))
const base = C.cargarModelo('modelos/full-B').par.valores
const tauhW = base.tau_h_puntos_ms
const casos = [
  ['base', {}],
  ['dT 3', { dT_mV: 3 }], ['dT 7,5', { dT_mV: 7.5 }], ['p 0', { p_persist: 0 }], ['p 0,14', { p_persist: 0.14 }],
  ['τ ×1,4', { factor_tau: 1.4 }], ['τ ÷1,4', { factor_tau: 1 / 1.4 }], ['tpico 0,5', { tpico_ms: 0.5 }], ['tpico 2', { tpico_ms: 2 }],
  ['Cm 0,8', { Cm_uF_cm2: 0.8 }], ['Cm 2,6', { Cm_uF_cm2: 2.6 }], ['τm 60 (Q4)', { tau_m_ms: 60 }], ['τm 45', { tau_m_ms: 45 }],
  ['τh O\'Dowd −70: 4,6', { tau_h_puntos_ms: tauhW.map(([V, t]) => [V, V === -70 ? 4.6 : t]) }],
  ['τh −50 recuperación 5,46', { tau_h_puntos_ms: tauhW.map(([V, t]) => [V, V === -50 ? 5.46 : t]) }],
  ['τs 0,23 s', { tau_s_puntos_ms: [[-120, 230], [-10, 230]] }], ['τs 5,1 s', { tau_s_puntos_ms: [[-120, 5100], [-10, 5100]] }],
  ['Δ_Na −12', { dNa_mV: -12 }], ['Δ_Na +6', { dNa_mV: 6 }],
  ['CONTROL sin δ (pieza de J4)', { delta: 0 }], ['CONTROL lenta solo sobre la transitoria', { lenta_forma: 'solo_transitoria' }],
  ['CONTROL sin inactivación lenta', { con_lenta: false, delta: 0 }],
  ...Object.entries(W).map(([n, f]) => [`Wang ${n}`, { h_V12_mV: f.inactivacion_rapida.V12_mV, h_k_mV: f.inactivacion_rapida.k_mV, s_V12_mV: f.inactivacion_lenta.V12_mV, s_k_mV: f.inactivacion_lenta.k_mV, dT_mV: f.activacion.k_mV }]),
]
const parte = +(arg.PARTE || 1), N = +(arg.PARTES || 4), out = []
casos.forEach(([n, o], i) => { if (i % N !== parte - 1) return
  const e = U.evaluar({ ...base, ...o })
  const zz = e.z, peor = Math.max(...Object.values(zz).filter(x => x !== null).map(Math.abs))
  out.push({ caso: n, cambio: o, z: zz, Sz2: e.Sz2, peor_abs_z: peor, sale_de_2: peor > 2, J3S: e.J3S, J4: e.J4, LJP: e.LJP, EL: e.EL_mV, amp_soma: e.amp_primer_disparo_soma_mV, cota: e.cota, error: e.error || null })
  console.log(n, JSON.stringify(zz), (e.Sz2 ?? NaN).toFixed(2)) })
fs.writeFileSync(path.join(__dirname, 'salida', `sensibilidad_${parte}.json`), JSON.stringify({ guion: 'informes/3b/familia-B-cuentas/f2/sensibilidad.js',
  sha_guion: crypto.createHash('sha256').update(fs.readFileSync(__filename)).digest('hex').slice(0, 16), sha_modelo: C.cargarModelo('modelos/full-B').info.sha_modelo,
  sha_parametros: C.cargarModelo('modelos/full-B').info.sha_parametros, maquina: os.hostname(), fecha: new Date().toISOString(), corridas_x_semilla_cola: 0, resultados: out }, null, 1))
