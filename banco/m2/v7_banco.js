// banco/m2/v7_banco.js — BANCO AISLADO de la V7 (técnico, 26/11/2026; PLAN-2 P2-25). Una célula de
// entrega/full-v2/candidatos/<v7|v7-control>/ (v7.js + parametros.json), dos protocolos:
//   PROTO=3c     la 3C (Barth-Maron Fig. 3C): reposo libre a E_L (sin sello: P2-26 retira la fuga del sello), ruido OU de
//                corriente con la sd de D6 (1,71 mV en V, parametros.json), escalón de PASO pA durante DUR s (3|6) y 2 s
//                después. Mide con medirK de banco/m2/v1_cadena.js (las ventanas del banco × K = DUR/6) → archivo
//                f2c_v7_<cand>_p<PASO>_dur<DUR>_<CORRIDA>.json que lee banco/f3/puntuacion_directa.js (--dur 3|6).
//   PROTO=salman el protocolo de Salman 2026 (P2-10): barridos de 1 s, mantenimiento HOLD pA (−60 oficial; 0), escalón de
//                65,6 a 565,6 ms, ΔI −100…+350 de 50 en 50 → salman_v7_<cand>_h<HOLD>_<CORRIDA>.json con el formato de
//                banco/f3/puntuacion_salman.py.
// Uso: banco/turno.sh banco/m2/v7_banco.js CANDIDATO=entrega/full-v2/candidatos/v7 PROTO=3c PASO=50 DUR=6 [SEMILLAS=3]
//      banco/turno.sh banco/m2/v7_banco.js CANDIDATO=entrega/full-v2/candidatos/v7 PROTO=salman HOLD=-60 [SEMILLAS=3]
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..'), env = process.env
const CAND = path.resolve(EQ, env.CANDIDATO || 'entrega/full-v2/candidatos/v7')
const V7 = require(path.join(EQ, 'entrega', 'full-v2', 'candidatos', 'v7', 'v7.js'))
const PAR = JSON.parse(fs.readFileSync(path.join(CAND, 'parametros.json'), 'utf8')), P = V7.leerParametros(PAR.valores)
const NOMBRE = path.basename(CAND), PROTO = env.PROTO || '3c', NS = +(env.SEMILLAS || 3), S0 = +(env.SEMILLA0 || 1)
const DT = 0.025   // ms, paso de la célula (= dtSub de full2)
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const CORRIDA = env.CORRIDA || new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '')

/** Generador de números al azar con semilla (mulberry32, como banco_full.js) y normal de Box-Muller. */
function azar(s) {
  let a = s >>> 0
  const u = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  return () => Math.sqrt(-2 * Math.log(u() + 1e-300)) * Math.cos(2 * Math.PI * u())
}

/** Ruido OU de corriente (pA) que da en la membrana la sd pedida: sd_V = σ_I · R · √(τ_I / (τ_I + τ_m)). */
function ruidoOU(semilla) {
  const sdV = P.ruido_sd_mV || 0, tI = P.ruido_tau_ms || 20
  const sigI = sdV > 0 ? sdV / (P.R_MOhm / 1000) / Math.sqrt(tI / (tI + P.tau_ms)) : 0   // R en GΩ: mV = pA · GΩ
  const g = azar(semilla), e = Math.exp(-1 / tI), k = sigI * Math.sqrt(1 - e * e); let x = 0
  return { sigI, paso1ms: () => (x = x * e + k * g()) }   // un valor cada ms (constante dentro del ms)
}

/** 3C: una semilla. Devuelve la traza en el formato de corre3C (v cada ms de −1,8 s al final) y las medidas. */
function semilla3C(s, PASO, DUR) {
  const S = V7.crearSola(P, { dt: DT, dtSub: DT }), r = ruidoOU(s), ts = []; S.onSpike((i, t) => ts.push(t))
  const PRE = 8000, dur = DUR * 1000, post = 2000, v = [], tv = []
  for (let q = 0; q < PRE + dur + post; q++) {
    S.setCurrent(0, r.paso1ms() + (q >= PRE && q < PRE + dur ? PASO : 0)); S.run(1)
    if (q >= PRE - 1800) { v.push(S.v()); tv.push(q + 1 - PRE) }
  }
  const sp = ts.map(t => (t - PRE) / 1000).filter(t => t >= -1.8)
  return { o: { v, tv, sp, off: dur / 1000 }, nAntes: ts.filter(t => t < PRE).length }
}

/** Reposo propio sin corriente (D17): 2 s tras 0,5 s, con el mismo ruido. */
function reposoPropio(s) {
  const S = V7.crearSola(P, { dt: DT, dtSub: DT }), r = ruidoOU(10000 + s); let n = 0, sv = 0, nv = 0; S.onSpike(() => n++)
  for (let q = 0; q < 2500; q++) { S.setCurrent(0, r.paso1ms()); S.run(1); if (q >= 500) { sv += S.v(); nv++ } }
  return { n: n, v: sv / nv }
}

