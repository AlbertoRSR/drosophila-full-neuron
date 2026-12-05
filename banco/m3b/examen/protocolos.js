// banco/m3b/examen/protocolos.js — LOS PROTOCOLOS DEL EXAMEN 3b (misión 3 bis, 0.5; matemático, 04/12/2026). Reglas: REPARTO.md.
// Construye, para un modelo, los protocolos de banco/m3b/aislada.js (tramos) y de banco/m3b/red.js (tramos de olor), a partir de
//   · su modelos/<x>/registro.json: las condiciones de cada registro calibradas por el modelador SOLO con datos de ajuste (cuentan como
//     números libres, MISION §2.6; formato en REPARTO.md §4), y
//   · datos ABIERTOS: R de cada célula de Salman (J1, banco/m3b/fase0/salida/pasivo_salman.json), escalones de Salman (inventario del
//     documentalista), cocientes de A2-grad (banco/m3b/examen/A2grad_tasas.json, biólogo).
// Uso: node banco/m3b/examen/protocolos.js modelos/<x>   → escribe banco/m3b/examen/protocolos/<x>/*.json y dice cómo correrlos.
// Los protocolos de comprobación (bloques B, S, N, A, R) solo corren con el examen congelado y la orden de la Fase 3 (banco/m3b/puerta.js).
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..', '..', '..')
const leer = f => JSON.parse(fs.readFileSync(path.join(EQ, f), 'utf8'))

const V0_3C = -45.3                  // J2 (corregido −13 mV)
const DUR_3C_MS = [5977, 3000]       // la barra de escala dibuja 5,98 s (decide); la leyenda dice 3 s (solo informa)
const VPRE_SALMAN = -49.5            // J1-Vpre, mediana entre células, escala del archivo (DATOS.md)
const R_LN_MOHM = 1000               // Nagel y Seki: LN de ≈ 1 GΩ (Seki 2010 Tabla 1: 0,74–1,24 GΩ) → −20 pA ≈ −20 mV de empuje

/** Empujes pasivos (mV) de Salman: R de cada célula × cada ΔI positivo que se le dio, redondeados a 0,5 mV y sin repetir. */
function empujesSalman() {
  const P = leer('banco/m3b/fase0/salida/pasivo_salman.json').celulas, inv = leer('datos/3b/salman_inventario.json')
  const nombre = a => (a.conjunto === '5HT-Pre' ? 'S-' : 'A-') + a.celula.split(' ')[0]
  const D = new Set()
  for (const a of inv) {
    if (a.protocolo !== 'STEPS Stims' || !a.niveles_por_barrido) continue
    const c = nombre(a); if (!P[c] || !P[c].R_MOhm) continue
    for (const nv of a.niveles_por_barrido) { const dI = nv[2] - nv[1]; if (dI > 0) D.add(Math.round(2 * P[c].R_MOhm * dI / 1000) / 2) }
  }
  return [...D].filter(x => x > 0).sort((a, b) => a - b)
}

