// banco/f3red/ex_candidato.js — EXAMEN SELLADO (X2 y R1) de un candidato final (banco, 26/11/2026; regla banco/examen/reglas/20261126-195433-banco-X4-examen-candidatos.md
//   y §5.5 final 20261122-130341). NO lleva cifras del examen: los parámetros de protocolo llegan por variables y la comparación la hace banco/examen/ex_eval.py.
// Uso: F1 → turno.sh banco/f3red/ex_candidato.js CAND=f1 PASO= [PARTE=rejilla | PARTE=medir ESCALA= SIG= TAUI= EN= D6=] DURX2= MIT0= MIT1= VENTR1= PLMS= PLMV=
//      M3 → turno.sh motor3/banco3.js SCRIPT=banco/f3red/ex_candidato.js CAND=m3 EXTRA=m3_distal_200 (mismas variables)
// Célula: la del final a ese escalón, SIN sello, arrancando de su reposo estable libre (como D17). Ruido de conductancia: I = η·(E_n − V)/(E_n − V_ref), V_ref −23,55
//   (adenda 5c), η OU con σ y τ de la calibración del final de ese candidato a ese escalón y lectura de D6.
'use strict'
const fs = require('fs'), path = require('path'), env = process.env
const CAND = env.CAND, PASO = +env.PASO, PARTE = env.PARTE || 'medir', DURX2 = +env.DURX2, MIT0 = +env.MIT0, MIT1 = +env.MIT1, ASENT = 3000, VREF = -23.55
if (!(DURX2 > 0 && MIT1 > MIT0)) throw new Error('faltan DURX2/MIT0/MIT1')
function azar(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
// ---- fábrica de episodios: devuelve un objeto { setI(pA), run1(), v(), spikes[] } recién creado en el reposo ----
let fabrica, info = {}
if (CAND === 'm3') { const L = require(path.join(__dirname, '..', 'f2', 'f2lib.js')), c3 = L.celula3C({ h: 'ODowd', ka: 3.5, P: 0, tau: 3580, s: 'Wang' }, { gNa: 60, gKdr: 30, A: 3 }, PASO, (env.EXTRA || '').split(',').filter(Boolean), 'protocolo')
  if (c3.imposible) throw new Error('M3 pasivo imposible: ' + c3.imposible)
  const RL = L.reposoLibre(c3.P); info = { Rsello: c3.Rsello, union: c3.union_nS, reposo: RL.elegida ? RL.elegida.v : null, shas: L.SHAS() }
  fabrica = () => { const S = L.F2.crearSola(c3.P, { dt: 0.05, dtSub: 0.025 }); if (RL.elegida) { S.neurona.ponerEquilibrio(Float64Array.from(RL.elegida.V)); S.neurona.dep.set(S.neurona.depEq(Float64Array.from(RL.elegida.V))) }
    const sp = []; S.onSpike((i, c) => sp.push(c)); return { setI: I => S.setCurrent(0, I), run1: () => S.run(1), v: () => S.v(0), t: () => S.t, sp } } }
else if (CAND === 'f1') { const B = require(path.join(__dirname, '..', 'banco_full.js')), cfg = B.leerConfig({ CONFIG: path.join(__dirname, '..', 'config_corregido.json'), CVAR: 'absoluta', FVI: '-41.4', FKI: '4.8', UMBRAL: '-43', ANS: '2', PASO: String(PASO) })
  info = { Rpasiva: B.crear(cfg, true).b.rTotal(0).R, sha: B.sha(cfg.motor) }
  fabrica = () => { const { b } = B.crear(cfg, false), sp = []; b.onSpike((n, c) => sp.push(c)); return { setI: I => b.setCurrent(0, I), run1: () => b.run(1), v: () => b.v(0), t: () => b.t, sp } } }
else throw new Error('CAND f1 | m3')
function episodio(I, dur, sig, taui, EN, semilla) { const c = fabrica(), u = azar(semilla), gau = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u())
  const a = Math.exp(-1 / taui), bb = Math.sqrt(1 - a * a); let eta = sig * gau(); const v = []
  const ms = Iext => { eta = a * eta + sig * bb * gau(); const vn = c.v(), ruido = sig > 0 ? (Number.isFinite(EN) ? eta * (EN - vn) / (EN - VREF) : eta) : 0; c.setI(Iext + ruido); c.run1(); v.push(c.v()) }
  for (let q = 0; q < ASENT; q++) ms(0); const t0 = c.t(); for (let q = 0; q < dur; q++) ms(I)
  return { v, sp: c.sp.filter(x => x > t0).map(x => x - t0), antes: c.sp.filter(x => x <= t0).length } }
