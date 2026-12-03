// banco/m3b/red.js — UN MODELO DEL CONTRATO EN LA COPIA DE LA RED (misión 3 bis, 0.6; técnico, 04/12/2026; MISION §5.1).
// La red se construye EXACTAMENTE como hasta ahora (construirRed de entrega/full-v2/integrar.js: datos de motor2/datos_red/ y lab/motor/*.gz,
// solo lectura; motor = motor2/flybrain-real.js con su gancho full2, que NO cambia). Solo cambia quién hace de Full:
//   · un modelo del contrato: o.full2 = { idx: las 4 lLN2F_b, modulo: contrato.gancho(modelo) } y la corriente propia de la red a 0 en ellas
//     (la misma regla para todos los modelos: la corriente propia es de la neurona genérica, no del modelo);
//   · un modelo con nativoRed (ln-generica): nada; las Full se quedan con la neurona del motor.
// Se comprueba al acabar de configurar que no ha cambiado nada de ninguna neurona que no sea Full (comprobarSoloFull de integrar.js).
// Protocolo genérico de TRAMOS: [{ ms, olor_extra_Hz: null | Hz }] (con olor: cada glomérulo a su espontánea + olor_extra_Hz, como hacía
// integrar.js; sin olor: la espontánea). Los protocolos del examen (X4, A2-grad…) los escribe el examen; la PUERTA (puerta.js) se exige aquí.
// Uso como módulo: R.simularRed({ modelo, semilla, tramos, bloque, configurarOriginal })  (configurarOriginal: solo para la prueba de igualdad)
// Uso por la cola: banco/turno.sh banco/m3b/red.js MODELO=modelos/x SEMILLA=n TRAMOS='[{"ms":300}]' BLOQUE=andamiaje [LOCAL=1]
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..')
const HU = require(path.join(EQ, 'banco', 'huella.js'))
const I = require(path.join(EQ, 'entrega', 'full-v2', 'integrar.js'))   // construirRed y comprobaciones (código de la red; no se cambia)
const C = require(path.join(__dirname, 'contrato.js')), PU = require(path.join(__dirname, 'puerta.js'))
const MOTOR = path.join(EQ, 'motor2', 'flybrain-real.js')