function protocolos(reg) {
  const out = {}
  const c3 = reg['3C'], sa = reg.Salman, li = reg.libre, rd = reg.red
  // ---- B (y J2, J3-3C): la 3C. ≥ 12 s en −45,3 mV con la conductancia del sello y ruido sináptico in vivo (calibrado para que la DE del
  //      voltaje antes del escalón sea la de la 3C, 1,09 mV: J2, ajuste); escalón de la corriente calibrada solo con J2-meseta (libre > 0; 50–125 pA es de la Patchy: solo informa)
  for (const dur of DUR_3C_MS) {
    out[`B-3c-${dur}`] = { nombre: `B-3c-${dur}`, bloque: 'B', registro: '3c', grabar_cada_ms: 1, V_objetivo_mV: V0_3C, decide: dur === DUR_3C_MS[0],
      DE_objetivo_mV: 1.09,
      tramos: [{ ms: 12000, etiqueta: 'pre', Iel: c3.Ibias_pA, gSello: c3.gSello_nS, ESello: c3.ESello_mV, ruido: c3.ruido },
        { ms: dur, etiqueta: 'escalon', Iel: c3.Ibias_pA + c3.I_escalon_pA, gSello: c3.gSello_nS, ESello: c3.ESello_mV, ruido: c3.ruido },
        { ms: 2000, etiqueta: 'post', Iel: c3.Ibias_pA, gSello: c3.gSello_nS, ESello: c3.ESello_mV, ruido: c3.ruido }] }
  }
  // ---- S (y J1, J3-S, J4): Salman (no se genera si el registro de Salman no está calibrado: el bloque S queda SIN DECIDIR).
  if (!(sa && sa.calibrado === false) && !(reg.no_calibrado || []).includes('Salman')) {
  // Salman. Partida en VPRE + LJP declarado; barridos de 1 s; ΔI del modelo = empuje / R del modelo en Salman
  const tr = [{ ms: 3000, etiqueta: 'asentar', Iel: sa.Ibias_pA, gSello: sa.gSello_nS, ESello: sa.ESello_mV }]
  const barrido = D => { const dI = D / sa.R_MOhm * 1000
    tr.push({ ms: 65.6, etiqueta: 'antes', Iel: sa.Ibias_pA, gSello: sa.gSello_nS, ESello: sa.ESello_mV },
      { ms: 500, etiqueta: 'escalon', empuje_mV: D, dI_pA: dI, Iel: sa.Ibias_pA + dI, gSello: sa.gSello_nS, ESello: sa.ESello_mV },
      { ms: 434.4, etiqueta: 'despues', Iel: sa.Ibias_pA, gSello: sa.gSello_nS, ESello: sa.ESello_mV }) }
  for (const D of [-20, -10, -5]) barrido(D)   // negativos: J1 (carga pasiva) y rebote (solo informa)
  for (const D of empujesSalman()) barrido(D)
  out['S-salman'] = { nombre: 'S-salman', bloque: 'S', registro: 'salman', grabar_cada_ms: 0.2, V_objetivo_mV: VPRE_SALMAN + sa.LJP_mV, LJP_mV: sa.LJP_mV, Re_MOhm: sa.Re_MOhm, tramos: tr }
  }
  // ---- N: Nagel 2016 Fig. 7 (−20 pA·1 GΩ de empuje durante 0,2, 2 y 10 s) y Seki 2010 (escalones de 3 s, 2–30 mV de empuje, cada 11 s, desde −50 mV)
  const Ih = -20 * R_LN_MOHM / 1000 / li.R_MOhm * 1000   // empuje pasivo −20 mV (= −20 pA en una LN de 1 GΩ), en pA del modelo
  const tn = [{ ms: 5000, etiqueta: 'reposo', Iel: 0 }]
  for (const d of [200, 2000, 10000]) tn.push({ ms: d, etiqueta: 'hiper', Iel: Ih }, { ms: 6000, etiqueta: 'rec', Iel: 0 })
  out['N-nagel'] = { nombre: 'N-nagel', bloque: 'N', registro: null, grabar_cada_ms: 1, tramos: tn, _nota: `hiper = −20 mV de empuje pasivo (${Ih.toFixed(1)} pA; −20 pA en una LN de 1 GΩ)` }
  const ts = [{ ms: 5000, etiqueta: 'asentar', Iel: li.Ibias_seki_pA }]
  for (let D = 2; D <= 30; D += 2) ts.push({ ms: 3000, etiqueta: 'escalon', empuje_mV: D, Iel: li.Ibias_seki_pA + D / li.R_MOhm * 1000 }, { ms: 8000, etiqueta: 'pausa', Iel: li.Ibias_seki_pA })
  out['N-seki'] = { nombre: 'N-seki', bloque: 'N', registro: null, grabar_cada_ms: 0.1, V_objetivo_mV: -50, tramos: ts }
  // ---- A3-n: Full aislada con la meseta real (+14,5 mV sobre el reposo) y ruido sináptico (DE del voltaje ≈ 1,37 mV, la de la meseta J2)
  const vA3n = li._calibracion && li._calibracion.A3n && Number.isFinite(li._calibracion.A3n.objetivo_mV) ? li._calibracion.A3n.objetivo_mV : null
  out['A3n'] = { nombre: 'A3n', bloque: 'A', registro: null, grabar_cada_ms: 1, objetivo: { depol_mV: 14.5, DE_mV: 1.37, V_mV: vA3n },
    tramos: [{ ms: 1000, etiqueta: 'arranque', Iel: li.Ibias_A3n_pA, ruido: li.ruido_A3n }, { ms: 10000, etiqueta: 'meseta', Iel: li.Ibias_A3n_pA, ruido: li.ruido_A3n }] }
  // ---- A (red; y J6): X4 (2 s de reposo + 1 s de olor 1e-2) y la serie creciente 1e-6, 1e-4, 1e-2 separada por 8 s
  const T = leer('banco/m3b/examen/A2grad_tasas.json').resumen_escalar.media_24_con_inhibiciones['olor_extra_relativo_a_1e-2']
  out['A-red'] = redTramos(rd.olor_Hz, T, 1)
  return out
}
function redTramos(olor, T, factor) {
  const o = c => { const x = +(olor * T[c] * factor).toFixed(4); if (!Number.isFinite(x)) throw new Error(`protocolos: olor_extra_Hz no numérico para ${c} (olor_Hz=${olor}, cociente=${T && T[c]})`); return x }
  // v3 (M3B-11): 2 s «asentar» SIN MEDIR antes del reposo: el arranque de la red da un transitorio (< 0,5 s en los controles) que no es reposo
  return { nombre: 'A-red', bloque: 'A', red: true, tramos: [{ ms: 2000, etiqueta: 'asentar' }, { ms: 2000, etiqueta: 'reposo' },
    { ms: 1000, etiqueta: 'olor', serie: 'X4', intensidad: 1e-2, olor_extra_Hz: o('1e-2') }, { ms: 8000, etiqueta: 'pausa' },
    { ms: 1000, etiqueta: 'olor', serie: 'grad', intensidad: 1e-6, olor_extra_Hz: o('1e-6') }, { ms: 8000, etiqueta: 'pausa' },
    { ms: 1000, etiqueta: 'olor', serie: 'grad', intensidad: 1e-4, olor_extra_Hz: o('1e-4') }, { ms: 8000, etiqueta: 'pausa' },
    { ms: 1000, etiqueta: 'olor', serie: 'grad', intensidad: 1e-2, olor_extra_Hz: o('1e-2') }, { ms: 2000, etiqueta: 'final' }] }
}
/** Variantes de robustez (bloque R): los 2 parámetros más sensibles declarados (registro.sensibles) a ±10 % y la entrada a ±15 %. */
function variantesR(reg) {
  const v = []
  for (const p of reg.sensibles || []) for (const f of [1.1, 0.9]) v.push({ id: `${p}x${f}`, parametro: p, factor: f, entrada: 1 })
  for (const f of [1.15, 0.85]) v.push({ id: `entradax${f}`, parametro: null, factor: 1, entrada: f })
  return v
}

