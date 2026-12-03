// banco/m2/x4_ref.js — MISIÓN 2, TANDA 0 (PLAN-2 §P2-3): REFERENCIA X4 EN LA RED (banco, 26/11/2026).
// Copia de banco/f3red/red_candidato.js (misma red de motor2/pruebas/red_tasas.js, copias de motor2/datos_red/; al_noche/ y el motor real NO se tocan) con:
//   CAND=uso (la Full ACTUAL de la red: variante «uso» sin cambiar nada) o CAND=f1 (la fase 1, igual que en red_candidato.js); OLOR_MS=1000|2000 (S6E usa 2 s);
//   guarda los TIEMPOS de disparo de las 8 Full (para A1–A3) y el histograma de PN, LN sin Full y ORN cada 10 ms (A4). Salida con nombre único (fecha), nunca sobrescribe.
// Uso: banco/turno.sh banco/m2/x4_ref.js CAND=uso OLOR_MS=2000 SEMILLA=12345
'use strict'
const fs = require('fs'), zlib = require('zlib'), path = require('path'), crypto = require('crypto')
const ML = '~/jarvis-hud/lab/motor/', DR = path.join(__dirname, '..', '..', 'motor2', 'datos_red') + '/'
const ab = f => { const b = zlib.gunzipSync(fs.readFileSync(f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) }
function redHijo(motor, variante, ms) {
  const { createBrainReal, leerMembrana, leerAdapt } = require(motor)
  const F0 = '~/jarvis-hud/fly/fusion', SAL = DR
  const partir = l => { if (!l.includes('"')) return l.split(','); const o = []; let c = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(c); c = '' } else c += ch } o.push(c); return o }
  const clase = new Map(); { const t = zlib.gunzipSync(fs.readFileSync(DR + 'classification-fafb-v783.csv.gz')).toString().split('\n'), h = t[0].split(','); const ir = h.indexOf('root_id'), ic = h.indexOf('class'); for (let k = 1; k < t.length; k++) { const c = t[k].split(','); clase.set(c[ir], c[ic]) } }
  const filas = zlib.gunzipSync(fs.readFileSync(SAL + 'neuronas_fusion.csv.gz')).toString().trim().split('\n'), h = filas[0].split(','), cl = [], tx = [], tp = []
  for (let k = 1; k < filas.length; k++) { const c = partir(filas[k]), ix = +c[h.indexOf('indice')]; cl[ix] = clase.get(c[h.indexOf('root_id_fafb')]) || ''; tx[ix] = c[h.indexOf('transmisor')]; tp[ix] = c[h.indexOf('tipo')] }
  clase.clear()
  const sub = []; cl.forEach((c, i) => { if (c === 'olfactory' || c === 'ALPN' || c === 'ALLN') sub.push(i) }); const pos = new Map(sub.map((i, k) => [i, k])), n = sub.length
  let rowptr = new Uint32Array(n + 1), post = [], w = []
  { const con = ab(ML + 'conectoma-fusion.bin.gz'), u = new Uint32Array(con, 0, 3), N = u[1], RP = new Uint32Array(con, 12, N + 1), PO = new Uint32Array(con, 12 + (N + 1) * 4, u[2]), W = new Int16Array(con, 12 + (N + 1) * 4 + u[2] * 4, u[2])
    sub.forEach((j, k) => { for (let e = RP[j]; e < RP[j + 1]; e++) if (pos.has(PO[e])) { post.push(pos.get(PO[e])); w.push(W[e]) } rowptr[k + 1] = post.length }) }
  const N = cl.length
  const M = leerMembrana(ab(ML + 'membrana2-fusion.bin.gz')), A = leerAdapt(ab(ML + 'adapt-fusion.bin.gz')), sel = a => Float32Array.from(sub, i => a[i])
  const ad = {}; for (const [k, v] of Object.entries(A)) { ad[k] = { ...v }; for (const q of ['rho', 'c', 'gamma']) if (v[q] && v[q].length) ad[k][q] = sel(v[q]) }
  const E = ab(ML + 'entrada-fusion.bin.gz'), dv = new DataView(E), ne = dv.getUint32(4, true), nf = dv.getUint32(8, true), Ef = new Float32Array(E.slice(20, 20 + 4 * nf)), Ei = new Int32Array(E.slice(20 + 4 * nf, 20 + 4 * nf + 4 * ne)), EI = new Float32Array(E.slice(20 + 4 * nf + 4 * ne))
  const fila = new Map([...Ei].map((i, r) => [i, r])), orn = sub.filter(i => cl[i] === 'olfactory' && fila.has(i))
  const entrada = { dt: 0.1, ruido: 1.5, f: [...Ef], idx: orn.map(i => pos.get(i)), I: orn.flatMap(i => [...EI.slice(fila.get(i) * nf, fila.get(i) * nf + nf)]) }
  const esp = JSON.parse(fs.readFileSync(ML + 'espontanea-fusion.json')), espSub = { idx: [], hz: [] }; esp.idx.forEach((i, k) => { if (pos.has(i)) { espSub.idx.push(pos.get(i)); espSub.hz.push(esp.hz[k]) } })
  const G = (() => { const b = ab(ML + 'electricas-fusion.bin.gz'), d = new DataView(b), m = d.getUint32(4, true), v = (T, k) => new T(b.slice(8 + 4 * m * k, 8 + 4 * m * (k + 1))), gi = v(Uint32Array, 0), gj = v(Uint32Array, 1), ga = v(Float32Array, 2), gb = v(Float32Array, 3), o = { i: [], j: [], gAlta: [], gBaja: [] }
    for (let k = 0; k < m; k++) if (pos.has(gi[k]) && pos.has(gj[k])) { o.i.push(pos.get(gi[k])); o.j.push(pos.get(gj[k])); o.gAlta.push(ga[k]); o.gBaja.push(gb[k]) } return o })()
  const P = ab(ML + 'propia-fusion.bin.gz'), PN_ = new DataView(P).getUint32(4, true), PI = new Float32Array(P.slice(8, 8 + 4 * PN_)), PR = new Uint8Array(P, 8 + 4 * PN_, PN_)
  const propia = { I: sel(PI), enResto: Uint8Array.from(sub, i => PR[i]) }
  const inhibicion = { ECl: Float32Array.from(sub, i => (cl[i] === 'ALPN' ? -65 : cl[i] === 'ALLN' ? -71 : -70)), gabaB: { pre: Uint8Array.from(sub, i => (tx[i] === 'gaba' ? 1 : 0)), post: Uint8Array.from(sub, i => (cl[i] === 'ALPN' ? 1 : 0)) } }
  const glo = k => { const t = tp[sub[k]] || ''; return cl[sub[k]] === 'olfactory' ? t.replace(/^"?ORN_/, '') : t.replace(/^"/, '').split('_')[0] }
  const AL = require(DR + 'opciones_al.js')({ sub, cl, tx, tp, pos, N, glo, completo: false }, {})   // ENV vacío: las piezas aplicadas, sin diagnósticos
  const mR = sel(M.R), mV0 = sel(M.V0), mDist = sel(M.dist), mTau = sel(M.tau), mC = sel(M.C), mC2 = sel(M.C2)
  const FULLK = sub.map((i, k) => (/^"?lLN2F_[ab]$/.test(tp[i]) ? k : -1)).filter(k => k >= 0), K7178 = pos.get(7178)
  const conNS = /_nS$/.test(variante); variante = variante.replace(/_nS$/, ''); const Rtab = Float32Array.from(mR)   // _nS: B y E en nS con la R de la TABLA (arreglo (a) de la fase 3)
  if (variante === 'full30') for (const k of FULLK) { const ct = mC[k] + mC2[k]; mR[k] = 630; mV0[k] = -63; mDist[k] = 23; mTau[k] = 630 * ct / 1000 * 0.995; propia.I[k] = 0; ad.B.rho[k] *= 0.1; ad.A.rho[k] *= 0.5 }
  const o = { dt: 0.1, clases: Uint8Array.from(sub, i => (cl[i] === 'olfactory' ? 1 : cl[i] === 'ALPN' ? 2 : cl[i] === 'ALLN' ? 4 : 0)), electricas: G, adapt: ad, propia,
    presinaptica: { tau: 25, ref: 4.6, suelo: 0.07, minLN: 1, excluir: Uint8Array.from(sub, i => (tp[i] === 'ORN_V' ? 1 : 0)) }, parcheLNPN: 1, entrada, espontanea: espSub, cansancio: 'dos_poblaciones', cansancioLN: { f: 0.75, tau: 1566 }, inhibicion }
  AL.aplicar(o)
  if (conNS) { for (const m of ['B', 'E']) { const q = o.adapt[m]; if (q && q.rho && q.rho.length) { q.nS = Float32Array.from(q.rho, (r, k) => r * 1000 / Rtab[k]); delete q.rho } } }
  if (variante === 'full30') { const ka = new Float32Array(n), baj = new Float32Array(n); for (const k of FULLK) { ka[k] = 5.5; baj[k] = 4.6 } o.adapt.F = { ka, p: 0.1 }; o.disparo.bajon = baj }
  // ---- CANDIDATO en las 8 Full (regla banco/examen/reglas/20261126-195433-banco-X4-examen-candidatos.md) ----
  o.seed = SEMILLA
  if (CAND === 'm3') { const L = require(path.join(__dirname, '..', 'f2', 'f2lib.js'))   // con motor3/banco3.js: f2lib usa full3
    const c3 = L.celula3C({ h: 'ODowd', ka: 3.5, P: 0, tau: 3580, s: 'Wang' }, { gNa: 60, gKdr: 30, A: 3 }, 50, (process.env.EXTRA || '').split(',').filter(Boolean), 'protocolo')
    if (c3.imposible) throw new Error('M3: pasivo imposible: ' + c3.imposible)
    const P = JSON.parse(JSON.stringify(c3.P)); P.EK_mV = -90   // EK de la red (sin pipeta) ⚪
    o.full2 = { idx: FULLK, param: P, dtSub: 0.025, theta: 0.5, modulo: L.F2 }; INFO.m3 = { Rsello: c3.Rsello, tau_fuga_o_union: c3.union_nS, P_usado: c3.Pusado, shas: L.SHAS() } }
  if (CAND === 'f1') { const BF = require(path.join(__dirname, '..', 'banco_full.js'))
    const cfg = BF.leerConfig({ CONFIG: path.join(__dirname, '..', 'config_corregido.json'), CVAR: 'absoluta', FVI: '-41.4', FKI: '4.8', UMBRAL: '-43', ANS: '2', PASO: '50' })
    const rt = BF.crear(cfg, true).b.rTotal(0), Rp = rt.R; INFO.f1 = { Rpasiva: Rp, Rsello: rt.Rsello }
    const Rtab = Float32Array.from(mR)
    for (const m of ['A', 'B', 'E']) { const q = o.adapt[m]; if (q && q.rho && q.rho.length) { q.nS = Float32Array.from(q.rho, (r, k) => r * 1000 / Rtab[k]); delete q.rho } }   // nS por neurona (como la variante _nS)
    const ka = new Float32Array(n), baj = new Float32Array(n)
    for (const k of FULLK) { mR[k] = Rp; mV0[k] = -63; mDist[k] = 20; propia.I[k] = 0; o.adapt.A.nS[k] = 2; o.adapt.E.nS[k] = 0.5535; if (o.adapt.B && o.adapt.B.nS) o.adapt.B.nS[k] = 0; ka[k] = 5.5; baj[k] = 4.6 }
    o.adapt.F = { ka, p: 0.1 }; o.disparo = { ...(o.disparo || {}), bajon: baj } }
  const b = createBrainReal({ R: mR, C: mC, C2: mC2, tau: mTau, V0: mV0, dist: mDist }, { rowptr, post: Uint32Array.from(post), w: Int16Array.from(w) }, o)
  post = w = null
  // FASE 3 (técnico, 23/11/2026): TASAS en la red (comprobación X4: Full en reposo ≈ 0 Hz; pico con olor 84–100 Hz, tasa suavizada con Hanning de 150 ms ⚪ como S6E)
  //   Reposo 2 s (se mide de 0,5 a 2 s); olor: TODOS los glomérulos a su espontánea + 62 Hz durante 1 s (como la fase A de replicas.js / AL_AMP_OLOR).
  const OL = +(process.env.OLOR_MS || 1000), VK = [], esF = new Uint8Array(n), clsK = Uint8Array.from(sub, (i, k) => (cl[i] === 'ALPN' ? 1 : cl[i] === 'ALLN' ? 2 : cl[i] === 'olfactory' ? 3 : 0))
  const T = []; for (const k of FULLK) esF[k] = 1; const cnt = new Float64Array(n), cntO = new Float64Array(n); let fase = 0
  for (const k of FULLK) if (clsK[k] === 2) clsK[k] = 4   // Full aparte de «LN sin Full»
  const NB = Math.ceil((2000 + OL) / 10), H = { PN: new Float64Array(NB), LN_no_Full: new Float64Array(NB), ORN: new Float64Array(NB) }, HN = ['', 'PN', 'LN_no_Full', 'ORN']
  b.onSpike((i, t) => { if (esF[i]) T.push(i, t); const c = clsK[i]; if (c >= 1 && c <= 3) { const q = Math.floor(t / 10); if (q < NB) H[HN[c]][q]++ } if (fase === 1 && t > 500) cnt[i]++; if (fase === 2) cntO[i]++ })
  fase = 1; b.run(2000)
  const conE = new Set(entrada.idx), gr = {}; for (let k = 0; k < n; k++) if (cl[sub[k]] === 'olfactory' && conE.has(k)) (gr[glo(k)] = gr[glo(k)] || []).push(k)
  const hzE = new Map(espSub.idx.map((k, q) => [k, espSub.hz[q]]))
  for (const [g, ks] of Object.entries(gr)) b.setInput('o_' + g, ks, 0)
  fase = 2; const t0o = b.t; for (const [g, ks] of Object.entries(gr)) b.setRate('o_' + g, (hzE.get(ks[0]) || 8) + 62); for (let q = 0; q < OL; q++) { b.run(1); VK.push(+b.v(K7178).toFixed(3)) }
  const full = FULLK.map(k => { const ts = []; for (let q = 0; q < T.length; q += 2) if (T[q] === k) ts.push(+T[q + 1].toFixed(2)); return { k, idx: sub[k], tipo: tp[sub[k]], es7178: k === K7178, ts } })
  const pob = (f) => { const ks = []; for (let k = 0; k < n; k++) if (f(k)) ks.push(k); return { n: ks.length, reposo_Hz: ks.reduce((s, k) => s + cnt[k], 0) / ks.length / 1.5, olor_Hz: ks.reduce((s, k) => s + cntO[k], 0) / ks.length / (OL / 1000) } }
  const pobl = { PN: pob(k => clsK[k] === 1), LN_no_Full: pob(k => clsK[k] === 2), ORN: pob(k => clsK[k] === 3) }
  const hist = {}; for (const [nm, h] of Object.entries(H)) hist[nm] = Array.from(h, x => +(x / pobl[nm].n / 0.01).toFixed(3))   // Hz por neurona, bins de 10 ms desde t = 0
  const sello = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-')
  const res = { cand: CAND, semilla: SEMILLA, olor_ms: OL, t_olor_ms: t0o, info: INFO, motor, variante, script: 'banco/m2/x4_ref.js', sha_script: crypto.createHash('sha256').update(fs.readFileSync(__filename)).digest('hex'), sha_motor: crypto.createHash('sha256').update(fs.readFileSync(motor)).digest('hex'), full, v7178_olor_1ms: VK, poblaciones: pobl, hist_10ms: hist, memMB: Math.round(process.memoryUsage().rss / 1048576) }
  const nom = `m2t0_x4_${CAND}_o${OL}_s${SEMILLA}_${sello}.json`
  fs.writeFileSync(path.join(__dirname, '..', 'resultados', nom), JSON.stringify(res)); console.log('ESCRITO ' + nom + ' ' + JSON.stringify({ pobl, nFull: full.map(f => f.ts.length) }))
}



const CAND = process.env.CAND; if (CAND !== 'uso' && CAND !== 'f1') throw new Error('CAND=uso|f1'); const SEMILLA = +(process.env.SEMILLA || 12345), INFO = {}
const t0 = Date.now(); redHijo(path.join(__dirname, '..', '..', 'motor2', 'flybrain-real.js'), 'uso', 0); console.error('segundos', (Date.now() - t0) / 1000)
