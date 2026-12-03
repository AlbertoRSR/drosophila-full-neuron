// ingenieria/t1_red.js — TANDA 1 (ingeniero, 26/11/2026): QUITAR Y PONER entradas de las Full en la COPIA de la red, con amperímetro.
// Reutiliza construirRed / cargarCandidato de entrega/full-v2/integrar.js (no lo cambia) y el MISMO protocolo X4 (2 s reposo + olor de
// OLOR_MS con todos los glomérulos a su espontánea + 62 Hz; misma colocación de la semilla). al_noche/ y el motor real NO se tocan.
// Opciones (todas apagadas por defecto → la corrida es igual a integrar.js con el mismo candidato):
//   CANDIDATO=carpeta (por defecto entrega/full-v2/candidatos/red-actual) · FULL_TIPOS=ab|b (como integrar.js)
//   QUITAR=orn,pn,lnexc,lninh,propia   quita esas entradas a las Full de QUITAR_EN (pone a 0 los pesos que les LLEGAN; «propia» = su corriente propia)
//   QUITAR_EN=todas|b|a                a qué Full (por defecto las 8)
//   K_ORN=x                            multiplica por x los pesos receptor→Full (las de QUITAR_EN); decimales permitidos (pesos Float)
//   SIN_SALIDA_FULL=1                  las Full no envían nada a la red (para separar su efecto sobre el resto)
// Mide además: amperímetro de la 7178 y media de cada tipo de Full (carga por fuente: receptores, PN, LN excitadoras; corriente
//   inhibidora y total medidas en el motor; V media) en reposo (0,5–2 s) y con olor (0–0,5 s y 0,5–1 s); y REPRODUCE la corriente
//   sináptica grabada de la 7178 en una 7178 AISLADA (misma membrana y adaptación): (i) tal cual, (ii) sin disparo (voltaje libre).
// Uso: banco/turno.sh ingenieria/t1_red.js ETIQ=nombre QUITAR=orn SEMILLA=12345
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQUIPO = path.join(__dirname, '..')
const HU = require(path.join(EQUIPO, 'banco', 'huella.js'))   // misión 3 (0.2): huella de código, datos y entorno (antes que lo demás)
const IG = require(path.join(EQUIPO, 'entrega', 'full-v2', 'integrar.js'))
const MOTOR = path.join(EQUIPO, 'motor2', 'flybrain-real.js')
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const ENV = process.env, SEMILLA = +(ENV.SEMILLA || 12345), OL = +(ENV.OLOR_MS || 1000), ETIQ = ENV.ETIQ || 'base'
const FULL_TIPOS = ENV.FULL_TIPOS || 'ab', QUITAR = (ENV.QUITAR || '').split(',').filter(Boolean), QEN = ENV.QUITAR_EN || 'todas'
for (const q of QUITAR) if (!['orn', 'pn', 'lnexc', 'lninh', 'propia'].includes(q)) throw new Error('QUITAR: ' + q)
const cand = IG.cargarCandidato(ENV.CANDIDATO || 'entrega/full-v2/candidatos/red-actual')
const red = IG.construirRed(MOTOR)
const { o, n, sub, cl, tp, membrana } = red
o.seed = SEMILLA
const tipo = k => String(tp[sub[k]] || '').replace(/"/g, '')
const fullK = FULL_TIPOS === 'b' ? red.fullTodas.filter(k => /lLN2F_b/.test(tipo(k))) : red.fullTodas
const info = {}
cand.mod.configurar({ n, fullK, k7178: red.k7178, membrana, o, equipo: EQUIPO, info }, cand.par)
// ---- quitar / escalar entradas de las Full
const objetivo = new Set(red.fullTodas.filter(k => QEN === 'todas' || (QEN === 'b' ? /lLN2F_b/.test(tipo(k)) : /lLN2F_a/.test(tipo(k)))))
const claseDe = j => { const c = cl[sub[j]]; return c === 'olfactory' ? 'orn' : c === 'ALPN' ? 'pn' : c === 'ALLN' ? 'ln' : 'otra' }
const KORN = ENV.K_ORN !== undefined ? +ENV.K_ORN : 1, KLN = ENV.K_LNEXC !== undefined ? +ENV.K_LNEXC : 1, KPN = ENV.K_PN !== undefined ? +ENV.K_PN : 1   // tanda 1b: K_LNEXC, K_PN
let W = red.w; if (KORN !== 1 || KLN !== 1 || KPN !== 1) W = Float32Array.from(W)
const quitadas = {}; let escaladas = 0
for (let j = 0; j < n; j++) { const cj = claseDe(j)
  for (let e = red.rowptr[j]; e < red.rowptr[j + 1]; e++) { const k = red.post[e]
    if (ENV.SIN_SALIDA_FULL && red.fullTodas.includes(j)) { quitadas.salidaFull = (quitadas.salidaFull || 0) + Math.abs(W[e]); W[e] = 0; continue }
    if (!objetivo.has(k)) continue
    const x = W[e], q = x < 0 ? 'lninh' : cj === 'orn' ? 'orn' : cj === 'pn' ? 'pn' : cj === 'ln' ? 'lnexc' : 'otra'
    if (QUITAR.includes(q)) { quitadas[q] = (quitadas[q] || 0) + Math.abs(x); W[e] = 0 }
    else if (q === 'orn' && KORN !== 1) { W[e] = x * KORN; escaladas++ }
    else if (q === 'lnexc' && KLN !== 1) { W[e] = x * KLN; escaladas++ }
    else if (q === 'pn' && KPN !== 1) { W[e] = x * KPN; escaladas++ } } }
if (QUITAR.includes('propia')) for (const k of objetivo) o.propia.I[k] = 0
if (ENV.ESP_NATIVA) { const G = JSON.parse(fs.readFileSync(path.join(EQUIPO, 'banco', 'orn_espontanea_nativa.json'))).glomerulos, nat = new Map(G.filter(g => g.nativo_hz != null).map(g => [g.glomerulo, g.nativo_hz])); let cambiados = 0
  red.espSub.idx.forEach((k, q) => { const g = red.glo(k); if (nat.has(g)) { red.espSub.hz[q] = nat.get(g); cambiados++ } }); info.esp_nativa_cambiados = cambiados }   // P2-42: espontánea NATIVA por glomérulo donde la hay (investigador)
if (ENV.ESP_FAC) { const fa = +ENV.ESP_FAC; for (let q = 0; q < red.espSub.hz.length; q++) red.espSub.hz[q] *= fa }   // familia de red: espontánea de los receptores × ESP_FAC (sensibilidad declarada en PLAN-2 §C)
if (ENV.PRE_REF) o.presinaptica.ref = +ENV.PRE_REF
if (ENV.CANS_LN_F) o.cansancioLN.f = +ENV.CANS_LN_F; if (ENV.CANS_LN_TAU) o.cansancioLN.tau = +ENV.CANS_LN_TAU   // P2-62: reajuste f, τ del cansancio receptor→LN (con suelo) a Nagel 2016 Fig. 6B   // familia de red: referencia del freno presináptico (por defecto 4,6 Hz, Nagel 2015)
// P2-33 (familia de red): LN_SINPROPIA=tipo1,tipo2 → sin corriente propia en esas LN (p. ej. il3LN6,lLN2F_a); LN_RFAC=x → su R × x (C × 1/x, misma τ)
const LNT = (ENV.LN_SINPROPIA || ENV.LN_RFAC ? (ENV.LN_TIPOS || ENV.LN_SINPROPIA || '') : '').split(',').filter(Boolean), lnCambiadas = []
for (let k = 0; k < n; k++) if (LNT.includes(tipo(k)) && !fullK.includes(k)) { lnCambiadas.push(k); if (ENV.LN_SINPROPIA) o.propia.I[k] = 0
  if (ENV.LN_RFAC) { const x = +ENV.LN_RFAC; membrana.R[k] *= x; membrana.C[k] /= x; membrana.C2[k] /= x } }
// ---- red
const { createBrainReal } = require(MOTOR)
const PESOS = (KORN !== 1 || KLN !== 1 || KPN !== 1) ? W : Int16Array.from(W)
const b = createBrainReal(membrana, { rowptr: red.rowptr, post: Uint32Array.from(red.post), w: PESOS }, o)
const K = red.k7178, esF = new Uint8Array(n)
const clsK = Uint8Array.from(sub, i => (cl[i] === 'ALPN' ? 1 : cl[i] === 'ALLN' ? 2 : cl[i] === 'olfactory' ? 3 : 0))
for (const k of red.fullTodas) { esF[k] = 1; if (clsK[k] === 2) clsK[k] = 4 }
const NB = Math.ceil((2000 + OL) / 10), HN = ['', 'PN', 'LN_no_Full', 'ORN']
const H = { PN: new Float64Array(NB), LN_no_Full: new Float64Array(NB), ORN: new Float64Array(NB) }
const T = [], cnt = new Float64Array(n), cntO = new Float64Array(n); let fase = 0
// amperímetro: carga por fuente que llega a cada Full (como replicas.js: peso × pA × cansancio × área normalizada de la forma 1–3 ms)
const tpk = Math.log(3) * 3 / 2, nF = 1 / (Math.exp(-tpk / 3) - Math.exp(-tpk / 1)), PA = b.PA_SINAPSIS, AREA = 2
const VENT = [['reposo', 500, 2000], ['olor_0_500', 2000, 2500], ['olor_500_1000', 2500, 3000], ...(OL >= 2000 ? [['olor_300_2000', 2300, 4000]] : [])]   // familia meseta (27/11): ventana 0,3–2 s con olor de 2 s
const ventana = t => { for (const [nm, a, z] of VENT) if (t >= a && t < z) return nm; return null }
const amp = new Map(red.fullTodas.map(k => [k, Object.fromEntries(VENT.map(([nm]) => [nm, { orn: 0, pn: 0, lnexc: 0, inh: 0, tot: 0, v: 0, ms: 0 }]))]))
const fuenteEsc = j => claseDe(j) === 'orn' ? 'orn' : claseDe(j) === 'pn' ? 'pn' : claseDe(j) === 'ln' ? 'lnexc' : null
const filasHaciaFull = new Map()   // j → [[k, peso]] (solo excitadoras hacia Full)
for (let j = 0; j < n; j++) for (let e = red.rowptr[j]; e < red.rowptr[j + 1]; e++) { const k = red.post[e]; if (esF[k] && PESOS[e] > 0) { if (!filasHaciaFull.has(j)) filasHaciaFull.set(j, []); filasHaciaFull.get(j).push([k, PESOS[e]]) } }
b.onSpike((i, t, fr) => {
  if (esF[i]) T.push(i, t)
  const c = clsK[i]; if (c >= 1 && c <= 3) { const q = Math.floor(t / 10); if (q < NB) H[HN[c]][q]++ }
  if (fase === 1 && t > 500) cnt[i]++; if (fase === 2) cntO[i]++
  const vn = ventana(t), L = filasHaciaFull.get(i); if (vn && L) { const f = fuenteEsc(i); if (f) for (const [k, p] of L) amp.get(k)[vn][f] += p * PA * nF * fr * AREA }
})
const Igrab = [], Vgrab = []
const paso1 = () => { b.run(1); const t = b.t, vn = ventana(t - 0.5); const ik = b.corriente(K); Igrab.push(+ik.toFixed(3)); Vgrab.push(+b.v(K).toFixed(2))
  if (vn) for (const k of red.fullTodas) { const a = amp.get(k)[vn]; a.tot += b.corriente(k); a.inh += b.corrienteInh(k); a.v += b.v(k); a.ms++ } }
fase = 1; for (let q = 0; q < 2000; q++) paso1()
const conE = new Set(red.entrada.idx), gr = {}
for (let k = 0; k < n; k++) if (cl[sub[k]] === 'olfactory' && conE.has(k)) (gr[red.glo(k)] = gr[red.glo(k)] || []).push(k)
const hzE = new Map(red.espSub.idx.map((k, q) => [k, red.espSub.hz[q]]))
for (const [g, ks] of Object.entries(gr)) b.setInput('o_' + g, ks, 0)
fase = 2; const t0o = b.t
for (const [g, ks] of Object.entries(gr)) b.setRate('o_' + g, (hzE.get(ks[0]) || 8) + 62)
for (let q = 0; q < OL; q++) paso1()
// ---- resultados de la red (mismo formato que integrar.js)
const full = red.fullTodas.map(k => { const ts = []; for (let q = 0; q < T.length; q += 2) if (T[q] === k) ts.push(+T[q + 1].toFixed(2))
  return { k, idx: sub[k], tipo: tipo(k), es7178: k === K, con_candidato: fullK.includes(k), ts, reposo_Hz: ts.filter(t => t > 500 && t <= 2000).length / 1.5,
    olor_pico_Hz: +IG.picoHanning(ts.filter(t => t > t0o - 75), t0o, t0o + OL).toFixed(2) } })
const pob = f => { const ks = []; for (let k = 0; k < n; k++) if (f(k)) ks.push(k); return { n: ks.length, reposo_Hz: ks.reduce((s, k) => s + cnt[k], 0) / ks.length / 1.5, olor_Hz: ks.reduce((s, k) => s + cntO[k], 0) / ks.length / (OL / 1000) } }
const pobl = { PN: pob(k => clsK[k] === 1), LN_no_Full: pob(k => clsK[k] === 2), ORN: pob(k => clsK[k] === 3) }
// A4 ampliado: PN uniglomerulares con receptores (casi mudas, > 19 Hz) y LN por transmisor, en reposo
const conORN = new Set(); for (let j = 0; j < n; j++) if (claseDe(j) === 'orn') for (let e = red.rowptr[j]; e < red.rowptr[j + 1]; e++) if (PESOS[e] > 0 && clsK[red.post[e]] === 1) conORN.add(red.post[e])
const pnUni = [...conORN].filter(k => !/^M_/.test(tipo(k))), rz = k => cnt[k] / 1.5
const a4 = { PN_uni_n: pnUni.length, PN_uni_media: pnUni.reduce((s, k) => s + rz(k), 0) / pnUni.length, PN_uni_casi_mudas: pnUni.filter(k => rz(k) <= 0.67).length, PN_uni_mas19: pnUni.filter(k => rz(k) > 19).length }
const hist = {}; for (const [nm, h] of Object.entries(H)) hist[nm] = Array.from(h, x => +(x / pobl[nm].n / 0.01).toFixed(3))
const ampRes = {}; for (const [k, A] of amp) { ampRes[k] = {}; for (const [nm, a] of Object.entries(A)) { const ms = Math.max(1, a.ms), d = nm === 'reposo' ? 1500 : nm === 'olor_300_2000' ? 1700 : 500
  ampRes[k][nm] = { orn: a.orn / d, pn: a.pn / d, lnexc: a.lnexc / d, orn_por_resta: (a.tot - a.inh) / ms - (a.pn + a.lnexc) / d, exc_suma: (a.orn + a.pn + a.lnexc) / d, exc_medida: (a.tot - a.inh) / ms, inh: a.inh / ms, total: a.tot / ms, V: a.v / ms,
    propia: o.propia.I[k], umbral_pA: 1000 * membrana.dist[k] / membrana.R[k] } } }
// ---- REPRODUCCIÓN: la corriente sináptica grabada de la 7178 en una 7178 aislada
const rep = {}
try {
  const uno = a => (a && a.length === n ? (a instanceof Float32Array ? Float32Array.of(a[K]) : a.constructor.of(a[K])) : a)
  const corta = obj => { if (!obj) return obj; const r = {}; for (const [q, v] of Object.entries(obj)) r[q] = (v && typeof v === 'object' && !ArrayBuffer.isView(v) && !Array.isArray(v)) ? corta(v) : uno(v); return r }
  const corre = distMas => {
    const m1 = {}; for (const [q, a] of Object.entries(membrana)) m1[q] = Float32Array.of(a[K]); if (distMas) m1.dist[0] += distMas
    const o1 = { dt: o.dt, clases: Uint8Array.of(o.clases[K]), adapt: corta(o.adapt), propia: { I: Float32Array.of(o.propia.I[K]), enResto: Uint8Array.of(o.propia.enResto[K]) },
      disparo: corta(o.disparo), seed: SEMILLA, pasoDormida: 0 }
    if (o.full2) throw new Error('candidato full2: la reproducción aislada no está hecha para full2')
    const b1 = createBrainReal(m1, null, o1); let sp = [], Vr = 0, Vo = 0; b1.onSpike((i, t) => sp.push(t))
    for (let q = 0; q < Igrab.length; q++) { b1.setCurrent(0, Igrab[q]); b1.run(1); const v = b1.v(0); if (q >= 500 && q < 2000) Vr += v; if (q >= 2000 && q < 2500) Vo += v }
    return { reposo_Hz: sp.filter(t => t > 500 && t <= 2000).length / 1.5, olor_pico_Hz: +IG.picoHanning(sp.filter(t => t > 2000 - 75), 2000, 2000 + OL).toFixed(2), V_reposo: Vr / 1500, V_olor_0_500: Vo / 500, n: sp.length } }
  rep.tal_cual = corre(0); rep.sin_disparo = corre(1e4)
} catch (e) { rep.error = String(e && e.message || e) }
const r7178 = full.find(f => f.es7178)
const Vred = { reposo: Vgrab.slice(500, 2000).reduce((s, x) => s + x, 0) / 1500, olor_0_500: Vgrab.slice(2000, 2500).reduce((s, x) => s + x, 0) / 500 }
const res = { etiq: ETIQ, candidato: cand.info, full_tipos: FULL_TIPOS, quitar: QUITAR, quitar_en: QEN, k_orn: KORN, escaladas, sin_salida_full: !!ENV.SIN_SALIDA_FULL, quitadas_sinapsis: quitadas,
  semilla: SEMILLA, olor_ms: OL, t_olor_ms: t0o, corrida: ENV.CORRIDA || null, script: 'ingenieria/t1_red.js', sha_script: sha(__filename), sha_integrar: sha(path.join(EQUIPO, 'entrega', 'full-v2', 'integrar.js')), sha_motor: sha(MOTOR),
  k_lnexc: KLN, k_pn: KPN, ln_cambiadas: lnCambiadas.length, ln_tipos: LNT, ln_rfac: ENV.LN_RFAC || null, ln_sinpropia: !!ENV.LN_SINPROPIA, pre_ref: o.presinaptica.ref, cansancioLN: o.cansancioLN, esp_fac: ENV.ESP_FAC ? +ENV.ESP_FAC : 1, info, full, poblaciones: pobl,
  tasas_LN: ENV.GUARDAR_TASAS ? (() => { const sinO = new Float64Array(n); for (let j = 0; j < n; j++) if (claseDe(j) === 'orn') for (let e = red.rowptr[j]; e < red.rowptr[j + 1]; e++) if (PESOS[e] > 0) sinO[red.post[e]] += PESOS[e]
    const L = []; for (let k = 0; k < n; k++) if (cl[sub[k]] === 'ALLN') L.push([tipo(k), sub[k], sinO[k], +(cnt[k] / 1.5).toFixed(2), +(cntO[k] / (OL / 1000)).toFixed(1), membrana.R[k], +o.propia.I[k].toFixed(1), String(red.tx ? red.tx[sub[k]] : '')]); return { columnas: ['tipo', 'idx', 'sin_ORN', 'reposo_Hz', 'olor_Hz', 'R', 'propia', 'tx'], filas: L } })() : null, a4, amperimetro: ampRes, k7178: K, V7178_red: Vred, reproduccion_7178: rep, I7178_1ms: Igrab, V7178_1ms: Vgrab, hist_10ms: hist, memMB: Math.round(process.memoryUsage().rss / 1048576) }
const etq = HU.anotar(res, { enNombre: ['ETIQ', 'SEMILLA'] })   // '' si no hay más opciones que las del nombre
const nom = `t1red_${ETIQ}_s${SEMILLA}${etq}_${ENV.CORRIDA || Date.now()}.json`
fs.writeFileSync(path.join(EQUIPO, 'banco', 'resultados', nom), JSON.stringify(res))
const media = tp_ => { const L = full.filter(f => f.tipo === tp_); return [+(L.reduce((s, f) => s + f.reposo_Hz, 0) / L.length).toFixed(1), +(L.reduce((s, f) => s + f.olor_pico_Hz, 0) / L.length).toFixed(1)] }
console.log('ESCRITO ' + nom)
console.log('RESUMEN ' + JSON.stringify({ etiq: ETIQ, a_reposo_pico: media('lLN2F_a'), b_reposo_pico: media('lLN2F_b'), f7178: [r7178.reposo_Hz, r7178.olor_pico_Hz], V7178: Vred,
  amp7178: ampRes[K].reposo, amp7178_olor: ampRes[K].olor_0_500, rep, pobl: Object.fromEntries(Object.entries(pobl).map(([q, v]) => [q, [+v.reposo_Hz.toFixed(2), +v.olor_Hz.toFixed(2)]])), a4 }))
