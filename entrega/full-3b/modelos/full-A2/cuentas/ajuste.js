// modelos/full-A/cuentas/ajuste.js — cuentas LIGERAS de la familia A (servercasa, nice; fuera de la cola, como permiten COMUN y MISION §5.2
// para ajustar modelos reducidos). Solo protocolos y datos de AJUSTE:
//   · 3C: 12 s de partida y SOLO 0,7 s de escalón (como banco/m3b/examen/calibrar_registro.js); Ibias → J2-V0, I_escalon → J2-meseta;
//     se miden J2-salto y J3-3C con medidas.medirAjuste3C. Nunca el escalón de 5,98 s.
//   · Salman (umbral): Ibias → −49,5 + LJP; R con empujes −5/−10/−20 mV; escalones de 0,5 s crecientes en 0,5 mV de empuje, PARANDO en el
//     primer disparo grande (regla del examen: medidas.detectarSalman y clase). Da J1-tau (de los negativos) y J3-S. No se cuenta ningún disparo.
// Uso: nice -n 10 node modelos/full-A/cuentas/ajuste.js <orden> [json de cambios en los valores]
//   órdenes: 3c | salman | kdr | todo
'use strict'
const path = require('path'), fs = require('fs'), os = require('os'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..', '..')
const M = require(path.join(__dirname, '..', 'modelo.js'))
const MD = require(path.join(EQ, 'banco', 'm3b', 'examen', 'medidas.js'))
const RA = JSON.parse(fs.readFileSync(path.join(EQ, 'banco', 'm3b', 'examen', 'reales_ajuste.json'))).rasgos
const DT = 0.1

function celula(cambios) {
  const P = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'parametros.json')))
  const fusion = (a, b) => { for (const k in b) { if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k])) fusion(a[k], b[k]); else a[k] = b[k] } }
  fusion(P.valores, cambios || {})
  return { c: M.crearPoblacion([0], P, { dt: DT, dtSub: null, tausExc: [2, 2, 2], tauInhI: 5 }).neus[0], P }
}
/** corre tramos [{ms, Iel, gSello, ESello}] y devuelve V del soma cada 0,2 ms y los límites de los tramos */
function correr(c, tramos) {
  c.reposo(); const v = []; const T = []; let t = 0
  for (const tr of tramos) { const n = Math.round(tr.ms / DT); T.push({ ...tr, desde: t, hasta: t + tr.ms })
    for (let i = 0; i < n; i++) { c.paso({ Iel: tr.Iel || 0, gSello: tr.gSello || 0, ESello: tr.ESello || 0 }); if (i % 2 === 1) v.push(c.v()) }
    t += tr.ms }
  return { v, T, disparos: c.tDisparos.slice() }
}
const media = a => a.reduce((s, x) => s + x, 0) / a.length
const z = (cod, x) => (x - RA[cod].real) / Math.hypot(RA[cod].sigma_lectura, RA[cod].sigma_entre)
function vEstable(c, Iel, gS, ms = 3000) { const r = correr(c, [{ ms, Iel, gSello: gS }]); return media(r.v.slice(-2500)) }
function buscar(f, objetivo, a, b, tol = 0.05) {   // f creciente en I; bisección
  let fa = f(a) - objetivo, fb = f(b) - objetivo
  for (let k = 0; k < 40 && fa * fb > 0; k++) { a -= (b - a); b += (b - a); fa = f(a) - objetivo; fb = f(b) - objetivo }
  for (let k = 0; k < 40; k++) { const m = (a + b) / 2, fm = f(m) - objetivo; if (Math.abs(fm) < tol) return m; if (fa * fm <= 0) { b = m; fb = fm } else { a = m; fa = fm } }
  return (a + b) / 2
}