function protocolo3C() {
  const PASO = +(env.PASO || 50), DUR = +(env.DUR || 6), K = DUR / 6
  if (![3, 6].includes(DUR)) throw new Error('v7_banco: DUR=3|6')
  const sv = env.SCRIPT; delete env.SCRIPT   // v1_cadena.js solo exporta medirK si no se le pide correr
  let medirK; try { medirK = require('./v1_cadena.js').medirK } finally { if (sv !== undefined) env.SCRIPT = sv }
  const L = require(path.join(EQ, 'banco', 'f2', 'f2lib.js')), LL = L.B.LECT.vector
  const out = { fecha: new Date().toISOString(), corrida: CORRIDA, script: 'banco/m2/v7_banco.js', sha_script: sha(__filename),
    modelo: 'V7 ' + NOMBRE, sha_v7: sha(path.join(EQ, 'entrega/full-v2/candidatos/v7/v7.js')), parametros: PAR.valores, PASO, duracion_escalon_s: DUR,
    K, sigI_pA: ruidoOU(1).sigI, nota: 'reposo libre a E_L, sin sello (P2-26); ruido OU de corriente con la sd de D6', semillas: [] }
  for (let s = S0; s < S0 + NS; s++) {
    const { o } = semilla3C(s, PASO, DUR), cols = LL.leer(o), m = medirK(cols, o.sp, o.off, K)
    const mid = cols.lo.map((x, k) => (x + cols.hi[k]) / 2)
    const col = t => { let b = 0; for (let k = 1; k < cols.T.length; k++) if (Math.abs(cols.T[k] - t) < Math.abs(cols.T[b] - t)) b = k; return mid[b] }
    m.D4_v30 = col(0.030 * K); m.D4_v50f3 = col(0.050 * K); m.D4_v100 = col(0.100 * K)
    const alt = []   // altura del disparo como en cadena.js: máx. de −3…+6 ms menos mín. de −20…−3 ms
    for (const t of o.sp.filter(x => x >= 0 && x < o.off)) { const k = Math.round(t * 1000) + 1800; let pk = -1e9, b = 1e9
      for (let j = k - 3; j <= k + 6; j++) if (o.v[j] !== undefined) pk = Math.max(pk, o.v[j])
      for (let j = k - 20; j < k - 3; j++) if (o.v[j] !== undefined) b = Math.min(b, o.v[j]); alt.push(pk - b) }
    const z = reposoPropio(s), { tiempos, ...mm } = m
    out.semillas.push({ semilla: s, ...mm, tiempos, D14_altura_soma: alt.length ? alt.reduce((a, b) => a + b, 0) / alt.length : NaN,
      D17_disp: z.n, D17_v: z.v, traza_1ms: s === S0 ? o.v.map(x => +x.toFixed(2)) : undefined })
  }
  const nom = `f2c_v7_${NOMBRE}_p${PASO}_dur${DUR}_${CORRIDA}.json`
  fs.writeFileSync(path.join(EQ, 'banco', 'resultados', nom), JSON.stringify(out))
  console.log('MANIFIESTO ' + JSON.stringify({ semillas: out.semillas.map(x => x.semilla), corriente_pA: PASO, duracion_escalon_s: DUR, candidato: NOMBRE }))
  console.log('ESCRITO ' + nom + ' · D10 ' + out.semillas.map(x => x.D10_total).join('/') + ' · primer ' +
    out.semillas.map(x => (x.D7_primer ?? NaN).toFixed(3)).join('/') + ' · reposo ' + out.semillas.map(x => x.D17_v.toFixed(1)).join('/') +
    ' · altura ' + out.semillas.map(x => (x.D14_altura_soma || NaN).toFixed(1)).join('/'))
}

function protocoloSalman() {
  const HOLD = +(env.HOLD ?? -60), T0 = 65.6, T1 = 565.6, n = Math.round(1000 / DT), barridos = []
  for (let s = S0; s < S0 + NS; s++) for (let dI = -100; dI <= 350; dI += 50) {
    const S = V7.crearSola(P, { dt: DT, dtSub: DT }), r = ruidoOU(20000 + 100 * s + (dI + 100) / 50)
    for (let q = 0; q < 1000; q++) { S.setCurrent(0, HOLD + r.paso1ms()); S.run(1) }   // 1 s para asentarse con el mantenimiento
    const v = []; let ruido = r.paso1ms()
    for (let q = 0; q < n; q++) { const t = q * DT; if (q % Math.round(1 / DT) === 0) ruido = r.paso1ms()
      S.setCurrent(0, HOLD + ruido + (t >= T0 && t < T1 ? dI : 0)); S.run(DT); v.push(+S.v().toFixed(3)) }
    barridos.push({ semilla: s, dI_pA: dI, I_mantenimiento_pA: HOLD, t_ini_ms: T0, t_fin_ms: T1, v })
  }
  const out = { modelo: 'V7 ' + NOMBRE, dt_ms: DT, pasivo_calibrado_con_salman: true, corrida: CORRIDA, script: 'banco/m2/v7_banco.js',
    sha_script: sha(__filename), parametros: PAR.valores, barridos }
  const nom = `salman_v7_${NOMBRE}_h${HOLD}_${CORRIDA}.json`
  fs.writeFileSync(path.join(EQ, 'banco', 'resultados', nom), JSON.stringify(out))
  console.log('MANIFIESTO ' + JSON.stringify({ semillas: [...Array(NS).keys()].map(k => S0 + k), corriente_mantenimiento_pA: HOLD, candidato: NOMBRE }))
  console.log('ESCRITO ' + nom + ' · barridos ' + barridos.length)
}

if (PROTO === '3c') protocolo3C(); else if (PROTO === 'salman') protocoloSalman(); else throw new Error('PROTO=3c|salman')
