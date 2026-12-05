// informes/3b/familia-B-cuentas/f2/umbral.js — Fase 2, familia B: ajuste del UMBRAL (VT, Δ_Na, δ) y de EL, SOLO con datos de ajuste.
// Modelador B, 04/12/2026. Cuentas ligeras en servercasa con nice, SIN la cola (simulaciones aisladas de una célula, bloque «ajuste»,
// la puerta del banco lo comprueba). Predicción escrita antes: pizarra n-…-modelador-b-hip-umbral.
// Rasgos (banco/m3b/examen/reales_ajuste.json, con su σ): J3-S (umbral del primer disparo grande en el protocolo de Salman, el de menor |z|
// entre LJP 0 y −13, como calibrar_registro.js), J4 (pendiente mediana del umbral por disparo, barridos con ≥ 3 disparos grandes), J2-salto
// (3C, con I_escalon que da J2-meseta) y J3-3C como COTA (el soma a −17 mV sin disparo en equilibrio: z = 0 si el máximo voltaje del soma
// sin disparos en la meseta llega a −17; si no, la diferencia / σ). EL se recalibra cada vez para que el reposo calculado sea J2-V0.
// No se guardan ni se imprimen recuentos de disparos (protocolos de ajuste, como calibrar_registro.js).
// Protocolo de J4 (mío, ⚪): desde el empuje del primer disparo grande, barridos de 500 ms con +2, +4 … +24 mV más; se usan los 8 primeros
// barridos con ≥ 3 disparos grandes. R_e = 0 y gSello = 0 en Salman (la regla del examen toma la R_e mínima compatible con J1-tau).
// Uso: nice -n 10 node informes/3b/familia-B-cuentas/f2/umbral.js VARIANTE=B2d [DNA=0] [P=0.1] [DT=5.5] [FT=1] [SALIDA=nombre]
'use strict'
const path = require('path'), fs = require('fs'), crypto = require('crypto'), os = require('os')
const EQ = path.join(__dirname, '..', '..', '..', '..')
const C = require(path.join(EQ, 'banco/m3b/contrato.js')), AI = require(path.join(EQ, 'banco/m3b/aislada.js'))
const MD = require(path.join(EQ, 'banco/m3b/examen/medidas.js')), PR = require(path.join(EQ, 'banco/m3b/examen/protocolos.js'))
const RA = JSON.parse(fs.readFileSync(path.join(EQ, 'banco/m3b/examen/reales_ajuste.json'))).rasgos
const arg = Object.fromEntries(process.argv.slice(2).map(a => a.split('=')))
const media = a => a.reduce((s, x) => s + x, 0) / a.length
const zN = (cod, x) => { const r = RA[cod]; return x === null || !Number.isFinite(x) ? null : (x - r.real) / Math.hypot(r.sigma_lectura, r.sigma_entre) }
const SIG_J33C = Math.hypot(RA['J3-3C'].sigma_lectura, RA['J3-3C'].sigma_entre)

function modelo(over) { const m = C.cargarModelo(process.env.MODELO_DIR || 'modelos/full-B'); m.par = JSON.parse(JSON.stringify(m.par)); Object.assign(m.par.valores, over); return m }
function reposo(m) {
  const opc = C.opcionesBanco({ dt: 0.1, dtSub: null, contexto: 'aislada', celulas: [{ indice_cerebro: 7178, tipo: 'lLN2F_b' }], V0ref: [-63] })
  return m.mod.crearPoblacion([0], m.par, opc).neus[0].Vss[0]
}
function secante(f, x0, x1, tol = 0.01, it = 30) {
  let f0 = f(x0), f1 = f(x1)
  for (let k = 0; k < it && Math.abs(f1) > tol; k++) { const x2 = x1 - f1 * (x1 - x0) / (f1 - f0 || 1e-12); x0 = x1; f0 = f1; x1 = x2; f1 = f(x1) }
  return x1
}
function fijarEL(over) {   // EL tal que el reposo calculado (soma) = J2-V0
  const V0 = RA['J2-V0'].real
  const EL = secante(e => reposo(modelo({ ...over, EL_mV: e })) - V0, V0, V0 - 1, 1e-4)
  return EL
}
const correr = (m, tramos, extra = {}, alPaso = null) => { const P = { nombre: 'ajuste-B', bloque: 'ajuste', dt: 0.1, grabar_cada_ms: 0.2, tramos, ...extra }
  const r = AI.simular({ modelo: m, protocolo: P, semilla: 9601, alPaso }); r.protocolo_def = P; return r }

