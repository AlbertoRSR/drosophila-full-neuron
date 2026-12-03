// banco/m2/v6_banco.js — BANCO AISLADO de la V6 (técnico, 26/11/2026; informes/biologia-v6.md §5.7; PLAN-2 P2-27, P2-29).
// Célula: candidatos/<nombre>/parametros.json → nucleo_v6/v6.js (motor 3, pasivo v6: R y reposo objetivo; sin sello).
//   PROTO=3c     la 3C: reposo libre, ruido sináptico de CONDUCTANCIA en las ramas (ACh E 0 / GABA E −74, pesos de FlyWire; τ y θ de
//                parametros.json) escalado para que la sd de la meseta con I_ΔV sea la de D6 (1,71 mV); escalón de PASO pA (40|50|60) o
//                PASO=dV (I_ΔV: la corriente que da ΔV = 21,7 mV de la 3C, sin ruido, con las ventanas del banco × K) durante DUR s (3|6).
//                Mide con medirK (banco/m2/v1_cadena.js) → f2c_v6_<cand>_p<PASO>_dur<DUR>_<CORRIDA>.json (puntuacion_directa.js --dur 3|6).
//   PROTO=salman protocolo de Salman (P2-10): HOLD −60 | 0 pA, escalón 65,6–565,6 ms, ΔI −100…+350 → salman_v6_<cand>_h<HOLD>_<CORRIDA>.json
//                (puntuacion_salman.py, que filtra a 1 kHz). Sin ruido por defecto (SIG_NS=<nS> lo pone).
//                COND_REPOSO_SOMA_NS=<nS> (misión 3, 1.2; S11): conductancia de reposo EXTRA en el soma, hacia E_fuga (≈ reposo), tras
//                despejar el pasivo. Es «conductancia de reposo ⚪, no pipeta» (la «derivación» DERIV_NS de P2-38, con su nombre honrado).
//   PROTO=bfiel  B-fiel (misión 3, 1.1; informes/m3-plan-fase1.md): el soma se lleva a −45,3 mV con MANERA=sello (conductancia en el soma con
//                inversión a 0 mV) o MANERA=corriente (corriente constante), subiendo en RAMPA_S s (5) y esperando ESPERA_S s (20); después
//                escalón de I_PA pA (50|100|125) durante DUR s (3|6). Tamaño del sello y de la corriente: los del ingeniero (0.7 §3) según la
//                s∞ del candidato (SELLO_NS / MANT_PA los cambian). Guarda los disparos de rampa y espera, soma y zona, alturas finas
//                y gruesas, DE del ruido, R efectiva y R8 → f2c_bfiel_<cand>_<manera>_i<I>_dur<DUR>_<TIPO>_<CORRIDA>.json.
// TIPO=elegir|comprobar|montaje (misión 3): va en el nombre (_elegir_, …). Obligatorio en bfiel; en 3c y salman, si se da.
// Uso: banco/turno.sh banco/m2/v6_banco.js CANDIDATO=candidatos/v6_wang PROTO=3c PASO=dV|40|50|60 DUR=3|6 [SEMILLAS=3]
//      banco/turno.sh banco/m2/v6_banco.js CANDIDATO=candidatos/v6_wang PROTO=salman HOLD=-60|0 [SIG_NS=0.8 SEMILLAS=3] [COND_REPOSO_SOMA_NS=16.76]
//      banco/turno.sh banco/m2/v6_banco.js CANDIDATO=candidatos/v6t_R200_na60_k150 PROTO=bfiel MANERA=sello|corriente I_PA=100 DUR=3 TIPO=elegir
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..'), env = process.env
const H = require(path.join(EQ, 'banco', 'huella.js'))   // misión 3 (0.2): huella de código, datos y entorno
if (!env.CANDIDATO) throw new Error('v6_banco: falta CANDIDATO=candidatos/<nombre> (misión 3, 0.3: ya no hay candidato por defecto)')
const CAND = path.resolve(EQ, env.CANDIDATO)
const V6 = require(path.join(EQ, 'nucleo_v6', 'v6.js')), F3 = V6.F3   // código común (misión 3, 0.3)
const PAR = JSON.parse(fs.readFileSync(path.join(CAND, 'parametros.json'), 'utf8')), v = PAR.valores
const NOMBRE = path.basename(CAND), PROTO = env.PROTO || '3c', NS = +(env.SEMILLAS || 3), S0 = +(env.SEMILLA0 || 1)
const DT = 0.05, DTSUB = v.dtSub_ms || 0.025, DV_3C = 21.7   // ΔV de la 3C (🟡 figuras/bm3C.md; P2-27)
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const CORRIDA = env.CORRIDA || new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '')
const TIPO = env.TIPO || null, TIPOS = ['elegir', 'comprobar', 'montaje']   // misión 3: semillas de búsqueda / de comprobar / pruebas de montaje
if (TIPO !== null && !TIPOS.includes(TIPO)) throw new Error('v6_banco: TIPO=' + TIPOS.join('|'))
const etqTipo = TIPO ? '_' + TIPO : ''

