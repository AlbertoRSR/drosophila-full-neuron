// entrega/full-v2/integrar.js — ENCHUFA UN CANDIDATO DE FULL EN LA COPIA DE LA RED (técnico, 26/11/2026; misión 2,
// MISION §1.3.1 y roles/tecnico.md §3). Cambia SOLO la configuración de las Full; la red no se toca:
//   red = copia de motor2/pruebas/red_tasas.js (misma construcción; datos de motor2/datos_red/ y lab/motor/*.gz, solo
//   lectura), motor = motor2/flybrain-real.js (copia del motor real con el gancho full2). al_noche/ NO se toca.
// Protocolo X4 (MISION §1.1 A): 2 s de reposo + olor (todos los glomérulos a su espontánea + 62 Hz) durante OLOR_MS.
//
// UN CANDIDATO es una carpeta con:
//   full.js          module.exports = { nombre, tipo: 'ninguno' | 'umbral' | 'full2', configurar(red, parametros) }
//                    configurar() solo puede tocar las neuronas de red.fullK (las Full); se comprueba al acabar.
//   parametros.json  { "valores": {...}, "origen": {...} } (cada número con su origen 🟢/🟡/⚪)
// Referencias listas: entrega/full-v2/candidatos/red-actual (la Full actual de la red) y candidatos/fase1.
//
// Uso (siempre por la cola):
//   banco/turno.sh entrega/full-v2/integrar.js CANDIDATO=entrega/full-v2/candidatos/fase1 SEMILLA=12345 [OLOR_MS=1000]
//   Opciones (apagadas por defecto): FULL_TIPOS=b → el candidato solo en las lLN2F_b (las lLN2F_a se quedan como LN
//   de la red; pregunta 3 de la tanda 1). Por defecto, en las 8 Full (lLN2F_a y lLN2F_b), como la red actual.
// Salida: banco/resultados/integrar_<nombre>_o<OLOR_MS>_s<SEMILLA>[_opc-<otras variables>]_<CORRIDA>.json (huella: banco/huella.js), MISMO formato que banco/m2/x4_ref.js
//   (tiempos de disparo de las Full, histograma de PN / LN sin Full / ORN cada 10 ms, V de la 7178 con olor) + candidato.
'use strict'
const fs = require('fs'), zlib = require('zlib'), path = require('path'), crypto = require('crypto')
const HU = require(path.join(__dirname, '..', '..', 'banco', 'huella.js'))   // misión 3 (0.2): huella de código, datos y entorno

const EQUIPO = path.join(__dirname, '..', '..')
const ML = '~/jarvis-hud/lab/motor/'               // datos del motor real (solo lectura de los .gz)
const DR = path.join(EQUIPO, 'motor2', 'datos_red') + '/'      // copias de la red (motor2/datos_red/LEEME.txt)
const MOTOR = path.join(EQUIPO, 'motor2', 'flybrain-real.js')  // copia del motor con el gancho full2

const leerGz = f => {
  const b = zlib.gunzipSync(fs.readFileSync(f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)
}
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')

/** Parte una línea CSV respetando comillas. */
function partirCsv(l) {
  if (!l.includes('"')) return l.split(',')
  const o = []; let c = '', q = false
  for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(c); c = '' } else c += ch }
  o.push(c); return o
}

