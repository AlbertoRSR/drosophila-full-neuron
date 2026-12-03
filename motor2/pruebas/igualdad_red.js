// motor2/pruebas/igualdad_red.js (técnico, 22/11/2026): parte (b) de la igualdad I0 (trozo de red de 500 ms) para el PC de Alberto, que no deja lanzar procesos hijo.
//   Es la función redHijo de motor/igualdad.js COPIADA tal cual, salvo las rutas de los datos (copias en motor2/datos_red/). Un motor y una variante por trabajo:
//   banco/turno.sh motor2/pruebas/igualdad_red.js MOTOR=<ruta absoluta> VARIANTE=uso|full30 [RED_MS=500]  → una línea JSON con las huellas (sha256) de disparos y voltajes.
'use strict'
const fs = require('fs'), zlib = require('zlib'), path = require('path'), crypto = require('crypto')
const ML = '~/jarvis-hud/lab/motor/', DR = path.join(__dirname, '..', 'datos_red') + '/'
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
  if (variante === 'full30') for (const k of FULLK) { const ct = mC[k] + mC2[k]; mR[k] = 630; mV0[k] = -63; mDist[k] = 23; mTau[k] = 630 * ct / 1000 * 0.995; propia.I[k] = 0; ad.B.rho[k] *= 0.1; ad.A.rho[k] *= 0.5 }
  const o = { dt: 0.1, clases: Uint8Array.from(sub, i => (cl[i] === 'olfactory' ? 1 : cl[i] === 'ALPN' ? 2 : cl[i] === 'ALLN' ? 4 : 0)), electricas: G, adapt: ad, propia,
    presinaptica: { tau: 25, ref: 4.6, suelo: 0.07, minLN: 1, excluir: Uint8Array.from(sub, i => (tp[i] === 'ORN_V' ? 1 : 0)) }, parcheLNPN: 1, entrada, espontanea: espSub, cansancio: 'dos_poblaciones', cansancioLN: { f: 0.75, tau: 1566 }, inhibicion }
  AL.aplicar(o)
  if (variante === 'full30') { const ka = new Float32Array(n), baj = new Float32Array(n); for (const k of FULLK) { ka[k] = 5.5; baj[k] = 4.6 } o.adapt.F = { ka, p: 0.1 }; o.disparo.bajon = baj }
  const b = createBrainReal({ R: mR, C: mC, C2: mC2, tau: mTau, V0: mV0, dist: mDist }, { rowptr, post: Uint32Array.from(post), w: Int16Array.from(w) }, o)
  post = w = null
  const hD = crypto.createHash('sha256'), buf = new Float64Array(2); let nd = 0; b.onSpike((i, t) => { buf[0] = i; buf[1] = t; hD.update(Buffer.from(buf.buffer)); nd++ })
  // olor: los receptores del primer glomérulo con receptores en la tabla (orden fijo), a 100 Hz
  const g0 = glo(pos.get(orn[0])), olor = orn.filter(i => glo(pos.get(i)) === g0).map(i => pos.get(i))
  b.run(ms / 2); b.setInput('olor', olor, 100); b.run(ms / 2)
  const vs = new Float64Array(3 * n); for (let k = 0; k < n; k++) { vs[3 * k] = b.v(k); vs[3 * k + 1] = b.vZona(k); vs[3 * k + 2] = b.v2(k) }
  console.log(JSON.stringify({ n, disparos: nd, full: b.spikes[K7178], hashDisparos: hD.digest('hex'), hashV: crypto.createHash('sha256').update(Buffer.from(vs.buffer)).digest('hex'), memMB: Math.round(process.memoryUsage().rss / 1048576) }))
}


const t0 = Date.now(); redHijo(process.env.MOTOR, process.env.VARIANTE || 'uso', +(process.env.RED_MS || 500)); console.error('segundos', (Date.now() - t0) / 1000)
