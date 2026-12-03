// banco/m3b/aislada.js — BANCO AISLADO DEL CONTRATO (misión 3 bis, 0.6; técnico, 04/12/2026; MISION §5).
// Simula UNA o varias células de un modelo del contrato (modelos/<nombre>/) fuera de la red, con un protocolo de TRAMOS:
//   protocolo = { nombre, bloque ('andamiaje' | 'ajuste' | 'B' | 'S' | 'N' | 'A' | 'R' …), dt (ms, por defecto 0,1 como la red), dtSub (null = el
//                 del modelo), registro (null | '3c' | 'salman' | texto), celulas ([{ indice_cerebro, tipo }], por defecto la 7178),
//                 grabar_cada_ms (muestreo del voltaje que se guarda; la huella sha256 es de TODOS los pasos),
//                 tramos: [{ ms, Iel (pA), gSello (nS), ESello (mV), ruido: null | { mediaE, sigmaE, mediaI, sigmaI, tau_ms, Ee, Ei } }] }
// EL RUIDO LO GENERA EL BANCO (banco/m3b/azar.js): en CADA paso y para CADA célula se sacan POR_PASO (2) normales, haya ruido o no y sea cual
// sea el modelo. Con ruido, ge y gi son dos procesos de Ornstein-Uhlenbeck (media, σ, τ) que se le pasan al modelo en ent.ruido (nS, con Ee/Ei);
// el banco no los recorta (pueden ser negativos si σ es grande frente a la media: lo decide quien escribe el protocolo).
// La PUERTA (banco/m3b/puerta.js) se comprueba al empezar: un bloque de comprobación no corre sin el examen congelado y, sobre un candidato,
// sin FASE=3 y la orden.
// Uso como módulo: const AI = require('banco/m3b/aislada.js'); AI.simular({ modelo: C.cargarModelo('modelos/x'), protocolo, semilla })
// Uso por la cola: banco/turno.sh banco/m3b/aislada.js MODELO=modelos/x PROTO=banco/m3b/protocolos/<p>.json SEMILLA=n [LOCAL=1]
//   → banco/resultados/m3b/aislada_<modelo>_<proto>_s<SEMILLA>_<elegir|comprobar>[_opc-…]_<CORRIDA>.json (con huella y maquina)
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..')
const HU = require(path.join(EQ, 'banco', 'huella.js'))   // primero: ve todas las lecturas
const C = require(path.join(__dirname, 'contrato.js')), A = require(path.join(__dirname, 'azar.js')), PU = require(path.join(__dirname, 'puerta.js'))

