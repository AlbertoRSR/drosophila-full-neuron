// equipo/motor/igualdad.js (21/11/2026, técnico del Equipo Full). COMPROBACIÓN DE IGUALDAD entre la COPIA del motor del equipo
// (equipo/motor/flybrain-real.js) y el motor REAL (lab/motor/flybrain-real.js, que no se toca). Con las opciones nuevas APAGADAS todo debe dar
// EXACTAMENTE lo mismo (bit a bit: mismos disparos, mismos instantes, mismos voltajes). Si sí: imprime IGUALDAD_OK. Si no: IGUALDAD_FALLA y dónde.
// Uso (siempre por turno):  equipo/banco/turno.sh equipo/motor/igualdad.js          (todo: Full aislada + trozo de red)
//                           ... igualdad.js SOLO=full | SOLO=red                     (una parte)    · RED_MS=500 (duración del trozo de red, ms)
//                           MOTOR_COPIA=/ruta/otro.js  (comparar otra copia; sirve para comprobar que la prueba SÍ detecta un cambio)
// Partes:
//   (a) FULL AISLADA: el banco de la prueba 30 (ln/full_prueba30.js, función corre) tal cual, cargado una vez con cada motor; varios casos (sin ruido,
//       con el ruido medido de la prueba 30 —memoria 80 ms, 4,9 pA— y tres semillas, sin bajón, sin A y C, umbral distinto). Además, pruebas directas de
//       la Full con cada combinación de opciones (con/sin soma aparte, sin adaptación, una parte, inhibición como conductancia, dos neuronas con sinapsis),
//       comparando cada ms: voltaje del soma (v), de la zona de disparo (vZona), del resto (v2) y el estado de la adaptación.
//       También el banco de la prueba 31 (umbrales −43 … −27) y un caso con las opciones nuevas presentes pero sin efecto.
//   (b) TROZO DE RED: el lóbulo antenal como lo monta al_noche/replicas.js (versión por defecto, piezas de al_noche/opciones_al.js) durante RED_MS ms
//       (mitad reposo, mitad con un olor en los receptores de un glomérulo). Cada motor corre en un proceso hijo aparte (uno detrás de otro, por memoria);
//       se compara la huella (sha256) de todos los disparos (neurona e instante en orden) y de los voltajes finales de todas las neuronas.
//       Se hace dos veces: la red de uso y la red con las Full como en la prueba 30 (R 630, A × 0,5, B 10 %, F, bajón 4,6).
'use strict'
const fs = require('fs'), zlib = require('zlib'), path = require('path'), crypto = require('crypto'), cp = require('child_process')
const REAL = '~/jarvis-hud/lab/motor/flybrain-real.js', COPIA = process.env.MOTOR_COPIA || path.join(__dirname, 'flybrain-real.js'), ML = '~/jarvis-hud/lab/motor/'
const P30 = '~/jarvis-hud/fly/fusion/ln/full_prueba30.js'
const ab = f => { const b = zlib.gunzipSync(fs.readFileSync(f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) }
const ENV = process.env

// ======================================================================= (b) proceso hijo: un trozo de red con UN motor
if (ENV.IGUALDAD_HIJO) { redHijo(ENV.IGUALDAD_HIJO, ENV.IGUALDAD_VARIANTE || 'uso', +(ENV.RED_MS || 500)); return }

let fallos = 0
const mal = msg => { fallos++; console.log('  ✗ ' + msg) }
const iguales = (a, b) => a.length === b.length && a.every((x, k) => Object.is(x, b[k]))

// ======================================================================= (a) FULL AISLADA
function parteFull() {
  console.log('(a) FULL AISLADA (neurona 7178, lLN2F_b)')
  // el banco de la prueba 30 tal cual, con cada motor: se sustituye en la caché de require el motor real por la copia
  const correReal = require(P30).corre
  delete require.cache[require.resolve(P30)]
  const guarda = require.cache[require.resolve(REAL)]
  require.cache[require.resolve(REAL)] = { id: REAL, filename: REAL, loaded: true, exports: require(COPIA) }
  const correCopia = require(P30).corre
  require.cache[require.resolve(REAL)] = guarda; delete require.cache[require.resolve(P30)]
  if (correReal === correCopia) throw new Error('no se ha cargado el banco dos veces')
  const casos = [['sin ruido', {}], ['ruido prueba 30 (τ 80 ms, 4,9 pA) semilla 1', { SIG: 4.9, TAUI: 80, semilla: 1 }], ['ídem semilla 2', { SIG: 4.9, TAUI: 80, semilla: 2 }],
    ['ídem semilla 3', { SIG: 4.9, TAUI: 80, semilla: 3 }], ['umbral −38 con ruido', { SIG: 4.9, TAUI: 80, DIST: 25 }], ['sin bajón', { BAJON: 0, SIG: 4.9, TAUI: 80 }],
    ['sin A ni C', { quitar: ['A', 'C'], SIG: 4.9, TAUI: 80 }], ['A × 0,3', { AX: 0.3 }]]
  // banco de la prueba 31 (ln/full_prueba31.js = corre de la prueba 30 con umbral base de −43 a −27, ruido 4,9 pA y 80 ms): unos cuantos umbrales y semillas
  for (const U of [-43, -36, -33, -29, -27]) for (const semilla of [1, 2]) casos.push([`prueba 31 · umbral ${U} semilla ${semilla}`, { DIST: U + 63, SIG: 4.9, TAUI: 80, semilla }])
  casos.push(['prueba 31 · umbral −35 sin ruido', { DIST: 28 }])
  for (const [nom, o] of casos) { const r = correReal(o), c = correCopia(o), okT = iguales(r.T, c.T), okV = iguales(r.vs, c.vs)
    if (okT && okV) console.log(`  ✓ prueba 30 · ${nom}: ${r.T.length} disparos y ${r.vs.length} voltajes del soma idénticos`)
    else mal(`prueba 30 · ${nom}: disparos ${okT ? 'iguales' : `DISTINTOS (${r.T.length} / ${c.T.length})`} · voltajes ${okV ? 'iguales' : 'DISTINTOS'}`) }
  // pruebas directas: la Full con cada combinación de opciones, comparando cada ms v, vZona, v2 y la adaptación
  const mR = require(REAL), mC = require(COPIA)
  const M = mR.leerMembrana(ab(ML + 'membrana2-fusion.bin.gz')), AD = mR.leerAdapt(ab(ML + 'adapt-fusion.bin.gz')), i = 7178
  const adFull = (ax = 0.5) => { const ad = {}; for (const m of ['A', 'B', 'C', 'D', 'E']) if (AD[m]) { const o = { ...AD[m] }; for (const k of Object.keys(o)) if (o[k] && o[k].length) o[k] = [o[k][i]]; ad[m] = o }
    ad.B.rho = [ad.B.rho[0] * 0.1]; ad.A.rho = [ad.A.rho[0] * ax]; ad.F = { ka: [5.5], p: 0.1 }; return ad }
  const mem = (dos = true, n = 1) => { const r = x => new Array(n).fill(x); return dos ? { R: r(630), C: r(M.C[i]), V0: r(-63), dist: r(23), C2: r(M.C2[i]), tau: r(M.tau[i]) } : { R: r(630), C: r(M.C[i] + M.C2[i]), V0: r(-63), dist: r(23) } }
  const disp = (huella = 1.5, bajon = 4.6) => ({ tRef: new Float32Array([0]), huella: new Float32Array([huella]), reinicio: new Float32Array([0]), bajon: new Float32Array([bajon]) })
  const directos = [
    ['como la prueba 30 (soma aparte, bajón, A–F)', () => [mem(), null, { dt: 0.05, adapt: adFull(), propia: { I: [0], enResto: [0] }, disparo: disp() }]],
    ['sin opción disparo (sin soma aparte)', () => [mem(), null, { dt: 0.05, adapt: adFull() }]],
    ['sin adaptación', () => [mem(), null, { dt: 0.05, disparo: disp() }]],
    ['una sola parte', () => [mem(false), null, { dt: 0.05, adapt: adFull(), disparo: disp() }]],
    ['huella sin bajón, con reinicio 6 mV', () => [mem(), null, { dt: 0.05, adapt: adFull(), disparo: { tRef: new Float32Array([0]), huella: new Float32Array([1.5]), reinicio: new Float32Array([6]) } }]],
    ['disparo en el resto (enResto)', () => [mem(), null, { dt: 0.05, adapt: adFull(), propia: { I: [0], enResto: [1] }, disparo: disp() }]],
    ['dos neuronas: la 1 inhibe a la Full (inhibición como conductancia)', () => [mem(true, 2), { rowptr: new Uint32Array([0, 0, 1]), post: new Uint32Array([0]), w: new Int16Array([-8]) },
      { dt: 0.05, adapt: { ...adFull(), A: { ...adFull().A, rho: [adFull().A.rho[0], 0] }, B: { ...adFull().B, rho: [adFull().B.rho[0], 0] }, C: { ...adFull().C, c: [adFull().C.c[0], 0] }, D: { ...adFull().D, gamma: [adFull().D.gamma[0], 0] }, E: { ...adFull().E, rho: [adFull().E.rho[0], 0] }, F: { ka: [5.5, 0], p: 0.1 } },
        disparo: { tRef: new Float32Array([0, 0]), huella: new Float32Array([1.5, -1]), reinicio: new Float32Array([0, 0]), bajon: new Float32Array([4.6, 0]) }, inhibicion: { ECl: [-71, -71] } }]],
    ['opciones nuevas presentes pero sin efecto (segmento con C = 0, registro activo)', () => [mem(), null, { dt: 0.05, adapt: adFull(), propia: { I: [0], enResto: [0] }, disparo: disp(), segmento: { C: [0], g: [1], tau: 'neurona', referencia: 'cercana' } }]],
  ]
  for (const [nom, cfg] of directos) {
    const corre = mod => { const [m, con, o] = cfg(); const b = mod.createBrainReal(m, con, o), out = [], ts = []; if (b.grabar) b.grabar(0, 7); b.onSpike((n, t) => ts.push(n, t))
      for (let q = 0; q < 6000; q++) { const pa = q < 500 ? 0 : q < 4500 ? 50 + 10 * Math.sin(q / 37) : -20; b.setCurrent(0, pa); if (b.N > 1 && q % 40 === 0 && q > 600) b.disparar(1); b.run(1)
        const a = b.adaptacion(0); out.push(b.v(0), b.vZona(0), b.v2(0), a.calcio, a.x, a.subeUmbral_mV, a.subeF_mV, a.sodio) }
      return { out, ts } }
    const r = corre(mR), c = corre(mC)
    if (iguales(r.out, c.out) && iguales(r.ts, c.ts)) console.log(`  ✓ directa · ${nom}: ${r.ts.length / 2} disparos; 6000 ms × (v, vZona, v2, adaptación) idénticos`)
    else mal(`directa · ${nom}: DISTINTA`) }
}

// ======================================================================= (b) TROZO DE RED (padre: lanza los dos hijos y compara)
function parteRed() {
  const ms = +(ENV.RED_MS || 500)
  console.log(`(b) TROZO DE RED: lóbulo antenal de al_noche/replicas.js (por defecto), ${ms} ms (mitad reposo, mitad olor)`)
  for (const variante of ['uso', 'full30']) {
    const res = {}
    for (const [nom, mot] of [['real', REAL], ['copia', COPIA]]) {
      const t0 = Date.now(), s = cp.spawnSync(process.execPath, [__filename], { env: { PATH: ENV.PATH, HOME: ENV.HOME, IGUALDAD_HIJO: mot, IGUALDAD_VARIANTE: variante, RED_MS: String(ms) }, encoding: 'utf8', maxBuffer: 1 << 26 })
      if (s.status !== 0) { mal(`red ${variante} con el motor ${nom}: el proceso falló (${s.status}) ${(s.stderr || '').slice(-500)}`); res[nom] = null; continue }
      res[nom] = JSON.parse(s.stdout.trim().split('\n').pop()); res[nom].seg = ((Date.now() - t0) / 1000).toFixed(0) }
    const r = res.real, c = res.copia; if (!r || !c) continue
    const ok = r.hashDisparos === c.hashDisparos && r.hashV === c.hashV && r.disparos === c.disparos
    const txt = `red ${variante} (${r.n} neuronas, ${r.disparos} disparos; Full 7178: ${r.full}; ${r.seg} s / ${c.seg} s, memoria ${r.memMB} MB)`
    if (ok) console.log(`  ✓ ${txt}: disparos y voltajes finales idénticos (sha256 ${r.hashDisparos.slice(0, 12)}…)`)
    else mal(`${txt}: DISTINTA (disparos ${r.disparos} / ${c.disparos})`) }
}

function redHijo(motor, variante, ms) {
  const { createBrainReal, leerMembrana, leerAdapt } = require(motor)
  const F0 = '~/jarvis-hud/fly/fusion', SAL = F0 + '/salida/'
  const partir = l => { if (!l.includes('"')) return l.split(','); const o = []; let c = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(c); c = '' } else c += ch } o.push(c); return o }
  const clase = new Map(); { const t = zlib.gunzipSync(fs.readFileSync(F0 + '/../codex/fafb-v783/classification-fafb-v783.csv.gz')).toString().split('\n'), h = t[0].split(','); const ir = h.indexOf('root_id'), ic = h.indexOf('class'); for (let k = 1; k < t.length; k++) { const c = t[k].split(','); clase.set(c[ir], c[ic]) } }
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
  const AL = require(F0 + '/al_noche/opciones_al.js')({ sub, cl, tx, tp, pos, N, glo, completo: false }, {})   // ENV vacío: las piezas aplicadas, sin diagnósticos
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

// ======================================================================= principal
const t0 = Date.now()
console.log(`COMPROBACIÓN DE IGUALDAD · copia ${COPIA} frente al motor real ${REAL}`)
if (ENV.SOLO !== 'red') parteFull()
if (ENV.SOLO !== 'full') parteRed()
console.log(`(${((Date.now() - t0) / 1000).toFixed(0)} s)`)
console.log(fallos ? `IGUALDAD_FALLA (${fallos} diferencias)` : 'IGUALDAD_OK')
process.exitCode = fallos ? 1 : 0