/** Comprueba que el registro.json trae todo lo que hace falta (y que la corriente de la 3C está en el margen probable). */
function validarRegistro(reg, par = null) {
  const falta = []
  const need = { '3C': ['gSello_nS', 'ESello_mV', 'Ibias_pA', 'I_escalon_pA', 'ruido'], Salman: ['gSello_nS', 'ESello_mV', 'LJP_mV', 'Ibias_pA', 'R_MOhm', 'Re_MOhm'],
    libre: ['R_MOhm', 'Ibias_seki_pA', 'Ibias_A3n_pA', 'ruido_A3n'], red: ['olor_Hz'] }
  const noCal = new Set([...(reg.no_calibrado || []), ...(reg.Salman && reg.Salman.calibrado === false ? ['Salman'] : [])])
  for (const [k, ks] of Object.entries(need)) { if (noCal.has(k)) continue; for (const q of ks) if (!reg[k] || reg[k][q] === undefined) falta.push(`${k}.${q}`) }
  // un control sin parámetros propios (parametros.json → valores vacío, p. ej. ln-generica) lleva sensibles: [] y R corre solo la entrada ±15 %
  const sinParametros = par && par.valores && Object.keys(par.valores).length === 0
  if (!Array.isArray(reg.sensibles) || (reg.sensibles.length < 1 && !sinParametros)) falta.push('sensibles (1 o 2 rutas de parametros.json; [] solo si el modelo no tiene parámetros propios)')
  if (reg['3C'] && !(reg['3C'].I_escalon_pA > 0)) falta.push('3C.I_escalon_pA debe ser > 0 (libre; se calibra solo con J2-meseta; frente a 50–125 pA solo informa)')
  if (reg.Salman && !noCal.has('Salman') && ![0, -13].includes(reg.Salman.LJP_mV)) falta.push('Salman.LJP_mV debe ser 0 o −13')
  if (reg.Salman && !noCal.has('Salman') && !(reg.Salman.Re_MOhm >= 0 && reg.Salman.Re_MOhm <= 30)) falta.push('Salman.Re_MOhm (electrodo sin compensar) en 0–30 MΩ')
  return falta
}