/** Normal con semilla (mulberry32 + Box-Muller). */
function azar(s) {
  let a = s >>> 0
  const u = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  return () => Math.sqrt(-2 * Math.log(u() + 1e-300)) * Math.cos(2 * Math.PI * u())
}
/** Dos OU de media cero (g_e, g_i en nS) con σ total sig y dirección θ (como motor3/ruido3.js). */
function ruido(semilla, sig) {
  const th = (v.ruido_theta_grados ?? 45) * Math.PI / 180, se = sig * Math.cos(th), si = sig * Math.sin(th), tau = v.ruido_tau_ms ?? 20
  const g = azar(semilla), a = Math.exp(-1 / tau), b = Math.sqrt(1 - a * a); let xe = g(), xi = g()
  return () => { xe = a * xe + b * g(); xi = a * xi + b * g(); return [se * xe, si * xi] }
}
/** Una corrida de la 3C: pre ms de reposo, escalón de I pA durante dur ms, post ms. v cada ms desde −1,8 s. */
function corre(P, I, dur, sig, semilla, { pre = 3000, post = 2000 } = {}) {
  const S = F3.crearSola(P, { dt: DT, dtSub: DTSUB }), nx = sig > 0 ? ruido(semilla, sig) : null, ts = [], vv = []; S.onSpike((i, t) => ts.push(t))
  for (let q = 0; q < pre + dur + post; q++) {
    if (nx) { const [ge, gi] = nx(); S.setRuidoSinaptico(0, ge, gi) }
    S.setCurrent(0, q >= pre && q < pre + dur ? I : 0); S.run(1); if (q >= pre - 1800) vv.push(S.v())
  }
  return { v: vv, tv: vv.map((x, k) => k + 1 - 1800), sp: ts.map(t => (t - pre) / 1000).filter(t => t >= -1.8), off: dur / 1000 }
}
/** ΔV de la meseta (media 0,3K–5,5K s menos media −1,8…−0,04 s, sin ±60 ms alrededor de cada disparo), como el banco. */
function deltaV(o, K) {
  const lejos = t => o.sp.every(s => Math.abs(t - s) > 0.06), med = (a, z) => { let s = 0, n = 0; o.v.forEach((x, k) => { const t = (k + 1 - 1800) / 1000; if (t >= a && t < z && lejos(t)) { s += x; n++ } }); return s / n }
  return med(0.3 * K, 5.5 * K) - med(-1.8, -0.04)
}