// ---- Salman (sin ruido, como calibrar_registro): Ibias → V previo = −49,5 + LJP; R con un escalón de −10 mV
function salmanBase(m, LJP) {
  const Vt = PR.VPRE_SALMAN + LJP
  const vpre = Ib => { const r = correr(m, [{ ms: 3000, Iel: Ib }]); const v = r.resultado[0].v; return media(v.slice(v.length - 300)) }
  const Ib = secante(x => vpre(x) - Vt, 0, -10, 0.02)
  const r = correr(m, [{ ms: 3000, Iel: Ib }, { ms: 500, Iel: Ib - 10 }]); const v = r.resultado[0].v
  const R = (media(v.slice(v.length - 500)) - media(v.slice(15000 - 300, 15000))) / -10 * 1000   // MΩ
  return { Ib, R, Vt }
}
/** Barridos de Salman a los empujes dados; devuelve, por barrido, los disparos grandes detectados (umbral, en mV del modelo). Para al primero si soloPrimero. */
function barridos(m, base, empujes, soloPrimero) {
  const tr = [{ ms: 3000, etiqueta: 'asentar', Iel: base.Ib }]
  for (const D of empujes) { const dI = D / base.R * 1000; tr.push({ ms: 65.6, etiqueta: 'antes', Iel: base.Ib }, { ms: 500, etiqueta: 'escalon', empuje_mV: D, Iel: base.Ib + dI }, { ms: 434.4, etiqueta: 'despues', Iel: base.Ib }) }
  const T = []; let t = 0; for (const x of tr) { T.push({ ...x, desde: t, hasta: t + x.ms }); t += x.ms }
  const esc = T.filter(x => x.etiqueta === 'escalon'), vreg = [], out = []; let sig = 0; const ALTO = {}
  const alPaso = (tt, pob) => {
    if (Math.round(tt / 0.1) % 2 !== 0) return
    vreg.push(pob.neus[0].v())
    const e = esc[sig]; if (!e || tt + 1e-9 < e.hasta + 434.4) return
    const a = Math.round(e.desde * 5), b = Math.round(e.hasta * 5), seg = Float64Array.from(vreg.slice(a - 328, b + 2172))
    const g = MD.detectarSalman(seg).filter(q => q.i_umbral >= 328 + 50 && q.i_umbral < 328 + (b - a) && MD.clase(q.amp) === 'grandes')
    out.push({ empuje: e.empuje_mV, umbrales: g.map(q => q.umbral), amp: g.map(q => q.amp) }); sig++
    if (soloPrimero && g.length) throw ALTO
  }
  try { correr(m, tr, {}, alPaso) } catch (x) { if (x !== ALTO) throw x }
  return out
}
function J3S(m, LJP) {
  const base = salmanBase(m, LJP)
  if (!(Number.isFinite(base.R) && base.R >= 1 && base.R <= 1e5)) return { base, J3: null, empuje1: null, amp1: null }
  const bs = barridos(m, base, PR.empujesSalman(), true), u = bs.find(b => b.umbrales.length)
  return { base, J3: u ? u.umbrales[0] - LJP : null, empuje1: u ? u.empuje : null, amp1: u ? u.amp[0] : null }
}
function J4(m, LJP, base, empuje1) {
  const emp = Array.from({ length: 12 }, (_, k) => empuje1 + 2 * (k + 1)), bs = barridos(m, base, emp, false), pend = []
  for (const b of bs) if (b.umbrales.length >= 3 && pend.length < 8) pend.push(MD.regresion(b.umbrales.map((_, k) => k + 1), b.umbrales))
  pend.sort((a, b) => a - b); return pend.length ? pend[Math.floor(pend.length / 2)] : null
}
// ---- 3C (sin ruido): I_escalon → J2-meseta; J2-salto; y la cota J3-3C
function tresC(m, Ie) {
  const r = correr(m, [{ ms: 3000, etiqueta: 'pre', Iel: 0 }, { ms: 700, etiqueta: 'escalon', Iel: Ie }], { grabar_cada_ms: 1 }); return { r, q: MD.medirAjuste3C(r) }   // (sin recuento de disparos del escalón: revisor)
}
function J2(m) {
  const Mt = RA['J2-meseta'].real
  const Ie = secante(x => tresC(m, x).q['J2-meseta'] - Mt, 20, 40, 0.02)
  const q = tresC(m, Ie).q; return { Ie, salto: q['J2-salto'], meseta: q['J2-meseta'] }
}
function cotaJ33C(m, Ie0) {
  // J3-3C como COTA (revisor, plan-B v2 §2.3): «sin disparo tónico EN EQUILIBRIO con el soma a −17 mV o por debajo». Mesetas de 6 s con
  // corrientes que llevan el soma a −40 … −17 mV (pasivo + EIF); se mira SOLO el último 1,5 s (equilibrio): tónico = algún disparo ahí.
  // No se usan los disparos del principio de la meseta (serían R3/R4). Devuelve el voltaje del soma más bajo con disparo tónico (o null).
  const Vsoma = Ie => { const r = correr(m, [{ ms: 3000, Iel: 0 }, { ms: 6000, Iel: Ie }], { grabar_cada_ms: 1 }), v = r.resultado[0].v, ts = r.resultado[0].disparos
    const tonico = ts.some(t => t > 7500); const vm = MD.enmascarar(v, 1, ts).v; return { V: media(Array.from(vm.slice(7500, 9000))), tonico } }
  const RIN = (correr(m, [{ ms: 3000, Iel: 0 }, { ms: 1000, Iel: -5 }], { grabar_cada_ms: 1 }).resultado[0].v.slice(-200).reduce((a, x) => a + x, 0) / 200 - RA["J2-V0"].real) / -5   // mV/pA
  let primero = null
  for (let V = -40; V <= -17.001 + 1e-9; V += 1.5) { const q = Vsoma((V - RA['J2-V0'].real) / RIN); if (q.tonico) { primero = V; break } }
  return { V_soma_primer_tonico_mV: primero, cumple: primero === null, R_mV_por_pA: RIN }
}
function evaluar(over, opc = {}) {
  try { return evaluar0(over, opc) } catch (e) {   // sin reposo (dispara sola) o voltaje no finito: no es compatible
    return { over, error: String(e.message || e).slice(0, 200), z: { 'J3-S': null, 'J4': null, 'J2-salto': null, 'J3-3C(cota)': null }, Sz2: Infinity } }
}
function evaluar0(over, { conJ4 = true, conCota = true } = {}) {
  const EL = fijarEL(over); if (!Number.isFinite(EL)) throw new Error('sin reposo en J2-V0 (EL no finito)')
  const m = modelo({ ...over, EL_mV: EL })
  const s = [0, -13].map(L => { try { return { L, ...J3S(m, L) } } catch (e) { return { L, J3: null } } }).map(x => ({ ...x, z: zN('J3-S', x.J3) }))
  const el = s.filter(x => x.z !== null).sort((a, b) => Math.abs(a.z) - Math.abs(b.z))[0] || null
  const j4 = el && conJ4 ? J4(m, el.L, el.base, el.empuje1) : null
  const j2 = J2(m), cota = conCota ? cotaJ33C(m, j2.Ie) : null
  const zc = cota ? (cota.cumple ? 0 : (cota.V_soma_primer_tonico_mV - (-17)) / SIG_J33C) : null
  const z = { 'J3-S': el ? el.z : 2.5, 'J4': j4 === null ? null : zN('J4', j4), 'J2-salto': zN('J2-salto', j2.salto), 'J3-3C(cota)': zc }
  const S2 = Object.values(z).filter(v => v !== null).reduce((a, v) => a + v * v, 0)
  return { over, EL_mV: EL, LJP: el ? el.L : null, J3S: el ? el.J3 : null, amp_primer_disparo_soma_mV: el ? el.amp1 : null, R_salman_MOhm: el ? el.base.R : null,
    J4: j4, J2: j2, cota, z, Sz2: S2 }
}