function simular({ modelo, protocolo: P, semilla, alPaso = null }) {
  if (!Number.isInteger(semilla)) throw new Error('aislada: semilla entera')
  PU.exigir({ bloque: P.bloque, semillas: [semilla], modelo: { ...modelo.info, carpeta: modelo.info.carpeta }, maquina: HU.maquina() })
  const dt = P.dt ?? 0.1, celulas = P.celulas || [{ indice_cerebro: 7178, tipo: 'lLN2F_b' }], n = celulas.length
  const conRuido = P.tramos.some(t => t.ruido)
  const opc = C.opcionesBanco({ dt, dtSub: P.dtSub ?? null, contexto: 'aislada', celulas, V0ref: celulas.map(() => P.V0ref ?? -63), conRuido })
  opc.registro = P.registro ?? null
  const pob = C.validarPoblacion(modelo.mod.crearPoblacion(celulas.map((_, q) => q), modelo.par, opc), n)
  const R = A.ruidoBanco(semilla, n)
  const cada = Math.max(1, Math.round((P.grabar_cada_ms ?? 1) / dt))
  const hv = crypto.createHash('sha256'), buf = new Float64Array(n)
  const sal = celulas.map(() => ({ v: [], disparos: [] }))
  const ents = celulas.map(() => ({ Iel: 0, Igap: 0, exc: null, inhI: 0, nCond: 0, cond: null, gSello: 0, ESello: 0, ruido: null }))
  const ous = celulas.map(() => ({ e: null, i: null, def: null })), ruidoObj = celulas.map(() => ({ ge: 0, gi: 0, Ee: 0, Ei: 0 }))
  let t = 0, paso = 0
  const tramos = []
  for (const T of P.tramos) {
    const m = Math.round(T.ms / dt); tramos.push({ desde_ms: +t.toFixed(6), ms: T.ms })
    for (let q = 0; q < n; q++) {   // ruido del tramo (si cambia la definición, se rehace el proceso desde su media)
      const r = T.ruido || null, d = r ? JSON.stringify(r) : null
      if (r && ous[q].def !== d) { ous[q] = { e: A.ou({ media: r.mediaE, sigma: r.sigmaE, tau_ms: r.tau_ms, dt_ms: dt }), i: A.ou({ media: r.mediaI, sigma: r.sigmaI, tau_ms: r.tau_ms, dt_ms: dt }), def: d } }
      Object.assign(ents[q], { Iel: T.Iel || 0, gSello: T.gSello || 0, ESello: T.ESello || 0 })
    }
    for (let s = 0; s < m; s++) {
      const z = R.paso()   // SIEMPRE n × POR_PASO normales por paso
      for (let q = 0; q < n; q++) {
        const e = ents[q]
        if (T.ruido) { const ro = ruidoObj[q]; ro.ge = ous[q].e.paso(z[q * A.POR_PASO]); ro.gi = ous[q].i.paso(z[q * A.POR_PASO + 1]); ro.Ee = T.ruido.Ee; ro.Ei = T.ruido.Ei; e.ruido = ro } else e.ruido = null
        const k = pob.neus[q].paso(e)
        const tn = t + dt
        for (let r = 0; r < k; r++) sal[q].disparos.push(+tn.toFixed(4))
        buf[q] = pob.neus[q].v()
        if (!Number.isFinite(buf[q])) throw new Error(`aislada: voltaje no finito en la célula ${q} a ${tn.toFixed(2)} ms`)
        if ((paso + 1) % cada === 0) sal[q].v.push(+buf[q].toFixed(4))
      }
      hv.update(Buffer.from(buf.buffer)); paso++; t += dt
      if (alPaso) alPaso(t, pob)
    }
  }
  const exactos = pob.neus.map(c => (c.tDisparos ? Array.from(c.tDisparos, x => +x.toFixed(4)) : null))
  return { modelo: modelo.info.nombre, protocolo: P.nombre || null, bloque: P.bloque, semilla, dt, dtSub: P.dtSub ?? null, pasos: paso,
    ruido: { generador: 'banco/m3b/azar.js (xoshiro128**, Box-Muller portable)', normales_por_paso_y_celula: A.POR_PASO, normales_sacadas: R.pasos * n * A.POR_PASO },
    tramos, celulas, version_poblacion: pob.version, describir: pob.neus[0].describir(), grabar_cada_ms: cada * dt,
    sha256_v_todos_los_pasos: hv.digest('hex'), resultado: sal.map((s, q) => ({ ...s, disparos_exactos: exactos[q] })) }
}

function principal() {
  const env = process.env
  if (!env.MODELO || !env.PROTO) throw new Error('uso: aislada.js MODELO=modelos/<x> PROTO=<protocolo.json> SEMILLA=n')
  const modelo = C.cargarModelo(env.MODELO), P = JSON.parse(fs.readFileSync(path.resolve(EQ, env.PROTO), 'utf8')), S = +(env.SEMILLA ?? 1)
  const t0 = process.cpuUsage(), w0 = Date.now()
  const res = simular({ modelo, protocolo: P, semilla: S })
  const cpu = process.cpuUsage(t0)
  Object.assign(res, { modelo_info: modelo.info, protocolo_def: P, segundos_cpu: (cpu.user + cpu.system) / 1e6, segundos_reloj: (Date.now() - w0) / 1000,
    memMB: Math.round(process.memoryUsage().rss / 1048576) })
  const corrida = env.CORRIDA || new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-')
  const etq = HU.anotar(res, { enNombre: ['MODELO', 'PROTO', 'SEMILLA'] })
  const nom = `aislada_${modelo.info.nombre}_${path.basename(env.PROTO, '.json')}_s${S}_${PU.tipoSemilla(S)}${etq}_${corrida}.json`
  const dir = path.join(EQ, 'banco', 'resultados', 'm3b'); fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, nom), JSON.stringify(res))
  console.log('MANIFIESTO ' + JSON.stringify({ semillas: [S], modelo: modelo.info.carpeta, protocolo: env.PROTO, bloque: P.bloque, maquina: res.huella.maquina }))
  console.log('ESCRITO m3b/' + nom + ' ' + JSON.stringify(res.resultado.map(r => r.disparos.length)) + ' sha ' + res.sha256_v_todos_los_pasos.slice(0, 16))
}

module.exports = { simular }
if (require.main === module) principal()