function protocolo3C() {
  const DUR = +(env.DUR || 6), K = DUR / 6, dur = DUR * 1000; if (![3, 6].includes(DUR)) throw new Error('v6_banco: DUR=3|6')
  const sv = env.SCRIPT; delete env.SCRIPT; let medirK; try { medirK = require('./v1_cadena.js').medirK } finally { if (sv !== undefined) env.SCRIPT = sv }
  const L = require(path.join(EQ, 'banco', 'f2', 'f2lib.js')), LL = L.B.LECT.vector
  const c = V6.celulaV6(v, { contexto: '3c', ruido: true, escalaRuido: 1 }), P = c.P
  // I_ΔV y la escala del ruido se calibran con el SODIO BLOQUEADO (Para = 0, «con TTX» ⚪): con disparos la meseta y su sd no se
  //   pueden medir (prueba de montaje del 27/11: 175 disparos, sd 10 mV). El pasivo y los demás canales, los mismos.
  const Pttx = (() => { const Q = JSON.parse(JSON.stringify(P)); Q._variantes = P._variantes; Q._P_usado = P._P_usado; Q.densidades_nSporPF.siz.para = 1e-9   // casi 0 (el motor 3 necesita Para en la zona para saber dónde está)
    if (Q.densidades_nSporPF.cuerpo && Q.densidades_nSporPF.cuerpo.para) Q.densidades_nSporPF.cuerpo.para = 1e-9; return Q })()
  // I_ΔV sin ruido (secante desde la cuenta pasiva 21,7 / R)
  let I_dV = null, ivs = []
  { let I0 = DV_3C / (v.R_objetivo_MOhm || c.pasivo.R_medida_MOhm) * 1000   /* F1: sin R objetivo, la medida */, d0 = deltaV(corre(Pttx, I0, dur, 0, 1, { post: 0 }), K), I1 = I0 * 1.15, d1 = deltaV(corre(Pttx, I1, dur, 0, 1, { post: 0 }), K); ivs.push([I0, d0], [I1, d1])
    for (let it = 0; it < 6 && Math.abs(d1 - DV_3C) > 0.05; it++) { const I2 = I1 + (DV_3C - d1) * (I1 - I0) / (d1 - d0); I0 = I1; d0 = d1; I1 = I2; d1 = deltaV(corre(Pttx, I1, dur, 0, 1, { post: 0 }), K); ivs.push([I1, d1]) }
    I_dV = I1 }
  const PASO = env.PASO === 'dV' || !env.PASO ? I_dV : +env.PASO, etq = env.PASO === 'dV' || !env.PASO ? 'dV' : String(PASO)
  // escala del ruido: sd de la meseta con I_ΔV = 1,71 mV (dos pasadas lineales, semilla 999)
  const sdM = sig => { const o = corre(Pttx, I_dV, dur, sig, 999, { post: 0 }), m = medirK(LL.leer(o), o.sp, o.off, K); return m.D6_sd }
  let sig = 1, sd = sdM(sig); sig *= v.ruido_sd_objetivo_mV / sd; sd = sdM(sig); sig *= v.ruido_sd_objetivo_mV / sd
  const out = { fecha: new Date().toISOString(), corrida: CORRIDA, script: 'banco/m2/v6_banco.js', sha_script: sha(__filename), modelo: 'V6 ' + NOMBRE,
    sha_full3: sha(path.join(EQ, 'motor3', 'full3.js')), parametros: v, pasivo: c.pasivo, I_dV_pA: I_dV, busqueda_I_dV: ivs, PASO, etiqueta_paso: etq,
    duracion_escalon_s: DUR, K, calibracion: 'I_ΔV y escala del ruido con Para = 0 (⚪)', ruido: { sig_nS: sig, sd_ultima_pasada_mV: sd, theta: v.ruido_theta_grados, tau_ms: v.ruido_tau_ms }, semillas: [] }
  for (let s = S0; s < S0 + NS; s++) {
    const o = corre(P, PASO, dur, sig, s), cols = LL.leer(o), m = medirK(cols, o.sp, o.off, K), mid = cols.lo.map((x, k) => (x + cols.hi[k]) / 2)
    const col = t => { let b = 0; for (let k = 1; k < cols.T.length; k++) if (Math.abs(cols.T[k] - t) < Math.abs(cols.T[b] - t)) b = k; return mid[b] }
    m.D4_v30 = col(0.030 * K); m.D4_v50f3 = col(0.050 * K); m.D4_v100 = col(0.100 * K)
    const alt = []; for (const t of o.sp.filter(x => x >= 0 && x < o.off)) { const k = Math.round(t * 1000) + 1800; let pk = -1e9, b = 1e9
      for (let j = k - 3; j <= k + 6; j++) if (o.v[j] !== undefined) pk = Math.max(pk, o.v[j]); for (let j = k - 20; j < k - 3; j++) if (o.v[j] !== undefined) b = Math.min(b, o.v[j]); alt.push(pk - b) }
    const z = corre(P, 0, 0, sig, 10000 + s, { pre: 2500, post: 0 }), zz = z.v.slice(-2000), nz = z.sp.filter(t => t > -2).length
    const { tiempos, ...mm } = m
    out.semillas.push({ semilla: s, ...mm, tiempos, D14_altura_soma: alt.length ? alt.reduce((a, b) => a + b, 0) / alt.length : NaN,
      D17_disp: nz, D17_v: zz.reduce((a, b) => a + b, 0) / zz.length, traza_1ms: s === S0 ? o.v.map(x => +x.toFixed(2)) : undefined })
  }
  const opc = H.anotar(out, { enNombre: ['CANDIDATO', 'PROTO', 'PASO', 'DUR', 'TIPO'] })   // '' si no hay más opciones que las del nombre
  const nom = `f2c_v6_${NOMBRE}_p${etq}_dur${DUR}${etqTipo}${opc}_${CORRIDA}.json`
  fs.writeFileSync(path.join(EQ, 'banco', 'resultados', nom), JSON.stringify(out))
  console.log('MANIFIESTO ' + JSON.stringify({ semillas: out.semillas.map(x => x.semilla), corriente_pA: PASO, duracion_escalon_s: DUR, candidato: NOMBRE }))
  console.log(`ESCRITO ${nom} · I_ΔV ${I_dV.toFixed(1)} pA · R ${c.pasivo.R_medida_MOhm.toFixed(1)} · τ_fuga ${(c.pasivo.tau_fuga_ms ?? NaN).toFixed(2)} · ruido ${sig.toFixed(3)} nS · D10 ` +
    out.semillas.map(x => x.D10_total).join('/') + ' · primer ' + out.semillas.map(x => (x.D7_primer ?? NaN).toFixed(3)).join('/') + ' · altura ' + out.semillas.map(x => (x.D14_altura_soma || NaN).toFixed(1)).join('/'))
}

