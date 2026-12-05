// banco/m3b/sensibilidad.js — LOS 2 PARÁMETROS MÁS SENSIBLES DE UN MODELO PARA EL BLOQUE R (misión 3 bis, Fase 1; técnico, 04/12/2026).
// Regla fija (matemático; declarada en ESTADO-3B «Calibraciones»): sensibilidad LOCAL sobre rasgos de AJUSTE, nunca de comprobación.
//   1. Candidatos: los números escalares y positivos de parametros.json → valores, salvo los de método o protocolo (EXCLUIDOS, abajo).
//   2. Cada candidato ×1,1 y ×0,9 (en memoria; el modelo en disco no cambia), SIN ruido, con los mandos de registro.json FIJOS (los sellados
//      por calibrar_registro.js; no se recalibra). Rasgos: J2-V0, J2-salto y J2-meseta (3C: 12 s antes y 0,7 s de escalón, medidas.medirAjuste3C),
//      J1-tau (Salman, escalones negativos, medidas.medirAjusteSalman) y J3-S (positivos crecientes PARANDO en el primer disparo grande).
//   3. S(parámetro) = máx sobre los rasgos de |z(×1,1) − z(×0,9)| / 0,2 (elasticidad en unidades de σ del dato). Rasgo sin valor en una sola
//      de las dos perturbaciones → S = ∞ (interruptor). Sin valor en las dos → ese rasgo no cuenta.
//   4. sensibles = los 2 de mayor S (empate: orden alfabético).
// Lo que se guarda: S y las z de cada perturbación (rasgos de ajuste). Ni trazas ni disparos.
// Uso:  banco/turno.sh banco/m3b/sensibilidad.js MODELO=modelos/<x> LOCAL=1  → banco/resultados/m3b/sensibilidad_<x>_<CORRIDA>.json
//       node banco/m3b/sensibilidad.js --instalar <resultado>  → registro.json «sensibles» (fuera del sello del registro)
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..')
const HU = require(path.join(EQ, 'banco', 'huella.js'))
const C = require(path.join(__dirname, 'contrato.js')), AI = require(path.join(__dirname, 'aislada.js'))
const MD = require(path.join(__dirname, 'examen', 'medidas.js')), PR = require(path.join(__dirname, 'examen', 'protocolos.js')), J = require(path.join(__dirname, 'juicio.js'))
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const EXCLUIDOS = new Set(['dtSub_ms', 'zona', 'zona_banda_um', 'rm_cerca_hasta_um', 'zona_tronco_desde_um'])
const esExcluido = k => EXCLUIDOS.has(k) || /^ruido_/.test(k)
const RE = J.reales({ comprobacion: false })
const z = (cod, x) => { const r = RE[cod]; if (x === null || x === undefined || !Number.isFinite(x)) return null
  return r.escala === 'log' ? (Math.log(x) - Math.log(r.real)) / Math.hypot(r.sigma_lectura_log, r.sigma_entre_log) : (x - r.real) / Math.hypot(r.sigma_lectura, r.sigma_entre) }

function correr(modelo, P, alPaso = null) {
  const prot = { bloque: 'ajuste', dt: 0.1, ...P }, res = AI.simular({ modelo, protocolo: prot, semilla: 1, alPaso })
  res.protocolo_def = prot; res.grabar_cada_ms = prot.grabar_cada_ms ?? 1; return res
}
function rasgos(modelo, reg) {
  const out = {}
  const c3 = reg['3C']
  if (c3 && c3.Ibias_pA != null) {
    const base = { gSello: c3.gSello_nS, ESello: c3.ESello_mV }
    const r = MD.medirAjuste3C(correr(modelo, { nombre: 'sens-3C', registro: '3c', grabar_cada_ms: 1,
      tramos: [{ ms: 12000, etiqueta: 'pre', Iel: c3.Ibias_pA, ...base }, { ms: 700, etiqueta: 'escalon', Iel: c3.Ibias_pA + c3.I_escalon_pA, ...base }] }))
    for (const k of ['J2-V0', 'J2-salto', 'J2-meseta']) out[k] = r[k]
  }
  const sa = reg.Salman
  if (sa && sa.R_MOhm != null && sa.calibrado !== false) {
    const base = { gSello: sa.gSello_nS, ESello: sa.ESello_mV }, mk = emp => {
      const tr = [{ ms: 3000, etiqueta: 'asentar', Iel: sa.Ibias_pA, ...base }]
      for (const D of emp) { const dI = D / sa.R_MOhm * 1000; tr.push({ ms: 65.6, etiqueta: 'antes', Iel: sa.Ibias_pA, ...base }, { ms: 500, etiqueta: 'escalon', empuje_mV: D, dI_pA: dI, Iel: sa.Ibias_pA + dI, ...base }, { ms: 434.4, etiqueta: 'despues', Iel: sa.Ibias_pA, ...base }) }
      return { nombre: 'sens-Salman', registro: 'salman', grabar_cada_ms: 0.2, LJP_mV: sa.LJP_mV, Re_MOhm: sa.Re_MOhm, tramos: tr } }
    out['J1-tau'] = MD.medirAjusteSalman(correr(modelo, mk([-20, -10, -5])))['J1-tau']
    // J3-S: positivos crecientes, parando en el primer barrido con un disparo grande (como calibrar_registro.js)
    const P = mk(PR.empujesSalman()), T = []; let t = 0; for (const x of P.tramos) { T.push({ ...x, desde: t, hasta: t + x.ms }); t += x.ms }
    const esc = T.filter(x => x.etiqueta === 'escalon'), vreg = []; let k = 0, sig = 0, J3 = null; const ALTO = {}
    try {
      correr(modelo, P, (tt, pob) => {
        if (Math.round(tt / 0.1) % 2 !== 0) return
        while (k < T.length - 1 && tt > T[k].hasta + 1e-9) k++
        vreg.push(pob.neus[0].v() + (T[k].Iel || 0) * sa.Re_MOhm / 1000)
        const e = esc[sig]; if (!e || tt + 1e-9 < e.hasta + 434.4) return
        const a = Math.round(e.desde * 5), b = Math.round(e.hasta * 5), seg = Float64Array.from(vreg.slice(a - 328, b + 2172))
        const g = MD.detectarSalman(seg).filter(q => q.i_umbral >= 378 && q.i_umbral < 328 + (b - a) && MD.clase(q.amp) === 'grandes')
        if (g.length) { J3 = g[0].umbral - sa.LJP_mV; if (!(J3 > -150 && J3 < 100)) J3 = null; throw ALTO }
        sig++
      })
    } catch (x) { if (x !== ALTO) throw x }
    out['J3-S'] = J3
  }
  return out
}

