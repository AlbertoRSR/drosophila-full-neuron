// banco/m3b/ajuste/salman_umbral.js — PROTOCOLO DE AJUSTE «Salman-umbral» (Fase 2; técnico, 04/12/2026; encargo del director para los modeladores).
// Los MISMOS tramos que S-salman del examen (banco/m3b/examen/protocolos.js, congelado: se usan sus funciones tal cual), con el registro de
// Salman sellado del modelo (modelos/<x>/registro.json), pero SOLO mide los datos de AJUSTE de Salman con medidas.medirAjusteSalman:
// J1-tau, J3-S y J4 (y su z con los valores reales de ajuste). NADA del bloque S (ni F–I, ni reobase, ni rebote, ni clase): no se guardan
// ni el voltaje ni los disparos; solo esos tres números. Bloque «ajuste»: la puerta lo deja correr en la Fase 2.
// Uso: banco/turno.sh banco/m3b/ajuste/salman_umbral.js MODELO=modelos/<x> [SEMILLA=n] LOCAL=1 PARTE=<A|B|C>
//   → banco/resultados/m3b/salman_umbral_<x>_s<n>_<CORRIDA>.json (J1-tau, J3-S, J4, z, huella y máquina). Cuesta 1 corrida×semilla.
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..', '..', '..')
const HU = require(path.join(EQ, 'banco', 'huella.js'))
const C = require(path.join(EQ, 'banco', 'm3b', 'contrato.js')), AI = require(path.join(EQ, 'banco', 'm3b', 'aislada.js')), PU = require(path.join(EQ, 'banco', 'm3b', 'puerta.js'))
const PR = require(path.join(EQ, 'banco', 'm3b', 'examen', 'protocolos.js')), MD = require(path.join(EQ, 'banco', 'm3b', 'examen', 'medidas.js'))
const J = require(path.join(EQ, 'banco', 'm3b', 'juicio.js'))

function principal() {
  const env = process.env, modelo = C.cargarModelo(env.MODELO), S = +(env.SEMILLA ?? 1)
  if (PU.esSemillaComprobacion(S)) throw new Error('salman_umbral: las semillas 121–140 son del torneo')
  const reg = JSON.parse(fs.readFileSync(path.join(modelo.carpeta, 'registro.json'), 'utf8')), sa = reg.Salman
  if (!sa || sa.calibrado === false || sa.R_MOhm == null) throw new Error('salman_umbral: el registro de Salman no está calibrado (banco/m3b/examen/calibrar_registro.js)')
  // los tramos de S-salman, construidos como protocolos.js (asentar 3 s; −20, −10, −5 mV; empujes de empujesSalman()) pero en bloque «ajuste»
  const tr = [{ ms: 3000, etiqueta: 'asentar', Iel: sa.Ibias_pA, gSello: sa.gSello_nS, ESello: sa.ESello_mV }]
  const barrido = D => { const dI = D / sa.R_MOhm * 1000
    tr.push({ ms: 65.6, etiqueta: 'antes', Iel: sa.Ibias_pA, gSello: sa.gSello_nS, ESello: sa.ESello_mV },
      { ms: 500, etiqueta: 'escalon', empuje_mV: D, dI_pA: dI, Iel: sa.Ibias_pA + dI, gSello: sa.gSello_nS, ESello: sa.ESello_mV },
      { ms: 434.4, etiqueta: 'despues', Iel: sa.Ibias_pA, gSello: sa.gSello_nS, ESello: sa.ESello_mV }) }
  for (const D of [-20, -10, -5]) barrido(D)
  for (const D of PR.empujesSalman()) barrido(D)
  const P = { nombre: 'Salman-umbral', bloque: 'ajuste', registro: 'salman', dt: 0.1, grabar_cada_ms: 0.2, V_objetivo_mV: PR.VPRE_SALMAN + sa.LJP_mV, LJP_mV: sa.LJP_mV, Re_MOhm: sa.Re_MOhm, tramos: tr }
  const r = AI.simular({ modelo, protocolo: P, semilla: S }); r.protocolo_def = P; r.grabar_cada_ms = P.grabar_cada_ms
  const m = MD.medirAjusteSalman(r), RE = J.reales({ comprobacion: false })
  const zf = (k, x) => { const q = RE[k]; if (x === null || x === undefined || !Number.isFinite(x)) return null
    return q.escala === 'log' ? (Math.log(x) - Math.log(q.real)) / Math.hypot(q.sigma_lectura_log, q.sigma_entre_log) : (x - q.real) / Math.hypot(q.sigma_lectura, q.sigma_entre) }
  const res = { protocolo: 'Salman-umbral (ajuste)', modelo: modelo.info.nombre, modelo_info: modelo.info, semilla: S, registro_salman: sa,
    'J1-tau': m['J1-tau'], 'J3-S': m['J3-S'], J4: m.J4, z: { 'J1-tau': zf('J1-tau', m['J1-tau']), 'J3-S': zf('J3-S', m['J3-S']), J4: zf('J4', m.J4) },
    nota: 'solo datos de ajuste de Salman; no se guarda el voltaje ni los disparos (la F–I es del bloque S, de comprobación)' }
  const corrida = env.CORRIDA || Date.now(), etq = HU.anotar(res, { enNombre: ['MODELO', 'SEMILLA'] })
  const nom = `salman_umbral_${modelo.info.nombre}_s${S}${etq}_${corrida}.json`
  fs.mkdirSync(path.join(EQ, 'banco', 'resultados', 'm3b'), { recursive: true }); fs.writeFileSync(path.join(EQ, 'banco', 'resultados', 'm3b', nom), JSON.stringify(res, null, 1))
  console.log('MANIFIESTO ' + JSON.stringify({ semillas: [S], modelo: modelo.info.carpeta, bloque: 'ajuste', maquina: res.huella.maquina }))
  console.log('ESCRITO m3b/' + nom + ' ' + JSON.stringify({ 'J1-tau': res['J1-tau'], 'J3-S': res['J3-S'], J4: res.J4 }))
}
if (require.main === module) principal()
