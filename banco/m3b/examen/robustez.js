// banco/m3b/examen/robustez.js — BLOQUE R DEL EXAMEN 3b (misión 3 bis, 0.5; matemático, 04/12/2026; MISION §2.3 bloque R).
// Corre el protocolo A-red (protocolos.js) en la copia de la red con UNA perturbación:
//   · un parámetro de los declarados como más sensibles (registro.json → sensibles: rutas dentro de parametros.json «valores», p. ej.
//     "gNa" o "soma.gNa") multiplicado por 1,1 o 0,9; o
//   · la entrada de olor (olor_extra_Hz de todos los tramos) multiplicada por 1,15 o 0,85.
// La perturbación se hace en memoria sobre una copia de los parámetros; el modelo en disco no cambia.
// Uso por la cola: banco/turno.sh banco/m3b/examen/robustez.js MODELO=modelos/x VARIANTE=<id de protocolos.variantesR> SEMILLA=n [LOCAL=1]
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..', '..', '..')
const HU = require(path.join(EQ, 'banco', 'huella.js'))
const C = require(path.join(EQ, 'banco', 'm3b', 'contrato.js')), R = require(path.join(EQ, 'banco', 'm3b', 'red.js')), PU = require(path.join(EQ, 'banco', 'm3b', 'puerta.js'))
const P = require(path.join(__dirname, 'protocolos.js'))

function ponerRuta(obj, ruta, f) {
  const ks = ruta.split('.'); let o = obj
  for (const k of ks.slice(0, -1)) { if (!(k in o)) throw new Error(`robustez: no existe ${ruta} en parametros.json valores`); o = o[k] }
  const k = ks[ks.length - 1]; if (typeof o[k] !== 'number') throw new Error(`robustez: ${ruta} no es un número`)
  const antes = o[k]; o[k] = antes * f; return { antes, despues: o[k] }
}
function correr({ dir, variante, semilla }) {
  const modelo = C.cargarModelo(dir), reg = JSON.parse(fs.readFileSync(path.join(modelo.carpeta, 'registro.json'), 'utf8'))
  const v = P.variantesR(reg).find(x => x.id === variante); if (!v) throw new Error('robustez: variante desconocida ' + variante + ' (ver protocolos.variantesR)')
  modelo.par = JSON.parse(JSON.stringify(modelo.par))
  const cambio = v.parametro ? ponerRuta(modelo.par.valores, v.parametro, v.factor) : null
  const T = P.redTramos(reg.red.olor_Hz, JSON.parse(fs.readFileSync(path.join(__dirname, 'A2grad_tasas.json'), 'utf8')).resumen_escalar.media_24_con_inhibiciones['olor_extra_relativo_a_1e-2'], v.entrada).tramos
  const res = R.simularRed({ modelo, semilla, tramos: T, bloque: 'R' })
  return Object.assign(res, { variante: v, cambio })
}
if (require.main === module) {
  const env = process.env, S = +(env.SEMILLA ?? 121)
  const res = correr({ dir: env.MODELO, variante: env.VARIANTE, semilla: S })
  const corrida = env.CORRIDA || new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-')
  const etq = HU.anotar(res, { enNombre: ['MODELO', 'VARIANTE', 'SEMILLA'] })
  const nom = `robustez_${path.basename(env.MODELO)}_${env.VARIANTE}_s${S}_${PU.tipoSemilla(S)}${etq}_${corrida}.json`
  const dir = path.join(EQ, 'banco', 'resultados', 'm3b'); fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, nom), JSON.stringify(res))
  console.log('MANIFIESTO ' + JSON.stringify({ semillas: [S], modelo: env.MODELO, bloque: 'R', variante: env.VARIANTE, maquina: res.huella.maquina }))
  console.log('ESCRITO m3b/' + nom)
}
module.exports = { correr, ponerRuta }