function tresC(c, gS) {
  const Ib = buscar(I => vEstable(c, I, gS, 4000), RA['J2-V0'].real, -50, 50)
  // meseta: mediana 0,2–0,7 s del escalón; I_escalon por bisección
  const run = Ie => correr(c, [{ ms: 12000, Iel: Ib, gSello: gS }, { ms: 700, Iel: Ib + Ie, gSello: gS }, { ms: 300, Iel: Ib, gSello: gS }])
  const meseta = Ie => { const r = run(Ie); const a = Math.round(12200 / 0.2), b = Math.round(12700 / 0.2); const s = r.v.slice(a, b).sort((x, y) => x - y); return s[s.length >> 1] }
  const Ie = buscar(meseta, RA['J2-meseta'].real, 0, 400)
  const r = run(Ie)
  const res = { resultado: [{ v: r.v, disparos: r.disparos }], grabar_cada_ms: 0.2, protocolo_def: { tramos: r.T.map((x, i) => ({ ms: x.ms, Iel: x.Iel, etiqueta: ['pre', 'escalon', 'post'][i] })) } }
  const m = MD.medirAjuste3C(res)
  return { gSello_nS: gS, Ibias_pA: +Ib.toFixed(2), I_escalon_pA: +Ie.toFixed(1), ...Object.fromEntries(Object.entries(m).map(([k, x]) => [k, +x.toFixed(2)])),
    z: { 'J2-V0': +z('J2-V0', m['J2-V0']).toFixed(2), 'J2-salto': +z('J2-salto', m['J2-salto']).toFixed(2), 'J2-meseta': +z('J2-meseta', m['J2-meseta']).toFixed(2), 'J3-3C': +z('J3-3C', m['J3-3C']).toFixed(2) } }
}

function salman(c, LJP, Re = 0) {
  const Vobj = -49.5 + LJP
  const Ib = buscar(I => vEstable(c, I, 0, 3000) + I * Re / 1000, Vobj, -200, 100)
  // R con los negativos (400–500 ms)
  const dv = []; let Rs = null
  for (const D of [-20, -10, -5]) { /* empuje pasivo en mV: ΔI = D/R; R aún no se conoce → primera pasada con R provisional */ }
  const rN = correr(c, [{ ms: 3000, Iel: Ib }, { ms: 500, Iel: Ib - 10 }])
  const R0 = (media(rN.v.slice(-500)) - media(rN.v.slice(14000, 15000))) / -10 * 1000   // MΩ
  Rs = R0
  // J1-tau: negativos con la regla del examen
  const tr = [{ ms: 3000, etiqueta: 'asentar', Iel: Ib }]
  const barr = D => { const dI = D / Rs * 1000; tr.push({ ms: 65.6, etiqueta: 'antes', Iel: Ib }, { ms: 500, etiqueta: 'escalon', empuje_mV: D, dI_pA: dI, Iel: Ib + dI }, { ms: 434.4, etiqueta: 'despues', Iel: Ib }) }
  for (const D of [-20, -10, -5]) barr(D)
  const r = correr(c, tr)
  const res = { resultado: [{ v: r.v, disparos: r.disparos }], grabar_cada_ms: 0.2, protocolo_def: { tramos: tr, LJP_mV: LJP, Re_MOhm: Re } }
  const tau = MD.medirAjusteSalman(res)['J1-tau']
  // J3-S: escalones crecientes, parar en el primer disparo grande
  let J3 = null, Dumbral = null
  for (let D = 0.5; D <= 80; D += 0.5) {
    const t2 = [{ ms: 3000, etiqueta: 'asentar', Iel: Ib }]; const dI = D / Rs * 1000
    t2.push({ ms: 65.6, etiqueta: 'antes', Iel: Ib }, { ms: 500, etiqueta: 'escalon', empuje_mV: D, dI_pA: dI, Iel: Ib + dI }, { ms: 434.4, etiqueta: 'despues', Iel: Ib })
    const r2 = correr(c, t2)
    const res2 = { resultado: [{ v: r2.v, disparos: r2.disparos }], grabar_cada_ms: 0.2, protocolo_def: { tramos: t2, LJP_mV: LJP, Re_MOhm: Re } }
    const m = MD.medirAjusteSalman(res2)
    if (m['J3-S'] !== null) { J3 = m['J3-S']; Dumbral = D; break }
  }
  return { LJP_mV: LJP, Re_MOhm: Re, Ibias_pA: +Ib.toFixed(2), R_MOhm: +Rs.toFixed(1), 'J1-tau': tau && +tau.toFixed(2), 'J3-S': J3 && +J3.toFixed(2), empuje_umbral_mV: Dumbral,
    z: { 'J1-tau': tau && +((Math.log(tau) - Math.log(RA['J1-tau'].real)) / Math.hypot(RA['J1-tau'].sigma_lectura_log, RA['J1-tau'].sigma_entre_log)).toFixed(2),
         'J3-S': J3 === null ? null : +z('J3-S', J3).toFixed(2) } }
}

