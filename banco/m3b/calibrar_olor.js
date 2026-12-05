// banco/m3b/calibrar_olor.js — CALIBRA red.olor_Hz DE UN MODELO CON J6 (misión 3 bis, Fase 1; técnico, 04/12/2026; MISION §2.2 J6, REPARTO §4).
// J6 es «solo al final y solo una escala»: la intensidad global del olor (olor_extra_Hz del X4) para que la media de las 4 Full de
// (pico Hanning 150 ms del X4 − tasa de reposo) sea la de S6E (83 Hz; banco/m3b/examen/reales_ajuste.json). Se mide con
// medidas.medirAjusteRed, la misma función del examen. Declarado antes en ESTADO-3B «Calibraciones».
// NADA de comprobación: el protocolo es SOLO el X4 (2 s de asentar sin medir + 2 s de reposo + 1 s de olor, como el A-red del examen r4), bloque «ajuste»; no se corre la serie de A2-grad y no se
// guarda ni se escribe nada de A1, A2r ni de los disparos: solo olor_Hz, J6 y su z.
// Regla: secante sobre olor_Hz (desde 62 y 40 Hz) hasta |J6 − 83| ≤ σ_lectura (1,4 Hz) o 8 evaluaciones. Se elige (elegir()) el olor_Hz MÁS
// PEQUEÑO de entre los evaluados cuyo J6 está a ≤ σ_lectura del J6 más cercano al objetivo (si J6 se satura por debajo de 83 Hz, la entrada
// más pequeña que ya da la meseta, no una entrada desorbitada que da lo mismo).
// Cada evaluación = media de las semillas de calibración (por defecto 9301 y 9302, nunca 121–140).
// Uso:  banco/turno.sh banco/m3b/calibrar_olor.js MODELO=modelos/<x> [SEMILLAS=9301,9302] LOCAL=1  → banco/resultados/m3b/olor_<x>_<CORRIDA>.json
//       node banco/m3b/calibrar_olor.js --instalar <resultado>  → escribe red.olor_Hz en modelos/<x>/registro.json (fuera del sello del registro)
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..')
const HU = require(path.join(EQ, 'banco', 'huella.js'))
const C = require(path.join(__dirname, 'contrato.js')), R = require(path.join(__dirname, 'red.js')), MD = require(path.join(__dirname, 'examen', 'medidas.js'))
const J6 = JSON.parse(fs.readFileSync(path.join(__dirname, 'examen', 'reales_ajuste.json'), 'utf8')).rasgos.J6
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')