function principal() {
  const env = process.env, modelo = C.cargarModelo(env.MODELO), reg = JSON.parse(fs.readFileSync(path.join(modelo.carpeta, 'registro.json'), 'utf8'))
  const v = modelo.par.valores, cand = Object.keys(v).filter(k => typeof v[k] === 'number' && v[k] > 0 && !esExcluido(k)).sort()
  const zs = r => Object.fromEntries(Object.entries(r).map(([k, x]) => [k, z(k, x)]))
  const base = zs(rasgos(modelo, reg)), filas = []
  for (const p of cand) {
    const pert = f => { const par = JSON.parse(JSON.stringify(modelo.par)); par.valores[p] *= f; return zs(rasgos({ ...modelo, par }, reg)) }
    const zm = pert(1.1), zn = pert(0.9)
    let S = 0
    for (const k of Object.keys(base)) { const a = zm[k], b = zn[k]; if (a === null && b === null) continue; S = Math.max(S, a === null || b === null ? Infinity : Math.abs(a - b) / 0.2) }
    filas.push({ parametro: p, S, z_x1_1: zm, z_x0_9: zn }); console.error(`[sensibilidad] ${p}: S = ${S}`)
  }
  filas.sort((a, b) => (b.S - a.S) || (a.parametro < b.parametro ? -1 : 1))
  const res = { prueba: 'sensibilidad', modelo: modelo.info.nombre, modelo_info: modelo.info, regla: 'S = máx |z(×1,1) − z(×0,9)| / 0,2 sobre J2-V0, J2-salto, J2-meseta, J1-tau y J3-S; sin ruido; registro fijo',
    candidatos: cand, excluidos: Object.keys(v).filter(k => !cand.includes(k)), z_base: base, ranking: filas.map(f => ({ ...f, S: Number.isFinite(f.S) ? f.S : 'inf' })),
    sensibles: filas.slice(0, 2).map(f => f.parametro), sha_guion: sha(__filename) }
  const etq = HU.anotar(res, { enNombre: ['MODELO'] }), nom = `sensibilidad_${modelo.info.nombre}${etq}_${env.CORRIDA || Date.now()}.json`
  fs.mkdirSync(path.join(EQ, 'banco', 'resultados', 'm3b'), { recursive: true }); fs.writeFileSync(path.join(EQ, 'banco', 'resultados', 'm3b', nom), JSON.stringify(res, null, 1))
  console.log('MANIFIESTO ' + JSON.stringify({ semillas: [1], modelo: modelo.info.carpeta, bloque: 'ajuste', maquina: res.huella.maquina }))
  console.log('ESCRITO m3b/' + nom + ' sensibles ' + JSON.stringify(res.sensibles))
}
function instalar(fRes) {
  const res = JSON.parse(fs.readFileSync(fRes, 'utf8')), fReg = path.join(EQ, res.modelo_info.carpeta, 'registro.json'), reg = JSON.parse(fs.readFileSync(fReg, 'utf8'))
  reg.sensibles = res.sensibles
  reg._sensibles = { guion: 'banco/m3b/sensibilidad.js', sha_guion: res.sha_guion, resultado: path.relative(EQ, fRes), sha_resultado: sha(fRes), regla: res.regla,
    S: res.ranking.slice(0, 4).map(r => ({ parametro: r.parametro, S: r.S })), maquina: res.huella.maquina }
  fs.writeFileSync(fReg, JSON.stringify(reg, null, 1) + '\n'); console.log(`${path.relative(EQ, fReg)}: sensibles = ${JSON.stringify(res.sensibles)}`)
}
if (require.main === module) { const a = process.argv.slice(2); if (a[0] === '--instalar') instalar(path.resolve(a[1])); else principal() }
module.exports = { rasgos, instalar }