/** Misión 3 (F2): alturas de cada disparo en el soma con la traza fina de Salman (dt 0,025 ms; los tiempos, en ms desde el inicio del barrido):
 *  pico en [t−3, t+6] ms menos la BASE PREVIA (mínimo en [t−20, t−3] ms, como banco/m3/bfiel.js) y menos el UMBRAL (V donde dV/dt pasa de
 *  10 mV/ms, hacia atrás desde la máxima subida antes del pico, sin pasar de t−3 ms). Solo añade campos; la traza no cambia. */
function alturasSalman(vv, ts, dts) {
  const ix = t => Math.round(t / dts) - 1, base = [], umbral = [], picos = []
  for (const t of ts) {
    let pk = -1e9, kp = -1, b = 1e9
    for (let j = Math.max(0, ix(t - 3)); j <= Math.min(vv.length - 1, ix(t + 6)); j++) if (vv[j] > pk) { pk = vv[j]; kp = j }
    for (let j = Math.max(0, ix(t - 20)); j < ix(t - 3) && j < vv.length; j++) b = Math.min(b, vv[j])
    // umbral: desde la máxima subida antes del pico, hacia atrás, el primer punto con dV/dt < 10 mV/ms
    let km = kp, dm = -1e9; for (let j = kp; j > Math.max(1, ix(t - 3)); j--) { const d = (vv[j] - vv[j - 1]) / dts; if (d > dm) { dm = d; km = j } }
    let u = NaN; for (let j = km; j > Math.max(1, ix(t - 3)); j--) if ((vv[j] - vv[j - 1]) / dts < 10) { u = vv[j]; break }
    picos.push(+pk.toFixed(3)); base.push(+(pk - b).toFixed(3)); umbral.push(Number.isFinite(u) ? +(pk - u).toFixed(3) : null)
  }
  return { disparos_ms: ts.map(t => +t.toFixed(3)), picos_mV: picos, altura_base_mV: base, altura_umbral_mV: umbral }
}