module.exports = { protocolos, variantesR, redTramos, validarRegistro, empujesSalman, V0_3C, DUR_3C_MS, VPRE_SALMAN }

if (require.main === module) {
  const dir = process.argv[2]; if (!dir) { console.error('uso: node banco/m3b/examen/protocolos.js modelos/<x>'); process.exit(2) }
  const reg = JSON.parse(fs.readFileSync(path.join(EQ, dir, 'registro.json'), 'utf8'))
  const par = JSON.parse(fs.readFileSync(path.join(EQ, dir, 'parametros.json'), 'utf8'))
  const f = validarRegistro(reg, par); if (f.length) { console.error('registro.json incompleto: ' + f.join('; ')); process.exit(3) }
  // «antes de cualquier corrida de B»: el registro lo calibró el guion fijo del banco (técnico). A mano solo con REGISTRO_A_MANO=1, y entonces
  // sus mandos cuentan como números libres del modelo (REPARTO §4); queda escrito en cada protocolo.
  const CR = require('./calibrar_registro.js').comprobarRegistro(dir)
  if (!CR.ok && process.env.REGISTRO_A_MANO !== '1') { console.error('registro.json sin calibrar por el guion del banco: ' + CR.motivos.join('; ')); process.exit(4) }
  const aMano = !CR.ok
  const P = protocolos(reg), od = path.join(__dirname, 'protocolos', path.basename(dir)); fs.mkdirSync(od, { recursive: true })
  for (const [k, p] of Object.entries(P)) {
    const file = path.join(od, k + '.json')
    if (aMano && !p.red) p.registro_a_mano = 'REGISTRO_A_MANO=1: los mandos del registro cuentan como números libres del modelo (REPARTO §4)'
    fs.writeFileSync(file, JSON.stringify(p.red ? p.tramos : p, null, 1))
    console.log(p.red ? `red:      banco/turno.sh banco/m3b/red.js MODELO=${dir} BLOQUE=A TRAMOS="$(cat ${path.relative(EQ, file)})" SEMILLA=<121–140>`
      : `aislada:  banco/turno.sh banco/m3b/aislada.js MODELO=${dir} PROTO=${path.relative(EQ, file)} SEMILLA=<…>`)
  }
  for (const v of variantesR(reg)) console.log(`robustez: banco/turno.sh banco/m3b/examen/robustez.js MODELO=${dir} VARIANTE=${v.id} SEMILLA=<121–123>`)
}