if (require.main === module) {
  const v = arg.VARIANTE || 'B2d', fijo = { variante: v, dNa_mV: +(arg.DNA ?? 0), p_persist: +(arg.P ?? 0.1), dT_mV: +(arg.DT ?? 5.5), factor_tau: +(arg.FT ?? 1) }
  if (arg.OVER) Object.assign(fijo, JSON.parse(arg.OVER))
  for (const k of ['TAUM:tau_m_ms', 'GAMMA:gamma', 'TPICO:tpico_ms', 'CM:Cm_uF_cm2']) { const [a, b] = k.split(':'); if (arg[a]) fijo[b] = +arg[a] }
  const log = []
  // 1) VT en rejilla de 2 mV con δ = 0,1 (J3-S); 2) rejilla de 0,5 mV alrededor del mejor; 3) δ en rejilla (J4); 4) VT ±1 mV con ese δ; 5) completo
  const zj = (VT, d) => { const e = evaluar({ ...fijo, VT_mV: VT, delta: d }, { conJ4: false, conCota: false }); log.push({ VT, delta: d, zJ3S: e.z['J3-S'], LJP: e.LJP ?? null, error: e.error || null }); return e.z['J3-S'] }
  const mejorDe = (xs, f) => { let b = null; for (const x of xs) { const z = f(x); if (z !== null && (!b || Math.abs(z) < Math.abs(b.z))) b = { x, z } } return b }
  const d0 = arg.DELTA !== undefined ? +arg.DELTA : 0.1
  let b = mejorDe(Array.from({ length: 21 }, (_, k) => -70 + 2 * k), VT => zj(VT, d0))
  if (!b) { const f = path.join(__dirname, 'salida', `umbral_${[v, 'dNa' + fijo.dNa_mV].join('_')}.json`); fs.writeFileSync(f, JSON.stringify({ fijo, resultado: null, nota: 'ningún VT de −70 a −30 da J3-S medible', log }, null, 1)); console.log(f, 'SIN J3-S'); process.exit(0) }
  b = mejorDe([-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map(d => b.x + d), VT => zj(VT, d0))
  let VT = b.x
  const dJ4 = d => { const e = evaluar({ ...fijo, VT_mV: VT, delta: d }, { conCota: false }); log.push({ VT, delta: d, zJ4: e.z['J4'], zJ3S: e.z['J3-S'] }); return e.z['J4'] }
  const bd = arg.DELTA !== undefined ? { x: +arg.DELTA } : mejorDe([0, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5], dJ4); const delta = bd ? bd.x : 0.1
  const b2 = mejorDe([-1, -0.5, 0, 0.5, 1].map(d => VT + d), x => zj(x, delta)); VT = b2 ? b2.x : VT
  const fin = evaluar({ ...fijo, VT_mV: VT, delta })
  const perfil = { VT: [-3, -1.5, 0, 1.5, 3].map(d => { const e = evaluar({ ...fijo, VT_mV: VT + d, delta }, { conCota: false }); return [VT + d, e.z['J3-S'], e.z['J4']] }) }
  const out = { guion: 'informes/3b/familia-B-cuentas/f2/umbral.js', sha_guion: crypto.createHash('sha256').update(fs.readFileSync(__filename)).digest('hex').slice(0, 16),
    sha_modelo: C.cargarModelo('modelos/full-B').info.sha_modelo, maquina: os.hostname(), node: process.version, fecha: new Date().toISOString(), corridas_x_semilla_cola: 0,
    fijo, resultado: fin, perfil, log }
  const f = path.join(__dirname, 'salida', `umbral_${arg.SALIDA || [v, 'dNa' + fijo.dNa_mV, 'p' + fijo.p_persist, 'dT' + fijo.dT_mV, 'ft' + fijo.factor_tau].join('_')}.json`)
  fs.writeFileSync(f, JSON.stringify(out, null, 1)); console.log(f, JSON.stringify({ VT, delta, EL: fin.EL_mV, LJP: fin.LJP, J3S: fin.J3S, J4: fin.J4, amp: fin.amp_primer_disparo_soma_mV, z: fin.z, Sz2: fin.Sz2, cota: fin.cota }))
}
module.exports = { evaluar, modelo, fijarEL }