function principal() {
  const env = process.env, modelo = C.cargarModelo(env.MODELO)
  const SEMS = (env.SEMILLAS || '9301,9302').split(',').map(Number)
  if (SEMS.some(s => s >= 121 && s <= 140)) throw new Error('calibrar_olor: las semillas 121–140 son del torneo')
  const medir = o => SEMS.map(s => MD.medirAjusteRed(R.simularRed({ modelo, semilla: s, bloque: 'ajuste', grabarV: false,
    tramos: [{ ms: 2000, etiqueta: 'asentar' }, { ms: 2000, etiqueta: 'reposo' }, { ms: 1000, etiqueta: 'olor', serie: 'X4', olor_extra_Hz: o }] })).J6).reduce((a, b) => a + b, 0) / SEMS.length   // tramos como el A-red del examen r4 (2 s de asentar sin medir)
  const tabla = [], f = o => { const j = medir(o); tabla.push({ olor_Hz: o, J6: j }); console.error(`[olor] olor_Hz ${o.toFixed(2)} → J6 ${j.toFixed(2)} Hz`); return j - J6.real }
  let x0 = 62, x1 = 40, f0 = f(x0), f1 = f(x1), it = 2
  // si J6 no se mueve entre 40 y 62 Hz y queda por debajo del objetivo (meseta baja, p. ej. la red no hace disparar al modelo), se dobla la
  // entrada hasta que J6 cambie (como mucho 1000 Hz), antes de la secante
  while (f1 === f0 && f1 < 0 && x0 < 1000 && it < 8) { x1 = x0; f1 = f0; x0 = Math.min(1000, x0 * 2); f0 = f(x0); it++ }
  while (Math.abs(f1) > J6.sigma_lectura && it < 8 && Number.isFinite(f0) && Number.isFinite(f1) && f1 !== f0) {
    let x2 = x1 - f1 * (x1 - x0) / (f1 - f0); if (!(x2 > 0)) x2 = x1 / 2
    x0 = x1; f0 = f1; x1 = x2; f1 = f(x1); it++
  }
  const mejor = elegir(tabla)
  const z = (mejor.J6 - J6.real) / Math.hypot(J6.sigma_lectura, J6.sigma_entre)
  const res = { prueba: 'calibrar_olor', modelo: modelo.info.nombre, modelo_info: modelo.info, semillas: SEMS, objetivo_J6_Hz: J6.real,
    olor_Hz: mejor.olor_Hz, J6_Hz: mejor.J6, z_J6: z, convergio: Math.abs(mejor.J6 - J6.real) <= J6.sigma_lectura, evaluaciones: tabla, sha_guion: sha(__filename) }
  const corrida = env.CORRIDA || Date.now()
  const etq = HU.anotar(res, { enNombre: ['MODELO', 'SEMILLAS'] })
  const nom = `olor_${modelo.info.nombre}${etq}_${corrida}.json`
  fs.mkdirSync(path.join(EQ, 'banco', 'resultados', 'm3b'), { recursive: true }); fs.writeFileSync(path.join(EQ, 'banco', 'resultados', 'm3b', nom), JSON.stringify(res, null, 1))
  console.log('MANIFIESTO ' + JSON.stringify({ semillas: SEMS, modelo: modelo.info.carpeta, bloque: 'ajuste', maquina: res.huella.maquina }))
  console.log('ESCRITO m3b/' + nom + ` olor_Hz ${mejor.olor_Hz.toFixed(2)} → J6 ${mejor.J6.toFixed(2)} (z ${z.toFixed(2)})`)
}

function elegir(tabla) {
  const ok = tabla.filter(t => Number.isFinite(t.J6)), best = ok.reduce((a, b) => (Math.abs(b.J6 - J6.real) < Math.abs(a.J6 - J6.real) ? b : a))
  return ok.filter(t => Math.abs(t.J6 - best.J6) <= J6.sigma_lectura).sort((a, b) => a.olor_Hz - b.olor_Hz)[0]
}
/** red.olor_Hz en registro.json (fuera del sello del guion del registro: la parte calibrada no se toca). */
function instalar(fRes) {
  const res = JSON.parse(fs.readFileSync(fRes, 'utf8')), fReg = path.join(EQ, res.modelo_info.carpeta, 'registro.json')
  const m = elegir(res.evaluaciones); res.olor_Hz = m.olor_Hz; res.J6_Hz = m.J6; res.z_J6 = (m.J6 - J6.real) / Math.hypot(J6.sigma_lectura, J6.sigma_entre)   // la regla de elección, aplicada a las evaluaciones
  const reg = JSON.parse(fs.readFileSync(fReg, 'utf8'))
  reg.red = { olor_Hz: res.olor_Hz, _calibracion: { guion: 'banco/m3b/calibrar_olor.js', sha_guion: res.sha_guion, resultado: path.relative(EQ, fRes),
    sha_resultado: sha(fRes), regla: 'el olor_Hz más pequeño con J6 a ≤ σ_lectura del más cercano a 83 Hz', J6_Hz: res.J6_Hz, z_J6: res.z_J6, convergio: res.convergio, semillas: res.semillas, maquina: res.huella.maquina } }
  fs.writeFileSync(fReg, JSON.stringify(reg, null, 1) + '\n')
  console.log(`${path.relative(EQ, fReg)}: red.olor_Hz = ${res.olor_Hz.toFixed(3)} (J6 ${res.J6_Hz.toFixed(2)} Hz, z ${res.z_J6.toFixed(2)})`)
}

if (require.main === module) { const a = process.argv.slice(2); if (a[0] === '--instalar') instalar(path.resolve(a[1])); else principal() }
module.exports = { instalar }