function protocoloSalman() {
  // SALMAN_SD_BASE_MV (F4, M3-12): el ruido se calibra (sodio bloqueado ⚪, mantenimiento HOLD) para que la DE de la base sea ese valor
  //   (Salman: 0,08–0,56 mV, puntuacion_salman.py); sustituye a SIG_NS. Apagado sin la variable.
  const SDB = env.SALMAN_SD_BASE_MV ? +env.SALMAN_SD_BASE_MV : null
  if (SDB !== null && env.SIG_NS) throw new Error('v6_banco: SIG_NS o SALMAN_SD_BASE_MV, no los dos')
  const HOLD = +(env.HOLD ?? -60), T0 = 65.6, T1 = 565.6, c = V6.celulaV6(v, { contexto: 'salman', ruido: SDB !== null || +(env.SIG_NS || 0) > 0 })
  let SIG = +(env.SIG_NS || 0), calSalman = null
  if (SDB !== null) {
    const Q = JSON.parse(JSON.stringify(c.P)); Q._variantes = c.P._variantes; Q._P_usado = c.P._P_usado
    for (const cl of Object.keys(Q.densidades_nSporPF)) if (Q.densidades_nSporPF[cl] && typeof Q.densidades_nSporPF[cl].para === 'number') Q.densidades_nSporPF[cl].para = 1e-9
    const sdBase = (sg, sem) => { const S = F3.crearSola(Q, { dt: 0.025, dtSub: 0.025 }), nx = ruido(sem, sg), w = []
      for (let q = 0; q < 2000; q++) { const [ge, gi] = nx(); S.setRuidoSinaptico(0, ge, gi); S.setCurrent(0, HOLD); S.run(1); if (q >= 1000) w.push(S.v()) }
      const mu = w.reduce((a, b) => a + b, 0) / w.length; return Math.sqrt(w.reduce((a, b) => a + (b - mu) ** 2, 0) / w.length) }
    let sg = 1, sd = sdBase(sg, 999); sg *= SDB / sd; sd = sdBase(sg, 999); sg *= SDB / sd
    SIG = sg; calSalman = { objetivo_sd_mV: SDB, sig_nS: sg, sd_comprobacion_mV: sdBase(sg, 999), sd_otra_semilla_mV: sdBase(sg, 998),
      como: 'sodio bloqueado (⚪), mantenimiento HOLD, DE del soma en 1–2 s; el ruido es ⚪ (Salman 0,08–0,56 mV)' }
  }
  // DERIV_NS (P2-38): derivación en el soma SOLO aquí, DESPUÉS de despejar el pasivo (la célula es la de la red y la 3C + la fuga de la pipeta ⚪)
  // COND_REPOSO_SOMA_NS (misión 3, 1.2; S11): lo MISMO que DERIV_NS (hacia E_fuga), con su nombre honrado; las dos a la vez, no
  if (env.DERIV_NS && env.COND_REPOSO_SOMA_NS) throw new Error('v6_banco: DERIV_NS o COND_REPOSO_SOMA_NS, no las dos')
  const CRS = env.COND_REPOSO_SOMA_NS ? +env.COND_REPOSO_SOMA_NS : null
  const DERIV = CRS !== null ? CRS : env.DERIV_NS ? +env.DERIV_NS : null, P = DERIV === null ? c.P : (() => { const Q = JSON.parse(JSON.stringify(c.P))
    Q._variantes = c.P._variantes; Q._P_usado = c.P._P_usado; Q.motor3.derivacion_soma_nS = DERIV; return Q })()
  const dts = 0.025, n = Math.round(1000 / dts), barridos = [], nsem = SIG > 0 ? NS : 1
  for (let s = S0; s < S0 + nsem; s++) for (let dI = -100; dI <= 350; dI += 50) {
    const S = F3.crearSola(P, { dt: dts, dtSub: dts }), nx = SIG > 0 ? ruido(20000 + 100 * s + (dI + 100) / 50, SIG) : null
    const paso1 = () => { if (nx) { const [ge, gi] = nx(); S.setRuidoSinaptico(0, ge, gi) } }
    for (let q = 0; q < 1000; q++) { paso1(); S.setCurrent(0, HOLD); S.run(1) }
    const sp = []; S.onSpike((i, t) => sp.push(t))
    const vv = []; for (let q = 0; q < n; q++) { const t = q * dts; if (q % 40 === 0) paso1(); S.setCurrent(0, HOLD + (t >= T0 && t < T1 ? dI : 0)); S.run(dts); vv.push(+S.v().toFixed(3)) }
    barridos.push({ semilla: s, dI_pA: dI, I_mantenimiento_pA: HOLD, t_ini_ms: T0, t_fin_ms: T1, v: vv, ...alturasSalman(vv, sp.map(t => t - 1000), dts) })
  }
  const out = { modelo: 'V6 ' + NOMBRE, dt_ms: dts, pasivo_calibrado_con_salman: true, corrida: CORRIDA, script: 'banco/m2/v6_banco.js', sha_script: sha(__filename),
    parametros: v, pasivo: c.pasivo, ruido_sig_nS: SIG, ruido_calibrado_base: calSalman, derivacion_soma_nS: DERIV, barridos }
  if (CRS !== null) Object.assign(out, { cond_reposo_soma_nS: CRS, cond_reposo_soma_hacia_mV: P.motor3 && c.pasivo.E_fuga_mV,
    etiqueta_cond_reposo: 'conductancia de reposo ⚪, no pipeta (S11): extra en el soma, hacia E_fuga; 16,76 nS de 0.7 §4 (R 46 MΩ, P2-38)' })
  const opc = H.anotar(out, { enNombre: ['CANDIDATO', 'PROTO', 'HOLD', 'DERIV_NS', 'COND_REPOSO_SOMA_NS', 'TIPO'] })
  if (calSalman) console.log(`RUIDO base: σ ${SIG.toFixed(3)} nS · DE ${calSalman.sd_comprobacion_mV.toFixed(3)} / ${calSalman.sd_otra_semilla_mV.toFixed(3)} mV`)
  const nom = `salman_v6_${NOMBRE}_h${HOLD}${CRS !== null ? '_crs' + CRS : DERIV === null ? '' : '_d' + DERIV}${etqTipo}${opc}_${CORRIDA}.json`
  fs.writeFileSync(path.join(EQ, 'banco', 'resultados', nom), JSON.stringify(out))
  console.log('MANIFIESTO ' + JSON.stringify({ semillas: [...Array(nsem).keys()].map(k => S0 + k), corriente_mantenimiento_pA: HOLD, candidato: NOMBRE }))
  console.log('ESCRITO ' + nom + ' · barridos ' + barridos.length + ' · R ' + c.pasivo.R_medida_MOhm.toFixed(1))
}

if (PROTO === '3c') protocolo3C(); else if (PROTO === 'salman') protocoloSalman()
else if (PROTO === 'a3n') require(path.join(EQ, 'banco', 'm3', 'a3n.js')).protocoloA3n({ V6, F3, v, NOMBRE, NS, S0, CORRIDA, TIPO, H, ruido, sha })
else if (PROTO === 'bfiel') require(path.join(EQ, 'banco', 'm3', 'bfiel.js')).protocoloBfiel({ V6, F3, v, NOMBRE, NS, S0, CORRIDA, TIPO, H, ruido, deltaV, sha })
else throw new Error('PROTO=3c|salman|bfiel|a3n')