function simularRed({ modelo, semilla, tramos, bloque = 'andamiaje', dtSub = null, configurarOriginal = null, grabarV = true }) {
  PU.exigir({ bloque, semillas: [semilla], modelo: modelo ? modelo.info : { nombre: 'original', control: true }, maquina: HU.maquina() })
  const red = I.construirRed(MOTOR)
  const { o, n, sub, tp, membrana } = red
  o.seed = semilla
  const fullK = red.fullTodas.filter(k => /lLN2F_b/.test(tp[sub[k]]))
  const foto = I.fotoNoFull(red), clavesAntes = I.fotoOpciones(o), info = {}
  let gancho = null
  if (configurarOriginal) configurarOriginal({ n, fullK, k7178: red.k7178, membrana, o, equipo: EQ, info })   // prueba de igualdad: el gancho de siempre
  else if (!modelo.info.nativo_red) {
    for (const k of fullK) o.propia.I[k] = 0
    gancho = C.gancho(modelo, { dtSub, celulas: fullK.map(k => ({ indice_red: k, indice_cerebro: sub[k], tipo: tp[sub[k]].replace(/"/g, '') })) })
    o.full2 = { idx: fullK, param: null, modulo: gancho }
  }
  const tocadas = I.comprobarSoloFull(red, foto, clavesAntes, fullK)
  const { createBrainReal } = require(MOTOR)
  const b = createBrainReal(membrana, { rowptr: red.rowptr, post: Uint32Array.from(red.post), w: Int16Array.from(red.w) }, o)
  red.post = red.w = null
  const esF = new Map(fullK.map((k, q) => [k, q])), T = fullK.map(() => [])
  const clsK = Uint8Array.from(sub, i => (red.cl[i] === 'ALPN' ? 1 : red.cl[i] === 'ALLN' ? 2 : red.cl[i] === 'olfactory' ? 3 : 0))
  for (const k of red.fullTodas) if (clsK[k] === 2) clsK[k] = 4
  const total = tramos.reduce((s, t) => s + t.ms, 0), NB = Math.ceil(total / 10), H = { 1: new Float64Array(NB), 2: new Float64Array(NB), 3: new Float64Array(NB) }
  b.onSpike((i, t) => { const q = esF.get(i); if (q !== undefined) T[q].push(+t.toFixed(3)); const c = clsK[i]; if (c >= 1 && c <= 3) { const j = Math.floor(t / 10); if (j < NB) H[c][j]++ } })
  const conE = new Set(red.entrada.idx), gr = {}
  for (let k = 0; k < n; k++) if (red.cl[sub[k]] === 'olfactory' && conE.has(k)) (gr[red.glo(k)] = gr[red.glo(k)] || []).push(k)
  const hzE = new Map(red.espSub.idx.map((k, q) => [k, red.espSub.hz[q]]))
  let conEntrada = false
  const hv = crypto.createHash('sha256'), V = fullK.map(() => []), buf = new Float64Array(fullK.length)
  const marcas = []
  for (const tr of tramos) {
    marcas.push({ desde_ms: +b.t.toFixed(3), ...tr })
    if (tr.olor_extra_Hz != null) {
      if (!conEntrada) { for (const [g, ks] of Object.entries(gr)) b.setInput('o_' + g, ks, 0); conEntrada = true }
      for (const [g, ks] of Object.entries(gr)) b.setRate('o_' + g, (hzE.get(ks[0]) || 8) + tr.olor_extra_Hz)
    } else if (conEntrada) for (const g of Object.keys(gr)) b.setRate('o_' + g, 0)
    for (let q = 0; q < Math.round(tr.ms); q++) {
      b.run(1)
      fullK.forEach((k, j) => { buf[j] = b.v(k); if (grabarV) V[j].push(+buf[j].toFixed(3)) })
      hv.update(Buffer.from(buf.buffer))
    }
  }
  const pobN = c => { let m = 0; for (let k = 0; k < n; k++) if (clsK[k] === c) m++; return m }
  const hist = {}; for (const [c, nom] of [[1, 'PN'], [2, 'LN_no_Full'], [3, 'ORN']]) { const m = pobN(c); hist[nom] = Array.from(H[c], x => +(x / m / 0.01).toFixed(3)) }
  return { modelo: modelo ? modelo.info.nombre : 'gancho original', semilla, bloque, tramos: marcas, opciones_red_cambiadas: tocadas, info,
    version_poblacion: gancho && gancho.poblacion ? gancho.poblacion.version : null,
    full: fullK.map((k, q) => ({ k, indice_cerebro: sub[k], tipo: tp[sub[k]].replace(/"/g, ''), ts: T[q] })), v_full_1ms: grabarV ? V : null,
    sha256_v_full_1ms: hv.digest('hex'), hist_10ms: hist, sha_motor: crypto.createHash('sha256').update(fs.readFileSync(MOTOR)).digest('hex') }
}

function principal() {
  const env = process.env
  const modelo = C.cargarModelo(env.MODELO), S = +(env.SEMILLA ?? 1), tramos = JSON.parse(env.TRAMOS || '[{"ms":300}]')
  const t0 = process.cpuUsage(), w0 = Date.now()
  const res = simularRed({ modelo, semilla: S, tramos, bloque: env.BLOQUE || 'andamiaje' })
  const cpu = process.cpuUsage(t0)
  Object.assign(res, { modelo_info: modelo.info, segundos_cpu: (cpu.user + cpu.system) / 1e6, segundos_reloj: (Date.now() - w0) / 1000, memMB: Math.round(process.memoryUsage().rss / 1048576) })
  const corrida = env.CORRIDA || new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-')
  const etq = HU.anotar(res, { enNombre: ['MODELO', 'SEMILLA', 'BLOQUE', 'TRAMOS'] })
  const nom = `red_${modelo.info.nombre}_${env.BLOQUE || 'andamiaje'}_s${S}_${PU.tipoSemilla(S)}${etq}_${corrida}.json`
  const dir = path.join(EQ, 'banco', 'resultados', 'm3b'); fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, nom), JSON.stringify(res))
  console.log('MANIFIESTO ' + JSON.stringify({ semillas: [S], modelo: modelo.info.carpeta, bloque: env.BLOQUE || 'andamiaje', maquina: res.huella.maquina }))
  console.log('ESCRITO m3b/' + nom + ' ' + JSON.stringify(res.full.map(f => f.ts.length)) + ' sha ' + res.sha256_v_full_1ms.slice(0, 16))
}

module.exports = { simularRed }
if (require.main === module) principal()