/** Construye la red del lóbulo antenal EXACTAMENTE como motor2/pruebas/red_tasas.js (variante «uso»). */
function construirRed(motor) {
  const { leerMembrana, leerAdapt } = require(motor)
  const clase = new Map()
  {
    const t = zlib.gunzipSync(fs.readFileSync(DR + 'classification-fafb-v783.csv.gz')).toString().split('\n')
    const h = t[0].split(','), ir = h.indexOf('root_id'), ic = h.indexOf('class')
    for (let k = 1; k < t.length; k++) { const c = t[k].split(','); clase.set(c[ir], c[ic]) }
  }
  const filas = zlib.gunzipSync(fs.readFileSync(DR + 'neuronas_fusion.csv.gz')).toString().trim().split('\n')
  const h = filas[0].split(','), cl = [], tx = [], tp = []
  for (let k = 1; k < filas.length; k++) {
    const c = partirCsv(filas[k]), ix = +c[h.indexOf('indice')]
    cl[ix] = clase.get(c[h.indexOf('root_id_fafb')]) || ''; tx[ix] = c[h.indexOf('transmisor')]; tp[ix] = c[h.indexOf('tipo')]
  }
  clase.clear()
  const sub = []; cl.forEach((c, i) => { if (c === 'olfactory' || c === 'ALPN' || c === 'ALLN') sub.push(i) })
  const pos = new Map(sub.map((i, k) => [i, k])), n = sub.length
  // conectoma del subconjunto (filas CSR)
  const rowptr = new Uint32Array(n + 1), post = [], w = []
  {
    const con = leerGz(ML + 'conectoma-fusion.bin.gz'), u = new Uint32Array(con, 0, 3), N = u[1]
    const RP = new Uint32Array(con, 12, N + 1), PO = new Uint32Array(con, 12 + (N + 1) * 4, u[2])
    const W = new Int16Array(con, 12 + (N + 1) * 4 + u[2] * 4, u[2])
    sub.forEach((j, k) => {
      for (let e = RP[j]; e < RP[j + 1]; e++) if (pos.has(PO[e])) { post.push(pos.get(PO[e])); w.push(W[e]) }
      rowptr[k + 1] = post.length
    })
  }
  const sinCorte = process.env.SIN_CORTE_FULL === '1' ? anadirSinCorte(sub, pos, cl, rowptr, post, w) : null   // P2-74 (apagado sin la variable)
  const M = leerMembrana(leerGz(ML + 'membrana2-fusion.bin.gz')), A = leerAdapt(leerGz(ML + 'adapt-fusion.bin.gz'))
  const sel = a => Float32Array.from(sub, i => a[i])
  const ad = {}
  for (const [k, v] of Object.entries(A)) {
    ad[k] = { ...v }; for (const q of ['rho', 'c', 'gamma']) if (v[q] && v[q].length) ad[k][q] = sel(v[q])
  }
  // entrada de los receptores (ORN)
  const E = leerGz(ML + 'entrada-fusion.bin.gz'), dv = new DataView(E), ne = dv.getUint32(4, true), nf = dv.getUint32(8, true)
  const Ef = new Float32Array(E.slice(20, 20 + 4 * nf)), Ei = new Int32Array(E.slice(20 + 4 * nf, 20 + 4 * nf + 4 * ne))
  const EI = new Float32Array(E.slice(20 + 4 * nf + 4 * ne))
  const fila = new Map([...Ei].map((i, r) => [i, r])), orn = sub.filter(i => cl[i] === 'olfactory' && fila.has(i))
  const entrada = { dt: 0.1, ruido: 1.5, f: [...Ef], idx: orn.map(i => pos.get(i)),
    I: orn.flatMap(i => [...EI.slice(fila.get(i) * nf, fila.get(i) * nf + nf)]) }
  const esp = JSON.parse(fs.readFileSync(ML + 'espontanea-fusion.json')), espSub = { idx: [], hz: [] }
  esp.idx.forEach((i, k) => { if (pos.has(i)) { espSub.idx.push(pos.get(i)); espSub.hz.push(esp.hz[k]) } })
  // uniones eléctricas
  const G = (() => {
    const b = leerGz(ML + 'electricas-fusion.bin.gz'), d = new DataView(b), m = d.getUint32(4, true)
    const v = (T, k) => new T(b.slice(8 + 4 * m * k, 8 + 4 * m * (k + 1)))
    const gi = v(Uint32Array, 0), gj = v(Uint32Array, 1), ga = v(Float32Array, 2), gb = v(Float32Array, 3)
    const o = { i: [], j: [], gAlta: [], gBaja: [] }
    for (let k = 0; k < m; k++) if (pos.has(gi[k]) && pos.has(gj[k])) {
      o.i.push(pos.get(gi[k])); o.j.push(pos.get(gj[k])); o.gAlta.push(ga[k]); o.gBaja.push(gb[k])
    }
    return o
  })()
  const P = leerGz(ML + 'propia-fusion.bin.gz'), PN_ = new DataView(P).getUint32(4, true)
  const PI = new Float32Array(P.slice(8, 8 + 4 * PN_)), PR = new Uint8Array(P, 8 + 4 * PN_, PN_)
  const propia = { I: sel(PI), enResto: Uint8Array.from(sub, i => PR[i]) }
  const inhibicion = {
    ECl: Float32Array.from(sub, i => (cl[i] === 'ALPN' ? -65 : cl[i] === 'ALLN' ? -71 : -70)),
    gabaB: { pre: Uint8Array.from(sub, i => (tx[i] === 'gaba' ? 1 : 0)),
      post: Uint8Array.from(sub, i => (cl[i] === 'ALPN' ? 1 : 0)) },
  }
  const glo = k => {
    const t = tp[sub[k]] || ''
    return cl[sub[k]] === 'olfactory' ? t.replace(/^"?ORN_/, '') : t.replace(/^"/, '').split('_')[0]
  }
  const AL = require(DR + 'opciones_al.js')({ sub, cl, tx, tp, pos, N: cl.length, glo, completo: false }, {})   // ENV vacío
  const membrana = { R: sel(M.R), C: sel(M.C), C2: sel(M.C2), tau: sel(M.tau), V0: sel(M.V0), dist: sel(M.dist) }
  const o = {
    dt: 0.1,
    clases: Uint8Array.from(sub, i => (cl[i] === 'olfactory' ? 1 : cl[i] === 'ALPN' ? 2 : cl[i] === 'ALLN' ? 4 : 0)),
    electricas: G, adapt: ad, propia,
    presinaptica: { tau: 25, ref: 4.6, suelo: 0.07, minLN: 1,
      excluir: Uint8Array.from(sub, i => (tp[i] === 'ORN_V' ? 1 : 0)) },
    parcheLNPN: 1, entrada, espontanea: espSub, cansancio: 'dos_poblaciones', cansancioLN: { f: 0.75, tau: 1566 },
    inhibicion,
  }
  AL.aplicar(o)
  // misión 3 (0.2): las CANS_LN_* se aplican aquí, ANTES de la foto de opciones; se devuelven para que salgan en info
  const porEntorno = Object.fromEntries(['CANS_LN_SUELO', 'CANS_LN_TAU', 'CANS_LN_F', 'SIN_CORTE_FULL']
    .filter(k => process.env[k] !== undefined).map(k => [k, process.env[k]]))
  if (process.env.CANS_LN_SUELO) o.cansancioLN = { ...o.cansancioLN, suelo: +process.env.CANS_LN_SUELO }   // P2-62 (apagado sin la variable)
  if (process.env.CANS_LN_TAU) o.cansancioLN = { ...o.cansancioLN, tau: +process.env.CANS_LN_TAU }   // P2-68: τ (ms) del cansancio receptor→LN (por defecto 1566)
  if (process.env.CANS_LN_F) o.cansancioLN = { ...o.cansancioLN, f: +process.env.CANS_LN_F }   // P2-68: f (por defecto 0,75)
  const fullTodas = sub.map((i, k) => (/^"?lLN2F_[ab]$/.test(tp[i]) ? k : -1)).filter(k => k >= 0)
  return { sub, cl, tp, n, glo, rowptr, post, w, membrana, o, entrada, espSub, fullTodas, k7178: pos.get(7178), sinCorte, porEntorno }
}

/** SIN_CORTE_FULL (P2-74; informes/biologia-meseta.md H1): añade EN SU SITIO (al final de la fila de cada presináptica) las parejas de 1–4 sinapsis
 *  hacia las lLN2F_b que el conectoma de uso (≥ 5) corta, con su peso tal cual (mismo peso por sinapsis). Lista: motor2/datos_red/sin_corte_fullb.json
 *  (motor2/datos_red/extraer_sin_corte.js, del conectoma completo). Modifica rowptr, post y w en el sitio; devuelve el recuento por clase y destino. */
function anadirSinCorte(sub, pos, cl, rowptr, post, w) {
  const L = JSON.parse(fs.readFileSync(path.join(EQUIPO, 'motor2', 'datos_red', 'sin_corte_fullb.json'), 'utf8')).parejas, n = sub.length
  const extra = Array.from({ length: n }, () => []), cuenta = {}
  for (const [j, i, wt] of L) { if (!pos.has(j) || !pos.has(i)) continue; extra[pos.get(j)].push(pos.get(i), wt)
    const c = (cuenta[i] = cuenta[i] || {}); c[cl[j]] = c[cl[j]] || [0, 0]; c[cl[j]][0]++; c[cl[j]][1] += wt }
  const P = [], Wn = [], R = new Uint32Array(n + 1)
  for (let k = 0; k < n; k++) { for (let e = rowptr[k]; e < rowptr[k + 1]; e++) { P.push(post[e]); Wn.push(w[e]) }
    for (let q = 0; q < extra[k].length; q += 2) { P.push(extra[k][q]); Wn.push(extra[k][q + 1]) } R[k + 1] = P.length }
  post.length = 0; w.length = 0; for (let q = 0; q < P.length; q++) { post.push(P[q]); w.push(Wn[q]) }; rowptr.set(R)
  return cuenta
}

/** Carga el candidato (full.js + parametros.json) de una carpeta. */
function cargarCandidato(dir) {
  const abs = path.isAbsolute(dir) ? dir : path.join(EQUIPO, dir)
  const fFull = path.join(abs, 'full.js'), fPar = path.join(abs, 'parametros.json')
  const mod = require(fFull), par = JSON.parse(fs.readFileSync(fPar, 'utf8'))
  if (typeof mod.configurar !== 'function') throw new Error(`integrar: ${fFull} no exporta configurar(red, parametros)`)
  if (!['ninguno', 'umbral', 'full2'].includes(mod.tipo)) throw new Error(`integrar: tipo no válido «${mod.tipo}»`)
  return { mod, par, info: { carpeta: path.relative(EQUIPO, abs).split(path.sep).join('/'), nombre: path.basename(abs), nombre_modulo: mod.nombre || null, tipo: mod.tipo,   // nombre = la CARPETA (variantes con el mismo full.js)
    sha_full: sha(fFull), sha_parametros: sha(fPar) } }
}

/** Copia de los datos por neurona que el candidato NO puede tocar fuera de las Full (para comprobarlo después). */
function fotoNoFull(red) {
  const f = {}; for (const [k, a] of Object.entries(red.membrana)) f['membrana.' + k] = Float32Array.from(a)
  f['propia.I'] = Float32Array.from(red.o.propia.I); return f
}

/** Comprueba que el candidato solo ha cambiado neuronas Full; devuelve qué opciones globales de la red tocó. */
function comprobarSoloFull(red, foto, clavesAntes, fullK) {
  const esF = new Set(fullK), ahora = { 'propia.I': red.o.propia.I }
  for (const [k, a] of Object.entries(red.membrana)) ahora['membrana.' + k] = a
  for (const [nom, a] of Object.entries(foto)) for (let k = 0; k < a.length; k++)
    if (!esF.has(k) && !Object.is(a[k], ahora[nom][k]))
      throw new Error(`integrar: el candidato cambió ${nom} de la neurona ${k}, que no es Full`)
  const cambiadas = Object.keys(red.o).filter(k => clavesAntes.o[k] !== red.o[k])   // opciones sustituidas (se informan)
  for (const [k, v] of Object.entries(red.o.adapt || {}))
    if (clavesAntes.adapt[k] !== Object.keys(v).join(',')) cambiadas.push(`adapt.${k} (${Object.keys(v).join(',')})`)
  return cambiadas
}

/** Huella de las opciones de la red antes del candidato (referencias y claves de adapt). */
function fotoOpciones(o) {
  const ad = Object.fromEntries(Object.entries(o.adapt || {}).map(([k, v]) => [k, Object.keys(v).join(',')]))
  return { o: { ...o }, adapt: ad }
}

/** PN uniglomerulares con receptores, con la definición de la batería (al_noche/replicas.js: esUni y sinapsis de ORN > 0; n = 230). */
function pnUniglomerulares(red) {
  const { sub, cl, tp, n, rowptr, post, w } = red, sinORN = new Float64Array(n)
  for (let kk = 0; kk < n; kk++) if (cl[sub[kk]] === 'olfactory') for (let e = rowptr[kk]; e < rowptr[kk + 1]; e++) sinORN[post[e]] += w[e]
  const esUni = k => /^"?[DV][ACLMP]?[0-9]?[a-z]*_/.test(tp[sub[k]]) && !/\+/.test(tp[sub[k]]) && !/^"?VP/.test(tp[sub[k]])
    && !/_vPN/.test(tp[sub[k]])   // copiada de replicas.js (esUni)
  const ks = []; for (let k = 0; k < n; k++) if (cl[sub[k]] === 'ALPN' && esUni(k) && sinORN[k] > 0) ks.push(k)
  return ks
}

/** Tasa máxima con ventana de Hanning de 150 ms (como red_candidato.js; S6E). */
function picoHanning(ts, a, z) {
  let pico = 0
  for (let t = a; t <= z; t += 1) {
    let s = 0; for (const x of ts) { const d = x - t; if (Math.abs(d) < 75) s += 0.5 * (1 + Math.cos(Math.PI * d / 75)) }
    pico = Math.max(pico, s / 75 * 1000)
  }
  return pico
}

function principal() {
  const SEMILLA = +(process.env.SEMILLA || 12345), OL = +(process.env.OLOR_MS || 1000)
  const CANDIDATO = process.env.CANDIDATO || 'entrega/full-v2'
  const cand = cargarCandidato(CANDIDATO)
  const FULL_TIPOS = process.env.FULL_TIPOS || cand.mod.fullTipos || 'ab'   // el candidato puede fijar sus Full (la entrega: 'b'); la variable manda
  if (!['ab', 'b'].includes(FULL_TIPOS)) throw new Error('FULL_TIPOS=ab|b')
  const red = construirRed(MOTOR)
  const { o, n, sub, cl, tp, membrana } = red
  o.seed = SEMILLA   // mismo sitio que red_candidato.js / x4_ref.js
  const fullK = FULL_TIPOS === 'b' ? red.fullTodas.filter(k => /lLN2F_b/.test(tp[sub[k]])) : red.fullTodas
  const foto = fotoNoFull(red), clavesAntes = fotoOpciones(o)
  const info = {}
  cand.mod.configurar({ n, fullK, k7178: red.k7178, membrana, o, equipo: EQUIPO, info }, cand.par)
  const tocadas = comprobarSoloFull(red, foto, clavesAntes, fullK)
  const pnUni = pnUniglomerulares(red)   // antes de soltar post/w
  const { createBrainReal } = require(MOTOR)
  // K_LNEXC_FULL (P2-62/P2-67): pesos de las LN EXCITADORAS (peso > 0) hacia las lLN2F_b × x, como en banco/m2/a4_bateria.js; pesos en Float32.
  //   Solo aquí (no en construirRed: ingenieria/t1_red.js tiene su propio K_LNEXC). Sin la variable: Int16 y nada cambia.
  const KX = process.env.K_LNEXC_FULL ? +process.env.K_LNEXC_FULL : null
  if (KX !== null) { let ne = 0
    for (let kk = 0; kk < n; kk++) { if (cl[sub[kk]] !== 'ALLN') continue
      for (let e = red.rowptr[kk]; e < red.rowptr[kk + 1]; e++) if (red.w[e] > 0 && /^"?lLN2F_b"?$/.test(tp[sub[red.post[e]]])) { red.w[e] *= KX; ne++ } }
    info.K_LNEXC_FULL = { factor: KX, conexiones: ne } }
  const wArr = KX !== null ? Float32Array.from(red.w) : Int16Array.from(red.w)
  const b = createBrainReal(membrana, { rowptr: red.rowptr, post: Uint32Array.from(red.post), w: wArr }, o)
  red.post = red.w = null
  // ---- protocolo X4 y medida (igual que banco/m2/x4_ref.js) ----
  const esF = new Uint8Array(n)
  const clsK = Uint8Array.from(sub, i => (cl[i] === 'ALPN' ? 1 : cl[i] === 'ALLN' ? 2 : cl[i] === 'olfactory' ? 3 : 0))
  for (const k of red.fullTodas) { esF[k] = 1; if (clsK[k] === 2) clsK[k] = 4 }   // Full aparte de «LN sin Full»
  const NB = Math.ceil((2000 + OL) / 10), HN = ['', 'PN', 'LN_no_Full', 'ORN']
  const H = { PN: new Float64Array(NB), LN_no_Full: new Float64Array(NB), ORN: new Float64Array(NB) }
  const T = [], cnt = new Float64Array(n), cntO = new Float64Array(n), VK = []; let fase = 0
  b.onSpike((i, t) => {
    if (esF[i]) T.push(i, t)
    const c = clsK[i]; if (c >= 1 && c <= 3) { const q = Math.floor(t / 10); if (q < NB) H[HN[c]][q]++ }
    if (fase === 1 && t > 500) cnt[i]++; if (fase === 2) cntO[i]++
  })
  fase = 1; b.run(2000)   // reposo 2 s (se mide de 0,5 a 2 s)
  const conE = new Set(red.entrada.idx), gr = {}
  for (let k = 0; k < n; k++) if (cl[sub[k]] === 'olfactory' && conE.has(k)) (gr[red.glo(k)] = gr[red.glo(k)] || []).push(k)
  const hzE = new Map(red.espSub.idx.map((k, q) => [k, red.espSub.hz[q]]))
  for (const [g, ks] of Object.entries(gr)) b.setInput('o_' + g, ks, 0)
  fase = 2; const t0o = b.t
  for (const [g, ks] of Object.entries(gr)) b.setRate('o_' + g, (hzE.get(ks[0]) || 8) + 62)   // + 62 Hz (fase A de replicas.js)
  for (let q = 0; q < OL; q++) { b.run(1); VK.push(+b.v(red.k7178).toFixed(3)) }
  const full = red.fullTodas.map(k => {
    const ts = []; for (let q = 0; q < T.length; q += 2) if (T[q] === k) ts.push(+T[q + 1].toFixed(2))
    return { k, idx: sub[k], tipo: tp[sub[k]], es7178: k === red.k7178, con_candidato: fullK.includes(k), ts,
      reposo_Hz: ts.filter(t => t > 500 && t <= 2000).length / 1.5,
      olor_pico_Hz: +picoHanning(ts.filter(t => t > t0o - 75), t0o, t0o + OL).toFixed(2) }
  })
  const pob = f => {
    const ks = []; for (let k = 0; k < n; k++) if (f(k)) ks.push(k)
    return { n: ks.length, reposo_Hz: ks.reduce((s, k) => s + cnt[k], 0) / ks.length / 1.5,
      olor_Hz: ks.reduce((s, k) => s + cntO[k], 0) / ks.length / (OL / 1000) }
  }
  const pnUniHz = pnUni.map(k => cnt[k] / 1.5)   // reposo de 0,5 a 2 s, por neurona (medidas 2–4 de A4)
  const pobl = { PN: pob(k => clsK[k] === 1), LN_no_Full: pob(k => clsK[k] === 2), ORN: pob(k => clsK[k] === 3) }
  const hist = {}   // Hz por neurona, bins de 10 ms desde t = 0
  for (const [nm, h] of Object.entries(H)) hist[nm] = Array.from(h, x => +(x / pobl[nm].n / 0.01).toFixed(3))
  const corrida = process.env.CORRIDA || new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-')
  if (red.sinCorte) info.SIN_CORTE_FULL = red.sinCorte
  if (Object.keys(red.porEntorno).length) info.opciones_red_por_entorno = { ...red.porEntorno, cansancioLN: o.cansancioLN }
  const res = { cand: cand.info.nombre, candidato: cand.info, parametros: cand.par, info, opciones_red_cambiadas: tocadas,
    full_tipos: FULL_TIPOS, semilla: SEMILLA, olor_ms: OL, t_olor_ms: t0o, corrida, motor: path.relative(EQUIPO, MOTOR),
    variante: 'uso', script: 'entrega/full-v2/integrar.js', sha_script: sha(__filename), sha_motor: sha(MOTOR),
    full, v7178_olor_1ms: VK, poblaciones: pobl, pn_uni_reposo_Hz: pnUniHz,
    pn_uni_def: 'replicas.js: esUni y sinapsis de ORN > 0 (n = 230 en la red actual); Hz de 0,5 a 2 s', hist_10ms: hist, memMB: Math.round(process.memoryUsage().rss / 1048576) }
  const TIPO = process.env.TIPO || null   // misión 3: elegir | comprobar | montaje, en el nombre
  if (TIPO !== null && !['elegir', 'comprobar', 'montaje'].includes(TIPO)) throw new Error('integrar: TIPO=elegir|comprobar|montaje')
  const etq = HU.anotar(res, { enNombre: ['CANDIDATO', 'SEMILLA', 'OLOR_MS', 'TIPO'] })   // '' si no hay más opciones que las del nombre
  const nom = `integrar_${cand.info.nombre}_o${OL}_s${SEMILLA}${TIPO ? '_' + TIPO : ''}${etq}_${corrida}.json`
  fs.writeFileSync(path.join(EQUIPO, 'banco', 'resultados', nom), JSON.stringify(res))
  const declarado = { semillas: [SEMILLA], olor_ms: OL, candidato: cand.info, full_tipos: FULL_TIPOS }
  console.log('MANIFIESTO ' + JSON.stringify(declarado))
  const resumen = full.map(f => [f.tipo, f.ts.length, f.reposo_Hz, f.olor_pico_Hz])
  console.log('ESCRITO ' + nom + ' ' + JSON.stringify({ pobl, full: resumen }))
}

if (require.main === module) { const t0 = Date.now(); principal(); console.error('segundos', (Date.now() - t0) / 1000) }
module.exports = { construirRed, cargarCandidato, picoHanning, fotoNoFull, fotoOpciones, comprobarSoloFull, anadirSinCorte }   // las 3 últimas: para banco/m2/a4_bateria.js