/** J4 (ajuste): barridos de 0,5 s con empujes genéricos por encima del umbral (umbral + 2…20 mV), medidas.medirAjusteSalman → J4.
 *  No se escribe ningún recuento de disparos (solo J4, como banco/m3b/ajuste/salman_umbral.js). */
function j4(c, LJP = -13, Re = 0) {
  const b = salman(c, LJP, Re); if (b.empuje_umbral_mV === null) return { ...b, J4: null }
  const Ib = b.Ibias_pA, Rs = b.R_MOhm, tr = [{ ms: 3000, etiqueta: 'asentar', Iel: Ib }]
  for (let D = b.empuje_umbral_mV + 2; D <= b.empuje_umbral_mV + 20; D += 2) { const dI = D / Rs * 1000
    tr.push({ ms: 65.6, etiqueta: 'antes', Iel: Ib }, { ms: 500, etiqueta: 'escalon', empuje_mV: D, dI_pA: dI, Iel: Ib + dI }, { ms: 434.4, etiqueta: 'despues', Iel: Ib }) }
  const r = correr(c, tr)
  const m = MD.medirAjusteSalman({ resultado: [{ v: r.v, disparos: r.disparos }], grabar_cada_ms: 0.2, protocolo_def: { tramos: tr, LJP_mV: LJP, Re_MOhm: Re } })
  return { ...b, J4: m.J4 === null ? null : +m.J4.toFixed(3), zJ4: m.J4 === null ? null : +z('J4', m.J4).toFixed(2) }
}

function kdr(c) {   // pulso breve de 2 ms en el soma desde el reposo: ¿vuelve por debajo de −40 mV en 5 ms tras el pico?
  const r = correr(c, [{ ms: 200, Iel: 0 }, { ms: 2, Iel: 3000 }, { ms: 50, Iel: 0 }])
  const v = r.v.slice(1000); let ip = 0; for (let i = 0; i < v.length; i++) if (v[i] > v[ip]) ip = i
  const t40 = v.slice(ip).findIndex(x => x < -40)
  return { pico_mV: +v[ip].toFixed(1), ms_a_menos40: t40 < 0 ? null : +(t40 * 0.2).toFixed(1) }
}

/** E_fuga con J2-V0 (supuesto: la 3C sin sostén, gSello = 0, la mínima del guion del banco): la que deja el estado estacionario del soma en −45,3 mV. */
function efuga(cambios) {
  const f = E => { const { c } = celula({ ...cambios, E_fuga_mV: E }); return c.estacionario()[0] }
  let a = -90, b = 0
  for (let k = 0; k < 50; k++) { const m = (a + b) / 2; if (f(m) < RA['J2-V0'].real) a = m; else b = m }
  return +((a + b) / 2).toFixed(3)
}

if (require.main === module) {
  const orden = process.argv[2] || 'todo', cambios = process.argv[3] ? JSON.parse(process.argv[3]) : {}
  if (cambios.E_fuga_mV === 'J2') cambios.E_fuga_mV = efuga({ ...cambios, E_fuga_mV: -50 })
  const { c, P } = celula(cambios); const out = { orden, cambios, maquina: os.hostname(), node: process.version,
    sha_modelo: crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname, '..', 'modelo.js'))).digest('hex').slice(0, 16),
    sha_guion: crypto.createHash('sha256').update(fs.readFileSync(__filename)).digest('hex').slice(0, 16), reposo_mV: +c.v().toFixed(2) }
  if (orden === 'kdr' || orden === 'todo') out.kdr = kdr(c)
  if (orden === '3c' || orden === 'todo') out['3c'] = [0, 1, 2].map(g => tresC(c, g))
  if (orden === 'salman' || orden === 'todo') out.salman = [0, -13].map(L => salman(c, L))
  if (orden === 'j4') out.j4 = j4(c, -13)
  console.log(JSON.stringify(out))
}
module.exports = { celula, correr, tresC, salman, kdr, efuga, j4 }