const media = a => a.reduce((x, y) => x + y, 0) / a.length
const dVmitad = e => media(e.v.slice(ASENT + MIT0, ASENT + MIT1)) - media(e.v.slice(ASENT - 50, ASENT))
const sal = { fecha: new Date().toISOString(), cand: CAND, PASO, parte: PARTE, info }
if (PARTE === 'rejilla') { sal.rejilla = []; for (let I = -40; I <= 40 + 1e-9; I += 2) { const e = episodio(I, DURX2, 0, 40, NaN, 1); sal.rejilla.push({ I, dV: dVmitad(e), disparos: e.sp.length }) } }
else { const ESC = +env.ESCALA, VR = +env.VENTR1, PMS = +env.PLMS, PMV = +env.PLMV, SIG = +env.SIG, TAUI = +env.TAUI, EN = env.EN ? +env.EN : NaN, NS = +(env.SEMILLAS || 30)
  if (!(ESC > 0 && VR > 0 && PMS > 0 && PMV > 0 && SIG > 0 && TAUI > 0)) throw new Error('faltan ESCALA/VENTR1/PLMS/PLMV/SIG/TAUI')
  Object.assign(sal, { ESC, SIG, TAUI, EN, D6: env.D6 }); sal.semillas = []
  const pluma = (v, a, bm) => { const k = Math.round(a), o = []; for (let i = k; i < v.length - k; i++) { let S = -Infinity, In = Infinity; for (let t = -k; t <= k; t++) { const e = bm * Math.sqrt(Math.max(0, 1 - (t / a) ** 2)); S = Math.max(S, v[i + t] + e); In = Math.min(In, v[i + t] - e) } o.push((S + In) / 2) } return o }
  const acf = (x, L) => { const m = media(x), xx = x.map(y => y - m), va = media(xx.map(y => y * y)); let s = 0; for (let i = 0; i + L < xx.length; i++) s += xx[i] * xx[i + L]; return s / (xx.length - L) / va }
  const sd = x => { const m = media(x); return Math.sqrt(media(x.map(y => (y - m) ** 2))) }
  for (let s = 1; s <= NS; s++) { const cuenta = []; for (let k = 0; k < 10; k++) cuenta.push(episodio(ESC * (-100 + 50 * k), DURX2, SIG, TAUI, EN, s * 7919 + 101 * (k + 1)).sp.length)
    const disp = cuenta.map((c, k) => (c > 0 ? k : -1)).filter(k => k >= 0)
    const extra = 31, e = episodio(0, VR + 2 * extra, SIG, TAUI, EN, s * 7919 + 17), vv = e.v.slice(ASENT), k0 = Math.round(PMS), mid = pluma(vv, PMS, PMV).slice(extra - k0, extra - k0 + VR)
    sal.semillas.push({ semilla: s, x2_cuenta: cuenta, x2_primer: disp.length ? disp[0] : 10, x2_porBarrido: disp.length ? media(disp.map(k => cuenta[k])) : null, r1_sd: sd(mid), r1_acf19: acf(mid, 19), r1_acf38: acf(mid, 38), r1_dispReposo: e.sp.length + e.antes }) } }
const et = `EXC_${CAND}_p${PASO}${PARTE === 'rejilla' ? '_rejilla' : '_d' + env.D6}`
fs.writeFileSync(path.join(__dirname, '..', 'resultados', et + '.json'), JSON.stringify(sal, null, 1)); console.log(et, PARTE === 'rejilla' ? sal.rejilla.length + ' puntos' : sal.semillas.length + ' semillas')
